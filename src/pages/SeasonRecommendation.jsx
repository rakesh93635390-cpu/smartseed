import React, { useEffect, useMemo, useState } from "react";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const SeasonRecommendation = () => {
  const [season, setSeason] = useState("All");
  const [selectedPlant, setSelectedPlant] = useState("Tomato");

  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch recommendations from backend
  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/products/recommendations`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch recommendations");
        }

        const data = await response.json();

        const formattedData = data.map((item) => ({
          id: item.id,
          name: item.name,
          type: item.category.includes("Seeds")
            ? "Seed"
            : "Plant",
          season: item.seasons || [],
          days: item.growing_days || "Not available",
          water: item.water || "Not available",
          sunlight: item.sunlight || "Not available",
          soil: item.soil || "Not available",
          progress: Number(item.progress) || 0,
          tips: item.tips || [],
        }));

        setRecommendations(formattedData);

        if (formattedData.length > 0) {
          setSelectedPlant(formattedData[0].name);
        }
      } catch (error) {
        console.error(
          "Recommendation fetch error:",
          error
        );

        setError(
          "Failed to load recommendations. Please try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  const seasons = [
    "All",
    "Summer",
    "Winter",
    "Monsoon",
  ];

  const filteredPlants = useMemo(() => {
    if (season === "All") {
      return recommendations;
    }

    return recommendations.filter((item) =>
      item.season.includes(season)
    );
  }, [recommendations, season]);

  const selectedData =
    recommendations.find(
      (item) => item.name === selectedPlant
    ) || filteredPlants[0] || recommendations[0];

  const progressSteps = [
    {
      title: "Germination",
      description: "Seed starts developing roots.",
      icon: "🌱",
    },
    {
      title: "Seedling",
      description: "Small plant begins to grow.",
      icon: "🌿",
    },
    {
      title: "Growth",
      description: "Plant develops leaves and branches.",
      icon: "🪴",
    },
    {
      title: "Harvest",
      description: "Plant is ready to produce.",
      icon: "🌾",
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-green-800 to-emerald-500 px-2 py-1 text-white">

        {/* Background circles */}
        <div className="absolute -left-20 -top-20 h-60 w-60 animate-pulse rounded-full bg-green-300/10 blur-3xl" />

        <div className="absolute -bottom-24 -right-10 h-72 w-72 animate-pulse rounded-full bg-emerald-200/10 blur-3xl" />

        <div className="relative z-10 mx-auto max-w-4xl text-center">

          <div className="mx-auto mb-5 w-fit animate-float-seed text-6xl">
            🌱
          </div>

          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-200">
            Smart Growing Guide
          </p>

          <h1 className="mt-3 text-4xl font-bold sm:text-5xl md:text-6xl">
            Grow Smarter,
            <span className="block text-green-200">
              Grow Healthier
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Find the right season and learn how to grow your
            favorite plants and seeds successfully.
          </p>

        </div>
      </section>

      {/* Main */}
      <main className="mx-auto max-w-7xl px-5 py-12 sm:px-6">

        {/* Season Selection */}
        <section>

          <div className="text-center">

            <p className="text-sm font-semibold uppercase tracking-widest text-green-600">
              Step 01
            </p>

            <h2 className="mt-2 text-2xl font-bold text-gray-800 sm:text-3xl">
              Choose Your Season 🌦️
            </h2>

            <p className="mt-2 text-gray-500">
              Select a season to find suitable plants.
            </p>

          </div>

          <div className="mt-7 flex flex-wrap justify-center gap-3">

            {seasons.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSeason(item)}
                className={`rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 ${
                  season === item
                    ? "bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-lg shadow-green-500/20"
                    : "border border-gray-200 bg-white text-gray-600 hover:-translate-y-1 hover:border-green-400 hover:text-green-600"
                }`}
              >
                {item}
              </button>
            ))}

          </div>

        </section>

        {/* Loading */}
        {loading && (
          <div className="mt-14 rounded-3xl bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-green-200 border-t-green-600" />

            <p className="mt-5 font-medium text-gray-500">
              Loading recommendations...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mt-14 rounded-3xl bg-red-50 px-6 py-16 text-center">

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

        {/* Content */}
        {!loading && !error && recommendations.length > 0 && (
          <>
            {/* Plant Selection */}
            <section className="mt-14">

              <div className="text-center">

                <p className="text-sm font-semibold uppercase tracking-widest text-green-600">
                  Step 02
                </p>

                <h2 className="mt-2 text-2xl font-bold text-gray-800 sm:text-3xl">
                  Choose a Plant or Seed 🌿
                </h2>

              </div>

              {filteredPlants.length > 0 ? (
                <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">

                  {filteredPlants.map((plant) => (
                    <button
                      key={plant.id}
                      type="button"
                      onClick={() =>
                        setSelectedPlant(plant.name)
                      }
                      className={`rounded-2xl border p-4 text-left transition-all duration-300 ${
                        selectedPlant === plant.name
                          ? "border-green-500 bg-green-50 shadow-md"
                          : "border-gray-200 bg-white hover:-translate-y-1 hover:shadow-md"
                      }`}
                    >

                      <div className="text-3xl">
                        {plant.type === "Seed"
                          ? "🌱"
                          : "🪴"}
                      </div>

                      <h3 className="mt-3 text-sm font-bold text-gray-800">
                        {plant.name}
                      </h3>

                      <p className="mt-1 text-xs text-gray-500">
                        {plant.type}
                      </p>

                    </button>
                  ))}

                </div>
              ) : (
                <div className="mt-7 rounded-2xl bg-white px-6 py-12 text-center shadow-sm">

                  <h3 className="text-xl font-bold text-gray-800">
                    No recommendations found
                  </h3>

                  <p className="mt-2 text-gray-500">
                    Try another season.
                  </p>

                </div>
              )}

            </section>

            {/* Recommendation Details */}
            {selectedData && filteredPlants.length > 0 && (
              <section className="mt-14">

                <div className="rounded-3xl bg-gradient-to-br from-green-50 via-white to-emerald-50 p-6 shadow-sm sm:p-8">

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                      <p className="text-sm font-semibold uppercase tracking-widest text-green-600">
                        Growing Guide
                      </p>

                      <h2 className="mt-1 text-3xl font-bold text-gray-800">
                        {selectedData.name} 🌱
                      </h2>

                    </div>

                    <span className="w-fit rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
                      {selectedData.type}
                    </span>

                  </div>

                  {/* Info Cards */}
                  <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">

                    <div className="rounded-2xl bg-white p-5 shadow-sm">
                      <div className="text-2xl">📅</div>

                      <p className="mt-3 text-xs font-medium text-gray-500">
                        Growing Days
                      </p>

                      <p className="mt-1 font-bold text-gray-800">
                        {selectedData.days}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-sm">
                      <div className="text-2xl">💧</div>

                      <p className="mt-3 text-xs font-medium text-gray-500">
                        Water
                      </p>

                      <p className="mt-1 font-bold text-gray-800">
                        {selectedData.water}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-sm">
                      <div className="text-2xl">☀️</div>

                      <p className="mt-3 text-xs font-medium text-gray-500">
                        Sunlight
                      </p>

                      <p className="mt-1 font-bold text-gray-800">
                        {selectedData.sunlight}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-white p-5 shadow-sm">
                      <div className="text-2xl">🌍</div>

                      <p className="mt-3 text-xs font-medium text-gray-500">
                        Soil
                      </p>

                      <p className="mt-1 text-sm font-bold text-gray-800">
                        {selectedData.soil}
                      </p>
                    </div>

                  </div>

                  {/* Progress */}
                  <div className="mt-10 rounded-2xl bg-white p-6 shadow-sm">

                    <div className="flex items-center justify-between">

                      <div>
                        <h3 className="text-lg font-bold text-gray-800">
                          Growing Progress
                        </h3>

                        <p className="mt-1 text-sm text-gray-500">
                          Estimated growth journey
                        </p>
                      </div>

                      <span className="font-bold text-green-600">
                        {selectedData.progress}%
                      </span>

                    </div>

                    {/* Progress Bar */}
                    <div className="mt-5 h-3 overflow-hidden rounded-full bg-gray-100">

                      <div
                        className="h-full rounded-full bg-gradient-to-r from-green-500 to-emerald-400 transition-all duration-700"
                        style={{
                          width: `${selectedData.progress}%`,
                        }}
                      />

                    </div>

                    {/* Steps */}
                    <div className="mt-8 grid grid-cols-2 gap-6 md:grid-cols-4">

                      {progressSteps.map((step, index) => (
                        <div
                          key={step.title}
                          className="relative text-center"
                        >

                          <div
                            className={`mx-auto flex h-12 w-12 items-center justify-center rounded-full text-2xl ${
                              index <= 2
                                ? "bg-green-100"
                                : "bg-gray-100"
                            }`}
                          >
                            {step.icon}
                          </div>

                          <h4 className="mt-3 text-sm font-bold text-gray-800">
                            {step.title}
                          </h4>

                          <p className="mt-1 text-xs leading-relaxed text-gray-500">
                            {step.description}
                          </p>

                        </div>
                      ))}

                    </div>

                  </div>

                  {/* Care Tips */}
                  <div className="mt-6 rounded-2xl bg-green-900 p-6 text-white">

                    <p className="text-sm font-semibold uppercase tracking-widest text-green-300">
                      Plant Care
                    </p>

                    <h3 className="mt-2 text-2xl font-bold">
                      Care Tips 🪴
                    </h3>

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">

                      {selectedData.tips.map((tip, index) => (
                        <div
                          key={`${selectedData.id}-${index}`}
                          className="flex gap-3 rounded-xl bg-white/10 p-4 backdrop-blur-sm"
                        >

                          <span className="text-green-300">
                            ✓
                          </span>

                          <p className="text-sm leading-relaxed text-white/80">
                            {tip}
                          </p>

                        </div>
                      ))}

                    </div>

                  </div>

                </div>

              </section>
            )}
          </>
        )}

      </main>

      <Footer />
    </div>
  );
};

export default SeasonRecommendation;