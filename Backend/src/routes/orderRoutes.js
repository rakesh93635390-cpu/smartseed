const express = require("express");

const {
  createOrder,
  getMyOrders,
} = require("../controllers/orderController");

const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create new order
router.post("/", authMiddleware, createOrder);

// Get logged-in user's orders
router.get("/my-orders", authMiddleware, getMyOrders);

module.exports = router;