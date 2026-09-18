import React from "react";
import { Link } from "react-router-dom";
import { FiHome, FiArrowLeft } from "react-icons/fi";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8f5] px-5">

      <div className="w-full max-w-xl text-center">

        {/* 404 */}
        <h1 className="text-8xl font-extrabold text-green-600 sm:text-9xl">
          404
        </h1>

        {/* Title */}
        <h2 className="mt-4 text-3xl font-bold text-gray-800 sm:text-4xl">
          Page Not Found
        </h2>

        {/* Description */}
        <p className="mx-auto mt-4 max-w-md text-gray-500">
          Sorry, the page you're looking for doesn't exist or may have
          been moved.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

          <Link
            to="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
          >
            <FiHome size={18} />
            Go Home
          </Link>

          <button
            type="button"
            onClick={() => window.history.back()}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition hover:bg-gray-50"
          >
            <FiArrowLeft size={18} />
            Go Back
          </button>

        </div>

      </div>

    </div>
  );
};

export default NotFound;