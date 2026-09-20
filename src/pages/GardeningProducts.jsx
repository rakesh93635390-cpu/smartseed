import React, { useMemo, useState, useEffect } from "react";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SkeletonCard from "../components/SkeletonCard";
import { FiAlertCircle, FiRefreshCw } from "react-icons/fi";

const GardeningProducts = () => {

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

 const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

 

  // Fetch gardening products from backend
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/products`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();

      // Only gardening products
      const gardeningProducts = data.filter((product) =>
        [
          "Pots & Planters",
          "Gardening Tools",
          "Watering",
          "Soil & Fertilizers",
        ].includes(product.category)
      );

      setProducts(gardeningProducts);
    } catch (err) {
      console.error("Gardening products fetch error:", err);
      setError("Failed to load gardening products. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const categories = [
    "All",
    "Pots & Planters",
    "Gardening Tools",
    "Watering",
    "Soil & Fertilizers",
  ];

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result.sort(
        (a, b) => Number(a.price) - Number(b.price)
      );
    }

    if (sort === "high") {
      result.sort(
        (a, b) => Number(b.price) - Number(a.price)
      );
    }

    return result;
  }, [products, search, category, sort]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
  };

  return (
    <div className="min-h-screen bg-gray-50">

      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-green-800 to-teal-600 px-2 py-1 text-center text-white">

        {/* Background Animation */}
        <div className="absolute -left-20 -top-20 h-52 w-52 animate-pulse rounded-full bg-green-300/10 blur-3xl" />

        <div className="absolute -bottom-24 -right-10 h-64 w-64 animate-pulse rounded-full bg-teal-300/10 blur-3xl" />

        <div className="relative z-10">

          {/* Animated Icon */}
          <div className="mx-auto mb-5 w-fit animate-float-seed text-6xl">
            🧑‍🌾
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-green-200">
            SmartSeed Garden Store
          </p>

          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            Everything Your Garden
            <span className="block text-green-200">
              Needs to Grow
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Discover quality gardening tools, planters,
            watering accessories and plant care products.
          </p>

        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-6">

        {/* Search + Sort */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          {/* Search */}
          <div className="w-full md:max-w-xl">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search gardening products..."
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 shadow-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-2xl border border-gray-200 bg-white px-5 py-4 text-sm text-gray-700 outline-none focus:border-green-500"
          >
            <option value="default">
              Sort by
            </option>

            <option value="low">
              Price: Low to High
            </option>

            <option value="high">
              Price: High to Low
            </option>
          </select>

        </div>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap gap-3">

          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                category === item
                  ? "bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-lg shadow-green-500/20"
                  : "border border-gray-200 bg-white text-gray-600 hover:-translate-y-0.5 hover:border-green-400 hover:text-green-600"
              }`}
            >
              {item}
            </button>
          ))}

        </div>

        {/* Heading */}
        <div className="mt-12 flex items-center justify-between">

          <div>
            <p className="text-sm font-semibold text-green-600">
              GARDEN COLLECTION
            </p>

            <h2 className="mt-1 text-2xl font-bold text-gray-800">
              {category === "All"
                ? "All Gardening Products"
                : category}
            </h2>
          </div>

          {!loading && !error && (
            <p className="text-sm text-gray-500">
              {filteredProducts.length} products
            </p>
          )}

        </div>

        {/* API Error */}
        {error ? (

          <div className="mt-7 rounded-3xl bg-white px-6 py-16 text-center shadow-sm">

            <FiAlertCircle
              size={48}
              className="mx-auto text-red-500"
            />

            <h3 className="mt-5 text-xl font-bold text-gray-800">
              Unable to load products
            </h3>

            <p className="mt-2 text-gray-500">
              {error}
            </p>

            <button
              type="button"
              onClick={fetchProducts}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
            >
              <FiRefreshCw size={18} />
              Try Again
            </button>

          </div>

        ) : loading ? (

          /* Real API Loading */
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {[1, 2, 3, 4].map((item) => (
              <SkeletonCard key={item} />
            ))}

          </div>

        ) : filteredProducts.length > 0 ? (

          /* Actual Products */
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="animate-[fadeIn_0.5s_ease-out]"
              >
                <ProductCard
                  id={product.id}
                  image={product.image}
                  name={product.name}
                  category={product.category}
                  price={product.price}
                  oldPrice={product.old_price}
                  likes={product.likes}
                  stock={product.stock}
                />
              </div>
            ))}

          </div>

        ) : (

          /* No Results */
          <div className="mt-7 rounded-3xl bg-white px-6 py-16 text-center shadow-sm">

            <div className="animate-float-seed text-5xl">
              🪴
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-800">
              No products found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another product name or category.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-full bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:shadow-lg"
            >
              Clear Filters
            </button>

          </div>

        )}

      </main>

      <Footer />

    </div>
  );
};

export default GardeningProducts;