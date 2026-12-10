"use client";

import { useAuth } from "@/context/AuthContext";
import { useWishlist } from "@/context/WishlistContext";
import { useCart } from "@/context/CartContext";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";

import {
  Menu,
  X,
  Search,
  User,
  ShoppingBag,
  Heart,
  ChevronDown,
  Sparkles,
  ShoppingCart,
  Package, // 👈 My Orders ke liye
} from "lucide-react";

export default function Navbar() {
  const { user, logout } = useAuth();
  const { count } = useWishlist();
  const { totalItems } = useCart();

  const [isOpen, setIsOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileDropdown, setMobileDropdown] = useState(false);
  const [brandsDropdown, setBrandsDropdown] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(false);
  const [brandsSubmenu, setBrandsSubmenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // 👇 Database se aane wala data
  const [dbBrands, setDbBrands] = useState([]);
  const [apiResults, setApiResults] = useState([]);

  const mobilesRef = useRef(null);
  const brandsRef = useRef(null);

  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (mobilesRef.current && !mobilesRef.current.contains(event.target)) setMobileDropdown(false);
      if (brandsRef.current && !brandsRef.current.contains(event.target)) setBrandsDropdown(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // 👇 Brands database se fetch karein
  useEffect(() => {
    fetch("/api/brands")
      .then((res) => res.json())
      .then((data) => setDbBrands(data.brands || []))
      .catch(() => {});
  }, []);

  // 👇 Search database se karein (300ms debounce)
  useEffect(() => {
    if (!searchQuery.trim()) {
      setApiResults([]);
      return;
    }
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(searchQuery)}`)
        .then((res) => res.json())
        .then((data) => setApiResults(data.products || []))
        .catch(() => {});
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const handleSelectPhone = (id) => {
    setSearchQuery("");
    setShowSearch(false);
    setIsOpen(false);
    router.push(`/mobileshop/${id}`);
  };

  const handleEnterKey = (e) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      setShowSearch(false);
      router.push("/mobileshop");
    }
  };

  const isActive = (path) => pathname === path;

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-purple-500/20 bg-[#0B0F19]/95 backdrop-blur-xl shadow-[0_0_30px_rgba(168,85,247,0.15)]"
          : "border-b border-[#172033] bg-[#0B0F19]"
      } px-4 py-3.5 text-white lg:px-8`}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-4 md:gap-0">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="cursor-pointer text-gray-300 transition-all duration-300 hover:text-purple-400 md:hidden"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link href="/" className="group text-xl font-bold tracking-wider sm:text-2xl">
              Tech<span className="bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">Mobile</span>
            </Link>
          </div>

          {/* Center Menu */}
          <div className="hidden items-center gap-8 text-sm font-medium md:flex">
            <Link
              href="/"
              className={`relative transition-all duration-300 ${isActive("/") ? "text-purple-400" : "text-gray-300 hover:text-purple-400"}`}
            >
              Home
              {isActive("/") && <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />}
            </Link>

            {/* Mobiles Dropdown */}
            <div className="relative" ref={mobilesRef}>
              <button
                type="button"
                onClick={() => {
                  setMobileDropdown((prev) => !prev);
                  setBrandsDropdown(false);
                }}
                className={`flex cursor-pointer items-center gap-1 transition-all duration-300 ${pathname.startsWith("/mobileshop") ? "text-purple-400" : "text-gray-300 hover:text-purple-400"}`}
              >
                Mobiles
                <ChevronDown size={14} className={`transition-transform duration-300 ${mobileDropdown ? "rotate-180" : ""}`} />
              </button>
              {mobileDropdown && (
                <div className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-purple-500/30 bg-[#0A111F] p-2 shadow-xl">
                  <Link href="/mobileshop" onClick={() => setMobileDropdown(false)} className="block rounded-lg px-4 py-2 text-sm text-gray-300 hover:bg-purple-500/10 hover:text-purple-400">All Mobiles</Link>
                  <Link href="/mobileshop/latest" onClick={() => setMobileDropdown(false)} className="block rounded-lg px-4 py-2 text-sm text-gray-300 hover:bg-purple-500/10 hover:text-purple-400">Latest Phones</Link>
                  <Link href="/mobileshop/popular" onClick={() => setMobileDropdown(false)} className="block rounded-lg px-4 py-2 text-sm text-gray-300 hover:bg-purple-500/10 hover:text-purple-400">Popular Phones</Link>
                  <Link href="/mobileshop/budget" onClick={() => setMobileDropdown(false)} className="block rounded-lg px-4 py-2 text-sm text-gray-300 hover:bg-purple-500/10 hover:text-purple-400">Budget Phones</Link>
                </div>
              )}
            </div>

            {/* Brands Dropdown (Database se) */}
            <div className="relative" ref={brandsRef}>
              <button
                type="button"
                onClick={() => {
                  setBrandsDropdown((prev) => !prev);
                  setMobileDropdown(false);
                }}
                className={`flex cursor-pointer items-center gap-1 transition-all duration-300 ${pathname.startsWith("/brands") ? "text-purple-400" : "text-gray-300 hover:text-purple-400"}`}
              >
                Brands
                <ChevronDown size={14} className={`transition-transform duration-300 ${brandsDropdown ? "rotate-180" : ""}`} />
              </button>
              {brandsDropdown && (
                <div className="absolute left-0 top-full z-50 mt-2 max-h-80 w-56 overflow-y-auto rounded-xl border border-purple-500/30 bg-[#0A111F] p-2 shadow-xl">
                  <Link href="/brands" onClick={() => setBrandsDropdown(false)} className="block rounded-lg px-4 py-2 text-sm font-semibold text-purple-400 hover:bg-purple-500/10">All Brands →</Link>
                  {dbBrands.map((brand) => (
                    <Link key={brand.name} href={`/brands/${encodeURIComponent(brand.name.toLowerCase())}`} onClick={() => setBrandsDropdown(false)} className="block rounded-lg px-4 py-2 text-sm text-gray-300 hover:bg-purple-500/10 hover:text-purple-400">
                      {brand.name}
                      <span className="float-right text-xs text-gray-500">{brand.count}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/mainabout" className={`relative transition-all duration-300 ${isActive("/mainabout") ? "text-purple-400" : "text-gray-300 hover:text-purple-400"}`}>
              About
              {isActive("/mainabout") && <span className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-gradient-to-r from-purple-500 to-blue-500" />}
            </Link>
          </div>

          {/* Right Icons */}
          <div className="flex items-center gap-3 lg:gap-4">
            {/* Desktop Search */}
            <div className="relative hidden lg:block">
              <div className="group relative flex items-center">
                <Search size={14} className="absolute left-3.5 text-gray-400 transition-colors duration-300 group-focus-within:text-purple-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={handleEnterKey}
                  placeholder="Search brand, model..."
                  className="w-60 rounded-full border border-gray-700 bg-[#111827] py-2 pl-9 pr-8 text-xs text-white outline-none transition-all duration-300 focus:border-purple-500 focus:shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                />
                {searchQuery && (
                  <button onClick={() => setSearchQuery("")} className="absolute right-3 cursor-pointer text-gray-400 hover:text-purple-400">
                    <X size={14} />
                  </button>
                )}
              </div>

              {searchQuery.trim() !== "" && (
                <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-2xl border border-purple-500/30 bg-[#0A111F] shadow-[0_0_40px_rgba(168,85,247,0.3)] backdrop-blur-xl">
                  {apiResults.length > 0 ? (
                    <div>
                      {apiResults.map((phone) => (
                        <div key={phone.id} onClick={() => handleSelectPhone(phone.id)} className="flex cursor-pointer items-center gap-3 border-b border-white/5 p-3 transition-all duration-300 hover:bg-purple-500/10">
                          <img src={phone.image} alt={phone.name} className="h-11 w-11 rounded-lg bg-[#111B30] object-contain p-1" />
                          <div className="flex-1 overflow-hidden">
                            <p className="truncate text-xs font-semibold text-white">{phone.name}</p>
                            <p className="text-[10px] text-gray-400">{phone.brand} • {phone.ram} / {phone.storage}</p>
                            <p className="text-xs font-bold text-purple-400">Rs. {phone.price.toLocaleString("en-PK")}</p>
                          </div>
                        </div>
                      ))}
                      <Link href="/mobileshop" onClick={() => setSearchQuery("")} className="block bg-purple-500/10 py-2.5 text-center text-[11px] font-semibold text-purple-400 transition-all duration-300 hover:bg-purple-500/20">
                        View All Mobiles →
                      </Link>
                    </div>
                  ) : (
                    <p className="p-4 text-center text-xs text-gray-400">No mobile found for &quot;{searchQuery}&quot;</p>
                  )}
                </div>
              )}
            </div>

            {/* Mobile Search Toggle */}
            <button onClick={() => setShowSearch(!showSearch)} className="cursor-pointer text-gray-300 transition-all duration-300 hover:text-purple-400 lg:hidden">
              {showSearch ? <X size={20} /> : <Search size={20} />}
            </button>

            {/* Wishlist */}
            <Link href="/wishlist" className="relative text-gray-300 transition-all duration-300 hover:text-purple-400">
              <Heart
                id="wishlist-icon"
                size={20}
                fill={count > 0 ? "currentColor" : "none"}
                className={count > 0 ? "text-purple-400" : ""}
              />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[9px] font-bold text-white shadow-[0_0_10px_rgba(168,85,247,0.6)]">
                  {count}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link href="/cart" className="relative text-gray-300 transition-all duration-300 hover:text-purple-400">
              <ShoppingCart id="cart-icon" size={20} />
              {totalItems > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-[9px] font-bold text-white shadow-[0_0_10px_rgba(168,85,247,0.6)]">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Login / Logout + My Orders */}
            {user ? (
              <>
                {/* 👇 MY ORDERS LINK (Desktop) */}
                <Link href="/orders" className="hidden items-center gap-1.5 text-xs font-bold text-gray-300 transition-all duration-300 hover:text-purple-400 sm:flex">
                  <Package size={16} />
                  My Orders
                </Link>
                <Link href="/account" className="text-gray-300 transition-all duration-300 hover:text-purple-400">
                  <User size={20} />
                </Link>
                <button onClick={logout} className="text-xs font-bold text-gray-300 transition-all duration-300 hover:text-red-400">
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="rounded-full bg-purple-600 px-4 py-1.5 text-xs font-bold text-white transition hover:bg-purple-700">
                Login
              </Link>
            )}
          </div>
        </div>

        {/* Mobile Search Expand */}
        {showSearch && (
          <div className="relative mt-3 px-1 pb-1 lg:hidden">
            <div className="relative flex items-center">
              <Search size={15} className="absolute left-3.5 text-gray-400" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleEnterKey}
                placeholder="Search iPhone, Samsung..."
                className="w-full rounded-full border border-purple-500/50 bg-[#111827] py-2 pl-10 pr-9 text-xs text-white outline-none transition-all duration-300 focus:shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery("")} className="absolute right-3 text-gray-400 hover:text-purple-400">
                  <X size={15} />
                </button>
              )}
            </div>

            {searchQuery.trim() !== "" && (
              <div className="mt-2 overflow-hidden rounded-xl border border-purple-500/30 bg-[#0A111F] shadow-[0_0_30px_rgba(168,85,247,0.3)]">
                {apiResults.length > 0 ? (
                  <div>
                    {apiResults.map((phone) => (
                      <div key={phone.id} onClick={() => handleSelectPhone(phone.id)} className="flex cursor-pointer items-center gap-3 border-b border-white/5 p-3 transition-all duration-300 active:bg-purple-500/20">
                        <img src={phone.image} alt={phone.name} className="h-10 w-10 rounded-lg bg-[#111B30] object-contain p-1" />
                        <div className="flex-1 overflow-hidden">
                          <p className="truncate text-xs font-semibold text-white">{phone.name}</p>
                          <p className="text-[10px] text-gray-400">{phone.brand} • {phone.ram}</p>
                          <p className="text-xs font-bold text-purple-400">Rs. {phone.price.toLocaleString("en-PK")}</p>
                        </div>
                      </div>
                    ))}
                    <Link href="/mobileshop" onClick={() => { setSearchQuery(""); setShowSearch(false); }} className="block bg-purple-500/10 py-2.5 text-center text-[11px] font-semibold text-purple-400 transition-all duration-300">
                      See All Mobiles →
                    </Link>
                  </div>
                ) : (
                  <p className="p-4 text-center text-xs text-gray-400">No mobile found for &quot;{searchQuery}&quot;</p>
                )}
              </div>
            )}
          </div>
        )}

        {/* Mobile Hamburger Menu */}
        {isOpen && (
          <div className="absolute left-0 right-0 top-full max-h-[80vh] overflow-y-auto border-b border-purple-500/20 bg-[#0B0F19]/98 px-6 py-6 shadow-[0_0_40px_rgba(168,85,247,0.2)] backdrop-blur-xl md:hidden">
            <div className="flex flex-col gap-1 text-sm font-medium">
              <Link href="/" onClick={() => setIsOpen(false)} className={`py-3 transition-all duration-300 ${isActive("/") ? "text-purple-400" : "text-gray-300 hover:text-purple-400"}`}>Home</Link>

              <div>
                <button onClick={() => setMobileSubmenu(!mobileSubmenu)} className={`flex w-full items-center justify-between py-3 transition-all duration-300 ${isActive("/mobileshop") || mobileSubmenu ? "text-purple-400" : "text-gray-300 hover:text-purple-400"}`}>
                  <span>Mobiles</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 ${mobileSubmenu ? "rotate-180" : ""}`} />
                </button>
                {mobileSubmenu && (
                  <div className="ml-4 space-y-1 border-l border-gray-800 py-2 pl-4">
                    <Link href="/mobileshop" onClick={() => { setIsOpen(false); setMobileSubmenu(false); }} className="block py-2 text-sm text-gray-300 transition hover:text-purple-400">All Mobiles</Link>
                    <Link href="/mobileshop/latest" onClick={() => { setIsOpen(false); setMobileSubmenu(false); }} className="flex items-center gap-2 py-2 text-sm text-gray-300 transition hover:text-purple-400"><Sparkles size={14} className="text-purple-400" />Latest Phones</Link>
                    <Link href="/mobileshop/popular" onClick={() => { setIsOpen(false); setMobileSubmenu(false); }} className="block py-2 text-sm text-gray-300 transition hover:text-purple-400">Popular Phones</Link>
                    <Link href="/mobileshop/budget" onClick={() => { setIsOpen(false); setMobileSubmenu(false); }} className="block py-2 text-sm text-gray-300 transition hover:text-purple-400">Budget Phones</Link>
                  </div>
                )}
              </div>

              <div>
                <button onClick={() => setBrandsSubmenu(!brandsSubmenu)} className={`flex w-full items-center justify-between py-3 transition-all duration-300 ${pathname.startsWith("/brands") || brandsSubmenu ? "text-purple-400" : "text-gray-300 hover:text-purple-400"}`}>
                  <span>Brands</span>
                  <ChevronDown size={16} className={`transition-transform duration-300 ${brandsSubmenu ? "rotate-180" : ""}`} />
                </button>
                {brandsSubmenu && (
                  <div className="ml-4 space-y-1 border-l border-gray-800 py-2 pl-4">
                    <Link href="/brands" onClick={() => { setIsOpen(false); setBrandsSubmenu(false); }} className="block py-2 text-sm font-semibold text-purple-400 transition hover:text-purple-300">All Brands</Link>
                    {dbBrands.map((brand) => (
                      <Link key={brand.name} href={`/brands/${encodeURIComponent(brand.name.toLowerCase())}`} onClick={() => { setIsOpen(false); setBrandsSubmenu(false); }} className="flex items-center justify-between py-2 text-sm text-gray-300 transition hover:text-purple-400">
                        {brand.name}
                        <span className="text-xs text-gray-500">{brand.count}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link href="/mainabout" onClick={() => setIsOpen(false)} className={`py-3 transition-all duration-300 ${isActive("/mainabout") ? "text-purple-400" : "text-gray-300 hover:text-purple-400"}`}>About</Link>

              <div className="my-3 h-px bg-gray-800" />

              <Link href="/cart" onClick={() => setIsOpen(false)} className="relative flex items-center gap-3 py-3 text-gray-300 transition hover:text-purple-400">
                <ShoppingBag size={18} />
                Cart
                {totalItems > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-purple-500 px-1.5 text-[10px] font-bold text-white shadow-[0_0_10px_rgba(168,85,247,0.6)]">{totalItems}</span>
                )}
              </Link>

              <Link href="/wishlist" onClick={() => setIsOpen(false)} className="relative flex items-center gap-3 py-3 text-gray-300 transition hover:text-purple-400">
                <Heart size={18} fill={count > 0 ? "currentColor" : "none"} className={count > 0 ? "text-purple-400" : ""} />
                Wishlist
                {count > 0 && (
                  <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-purple-500 px-1.5 text-[10px] font-bold text-white shadow-[0_0_10px_rgba(168,85,247,0.6)]">{count}</span>
                )}
              </Link>

              {/* 👇 MY ORDERS LINK (Mobile Menu) */}
              <Link href="/orders" onClick={() => setIsOpen(false)} className="flex items-center gap-3 py-3 text-gray-300 transition hover:text-purple-400">
                <Package size={18} />
                My Orders
              </Link>

              <Link href="/account" onClick={() => setIsOpen(false)} className="flex items-center gap-3 py-3 text-gray-300 transition hover:text-purple-400">
                <User size={18} />
                My Account
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}