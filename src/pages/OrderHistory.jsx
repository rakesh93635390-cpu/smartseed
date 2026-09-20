
import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  FiPackage,
  FiCalendar,
  FiShoppingBag,
  FiArrowLeft,
} from "react-icons/fi";
import Loader from "../components/Loader";

const OrderHistory = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem("smartseed-token");

        if (!token) {
          setError("Please login to view your orders.");
          return;
        }

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/orders/my-orders`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch orders");
        }

        setOrders(Array.isArray(data.orders) ? data.orders : []);
      } catch (error) {
        console.error("Get orders error:", error);

        setError(error.message || "Unable to load your orders.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  // Show loader
  if (loading) {
    return <Loader />;
  }

  // Login required
  if (!localStorage.getItem("smartseed-token")) {
    return <Navigate to="/login" replace />;
  }

  // Error
  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 px-5">
        <div className="rounded-3xl bg-white p-8 text-center shadow-sm">
          <FiPackage
            size={45}
            className="mx-auto text-red-500"
          />

          <h2 className="mt-4 text-2xl font-bold text-gray-800">
            Unable to Load Orders
          </h2>

          <p className="mt-2 text-gray-500">
            {error}
          </p>

          <Link
            to="/"
            className="mt-6 inline-block rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  // No orders
  if (orders.length === 0) {
    return (
      <div className="min-h-screen overflow-x-hidden bg-gray-50">
        {/* Header */}
        <section className="bg-gradient-to-br from-green-950 via-green-800 to-emerald-500 px-4 py-12 text-center text-white sm:px-6 sm:py-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg sm:h-20 sm:w-20">
            <FiPackage
              size={36}
              className="text-green-600 sm:hidden"
            />

            <FiPackage
              size={45}
              className="hidden text-green-600 sm:block"
            />
          </div>

          <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
            My Orders
          </h1>

          <p className="mt-2 text-sm text-white/80 sm:text-base">
            View your SmartSeed order history
          </p>
        </section>

        {/* Empty Orders */}
        <main className="mx-auto flex min-h-[400px] w-full max-w-5xl items-center justify-center px-4 py-10">
          <div className="text-center">
            <FiPackage
              size={60}
              className="mx-auto text-gray-300"
            />

            <h2 className="mt-5 text-2xl font-bold text-gray-800">
              No Orders Yet
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't placed any orders yet.
            </p>

            <Link
              to="/seeds"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              <FiShoppingBag size={18} />
              Start Shopping
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen overflow-x-hidden bg-gray-50">
      {/* Header */}
      <section className="bg-gradient-to-br from-green-950 via-green-800 to-emerald-500 px-4 py-12 text-center text-white sm:px-6 sm:py-16">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-lg sm:h-20 sm:w-20">
          <FiPackage
            size={36}
            className="text-green-600 sm:hidden"
          />

          <FiPackage
            size={45}
            className="hidden text-green-600 sm:block"
          />
        </div>

        <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
          My Orders
        </h1>

        <p className="mt-2 text-sm text-white/80 sm:text-base">
          View your SmartSeed order history
        </p>
      </section>

      {/* Main */}
      <main className="mx-auto w-full max-w-5xl px-4 py-7 sm:px-6 sm:py-10">
        {/* All Orders */}
        <div className="space-y-6">
          {orders.map((order) => (
            <div
              key={order.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:shadow-md sm:rounded-3xl"
            >
              {/* Order Header */}
              <div className="border-b border-gray-100 p-5 sm:p-6">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                      Order Number
                    </p>

                    <h2 className="mt-1 break-all text-xl font-bold text-green-700">
                      #SS-{order.id}
                    </h2>
                  </div>

                  {/* Status */}
                  <div className="flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                    <span className="h-2.5 w-2.5 rounded-full bg-green-500" />

                    {order.status || "Confirmed"}
                  </div>
                </div>

                {/* Date */}
                <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                  <FiCalendar size={16} />

                  <span>
                    {new Date(order.created_at).toLocaleDateString()}
                  </span>
                </div>
              </div>

              {/* Products */}
              <div className="p-5 sm:p-6">
                <h3 className="mb-5 text-lg font-bold text-gray-800">
                  Ordered Products
                </h3>

                <div className="space-y-4">
                  {Array.isArray(order.items) &&
                    order.items.map((item, index) => (
                      <div
                        key={`${item.productId || item.product_id}-${index}`}
                        className="flex min-w-0 items-center gap-3 rounded-2xl border border-gray-100 p-3 transition hover:shadow-sm sm:gap-4 sm:p-4"
                      >
                        {/* Image */}
                        {item.productImage || item.product_image ? (
                          <img
                            src={item.productImage || item.product_image}
                            alt={item.productName || item.product_name}
                            className="h-16 w-16 shrink-0 rounded-xl object-cover sm:h-20 sm:w-20"
                          />
                        ) : (
                          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 sm:h-20 sm:w-20">
                            <FiPackage size={24} />
                          </div>
                        )}

                        {/* Product Details */}
                        <div className="min-w-0 flex-1">
                          <h4 className="truncate text-sm font-bold text-gray-800 sm:text-base">
                            {item.productName || item.product_name}
                          </h4>

                          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                            Quantity: {item.quantity}
                          </p>

                          <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                            Price: ₹{Number(item.price)}
                          </p>
                        </div>

                        {/* Item Total */}
                        <div className="shrink-0 text-right">
                          <p className="text-sm font-bold text-green-700 sm:text-base">
                            ₹
                            {Number(item.price) * Number(item.quantity)}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>

              {/* Order Total */}
              <div className="border-t border-gray-100 bg-gray-50 p-5 sm:p-6">
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-800">
                    Order Total
                  </span>

                  <span className="text-2xl font-bold text-green-700">
                    ₹{Number(order.total_amount)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            <FiShoppingBag size={18} />
            Continue Shopping
          </Link>

          <Link
            to="/profile"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-600 px-7 py-3 font-semibold text-green-600 transition hover:bg-green-50"
          >
            <FiArrowLeft size={18} />
            Back to Profile
          </Link>
        </div>
      </main>
    </div>
  );
};

export default OrderHistory;
