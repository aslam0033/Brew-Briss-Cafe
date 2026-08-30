import { Link } from "react-router";
import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="w-full bg-amber-900 text-white">
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 py-8 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        
        {/* Quick Links */}
        <div className="flex flex-col gap-2">
          <h1 className="mb-2 text-xl font-semibold sm:text-2xl">
            Quick Links
          </h1>

          <Link to="/" className="transition hover:text-amber-300">
            Home
          </Link>

          <Link to="/about" className="transition hover:text-amber-300">
            About Us
          </Link>

          <Link to="/menu" className="transition hover:text-amber-300">
            Menu
          </Link>

          <Link to="/gallery" className="transition hover:text-amber-300">
            Gallery
          </Link>

          <Link
            to="/online-order"
            className="transition hover:text-amber-300"
          >
            Order Food
          </Link>

          <Link
            to="/reserve"
            className="transition hover:text-amber-300"
          >
            Reservation
          </Link>

          <Link
            to="/contact"
            className="transition hover:text-amber-300"
          >
            Contact Us
          </Link>
          <Link
            to="/reviews"
            className="transition hover:text-amber-300"
          >
            Reviews
          </Link>
        </div>

        {/* Opening Hours */}
        <div>
          <h1 className="mb-3 text-xl font-semibold sm:text-2xl">
            Opening Hours
          </h1>

          <div className="space-y-1 text-amber-50">
            <p className="font-medium">Monday - Friday</p>
            <p>7:00 AM - 9:00 PM</p>

            <p className="pt-2 font-medium">Saturday - Sunday</p>
            <p>8:00 AM - 10:00 PM</p>
          </div>
        </div>

        {/* Find Us */}
        <div>
          <h1 className="mb-3 text-xl font-semibold sm:text-2xl">
            Find Us
          </h1>

          <div className="space-y-1 text-amber-50">
            <p>SRA Club</p>
            <p>Athani Road</p>
            <p>Jamkhandi</p>
          </div>
        </div>

        {/* Social Links */}
        <div>
          <h1 className="mb-4 text-xl font-semibold sm:text-2xl">
            Follow Us
          </h1>

          <div className="flex gap-4">
            <a
              href="https://www.instagram.com"
              target="_blank"
              aria-label="Instagram"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white hover:text-amber-900"
            >
              <FaInstagram className="text-xl" />
            </a>

            <a
              href="https://www.facebook.com"
              target="_blank"
              aria-label="Facebook"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white hover:text-amber-900"
            >
              <FaFacebook className="text-xl" />
            </a>

            <a
              href="https://www.twitter.com"
              target="_blank"
              aria-label="Twitter"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-white hover:text-amber-900"
            >
              <FaTwitter className="text-xl" />
            </a>
          </div>
        </div>
      </section>

      {/* Bottom */}
      <section className="border-t border-amber-800 px-4 py-4">
        <p className="text-center text-sm text-amber-100 sm:text-base">
          © 2026 Brew Bliss Cafe. All rights reserved.
        </p>
      </section>
    </footer>
  );
}

export default Footer;