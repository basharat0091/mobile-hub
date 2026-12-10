import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, PiggyBank, Wallet, TrendingDown, Sparkles, CheckCircle2, Tag } from "lucide-react";

export default async function BudgetPhonesPage({ searchParams }) {
  // Next.js 15/16 ke liye searchParams ko await karna zaroori hai
  const resolvedSearchParams = await searchParams;
  const activeTier = resolvedSearchParams?.tier || "all";

  // 1. Prisma se tamam products aur unke variants fetch karein
  const allProducts = await prisma.product.findMany({
    include: {
      variants: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // 2. Data ko budget format mein convert karein (Variant se price/RAM/storage lekar)
  const budgetPhones = allProducts
    .map((product) => {
      const variant = product.variants[0] || {};
      return {
        id: product.id, // Real Prisma CUID
        name: product.name,
        brand: product.brand,
        price: variant.price || 0,
        image: product.images?.[0] || "/placeholder.png",
        ram: variant.ram || "4GB",
        storage: variant.storage || "64GB",
        rating: "4.5",
      };
    })
    // Sirf wahi phones jinki price Rs. 50,000 ya us se kam ho
    .filter((phone) => phone.price > 0 && phone.price <= 50000)
    .sort((a, b) => a.price - b.price);

  // Price tiers
  const tiers = [
    { id: "all", label: "All Budget", max: 50000 },
    { id: "under25k", label: "Under Rs. 25k", max: 25000 },
    { id: "under35k", label: "Under Rs. 35k", max: 35000 },
    { id: "under50k", label: "Under Rs. 50k", max: 50000 },
  ];

  // Active Tier ke mutabiq filter karein
  let filteredPhones = budgetPhones;
  if (activeTier !== "all") {
    const selectedTier = tiers.find((t) => t.id === activeTier);
    if (selectedTier) {
      filteredPhones = budgetPhones.filter((p) => p.price <= selectedTier.max);
    }
  }

  // Value Score Calculation
  const getValueScore = (phone) => {
    const ram = parseInt(phone.ram) || 4;
    const storage = parseInt(phone.storage) || 64;
    const value = (ram * 10 + storage) / (phone.price / 1000);
    return Math.round(value * 10) / 10;
  };

  // Top Budget Pick (Best value score)
  const topPick = budgetPhones.length > 0
    ? [...budgetPhones].sort((a, b) => getValueScore(b) - getValueScore(a))[0]
    : null;

  // Price bar percentage
  const getBarWidth = (price) => {
    const min = 15000;
    const max = 50000;
    return Math.min(100, Math.max(15, ((price - min) / (max - min)) * 100));
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      {/* 🎨 Hero Section */}
      <div className="relative h-[450px] md:h-[500px] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B0F19] via-[#1a103d] to-[#0B0F19]"></div>

        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>

        <div className="absolute inset-0 bg-gradient-to-b from-[#0B0F19]/70 via-[#0B0F19]/50 to-[#0B0F19]"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 h-full flex flex-col justify-center items-center text-center pt-20 md:pt-0">
          <div className="flex items-center gap-2 mb-4">
            <PiggyBank className="text-purple-400" size={24} />
            <span className="text-purple-400 text-sm font-semibold uppercase tracking-wider">
              Paisa Vasool Deals
            </span>
          </div>

          <h1 className="text-3xl md:text-6xl font-bold mb-4">
            Budget{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">
              Smartphones
            </span>
          </h1>

          <p className="text-gray-300 text-base md:text-xl max-w-2xl px-4">
            Premium features, pocket-friendly prices. Best value phones under Rs. 50,000.
          </p>

          <div className="flex items-center gap-6 mt-6 text-sm">
            <div className="flex items-center gap-2">
              <Wallet className="text-purple-400" size={16} />
              <span className="text-gray-300">
                Starting{" "}
                <span className="text-purple-400 font-bold">
                  Rs. {budgetPhones[0]?.price?.toLocaleString() || "20,000"}
                </span>
              </span>
            </div>
            <div className="h-4 w-px bg-gray-700"></div>
            <div className="flex items-center gap-2">
              <TrendingDown className="text-blue-400" size={16} />
              <span className="text-gray-300">
                <span className="text-purple-400 font-bold">{budgetPhones.length}</span> Phones
              </span>
            </div>
          </div>

          <Link
            href="/mobileshop"
            className="mt-6 flex items-center gap-2 px-6 py-2.5 bg-[#111827]/80 backdrop-blur-sm border border-gray-700 rounded-full text-sm font-medium hover:border-purple-500 hover:text-purple-400 transition"
          >
            <ArrowLeft size={16} />
            Back to All Mobiles
          </Link>
        </div>
      </div>

      {/* 💲 Price Tier Tabs */}
      <div className="sticky top-16 z-40 border-y border-gray-800 bg-[#0B0F19]/95 backdrop-blur-xl py-4">
        <div className="max-w-7xl mx-auto px-4 flex gap-3 overflow-x-auto scrollbar-hide">
          {tiers.map((tier) => (
            <Link
              key={tier.id}
              href={tier.id === "all" ? "/mobileshop/budget" : `/mobileshop/budget?tier=${tier.id}`}
              scroll={false}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTier === tier.id
                  ? "bg-purple-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.5)]"
                  : "bg-[#111827] text-gray-300 border border-gray-700 hover:bg-purple-600/20 hover:text-purple-400 hover:border-purple-500/50"
              }`}
            >
              {tier.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* 🏆 Top Budget Pick */}
        {topPick && (
          <div className="mb-14">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="text-purple-400" size={22} />
              <h2 className="text-2xl font-bold">Best Value for Money</h2>
            </div>

            <div className="relative bg-gradient-to-br from-[#111827] to-[#0A111F] border border-purple-500/30 rounded-3xl p-6 md:p-10 overflow-hidden group hover:border-purple-500/60 transition-all duration-500">
              <div className="absolute top-0 right-0 w-64 h-64 bg-purple-600/20 rounded-full blur-3xl"></div>

              <div className="relative z-10 grid md:grid-cols-2 gap-8 items-center">
                <div className="relative">
                  <div className="absolute -top-2 -left-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-[0_0_20px_rgba(168,85,247,0.5)]">
                    <Tag size={12} />
                    TOP PICK
                  </div>
                  <img
                    src={topPick.image}
                    alt={topPick.name}
                    className="w-full h-64 md:h-80 object-contain group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div>
                  <p className="text-xs text-purple-400 font-semibold mb-1 uppercase tracking-wider">{topPick.brand}</p>
                  <h3 className="text-3xl md:text-4xl font-bold mb-3">{topPick.name}</h3>
                  <p className="text-gray-400 mb-5 text-sm md:text-base">
                    {topPick.ram} RAM • {topPick.storage} Storage
                  </p>

                  <div className="flex items-center gap-4 mb-5">
                    <div className="flex-1 bg-[#0A111F] rounded-xl p-3 border border-gray-800">
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">Value Score</p>
                      <p className="text-xl font-bold text-purple-400">⭐ {getValueScore(topPick)}/10</p>
                    </div>
                    <div className="flex-1 bg-[#0A111F] rounded-xl p-3 border border-gray-800">
                      <p className="text-[10px] text-gray-500 uppercase tracking-wider">Rating</p>
                      <p className="text-xl font-bold text-yellow-400">★ {topPick.rating}</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mb-6">
                    <p className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-blue-400">
                      Rs. {topPick.price.toLocaleString("en-PK")}
                    </p>
                    <span className="text-xs text-gray-500">Under Rs. 50,000</span>
                  </div>

                  {/* Sahi Database CUID Link */}
                  <Link
                    href={`/mobileshop/${topPick.id}`}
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

        {/* 📱 Budget Phones Grid */}
        <div>
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">💰 All Budget Phones</h2>
            <span className="text-sm text-gray-400">{filteredPhones.length} phones</span>
          </div>

          {filteredPhones.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredPhones.map((phone) => {
                const isTopPick = phone.id === topPick?.id;
                const valueScore = getValueScore(phone);

                return (
                  <Link
                    key={phone.id}
                    href={`/mobileshop/${phone.id}`}
                    className={`group bg-[#111827] border rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                      isTopPick
                        ? "border-purple-500/50 shadow-[0_0_25px_rgba(168,85,247,0.25)]"
                        : "border-gray-800 hover:border-purple-500/50 hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]"
                    }`}
                  >
                    <div className="relative bg-[#0A111F] p-5">
                      {isTopPick && (
                        <div className="absolute top-3 left-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full z-10">
                          ⭐ TOP PICK
                        </div>
                      )}
                      {valueScore >= 8 && !isTopPick && (
                        <div className="absolute top-3 left-3 bg-blue-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full z-10">
                          💎 VALUE
                        </div>
                      )}
                      <img
                        src={phone.image}
                        alt={phone.name}
                        className="w-full h-40 object-contain group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>

                    <div className="p-4">
                      <p className="text-xs text-purple-400 font-semibold mb-1 uppercase tracking-wider">{phone.brand}</p>
                      <h3 className="text-white font-semibold mb-2 truncate">{phone.name}</h3>

                      <div className="flex items-center gap-2 mb-3 text-xs text-gray-400">
                        <span>{phone.ram}</span>
                        <span>•</span>
                        <span>{phone.storage}</span>
                        <span className="ml-auto text-yellow-400">★ {phone.rating}</span>
                      </div>

                      <div className="mb-3">
                        <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                          <span>Rs. 15k</span>
                          <span>Rs. 50k</span>
                        </div>
                        <div className="h-1.5 bg-[#0A111F] rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full transition-all duration-500"
                            style={{ width: `${getBarWidth(phone.price)}%` }}
                          ></div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <p className="text-lg font-bold text-purple-400">
                          Rs. {phone.price.toLocaleString("en-PK")}
                        </p>
                        {valueScore >= 7 && (
                          <span className="flex items-center gap-1 text-[10px] text-purple-400 font-semibold">
                            <CheckCircle2 size={12} />
                            Great Deal
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-20 bg-[#111827]/50 rounded-2xl border border-gray-800">
              <Wallet className="mx-auto text-gray-600 mb-4" size={48} />
              <p className="text-gray-400 text-lg">Is budget range mein koi phone nahi mila.</p>
              <Link
                href="/mobileshop/budget"
                className="inline-block mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-medium transition"
              >
                View All Budget Phones
              </Link>
            </div>
          )}
        </div>

        {/* 💡 Why Budget Phones? Info Section */}
        <div className="mt-16 bg-gradient-to-br from-[#111827] to-[#0A111F] border border-gray-800 rounded-3xl p-8">
          <h2 className="text-2xl font-bold mb-6 text-center">
            Why Choose a <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Budget Phone?</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Wallet, title: "Save Money", desc: "Get 80% of flagship features at 30% of the price." },
              { icon: CheckCircle2, title: "Great Performance", desc: "Modern processors handle daily tasks, social media & games smoothly." },
              { icon: PiggyBank, title: "Smart Investment", desc: "Upgrade every 2-3 years instead of saving for one expensive phone." },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className="w-14 h-14 mx-auto bg-purple-500/10 border border-purple-500/30 rounded-2xl flex items-center justify-center mb-3">
                  <item.icon className="text-purple-400" size={24} />
                </div>
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}