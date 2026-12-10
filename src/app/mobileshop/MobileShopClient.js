"use client";
import { useWishlist } from "@/context/WishlistContext";
import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Filter, Heart, X } from "lucide-react";

// Ye function image ko fly karwayega
const flyToTarget = (e, imageSrc, targetId) => {
  const target = document.getElementById(targetId);
  if (!target) return;

  const img = document.createElement("img");
  img.src = imageSrc;
  img.style.position = "fixed";
  img.style.zIndex = "9999";
  img.style.width = "50px";
  img.style.height = "50px";
  img.style.objectFit = "contain";
  img.style.top = `${e.clientY - 25}px`;
  img.style.left = `${e.clientX - 25}px`;
  img.style.transition = "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";
  img.style.pointerEvents = "none";
  document.body.appendChild(img);

  const targetRect = target.getBoundingClientRect();

  requestAnimationFrame(() => {
    img.style.top = `${targetRect.top}px`;
    img.style.left = `${targetRect.left}px`;
    img.style.width = "10px";
    img.style.height = "10px";
    img.style.opacity = "0.3";
  });

  setTimeout(() => {
    if (document.body.contains(img)) {
      document.body.removeChild(img);
    }
    // Icon ko thoda bounce effect dene ke liye
    target.style.transform = "scale(1.3)";
    setTimeout(() => (target.style.transform = "scale(1)"), 200);
  }, 800);
};

