import React, { useEffect, useState } from "react";
import {
  FiSend,
  FiTrash2,
  FiUser,
  FiCpu,
  FiSun,
  FiDroplet,
  FiHome,
} from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ReactMarkdown from "react-markdown";

const AIAssistant = () => {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  // Load previous chat history from database
  useEffect(() => {
    const loadChatHistory = async () => {
      try {
        const token = localStorage.getItem("smartseed-token");

        if (!token) return;

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/ai/history`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.message || "Failed to load chat history"
          );
        }

        const historyMessages = [];

        data.forEach((chat) => {
          historyMessages.push({
            id: `user-${chat.id}`,
            type: "user",
            text: chat.user_message,
          });

          historyMessages.push({
            id: `ai-${chat.id}`,
            type: "ai",
            text: chat.ai_response,
            products: [],
          });
        });

        setMessages(historyMessages);
      } catch (error) {
        console.error("Chat history error:", error);
      }
    };

    loadChatHistory();
  }, []);

  // Send message to SmartSeed backend
  const handleSend = async (e) => {
    e.preventDefault();

    if (!message.trim() || loading) return;

    const userMessage = message.trim();

    const token = localStorage.getItem("smartseed-token");

    if (!token) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now(),
          type: "ai",
          text: "Please login to use SmartSeed AI.",
          products: [],
        },
      ]);
      return;
    }

    // Add user message immediately
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        type: "user",
        text: userMessage,
      },
    ]);

    setMessage("");
    setLoading(true);

    try {
      const response = await fetch(
       `${import.meta.env.VITE_API_URL}/api/ai/chat`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            message: userMessage,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "AI request failed"
        );
      }

      // Add AI response + recommended products
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: "ai",
          text: data.reply,
          products: data.products || [],
        },
      ]);
    } catch (error) {
      console.error("AI error:", error);

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now() + 1,
          type: "ai",
          text:
            error.message ||
            "Sorry, I couldn't connect to SmartSeed AI. Please try again.",
          products: [],
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Clear chat
  const clearChat = () => {
    setMessages([]);
    setLoading(false);
  };

  // Example question
  const handleExampleClick = (question) => {
    setMessage(question);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-50">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-emerald-600 px-4 py-14 text-center text-white">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white/20">
          <FiCpu size={32} />
        </div>

        <h1 className="mt-1 text-4xl font-bold sm:text-5xl">
          SmartSeed AI Assistant
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-green-50">
          Ask anything about plants, seeds, gardening, and growing
          your garden smarter.
        </p>
      </div>

      {/* Main Chat Area */}
      <div className="mx-auto max-w-4xl px-4 py-10">
        {/* Clear Chat */}
        {messages.length > 0 && (
          <div className="mb-5 flex justify-end">
            <button
              type="button"
              onClick={clearChat}
              className="flex items-center gap-2 rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-50"
            >
              <FiTrash2 size={16} />
              Clear Chat
            </button>
          </div>
        )}

        {/* Welcome Message */}
        {messages.length === 0 && (
          <>
            <div className="mb-8 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                <FiCpu size={20} />
              </div>

              <div className="rounded-2xl rounded-tl-none border border-green-100 bg-white p-5 shadow-sm">
                <p className="font-semibold text-gray-800">
                  Hello! I'm SmartSeed AI
                </p>

                <p className="mt-2 text-gray-600">
                  I can help you with plants, seeds, watering,
                  sunlight, gardening tips, and more.
                </p>
              </div>
            </div>

            {/* Example Questions */}
            <div className="mb-8 grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  handleExampleClick(
                    "How can I grow tomatoes at home?"
                  )
                }
                className="flex items-center gap-3 rounded-xl border border-green-200 bg-white p-4 text-left text-sm text-gray-700 transition hover:border-green-500 hover:bg-green-50"
              >
                <FiSun
                  size={20}
                  className="shrink-0 text-green-600"
                />
                <span>
                  How can I grow tomatoes at home?
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleExampleClick(
                    "Which plants are good for beginners?"
                  )
                }
                className="flex items-center gap-3 rounded-xl border border-green-200 bg-white p-4 text-left text-sm text-gray-700 transition hover:border-green-500 hover:bg-green-50"
              >
                <FiHome
                  size={20}
                  className="shrink-0 text-green-600"
                />
                <span>
                  Which plants are good for beginners?
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleExampleClick(
                    "How often should I water my plants?"
                  )
                }
                className="flex items-center gap-3 rounded-xl border border-green-200 bg-white p-4 text-left text-sm text-gray-700 transition hover:border-green-500 hover:bg-green-50"
              >
                <FiDroplet
                  size={20}
                  className="shrink-0 text-blue-500"
                />
                <span>
                  How often should I water my plants?
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  handleExampleClick(
                    "Which seeds are suitable for summer?"
                  )
                }
                className="flex items-center gap-3 rounded-xl border border-green-200 bg-white p-4 text-left text-sm text-gray-700 transition hover:border-green-500 hover:bg-green-50"
              >
                <FiSun
                  size={20}
                  className="shrink-0 text-orange-500"
                />
                <span>
                  Which seeds are suitable for summer?
                </span>
              </button>
            </div>
          </>
        )}

        {/* Chat Messages */}
        <div className="space-y-5">
          {messages.map((item) => (
            <div
              key={item.id}
              className={`flex items-start gap-3 ${
                item.type === "user"
                  ? "justify-end"
                  : "justify-start"
              }`}
            >
              {/* AI Icon */}
              {item.type === "ai" && (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                  <FiCpu size={20} />
                </div>
              )}

              {/* Message */}
              <div
                className={`max-w-[80%] rounded-2xl px-5 py-4 ${
                  item.type === "user"
                    ? "rounded-tr-none bg-green-600 text-white"
                    : "rounded-tl-none border border-green-100 bg-white text-gray-700 shadow-sm"
                }`}
              >
                {item.type === "ai" ? (
                  <>
                    {/* AI Answer */}
                    <div className="ai-markdown">
                      <ReactMarkdown>
                        {item.text}
                      </ReactMarkdown>
                    </div>

                    {/* Recommended Products */}
                    {item.products &&
                      item.products.length > 0 && (
                        <div className="mt-5 border-t border-gray-100 pt-4">
                          <h3 className="mb-3 text-lg font-semibold text-green-800">
                            🌱 Recommended Products
                          </h3>

                          <div className="grid gap-3 sm:grid-cols-2">
                            {item.products.map((product) => (
                              <div
                                key={product.id}
                                className="rounded-xl border border-green-100 bg-green-50 p-4 transition hover:shadow-md"
                              >
                                <h4 className="font-semibold text-gray-800">
                                  {product.name}
                                </h4>

                                <p className="mt-1 text-sm text-gray-500">
                                  {product.category}
                                </p>

                                {product.sunlight && (
                                  <p className="mt-2 text-sm text-gray-600">
                                    ☀️ {product.sunlight}
                                  </p>
                                )}

                                {product.water && (
                                  <p className="mt-1 text-sm text-gray-600">
                                    💧 {product.water}
                                  </p>
                                )}

                                {product.soil && (
                                  <p className="mt-1 text-sm text-gray-600">
                                    🌱 {product.soil}
                                  </p>
                                )}

                                <a
                                  href={`/product/${product.id}`}
                                  className="mt-3 inline-block rounded-lg bg-green-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-green-700"
                                >
                                  View Product →
                                </a>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                  </>
                ) : (
                  item.text
                )}
              </div>

              {/* User Icon */}
              {item.type === "user" && (
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gray-700 text-white">
                  <FiUser size={20} />
                </div>
              )}
            </div>
          ))}

          {/* Loading */}
          {loading && (
            <div className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-600 text-white">
                <FiCpu size={20} />
              </div>

              <div className="rounded-2xl rounded-tl-none border border-green-100 bg-white px-5 py-4 shadow-sm">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 animate-bounce rounded-full bg-green-500"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-green-500 [animation-delay:150ms]"></span>
                  <span className="h-2 w-2 animate-bounce rounded-full bg-green-500 [animation-delay:300ms]"></span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input Area */}
        <form
          onSubmit={handleSend}
          className="sticky bottom-4 mt-8 rounded-2xl border border-green-100 bg-white p-3 shadow-lg"
        >
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Ask SmartSeed AI anything..."
              className="h-12 flex-1 rounded-xl bg-gray-50 px-4 text-gray-700 outline-none placeholder:text-gray-400 focus:ring-2 focus:ring-green-200"
            />

            <button
              type="submit"
              disabled={loading}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white transition hover:bg-green-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiSend size={20} />
            </button>
          </div>
        </form>
      </div>

    </div>
  );
};

export default AIAssistant;