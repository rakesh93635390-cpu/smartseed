
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  FiMapPin,
  FiPhone,
  FiUser,
  FiCreditCard,
} from "react-icons/fi";
import { useCart } from "../context/CartContext";
import Swal from "sweetalert2";
import Loader from "../components/Loader";

const Checkout = () => {
  const { cartItems, clearCart } = useCart();
  const navigate = useNavigate();

  // Loading state
  const [loading, setLoading] = useState(true);

  // Place order loading state
  const [placingOrder, setPlacingOrder] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    city: "",
    payment: "Cash on Delivery",
  });

  // ================= CHECKOUT PAGE LOADING =================
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // ================= TOTAL PRICE =================
  const totalPrice = cartItems.reduce(
    (total, item) =>
      total + Number(item.price) * Number(item.quantity),
    0
  );

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ================= PLACE ORDER =================
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent double click
    if (placingOrder) {
      return;
    }

    // Check cart
    if (cartItems.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "🛒 Cart is Empty!",
        text: "Please add some products before placing your order.",
        confirmButtonColor: "#16a34a",
      });

      return;
    }

    // Get JWT token
    const token = localStorage.getItem("smartseed-token");

    // Check login
    if (!token) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login before placing your order.",
        confirmButtonColor: "#16a34a",
      }).then(() => {
        navigate("/login");
      });

      return;
    }

    // Get logged-in user
    let user = null;

    try {
      const savedUser = localStorage.getItem("smartseed-user");

      user = savedUser ? JSON.parse(savedUser) : null;
    } catch (error) {
      console.error("Failed to read user data:", error);
    }

    // Check user email
    if (!user?.email) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Your login session is invalid. Please login again.",
        confirmButtonColor: "#16a34a",
      }).then(() => {
        localStorage.removeItem("smartseed-token");
        localStorage.removeItem("smartseed-user");

        navigate("/login");
      });

      return;
    }

    // Start placing order
    setPlacingOrder(true);

    try {
      // ================= ORDER DATA =================
      const orderData = {
        shippingName: formData.name.trim(),
        shippingEmail: user.email,
        shippingPhone: formData.phone.trim(),
        shippingAddress: `${formData.address.trim()}, ${formData.city.trim()}`,

        // IMPORTANT:
        // Use actual product ID, not cart item ID
        items: cartItems.map((item) => ({
          productId: Number(
            item.productId || item.product_id
          ),

          productName:
            item.productName ||
            item.product_name ||
            item.name,

          productImage:
            item.productImage ||
            item.product_image ||
            item.image,

          quantity: Number(item.quantity),

          price: Number(item.price),
        })),
      };

      // Check product IDs
      const invalidProduct = orderData.items.some(
        (item) =>
          !item.productId ||
          Number.isNaN(item.productId)
      );

      if (invalidProduct) {
        throw new Error(
          "Product ID is missing. Please refresh your cart and try again."
        );
      }

      console.log("Order Data:", orderData);

      // ================= BACKEND REQUEST =================
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/orders`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },

          body: JSON.stringify(orderData),
        }
      );

      const data = await response.json();

      // ================= TOKEN ERROR =================
      if (response.status === 401) {
        localStorage.removeItem("smartseed-token");
        localStorage.removeItem("smartseed-user");

        throw new Error(
          "Your login session has expired. Please login again."
        );
      }

      // ================= OTHER BACKEND ERROR =================
      if (!response.ok) {
        throw new Error(
          data.message || "Failed to place order"
        );
      }

      // ================= ORDER NUMBER =================
      const orderNumber = `SS-${data.order.id}`;

      // ================= SAVE LAST ORDER =================
      localStorage.setItem(
        "smartseed-last-order",
        JSON.stringify({
          orderNumber,

          order: {
            ...data.order,
            items: orderData.items,
          },
        })
      );

      // ================= CLEAR CART =================
      clearCart();

      // ================= SUCCESS ALERT =================
      Swal.fire({
        title: "🌱 Order Placed!",

        html: `
          <div style="margin-top:10px">
            <p style="font-size:15px;color:#6b7280">
              Your garden products are on the way!
            </p>

            <div style="
              margin-top:15px;
              padding:12px;
              border-radius:12px;
              background:#ecfdf5;
              color:#047857;
              font-weight:700;
            ">
              Order #${orderNumber}
            </div>
          </div>
        `,

        icon: "success",

        confirmButtonText: "View Order",

        confirmButtonColor: "#16a34a",

        showClass: {
          popup: "smartseed-order-show",
        },

        hideClass: {
          popup: "smartseed-order-hide",
        },
      }).then(() => {
        navigate("/order-success");
      });
    } catch (error) {
      console.error("Place order error:", error);

      // ================= LOGIN SESSION ERROR =================
      if (
        error.message.includes("session has expired")
      ) {
        Swal.fire({
          icon: "warning",
          title: "Session Expired",
          text: "Please login again to place your order.",
          confirmButtonText: "Login",
          confirmButtonColor: "#16a34a",
        }).then(() => {
          navigate("/login");
        });

        return;
      }

      // ================= GENERAL ORDER ERROR =================
      Swal.fire({
        icon: "error",

        title: "Order Failed",

        text:
          error.message ||
          "Unable to place your order. Please try again.",

        confirmButtonText: "Okay",

        confirmButtonColor: "#16a34a",
      });
    } finally {
      setPlacingOrder(false);
    }
  };

  // ================= LOADER =================
  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* ================= HEADER ================= */}
      <section className="bg-gradient-to-br from-green-950 via-green-800 to-emerald-500 px-6 py-14 text-center text-white">
        <h1 className="text-4xl font-bold">
          Checkout
        </h1>

        <p className="mt-2 text-white/75">
          Complete your order
        </p>
      </section>

      {/* ================= MAIN ================= */}
      <main className="mx-auto max-w-7xl px-5 py-10">
        {/* ================= EMPTY CART ================= */}
        {cartItems.length === 0 ? (
          <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-gray-800">
              Your cart is empty
            </h2>

            <p className="mt-2 text-gray-500">
              Please add some products before checkout.
            </p>

            <Link
              to="/seeds"
              className="mt-6 inline-block rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          /* ================= CHECKOUT FORM ================= */
          <form
            onSubmit={handleSubmit}
            className="grid gap-8 lg:grid-cols-3"
          >
            {/* ================= CUSTOMER DETAILS ================= */}
            <div className="rounded-3xl bg-white p-6 shadow-sm lg:col-span-2">
              <h2 className="text-2xl font-bold text-gray-800">
                Delivery Details
              </h2>

              {/* ================= NAME ================= */}
              <div className="mt-6">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="flex items-center rounded-xl border border-gray-200 px-4 transition focus-within:border-green-500">
                  <FiUser className="text-gray-400" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                    className="w-full px-3 py-3 outline-none"
                  />
                </div>
              </div>

              {/* ================= PHONE ================= */}
              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>

                <div className="flex items-center rounded-xl border border-gray-200 px-4 transition focus-within:border-green-500">
                  <FiPhone className="text-gray-400" />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    required
                    className="w-full px-3 py-3 outline-none"
                  />
                </div>
              </div>

              {/* ================= ADDRESS ================= */}
              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Address
                </label>

                <div className="flex items-start rounded-xl border border-gray-200 px-4 transition focus-within:border-green-500">
                  <FiMapPin className="mt-4 text-gray-400" />

                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="Enter your delivery address"
                    required
                    rows="4"
                    className="w-full resize-none px-3 py-3 outline-none"
                  />
                </div>
              </div>

              {/* ================= CITY ================= */}
              <div className="mt-5">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  City
                </label>

                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter your city"
                  required
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none transition focus:border-green-500"
                />
              </div>

              {/* ================= PAYMENT ================= */}
              <div className="mt-6">
                <h3 className="mb-3 text-lg font-bold text-gray-800">
                  Payment Method
                </h3>

                <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-green-200 bg-green-50 p-4">
                  <input
                    type="radio"
                    name="payment"
                    value="Cash on Delivery"
                    checked={
                      formData.payment ===
                      "Cash on Delivery"
                    }
                    onChange={handleChange}
                  />

                  <FiCreditCard className="text-green-600" />

                  <span className="font-semibold text-gray-700">
                    Cash on Delivery
                  </span>
                </label>
              </div>
            </div>

            {/* ================= ORDER SUMMARY ================= */}
            <div className="h-fit rounded-3xl bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-gray-800">
                Order Summary
              </h2>

              <div className="mt-5 space-y-4">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold text-gray-800">
                        {item.productName ||
                          item.product_name ||
                          item.name}
                      </p>

                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="font-semibold text-green-700">
                      ₹
                      {(
                        Number(item.price) *
                        Number(item.quantity)
                      ).toFixed(2)}
                    </p>
                  </div>
                ))}
              </div>

              {/* ================= TOTAL ================= */}
              <div className="mt-6 border-t pt-5">
                <div className="flex justify-between">
                  <span className="text-lg font-bold text-gray-800">
                    Total
                  </span>

                  <span className="text-2xl font-bold text-green-700">
                    ₹{totalPrice.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* ================= PLACE ORDER ================= */}
              <button
                type="submit"
                disabled={placingOrder}
                className={`mt-7 w-full rounded-xl bg-gradient-to-r from-green-600 to-emerald-500 py-3.5 font-semibold text-white shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl active:scale-[0.98] ${
                  placingOrder
                    ? "cursor-not-allowed opacity-70"
                    : ""
                }`}
              >
                {placingOrder
                  ? "Placing Order..."
                  : "Place Order"}
              </button>

              {/* ================= BACK TO CART ================= */}
              <Link
                to="/cart"
                className="mt-4 block text-center text-sm font-semibold text-green-600 transition hover:text-green-700"
              >
                Back to Cart
              </Link>
            </div>
          </form>
        )}
      </main>
    </div>
  );
};

export default Checkout;