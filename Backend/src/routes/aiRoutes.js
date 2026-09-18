const express = require("express");

const {
  chatWithAI,
  getChatHistory,
} = require("../controllers/aiController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/chat", authMiddleware, chatWithAI);

router.get("/history", authMiddleware, getChatHistory);

module.exports = router;