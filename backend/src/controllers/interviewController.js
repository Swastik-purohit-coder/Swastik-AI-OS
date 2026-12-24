const {
  generateInterviewQuestion,
  evaluateInterviewAnswer,
  startInterviewSession,
  submitSessionAnswer,
  finishInterviewSession,
} = require("../services/interviewService");

function handleInterviewError(res, error, fallbackMessage) {
  const statusCode = error.httpStatus || 500;
  const errorCode = error.code || "INTERVIEW_ERROR";
  console.error(`Interview Controller Error [${errorCode}] (HTTP ${statusCode}):`, error.message);

  return res.status(statusCode).json({
    success: false,
    errorCode,
    message: error.httpStatus && error.httpStatus < 500 ? error.message : fallbackMessage,
  });
}

// Start structured interview session
exports.startInterview = async (req, res) => {
  try {
    const { role, difficulty, interviewType, questionCount } = req.body || {};
    const sessionData = await startInterviewSession({
      role,
      difficulty,
      interviewType,
      questionCount,
    });

    return res.status(200).json({
      success: true,
      ...sessionData,
    });
  } catch (error) {
    return handleInterviewError(res, error, "Failed to start interview session.");
  }
};

// Submit answer for active session & receive next question
exports.submitAnswer = async (req, res) => {
  try {
    const { sessionId, answer } = req.body || {};

    if (!sessionId || typeof sessionId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Valid sessionId is required.",
      });
    }

    if (!answer || typeof answer !== "string" || !answer.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide an answer before submitting.",
      });
    }

    const result = await submitSessionAnswer({
      sessionId: sessionId.trim(),
      answer: answer.trim(),
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error) {
    return handleInterviewError(res, error, "Failed to evaluate interview answer.");
  }
};

// Finish interview session and generate final report
exports.finishInterview = async (req, res) => {
  try {
    const { sessionId } = req.body || {};

    if (!sessionId || typeof sessionId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Valid sessionId is required.",
      });
    }

    const report = await finishInterviewSession({
      sessionId: sessionId.trim(),
    });

    return res.status(200).json({
      success: true,
      report,
    });
  } catch (error) {
    return handleInterviewError(res, error, "Failed to generate final interview report.");
  }
};

// Legacy single-question endpoint (preserved for compatibility)
exports.generateQuestion = async (req, res) => {
  try {
    const { domain, role, difficulty, interviewType } = req.body || {};
    const targetRole = role || domain || "Full Stack Developer";

    const question = await generateInterviewQuestion({
      role: targetRole,
      difficulty: difficulty || "Intermediate",
      interviewType: interviewType || "Technical",
    });

    return res.json({
      success: true,
      question,
    });
  } catch (error) {
    return handleInterviewError(res, error, "Failed to generate question");
  }
};

// Legacy single-answer evaluation endpoint (preserved for compatibility)
exports.evaluateAnswer = async (req, res) => {
  try {
    const { domain, role, difficulty, interviewType, question, answer } = req.body || {};

    if (!question || typeof question !== "string" || !question.trim()) {
      return res.status(400).json({
        success: false,
        message: "Interview question is required.",
      });
    }

    if (!answer || typeof answer !== "string" || !answer.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please provide an answer before submitting.",
      });
    }

    const result = await evaluateInterviewAnswer({
      role: role || domain || "Full Stack Developer",
      difficulty: difficulty || "Intermediate",
      interviewType: interviewType || "Technical",
      question: question.trim(),
      answer: answer.trim(),
    });

    return res.json({
      success: true,
      ...result,
    });
  } catch (error) {
    return handleInterviewError(res, error, "Failed to evaluate answer");
  }
};