export default function MobileShopClient({ initialProducts }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [selectedRam, setSelectedRam] = useState("All");
  const [selectedStorage, setSelectedStorage] = useState("All");
  const [sortBy, setSortBy] = useState("popular");
  const [showFilters, setShowFilters] = useState(false);

  const { toggleWishlist, isInWishlist } = useWishlist();
  
  const brands = ["All", ...new Set(initialProducts.map((phone) => phone.brand))];

  const filteredPhones = useMemo(() => {
    let result = initialProducts;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (phone) =>
          phone.name.toLowerCase().includes(query) ||
          phone.brand.toLowerCase().includes(query)
      );
    }

    if (selectedBrand !== "All") {
      result = result.filter((phone) => phone.brand === selectedBrand);
    }

    if (priceRange !== "All") {
      if (priceRange === "under50k") {
        result = result.filter((phone) => phone.price < 50000);
      } else if (priceRange === "50k-100k") {
        result = result.filter((phone) => phone.price >= 50000 && phone.price < 100000);
      } else if (priceRange === "100k-150k") {
        result = result.filter((phone) => phone.price >= 100000 && phone.price < 150000);
      } else if (priceRange === "above150k") {
        result = result.filter((phone) => phone.price >= 150000);
      }
    }

    if (selectedRam !== "All") {
      result = result.filter((phone) => phone.ram === selectedRam);
    }

    if (selectedStorage !== "All") {
      result = result.filter((phone) => phone.storage === selectedStorage);
    }

    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      result = [...result].sort((a, b) => b.id - a.id);
    }

    return result;
  }, [initialProducts, searchQuery, selectedBrand, priceRange, selectedRam, selectedStorage, sortBy]);

  const resetFilters = () => {
    setSearchQuery("");
    setSelectedBrand("All");
    setPriceRange("All");
    setSelectedRam("All");
    setSelectedStorage("All");
    setSortBy("popular");
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      {/* Hero Section */}
      <div className="relative h-[420px] md:h-[520px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F19] via-[#1a103d] to-[#0B0F19]"></div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple-600/25 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-600/25 rounded-full blur-3xl"></div>
        
        <img
          src="https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=1920&q=80&auto=format&fit=crop"
          alt="Latest Smartphones"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          onError={(e) => { e.target.style.display = "none"; }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/70 via-[#0B0F19]/50 to-[#0B0F19]"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Smartphones</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl mb-8">Find the perfect phone for your needs.</p>

          <div className="w-full max-w-2xl relative">
            <Search size={20} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mobiles..."
              className="w-full bg-[#111827]/90 backdrop-blur-sm border border-gray-700 rounded-full py-4 pl-12 pr-4 text-white outline-none focus:border-purple-500 transition"
            />
          </div>

          <div className="flex flex-wrap justify-center gap-3 mt-8">
            {brands.map((brand) => (
              <button
                key={brand}
                onClick={() => setSelectedBrand(brand)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedBrand === brand
                    ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                    : "bg-[#111827]/80 backdrop-blur-sm text-gray-300 hover:bg-purple-600/20 hover:text-purple-400 border border-gray-700"
                }`}
              >
                {brand}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        
        {/* Mobile Filter Button */}
        <div className="lg:hidden mb-6">
          <button
            onClick={() => setShowFilters(true)}
            className="flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium transition"
          >
            <Filter size={18} /> Filters
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Sidebar Filters (Desktop) */}
          <div className="hidden lg:block lg:w-64 flex-shrink-0">
            <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 sticky top-24">
              <h3 className="text-lg font-bold mb-6">Filters</h3>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Price Range</h4>
                <div className="space-y-2">
                  {[
                    { label: "Under Rs. 50k", value: "under50k" },
                    { label: "Rs. 50k - 100k", value: "50k-100k" },
                    { label: "Rs. 100k - 150k", value: "100k-150k" },
                    { label: "Above Rs. 150k", value: "above150k" },
                  ].map((option) => (
                    <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="price"
                        value={option.value}
                        checked={priceRange === option.value}
                        onChange={(e) => setPriceRange(e.target.value)}
                        className="accent-purple-500"
                      />
                      <span className="text-sm text-gray-400">{option.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* RAM */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">RAM</h4>
                <div className="space-y-2">
                  {["All", "6GB", "8GB", "12GB", "16GB"].map((ram) => (
                    <label key={ram} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="ram"
                        value={ram}
                        checked={selectedRam === ram}
                        onChange={(e) => setSelectedRam(e.target.value)}
                        className="accent-purple-500"
                      />
                      <span className="text-sm text-gray-400">{ram}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Storage */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-gray-300 mb-3">Storage</h4>
                <div className="space-y-2">
                  {["All", "128GB", "256GB", "512GB"].map((storage) => (
                    <label key={storage} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="storage"
                        value={storage}
                        checked={selectedStorage === storage}
                        onChange={(e) => setSelectedStorage(e.target.value)}
                        className="accent-purple-500"
                      />
                      <span className="text-sm text-gray-400">{storage}</span>
                    </label>
                  ))}
                </div>
              </div>

              <button
                onClick={resetFilters}
                className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition"
              >
                Reset Filters
              </button>
            </div>
          </div>

          {/* Mobile Filter Slide-in Panel */}
          {showFilters && (
            <div className="fixed inset-0 z-50 lg:hidden">
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowFilters(false)}></div>
              <div className="absolute right-0 top-0 bottom-0 w-80 bg-[#0B0F19] border-l border-gray-800 overflow-y-auto">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-bold">Filters</h3>
                    <button onClick={() => setShowFilters(false)} className="text-gray-400 hover:text-white">
                      <X size={24} />
                    </button>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-300 mb-3">Price Range</h4>
                    <div className="space-y-2">
                      {[
                        { label: "Under Rs. 50k", value: "under50k" },
                        { label: "Rs. 50k - 100k", value: "50k-100k" },
                        { label: "Rs. 100k - 150k", value: "100k-150k" },
                        { label: "Above Rs. 150k", value: "above150k" },
                      ].map((option) => (
                        <label key={option.value} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="price-mobile"
                            value={option.value}
                            checked={priceRange === option.value}
                            onChange={(e) => setPriceRange(e.target.value)}
                            className="accent-purple-500"
                          />
                          <span className="text-sm text-gray-400">{option.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* RAM */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-300 mb-3">RAM</h4>
                    <div className="space-y-2">
                      {["All", "6GB", "8GB", "12GB", "16GB"].map((ram) => (
                        <label key={ram} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="ram-mobile"
                            value={ram}
                            checked={selectedRam === ram}
                            onChange={(e) => setSelectedRam(e.target.value)}
                            className="accent-purple-500"
                          />
                          <span className="text-sm text-gray-400">{ram}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Storage */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-300 mb-3">Storage</h4>
                    <div className="space-y-2">
                      {["All", "128GB", "256GB", "512GB"].map((storage) => (
                        <label key={storage} className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="radio"
                            name="storage-mobile"
                            value={storage}
                            checked={selectedStorage === storage}
                            onChange={(e) => setSelectedStorage(e.target.value)}
                            className="accent-purple-500"
                          />
                          <span className="text-sm text-gray-400">{storage}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      resetFilters();
                      setShowFilters(false);
                    }}
                    className="w-full py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition"
                  >
                    Reset Filters
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Product Grid */}
          <div className="flex-1">
            {/* Sort & Count */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <p className="text-sm text-gray-400">
                Showing <span className="text-white font-semibold">{filteredPhones.length}</span> products
              </p>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-[#111827] border border-gray-700 rounded-lg px-4 py-2 text-sm text-white outline-none focus:border-purple-500"
              >
                <option value="popular">Sort by: Popular</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Newest First</option>
              </select>
            </div>

            {/* Products Grid */}
            {filteredPhones.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredPhones.map((phone) => (
                  <div
                    key={phone.id}
                    className="bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 group"
                  >
                    <div className="relative bg-[#0A111F] p-6">
                      <img
                        src={phone.image}
                        alt={phone.name}
                        className="w-full h-48 object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    <button
  onClick={(e) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Naya: sirf tab fly karo jab wishlist mein add ho raha ho (remove par nahi)
    if (!isInWishlist(phone.id)) {
      flyToTarget(e, phone.image, "wishlist-icon");
    }
    
    toggleWishlist(phone);
  }}
  className={`absolute top-3 right-3 z-20 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer ${
    isInWishlist(phone.id)
      ? "bg-purple-500 text-white shadow-[0_0_15px_rgba(168,85,247,0.6)] scale-110"
      : "bg-[#0A111F]/60 backdrop-blur-sm text-gray-400 hover:text-purple-400 hover:bg-purple-500/20"
  }`}
>
  <Heart size={16} fill={isInWishlist(phone.id) ? "currentColor" : "none"} />
</button>
                    </div>

                    <div className="p-4">
                      <h3 className="text-white font-semibold mb-1 truncate">{phone.name}</h3>
                      <p className="text-xs text-gray-400 mb-2">{phone.brand} • {phone.ram} / {phone.storage}</p>
                      
                      <div className="flex items-center gap-2 mb-3">
                        <span className="text-yellow-400 text-sm">★</span>
                        <span className="text-xs text-gray-400">{phone.rating || "4.5"}</span>
                      </div>

                      <div className="flex items-center justify-between">
                        <p className="text-lg font-bold text-purple-400">
                          Rs. {phone.price.toLocaleString("en-PK")}
                        </p>
                      </div>

                      <Link
                        href={`/mobileshop/${phone.id}`}
                        className="block w-full mt-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium text-center transition"
                      >
                        View Details →
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-gray-400 text-lg">No mobiles found matching your filters.</p>
                <button
                  onClick={resetFilters}
                  className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}