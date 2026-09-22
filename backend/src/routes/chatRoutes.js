const express = require("express");
const router = express.Router();

const { chat, syncGitHub } = require("../controllers/chatController");

router.post("/", chat);
router.post("/sync-github", syncGitHub);

module.exports = router;