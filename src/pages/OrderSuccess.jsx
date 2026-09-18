import React, { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import {
  FiCheckCircle,
  FiPackage,
  FiMapPin,
  FiCalendar,
  FiShoppingBag,
} from "react-icons/fi";
import Loader from "../components/Loader";

const OrderSuccess = () => {
  const [loading, setLoading] = useState(true);
  const [orderData, setOrderData] = useState(null);

  // Load latest order from backend-connected checkout
  useEffect(() => {
    const savedOrder = localStorage.getItem("smartseed-last-order");

    if (savedOrder) {
      try {
        setOrderData(JSON.parse(savedOrder));
      } catch (error) {
        console.error("Order data error:", error);
      }
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  // Show loader
  if (loading) {
    return <Loader />;
  }

  // No order found
  if (!orderData || !orderData.order) {
    return <Navigate to="/cart" replace />;
  }

  const order = orderData.order;

  return (
    <div className="min-h-screen overflow-x-hidden bg-gray-50">

      {/* Success Header */}
      <section className="bg-gradient-to-br from-green-950 via-green-800 to-emerald-500 px-4 py-12 text-center text-white sm:px-6 sm:py-16">

        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-xl sm:h-20 sm:w-20">

          <FiCheckCircle
            size={38}
            className="text-green-600 sm:hidden"
          />

          <FiCheckCircle
            size={48}
            className="hidden text-green-600 sm:block"
          />

        </div>

        <h1 className="mt-5 text-2xl font-bold sm:mt-6 sm:text-4xl">
          Order Placed Successfully!
        </h1>

        <p className="mt-2 text-sm text-white/80 sm:mt-3 sm:text-base">
          Thank you for shopping with SmartSeed 🌱
        </p>

      </section>

      {/* Main */}
      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10">

        {/* Order Number */}
        <div className="rounded-2xl bg-white p-5 text-center shadow-sm sm:rounded-3xl sm:p-6">

          <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 sm:text-sm">
            Order Number
          </p>

          <h2 className="mt-2 break-all text-xl font-bold text-green-700 sm:text-2xl">
            #SS-{order.id}
          </h2>

          <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-500 sm:mt-4 sm:text-sm">
            <FiCalendar />

            <span>
              {new Date(order.created_at).toLocaleDateString()}
            </span>
          </div>

        </div>

        {/* Order Details */}
        <div className="mt-5 grid w-full gap-5 sm:mt-6 sm:gap-6 md:grid-cols-2">

          {/* Customer Details */}
          <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 sm:h-11 sm:w-11">
                <FiMapPin size={20} />
              </div>

              <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
                Delivery Details
              </h2>

            </div>

            <div className="mt-5 space-y-3 text-sm text-gray-600 sm:mt-6 sm:text-base">

              <p className="break-words">
                <span className="font-semibold text-gray-800">
                  Name:
                </span>{" "}
                {order.shipping_name}
              </p>

              <p className="break-words">
                <span className="font-semibold text-gray-800">
                  Email:
                </span>{" "}
                {order.shipping_email}
              </p>

              <p className="break-words">
                <span className="font-semibold text-gray-800">
                  Phone:
                </span>{" "}
                {order.shipping_phone}
              </p>

              <p className="break-words">
                <span className="font-semibold text-gray-800">
                  Address:
                </span>{" "}
                {order.shipping_address}
              </p>

              <p className="break-words">
                <span className="font-semibold text-gray-800">
                  Payment:
                </span>{" "}
                Cash on Delivery
              </p>

            </div>

          </div>

          {/* Order Summary */}
          <div className="min-w-0 rounded-2xl bg-white p-5 shadow-sm sm:rounded-3xl sm:p-6">

            <div className="flex items-center gap-3">

              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-50 text-green-600 sm:h-11 sm:w-11">
                <FiPackage size={20} />
              </div>

              <h2 className="text-lg font-bold text-gray-800 sm:text-xl">
                Order Summary
              </h2>

            </div>

            <div className="mt-5 space-y-4 sm:mt-6">

              {orderData.order.items?.map((item, index) => (

                <div
                  key={`${item.productId}-${index}`}
                  className="flex min-w-0 items-center gap-3 border-b border-gray-100 pb-4"
                >

                  {/* Product */}
                  <div className="flex min-w-0 flex-1 items-center gap-3">

                    {item.productImage ? (
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="h-12 w-12 shrink-0 rounded-xl object-cover sm:h-14 sm:w-14"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-50 text-green-600 sm:h-14 sm:w-14">
                        <FiPackage size={22} />
                      </div>
                    )}

                    <div className="min-w-0">

                      <p className="truncate text-sm font-semibold text-gray-800 sm:text-base">
                        {item.productName}
                      </p>

                      <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                        Qty: {item.quantity}
                      </p>

                    </div>

                  </div>

                  {/* Price */}
                  <p className="shrink-0 text-sm font-bold text-green-700 sm:text-base">
                    ₹
                    {Number(item.price) * Number(item.quantity)}
                  </p>

                </div>

              ))}

            </div>

            {/* Total */}
            <div className="mt-5 flex items-center justify-between gap-4">

              <span className="text-base font-bold text-gray-800 sm:text-lg">
                Total
              </span>

              <span className="shrink-0 text-xl font-bold text-green-700 sm:text-2xl">
                ₹{Number(order.total_amount)}
              </span>

            </div>

          </div>

        </div>

        {/* Status */}
        <div className="mt-5 rounded-2xl bg-green-50 p-5 text-center sm:mt-6 sm:rounded-3xl sm:p-6">

          <div className="flex items-center justify-center gap-2 text-green-700">

            <FiPackage size={20} />

            <span className="font-bold">
              Order Confirmed
            </span>

          </div>

          <p className="mt-2 text-xs text-green-700/70 sm:text-sm">
            Your order has been received successfully.
          </p>

        </div>

        {/* Buttons */}
        <div className="mt-6 flex w-full flex-col gap-3 sm:mt-8 sm:flex-row sm:justify-center">

          <Link
            to="/"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-green-600 px-7 py-3 font-semibold text-white transition hover:bg-green-700 sm:w-auto"
          >
            <FiShoppingBag size={18} />
            Continue Shopping
          </Link>

          <Link
            to="/orders"
            className="inline-flex w-full items-center justify-center rounded-xl border border-green-600 px-7 py-3 font-semibold text-green-600 transition hover:bg-green-50 sm:w-auto"
          >
            View Orders
          </Link>

        </div>

      </main>

    </div>
  );
};

export default OrderSuccess;