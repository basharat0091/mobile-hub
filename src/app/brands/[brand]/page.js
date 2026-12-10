import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { ArrowLeft, Smartphone } from "lucide-react";

export default async function BrandDetailPage({ params }) {
  // Next.js 15/16 mein params ko await karna zaroori hai
  const { brand } = await params;
  const brandName = decodeURIComponent(brand);

  // Database se is brand ke sare products fetch karein (case-insensitive)
  const products = await prisma.product.findMany({
    where: {
      brand: {
        equals: brandName,
        mode: "insensitive",
      },
    },
    include: {
      variants: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Products ko card ke format mein convert karein
  const phones = products.map((product) => {
    const variants = product.variants || [];
    const prices = variants.map((v) => v.price).filter((p) => p > 0);
    const lowestPrice = prices.length > 0 ? Math.min(...prices) : 0;
    const firstVariant = variants[0] || {};

    return {
      id: product.id,
      name: product.name,
      brand: product.brand,
      image: product.images?.[0] || "/placeholder.png",
      price: lowestPrice,
      ram: firstVariant.ram || "",
      storage: firstVariant.storage || "",
    };
  });

  const displayBrand = products[0]?.brand || brandName;

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      {/* Header */}
      <div className="relative overflow-hidden border-b border-gray-800 bg-gradient-to-br from-[#0B0F19] via-[#1a103d] to-[#0B0F19]">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl"></div>
        <div className="relative max-w-7xl mx-auto px-4 py-16 flex flex-col items-center text-center">
          {/* Brand Badge */}
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 p-0.5 shadow-lg shadow-purple-900/30 mb-5">
            <div className="w-full h-full rounded-full bg-[#0A111F] flex items-center justify-center border-2 border-purple-500/50">
              <span className="text-xl font-bold uppercase tracking-wider text-purple-400">
                {displayBrand.slice(0, 2)}
              </span>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold mb-3">{displayBrand}</h1>
          <p className="text-gray-400 text-sm md:text-base">
            {phones.length} {phones.length === 1 ? "phone" : "phones"} available
          </p>

          <Link
            href="/brands"
            className="mt-6 inline-flex items-center gap-2 px-6 py-2.5 bg-[#111827]/80 border border-gray-700 rounded-full text-sm font-medium hover:border-purple-500 hover:text-purple-400 transition"
          >
            <ArrowLeft size={16} />
            Back to Brands
          </Link>
        </div>
      </div>

      {/* Phones Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {phones.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {phones.map((phone) => (
              <Link
                key={phone.id}
                href={`/mobileshop/${phone.id}`}
                className="group bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-purple-500/50 hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]"
              >
                <div className="bg-[#0A111F] p-5">
                  <img
                    src={phone.image}
                    alt={phone.name}
                    className="w-full h-40 object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-purple-400 font-semibold mb-1 uppercase tracking-wider">
                    {phone.brand}
                  </p>
                  <h3 className="text-white font-semibold mb-2 truncate">{phone.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-gray-400 mb-3">
                    {phone.ram && <span>{phone.ram}</span>}
                    {phone.ram && phone.storage && <span>•</span>}
                    {phone.storage && <span>{phone.storage}</span>}
                  </div>
                  <p className="text-lg font-bold text-purple-400">
                    {phone.price > 0 ? `Rs. ${phone.price.toLocaleString("en-PK")}` : "Price soon"}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-[#111827]/50 rounded-2xl border border-gray-800">
            <Smartphone className="mx-auto text-gray-600 mb-4" size={48} />
            <p className="text-gray-400 text-lg">Is brand ka koi phone abhi available nahi hai.</p>
          </div>
        )}
      </div>
    </div>
  );
}