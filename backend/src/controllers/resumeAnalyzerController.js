const fs = require("fs");
const { analyzeResumeWithGroq } = require("../services/resumeAnalyzerService");

exports.analyzeResume = async (req, res) => {
  try {
    if (!req.file || !req.file.buffer) {
      return res.status(400).json({
        success: false,
        message: "Please upload a valid PDF resume.",
      });
    }

    const { targetRole, jobDescription } = req.body || {};

    const analysis = await analyzeResumeWithGroq({
      fileBuffer: req.file.buffer,
      targetRole,
      jobDescription,
    });

    return res.status(200).json(analysis);
  } catch (error) {
    const statusCode = error.httpStatus || 500;
    const errorCode = error.code || "RESUME_ANALYZER_ERROR";
    console.error(`Resume Analyzer Error [${errorCode}] (HTTP ${statusCode}):`, error.message);

    return res.status(statusCode).json({
      success: false,
      errorCode,
      message:
        error.httpStatus && error.httpStatus < 500
          ? error.message
          : "Resume analysis is temporarily unavailable. Please try again in a moment.",
    });
  } finally {
    if (req.file?.path) {
      fs.promises.unlink(req.file.path).catch(() => {});
    }
  }
};