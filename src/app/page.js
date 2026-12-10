import { prisma } from "@/lib/prisma";
import Image from "next/image";
import Link from "next/link";
import BrandVisuals from "@/Components/BrandVisuals";
import Brandlogo from "@/Components/Brandlogo";
import { ArrowRight, ShoppingBag, ShieldCheck, Truck, Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let popularProducts = [];

  // Database call ko crash-proof banaya gaya hai
  try {
    popularProducts = await prisma.product.findMany({
      take: 8,
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Neon DB waking up or connection timeout:", error);
    popularProducts = []; // Agar DB wake ho raha ho to page crash nahi hoga
  }

  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-200">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden pt-12 pb-20 px-4 sm:px-6 lg:px-8 border-b border-gray-800/80">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-[#0B1120] to-[#0B1120] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-semibold uppercase tracking-wider">
              <span>Next-Gen Mobile Store</span>
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse"></span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Upgrade to the <br />
              <span className="bg-gradient-to-r from-purple-400 via-indigo-300 to-purple-500 bg-clip-text text-transparent">
                Future of Mobiles
              </span>
            </h1>

            <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0">
              Discover official PTA-approved smartphones with brand warranties, genuine accessories, and express delivery across Pakistan.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Link
                href="/mobileshop"
                className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-xl shadow-purple-600/25"
              >
                <ShoppingBag className="w-4 h-4" />
                Explore Mobile Shop
              </Link>
              <Link
                href="/brands"
                className="w-full sm:w-auto px-8 py-4 bg-gray-900 hover:bg-gray-800 border border-gray-700 text-white rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all text-center"
              >
                Browse Brands
              </Link>
            </div>

            {/* Quick Trust Points */}
            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-gray-800/80 text-center lg:text-left">
              <div>
                <p className="text-white font-bold text-lg sm:text-xl">100%</p>
                <p className="text-gray-400 text-xs">Official PTA Approved</p>
              </div>
              <div>
                <p className="text-white font-bold text-lg sm:text-xl">1 Year</p>
                <p className="text-gray-400 text-xs">Brand Warranty</p>
              </div>
              <div>
                <p className="text-white font-bold text-lg sm:text-xl">24/48h</p>
                <p className="text-gray-400 text-xs">Express Dispatch</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[380px] aspect-[4/5] rounded-3xl bg-gradient-to-tr from-purple-600/30 to-indigo-500/10 p-1 shadow-2xl shadow-purple-600/20">
              <div className="w-full h-full bg-[#111827] rounded-[22px] overflow-hidden relative flex items-center justify-center p-6">
                <Image
                  src="/a55.jpg"
                  alt="Flagship Phone"
                  width={340}
                  height={440}
                  className="object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Marquee Brand Logos */}
      <section className="py-12 bg-[#0B0F19] border-b border-gray-800/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
          <p className="text-xs uppercase font-extrabold tracking-widest text-gray-400">
            Authorized Retail Partner of Leading Brands
          </p>
        </div>
        <Brandlogo />
      </section>

      {/* 3. Popular Phones Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-gray-800 pb-4">
          <div>
            <p className="text-xs uppercase font-bold tracking-wider text-purple-400">Trending Now</p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1">Popular Smartphones</h2>
          </div>
          <Link
            href="/mobileshop"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-400 hover:text-purple-300 transition-colors"
          >
            <span>View All Phones</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {popularProducts.length === 0 ? (
          <div className="text-center py-12 bg-gray-900/40 rounded-2xl border border-gray-800">
            <p className="text-gray-400 text-sm">Discover all new phones in our shop.</p>
            <Link
              href="/mobileshop"
              className="inline-block mt-4 px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold transition-all shadow-lg shadow-purple-600/20"
            >
              Go to Mobile Shop →
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {popularProducts.map((phone) => (
              <Link
                key={phone.id}
                href={`/mobileshop/${phone.id}`}
                className="group bg-[#111827]/80 backdrop-blur-xl border border-gray-800/80 hover:border-purple-500/50 rounded-2xl p-4 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-purple-500/10"
              >
                <div className="w-full aspect-square rounded-xl bg-gray-900/60 p-4 mb-4 flex items-center justify-center overflow-hidden">
                  <Image
                    src={phone.image || "/a55.jpg"}
                    alt={phone.title || "Phone"}
                    width={200}
                    height={200}
                    className="object-contain max-h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="space-y-2">
                  <p className="text-[11px] uppercase font-bold tracking-wider text-purple-400">{phone.brand}</p>
                  <h3 className="font-bold text-white text-sm line-clamp-1 group-hover:text-purple-300 transition-colors">
                    {phone.title}
                  </h3>
                  <div className="flex items-center justify-between pt-2 border-t border-gray-800">
                    <span className="text-white font-extrabold text-sm">Rs. {Number(phone.price).toLocaleString()}</span>
                    <span className="text-xs text-purple-400 font-semibold group-hover:underline">View →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* 4. Brand Visuals Grid */}
      <section className="py-12 bg-[#0B0F19] border-t border-gray-800/80">
        <BrandVisuals />
      </section>

    </div>
  );
}