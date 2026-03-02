// src/components/CartContext.jsx
import React, { createContext, useState, useContext } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const clearCart = () => {
    setCartItems([]);
  };

  const addToCart = (product) => {
    setCartItems((prev) => {
      const isExist = prev.find(item => item.name === product.name && item.size === product.size);
      if (isExist) {
        return prev.map(item => 
          (item.name === product.name && item.size === product.size) 
          ? { ...item, quantity: item.quantity + 1 } 
          : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (name, size) => {
    setCartItems(prev => prev.filter(item => !(item.name === name && item.size === size)));
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);