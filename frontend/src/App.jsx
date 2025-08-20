// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";

import Navbar from './Components/Navbar';
import HomePage from './Components/HomePage';
import Footer from './Components/Footer';
import About from './Components/About';
import ProductDetail from './Components/ProductDetail';
import { CartProvider } from './Components/CartContext';
import ProductPage from './Components/ProductPage';
import Contact from './Components/Contact';
import CartPage from './Components/Cart';
import AddMango from './admin/AddNewMango';
import AdminDashboard from './admin/AdminDashboard';
import ViewMangoes from './admin/ViewMangoes';

const LayoutWrapper = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <>
      {/* Only show Navbar and Footer if not on admin routes */}
      {!isAdminRoute && <Navbar />}
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<ProductPage />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/admin/add-mango" element={<AddMango />} />
        <Route path="/admin/mangoes" element={<ViewMangoes />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/product/:id" element={<ProductDetail />} />
      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
};

function App() {
  return (
    <CartProvider>
      <Router>
        <LayoutWrapper />
      </Router>
    </CartProvider>
  );
}

export default App;
