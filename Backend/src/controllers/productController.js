const pool = require("../config/db");

// Get all products
const getProducts = async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM products ORDER BY id ASC"
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Get products error:", error);

    res.status(500).json({
      message: "Failed to fetch products",
    });
  }
};

// Get single product
const getProductById = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "SELECT * FROM products WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Get product error:", error);

    res.status(500).json({
      message: "Failed to fetch product",
    });
  }
};

// Like product
const likeProduct = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      `UPDATE products
       SET likes = likes + 1
       WHERE id = $1
       RETURNING id, likes`,
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        message: "Product not found",
      });
    }

    res.status(200).json({
      message: "Product liked successfully",
      likes: result.rows[0].likes,
    });
  } catch (error) {
    console.error("Like product error:", error);

    res.status(500).json({
      message: "Failed to like product",
    });
  }
};

const getRecommendations = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT
        id,
        name,
        category,
        growing_days,
        water,
        sunlight,
        soil,
        progress,
        seasons,
        tips
       FROM products
       WHERE growing_days IS NOT NULL
       ORDER BY id ASC`
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Get recommendations error:", error);

    res.status(500).json({
      message: "Failed to fetch recommendations",
    });
  }
};

module.exports = {
  getProducts,
  getProductById,
  likeProduct,
  getRecommendations,
};