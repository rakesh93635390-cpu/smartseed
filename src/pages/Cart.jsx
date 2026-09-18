import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiTrash2,
  FiMinus,
  FiPlus,
  FiShoppingBag,
} from "react-icons/fi";
import { useCart } from "../context/CartContext";
import Footer from "../components/Footer";
import Swal from "sweetalert2";

const Cart = () => {
  const {
    cartItems,
    removeFromCart,
    increaseQuantity,
    decreaseQuantity,
  } = useCart();

  const [loading, setLoading] = useState(true);

  // Loading simulation
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Calculate total price
  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * item.quantity,
    0
  );

  // Remove product
  const handleRemove = (id, name) => {
    Swal.fire({
      title: "Remove Product?",
      text: `${name} will be removed from your cart.`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, Remove",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#16a34a",
    }).then((result) => {
      if (result.isConfirmed) {
        removeFromCart(id);

        Swal.fire({
          icon: "success",
          title: "Removed!",
          text: `${name} removed from cart.`,
          showConfirmButton: false,
          timer: 1200,
        });
      }
    });
  };

  // Increase quantity with stock check
  const handleIncrease = (item) => {
    const stock = Number(item.stock) || 0;

    if (item.quantity >= stock) {
      Swal.fire({
        icon: "warning",
        title: "Stock Limit Reached",
        text: `Only ${stock} item(s) available for ${item.name}.`,
        confirmButtonColor: "#16a34a",
      });

      return;
    }

    increaseQuantity(item.id);
  };

  // Total number of items
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ================= HEADER ================= */}
      <section className="bg-gradient-to-br from-green-950 via-green-800 to-emerald-500 px-6 py-14 text-center text-white">
        <div className="text-5xl">🛒</div>

        <h1 className="mt-4 text-4xl font-bold">
          Your Cart
        </h1>

        <p className="mt-2 text-white/75">
          Review your selected products
        </p>
      </section>

      {/* ================= CART CONTENT ================= */}
      <main className="mx-auto max-w-7xl px-5 py-10 sm:px-6">

        {/* ================= LOADING ================= */}
        {loading ? (
          <div className="grid gap-8 lg:grid-cols-3">

            {/* Cart Skeletons */}
            <div className="space-y-5 lg:col-span-2">

              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="flex animate-pulse flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm sm:flex-row sm:items-center"
                >

                  {/* Image */}
                  <div className="h-28 w-full shrink-0 rounded-xl bg-gray-200 sm:w-28" />

                  {/* Details */}
                  <div className="flex-1 space-y-3">
                    <div className="h-3 w-24 rounded bg-gray-200" />

                    <div className="h-5 w-40 rounded bg-gray-200" />

                    <div className="h-4 w-20 rounded bg-gray-200" />
                  </div>

                  {/* Quantity */}
                  <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-lg bg-gray-200" />

                    <div className="h-4 w-6 rounded bg-gray-200" />

                    <div className="h-9 w-9 rounded-lg bg-gray-200" />
                  </div>

                  {/* Price */}
                  <div className="space-y-3 sm:text-right">
                    <div className="ml-auto h-5 w-20 rounded bg-gray-200" />

                    <div className="ml-auto h-4 w-16 rounded bg-gray-200" />
                  </div>

                </div>
              ))}

            </div>

            {/* Order Summary Skeleton */}
            <div className="h-fit animate-pulse rounded-3xl bg-white p-6 shadow-sm">

              <div className="h-6 w-36 rounded bg-gray-200" />

              <div className="mt-7 space-y-5">

                <div className="flex justify-between">
                  <div className="h-4 w-16 rounded bg-gray-200" />
                  <div className="h-4 w-8 rounded bg-gray-200" />
                </div>

                <div className="flex justify-between">
                  <div className="h-4 w-20 rounded bg-gray-200" />
                  <div className="h-4 w-12 rounded bg-gray-200" />
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between">
                    <div className="h-5 w-16 rounded bg-gray-200" />
                    <div className="h-6 w-24 rounded bg-gray-200" />
                  </div>
                </div>

              </div>

              <div className="mt-7 h-12 w-full rounded-xl bg-gray-200" />

              <div className="mx-auto mt-5 h-4 w-32 rounded bg-gray-200" />

            </div>

          </div>

        ) : cartItems.length === 0 ? (

          /* ================= EMPTY CART ================= */
          <div className="rounded-3xl bg-white px-6 py-16 text-center shadow-sm">

            <div className="text-6xl">
              🛒
            </div>

            <h2 className="mt-5 text-2xl font-bold text-gray-800">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-500">
              Add some seeds, plants or gardening products.
            </p>

            <Link
              to="/seeds"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              <FiShoppingBag size={18} />
              Continue Shopping
            </Link>

          </div>

        ) : (

          /* ================= CART PRODUCTS ================= */
          <div className="grid gap-8 lg:grid-cols-3">

            {/* ================= CART PRODUCTS ================= */}
            <div className="space-y-5 lg:col-span-2">

              {cartItems.map((item) => {
                const stock = Number(item.stock) || 0;

                const isOutOfStock = stock <= 0;

                const stockLimitReached =
                  item.quantity >= stock;

                return (
                  <div
                    key={item.id}
                    className="flex flex-col gap-5 rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-md sm:flex-row sm:items-center"
                  >

                    {/* Product Image */}
                    <Link
                      to={`/product/${item.id}`}
                      className="h-28 w-full shrink-0 overflow-hidden rounded-xl bg-green-50 sm:w-28"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover transition duration-300 hover:scale-105"
                      />
                    </Link>

                    {/* Product Details */}
                    <div className="flex-1">

                      <p className="text-xs font-semibold uppercase tracking-wide text-green-600">
                        {item.category}
                      </p>

                      <h3 className="mt-1 text-lg font-bold text-gray-800">
                        {item.name}
                      </h3>

                      <p className="mt-2 font-bold text-green-700">
                        ₹{Number(item.price).toFixed(2)}
                      </p>

                      {/* Stock Information */}
                      <div className="mt-2">

                        {isOutOfStock ? (
                          <span className="text-sm font-semibold text-red-600">
                            Out of Stock
                          </span>
                        ) : (
                          <span className="text-sm font-medium text-gray-500">
                            {stock} item(s) available
                          </span>
                        )}

                      </div>

                      {/* Cart Quantity Information */}
                      {!isOutOfStock && (
                        <p className="mt-1 text-xs text-gray-400">
                          {item.quantity} item(s) in your cart
                        </p>
                      )}

                    </div>

                    {/* ================= QUANTITY ================= */}
                    <div className="flex items-center gap-3">

                      {/* Minus */}
                      <button
                        type="button"
                        onClick={() =>
                          decreaseQuantity(item.id)
                        }
                        disabled={item.quantity <= 1}
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition ${
                          item.quantity <= 1
                            ? "cursor-not-allowed border-gray-100 text-gray-300"
                            : "border-gray-200 text-gray-600 hover:border-green-500 hover:text-green-600"
                        }`}
                      >
                        <FiMinus size={15} />
                      </button>

                      {/* Quantity */}
                      <span className="w-6 text-center font-semibold text-gray-800">
                        {item.quantity}
                      </span>

                      {/* Plus */}
                      <button
                        type="button"
                        onClick={() => handleIncrease(item)}
                        disabled={
                          isOutOfStock ||
                          stockLimitReached
                        }
                        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition ${
                          isOutOfStock ||
                          stockLimitReached
                            ? "cursor-not-allowed border-gray-100 text-gray-300"
                            : "border-gray-200 text-gray-600 hover:border-green-500 hover:text-green-600"
                        }`}
                      >
                        <FiPlus size={15} />
                      </button>

                    </div>

                    {/* ================= TOTAL + REMOVE ================= */}
                    <div className="text-right">

                      <p className="font-bold text-gray-800">
                        ₹
                        {(
                          Number(item.price) *
                          item.quantity
                        ).toFixed(2)}
                      </p>

                      {/* Stock limit message */}
                      {stockLimitReached &&
                        !isOutOfStock && (
                          <p className="mt-1 text-xs font-medium text-orange-500">
                            Maximum stock reached
                          </p>
                        )}

                      <button
                        type="button"
                        onClick={() =>
                          handleRemove(
                            item.id,
                            item.name
                          )
                        }
                        className="mt-2 inline-flex items-center gap-1 text-sm text-red-500 transition hover:text-red-700"
                      >
                        <FiTrash2 size={15} />
                        Remove
                      </button>

                    </div>

                  </div>
                );
              })}

            </div>

            {/* ================= ORDER SUMMARY ================= */}
            <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">

              <h2 className="text-xl font-bold text-gray-800">
                Order Summary
              </h2>

              <div className="mt-6 space-y-4">

                {/* Items */}
                <div className="flex justify-between text-gray-600">
                  <span>Items</span>

                  <span>
                    {totalItems}
                  </span>
                </div>

                {/* Delivery */}
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>

                  <span className="font-semibold text-green-600">
                    FREE
                  </span>
                </div>

                {/* Total */}
                <div className="border-t pt-4">

                  <div className="flex items-center justify-between">

                    <span className="text-lg font-bold text-gray-800">
                      Total
                    </span>

                    <span className="text-2xl font-bold text-green-700">
                      ₹{totalPrice.toFixed(2)}
                    </span>

                  </div>

                </div>

              </div>

              {/* Checkout */}
              <Link
                to="/checkout"
                className="mt-7 block w-full rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 py-3.5 text-center font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
              >
                Proceed to Checkout
              </Link>

              {/* Continue Shopping */}
              <Link
                to="/plants"
                className="mt-4 block text-center text-sm font-semibold text-green-600 hover:text-green-700"
              >
                Continue Shopping
              </Link>

            </div>

          </div>
        )}

      </main>

      <Footer />

    </div>
  );
};

export default Cart;