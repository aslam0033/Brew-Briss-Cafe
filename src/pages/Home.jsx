import React from "react";
import hero from "../assets/hero.png";
import about from "../assets/about.png";
import { Coffee, Leaf, Heart } from "lucide-react";
import { Link } from "react-router";

function Home() {
  return (
    <div className="w-full overflow-hidden">

      {/* HERO SECTION */}
      <section
        style={{
          backgroundImage: `url(${hero})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
        className="w-full min-h-[550px] sm:min-h-[600px] lg:min-h-[650px]"
      >
        <div className="bg-black/40 min-h-[550px] sm:min-h-[600px] lg:min-h-[650px]">
          <div className="text-white mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

            <div
              className="
                max-w-xl
                min-h-[550px]
                sm:min-h-[600px]
                lg:min-h-[650px]
                flex
                flex-col
                justify-center
              "
            >
              <span className="text-lg sm:text-xl md:text-2xl text-amber-500 mb-2">
                𝒢𝑜𝑜𝒹 𝒸𝑜𝒻𝒻𝑒𝑒, 𝑔𝓇𝑒𝒶𝓉 𝓂𝑜𝓂𝑒𝓃𝓉𝓈.
              </span>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Where Every Sip
              </h1>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight pb-4">
                Feels Like Home
              </h1>

              <p className="text-sm sm:text-base md:text-lg leading-relaxed max-w-lg">
                Step into Brew Bliss Cafe` and experience the perfect blend of
                aroma, taste and comfort. Whether you're here to relax, work or
                catch up with friends - we've got the perfect brew waiting for
                you.
              </p>

              {/* BUTTONS */}
              <div className="pt-8 flex flex-col xs:flex-row sm:flex-row gap-3">
                <Link
                  className="
                    py-3
                    px-6
                    bg-amber-500
                    hover:bg-amber-600
                    transition
                    rounded-xl
                    border-2
                    border-amber-500
                    text-center
                    font-medium
                  "
                  to="/menu"
                >
                  Explore Menu
                </Link>

                <Link
                  className="
                    py-3
                    px-6
                    bg-black
                    hover:bg-gray-900
                    transition
                    text-white
                    border-2
                    border-white
                    rounded-xl
                    text-center
                    font-medium
                  "
                  to="/reserve"
                >
                  Book Table
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="bg-white py-16 sm:py-20 lg:py-28">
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
            lg:gap-14
          "
        >

          {/* ABOUT IMAGE */}
          <div className="w-full lg:w-[38%] flex justify-center">
            <img
              src={about}
              className="
                rounded-xl
                object-cover
                object-center
                w-full
                max-w-[450px]
                h-[300px]
                sm:h-[400px]
                lg:h-[450px]
              "
              alt="Cafe"
            />
          </div>

          {/* ABOUT CONTENT */}
          <div className="w-full lg:w-[62%]">
            <span className="text-xl sm:text-2xl text-amber-800">
              𝒜𝒷ℴ𝓊𝓉 𝒰𝓈
            </span>

            <h2 className="text-3xl sm:text-4xl font-semibold mt-1">
              More than just a cafe`
            </h2>

            <div className="max-w-2xl py-4">
              <p className="text-gray-600 text-sm sm:text-base md:text-lg leading-relaxed">
                At Brew Bliss Cafe`, we believe coffee brings people together.
                Our journey began with a simple idea - to create a cozy space
                where quality coffee, delicious food, and good vibes come
                together.
              </p>
            </div>

            {/* FEATURES */}
            <div
              className="
                grid
                grid-cols-1
                sm:grid-cols-2
                xl:grid-cols-3
                gap-7
                pt-4
              "
            >

              {/* Quality Coffee */}
              <div className="flex gap-4">
                <div
                  className="
                    min-w-12
                    h-12
                    flex
                    justify-center
                    items-center
                    rounded-full
                    border-2
                    border-amber-600
                  "
                >
                  <Coffee className="text-amber-600" size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Quality Coffee
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mt-1">
                    We source the finest beans for the richest flavour.
                  </p>
                </div>
              </div>

              {/* Cozy Ambience */}
              <div className="flex gap-4">
                <div
                  className="
                    min-w-12
                    h-12
                    flex
                    justify-center
                    items-center
                    rounded-full
                    border-2
                    border-amber-600
                  "
                >
                  <Leaf className="text-amber-600" size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Cozy Ambience
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mt-1">
                    A warm and inviting space to relax and unwind.
                  </p>
                </div>
              </div>

              {/* Made with Love */}
              <div className="flex gap-4 sm:col-span-2 xl:col-span-1">
                <div
                  className="
                    min-w-12
                    h-12
                    flex
                    justify-center
                    items-center
                    rounded-full
                    border-2
                    border-amber-600
                  "
                >
                  <Heart className="text-amber-600" size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-lg">
                    Made with Love
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed mt-1">
                    Every dish and drink is crafted with passion and care.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;