import React from "react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-yellow-100 text-yellow-800 pt-10 pb-6 px-4 md:px-16 mt-20 rounded-t-3xl shadow-inner">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Logo & About */}
        <div>
          <h2 className="text-2xl font-extrabold text-yellow-700 mb-2">
            MangoStore 🥭
          </h2>
          <p className="text-sm text-yellow-700">
            Pakistan’s #1 online mango shop – delivering juicy love straight to
            your door!
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-yellow-700 text-sm">
            <li><a href="#" className="hover:underline">Home</a></li>
            <li><a href="#" className="hover:underline">Products</a></li>
            <li><a href="#" className="hover:underline">About Us</a></li>
            <li><a href="#" className="hover:underline">Contact</a></li>
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-2xl">
            <a href="#"><FaFacebook className="hover:text-blue-600 transition" /></a>
            <a href="#"><FaInstagram className="hover:text-pink-500 transition" /></a>
            <a href="#"><FaYoutube className="hover:text-red-600 transition" /></a>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="text-center text-sm text-yellow-600 mt-10 border-t border-yellow-300 pt-4">
        © {new Date().getFullYear()} MangoStore. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
