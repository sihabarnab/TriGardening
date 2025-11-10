"use client";

import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#2D5016] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-2xl font-bold mb-4">TriGardening</h3>
          <p className="text-gray-200">Your Slogan goes here</p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                About Us
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Contact
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Support
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Referral Program
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Categories</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="hover:underline">
                Plants
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Tools
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Shippings
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Fertilizers
              </a>
            </li>
            <li>
              <a href="#" className="hover:underline">
                Pesticides
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">Connect With Us</h3>
          <div className="flex items-center gap-4 mb-4 text-white">
            <a href="#" className="hover:text-green-300">
              <FaFacebookF />
            </a>
            <a href="#" className="hover:text-green-300">
              <FaInstagram />
            </a>
            <a href="#" className="hover:text-green-300">
              <FaTwitter />
            </a>
            <a href="#" className="hover:text-green-300">
              <FaYoutube />
            </a>
          </div>
          <ul className="space-y-2 text-gray-200">
            <li>
              Email:{" "}
              <a
                href="mailto:supprot@trigardening.com"
                className="hover:underline"
              >
                supprot@trigardening.com
              </a>
            </li>
            <li>
              Call Now:{" "}
              <a href="tel:+8801234567890" className="hover:underline">
                +8801234567890
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="mt-8 border-t border-green-700 pt-4 text-center text-gray-300">
        &copy; {new Date().getFullYear()} TriGardening. All rights reserved.
      </div>
    </footer>
  );
}
