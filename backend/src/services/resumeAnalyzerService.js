const pdf = require("pdf-parse");
const { callGroqJSON } = require("./groqService");

const MAX_RESUME_CHARS = 12000;
const MAX_JD_CHARS = 4000;

function isValidPdfBuffer(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 5) return false;
  return buffer.subarray(0, 5).toString("ascii") === "%PDF-";
}

async function extractTextFromPdf(buffer) {
  if (!isValidPdfBuffer(buffer)) {
    const err = new Error("Invalid PDF file. Please upload a valid PDF document.");
    err.httpStatus = 400;
    err.code = "INVALID_PDF_FILE";
    throw err;
  }

  let parsed;
  try {
    parsed = await pdf(buffer);
  } catch (pdfErr) {
    console.error("❌ [PDF Parse Error] Failed to parse uploaded PDF:", pdfErr.message);
    const err = new Error("Unable to read this PDF file. It may be corrupted or password-protected.");
    err.httpStatus = 400;
    err.code = "PDF_PARSE_FAILED";
    throw err;
  }

  const cleanText = String(parsed?.text || "")
    .replace(/\u0000/g, "")
    .replace(/\r\n/g, "\n")
    .trim();

  if (cleanText.length < 40) {
    const err = new Error(
      "Could not extract readable text from this PDF. If it is a scanned or image-based PDF, please upload a text-based PDF resume."
    );
    err.httpStatus = 400;
    err.code = "SCANNED_OR_EMPTY_PDF";
    throw err;
  }

  return cleanText;
}

async function analyzeResumeWithGroq({
  fileBuffer,
  targetRole = "Full Stack Developer",
  jobDescription = "",
}) {
  const extractedText = await extractTextFromPdf(fileBuffer);
  const safeResumeText = extractedText.slice(0, MAX_RESUME_CHARS);
  const safeJD = typeof jobDescription === "string" ? jobDescription.trim().slice(0, MAX_JD_CHARS) : "";
  const safeRole = typeof targetRole === "string" && targetRole.trim()
    ? targetRole.trim().slice(0, 100)
    : "Full Stack Developer";

  console.log(
    `📄 Analyzing resume (bytes=${fileBuffer.length}, extractedChars=${extractedText.length}, sentChars=${safeResumeText.length}, targetRole="${safeRole}", hasJD=${Boolean(safeJD)})`
  );

  const systemPrompt = `You are an expert technical recruiter and ATS (Applicant Tracking System) specialist.
Analyze the resume thoroughly and return ONLY valid JSON matching this exact schema:
{
  "score": 0,
  "professionalSummary": "string",
  "atsCompatibility": {
    "score": 0,
    "summary": "string"
  },
  "skills": ["string"],
  "missingSkills": ["string"],
  "missingKeywords": ["string"],
  "jobDescriptionMatch": {
    "provided": false,
    "matchScore": 0,
    "matchedKeywords": ["string"],
    "missingFromJD": ["string"],
    "summary": "string"
  },
  "sectionAnalysis": {
    "education": "string",
    "workExperience": "string",
    "internships": "string",
    "projects": "string",
    "achievements": "string"
  },
  "formattingAndReadability": "string",
  "grammarAndWritingQuality": "string",
  "strengths": ["string"],
  "weaknesses": ["string"],
  "weakBulletImprovements": [
    {
      "original": "string",
      "improved": "string",
      "reason": "string"
    }
  ],
  "suggestions": ["string"]
}
Rules:
- "score" and "atsCompatibility.score" must be integers from 0 to 100.
- Base all findings strictly on the resume text provided. Do not invent experience or credentials.
- Identify missing important skills for the target role ("${safeRole}")${safeJD ? " and the supplied job description" : ""}.
- Highlight up to 4 weak bullet points from the resume and provide stronger, measurable, action-oriented rewrites.`;

  const userMessage = `Target Role: ${safeRole}
${safeJD ? `\nJob Description:\n${safeJD}\n` : ""}
Resume Text:
${safeResumeText}`;

  const analysis = await callGroqJSON({
    systemPrompt,
    userMessage,
    temperature: 0.2,
    maxTokens: 2800,
  });

  const clamp100 = (v) => {
    const n = Number(v);
    if (!Number.isFinite(n)) return 0;
    return Math.min(100, Math.max(0, Math.round(n)));
  };

  return {
    success: true,
    targetRole: safeRole,
    score: clamp100(analysis.score),
    professionalSummary: typeof analysis.professionalSummary === "string" ? analysis.professionalSummary : "",
    atsCompatibility: {
      score: clamp100(analysis.atsCompatibility?.score),
      summary: typeof analysis.atsCompatibility?.summary === "string" ? analysis.atsCompatibility.summary : "",
    },
    skills: Array.isArray(analysis.skills) ? analysis.skills : [],
    missingSkills: Array.isArray(analysis.missingSkills) ? analysis.missingSkills : [],
    missingKeywords: Array.isArray(analysis.missingKeywords) ? analysis.missingKeywords : [],
    jobDescriptionMatch: {
      provided: Boolean(safeJD),
      matchScore: safeJD ? clamp100(analysis.jobDescriptionMatch?.matchScore) : 0,
      matchedKeywords: Array.isArray(analysis.jobDescriptionMatch?.matchedKeywords)
        ? analysis.jobDescriptionMatch.matchedKeywords
        : [],
      missingFromJD: Array.isArray(analysis.jobDescriptionMatch?.missingFromJD)
        ? analysis.jobDescriptionMatch.missingFromJD
        : [],
      summary: typeof analysis.jobDescriptionMatch?.summary === "string"
        ? analysis.jobDescriptionMatch.summary
        : "",
    },
    sectionAnalysis: {
      education: analysis.sectionAnalysis?.education || "",
      workExperience: analysis.sectionAnalysis?.workExperience || "",
      internships: analysis.sectionAnalysis?.internships || "",
      projects: analysis.sectionAnalysis?.projects || "",
      achievements: analysis.sectionAnalysis?.achievements || "",
    },
    formattingAndReadability: typeof analysis.formattingAndReadability === "string"
      ? analysis.formattingAndReadability
      : "",
    grammarAndWritingQuality: typeof analysis.grammarAndWritingQuality === "string"
      ? analysis.grammarAndWritingQuality
      : "",
    strengths: Array.isArray(analysis.strengths) ? analysis.strengths : [],
    weaknesses: Array.isArray(analysis.weaknesses) ? analysis.weaknesses : [],
    weakBulletImprovements: Array.isArray(analysis.weakBulletImprovements)
      ? analysis.weakBulletImprovements
      : [],
    suggestions: Array.isArray(analysis.suggestions) ? analysis.suggestions : [],
  };
}

module.exports = {
  analyzeResumeWithGroq,
  isValidPdfBuffer,
};
