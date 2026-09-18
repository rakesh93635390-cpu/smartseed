import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiShoppingCart, FiHeart } from "react-icons/fi";
import { useCart } from "../context/CartContext";
import Swal from "sweetalert2";

const ProductCard = ({
  id,
  image,
  name,
  category,
  price,
  oldPrice,
  likes = 0,
  stock = 0,
}) => {
  const { addToCart, cartItems } = useCart();

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(Number(likes) || 0);
  const [likeLoading, setLikeLoading] = useState(false);

  const availableStock = Number(stock) || 0;

  // Current quantity already in cart
  const cartItem = cartItems.find(
    (item) => item.id === id
  );

  const currentCartQuantity = cartItem?.quantity || 0;

  const isOutOfStock = availableStock <= 0;

  const isStockLimitReached =
    currentCartQuantity >= availableStock;

  // ================= ADD TO CART =================
  const handleAddToCart = () => {
    if (isOutOfStock) {
      Swal.fire({
        icon: "warning",
        title: "Out of Stock",
        text: `${name} is currently out of stock.`,
        confirmButtonColor: "#16a34a",
      });

      return;
    }

    if (isStockLimitReached) {
      Swal.fire({
        icon: "warning",
        title: "Stock Limit Reached",
        text: `Only ${availableStock} item(s) available.`,
        confirmButtonColor: "#16a34a",
      });

      return;
    }

    addToCart({
      id,
      image,
      name,
      category,
      price: Number(price),
      stock: availableStock,
    });

    Swal.fire({
      icon: "success",
      title: "Added to Cart!",
      text: `${name} added successfully`,
      showConfirmButton: false,
      timer: 1500,
      toast: true,
      position: "top-end",
    });
  };

  // ================= LIKE PRODUCT =================
  const handleLike = async () => {
    if (liked || likeLoading) return;

    try {
      setLikeLoading(true);

      const response = await fetch(
        `http://localhost:5000/api/products/${id}/like`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to like product");
      }

      const data = await response.json();

      setLikeCount(data.likes);
      setLiked(true);
    } catch (error) {
      console.error("Like error:", error);

      Swal.fire({
        icon: "error",
        title: "Something went wrong",
        text: "Unable to like this product.",
        confirmButtonColor: "#16a34a",
      });
    } finally {
      setLikeLoading(false);
    }
  };

  return (
    <div className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">

      {/* ================= IMAGE ================= */}
      <div className="relative h-56 overflow-hidden bg-green-50">

        <Link to={`/product/${id}`}>
          <img
            src={image}
            alt={name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          />
        </Link>

        {/* Like Button */}
        <button
          type="button"
          onClick={handleLike}
          disabled={liked || likeLoading}
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-600 shadow-sm transition hover:scale-110 hover:bg-white disabled:cursor-not-allowed"
        >
          <FiHeart
            size={18}
            className={
              liked
                ? "fill-red-500 text-red-500"
                : "text-gray-600"
            }
          />
        </button>

        {/* Out Of Stock Badge */}
        {isOutOfStock && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-semibold text-white">
            Out of Stock
          </span>
        )}
      </div>

      {/* ================= PRODUCT INFORMATION ================= */}
      <div className="p-5">

        {/* Category */}
        <p className="text-xs font-semibold uppercase tracking-wide text-green-600">
          {category}
        </p>

        {/* Product Name */}
        <Link to={`/product/${id}`}>
          <h3 className="mt-2 text-lg font-bold text-gray-800 transition hover:text-green-600">
            {name}
          </h3>
        </Link>

        {/* Price */}
        <div className="mt-3 flex items-center gap-2">

          <span className="text-xl font-bold text-green-700">
            ₹{Number(price).toFixed(2)}
          </span>

          {oldPrice && (
            <span className="text-sm text-gray-400 line-through">
              ₹{Number(oldPrice).toFixed(2)}
            </span>
          )}

        </div>

        {/* Stock */}
        <div className="mt-3 text-sm">

          {isOutOfStock ? (
            <span className="font-semibold text-red-600">
              Out of Stock
            </span>
          ) : (
            <span className="font-medium text-gray-500">
              {availableStock} item(s) available
            </span>
          )}

        </div>

        {/* Likes */}
        <div className="mt-3 flex items-center gap-1 text-sm text-gray-500">

          <FiHeart
            size={16}
            className={
              liked
                ? "fill-red-500 text-red-500"
                : "text-gray-400"
            }
          />

          <span>
            {likeCount} Likes
          </span>

        </div>

        {/* Add To Cart */}
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={
            isOutOfStock ||
            isStockLimitReached
          }
          className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl py-3 font-semibold text-white transition active:scale-[0.98] ${
            isOutOfStock ||
            isStockLimitReached
              ? "cursor-not-allowed bg-gray-400"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          <FiShoppingCart size={18} />

          {isOutOfStock
            ? "Out of Stock"
            : isStockLimitReached
            ? "Stock Limit Reached"
            : "Add to Cart"}
        </button>

      </div>
    </div>
  );
};

export default ProductCard;