import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Sparkles, Clock, Flame } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function LatestMobilesPage() {
  // Database se 12 sabse naye products fetch karein
  const products = await prisma.product.findMany({
    include: { variants: true },
    orderBy: { createdAt: "desc" },
    take: 12,
  });

  // Data ko UI format mein convert karein
  const latestPhones = products.map((p) => {
    const defaultVariant = p.variants[0] || {};
    return {
      id: p.id,
      name: p.name,
      brand: p.brand,
      price: defaultVariant.price || 0,
      image: (p.images && p.images.length > 0) ? p.images[0] : "/placeholder.jpg",
      ram: defaultVariant.ram || "N/A",
      storage: defaultVariant.storage || "N/A",
      rating: 4.8,
    };
  });

  // Featured phone (sabse naya)
  const featuredPhone = latestPhones[0];
  const restPhones = latestPhones.slice(1);

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      {/* 🎨 Hero Section (Image + Gradient) */}
      <div className="relative h-[380px] md:h-[450px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F19] via-purple-900/40 to-[#0B0F19]"></div>

        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-3xl animate-pulse"></div>
<img
  src="https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=1920&q=80&auto=format&fit=crop"
  alt="Latest Smartphones"
  className="absolute inset-0 w-full h-full object-cover opacity-35"
/>
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/70 via-[#0B0F19]/50 to-[#0B0F19]"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-center text-center">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="text-purple-400" size={24} />
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">Just Arrived</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Latest <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Mobiles</span>
          </h1>
          <p className="text-gray-300 text-lg md:text-xl max-w-2xl">
            Discover the newest smartphones hitting the market. Be the first to own the future.
          </p>

          <Link
            href="/mobileshop"
            className="mt-6 flex items-center gap-2 px-6 py-2.5 bg-[#111827]/80 backdrop-blur-sm border border-gray-700 rounded-full text-sm font-medium hover:border-purple-500 hover:text-purple-400 transition"
          >
            <ArrowLeft size={16} />
            Back to All Mobiles
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* 🌟 Featured Latest Phone (Bada Card) */}
        {featuredPhone && (
          <div className="mb-16">
            <div className="flex items-center gap-2 mb-6">
              <Flame className="text-orange-500" size={20} />
              <h2 className="text-2xl font-bold">Featured Latest</h2>
            </div>

            <div className="relative bg-gradient-to-br from-[#111827] to-[#0A111F] border border-purple-500/30 rounded-3xl p-8 md:p-12 overflow-hidden group hover:border-purple-500/60 transition-all duration-500">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>

              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                <div className="relative">
                  <div className="absolute -top-3 -left-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1">
                    <Sparkles size={12} />
                    NEW
                  </div>
                  <img
                    src={featuredPhone.image}
                    alt={featuredPhone.name}
                    className="w-full h-80 object-contain group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <div>
                  <p className="text-purple-400 text-sm font-semibold mb-2">{featuredPhone.brand}</p>
                  <h3 className="text-3xl md:text-4xl font-bold mb-4">{featuredPhone.name}</h3>
                  <p className="text-gray-400 mb-6">
                    {featuredPhone.ram} RAM • {featuredPhone.storage} Storage • Latest Technology
                  </p>

                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Price</p>
                      <p className="text-2xl font-bold text-purple-400">
                        Rs. {featuredPhone.price.toLocaleString("en-PK")}
                      </p>
                    </div>
                    <div className="h-12 w-px bg-gray-700"></div>
                    <div className="text-center">
                      <p className="text-xs text-gray-500">Rating</p>
                      <p className="text-2xl font-bold text-yellow-400">★ {featuredPhone.rating}</p>
                    </div>
                  </div>

                  <Link
                    href={`/mobileshop/${featuredPhone.id}`}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-full font-semibold transition-all duration-300 shadow-[0_0_30px_rgba(168,85,247,0.5)]"
                  >
                    View Details
                    <ArrowLeft size={16} className="rotate-180" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 📱 All Latest Phones Grid */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2">
              <Clock className="text-blue-400" size={20} />
              <h2 className="text-2xl font-bold">All Latest Arrivals</h2>
            </div>
            <span className="text-sm text-gray-400">
              {restPhones.length} phones
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {restPhones.map((phone, index) => (
              <Link
                key={phone.id}
                href={`/mobileshop/${phone.id}`}
                className="group bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_30px_rgba(168,85,247,0.2)]"
              >
                <div className="relative bg-[#0A111F] p-6">
                  <div className={`absolute top-3 left-3 bg-gradient-to-r ${
                    index < 3 ? "from-orange-500 to-red-500" : "from-purple-600 to-blue-600"
                  } text-white text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1`}>
                    <Sparkles size={10} />
                    {index < 3 ? "HOT" : "NEW"}
                  </div>
                  <img
                    src={phone.image}
                    alt={phone.name}
                    className="w-full h-48 object-contain group-hover:scale-110 transition-transform duration-300"
                  />
                </div>

                <div className="p-4">
                  <p className="text-xs text-purple-400 font-semibold mb-1">{phone.brand}</p>
                  <h3 className="text-white font-semibold mb-2 truncate">{phone.name}</h3>

                  <div className="flex items-center gap-3 mb-3 text-xs text-gray-400">
                    <span>{phone.ram}</span>
                    <span>•</span>
                    <span>{phone.storage}</span>
                  </div>

                  <div className="flex items-center justify-between">
                    <p className="text-lg font-bold text-purple-400">
                      Rs. {phone.price.toLocaleString("en-PK")}
                    </p>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400 text-sm">★</span>
                      <span className="text-xs text-gray-400">{phone.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {latestPhones.length === 0 && (
          <div className="text-center py-20">
            <Clock className="mx-auto text-gray-600 mb-4" size={48} />
            <p className="text-gray-400 text-lg">No latest mobiles available yet.</p>
            <Link
              href="/mobileshop"
              className="inline-block mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition"
            >
              Browse All Mobiles
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}