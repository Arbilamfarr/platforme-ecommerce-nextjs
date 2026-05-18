import Link from "next/link";
import React from "react";
import { FaHeart, FaShoppingCart, FaSearch } from "react-icons/fa";

const Navbar = () => {
  return (
    <nav className="bg-white shadow p-4 px-16">
      <div className="container mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl font-bold">Ecommerce</div>

        {/* Navigation Links */}
        <ul className="hidden md:flex space-x-8">
          <li className="hover:underline">
            <Link href="/">Home</Link>
          </li>
          <li className="hover:underline">
            <Link href="/contact">Contact</Link>
          </li>
          <li className="hover:underline">
            <Link href="/about">About</Link>
          </li>
          <li className="hover:underline">
            <Link href="/signup">Sign Up</Link>
          </li>
        </ul>

        {/* Search and Icons */}
        <div className="flex items-center space-x-4">
          {/* Search Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="What are you looking ?"
              className="bg-gray-100 border border-gray-300 rounded-md py-2  pl-4 pr-8  focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
            <FaSearch className="absolute right-3 top-2.5 text-gray-500" />
          </div>

          {/* Icons */}
          <div className="flex space-x-4 text-xl">
            <Link href="#" className="hover:text-gray-700">
              <FaHeart />
            </Link>
            <Link href="#" className="hover:text-gray-700">
              <FaShoppingCart />
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
