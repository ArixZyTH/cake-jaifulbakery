import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MenuCategory from './components/MenuCategory';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import Footer from './components/Footer';
import { CartProvider } from './components/CartContext';
import Contact from './components/Contact';
import './App.css';
import Checkout from './components/Checkout';

function App() {
  return (
    <CartProvider>
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<Hero />} />

          <Route path="/order" element={<ProductDetail/>} />

          <Route path="/products" element={<MenuCategory />} /> 

          <Route path="/cart" element={<Cart />} />

          <Route path="/contact" element={<Footer />} />

          <Route path="/ชำระเงิน" element={<Checkout />} />
        </Routes>
        <Footer />
      </div>
    </Router>
    </CartProvider>
  );
}

export default App;