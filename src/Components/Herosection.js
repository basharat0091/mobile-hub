"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Herosection({ heroPhones = [] }) {
  // Default flagship phones with official HD trailers
  const defaultPhones = [
    {
      id: "apple",
      brand: "APPLE",
      name: "iPhone 16 Pro",
      desc: "Titanium. So strong.\nSo light. So Pro.",
      price: "Rs. 399,999",
      image: "/iphone.png",
      videoUrl: "https://www.youtube.com/embed/eDqfg_LexCQ?autoplay=1",
      detailsUrl: "/mobileshop",
    },
    {
      id: "samsung",
      brand: "SAMSUNG",
      name: "Galaxy S24 Ultra",
      desc: "Epic power with built-in S Pen and Galaxy AI.",
      price: "Rs. 349,999",
      image: "/phone.png",
      videoUrl: "https://www.youtube.com/embed/J7x0EW_58vA?autoplay=1",
      detailsUrl: "/mobileshop",
    },
    {
      id: "xiaomi",
      brand: "XIAOMI",
      name: "Xiaomi 14 Ultra",
      desc: "Leica professional optics and extreme battery performance.",
      price: "Rs. 259,999",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/v9qC80x3Y84?autoplay=1",
      detailsUrl: "/mobileshop",
    },
  ];

  // Agar Database se real phones pass hon to unhe use karein, warna defaults
  const displayPhones = heroPhones && heroPhones.length > 0 ? heroPhones : defaultPhones;

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === displayPhones.length - 1 ? 0 : prev + 1));
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? displayPhones.length - 1 : prev - 1));
  };

  // Auto slide effect
  useEffect(() => {
    if (showVideo) return; // Video dekhte waqt slide change nahi hogi
    const timer = setInterval(() => {
      nextSlide();
    }, 4500);

    return () => clearInterval(timer);
  }, [currentIndex, showVideo, displayPhones.length]);

  const currentPhone = displayPhones[currentIndex] || displayPhones[0];

  return (
    <div className="relative min-h-[520px] overflow-hidden bg-[#050914] text-white">
      {/* Background Glow */}
      <div className="absolute right-1/4 top-10 h-80 w-80 rounded-full bg-blue-600/20 blur-[120px]"></div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-6 py-12 md:grid-cols-2 lg:grid-cols-3">
        {/* Left Side */}
        <div className="z-10 flex flex-col items-center text-center md:items-start md:text-left">
          <span className="inline-block rounded-full border border-purple-500/40 bg-purple-500/10 px-4 py-2 text-sm text-purple-300">
            Latest & Greatest
          </span>

          <h1 className="mt-5 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            The Future
            <br />
            <span className="bg-gradient-to-r from-purple-500 to-blue-400 bg-clip-text text-transparent">
              In Your Hand
            </span>
          </h1>

          <p className="mt-5 max-w-md text-base leading-7 text-gray-400">
            Discover the latest smartphones from top brands. Powerful
            performance, stunning cameras and a smarter tomorrow.
          </p>

          {/* Action Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 md:justify-start">
            <Link
              href="/mobileshop"
              className="rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-7 py-3 font-medium transition hover:scale-105 cursor-pointer shadow-lg shadow-purple-500/25"
            >
              Explore Mobiles →
            </Link>

            <button
              onClick={() => setShowVideo(true)}
              className="flex items-center gap-2 rounded-full border border-purple-500 px-6 py-3 text-sm transition hover:bg-purple-500/20 cursor-pointer shadow-sm hover:shadow-purple-500/40"
            >
              <span>▶</span> Watch Video
            </button>
          </div>

          {/* Features */}
          <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm md:justify-start">
            <div>
              <p className="font-semibold text-white">200MP</p>
              <p className="mt-1 text-gray-400">Ultra Camera</p>
            </div>

            <div className="border-l border-gray-700 pl-5">
              <p className="font-semibold text-white">5000mAh</p>
              <p className="mt-1 text-gray-400">Long Battery</p>
            </div>

            <div className="border-l border-gray-700 pl-5">
              <p className="font-semibold text-white">Snapdragon 8 Gen 3</p>
              <p className="mt-1 text-gray-400">Ultimate Performance</p>
            </div>
          </div>
        </div>

        {/* Center Mobile Image */}
        <div className="relative flex items-center justify-center lg:col-span-1">
          <div className="absolute h-72 w-72 rounded-full bg-blue-600/20 blur-3xl"></div>

          <img
            key={currentPhone.name}
            src={currentPhone.image}
            alt={currentPhone.name}
            className="h-[520px] w-full max-w-[300px] rounded-3xl object-contain drop-shadow-[0_0_35px_rgba(59,130,246,0.25)] transition-all duration-700"
          />
        </div>

        {/* Right Side Product Details */}
        <div className="z-10 flex flex-col items-center text-center md:items-start md:text-left lg:pl-8">
          <p className="text-sm font-medium tracking-widest text-blue-400 uppercase">
            {currentPhone.brand}
          </p>

          <h2 className="mt-2 text-3xl font-semibold">{currentPhone.name}</h2>

          <p className="mt-4 leading-7 text-gray-400 whitespace-pre-line">
            {currentPhone.desc}
          </p>

          <h3 className="mt-5 text-2xl font-semibold text-white">
            {currentPhone.price}
          </h3>

          {/* Sahi Phone ki Details ka Link */}
          <Link
            href={currentPhone.detailsUrl || `/mobileshop/${currentPhone.id}`}
            className="mt-5 inline-block rounded-full bg-blue-600 px-7 py-3 text-sm font-medium transition hover:bg-blue-500 shadow-lg shadow-blue-600/30 cursor-pointer"
          >
            View Details →
          </Link>

          {/* Slider Arrows */}
          <div className="mt-10 flex items-center justify-center gap-5 text-sm text-gray-400 md:justify-start">
            <button
              onClick={prevSlide}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800 font-bold text-white transition hover:bg-blue-600 cursor-pointer"
            >
              ‹
            </button>
            <span className="font-semibold text-white">
              {currentIndex + 1} / {displayPhones.length}
            </span>
            <button
              onClick={nextSlide}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-800 font-bold text-white transition hover:bg-blue-600 cursor-pointer"
            >
              ›
            </button>
          </div>
        </div>
      </div>

      {/* Video Modal Popup with Embedded YouTube Player */}
      {showVideo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md">
          <div className="relative w-full max-w-3xl overflow-hidden rounded-2xl border border-gray-800 bg-[#0b0c10] shadow-2xl">
            <div className="flex items-center justify-between border-b border-gray-800 px-5 py-3">
              <h3 className="text-sm font-semibold text-white">
                🎬 {currentPhone.name} — Official Showcase
              </h3>
              <button
                onClick={() => setShowVideo(false)}
                className="cursor-pointer rounded-lg p-1 text-gray-400 hover:bg-gray-800 hover:text-white transition"
              >
                ✕
              </button>
            </div>
            
            {/* Embedded Responsive Video Player */}
            <div className="relative aspect-video w-full bg-black">
              <iframe
                className="h-full w-full"
                src={currentPhone.videoUrl || "https://www.youtube.com/embed/eDqfg_LexCQ?autoplay=1"}
                title={`${currentPhone.name} Trailer`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}