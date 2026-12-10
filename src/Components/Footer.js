"use client";
import React, { useState } from "react";
import Link from "next/link";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => {
      setSubscribed(false);
    }, 4000);
  };

  return (
    <footer className="relative overflow-hidden border-t border-[#172033] bg-[#050914] pt-16 pb-8 text-white">
      {/* Background Soft Glow Effects */}
      <div className="pointer-events-none absolute -bottom-20 left-1/4 h-96 w-96 rounded-full bg-blue-600/10 blur-3xl" />
      <div className="pointer-events-none absolute right-10 top-10 h-80 w-80 rounded-full bg-purple-600/10 blur-3xl" />

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 pb-12 border-b border-[#172033] md:grid-cols-2 lg:grid-cols-5">
        
        {/* Column 1: Brand Logo & Tagline */}
        <div className="lg:col-span-1">
          <Link href="/" className="mb-2 inline-flex items-center gap-2.5">
            <div className="relative">
              <div className="absolute -inset-1 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 opacity-70 blur-sm"></div>
              <div className="relative flex h-8 w-8 items-center justify-center rounded-xl border border-blue-500/40 bg-[#0b0f19] shadow-[0_0_15px_rgba(59,130,246,0.3)]">
                <svg
                  className="h-4 w-4 text-blue-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3"
                  />
                </svg>
              </div>
            </div>
            <span className="text-xl font-bold tracking-tight text-white drop-shadow-md">
              Tech<span className="text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.6)]">Mobile</span>
            </span>
          </Link>
          <p className="text-xs text-gray-400">
            Your Next Phone Awaits. Best smartphone deals in Pakistan with official warranty.
          </p>
        </div>

        {/* Column 2: Quick Shop Links */}
        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-blue-400 drop-shadow-[0_0_8px_rgba(59,130,246,0.4)]">
            Explore Shop
          </h4>
          <ul className="space-y-2.5 text-xs text-gray-400">
            <li>
              <Link href="/" className="transition hover:text-blue-400">Home</Link>
            </li>
            <li>
              <Link href="/mobileshop" className="transition hover:text-blue-400">All Mobiles</Link>
            </li>
            <li>
              <Link href="/mobileshop/latest" className="transition hover:text-blue-400">Latest Phones</Link>
            </li>
            <li>
              <Link href="/mobileshop/popular" className="transition hover:text-blue-400">Popular Phones</Link>
            </li>
            <li>
              <Link href="/mobileshop/budget" className="transition hover:text-blue-400">Budget Phones</Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Customer Support (Cleaned - No Admin Link) */}
        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-300">
            Customer Support
          </h4>
          <ul className="space-y-2.5 text-xs text-gray-400">
            <li>
              <Link href="/orders" className="transition hover:text-white">Track My Orders</Link>
            </li>
            <li>
              <Link href="/cart" className="transition hover:text-white">Shopping Cart</Link>
            </li>
            <li>
              <Link href="/mobileshop" className="transition hover:text-white">Official Warranty Policy</Link>
            </li>
            <li>
              <Link href="/mobileshop" className="transition hover:text-white">Shipping & Delivery</Link>
            </li>
            <li>
              <a href="mailto:support@techmobile.com" className="transition hover:text-white">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Follow Us */}
        <div>
          <h4 className="mb-4 text-xs font-semibold uppercase tracking-wider text-gray-300">
            Follow Us
          </h4>
          <div className="flex items-center gap-2.5 text-gray-400">
            {/* Facebook */}
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#172033] bg-[#0b0f19] transition hover:border-blue-500 hover:text-white hover:shadow-[0_0_12px_rgba(59,130,246,0.5)]"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#172033] bg-[#0b0f19] transition hover:border-blue-500 hover:text-white hover:shadow-[0_0_12px_rgba(59,130,246,0.5)]"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
              </svg>
            </a>

            {/* YouTube */}
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#172033] bg-[#0b0f19] transition hover:border-blue-500 hover:text-white hover:shadow-[0_0_12px_rgba(59,130,246,0.5)]"
            >
              <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 24 24">
                <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 5: Subscribe to Newsletter */}
        <div className="lg:col-span-1">
          <h4 className="mb-1 text-xs font-semibold uppercase tracking-wider text-white">
            Subscribe to Newsletter
          </h4>
          <p className="mb-3 text-[11px] text-gray-400">
            Get instant updates on latest phones & discount deals.
          </p>

          {subscribed ? (
            <div className="rounded-xl border border-emerald-500/50 bg-emerald-500/10 px-3 py-2 text-center text-xs text-emerald-400">
              🎉 Shukriya! Aap subscribe ho chuke hain.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="relative flex items-center">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-full border border-[#172033] bg-[#0b0f19] py-2.5 pl-4 pr-12 text-xs text-white placeholder-gray-500 transition focus:border-blue-500 focus:outline-none focus:shadow-[0_0_15px_rgba(59,130,246,0.25)]"
              />
              <button
                type="submit"
                aria-label="Subscribe"
                className="absolute right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_0_15px_rgba(112,0,255,0.5)] transition hover:shadow-[0_0_20px_rgba(112,0,255,0.8)]"
              >
                <svg
                  className="h-3.5 w-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.875L5.99 12Zm0 0h7.5"
                  />
                </svg>
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Bottom Copyright and Legal Links */}
      <div className="relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between px-6 pt-6 text-xs text-gray-500 sm:flex-row">
        <p>© {new Date().getFullYear()} TechMobile. All rights reserved.</p>
        <div className="mt-4 flex gap-6 sm:mt-0">
          <Link href="/mobileshop" className="transition hover:text-white">Privacy Policy</Link>
          <Link href="/mobileshop" className="transition hover:text-white">Terms & Conditions</Link>
        </div>
      </div>
    </footer>
  );
}