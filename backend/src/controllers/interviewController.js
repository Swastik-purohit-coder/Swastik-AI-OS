const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});


// Generate Question

exports.generateQuestion = async (req, res) => {
  try {
    const { domain } = req.body;

    const prompt = `
Generate ONE technical interview question for ${domain}.

Rules:
1. Medium difficulty
2. One question only
3. No explanation
4. Return plain text
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    res.json({
      question: response.text,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to generate question",
    });
  }
};


// Evaluate Answer

exports.evaluateAnswer = async (req, res) => {
  try {
    const { domain, question, answer } = req.body;

    const prompt = `
You are a senior technical interviewer.

Domain:
${domain}

Question:
${question}

Candidate Answer:
${answer}

Evaluate the answer and return ONLY valid JSON.

Format:

{
  "score": 0,
  "strengths": [],
  "weaknesses": [],
  "suggestions": []
}
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let resultText = response.text;

    resultText = resultText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(resultText);

    res.json(result);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to evaluate answer",
    });
  }
};