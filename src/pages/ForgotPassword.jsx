import React, { useState } from "react";
import { FiMail, FiArrowLeft, FiKey, } from "react-icons/fi";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  const handleReset = (e) => {
    e.preventDefault();

    if (email.trim() === "") {
      setError("Please enter your email");
      return;
    }

    setError("");
    alert("Password reset link sent!");
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4 py-10"
    >

      {/* Forgot Password Card */}
      <div className="w-full max-w-[500px] bg-gradient-to-br from-teal-400/30 via-white/20 to-green-500/30 backdrop-blur-md rounded-3xl border border-white/30 shadow-2xl p-8 sm:p-10">

        {/* Heading */}
        <div className="text-center mb-8">

          <div className="flex justify-center mb-3">
  <FiKey
    size={48}
    className="text-amber-300"
  />
</div>

          <h1 className="text-4xl font-bold text-black">
            Forgot Password?
          </h1>

          <p className="mt-2 text-black">
            Enter your email to reset your password
          </p>

        </div>

        {/* Form */}
        <form
          className="space-y-5"
          onSubmit={handleReset}
        >

          {/* Email */}
          <div>

            <label className="block text-sm font-semibold text-black mb-2">
              Email Address
            </label>

            <div className="flex items-center border border-white/40 rounded-xl px-4 bg-black/20 focus-within:border-white">

              <FiMail
                size={20}
                className="text-black"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full h-12 px-4 text-black placeholder:text-white/60 outline-none bg-transparent"
              />

            </div>

          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-300 text-center">
              {error}
            </p>
          )}

          {/* Reset Button */}
          <button
            type="submit"
            className="
              w-full
              h-12
              rounded-full
              bg-green-600
              text-white
              font-semibold
              hover:bg-green-700
              hover:shadow-lg
              transition-all
            "
          >
            🔑 Send Reset Link
          </button>

        </form>

        {/* Back to Login */}
        <div className="text-center mt-6">

          <Link
            to="/login"
            className="inline-flex items-center gap-2 text-sm font-semibold text-green-300 hover:text-green-200"
          >
            <FiArrowLeft size={16} />
            Back to Login
          </Link>

        </div>

      </div>

    </div>
  );
};

export default ForgotPassword;