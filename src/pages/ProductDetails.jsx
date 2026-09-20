import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  FiArrowLeft,
  FiShoppingCart,
  FiMinus,
  FiPlus,
  FiHeart,
  FiTruck,
  FiShield,
  FiCheck,
  FiAlertCircle,
} from "react-icons/fi";
import { useCart } from "../context/CartContext";
import Swal from "sweetalert2";
import Loader from "../components/Loader";

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { addToCart, cartItems } = useCart();

  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [liked, setLiked] = useState(false);
  const [likeLoading, setLikeLoading] = useState(false);

  // Fetch Product
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        setProduct(data);
        setQuantity(1);
      } catch (error) {
        console.error("Fetch product error:", error);
        setError("Unable to load product. Please try again.");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  // Like Product
  const handleLike = async () => {
    if (!product || liked || likeLoading) return;

    try {
      setLikeLoading(true);

      const response = await fetch(
       `${import.meta.env.VITE_API_URL}/api/products/${product.id}/like`,
        {
          method: "POST",
        }
      );

      if (!response.ok) {
        throw new Error("Failed to like product");
      }

      const data = await response.json();

      setProduct((prev) => ({
        ...prev,
        likes: data.likes,
      }));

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

  // Loading
  if (loading) {
    return <Loader />;
  }

  // Error
  if (error) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-5">
        <div className="text-center">
          <FiAlertCircle
            size={50}
            className="mx-auto text-red-500"
          />

          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            Unable to Load Product
          </h2>

          <p className="mt-2 text-gray-500">
            {error}
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  // Product Not Found
  if (!product) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-5">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-800">
            Product Not Found
          </h2>

          <p className="mt-3 text-gray-500">
            The product you're looking for doesn't exist.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            <FiArrowLeft size={18} />
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Current product quantity already in cart
  const cartItem = cartItems.find(
    (item) => item.id === product.id
  );

  const cartQuantity = cartItem?.quantity || 0;

  // Remaining stock that can still be added
  const availableToAdd =
    Math.max(0, Number(product.stock) - cartQuantity);

  const isOutOfStock = Number(product.stock) <= 0;
  const isCartLimitReached = availableToAdd <= 0;

  // Increase Quantity
  const increaseQuantity = () => {
    if (!product || availableToAdd <= 0) return;

    if (quantity < availableToAdd) {
      setQuantity((prev) => prev + 1);
    }
  };

  // Decrease Quantity
  const decreaseQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  // Add To Cart
  const handleAddToCart = () => {
    if (!product) return;

    if (isOutOfStock) {
      Swal.fire({
        icon: "warning",
        title: "Out of Stock",
        text: `${product.name} is currently out of stock.`,
        confirmButtonColor: "#16a34a",
      });
      return;
    }

    if (availableToAdd <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Stock Limit Reached",
        text: "You already have the maximum available quantity in your cart.",
        confirmButtonColor: "#16a34a",
      });
      return;
    }

    if (quantity > availableToAdd) {
      Swal.fire({
        icon: "warning",
        title: "Stock Limit Reached",
        text: `Only ${availableToAdd} more item(s) can be added.`,
        confirmButtonColor: "#16a34a",
      });
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        image: product.image,
        name: product.name,
        category: product.category,
        price: Number(product.price),
      });
    }

    Swal.fire({
      icon: "success",
      title: "Added to Cart!",
      text: `${product.name} added successfully`,
      showConfirmButton: false,
      timer: 1500,
      toast: true,
      position: "top-end",
    });
  };

  // Buy Now
  const handleBuyNow = () => {
    if (!product) return;

    if (isOutOfStock) {
      Swal.fire({
        icon: "warning",
        title: "Out of Stock",
        text: `${product.name} is currently out of stock.`,
        confirmButtonColor: "#16a34a",
      });
      return;
    }

    if (availableToAdd <= 0) {
      Swal.fire({
        icon: "warning",
        title: "Stock Limit Reached",
        text: "You already have the maximum available quantity in your cart.",
        confirmButtonColor: "#16a34a",
      });
      return;
    }

    if (quantity > availableToAdd) {
      Swal.fire({
        icon: "warning",
        title: "Stock Limit Reached",
        text: `Only ${availableToAdd} more item(s) can be added.`,
        confirmButtonColor: "#16a34a",
      });
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        image: product.image,
        name: product.name,
        category: product.category,
        price: Number(product.price),
      });
    }

    navigate("/checkout");
  };

  const totalPrice =
    Number(product.price) * quantity;

  return (
    <div className="min-h-screen bg-[#f7f8f5] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-600 transition hover:text-green-600"
        >
          <FiArrowLeft size={18} />
          Back
        </button>

        {/* Main Product Section */}
        <div className="grid gap-8 rounded-3xl bg-white p-5 shadow-sm sm:p-8 lg:grid-cols-2">

          {/* Product Image */}
          <div className="relative">

            <div className="h-[400px] overflow-hidden rounded-2xl bg-green-50 sm:h-[500px]">
              <img
                src={product.image}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Heart Button */}
            <button
              type="button"
              onClick={handleLike}
              disabled={liked || likeLoading}
              className="absolute right-6 top-6 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white shadow-lg transition duration-300 hover:scale-110 disabled:cursor-not-allowed"
            >
              <FiHeart
                size={21}
                className={
                  liked
                    ? "fill-red-500 text-red-500"
                    : "text-gray-500"
                }
              />
            </button>
          </div>

          {/* Product Information */}
          <div className="flex flex-col justify-center">

            {/* Category */}
            <p className="text-sm font-semibold uppercase tracking-wider text-green-600">
              {product.category}
            </p>

            {/* Name */}
            <h1 className="mt-3 text-3xl font-bold text-gray-800 sm:text-4xl">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1">
                <span className="text-yellow-500">
                  ★
                </span>

                <span className="font-semibold text-gray-700">
                  {product.rating || 0}
                </span>

                <span className="text-sm text-gray-500">
                  ({product.reviews || 0} reviews)
                </span>
              </div>
            </div>

            {/* Like Count */}
            <button
              type="button"
              onClick={handleLike}
              disabled={liked || likeLoading}
              className={`mt-3 flex items-center gap-2 text-sm font-medium transition ${
                liked
                  ? "text-red-500"
                  : "text-gray-500 hover:text-red-500"
              }`}
            >
              <FiHeart
                size={19}
                className={
                  liked
                    ? "fill-red-500"
                    : ""
                }
              />

              <span>
                {product.likes || 0} Likes
              </span>
            </button>

            {/* Price */}
            <div className="mt-6 flex items-center gap-3">
              <span className="text-3xl font-bold text-green-700">
                ₹{Number(product.price).toFixed(2)}
              </span>

              {product.old_price && (
                <span className="text-lg text-gray-400 line-through">
                  ₹{Number(product.old_price).toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="mt-6 leading-7 text-gray-600">
              {product.description ||
                "High-quality gardening product suitable for your home garden."}
            </p>

            {/* Stock */}
            <div className="mt-5 flex items-center gap-2">
              <FiCheck
                size={18}
                className={
                  !isOutOfStock
                    ? "text-green-600"
                    : "text-red-500"
                }
              />

              <span
                className={
                  !isOutOfStock
                    ? "font-medium text-green-600"
                    : "font-medium text-red-500"
                }
              >
                {!isOutOfStock
                  ? `${product.stock} items in stock`
                  : "Out of stock"}
              </span>
            </div>

            {/* Already In Cart */}
            {!isOutOfStock && cartQuantity > 0 && (
              <p className="mt-2 text-sm text-gray-500">
                Already in cart:{" "}
                <span className="font-semibold text-gray-700">
                  {cartQuantity}
                </span>
              </p>
            )}

            {/* Quantity */}
            {!isOutOfStock && !isCartLimitReached && (
              <div className="mt-7">

                <p className="mb-2 text-sm font-semibold text-gray-700">
                  Quantity
                </p>

                <div className="flex w-fit items-center overflow-hidden rounded-xl border border-gray-300">

                  {/* Minus */}
                  <button
                    type="button"
                    onClick={decreaseQuantity}
                    disabled={quantity <= 1}
                    className="flex h-11 w-11 items-center justify-center text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FiMinus size={17} />
                  </button>

                  {/* Quantity */}
                  <span className="flex h-11 w-12 items-center justify-center border-x border-gray-300 font-semibold text-gray-800">
                    {quantity}
                  </span>

                  {/* Plus */}
                  <button
                    type="button"
                    onClick={increaseQuantity}
                    disabled={quantity >= availableToAdd}
                    className="flex h-11 w-11 items-center justify-center text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <FiPlus size={17} />
                  </button>

                </div>

                {/* Remaining stock */}
                <p className="mt-2 text-xs text-gray-500">
                  You can add up to{" "}
                  <span className="font-semibold">
                    {availableToAdd}
                  </span>{" "}
                  more item(s).
                </p>
              </div>
            )}

            {/* Cart Limit Message */}
            {!isOutOfStock && isCartLimitReached && (
              <div className="mt-6 rounded-xl bg-orange-50 px-4 py-3 text-sm font-medium text-orange-700">
                You already have the maximum available quantity of
                this product in your cart.
              </div>
            )}

            {/* Total */}
            {!isOutOfStock && !isCartLimitReached && (
              <div className="mt-6 flex items-center justify-between rounded-xl bg-green-50 px-4 py-4">

                <span className="font-medium text-gray-700">
                  Total Price
                </span>

                <span className="text-xl font-bold text-green-700">
                  ₹{totalPrice.toFixed(2)}
                </span>

              </div>
            )}

            {/* Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">

              {/* Add To Cart */}
              <button
                type="button"
                onClick={handleAddToCart}
                disabled={
                  isOutOfStock || isCartLimitReached
                }
                className="flex flex-1 items-center justify-center gap-2 rounded-xl border-2 border-green-600 py-3.5 font-semibold text-green-600 transition hover:bg-green-50 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-400"
              >
                <FiShoppingCart size={19} />

                {isOutOfStock
                  ? "Out of Stock"
                  : isCartLimitReached
                  ? "Stock Limit Reached"
                  : "Add to Cart"}
              </button>

              {/* Buy Now */}
              <button
                type="button"
                onClick={handleBuyNow}
                disabled={
                  isOutOfStock || isCartLimitReached
                }
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-600 py-3.5 font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:bg-gray-300"
              >
                {isOutOfStock
                  ? "Out of Stock"
                  : isCartLimitReached
                  ? "Stock Limit Reached"
                  : "Buy Now"}
              </button>

            </div>

          </div>
        </div>

        {/* Benefits */}
        <div className="mt-8 grid gap-4 sm:grid-cols-3">

          {/* Fast Delivery */}
          <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
              <FiTruck size={22} />
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">
                Fast Delivery
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Quick and safe delivery
              </p>
            </div>
          </div>

          {/* Quality Product */}
          <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
              <FiShield size={22} />
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">
                Quality Product
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Trusted gardening products
              </p>
            </div>
          </div>

          {/* Secure Shopping */}
          <div className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-green-50 text-green-600">
              <FiCheck size={22} />
            </div>

            <div>
              <h3 className="font-semibold text-gray-800">
                Secure Shopping
              </h3>

              <p className="mt-1 text-sm text-gray-500">
                Safe and reliable shopping
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};

export default ProductDetails;