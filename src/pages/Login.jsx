import React, { useState } from "react";
import { FiMail, FiLock, FiEyeOff, FiEye } from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      setError("Please enter your email and password");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: email.trim(),
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Login failed");
        return;
      }

      // Save logged-in user
      localStorage.setItem("smartseed-token", data.token);

      localStorage.setItem(
     "smartseed-user",
     JSON.stringify(data.user)
      );

     navigate("/");

    } catch (error) {
      console.error("Login error:", error);

      setError(
        "Unable to connect to server. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4 py-10"
      style={{
        backgroundImage: "url('/OIP.jpg')",
      }}
    >
      {/* Farm Login Panel */}
      <div className="w-full max-w-[500px] bg-black/30 backdrop-blur-md rounded-3xl border border-white/30 shadow-2xl p-8 sm:p-10">

        {/* Farm Heading */}
        <div className="text-center mb-8">

          <div className="text-5xl mb-3 login-panel">
            🌱
          </div>

          <h1 className="text-4xl font-bold text-white login-leaf">
            SmartSeed
          </h1>

          <p className="mt-2 text-lg text-white">
            Your Digital Garden
          </p>

          <p className="mt-1 text-sm text-white/70">
            Welcome back, farmer 🌾
          </p>

        </div>

        {/* Form */}
        <form className="space-y-5" onSubmit={handleLogin}>

          {/* Email */}
          <div>

            <label className="block text-sm font-semibold text-white mb-2">
              Email Address
            </label>

            <div className="flex items-center border border-gray-300 rounded-xl px-4 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100">

              <FiMail
                size={20}
                className="text-white"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full h-12 px-4 text-green-600 outline-none placeholder:text-gray-400"
              />

            </div>

          </div>

          {/* Password */}
          <div>

            <div className="flex items-center justify-between mb-2">

              <label className="text-sm font-semibold text-white">
                Password
              </label>

            </div>

            <div className="flex items-center border border-gray-300 rounded-xl px-4 focus-within:border-green-600 focus-within:ring-2 focus-within:ring-green-100">

              <FiLock
                size={20}
                className="text-gray-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full h-12 px-4 text-green-600 outline-none placeholder:text-gray-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-green-600"
              >
                {showPassword ? (
                  <FiEyeOff size={20} />
                ) : (
                  <FiEye size={20} />
                )}
              </button>

            </div>

          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between">

            <label className="flex items-center gap-2 text-sm text-white cursor-pointer">

              <input
                type="checkbox"
                id="remember"
                className="w-4 h-4 accent-green-500"
              />

              Remember me

            </label>

            <button
              type="button"
              className="text-sm font-semibold text-green-300 hover:text-green-200"
              onClick={() => navigate("/ForgotPassword")}
            >
              Forgot Password?
            </button>

          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-400 text-center">
              {error}
            </p>
          )}

          {/* Login Button */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full
              h-12
              rounded-full
              bg-green-600
              text-white
              font-semibold
              text-base
              hover:bg-green-700
              hover:shadow-lg
              active:scale-[0.98]
              transition
              disabled:opacity-60
              disabled:cursor-not-allowed
            "
          >
            {loading ? "Logging in..." : "🌱 Login Garden"}
          </button>

        </form>

        {/* Register */}
        <div className="text-center mt-5">

          <p className="text-sm text-white">
            Don't have an account?{" "}

            <Link
              to="/register"
              className="font-semibold text-green-300 hover:text-green-200"
            >
              Create Account
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
};

export default Login;