import React, { useState } from "react";
import { Link } from "react-router";
import logo from "../assets/logo.png";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-amber-900 py-2 shadow-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link to="/" onClick={closeMenu}>
          <img
            src={logo}
            className="h-14 w-20 object-contain"
            alt="Brew Bliss Logo"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-5 text-white md:flex">
          <li>
            <Link className="transition hover:text-amber-300" to="/">
              Home
            </Link>
          </li>

          <li>
            <Link className="transition hover:text-amber-300" to="/about">
              About
            </Link>
          </li>

          <li>
            <Link className="transition hover:text-amber-300" to="/menu">
              Menu
            </Link>
          </li>

          <li>
            <Link className="transition hover:text-amber-300" to="/gallery">
              Gallery
            </Link>
          </li>

          <li>
            <Link
              className="transition hover:text-amber-300"
              to="/online-order"
            >
              Order Food
            </Link>
          </li>

          <li>
            <Link className="transition hover:text-amber-300" to="/reserve">
              Reserve
            </Link>
          </li>

          <li>
            <Link className="transition hover:text-amber-300" to="/contact">
              Contact
            </Link>
          </li>

          <li>
            <Link className="transition hover:text-amber-300" to="/reviews">
              Reviews
            </Link>
          </li>
        </ul>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="text-2xl text-white md:hidden"
          aria-label="Toggle menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden bg-amber-900 transition-all duration-300 md:hidden ${
          menuOpen ? "max-h-125 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="flex flex-col px-4 pb-5 pt-3 text-white sm:px-6">
          <li>
            <Link
              to="/"
              onClick={closeMenu}
              className="block border-b border-amber-800 py-3 transition hover:pl-2 hover:text-amber-300"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              onClick={closeMenu}
              className="block border-b border-amber-800 py-3 transition hover:pl-2 hover:text-amber-300"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              to="/menu"
              onClick={closeMenu}
              className="block border-b border-amber-800 py-3 transition hover:pl-2 hover:text-amber-300"
            >
              Menu
            </Link>
          </li>

          <li>
            <Link
              to="/gallery"
              onClick={closeMenu}
              className="block border-b border-amber-800 py-3 transition hover:pl-2 hover:text-amber-300"
            >
              Gallery
            </Link>
          </li>

          <li>
            <Link
              to="/online-order"
              onClick={closeMenu}
              className="block border-b border-amber-800 py-3 transition hover:pl-2 hover:text-amber-300"
            >
              Order Food
            </Link>
          </li>

          <li>
            <Link
              to="/reserve"
              onClick={closeMenu}
              className="block border-b border-amber-800 py-3 transition hover:pl-2 hover:text-amber-300"
            >
              Reservation
            </Link>
          </li>

          <li>
            <Link
              to="/contact"
              onClick={closeMenu}
              className="block border-b border-amber-800 py-3 transition hover:pl-2 hover:text-amber-300"
            >
              Contact
            </Link>
          </li>

          <li>
            <Link
              to="/reviews"
              onClick={closeMenu}
              className="block py-3 transition hover:pl-2 hover:text-amber-300"
            >
              Reviews
            </Link>
          </li>
        </ul>
      </div>
    </header>
  );
}

export default Navbar;