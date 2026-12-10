// src/context/CartContext.jsx
"use client";
import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

// Har product + variant ka unique cart id
const makeCartId = (product) =>
  `${product.id}__${product.variantId || "default"}`;

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // 1) App load par localStorage se cart wapas lao
  useEffect(() => {
    try {
      const saved = localStorage.getItem("cart");
      if (saved) setCartItems(JSON.parse(saved));
    } catch (err) {
      console.log("Cart load error:", err);
    }
    setIsLoaded(true);
  }, []);

  // 2) Cart change ho to save karo
  useEffect(() => {
    if (!isLoaded) return;
    try {
      localStorage.setItem("cart", JSON.stringify(cartItems));
    } catch (err) {
      console.log("Cart save error:", err);
    }
  }, [cartItems, isLoaded]);

  // Add to cart
  const addToCart = (product) => {
    setCartItems((prev) => {
      const cartId = makeCartId(product);
      const existing = prev.find((item) => item.id === cartId);

      let next;
      if (existing) {
        next = prev.map((item) =>
          item.id === cartId
            ? { ...item, quantity: item.quantity + (product.quantity || 1) }
            : item
        );
      } else {
        next = [
          ...prev,
          {
            ...product,
            id: cartId,
            productId: product.id,
            quantity: product.quantity || 1,
          },
        ];
      }

      // Synchronous save — Buy Now ke liye zaroori
      try { localStorage.setItem("cart", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  };

  const removeFromCart = (cartId) => {
    setCartItems((prev) => {
      const next = prev.filter((item) => item.id !== cartId);
      try { localStorage.setItem("cart", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  };

  const updateQuantity = (cartId, amount) => {
    setCartItems((prev) => {
      const next = prev.map((item) => {
        if (item.id === cartId) {
          const newQty = item.quantity + amount;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      });
      try { localStorage.setItem("cart", JSON.stringify(next)); } catch (e) {}
      return next;
    });
  };

  // Order place hone ke baad frontend se call karo
  const clearCart = () => {
    setCartItems([]);
    try { localStorage.removeItem("cart"); } catch (e) {}
  };

  const totalAmount = cartItems.reduce(
    (total, item) => total + (item.price || 0) * item.quantity, 0
  );
  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalAmount,
        totalItems,
        isLoaded,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);