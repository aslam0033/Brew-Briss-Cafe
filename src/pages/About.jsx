import React from "react";
import aboutus from "../assets/aboutus.png";
import chef from "../assets/chef.png";
import coffee from "../assets/coffee.png";
import exp1 from "../assets/exp1.png";
import exp2 from "../assets/exp2.png";
import exp3 from "../assets/exp3.png";
import exp4 from "../assets/exp4.png";

import {
  FaSeedling,
  FaHeart,
  FaUsers,
  FaCamera,
  FaRegCheckCircle,
  FaAward,
  FaLeaf,
  FaHandsHelping,
  FaRegSmile,
} from "react-icons/fa";

import { LuCoffee } from "react-icons/lu";
import { Link } from "react-router";
import { PiCoffeeBeanFill, PiArmchairFill } from "react-icons/pi";
import { FiAward } from "react-icons/fi";

function About() {
  return (
    <>
      {/* HERO SECTION */}
      <section
        className="w-full min-h-[400px] sm:min-h-[450px] lg:min-h-[520px]"
        style={{
          backgroundImage: `url(${aboutus})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
        }}
      >
        <div className="w-full min-h-[400px] sm:min-h-[450px] lg:min-h-[520px] bg-black/40">
          <div
            className="
              max-w-7xl
              mx-auto
              px-5
              sm:px-8
              lg:px-10
              text-white
              min-h-[400px]
              sm:min-h-[450px]
              lg:min-h-[520px]
              flex
              flex-col
              justify-center
              gap-3
            "
          >
            <h1 className="underline text-amber-400 text-lg sm:text-xl md:text-2xl">
              ABOUT US
            </h1>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold">
              Our Story
            </h1>

            <p className="text-base sm:text-lg md:text-xl max-w-xl">
              Where every cup has a story, and every visit feels like home.
            </p>
          </div>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="py-14 sm:py-16 lg:py-20 bg-orange-50">
        <div
          className="
            max-w-7xl
            mx-auto
            px-5
            sm:px-8
            lg:px-10
            flex
            flex-col
            lg:flex-row
            items-center
            gap-10
            lg:gap-16
          "
        >
          {/* IMAGE */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <img
              src={chef}
              className="
                object-center
                object-cover
                rounded-xl
                w-full
                max-w-[560px]
                h-[300px]
                sm:h-[400px]
                lg:h-[450px]
              "
              alt="Chef"
            />
          </div>

          {/* TEXT */}
          <div className="w-full lg:w-1/2">
            <h1 className="text-amber-500 text-lg sm:text-xl md:text-2xl">
              WHO WE ARE _________
            </h1>

            <h1 className="text-3xl sm:text-4xl py-3 font-medium">
              More Than Just Coffee
            </h1>

            <p className="text-gray-700">
              Brew Bliss Cafe was born out of a simple love for exceptional
              coffee and genuine conversations.
            </p>

            <div className="max-w-lg mt-3">
              <p className="text-gray-700 leading-relaxed">
                We're more than just a cafe - we're a cozy neighborhood spot
                where great food, rich aromas, and warm smiles come together to
                create memorable moments.
              </p>
            </div>

            <h1 className="text-amber-600 text-xl sm:text-2xl py-4">
              ℬ𝓇ℯ𝓌ℯ𝒹 𝓌𝒾𝓉𝒽 𝓅𝒶𝓈𝓈𝒾ℴ𝓃,
            </h1>

            <h2 className="text-lg sm:text-xl">Served with love.</h2>
          </div>
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="bg-white py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <h1 className="text-center underline text-amber-700 text-xl sm:text-2xl mb-10">
            OUR MISSION
          </h1>

          <div
            className="
              grid
              grid-cols-1
              md:grid-cols-2
              lg:grid-cols-3
              gap-6
              lg:gap-10
            "
          >
            {/* QUALITY */}
            <div className="w-full p-6 shadow-md flex gap-3 flex-col items-center justify-center bg-orange-50 rounded-xl">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-amber-700">
                <FaSeedling className="text-orange-50 text-xl" />
              </div>

              <h1 className="text-lg font-semibold">Quality First</h1>

              <p className="text-center text-gray-700 leading-relaxed">
                We source only the finest beans and fresh ingredients to ensure
                every sip and bite is extraordinary.
              </p>
            </div>

            {/* PASSION */}
            <div className="w-full p-6 shadow-md flex gap-3 flex-col items-center justify-center bg-orange-50 rounded-xl">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-amber-700">
                <FaHeart className="text-orange-50 text-xl" />
              </div>

              <h1 className="text-lg font-semibold">Made With Passion</h1>

              <p className="text-center text-gray-700 leading-relaxed">
                Every cup, every plate and every detail is crafted with love and
                dedication.
              </p>
            </div>

            {/* COMMUNITY */}
            <div className="w-full p-6 shadow-md flex gap-3 flex-col items-center justify-center bg-orange-50 rounded-xl md:col-span-2 lg:col-span-1">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-amber-700">
                <FaUsers className="text-orange-50 text-xl" />
              </div>

              <h1 className="text-lg font-semibold">Community</h1>

              <p className="text-center text-gray-700 leading-relaxed">
                We believe in bringing people together and creating a space
                where everyone feels welcome.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR COFFEE */}
      <section
        style={{
          backgroundImage: `url(${coffee})`,
        }}
        className="
          bg-cover
          bg-center
          bg-no-repeat
          min-h-[480px]
          sm:min-h-[520px]
        "
      >
        <div className="bg-black/50 min-h-[480px] sm:min-h-[520px]">
          <div
            className="
              max-w-7xl
              mx-auto
              px-5
              sm:px-8
              lg:px-10
              min-h-[480px]
              sm:min-h-[520px]
              flex
              items-center
            "
          >
            <div className="max-w-lg text-white">
              <h1 className="text-amber-500 text-lg sm:text-xl">
                OUR COFFEE _____
              </h1>

              <h1 className="text-3xl sm:text-4xl py-3">
                Crafted to Perfection
              </h1>

              <p className="leading-relaxed">
                From carefully selected beans to expert brewing techniques, we
                ensure each cup delivers the perfect balance of flavor and
                aroma.
              </p>

              <div className="mt-4 space-y-3">
                <div className="flex items-center gap-2">
                  <FaRegCheckCircle className="shrink-0" />
                  <p>Premium quality coffee beans</p>
                </div>

                <div className="flex items-center gap-2">
                  <FaRegCheckCircle className="shrink-0" />
                  <p>Freshly brewed to order</p>
                </div>

                <div className="flex items-center gap-2">
                  <FaRegCheckCircle className="shrink-0" />
                  <p>Skilled baristas with passion</p>
                </div>

                <div className="flex items-center gap-2">
                  <FaRegCheckCircle className="shrink-0" />
                  <p>A variety of brewing methods</p>
                </div>
              </div>

              <Link
                to="/menu"
                className="
                  flex
                  items-center
                  mt-6
                  gap-2
                  border-2
                  py-2
                  px-4
                  w-fit
                  text-amber-500
                  border-white
                  rounded-xl
                  justify-center
                  hover:bg-white
                  hover:text-amber-700
                  transition
                "
              >
                Explore Menu
                <LuCoffee />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <h1 className="text-center underline text-amber-800 text-xl sm:text-2xl mb-10">
            WHY CHOOSE BREW BLISS?
          </h1>

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              xl:grid-cols-4
              gap-6
            "
          >
            <div className="flex flex-col items-center justify-center text-center bg-orange-50 px-5 py-7 rounded-xl">
              <PiCoffeeBeanFill className="text-amber-800 text-3xl" />

              <h1 className="text-amber-700 text-xl sm:text-2xl font-semibold py-2">
                Fresh Ingredients
              </h1>

              <p className="text-gray-700">
                We use only the freshest ingredients for the best taste and
                quality.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center text-center bg-orange-50 px-5 py-7 rounded-xl">
              <FaAward className="text-amber-800 text-3xl" />

              <h1 className="text-amber-700 text-xl sm:text-2xl font-semibold py-2">
                Expert Baristas
              </h1>

              <p className="text-gray-700">
                Our skilled baristas craft every drink with precision and care.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center text-center bg-orange-50 px-5 py-7 rounded-xl">
              <PiArmchairFill className="text-amber-800 text-3xl" />

              <h1 className="text-amber-700 text-xl sm:text-2xl font-semibold py-2">
                Cozy Ambience
              </h1>

              <p className="text-gray-700">
                A warm and inviting space perfect for relaxing, working, or
                catching up.
              </p>
            </div>

            <div className="flex flex-col items-center justify-center text-center bg-orange-50 px-5 py-7 rounded-xl">
              <FaRegSmile className="text-amber-800 text-3xl" />

              <h1 className="text-amber-700 text-xl sm:text-2xl font-semibold py-2">
                Friendly Service
              </h1>

              <p className="text-gray-700">
                We treat every guest like family and make your experience
                memorable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="bg-black/85 py-14 sm:py-16">
        <div
          className="
            max-w-7xl
            mx-auto
            px-5
            sm:px-8
            lg:px-10
            flex
            flex-col
            lg:flex-row
            gap-12
          "
        >
          {/* LEFT */}
          <div className="w-full lg:w-[35%]">
            <h1 className="underline text-amber-600 text-xl sm:text-2xl">
              OUR VALUES
            </h1>

            <h1 className="text-amber-600 text-3xl sm:text-4xl py-4 leading-tight">
              "Good coffee brings people together."
            </h1>

            <p className="text-white leading-relaxed">
              At Brew Bliss, we value quality, honesty, and sustainability. We
              are committed to supporting local suppliers, reducing our impact
              on the environment, and creating a positive experience for every
              guest.
            </p>
          </div>

          {/* VALUES */}
          <div
            className="
              w-full
              lg:w-[65%]
              grid
              grid-cols-1
              sm:grid-cols-2
              xl:grid-cols-4
              gap-8
            "
          >
            {/* QUALITY */}
            <div className="flex flex-col gap-4">
              <div className="size-16 border-2 border-orange-50 rounded-full flex items-center justify-center">
                <FiAward className="text-orange-50 text-3xl" />
              </div>

              <h1 className="text-orange-50 text-xl">Quality</h1>

              <p className="text-orange-50 text-sm leading-relaxed">
                We never compromise on the quality of our coffee and food.
              </p>
            </div>

            {/* SUSTAINABILITY */}
            <div className="flex flex-col gap-4">
              <div className="size-16 border-2 border-orange-50 rounded-full flex items-center justify-center">
                <FaLeaf className="text-orange-50 text-3xl" />
              </div>

              <h1 className="text-orange-50 text-xl">Sustainability</h1>

              <p className="text-orange-50 text-sm leading-relaxed">
                We care for the planet and strive for sustainable practices.
              </p>
            </div>

            {/* HOSPITALITY */}
            <div className="flex flex-col gap-4">
              <div className="size-16 border-2 border-orange-50 rounded-full flex items-center justify-center">
                <FaHandsHelping className="text-orange-50 text-3xl" />
              </div>

              <h1 className="text-orange-50 text-xl">Hospitality</h1>

              <p className="text-orange-50 text-sm leading-relaxed">
                We welcome everyone with warmth and genuine kindness.
              </p>
            </div>

            {/* EXPERIENCE */}
            <div className="flex flex-col gap-4">
              <div className="size-16 border-2 border-orange-50 rounded-full flex items-center justify-center">
                <FaCamera className="text-orange-50 text-3xl" />
              </div>

              <h1 className="text-orange-50 text-xl">
                Memorable Experience
              </h1>

              <p className="text-orange-50 text-sm leading-relaxed">
                We aim to create moments you'll want to come back for.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <h1 className="text-center text-amber-800 underline text-xl sm:text-2xl mb-10">
            MEET OUR EXPERIENCE
          </h1>

          <div
            className="
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-5
            "
          >
            <div className="w-full">
              <img
                src={exp1}
                className="
                  object-center
                  rounded-xl
                  object-cover
                  w-full
                  h-[280px]
                  sm:h-[300px]
                  lg:h-[320px]
                "
                alt="Cafe experience"
              />
            </div>

            <div className="w-full">
              <img
                src={exp2}
                className="
                  object-center
                  rounded-xl
                  object-cover
                  w-full
                  h-[280px]
                  sm:h-[300px]
                  lg:h-[320px]
                "
                alt="Cafe experience"
              />
            </div>

            <div className="w-full">
              <img
                src={exp3}
                className="
                  object-center
                  rounded-xl
                  object-cover
                  w-full
                  h-[280px]
                  sm:h-[300px]
                  lg:h-[320px]
                "
                alt="Cafe experience"
              />
            </div>

            <div className="w-full">
              <img
                src={exp4}
                className="
                  object-center
                  rounded-xl
                  object-cover
                  w-full
                  h-[280px]
                  sm:h-[300px]
                  lg:h-[320px]
                "
                alt="Cafe experience"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;