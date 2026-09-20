import React, { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SkeletonCard from "../components/SkeletonCard";

const Seeds = () => {

  const [loading, setLoading] = useState(true);
  const [seeds, setSeeds] = useState([]);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");

  // Fetch products from backend
  useEffect(() => {
    const fetchSeeds = async () => {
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

        // Only seed products
        const seedProducts = data.filter((product) =>
          product.category.toLowerCase().includes("seeds")
        );

        setSeeds(seedProducts);
      } catch (error) {
        console.error("Seeds fetch error:", error);
        setError("Failed to load seeds. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchSeeds();
  }, []);

  const categories = [
    "All",
    "Vegetable Seeds",
    "Fruit Seeds",
    "Flower Seeds",
    "Herb Seeds",
  ];

  const filteredSeeds = useMemo(() => {
    let result = seeds.filter((seed) => {
      const matchesSearch = seed.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || seed.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "low") {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (sort === "high") {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    }

    return result;
  }, [seeds, search, category, sort]);

  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Header */}
      <section className="animate-float-seed bg-green-700 px-2 py-1 text-center text-white">
        <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-green-200">
          SmartSeed Store
        </p>

        <h1 className="text-4xl font-bold sm:text-5xl">
          Explore Our Seeds 🌱
        </h1>

        <p className="mx-auto mt-4 max-w-2xl text-green-100">
          Discover quality vegetable, fruit, flower and herb
          seeds for your garden.
        </p>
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
              placeholder="Search seeds..."
              className="w-full rounded-xl border border-gray-200 bg-white px-5 py-3.5 text-gray-700 shadow-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 outline-none focus:border-green-500"
          >
            <option value="default">Sort by</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>
        </div>

        {/* Category Filter */}
        <div className="mt-8 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
                category === item
                  ? "bg-green-600 text-white shadow-md"
                  : "border border-gray-200 bg-white text-gray-600 hover:border-green-500 hover:text-green-600"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Heading */}
        <div className="mt-10 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
            {category === "All" ? "All Seeds" : category}
          </h2>

          <p className="text-sm text-gray-500">
            {filteredSeeds.length} products
          </p>
        </div>

        {/* Error */}
        {error && !loading && (
          <div className="mt-6 rounded-2xl bg-red-50 px-6 py-12 text-center">
            <h3 className="text-xl font-bold text-red-700">
              Something went wrong
            </h3>

            <p className="mt-2 text-red-600">
              {error}
            </p>

            <button
              type="button"
              onClick={() => window.location.reload()}
              className="mt-5 rounded-xl bg-green-600 px-6 py-2.5 font-medium text-white transition hover:bg-green-700"
            >
              Try Again
            </button>
          </div>
        )}

        {/* Product Grid */}
        {!error && loading ? (

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <SkeletonCard key={item} />
            ))}
          </div>

        ) : !error && filteredSeeds.length > 0 ? (

          <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredSeeds.map((seed) => (
              <ProductCard
                key={seed.id}
                id={seed.id}
                image={seed.image}
                name={seed.name}
                category={seed.category}
                price={seed.price}
                oldPrice={seed.old_price}
                likes={seed.likes}
                stock={seed.stock}
              />
            ))}
          </div>

        ) : !error ? (

          <div className="mt-6 rounded-2xl bg-white px-6 py-16 text-center shadow-sm">

            <div className="text-5xl animate-float-seed">
              🌱
            </div>

            <h3 className="mt-4 text-xl font-bold text-gray-800">
              No seeds found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another search or category.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full bg-green-600 px-6 py-2.5 font-medium text-white transition hover:bg-green-700"
            >
              Clear Filters
            </button>

          </div>

        ) : null}

      </main>

      <Footer />
    </div>
  );
};

export default Seeds;