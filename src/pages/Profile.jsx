import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiPackage,
  FiShoppingBag,
  FiEdit,
  FiSave,
  FiX,
} from "react-icons/fi";
import Swal from "sweetalert2";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import Loader from "../components/Loader";

const Profile = () => {
  const defaultProfile = {
    name: "",
    email: "",
    phone: "",
  };

  const [profile, setProfile] = useState(defaultProfile);
  const [isEditing, setIsEditing] = useState(false);

  // Loading state
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState(defaultProfile);

  // Load profile from backend
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        const token = localStorage.getItem("smartseed-token");

        if (!token) {
          Swal.fire({
            icon: "warning",
            title: "Login Required",
            text: "Please login to view your profile.",
            confirmButtonText: "Go to Login",
            confirmButtonColor: "#16a34a",
          }).then(() => {
            window.location.href = "/login";
          });

          return;
        }

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/users/profile`,
          {
            method: "GET",
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to fetch profile");
        }

        const userProfile = {
          name: data.user.name,
          email: data.user.email,
          phone: data.user.phone || "",
        };

        setProfile(userProfile);
        setFormData(userProfile);
      } catch (error) {
        console.error("Profile fetch error:", error);

        Swal.fire({
          icon: "error",
          title: "Unable to Load Profile",
          text: error.message || "Something went wrong.",
          confirmButtonText: "Okay",
          confirmButtonColor: "#16a34a",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Edit button
  const handleEdit = () => {
    setFormData(profile);
    setIsEditing(true);
  };

  // Save profile
 const handleSave = async (e) => {
  e.preventDefault();

  if (!formData.name.trim() || !formData.email.trim()) {
    Swal.fire({
      icon: "warning",
      title: "🌱 Missing Details",
      text: "Please enter your name and email.",
      confirmButtonText: "Okay",
      confirmButtonColor: "#16a34a",
    });

    return;
  }

  try {
    const token = localStorage.getItem("smartseed-token");

    if (!token) {
      Swal.fire({
        icon: "warning",
        title: "Login Required",
        text: "Please login to update your profile.",
        confirmButtonText: "Go to Login",
        confirmButtonColor: "#16a34a",
      }).then(() => {
        window.location.href = "/login";
      });

      return;
    }

    const response = await fetch(
     `${import.meta.env.VITE_API_URL}/api/users/profile`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: formData.phone.trim(),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(
        data.message || "Failed to update profile"
      );
    }

    const updatedProfile = {
      name: data.user.name,
      email: data.user.email,
      phone: formData.phone,
    };

    setProfile(updatedProfile);
    setFormData(updatedProfile);
    setIsEditing(false);

    // Update stored user data
    localStorage.setItem(
      "smartseed-user",
      JSON.stringify(data.user)
    );

    Swal.fire({
      icon: "success",
      title: "🌱 Profile Updated!",
      text: "Your profile has been updated successfully.",
      confirmButtonText: "Done",
      confirmButtonColor: "#16a34a",

      showClass: {
        popup: "animate__animated animate__zoomIn",
      },

      hideClass: {
        popup: "animate__animated animate__zoomOut",
      },
    });
  } catch (error) {
    console.error("Update profile error:", error);

    Swal.fire({
      icon: "error",
      title: "Update Failed",
      text: error.message || "Something went wrong.",
      confirmButtonText: "Okay",
      confirmButtonColor: "#16a34a",
    });
  }
};

  // Cancel
  const handleCancel = () => {
    setFormData(profile);
    setIsEditing(false);
  };

  // Show loader
  if (loading) {
    return <Loader />;
  }

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-br from-green-950 via-green-800 to-emerald-500 px-5 py-14 text-center text-white">

        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-white text-green-700 shadow-xl">
          <FiUser size={38} />
        </div>

        <h1 className="mt-5 text-3xl font-bold sm:text-4xl">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-white/80 sm:text-base">
          Manage your SmartSeed account
        </p>

      </section>

      {/* Main */}
      <main className="mx-auto max-w-4xl px-5 py-8 sm:py-10">

        {/* Profile Card */}
        <div className="rounded-3xl bg-white p-6 shadow-sm sm:p-8">

          {/* Profile Header */}
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-4">

              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-green-100 text-green-700">
                <FiUser size={30} />
              </div>

              <div>

                <h2 className="text-xl font-bold text-gray-800">
                  {profile.name}
                </h2>

                <p className="text-sm text-gray-500">
                  Welcome to SmartSeed 🌱
                </p>

              </div>

            </div>

            {!isEditing && (
              <button
                type="button"
                onClick={handleEdit}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-green-600 px-5 py-2.5 font-semibold text-green-600 transition hover:bg-green-50"
              >
                <FiEdit size={17} />
                Edit Profile
              </button>
            )}

          </div>

          {/* Edit Form */}
          {isEditing ? (

            <form
              onSubmit={handleSave}
              className="mt-8 space-y-5"
            >

              {/* Name */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Full Name
                </label>

                <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-green-500">

                  <FiUser className="text-gray-400" />

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    className="w-full px-3 py-3 outline-none"
                  />

                </div>

              </div>

              {/* Email */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Email
                </label>

                <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-green-500">

                  <FiMail className="text-gray-400" />

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    className="w-full px-3 py-3 outline-none"
                  />

                </div>

              </div>

              {/* Phone */}
              <div>

                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Phone Number
                </label>

                <div className="flex items-center rounded-xl border border-gray-200 px-4 focus-within:border-green-500">

                  <FiPhone className="text-gray-400" />

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="w-full px-3 py-3 outline-none"
                  />

                </div>

              </div>

              {/* Buttons */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
                >
                  <FiSave size={18} />
                  Save Profile
                </button>

                <button
                  type="button"
                  onClick={handleCancel}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-600 transition hover:bg-gray-50"
                >
                  <FiX size={18} />
                  Cancel
                </button>

              </div>

            </form>

          ) : (

            /* Profile Details */
            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              {/* Name */}
              <div className="rounded-2xl bg-gray-50 p-4">

                <div className="flex items-center gap-3">

                  <FiUser className="text-green-600" />

                  <div>

                    <p className="text-xs text-gray-400">
                      Full Name
                    </p>

                    <p className="font-semibold text-gray-800">
                      {profile.name}
                    </p>

                  </div>

                </div>

              </div>

              {/* Email */}
              <div className="rounded-2xl bg-gray-50 p-4">

                <div className="flex items-center gap-3">

                  <FiMail className="text-green-600" />

                  <div className="min-w-0">

                    <p className="text-xs text-gray-400">
                      Email
                    </p>

                    <p className="break-all font-semibold text-gray-800">
                      {profile.email}
                    </p>

                  </div>

                </div>

              </div>

              {/* Phone */}
              <div className="rounded-2xl bg-gray-50 p-4">

                <div className="flex items-center gap-3">

                  <FiPhone className="text-green-600" />

                  <div>

                    <p className="text-xs text-gray-400">
                      Phone
                    </p>

                    <p className="font-semibold text-gray-800">
                      {profile.phone || "Not added"}
                    </p>

                  </div>

                </div>

              </div>

            </div>

          )}

        </div>

        {/* Quick Actions */}
        <div className="mt-6 grid gap-5 sm:grid-cols-2">

          {/* My Orders */}
          <Link
            to="/orders"
            className="group rounded-3xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-600 group-hover:text-white">
                <FiPackage size={26} />
              </div>

              <div>

                <h3 className="text-lg font-bold text-gray-800">
                  My Orders
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  View your order history
                </p>

              </div>

            </div>

          </Link>

          {/* Continue Shopping */}
          <Link
            to="/"
            className="group rounded-3xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >

            <div className="flex items-center gap-4">

              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-600 group-hover:text-white">
                <FiShoppingBag size={26} />
              </div>

              <div>

                <h3 className="text-lg font-bold text-gray-800">
                  Continue Shopping
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                  Explore plants and seeds
                </p>

              </div>

            </div>

          </Link>

        </div>

      </main>

      <Footer />

    </div>
  );
};

export default Profile;