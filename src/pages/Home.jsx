import React from "react";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiCheckCircle,
  FiSun,
} from "react-icons/fi";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Home = () => {


  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: "url('/home.jpg')",
      }}
    >

      {/* Overlay */}
      <div className="min-h-screen bg-black/35">

        {/* ================= NAVBAR ================= */}
      <Navbar />


        {/* ================= HERO ================= */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6">

          <div className="min-h-[calc(100vh-80px)] flex items-center py-16 sm:py-20 md:py-0">

            <div className="max-w-3xl w-full">

              {/* Badge */}
              <div
                className="
                  inline-flex
                  items-center
                  gap-2
                  px-3 sm:px-4
                  py-2
                  mb-5 sm:mb-6
                  rounded-full
                  bg-white/15
                  backdrop-blur-md
                  border border-white/20
                  text-white
                "
              >

                <FiSun
                  size={16}
                  className="text-green-300 shrink-0"
                />

                <span className="text-xs sm:text-sm font-medium">
                  Smart Farming Made Simple
                </span>

              </div>


              {/* Heading */}
              <h1
                className="
                  text-4xl
                  sm:text-5xl
                  md:text-7xl
                  font-bold
                  text-white
                  leading-tight
                  animate-fade-up
                "
              >
                Grow Smarter.
                <br />

                <span className="text-green-300 animate-fade-up">
                  Live Greener.
                </span>

              </h1>


              {/* Description */}
              <p
                className="
                  mt-5
                  sm:mt-6
                  max-w-2xl
                  text-base
                  sm:text-lg
                  md:text-xl
                  text-white/80
                  leading-relaxed
                  animate-fade-up
                "
              >
                SmartSeed helps you grow healthy plants with
                smarter technology, simple guidance, and
                intelligent farming solutions.
              </p>


              {/* Points */}
              <div className="mt-6 sm:mt-7 space-y-3">

                <div className="flex items-center gap-3 text-sm sm:text-base text-white">

                  <FiCheckCircle
                    className="text-green-300 shrink-0"
                  />

                  <span>
                    Smart plant monitoring
                  </span>

                </div>


                <div className="flex items-center gap-3 text-sm sm:text-base text-white">

                  <FiCheckCircle
                    className="text-green-300 shrink-0"
                  />

                  <span>
                    Easy and sustainable gardening
                  </span>

                </div>


                <div className="flex items-center gap-3 text-sm sm:text-base text-white">

                  <FiCheckCircle
                    className="text-green-300 shrink-0"
                  />

                  <span>
                    Grow better with SmartSeed
                  </span>

                </div>

              </div>


              {/* Buttons */}
              <div
                className="
                  flex
                  flex-col
                  sm:flex-row
                  gap-3
                  sm:gap-4
                  mt-8
                  sm:mt-9
                "
              >

                {/* Get Started */}
                <Link
                  to="/register"
                  className="
                    w-full
                    sm:w-auto
                    justify-center
                    inline-flex
                    items-center
                    gap-2
                    px-7
                    py-3
                    rounded-full
                    bg-green-500
                    text-white
                    font-semibold
                    hover:bg-green-400
                    hover:shadow-xl
                    hover:shadow-green-500/30
                    transition-all
                    duration-300
                  "
                >
                  Get Started

                  <FiArrowRight size={19} />

                </Link>


                {/* Explore */}
                <a
                  href="#features"
                  className="
                    w-full
                    sm:w-auto
                    text-center
                    px-7
                    py-3
                    rounded-full
                    bg-white/10
                    backdrop-blur-md
                    border border-white/30
                    text-white
                    font-semibold
                    hover:bg-white/20
                    transition
                  "
                >
                  Explore Features
                </a>

              </div>

            </div>

          </div>

        </main>


        {/* ================= FEATURES ================= */}
        <section
          id="features"
          className="
            py-16
            sm:py-20
            px-4
            sm:px-6
            bg-black/30
            backdrop-blur-sm
          "
        >

          <div className="max-w-7xl mx-auto">

            {/* Section Heading */}
            <div className="text-center mb-10 sm:mb-12">

              <p className="text-green-300 font-semibold text-sm sm:text-base mb-2">
                SMART FARMING
              </p>

              <h2
                className="
                  text-3xl
                  sm:text-4xl
                  md:text-5xl
                  font-bold
                  text-white
                  leading-tight
                "
              >
                Everything You Need to Grow Better
              </h2>

              <p
                className="
                  mt-4
                  text-sm
                  sm:text-base
                  text-white/70
                  max-w-2xl
                  mx-auto
                  leading-relaxed
                "
              >
                SmartSeed gives you simple and intelligent tools
                to make your gardening easier and more productive.
              </p>

            </div>


            {/* Feature Cards */}
            <div
              className="
                grid
                grid-cols-1
                md:grid-cols-3
                gap-5
                sm:gap-6
              "
            >

              {/* Card 1 */}
              <div
                className="
                  p-6
                  sm:p-7
                  rounded-3xl
                  bg-white/10
                  backdrop-blur-md
                  border border-white/20
                  hover:bg-white/15
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >

                <div className="text-4xl mb-5">
                  🌱
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white">
                  Smart Plant Monitoring
                </h3>

                <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                  Monitor your plants and understand their
                  growth with smart insights.
                </p>

              </div>


              {/* Card 2 */}
              <div
                className="
                  p-6
                  sm:p-7
                  rounded-3xl
                  bg-white/10
                  backdrop-blur-md
                  border border-white/20
                  hover:bg-white/15
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >

                <div className="text-4xl mb-5">
                  💧
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white">
                  Smart Water Management
                </h3>

                <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                  Use water efficiently and give your plants
                  exactly what they need.
                </p>

              </div>


              {/* Card 3 */}
              <div
                className="
                  p-6
                  sm:p-7
                  rounded-3xl
                  bg-white/10
                  backdrop-blur-md
                  border border-white/20
                  hover:bg-white/15
                  hover:-translate-y-2
                  transition-all
                  duration-300
                "
              >

                <div className="text-4xl mb-5">
                  📊
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white">
                  Growth Tracking
                </h3>

                <p className="mt-3 text-sm sm:text-base text-white/70 leading-relaxed">
                  Track plant progress and make better
                  decisions for healthier growth.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* ================= ABOUT ================= */}
        <section
          id="about"
          className="
            py-16
            sm:py-20
            px-4
            sm:px-6
            bg-black/40
            backdrop-blur-sm
          "
        >

          <div
            className="
              max-w-7xl
              mx-auto
              grid
              grid-cols-1
              md:grid-cols-2
              gap-10
              md:gap-12
              items-center
            "
          >

            {/* Left Content */}
            <div>

              <p className="text-green-300 font-semibold mb-2">
                ABOUT SMARTSEED
              </p>

              <h2
                className="
                  text-3xl
                  sm:text-4xl
                  md:text-5xl
                  font-bold
                  text-white
                  leading-tight
                "
              >
                Technology Meets
                <br />

                <span className="text-green-300">
                  Nature
                </span>
              </h2>

              <p className="mt-5 sm:mt-6 text-base sm:text-lg text-white/75 leading-relaxed">
                SmartSeed is designed to make modern gardening
                simple, smart, and sustainable. We combine
                technology with nature to help you understand
                your plants and grow them better.
              </p>

              <p className="mt-4 text-sm sm:text-base text-white/70 leading-relaxed">
                Whether you're growing a small home garden or
                managing multiple plants, SmartSeed gives you
                the tools and insights you need.
              </p>

              <Link
                to="/register"
                className="
                  inline-flex
                  items-center
                  gap-2
                  mt-7
                  px-6
                  py-3
                  rounded-full
                  bg-green-500
                  text-white
                  font-semibold
                  hover:bg-green-400
                  transition
                "
              >
                Start Growing

                <FiArrowRight size={18} />

              </Link>

            </div>


            {/* Right Card */}
            <div className="flex justify-center">

              <div
                className="
                  w-full
                  max-w-md
                  p-7
                  sm:p-8
                  rounded-3xl
                  bg-white/10
                  backdrop-blur-md
                  border border-white/20
                  shadow-2xl
                "
              >

                <div className="text-5xl sm:text-6xl text-center mb-6">
                  🌱
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white text-center">
                  Grow With Intelligence
                </h3>

                <p className="mt-4 text-sm sm:text-base text-center text-white/70 leading-relaxed">
                  Better decisions. Healthier plants.
                  A greener future.
                </p>

              </div>

            </div>

          </div>

        </section>

