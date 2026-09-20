import React, { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import SkeletonCard from "../components/SkeletonCard";

const Plants = () => {

  const [loading, setLoading] = useState(true);
  const [plants, setPlants] = useState([]);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("default");


  // Fetch plants from backend
  useEffect(() => {
    const fetchPlants = async () => {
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

        // Only plant products
const plantProducts = data.filter((product) =>
  [
    "Indoor Plants",
    "Outdoor Plants",
    "Flowering Plants",
    "Succulents",
  ].includes(product.category)
);

        setPlants(plantProducts);
      } catch (error) {
        console.error("Plants fetch error:", error);

        setError(
          "Failed to load plants. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchPlants();
  }, []);

  const categories = [
    "All",
    "Indoor Plants",
    "Outdoor Plants",
    "Flowering Plants",
    "Succulents",
  ];

  // Filter + Search + Sort
  const filteredPlants = useMemo(() => {
    let result = plants.filter((plant) => {
      const matchesSearch = plant.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        plant.category === category;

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
  }, [plants, search, category, sort]);

  // Clear Filters
  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setSort("default");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-800 to-emerald-600 px-1 py-1 text-center text-white">

        {/* Decorative circles */}
        <div className="absolute -left-16 -top-16 h-40 w-40 rounded-full bg-green-400/20 blur-2xl" />

        <div className="absolute -bottom-20 -right-10 h-52 w-52 rounded-full bg-emerald-300/20 blur-3xl" />

        <div className="relative z-10">

          {/* Animated Icon */}
          <div className="mx-auto mb-5 w-fit animate-float-seed text-6xl">
            🪴
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-green-200">
            SmartSeed Collection
          </p>

          <h1 className="text-4xl font-bold sm:text-5xl md:text-6xl">
            Bring Nature
            <span className="block text-green-200">
              Into Your Space
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Discover beautiful indoor, outdoor, flowering and
            succulent plants to make your space greener.
          </p>

        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-6">

        {/* Search + Sort */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

          <div className="w-full md:max-w-xl">

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search plants..."
              className="w-full rounded-2xl border border-gray-200 bg-white px-5 py-4 text-gray-700 shadow-sm outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100"
            />

          </div>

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

        {/* Categories */}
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

        {/* Product Heading */}
        <div className="mt-12 flex items-center justify-between">

          <div>
            <p className="text-sm font-semibold text-green-600">
              PLANT COLLECTION
            </p>

            <h2 className="mt-1 text-2xl font-bold text-gray-800">
              {category === "All"
                ? "All Plants"
                : category}
            </h2>
          </div>

          <p className="text-sm text-gray-500">
            {filteredPlants.length} plants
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

        {/* Loading */}
        {!error && loading ? (

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {[1, 2, 3, 4].map((item) => (
              <SkeletonCard key={item} />
            ))}

          </div>

        ) : !error && filteredPlants.length > 0 ? (

          /* Products */
          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

            {filteredPlants.map((plant) => (
              <ProductCard
                key={plant.id}
                id={plant.id}
                image={plant.image}
                name={plant.name}
                category={plant.category}
                price={plant.price}
                oldPrice={plant.old_price}
                likes={plant.likes}
                stock={plant.stock}
              />
            ))}

          </div>

        ) : !error ? (

          /* No Products */
          <div className="mt-7 rounded-3xl bg-white px-6 py-16 text-center shadow-sm">

            <div className="animate-float-seed text-5xl">
              🪴
            </div>

            <h3 className="mt-5 text-xl font-bold text-gray-800">
              No plants found
            </h3>

            <p className="mt-2 text-gray-500">
              Try another plant name or category.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-full bg-gradient-to-r from-green-600 to-emerald-500 px-6 py-3 font-semibold text-white transition hover:shadow-lg"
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

export default Plants;