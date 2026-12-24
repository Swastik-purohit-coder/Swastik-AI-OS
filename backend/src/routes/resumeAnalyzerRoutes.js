const express = require("express");
const multer = require("multer");

const { analyzeResume } = require("../controllers/resumeAnalyzerController");

const router = express.Router();

const MAX_PDF_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_PDF_SIZE_BYTES,
    files: 1,
  },
  fileFilter: (req, file, cb) => {
    const allowedMimes = ["application/pdf", "application/x-pdf"];
    if (!allowedMimes.includes(file.mimetype)) {
      const err = new Error("Only PDF files are allowed.");
      err.httpStatus = 400;
      err.code = "INVALID_FILE_TYPE";
      return cb(err);
    }
    return cb(null, true);
  },
});

const handleResumeUpload = (req, res, next) => {
  upload.single("resume")(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          errorCode: "FILE_TOO_LARGE",
          message: "PDF file size must be 5 MB or smaller.",
        });
      }
      return res.status(400).json({
        success: false,
        errorCode: err.code || "UPLOAD_ERROR",
        message: err.message || "File upload failed.",
      });
    }

    return res.status(err.httpStatus || 400).json({
      success: false,
      errorCode: err.code || "INVALID_UPLOAD",
      message: err.message || "Invalid resume file.",
    });
  });
};

router.post("/analyze", handleResumeUpload, analyzeResume);

module.exports = router;