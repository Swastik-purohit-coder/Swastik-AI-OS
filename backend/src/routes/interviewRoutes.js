const express = require("express");

const {
  generateQuestion,
  evaluateAnswer,
} = require("../controllers/interviewController");

const router = express.Router();

router.post("/question", generateQuestion);

router.post("/evaluate", evaluateAnswer);

module.exports = router;