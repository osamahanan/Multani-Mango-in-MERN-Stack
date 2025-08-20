// src/components/Navbar.jsx
import React, { useState } from 'react';
import { ShoppingCart } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';  // React Router Link
import { useCart } from './CartContext';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'About', href: '/about' },
  { name: 'Contact', href: '/contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartItems } = useCart();
const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0); 
  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="backdrop-blur-md bg-gradient-to-r from-yellow-50 via-yellow-100 to-yellow-500/60 shadow-xl fixed top-0 left-0 w-full z-50 py-5"
    >
      <div className="max-w-7xl mx-auto px-4 py-1 flex items-center justify-between">
        <Link to={"/"} className="text-2xl font-extrabold text-yellow-700 flex items-center gap-1">
          🥭 <span className="tracking-wide">Multani Mango</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex space-x-8 text-yellow-800 font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}               // Use React Router Link
              className="relative group"
              onClick={() => setIsOpen(false)}  // close mobile menu if open
            >
              <span className="transition-colors duration-300 group-hover:text-orange-500">{link.name}</span>
              <span className="absolute left-0 -bottom-1 h-0.5 w-0 bg-orange-500 group-hover:w-full transition-all duration-300"></span>
            </Link>
          ))}
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative cursor-pointer">

           <Link to="/cart" className="hover:text-gray-300">
      <ShoppingCart className="w-5 h-5" />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {totalItems}
        </span>
      )}
    </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-yellow-800 text-2xl focus:outline-none"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="md:hidden bg-yellow-100 px-6 py-4 space-y-3"
        >
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}              // React Router Link
              className="block text-yellow-800 font-medium hover:text-orange-500 transition"
              onClick={() => setIsOpen(false)}  // close menu on click
            >
              {link.name}
            </Link>
          ))}
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
