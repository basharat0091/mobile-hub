import { prisma } from "@/lib/prisma";
import MobileShopClient from "./MobileShopClient";

export default async function MobileShopPage() {
  // 1. Database se saare products aur unke variants fetch karein
  const products = await prisma.product.findMany({
    include: { variants: true },
    orderBy: { createdAt: 'desc' }
  });

  // 2. Data ko UI ke format mein theek karein
  const formattedProducts = products.map((p) => {
    const defaultVariant = p.variants[0] || {};
    const colors = [...new Set(p.variants.map(v => v.color).filter(c => c))];

    return {
      id: p.id,
      name: p.name,
      brand: p.brand,
      price: defaultVariant.price || 0,
      image: (p.images && p.images.length > 0) ? p.images[0] : "/placeholder.jpg",
      ram: defaultVariant.ram || "N/A",
      storage: defaultVariant.storage || "N/A",
      colors: colors,
      rating: 4.5, // Default rating
    };
  });

  // 3. Client component ko data pass karein
  return <MobileShopClient initialProducts={formattedProducts} />;
}