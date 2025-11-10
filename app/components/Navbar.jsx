"use client";

import Image from "next/image";
import React, { useState } from "react";
import { Search, ShoppingCart, User, Phone, Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="bg-[#2D5016] text-white sticky top-0 z-50 h-[80px] flex items-center justify-between px-4 lg:px-12">
      <div className="flex items-center gap-3">
        <div className="relative w-[40px] h-[40px] rotate-312 left-[20px]">
          <Image src="/logo.png" alt="Logo" fill className="object-contain" />
        </div>
        <h1 className="font-[var(--font-poppins)] font-semibold text-2xl">
          TriGardening
        </h1>
      </div>

      <ul className="hidden md:flex gap-8 text-base font-medium">
        <li className="cursor-pointer hover:text-amber-300 transition">Home</li>
        <li className="cursor-pointer hover:text-amber-300 transition">
          Products
        </li>
        <li className="cursor-pointer hover:text-amber-300 transition">Blog</li>
        <li className="cursor-pointer hover:text-amber-300 transition">
          Plant Clinic
        </li>
      </ul>

      <div className="flex items-center gap-10">
        <a
          href="tel:+8801700000000"
          className="hidden sm:flex items-center gap-2 bg-[#D37A20] text-white font-medium px-4 py-2 rounded-md hover:bg-[#b5681b] transition"
        >
          <Phone size={18} />
          Call Now
        </a>

        <div className="hidden sm:flex items-center border border-white rounded-full px-3 py-1.5 bg-transparent">
          <input
            type="search"
            className="bg-transparent text-white placeholder:text-gray-300 text-sm w-[180px] focus:outline-none"
            placeholder="Search plants, tools"
          />
          <button>
            <Search size={18} className="text-white" />
          </button>
        </div>

        <div className="flex items-center gap-4 relative">
          <button className="relative hover:text-amber-300 transition">
            <ShoppingCart size={22} />
            <span className="absolute -top-1 -right-2 bg-[#D37A20] text-white text-[10px] rounded-full px-[5px] py-[1px]">
              3
            </span>
          </button>
          <button className="hover:text-amber-300 transition">
            <User size={22} />
          </button>

          {/* Mobile Hamburger */}
          <button className="md:hidden ml-2" onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-[#2D5016] flex flex-col gap-4 p-4 md:hidden">
          <a href="#" className="text-white hover:text-amber-300 transition">
            Home
          </a>
          <a href="#" className="text-white hover:text-amber-300 transition">
            Products
          </a>
          <a href="#" className="text-white hover:text-amber-300 transition">
            Blog
          </a>
          <a href="#" className="text-white hover:text-amber-300 transition">
            Plant Clinic
          </a>
          <a
            href="tel:+8801700000000"
            className="flex items-center gap-2 text-white hover:text-amber-300 transition"
          >
            <Phone size={18} /> Call Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
