const pool = require("../config/db");

// Create Order
const createOrder = async (req, res) => {
  const client = await pool.connect();

  try {
    const userId = req.user.id;

    const {
      shippingName,
      shippingEmail,
      shippingPhone,
      shippingAddress,
      items,
    } = req.body;

    // Basic validation
    if (
      !shippingName ||
      !shippingEmail ||
      !shippingAddress ||
      !Array.isArray(items) ||
      items.length === 0
    ) {
      return res.status(400).json({
        message: "Please provide all order details",
      });
    }

    await client.query("BEGIN");

    let calculatedTotal = 0;
    const verifiedItems = [];

    // Verify every product
    for (const item of items) {
      const productId = Number(item.productId);
      const quantity = Number(item.quantity);

      if (
        !Number.isInteger(productId) ||
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        throw new Error("Invalid product or quantity");
      }

      // Get actual product data from database
      const productResult = await client.query(
        `SELECT id, name, image, price, stock
         FROM products
         WHERE id = $1
         FOR UPDATE`,
        [productId]
      );

      if (productResult.rows.length === 0) {
        throw new Error(`Product ${productId} not found`);
      }

      const product = productResult.rows[0];

      // Check stock
      if (product.stock < quantity) {
        throw new Error(
          `${product.name} has only ${product.stock} item(s) in stock`
        );
      }

      const actualPrice = Number(product.price);

      calculatedTotal += actualPrice * quantity;

      verifiedItems.push({
        productId: product.id,
        productName: product.name,
        productImage: product.image,
        quantity,
        price: actualPrice,
      });
    }

    // Create order using backend-calculated total
    const orderResult = await client.query(
      `INSERT INTO orders
       (
         user_id,
         total_amount,
         shipping_name,
         shipping_email,
         shipping_phone,
         shipping_address
       )
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *`,
      [
        userId,
        calculatedTotal,
        shippingName.trim(),
        shippingEmail.trim(),
        shippingPhone?.trim() || null,
        shippingAddress.trim(),
      ]
    );

    const order = orderResult.rows[0];

    // Insert verified order items + reduce stock
    for (const item of verifiedItems) {
      await client.query(
        `INSERT INTO order_items
         (
           order_id,
           product_id,
           product_name,
           product_image,
           quantity,
           price
         )
         VALUES ($1, $2, $3, $4, $5, $6)`,
        [
          order.id,
          item.productId,
          item.productName,
          item.productImage || null,
          item.quantity,
          item.price,
        ]
      );

      // Reduce stock
      await client.query(
        `UPDATE products
         SET stock = stock - $1
         WHERE id = $2`,
        [item.quantity, item.productId]
      );
    }

    await client.query("COMMIT");

    res.status(201).json({
      message: "Order created successfully",
      order,
    });
  } catch (error) {
    await client.query("ROLLBACK");

    console.error("Create order error:", error);

    res.status(400).json({
      message: error.message || "Failed to create order",
    });
  } finally {
    client.release();
  }
};


// Get My Orders
const getMyOrders = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT
        o.id,
        o.total_amount,
        o.status,
        o.shipping_name,
        o.shipping_email,
        o.shipping_phone,
        o.shipping_address,
        o.created_at,
        COALESCE(
          json_agg(
            json_build_object(
              'productId', oi.product_id,
              'productName', oi.product_name,
              'productImage', oi.product_image,
              'quantity', oi.quantity,
              'price', oi.price
            )
          ) FILTER (WHERE oi.id IS NOT NULL),
          '[]'
        ) AS items
       FROM orders o
       LEFT JOIN order_items oi
       ON o.id = oi.order_id
       WHERE o.user_id = $1
       GROUP BY o.id
       ORDER BY o.created_at DESC`,
      [userId]
    );

    res.status(200).json({
      orders: result.rows,
    });
  } catch (error) {
    console.error("Get orders error:", error);

    res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};


module.exports = {
  createOrder,
  getMyOrders,
};