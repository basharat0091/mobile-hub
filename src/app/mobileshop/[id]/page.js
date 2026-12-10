import { prisma } from "@/lib/prisma";
import ProductDetailClient from "./ProductDetailClient";
import Link from "next/link";

export default async function ProductDetailPage({ params }) {
  // Next.js 14 aur 15 dono ke liye safe params resolution
  const resolvedParams = await Promise.resolve(params);
  const id = resolvedParams?.id;

  let product = null;

  try {
    // Database se specific product nikaalna by CUID ID
    product = await prisma.product.findUnique({
      where: { id: id },
    });
  } catch (error) {
    console.error("Database fetch error:", error);
  }

  // Agar product database me na mile
  if (!product) {
    return (
      <div className="min-h-screen bg-[#0B1120] text-gray-200 flex flex-col items-center justify-center p-4">
        <div className="bg-[#111827] border border-gray-800 p-8 rounded-2xl text-center max-w-md">
          <h2 className="text-xl font-bold text-white mb-2">Product Not Found</h2>
          <p className="text-gray-400 mb-6 text-sm">
            Ye mobile database me daryaft nahi ho saka ya delete ho chuka hai.
          </p>
          <Link
            href="/mobileshop"
            className="inline-block px-6 py-2.5 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-sm font-semibold transition-all shadow-lg shadow-purple-600/20"
          >
            ← Back to Mobile Shop
          </Link>
        </div>
      </div>
    );
  }

  // Clean plain object banana (taake dates ya decimal errors na dein)
  const plainProduct = {
    id: product.id,
    title: product.title || product.name || "Smart Phone",
    brand: product.brand || "TechMobile",
    price: Number(product.price) || 85000,
    image: product.image || (Array.isArray(product.images) ? product.images[0] : null) || "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500&q=75",
    images: Array.isArray(product.images) && product.images.length > 0 ? product.images : null,
    description: product.description || "Official brand warranty with high-performance specs.",
    stock: product.stock ?? 10,
  };

  return <ProductDetailClient product={plainProduct} />;
}