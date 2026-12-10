"use client";

import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [wishlist, setWishlist] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // ⭐ Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem("wishlist");
      if (saved) {
        setWishlist(JSON.parse(saved));
      }
    } catch (error) {
      console.error("Wishlist load error:", error);
    }
    setIsLoaded(true);
  }, []);

  // ⭐ Save to localStorage whenever wishlist changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("wishlist", JSON.stringify(wishlist));
    }
  }, [wishlist, isLoaded]);

  // Add to wishlist
  const addToWishlist = (phone) => {
    setWishlist((prev) => {
      const exists = prev.find((item) => item.id === phone.id);
      if (exists) return prev; // Already hai toh skip
      return [...prev, { ...phone, addedDate: new Date().toISOString() }];
    });
  };

  // Remove from wishlist
  const removeFromWishlist = (id) => {
    setWishlist((prev) => prev.filter((item) => item.id !== id));
  };

  // Toggle (add/remove)
  const toggleWishlist = (phone) => {
    const exists = wishlist.find((item) => item.id === phone.id);
    if (exists) {
      removeFromWishlist(phone.id);
    } else {
      addToWishlist(phone);
    }
  };

  // Check if in wishlist
  const isInWishlist = (id) => {
    return wishlist.some((item) => item.id === id);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        toggleWishlist,
        isInWishlist,
        count: wishlist.length,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

export function useWishlist() {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within WishlistProvider");
  }
  return context;
}