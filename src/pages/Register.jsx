import React, { useState } from "react";
import {
  FiUser,
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
} from "react-icons/fi";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();

    if (
      name.trim() === "" ||
      email.trim() === "" ||
      password.trim() === "" ||
      confirmPassword.trim() === ""
    ) {
      setError("Please fill all the fields");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setError("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/users/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Registration failed");
        return;
      }

      // SweetAlert2 Popup
      Swal.fire({
        icon: "success",
        title: "Account Created!",
        text: "Your SmartSeed account has been created successfully 🌱",
        confirmButtonText: "Continue",
        confirmButtonColor: "#16a34a",
      }).then((result) => {
        if (result.isConfirmed) {
          navigate("/login");
        }
      });
    } catch (error) {
      console.error("Register error:", error);

      setError(
        "Unable to connect to server. Please try again."
      );
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4 py-10"
      style={{
        backgroundImage: "url('/seed.webp')",
      }}
    >
      {/* Register Card */}
      <div className="w-full max-w-[620px] backdrop-blur-sm rounded-2xl shadow-xl border border-white px-8 py-10 sm:px-12">

        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white">
            Create Account
          </h1>

          <p className="mt-2 text-lg text-white">
            Join SmartSeed and start growing
          </p>
        </div>

        {/* Form */}
        <form
          className="space-y-5"
          onSubmit={handleRegister}
        >

          {/* Login Link */}
          <div className="text-center mt-5">
            <p className="text-sm text-white">
              Already have an account?{" "}
              <Link to="/login">
                Login
              </Link>
            </p>
          </div>

          {/* Name */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Full Name
            </label>

            <div className="flex items-center border border-white rounded-xl px-4 focus-within:border-white focus-within:ring-2 focus-within:ring-white/30">

              <FiUser
                size={20}
                className="text-white"
              />

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full h-12 px-4 text-white placeholder:text-white/70 outline-none bg-transparent"
              />

            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Email Address
            </label>

            <div className="flex items-center border border-white rounded-xl px-4 focus-within:border-white focus-within:ring-2 focus-within:ring-white/30">

              <FiMail
                size={20}
                className="text-white"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full h-12 px-4 text-white placeholder:text-white/70 outline-none bg-transparent"
              />

            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Password
            </label>

            <div className="flex items-center border border-white rounded-xl px-4 focus-within:border-white focus-within:ring-2 focus-within:ring-white/30">

              <FiLock
                size={20}
                className="text-white"
              />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                className="w-full h-12 px-4 text-white placeholder:text-white/70 outline-none bg-transparent"
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
                className="text-white hover:text-green-300"
              >
                {showPassword ? (
                  <FiEyeOff size={20} />
                ) : (
                  <FiEye size={20} />
                )}
              </button>

            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Confirm Password
            </label>

            <div className="flex items-center border border-white rounded-xl px-4 focus-within:border-white focus-within:ring-2 focus-within:ring-white/30">

              <FiLock
                size={20}
                className="text-white"
              />

              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) =>
                  setConfirmPassword(e.target.value)
                }
                placeholder="Confirm your password"
                className="w-full h-12 px-4 text-white placeholder:text-white/70 outline-none bg-transparent"
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
                className="text-white hover:text-green-300"
              >
                {showConfirmPassword ? (
                  <FiEyeOff size={20} />
                ) : (
                  <FiEye size={20} />
                )}
              </button>

            </div>
          </div>

          {/* Error */}
          {error && (
            <p className="text-sm text-red-400 text-center">
              {error}
            </p>
          )}

          {/* Create Account Button */}
          <button
            type="submit"
            className="
              w-full
              h-12
              rounded-full
              bg-green-600
              text-white
              font-semibold
              text-base
              hover:bg-green-700
              active:scale-[0.99]
              transition
            "
          >
            Create Account
          </button>

        </form>
      </div>
    </div>
  );
};

export default Register;