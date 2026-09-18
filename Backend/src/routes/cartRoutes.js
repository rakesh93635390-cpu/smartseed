
const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
  getCart,
  addToCart,
  updateCartQuantity,
  removeFromCart,
  clearCart,
} = require("../controllers/cartController");

// Get logged-in user's cart
router.get("/", authMiddleware, getCart);

// Add product to cart
router.post("/", authMiddleware, addToCart);

// Update cart quantity
router.put("/:id", authMiddleware, updateCartQuantity);

// Remove product from cart
router.delete("/:id", authMiddleware, removeFromCart);

// Clear logged-in user's cart
router.delete("/", authMiddleware, clearCart);

module.exports = router;