{/* ================= CTA SECTION ================= */}
<section
  className="
    px-4
    sm:px-6
    py-16
    sm:py-20
    bg-black/40
    backdrop-blur-sm
  "
>
  <div
    className="
      max-w-5xl
      mx-auto
      text-center
      px-6
      sm:px-10
      py-12
      sm:py-16
      rounded-3xl
      bg-white/10
      backdrop-blur-md
      border border-white/20
      shadow-2xl
    "
  >

    {/* Icon */}
    <div className="text-5xl sm:text-6xl mb-5">
      🌱
    </div>

    {/* Heading */}
    <h2
      className="
        text-3xl
        sm:text-4xl
        md:text-5xl
        font-bold
        text-white
        leading-tight
      "
    >
      Ready to Grow Smarter?
    </h2>

    {/* Description */}
    <p
      className="
        mt-4
        max-w-2xl
        mx-auto
        text-sm
        sm:text-base
        md:text-lg
        text-white/70
        leading-relaxed
      "
    >
      Start your SmartSeed journey today and
      discover a smarter way to grow healthy plants.
    </p>

    {/* Button */}
    <Link
      to="/register"
      className="
        inline-flex
        items-center
        justify-center
        gap-2
        mt-7
        px-7
        sm:px-8
        py-3
        rounded-full
        bg-green-500
        text-white
        font-semibold
        hover:bg-green-400
        hover:shadow-xl
        hover:shadow-green-500/30
        hover:-translate-y-1
        transition-all
        duration-300
      "
    >
      Start Growing

      <FiArrowRight size={19} />
    </Link>

  </div>
</section>
        {/* ================= FOOTER ================= */}
       <Footer />

      </div>

    </div>
  );
};

export default Home;