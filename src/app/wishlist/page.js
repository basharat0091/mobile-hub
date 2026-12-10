"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Trash2, ShoppingBag, ArrowLeft, Sparkles } from "lucide-react";
import { useWishlist } from "@/context/WishlistContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();
  const [removingId, setRemovingId] = useState(null);

  // Handle remove with animation
  const handleRemove = (id) => {
    setRemovingId(id);
    setTimeout(() => {
      removeFromWishlist(id);
      setRemovingId(null);
    }, 300);
  };

  // Total value of wishlist
  const totalValue = wishlist.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 bg-purple-500/10 border border-purple-500/30 rounded-2xl flex items-center justify-center">
                <Heart className="text-purple-400" size={24} fill="currentColor" />
              </div>
              <h1 className="text-3xl md:text-4xl font-bold">
                My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Wishlist</span>
              </h1>
            </div>
            <p className="text-gray-400 text-sm">
              {wishlist.length} {wishlist.length === 1 ? "item" : "items"} saved
              {totalValue > 0 && (
                <span className="ml-2 text-purple-400">• Total: Rs. {totalValue.toLocaleString("en-PK")}</span>
              )}
            </p>
          </div>

          <Link
            href="/mobileshop"
            className="flex items-center gap-2 px-5 py-2.5 bg-[#111827] border border-gray-700 rounded-full text-sm font-medium hover:border-purple-500 hover:text-purple-400 transition"
          >
            <ArrowLeft size={16} />
            Browse Phones
          </Link>
        </div>

        {/* Wishlist Grid */}
        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((phone) => (
              <div
                key={phone.id}
                className={`group relative bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden transition-all duration-300 hover:border-purple-500/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:-translate-y-1 ${
                  removingId === phone.id ? "opacity-0 scale-95" : "opacity-100 scale-100"
                }`}
              >
                {/* Remove Button */}
                <button
                  onClick={() => handleRemove(phone.id)}
                  className="absolute top-3 right-3 z-20 w-8 h-8 bg-[#0A111F]/80 backdrop-blur-sm border border-gray-700 rounded-full flex items-center justify-center text-gray-400 hover:text-red-400 hover:border-red-500/50 transition-all duration-300"
                  title="Remove from wishlist"
                >
                  <Trash2 size={14} />
                </button>

                {/* Active Heart */}
                <div className="absolute top-3 left-3 z-20 w-8 h-8 bg-purple-500/20 backdrop-blur-sm border border-purple-500/50 rounded-full flex items-center justify-center">
                  <Heart size={14} className="text-purple-400" fill="currentColor" />
                </div>

                {/* Image */}
                <Link href={`/mobileshop/${phone.id}`} className="block relative bg-[#0A111F] p-5">
                  <img
                    src={phone.image}
                    alt={phone.name}
                    className="w-full h-40 object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </Link>

                {/* Content */}
                <div className="p-4">
                  <p className="text-xs text-purple-400 font-semibold mb-1">{phone.brand}</p>
                  <Link href={`/mobileshop/${phone.id}`}>
                    <h3 className="text-white font-semibold mb-2 truncate group-hover:text-purple-100 transition-colors">
                      {phone.name}
                    </h3>
                  </Link>

                  <div className="flex items-center gap-2 mb-3 text-xs text-gray-400">
                    <span>{phone.ram}</span>
                    <span>•</span>
                    <span>{phone.storage}</span>
                    <span className="ml-auto text-yellow-400">★ {phone.rating || "4.5"}</span>
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <p className="text-lg font-bold text-purple-400">
                      Rs. {phone.price.toLocaleString("en-PK")}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-2">
                    <Link
                      href={`/mobileshop/${phone.id}`}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-[#0A111F] border border-gray-700 rounded-xl text-xs font-semibold hover:border-purple-500 hover:text-purple-400 transition-all duration-300"
                    >
                      View Details
                    </Link>
                    <button
                      onClick={() => {
                        // Add to cart logic yahan aayegi
                        alert(`${phone.name} cart mein add ho gaya! 🛒`);
                      }}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-xl text-xs font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(168,85,247,0.4)]"
                    >
                      <ShoppingBag size={14} />
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-24">
            <div className="relative inline-block mb-6">
              <div className="w-24 h-24 bg-purple-500/10 border border-purple-500/30 rounded-full flex items-center justify-center">
                <Heart size={48} className="text-purple-400/50" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center animate-pulse">
                <Sparkles size={16} className="text-white" />
              </div>
            </div>
            <h2 className="text-2xl font-bold mb-3">Your wishlist is empty</h2>
            <p className="text-gray-400 mb-6 max-w-md mx-auto">
              Apne pasandida phones yahan save karo taake baad mein easily mil sakein!
            </p>
            <Link
              href="/mobileshop"
              className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 rounded-full font-semibold transition-all duration-300 shadow-[0_0_30px_rgba(168,85,247,0.5)]"
            >
              <ShoppingBag size={18} />
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}