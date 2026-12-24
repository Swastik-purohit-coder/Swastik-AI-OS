const express = require("express");

const {
  startInterview,
  submitAnswer,
  finishInterview,
  generateQuestion,
  evaluateAnswer,
} = require("../controllers/interviewController");

const router = express.Router();

router.post("/start", startInterview);
router.post("/answer", submitAnswer);
router.post("/finish", finishInterview);

// Legacy endpoints preserved
router.post("/question", generateQuestion);
router.post("/evaluate", evaluateAnswer);

module.exports = router;