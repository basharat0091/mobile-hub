"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Check, ShoppingCart, Zap } from "lucide-react";

export default function ProductDetailClient({ product }) {
  // 1. Storage Options (512GB par 15,000 extra)
  const storageOptions = [
    { label: "256GB", extra: 0 },
    { label: "512GB", extra: 15000 },
  ];

  // 2. Base image from Database
  const dbImage = product.image || "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=500&q=75";

  // Colors list with DISTINCT lightweight real phone images
  // Blue Color Image & Black Color Image
  const colorOptions = [
    { 
      name: "Blue", 
      label: "Ice Blue", 
      img: dbImage, // Asli Blue/Light image
      gallery: [dbImage, dbImage, dbImage, dbImage]
    },
    { 
      name: "Black", 
      label: "Awesome Black", 
      img: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=500&q=75", // Asli Black phone image
      gallery: [
        "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=500&q=75",
        "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=500&q=75",
        "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=500&q=75",
        "https://images.unsplash.com/photo-1585060544812-6b45742d762f?auto=format&fit=crop&w=500&q=75"
      ]
    },
  ];

  // 3. React States (Real-time updates)
  const [selectedColor, setSelectedColor] = useState(colorOptions[0]);
  const [selectedStorage, setSelectedStorage] = useState(storageOptions[0].label);
  const [activeImage, setActiveImage] = useState(colorOptions[0].img);
  const [activeTab, setActiveTab] = useState("specifications");
  const [cartAlert, setCartAlert] = useState(false);

  // 4. Dynamic Price Formula: Base Price + Selected Storage
  const extraPrice = storageOptions.find((s) => s.label === selectedStorage)?.extra || 0;
  const finalPrice = product.price + extraPrice;

  // Jab user color change kare to image bhi foran switch ho
  const handleColorChange = (colorObj) => {
    setSelectedColor(colorObj);
    setActiveImage(colorObj.img); // Main image ko usi color me tabdeel karta hai
  };

  const handleAddToCart = () => {
    setCartAlert(true);
    setTimeout(() => setCartAlert(false), 2500);
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-200 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Main Product Showcase (Screenshot 3 wala exact layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: 4 Vertical Thumbnails + 1 Big Centered Phone Frame (6 Cols) */}
          <div className="lg:col-span-6 flex gap-4">
            
            {/* 4 Vertical Thumbnails */}
            <div className="flex flex-col gap-3 shrink-0">
              {selectedColor.gallery.map((thumbUrl, idx) => {
                const isActive = activeImage === thumbUrl;
                return (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(thumbUrl)}
                    className={`w-16 h-20 rounded-xl bg-[#111827] border-2 p-1.5 transition-all overflow-hidden flex items-center justify-center ${
                      isActive 
                        ? "border-purple-500 shadow-md shadow-purple-500/20 scale-105" 
                        : "border-gray-800 hover:border-gray-700 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <Image
                      src={thumbUrl}
                      alt="Thumbnail"
                      width={64}
                      height={80}
                      className="w-full h-full object-contain"
                      unoptimized
                    />
                  </button>
                );
              })}
            </div>

            {/* Big Preview Box (Vertical Phone Frame) */}
            <div className="flex-1 bg-[#111827]/80 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-6 flex items-center justify-center min-h-[460px]">
              <Image
                key={activeImage}
                src={activeImage}
                alt={product.title}
                width={380}
                height={460}
                className="max-h-[420px] w-auto object-contain drop-shadow-2xl transition-all duration-300"
                priority
                unoptimized
              />
            </div>
          </div>

          {/* Right: Product Info, Dynamic Color & Price (6 Cols) */}
          <div className="lg:col-span-6 space-y-5">
            
            {/* Brand & Title (From DB) */}
            <div>
              <p className="text-xs uppercase font-extrabold tracking-widest text-purple-400">
                {product.brand} OFFICIAL STORE
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">
                {product.title}
              </h1>
              
              {/* Rating */}
              <div className="flex items-center gap-2 mt-2">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-gray-300">4.5 (Customer Reviews)</span>
              </div>
            </div>

            {/* Dynamic Price */}
            <div className="pt-2">
              <span className="text-3xl font-extrabold text-white">
                Rs. {finalPrice.toLocaleString()}
              </span>
            </div>

            {/* 1. Colour Selector (Click karne se photo aur tick dono change honge) */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400 font-semibold">Colour:</span>
                <span className="text-purple-400 font-bold">{selectedColor.label}</span>
              </div>

              <div className="flex gap-4">
                {colorOptions.map((color) => {
                  const isSelected = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      onClick={() => handleColorChange(color)}
                      className={`relative flex flex-col items-center gap-1.5 p-2 rounded-2xl bg-[#111827] border-2 transition-all w-24 ${
                        isSelected 
                          ? "border-purple-500 shadow-md shadow-purple-500/20 scale-105" 
                          : "border-gray-800 hover:border-gray-700 opacity-70 hover:opacity-100"
                      }`}
                    >
                      {/* Checkmark Badge */}
                      {isSelected && (
                        <div className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-purple-600 text-white rounded-full flex items-center justify-center shadow">
                          <Check className="w-2.5 h-2.5 stroke-[3]" />
                        </div>
                      )}

                      <div className="w-14 h-16 rounded-lg overflow-hidden flex items-center justify-center bg-black/40">
                        <Image
                          src={color.img}
                          alt={color.name}
                          width={56}
                          height={64}
                          className="w-full h-full object-contain"
                          unoptimized
                        />
                      </div>
                      <span className="text-[11px] font-semibold text-gray-300">{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Storage Selector (Rate changes on click!) */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-gray-400 font-semibold">Storage:</span>
                <span className="text-purple-400 font-bold">{selectedStorage}</span>
              </div>

              <div className="flex gap-3">
                {storageOptions.map((opt) => {
                  const isSelected = selectedStorage === opt.label;
                  return (
                    <button
                      key={opt.label}
                      onClick={() => setSelectedStorage(opt.label)}
                      className={`px-5 py-2 rounded-xl text-xs font-bold border-2 transition-all ${
                        isSelected
                          ? "bg-purple-600/20 border-purple-500 text-purple-300 shadow-md shadow-purple-600/20"
                          : "bg-gray-900 border-gray-800 text-gray-400 hover:text-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* In Stock Indicator */}
            <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 pt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>In Stock</span>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <button
                onClick={handleAddToCart}
                className="py-3 px-6 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-lg shadow-purple-600/20 active:scale-95"
              >
                <ShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>

              <Link
                href="/checkout"
                className="py-3 px-6 bg-gray-900 hover:bg-gray-800 border border-gray-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-95 text-center"
              >
                <Zap className="w-4 h-4 text-purple-400" />
                Buy Now
              </Link>
            </div>

            {cartAlert && (
              <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-xs font-semibold text-center animate-in fade-in duration-200">
                ✓ Added to Cart ({product.title} - {selectedColor.name}, {selectedStorage})
              </div>
            )}

          </div>

        </div>

        {/* Bottom Tabs (Specifications, Reviews, FAQs) */}
        <div className="border-t border-gray-800/80 pt-8 space-y-6">
          <div className="flex gap-8 border-b border-gray-800 pb-3 text-sm font-bold">
            <button
              onClick={() => setActiveTab("specifications")}
              className={`pb-3 transition-colors relative ${
                activeTab === "specifications" ? "text-purple-400" : "text-gray-400 hover:text-white"
              }`}
            >
              Specifications
              {activeTab === "specifications" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500 rounded-full"></div>
              )}
            </button>

            <button
              onClick={() => setActiveTab("reviews")}
              className={`pb-3 transition-colors relative ${
                activeTab === "reviews" ? "text-purple-400" : "text-gray-400 hover:text-white"
              }`}
            >
              Reviews (128)
              {activeTab === "reviews" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500 rounded-full"></div>
              )}
            </button>

            <button
              onClick={() => setActiveTab("faqs")}
              className={`pb-3 transition-colors relative ${
                activeTab === "faqs" ? "text-purple-400" : "text-gray-400 hover:text-white"
              }`}
            >
              FAQs
              {activeTab === "faqs" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-purple-500 rounded-full"></div>
              )}
            </button>
          </div>

          {activeTab === "specifications" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="flex justify-between py-2 border-b border-gray-800/80">
                <span className="text-gray-400">Brand / Model:</span>
                <span className="font-semibold text-white">{product.brand} - {product.title}</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-800/80">
                <span className="text-gray-400">PTA Status:</span>
                <span className="font-semibold text-emerald-400">100% Official Approved</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-800/80">
                <span className="text-gray-400">Warranty:</span>
                <span className="font-semibold text-white">1 Year Official Brand Warranty</span>
              </div>
              <div className="flex justify-between py-2 border-b border-gray-800/80">
                <span className="text-gray-400">Delivery:</span>
                <span className="font-semibold text-white">2 - 3 Working Days across Pakistan</span>
              </div>
            </div>
          )}

          {activeTab === "reviews" && (
            <div className="text-xs text-gray-400 p-4 bg-gray-900/40 rounded-xl border border-gray-800">
              <p className="text-white font-bold mb-1">Muhammad Ali ★★★★★</p>
              <p>Zabardast phone hai. Original packing aur PTA approved mila. Battery aur camera bohat acha hai.</p>
            </div>
          )}

          {activeTab === "faqs" && (
            <div className="text-xs text-gray-400 p-4 bg-gray-900/40 rounded-xl border border-gray-800">
              <p className="text-white font-bold mb-1">Kya Cash on Delivery available hai?</p>
              <p>Ji haan, aap checkout par Cash on Delivery select kar sakte hain.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}