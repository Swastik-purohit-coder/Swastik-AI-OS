const Groq = require("groq-sdk");

const getGroqClient = () => {
  return new Groq({
    apiKey: process.env.GROQ_API_KEY || "placeholder_key",
  });
};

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
4. Return only the interview question.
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
      temperature: 0.7,
    });

    const question = completion.choices[0].message.content.trim();

    res.json({
      question,
    });
  } catch (error) {
    console.error("Generate Question Error:", error);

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

    let resultText = completion.choices[0].message.content.trim();

    // Remove Markdown if present
    resultText = resultText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(resultText);

    res.json(result);
  } catch (error) {
    console.error("Evaluate Answer Error:", error);

    res.status(500).json({
      message: "Failed to evaluate answer",
    });
  }
};