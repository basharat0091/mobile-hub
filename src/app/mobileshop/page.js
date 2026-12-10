import { prisma } from "@/lib/prisma";
import MobileShopClient from "./MobileShopClient";

// Vercel build ko crash hone se bachane ke liye (Live runtime fetch)
export const dynamic = "force-dynamic";

export default async function MobileShopPage({ searchParams }) {
  // Next.js 14/15 safe searchParams resolution
  const resolvedParams = await Promise.resolve(searchParams);

  let products = [];

  try {
    // Database se products nikaalna
    products = await prisma.product.findMany({
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.error("Database fetch error on /mobileshop:", error);
    products = []; // Agar DB busy ho to empty array dega, build crash nahi hogi
  }

  // Clean plain objects banana
  const plainProducts = products.map((item) => ({
    id: item.id,
    title: item.title || item.name || "Smart Phone",
    brand: item.brand || "TechMobile",
    price: Number(item.price) || 0,
    image: item.image || (Array.isArray(item.images) ? item.images[0] : null) || "/a55.jpg",
    category: item.category || "All",
    stock: item.stock ?? 10,
  }));

  return <MobileShopClient initialProducts={plainProducts} searchParams={resolvedParams} />;
}