"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowLeft, Star, Smartphone, Wallet, SlidersHorizontal, Search } from "lucide-react";
import Brandlogo from "@/Components/Brandlogo";

export default function BrandDetailClient({ brandSlug, brandName, products, allBrands }) {
  const [sortBy, setSortBy] = useState("popular");
  const [ramFilter, setRamFilter] = useState("All");

  const brandPhones = products;

  const ramOptions = useMemo(
    () => ["All", ...new Set(brandPhones.map((p) => p.ram))],
    [brandPhones]
  );

  const stats = useMemo(() => {
    if (!brandPhones.length) return null;
    const prices = brandPhones.map((p) => p.price);
    const ratings = brandPhones.map((p) => p.rating || 0);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
      avg: (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1),
    };
  }, [brandPhones]);

  const visible = useMemo(() => {
    let list =
      ramFilter === "All"
        ? [...brandPhones]
        : brandPhones.filter((p) => p.ram === ramFilter);

    if (sortBy === "price-low") list.sort((a, b) => a.price - b.price);
    else if (sortBy === "price-high") list.sort((a, b) => b.price - a.price);
    else if (sortBy === "newest") list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    else list.sort((a, b) => (b.rating || 0) - (a.rating || 0));

    return list;
  }, [brandPhones, ramFilter, sortBy]);

  const otherBrands = useMemo(
    () => allBrands.filter((b) => b.toLowerCase() !== brandSlug),
    [allBrands, brandSlug]
  );

  if (!brandPhones.length) {
    return (
      <div className="min-h-screen bg-[#0B0F19] text-white flex items-center justify-center px-4">
        <div className="text-center">
          <Search className="mx-auto text-gray-600 mb-4" size={56} />
          <h1 className="text-2xl font-bold mb-2">Brand Not Found</h1>
          <p className="text-gray-400 mb-6">Humare paas is brand ke phones nahi hain.</p>
          <Link
            href="/brands"
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold shadow-[0_0_25px_rgba(168,85,247,0.4)]"
          >
            <ArrowLeft size={16} /> All Brands
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F19] via-[#1a103d] to-[#0B0F19]" />
        <div className="absolute -top-20 left-1/3 w-96 h-96 bg-purple-600/25 rounded-full blur-3xl animate-pulse" />
        <div className="absolute -bottom-20 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 pt-8 pb-12">
          <nav className="text-xs text-gray-400 mb-8">
            <Link href="/" className="hover:text-purple-400 transition">Home</Link>
            <span className="mx-2">›</span>
            <Link href="/brands" className="hover:text-purple-400 transition">Brands</Link>
            <span className="mx-2">›</span>
            <span className="text-white">{brandName}</span>
          </nav>

          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-32 h-32 shrink-0">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 opacity-40 blur-xl" />
              <div className="relative w-full h-full rounded-full bg-[#0A111F] border-2 border-purple-500/50 flex items-center justify-center overflow-hidden">
                <Brandlogo brand={brandName} className="w-20 h-20" />
              </div>
            </div>

            <div className="text-center md:text-left flex-1">
              <p className="text-purple-400 text-xs font-semibold uppercase tracking-[3px] mb-2">Official Store</p>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                {brandName} <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Phones</span>
              </h1>

              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <span className="flex items-center gap-2 text-sm bg-[#111827]/80 border border-purple-500/30 px-4 py-2 rounded-full">
                  <Smartphone size={14} className="text-purple-400" />
                  {brandPhones.length} Models
                </span>
                <span className="flex items-center gap-2 text-sm bg-[#111827]/80 border border-gray-700 px-4 py-2 rounded-full">
                  <Wallet size={14} className="text-blue-400" />
                  Rs. {stats.min.toLocaleString("en-PK")} – {stats.max.toLocaleString("en-PK")}
                </span>
                <span className="flex items-center gap-2 text-sm bg-[#111827]/80 border border-gray-700 px-4 py-2 rounded-full">
                  <Star size={14} className="text-yellow-400" fill="currentColor" />
                  {stats.avg} avg rating
                </span>
              </div>
            </div>

            <Link href="/brands" className="flex items-center gap-2 px-5 py-2.5 bg-[#111827]/80 backdrop-blur-sm border border-gray-700 rounded-full text-sm hover:border-purple-500 hover:text-purple-400 transition shrink-0">
              <ArrowLeft size={15} /> All Brands
            </Link>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="sticky top-16 z-40 border-b border-gray-800 bg-[#0B0F19]/95 backdrop-blur-xl py-4">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0">
            <SlidersHorizontal size={15} className="text-gray-500 shrink-0" />
            {ramOptions.map((ram) => (
              <button
                key={ram}
                onClick={() => setRamFilter(ram)}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-300 ${
                  ramFilter === ram
                    ? "bg-purple-600 text-white shadow-[0_0_18px_rgba(168,85,247,0.5)]"
                    : "bg-[#111827] text-gray-300 border border-gray-700 hover:border-purple-500/50 hover:text-purple-400"
                }`}
              >
                {ram === "All" ? "All RAM" : ram}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 sm:ml-auto w-full sm:w-auto">
            <span className="text-xs text-gray-500 shrink-0">{visible.length} phones</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 sm:flex-none bg-[#111827] border border-gray-700 rounded-lg px-4 py-2 text-xs text-white outline-none focus:border-purple-500 transition"
            >
              <option value="popular">Sort: Top Rated</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="newest">Newest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Phones Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {visible.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {visible.map((phone) => (
              <Link
                key={phone.id}
                href={`/mobileshop/${phone.id}`}
                className="group relative bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden transition-all duration-500 hover:border-purple-500/60 hover:shadow-[0_0_30px_rgba(168,85,247,0.25)] hover:-translate-y-2"
              >
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent pointer-events-none z-20" />

                <div className="relative bg-[#0A111F] p-6">
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-[#111827]/90 border border-gray-700 px-2 py-1 rounded-full text-[10px] text-yellow-400 font-semibold">
                    <Star size={10} fill="currentColor" /> {phone.rating || "4.5"}
                  </div>
                  <img src={phone.image} alt={phone.name} className="w-full h-44 object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>

                <div className="p-4">
                  <h3 className="text-white font-semibold mb-2 truncate group-hover:text-purple-300 transition-colors">{phone.name}</h3>

                  <div className="flex flex-wrap gap-1.5 mb-3">
                    <span className="text-[10px] text-gray-300 bg-[#0A111F] border border-gray-800 px-2 py-1 rounded">{phone.ram}</span>
                    <span className="text-[10px] text-gray-300 bg-[#0A111F] border border-gray-800 px-2 py-1 rounded">{phone.storage}</span>
                    <span className="text-[10px] text-gray-300 bg-[#0A111F] border border-gray-800 px-2 py-1 rounded">{phone.os}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                      Rs. {phone.price.toLocaleString("en-PK")}
                    </p>
                    <span className="text-xs text-gray-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all">View →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <SlidersHorizontal className="mx-auto text-gray-600 mb-4" size={48} />
            <p className="text-gray-400 text-lg">Is RAM filter mein koi phone nahi hai.</p>
            <button onClick={() => setRamFilter("All")} className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg text-sm font-medium transition">
              Reset Filter
            </button>
          </div>
        )}

        {/* Other Brands */}
        <div className="mt-16 pt-10 border-t border-gray-800">
          <h2 className="text-xl font-bold mb-6">Explore Other Brands</h2>
          <div className="flex gap-4 overflow-x-auto pb-3">
            {otherBrands.map((b) => (
              <Link
                key={b}
                href={`/brands/${b.toLowerCase()}`}
                className="group shrink-0 flex items-center gap-3 bg-[#111827] border border-gray-800 rounded-2xl px-5 py-4 hover:border-purple-500/60 hover:shadow-[0_0_20px_rgba(168,85,247,0.2)] transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-full bg-[#0A111F] border border-purple-500/30 flex items-center justify-center overflow-hidden group-hover:scale-110 transition-transform">
                  <Brandlogo brand={b} className="w-8 h-8" />
                </div>
                <span className="text-sm font-semibold whitespace-nowrap group-hover:text-purple-300 transition-colors">{b}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}