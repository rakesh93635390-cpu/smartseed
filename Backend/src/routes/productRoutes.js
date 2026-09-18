const express = require("express");

const {
  getProducts,
  getProductById,
  likeProduct,
  getRecommendations,

} = require("../controllers/productController");

const router = express.Router();

// Get all products
router.get("/", getProducts);

// recommendation
router.get("/recommendations", getRecommendations);

// Like product
router.post("/:id/like", likeProduct);

// Get single product
router.get("/:id", getProductById);



module.exports = router;