const askPortfolioAI = require("../services/geminiService");

exports.chat = async (req, res) => {
  try {
    const { message } = req.body;

    const reply = await askPortfolioAI(message);

    console.log("Reply:");
console.log(reply);
console.log(typeof reply);

    res.json({
      success: true,
      reply: String(reply || "").trim(),
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};