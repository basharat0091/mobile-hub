"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Smartphone, Star, ArrowRight, Layers, Crown } from "lucide-react";
import { phones } from "@/data/phones";
import Brandlogo from "@/Components/Brandlogo";

export default function BrandsPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const brands = useMemo(() => {
    const map = {};
    phones.forEach((p) => {
      if (!map[p.brand]) map[p.brand] = [];
      map[p.brand].push(p);
    });

    return Object.entries(map)
      .map(([name, list]) => {
        const prices = list.map((p) => p.price);
        const ratings = list.map((p) => p.rating || 0);
        return {
          name,
          count: list.length,
          minPrice: Math.min(...prices),
          maxPrice: Math.max(...prices),
          avgRating: (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1),
        };
      })
      .sort((a, b) => b.count - a.count);
  }, []);

  const filtered = brands.filter((b) =>
    b.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">

      {/* Hero */}
      <div className="relative h-[500px] md:h-[580px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F19] via-[#1a103d] to-[#0B0F19]" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/25 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl animate-pulse" />

        <img
          src="/brands-hero.jpg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-50"
          onError={(e) => { e.currentTarget.style.display = "none"; }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/60 via-[#0B0F19]/40 to-[#0B0F19]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-center text-center pt-16 md:pt-0">
          <div className="flex items-center gap-2 mb-4">
            <Layers className="text-purple-400" size={24} />
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">Official Brand Store</span>
          </div>

          <h1 className="text-3xl md:text-6xl font-bold mb-4">
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Top Brands</span>
          </h1>

          <p className="text-gray-200 text-base md:text-xl max-w-2xl px-4 mb-8">
            Choose your favorite brand and discover their complete smartphone collection.
          </p>

          <div className="w-full max-w-xl relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search brand... (Samsung, Apple, Xiaomi)"
              className="w-full bg-[#111827]/90 backdrop-blur-sm border border-gray-700 rounded-full py-3.5 pl-12 pr-4 text-sm text-white outline-none focus:border-purple-500 focus:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300"
            />
          </div>

          <div className="flex items-center gap-6 mt-6 text-sm">
            <span className="text-gray-200"><span className="text-purple-400 font-bold">{brands.length}</span> Brands</span>
            <div className="h-4 w-px bg-gray-600" />
            <span className="text-gray-200"><span className="text-purple-400 font-bold">{phones.length}</span> Phones</span>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold">All Brands</h2>
          <span className="text-sm text-gray-400">{filtered.length} brands</span>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((brand, index) => (
              <Link
                key={brand.name}
                href={`/brands/${brand.name.toLowerCase()}`}
                className="group relative bg-[#111827] border border-gray-800 rounded-2xl p-6 flex flex-col items-center text-center overflow-hidden transition-all duration-500 hover:border-purple-500/60 hover:shadow-[0_0_35px_rgba(168,85,247,0.3)] hover:-translate-y-2"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none z-20" />
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-purple-600/0 group-hover:bg-purple-600/25 rounded-full blur-2xl transition-all duration-500 pointer-events-none" />

                {index === 0 && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-[9px] font-bold px-2.5 py-1 rounded-full shadow-[0_0_15px_rgba(168,85,247,0.5)] z-10">
                    <Crown size={10} /> POPULAR
                  </div>
                )}

                <div className="relative w-24 h-24 mb-4">
                  <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 opacity-20 group-hover:opacity-50 blur-md transition-all duration-500" />
                  <div className="relative w-full h-full rounded-full bg-[#0A111F] border-2 border-purple-500/30 group-hover:border-purple-500 flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:scale-110">
                    <Brandlogo brand={brand.name} className="w-16 h-16" />
                  </div>
                </div>

                <h3 className="text-xl font-bold mb-2 group-hover:text-purple-300 transition-colors duration-300">{brand.name}</h3>

                <span className="flex items-center gap-1.5 text-xs text-purple-400 font-semibold bg-purple-500/10 border border-purple-500/30 px-3 py-1 rounded-full mb-3 group-hover:bg-purple-500/20 transition-all duration-300">
                  <Smartphone size={12} />
                  {brand.count} {brand.count === 1 ? "Phone" : "Phones"}
                </span>

                <p className="text-xs text-gray-400 mb-1">
                  Rs. {brand.minPrice.toLocaleString("en-PK")} – Rs. {brand.maxPrice.toLocaleString("en-PK")}
                </p>

                <p className="flex items-center gap-1 text-xs text-gray-400 mb-5">
                  <Star size={12} className="text-yellow-400" fill="currentColor" />
                  {brand.avgRating} avg rating
                </p>

                <span className="w-full py-2.5 rounded-xl border border-gray-700 text-sm font-medium text-gray-300 group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-blue-600 group-hover:border-transparent group-hover:text-white group-hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all duration-300 flex items-center justify-center gap-2">
                  View Phones
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </span>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Search className="mx-auto text-gray-600 mb-4" size={48} />
            <p className="text-gray-400 text-lg">No brand found for &quot;{searchQuery}&quot;</p>
            <button
              onClick={() => setSearchQuery("")}
              className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition"
            >
              Clear Search
            </button>
          </div>
        )}
      </div>
    </div>
  );
}