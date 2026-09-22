const pdf = require("pdf-parse");
const Groq = require("groq-sdk");

const getGroqClient = () => {
  return new Groq({
    apiKey: process.env.GROQ_API_KEY || "placeholder_key",
  });
};

exports.analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Resume file required",
      });
    }

    // Extract text from PDF
    const data = await pdf(req.file.buffer);
    const resumeText = data.text;

    const prompt = `
You are an expert technical recruiter with ATS experience.

Analyze the following resume.

Resume:

${resumeText}

Return ONLY valid JSON.

{
  "score": 0,
  "skills": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}
`;

    const groq = getGroqClient();
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.3,
    });

    let result = completion.choices[0].message.content.trim();

    // Remove markdown if Groq returns JSON inside ```json blocks
    result = result
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(result);

    res.json(parsed);
  } catch (error) {
    console.error("Resume Analyzer Error:", error);

    res.status(500).json({
      message: "Resume analysis failed",
    });
  }
};