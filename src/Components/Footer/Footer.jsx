import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 dark:bg-gray-900 text-gray-700 dark:text-gray-300 py-10 transition-colors duration-500">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-center md:text-left">
        
        {/* About Section */}
        <div className="flex flex-col items-center md:items-start space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            About Us
          </h2>
          <p className="text-sm leading-relaxed">
            We are a modern e-commerce platform offering the best shopping
            experience. Explore quality products, great deals, and fast delivery!
          </p>
        </div>

        {/* Support Section */}
        <div className="flex flex-col lg:mx-10 items-center md:items-start space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Support
          </h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-500 cursor-pointer transition">Help Center</li>
            <li className="hover:text-blue-500 cursor-pointer transition">FAQs</li>
            <li className="hover:text-blue-500 cursor-pointer transition">Shipping & Returns</li>
            <li className="hover:text-blue-500 cursor-pointer transition">Privacy Policy</li>
          </ul>
        </div>

        {/* Contact Section */}
        <div className="flex flex-col items-center md:items-start space-y-3">
          <h2 className="text-xl font-semibold lg:ms-7 text-gray-900 dark:text-white">
            Contact
          </h2>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-blue-500 cursor-pointer transition">Email: support@shop.com</li>
            <li className="hover:text-blue-500 cursor-pointer transition">Phone: +20 100 000 0000</li>
            <li className="hover:text-blue-500 cursor-pointer transition">Address: Cairo, Egypt</li>
          </ul>
        </div>

        {/* Social Media Section */}
        <div className="flex flex-col lg:ms-10 items-center md:items-start space-y-3">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Follow Us
          </h2>
          <div className="flex gap-5 justify-center md:justify-start">
            <FaFacebookF className="text-2xl hover:text-blue-600 cursor-pointer transition transform hover:scale-110" />
            <FaTwitter className="text-2xl hover:text-sky-500 cursor-pointer transition transform hover:scale-110" />
            <FaInstagram className="text-2xl hover:text-pink-500 cursor-pointer transition transform hover:scale-110" />
            <FaLinkedinIn className="text-2xl hover:text-blue-700 cursor-pointer transition transform hover:scale-110" />
          </div>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="text-center text-sm mt-10 border-t border-gray-300 dark:border-gray-700 pt-5">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold">YourShop</span>. All rights reserved.
      </div>
    </footer>
  );
}


