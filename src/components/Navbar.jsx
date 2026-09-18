
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  FiMenu,
  FiX,
  FiShoppingCart,
  FiUser,
} from "react-icons/fi";

import { useCart } from "../context/CartContext";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [isLoggedIn, setIsLoggedIn] = useState(
    !!localStorage.getItem("smartseed-token")
  );

  const { cartItems } = useCart();

  const navigate = useNavigate();

  // =========================
  // CLOSE MOBILE MENU
  // =========================

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  // =========================
  // LOGOUT
  // =========================

  const handleLogout = () => {
    localStorage.removeItem("smartseed-token");
    localStorage.removeItem("smartseed-user");

    setIsLoggedIn(false);

    closeMenu();

    navigate("/login");
  };

  return (
    <nav className="w-full bg-white px-4 py-4 shadow-md sm:px-6">
      <div className="mx-auto max-w-7xl">

        {/* =========================
            TOP NAVBAR
        ========================= */}

        <div className="flex items-center justify-between">

          {/* Logo */}

          <Link
            to="/"
            onClick={closeMenu}
            className="text-xl font-bold text-green-700 sm:text-2xl"
          >
            🌱 SmartSeed
          </Link>

          {/* =========================
              DESKTOP MENU
          ========================= */}

          <div className="hidden items-center gap-6 md:flex">

            {/* Home */}

            <Link
              to="/"
              className="text-gray-700 transition hover:text-green-600"
            >
              Home
            </Link>

            {/* Seeds */}

            <Link
              to="/seeds"
              className="text-gray-700 transition hover:text-green-600"
            >
              Seeds
            </Link>

            {/* Plants */}

            <Link
              to="/plants"
              className="text-gray-700 transition hover:text-green-600"
            >
              Plants
            </Link>

            {/* Gardening */}

            <Link
              to="/gardening-products"
              className="text-gray-700 transition hover:text-green-600"
            >
              Gardening
            </Link>

            {/* Recommendations */}

            <Link
              to="/recommendations"
              className="text-gray-700 transition hover:text-green-600"
            >
              Recommendations
            </Link>

            {/* AI Assistant */}

            <Link
              to="/ai-assistant"
              className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-600"
            >
              AI Assistant
            </Link>

            {/* =========================
                CART
            ========================= */}

            <Link
              to="/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-green-50 hover:text-green-600"
            >
              <FiShoppingCart size={21} />

              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[10px] text-white">
                {cartItems.length}
              </span>
            </Link>

            {/* =========================
                PROFILE
            ========================= */}

            <Link
              to="/profile"
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-green-50 hover:text-green-600"
            >
              <FiUser size={21} />
            </Link>

            {/* =========================
                LOGIN / LOGOUT
            ========================= */}

            {isLoggedIn ? (
              <button
                type="button"
                onClick={handleLogout}
                className="rounded-full bg-green-600 px-5 py-2 text-white transition hover:bg-green-700"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="rounded-full bg-green-600 px-5 py-2 text-white transition hover:bg-green-700"
              >
                Login
              </Link>
            )}

          </div>

          {/* =========================
              MOBILE ACTIONS
          ========================= */}

          <div className="flex items-center gap-2 md:hidden">

            {/* Cart */}

            <Link
              to="/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full text-gray-600"
            >
              <FiShoppingCart size={21} />

              <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-green-600 text-[10px] text-white">
                {cartItems.length}
              </span>
            </Link>

            {/* Menu Button */}

            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-600 transition hover:bg-green-50 hover:text-green-600"
            >
              {isMenuOpen ? (
                <FiX size={24} />
              ) : (
                <FiMenu size={24} />
              )}
            </button>

          </div>

        </div>

        {/* =========================
            MOBILE MENU
        ========================= */}

        {isMenuOpen && (
          <div className="mt-4 border-t border-gray-100 pt-4 md:hidden">

            {/* Mobile Links */}

            <div className="flex flex-col gap-1">

              {/* Home */}

              <Link
                to="/"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-600"
              >
                Home
              </Link>

              {/* Seeds */}

              <Link
                to="/seeds"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-600"
              >
                Seeds
              </Link>

              {/* Plants */}

              <Link
                to="/plants"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-600"
              >
                Plants
              </Link>

              {/* Gardening */}

              <Link
                to="/gardening-products"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-600"
              >
                Gardening
              </Link>

              {/* Recommendations */}

              <Link
                to="/recommendations"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-600"
              >
                Recommendations
              </Link>

              {/* AI Assistant */}

              <Link
                to="/ai-assistant"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-600"
              >
                AI Assistant
              </Link>

              {/* About */}

              <a
                href="/#about"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-600"
              >
                About
              </a>

              {/* Profile */}

              <Link
                to="/profile"
                onClick={closeMenu}
                className="rounded-xl px-4 py-3 text-gray-700 transition hover:bg-green-50 hover:text-green-600"
              >
                Profile
              </Link>

              {/* Login / Logout */}

              {isLoggedIn ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className="mt-2 rounded-full bg-green-600 px-5 py-3 text-center text-white transition hover:bg-green-700"
                >
                  Logout
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="mt-2 rounded-full bg-green-600 px-5 py-3 text-center text-white transition hover:bg-green-700"
                >
                  Login
                </Link>
              )}

            </div>

          </div>
        )}

      </div>
    </nav>
  );
};

export default Navbar;