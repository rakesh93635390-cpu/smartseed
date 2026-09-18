const { GoogleGenAI } = require("@google/genai");
const pool = require("../config/db");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const chatWithAI = async (req, res) => {
  try {
    const { message } = req.body;
    const userId = req.user.id;
    // Check message
    if (!message || !message.trim()) {
      return res.status(400).json({
        message: "Please enter a question",
      });
    }

    // Check if the same question already exists
const cachedResult = await pool.query(
  `SELECT ai_response
   FROM ai_chats
   WHERE user_id = $1
     AND LOWER(TRIM(user_message)) = LOWER(TRIM($2))
   ORDER BY created_at DESC
   LIMIT 1`,
  [userId, message.trim()]
);

if (cachedResult.rows.length > 0) {
  return res.status(200).json({
    reply: cachedResult.rows[0].ai_response,
    products: [],
    cached: true,
  });
}

    // Get SmartSeed products from database
    const productResult = await pool.query(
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
       ORDER BY id ASC`
    );

    const products = productResult.rows;

    const productData = JSON.stringify(products);

    const prompt = `
You are SmartSeed AI, a friendly and helpful gardening assistant.

SmartSeed is a gardening e-commerce website for:
- Plants
- Seeds
- Gardening products

Your main job is to help users with:
- Plants
- Seeds
- Plant care
- Watering
- Sunlight
- Soil
- Fertilizer
- Gardening problems
- Growing tips
- Seasonal gardening
- SmartSeed product recommendations

IMPORTANT RESPONSE RULES:

1. Answer like a friendly AI assistant such as ChatGPT.
2. Keep answers short, simple, clear, and natural.
3. Do not give unnecessarily long explanations.
4. Use simple language that beginners can easily understand.
5. For simple questions, give a short answer.
6. Use bullet points or small headings only when useful.
7. Avoid too many emojis.
8. Do not repeat the user's question.
9. Give practical and useful advice.
10. If the user asks a follow-up question, answer directly.
11. If the user asks about gardening in India or Tamil Nadu, give suitable advice when possible.

LANGUAGE RULES:

12. If the user asks in Tamil, answer in natural, simple Tamil.
13. Do not use Tanglish when the user asks fully in Tamil.
14. If the user asks in English, answer in simple English.
15. If the user asks in Tanglish, answer in simple Tanglish.
16. Do not translate Tamil questions into English.

SMARTSEED PRODUCT RECOMMENDATION RULES:

17. You have access to the actual SmartSeed products listed below.
18. If the user asks for a product recommendation, recommend products ONLY from this product list.
19. Do not invent product names, product IDs, prices, stock, or other product details.
20. Recommend only products that are relevant to the user's request.
21. If there are no suitable products, honestly say that no matching SmartSeed product was found.
22. When recommending a product, mention its exact product name.
23. Keep product recommendations short and useful.
24. Do not recommend a product just because it exists.
25. When recommending a product, always use its exact product name.

SMARTSEED PRODUCTS:

${productData}

If the user's question is only about gardening advice, answer normally.

If the user's question asks for products, seeds, plants, or something to buy, use the SmartSeed product data above.

If the question is unrelated to gardening or SmartSeed, politely explain that you are mainly designed to help with gardening and SmartSeed.

User question:
${message.trim()}
`;

    // Call Gemini
    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    const reply = response.text;

    if (!reply) {
      throw new Error("Gemini returned an empty response");
    }

    // Save chat to database
    await pool.query(
  `INSERT INTO ai_chats (user_id, user_message, ai_response)
   VALUES ($1, $2, $3)`,
  [userId, message.trim(), reply]
);

    // Find products mentioned by Gemini response
    const recommendedProducts = products.filter((product) =>
      reply.toLowerCase().includes(product.name.toLowerCase())
    );

    // Send response
    res.status(200).json({
      reply,
      products: recommendedProducts,
    });
  } catch (error) {
    console.error("Gemini AI error:", error);

    // Gemini rate limit / quota error
    if (error.status === 429) {
      return res.status(429).json({
        message:
          "SmartSeed AI is temporarily busy because the Gemini free-tier limit has been reached. Please try again later.",
      });
    }

    // Gemini authentication error
    if (error.status === 401 || error.status === 403) {
      return res.status(500).json({
        message:
          "SmartSeed AI API key is invalid or not authorized. Please check the backend configuration.",
      });
    }

    // Gemini model / API error
    if (error.status === 404) {
      return res.status(500).json({
        message:
          "SmartSeed AI model is currently unavailable. Please check the Gemini model configuration.",
      });
    }

    // General error
    res.status(500).json({
      message: "AI service failed. Please try again.",
    });
  }
};

const getChatHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT
        id,
        user_message,
        ai_response,
        created_at
       FROM ai_chats
       WHERE user_id = $1
       ORDER BY created_at ASC`,
      [userId]
    );

    res.status(200).json(result.rows);
  } catch (error) {
    console.error("Get AI chat history error:", error);

    res.status(500).json({
      message: "Failed to fetch chat history",
    });
  }
};

module.exports = {
  chatWithAI,
  getChatHistory,
};