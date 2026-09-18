import React from "react";
import { Link } from "react-router-dom";
import {
  FiFacebook,
  FiInstagram,
  FiTwitter,
  FiMail,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-green-950 text-white">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <Link
              to="/"
              className="flex items-center gap-2"
            >
              <span className="text-3xl">
                🌱
              </span>

              <span className="text-2xl font-bold">
                SmartSeed
              </span>
            </Link>

            <p className="mt-4 text-white/60 leading-relaxed">
              Grow smarter, live greener. Discover plants,
              seeds, and gardening solutions for a better
              growing experience.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-6">

              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-green-600 transition"
              >
                <FiFacebook size={18} />
              </a>

              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-green-600 transition"
              >
                <FiInstagram size={18} />
              </a>

              <a
                href="#"
                className="flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-green-600 transition"
              >
                <FiTwitter size={18} />
              </a>

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold">
              Quick Links
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <Link
                to="/"
                className="text-white/60 hover:text-green-300 transition"
              >
                Home
              </Link>

              <Link
                to="/seeds"
                className="text-white/60 hover:text-green-300 transition"
              >
                Seeds
              </Link>

              <Link
                to="/plants"
                className="text-white/60 hover:text-green-300 transition"
              >
                Plants
              </Link>

              <Link
                to="/gardening-products"
                className="text-white/60 hover:text-green-300 transition"
              >
                Gardening
              </Link>

            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold">
              SmartSeed
            </h3>

            <div className="mt-5 flex flex-col gap-3">

              <Link
                to="/recommendations"
                className="text-white/60 hover:text-green-300 transition"
              >
                Plant Recommendations
              </Link>

              <Link
                to="/cart"
                className="text-white/60 hover:text-green-300 transition"
              >
                Shopping Cart
              </Link>

              <Link
                to="/profile"
                className="text-white/60 hover:text-green-300 transition"
              >
                My Profile
              </Link>

              <Link
                to="/login"
                className="text-white/60 hover:text-green-300 transition"
              >
                Login
              </Link>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold">
              Contact Us
            </h3>

            <div className="mt-5 space-y-4">

              <div className="flex items-start gap-3">
                <FiMapPin
                  className="mt-1 shrink-0 text-green-300"
                  size={18}
                />

                <p className="text-white/60">
                  Tirupattur
                </p>
              </div>

              <div className="flex items-center gap-3">
                <FiMail
                  className="shrink-0 text-green-300"
                  size={18}
                />

                <p className="text-white/60">
                  rakesh93635390@gmail.com
                </p>
              </div>

              <div className="flex items-center gap-3">
                <FiPhone
                  className="shrink-0 text-green-300"
                  size={18}
                />

                <p className="text-white/60">
                  +91 9363539044
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">

        <div className="max-w-7xl mx-auto px-6 py-5">

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">

            <p>
              © 2026 SmartSeed. All rights reserved.
            </p>

            <p>
              Grow Smarter 🌱 Live Greener.
            </p>

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;