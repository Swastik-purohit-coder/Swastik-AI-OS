const pdf = require("pdf-parse");
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

exports.analyzeResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Resume file required",
      });
    }

   const data = await pdf(req.file.buffer);

    const resumeText = data.text;

    const prompt = `
You are an expert technical recruiter.

Analyze this resume.

Resume:

${resumeText}

Return ONLY JSON.

{
  "score": 0,
  "skills": [],
  "missingSkills": [],
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let result = response.text;

    result = result
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsed = JSON.parse(result);

    res.json(parsed);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Resume analysis failed",
    });
  }
};