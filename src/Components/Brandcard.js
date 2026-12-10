"use client";
import React from "react";
import Link from "next/link";

const brands = [
  { 
    name: "Apple", 
    slug: "apple", 
    img: "/iphone.png" 
  },
  { 
    name: "Samsung", 
    slug: "samsung", 
    img: "/phone.png" 
  },
  { 
    name: "Xiaomi", 
    slug: "xiaomi", 
    img: "/phone2.png" 
  },
  { 
    name: "OnePlus", 
    slug: "oneplus", 
    img: "/phone.jpg" 
  },
  { 
    name: "Vivo", 
    slug: "vivo", 
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=80" 
  },
  { 
    name: "Oppo", 
    slug: "oppo", 
    img: "https://images.unsplash.com/photo-1580910051074-3eb694886505?w=500&auto=format&fit=crop&q=80" 
  },
];

export default function Brandcard() {
  return (
    <section className="relative overflow-hidden border-t border-[#172033] bg-[#050914] py-8">
      {/* Background Soft Glow Effects */}
      <div className="pointer-events-none absolute left-1/4 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-purple-600/10 blur-3xl" />

      {/* Left & Right Side Fade Gradient */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-16 bg-gradient-to-r from-[#050914] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-16 bg-gradient-to-l from-[#050914] to-transparent" />

      {/* Infinite Marquee Track */}
      <div className="marquee-track relative z-10 flex w-max gap-4 cursor-pointer">
        {[...brands, ...brands].map((brand, index) => (
          <div
            key={index}
            className="group flex w-[220px] shrink-0 items-center justify-between rounded-2xl border border-[#172033] bg-[#0b0f19] p-4 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/80 hover:shadow-[0_0_20px_rgba(59,130,246,0.3)] sm:w-[240px]"
          >
            <div>
              <h4 className="mb-1 text-sm font-semibold text-white group-hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.4)]">
                {brand.name}
              </h4>
              <Link
                href={`/brands/${brand.slug}`}
                className="text-xs text-gray-400 transition hover:text-blue-400 font-medium"
              >
                Explore →
              </Link>
            </div>

            <div className="flex h-20 w-20 items-center justify-center p-1">
              <img
                src={brand.img}
                alt={brand.name}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/phone.png";
                }}
                className="max-h-full max-w-full object-contain drop-shadow-[0_0_15px_rgba(59,130,246,0.2)] transition duration-300 group-hover:scale-105"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Seamless Loop & Hover Pause CSS */}
      <style jsx global>{`
        @keyframes marqueeScroll {
          0% {
            transform: translateX(0%);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .marquee-track {
          animation: marqueeScroll 25s linear infinite;
        }
        /* Cursor/Mouse aane par loop ruk jayega */
        .marquee-track:hover {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
}