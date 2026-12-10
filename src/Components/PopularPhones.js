"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function PopularPhones({ phones = [] }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const itemsPerPage = 6;

  if (!phones || phones.length === 0) {
    return null;
  }

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev + itemsPerPage >= phones.length ? 0 : prev + itemsPerPage
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev - itemsPerPage < 0
        ? Math.max(phones.length - itemsPerPage, 0)
        : prev - itemsPerPage
    );
  };

  const visiblePhones = phones.slice(
    currentIndex,
    currentIndex + itemsPerPage
  );

  return (
    <section className="relative overflow-hidden border-t border-[#172033] bg-[#050914] px-6 py-10 text-white">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-10 top-10 h-80 w-80 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute bottom-10 right-10 h-96 w-96 rounded-full bg-purple-600/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Section Header */}
        <div className="mb-6 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.4)]">
              Featured Phones
            </p>
            <h2 className="mt-1 text-3xl font-bold drop-shadow-md sm:text-4xl">
              Popular Right Now
            </h2>
          </div>
        </div>

        {/* Slider Area */}
        <div className="relative px-2 sm:px-10">
          {phones.length > itemsPerPage && (
            <button
              onClick={prevSlide}
              className="absolute -left-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#172033] bg-[#0b0f19]/90 text-xl text-gray-300 shadow-lg backdrop-blur transition hover:border-blue-500 hover:text-white sm:left-0"
              aria-label="Previous Slide"
            >
              ‹
            </button>
          )}

          {/* Cards Grid */}
          <div
            key={currentIndex}
            className="grid grid-cols-1 gap-5 animate-[fadeIn_0.4s_ease-in-out] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6"
          >
            {visiblePhones.map((phone) => (
              <div
                key={phone.id}
                className="group relative flex flex-col justify-between rounded-2xl border border-[#172033] bg-[#0b0f19] p-3.5 shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/80 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)]"
              >
                <div>
                  <div className="my-2 flex h-32 items-center justify-center p-2">
                    <img
                      src={phone.image || "/phone.png"}
                      alt={phone.name}
                      onError={(e) => {
                        // Agar koi image load na ho paye to fallback image lag jaye
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/phone.png";
                      }}
                      className="max-h-full max-w-full object-contain drop-shadow-[0_0_20px_rgba(59,130,246,0.3)] transition duration-300 group-hover:scale-105"
                    />
                  </div>

                  <h3
                    className="mt-2 truncate text-sm font-semibold text-white"
                    title={phone.name}
                  >
                    {phone.name}
                  </h3>
                  <p className="text-[11px] text-gray-400">{phone.brand}</p>

                  <p className="mt-2 text-base font-bold text-white drop-shadow-sm">
                    Rs. {(phone.price || 0).toLocaleString()}
                  </p>

                  <div className="mt-2 flex items-center justify-between border-t border-[#172033] pt-2 text-[10px] text-gray-400">
                    <span>⚡ {phone.ram || "Standard"}</span>
                    <span>💾 {phone.storage || "Standard"}</span>
                  </div>
                </div>

                <Link
                  href={`/mobileshop/${phone.id}`}
                  className="mt-3 flex w-full items-center justify-center rounded-full border border-[#172033] bg-[#050914] py-2 text-xs font-medium text-gray-300 transition hover:border-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-purple-600 hover:text-white hover:shadow-[0_0_12px_rgba(59,130,246,0.5)]"
                >
                  View Details →
                </Link>
              </div>
            ))}
          </div>

          {phones.length > itemsPerPage && (
            <button
              onClick={nextSlide}
              className="absolute -right-2 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#172033] bg-[#0b0f19]/90 text-xl text-gray-300 shadow-lg backdrop-blur transition hover:border-blue-500 hover:text-white sm:right-0"
              aria-label="Next Slide"
            >
              ›
            </button>
          )}
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}