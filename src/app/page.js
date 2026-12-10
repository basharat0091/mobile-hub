import React from "react";
import { prisma } from "@/lib/prisma";
import HeroSection from "@/Components/Herosection";
import Brandcard from "@/Components/Brandcard";
import PopularPhones from "@/Components/PopularPhones";
import BrandMarquee from "@/Components/BrandMarquee";
import WhyChooseUs from "@/Components/WhyChooseUs";

export const dynamic = "force-dynamic";

// Smart Image Extractor: DB se image nikalta hai, na milne par brand ki real image deta hai
function getPhoneImage(product, firstVariant) {
  let img = null;

  // 1. Variant images array check
  if (Array.isArray(firstVariant?.images) && firstVariant.images.length > 0) {
    img = firstVariant.images[0];
  } else if (typeof firstVariant?.images === "string" && firstVariant.images.trim()) {
    try {
      const parsed = JSON.parse(firstVariant.images);
      if (Array.isArray(parsed) && parsed[0]) img = parsed[0];
      else img = firstVariant.images;
    } catch {
      img = firstVariant.images;
    }
  } else if (firstVariant?.image) {
    img = firstVariant.image;
  }

  // 2. Product images check
  if (!img) {
    if (Array.isArray(product?.images) && product.images.length > 0) {
      img = product.images[0];
    } else if (product?.image) {
      img = product.image;
    }
  }

  // 3. Agar DB mein valid image mil gayi
  if (img && typeof img === "string" && img.length > 3 && img !== "/") {
    return img.startsWith("http") || img.startsWith("/") ? img : `/${img}`;
  }

  // 4. Fallback Brand Wise (Public folder se jo images working hain)
  const brand = (product.brand || "").toLowerCase();
  const name = (product.name || "").toLowerCase();

  if (brand.includes("apple") || name.includes("iphone")) return "/iphone.png";
  if (brand.includes("xiaomi") || brand.includes("redmi") || name.includes("redmi")) return "/phone2.png";
  if (brand.includes("oneplus")) return "/phone.jpg";
  
  return "/phone.png"; // Default Samsung / Vivo / Oppo ke liye
}

export default async function Page() {
  const rawProducts = await prisma.product.findMany({
    include: {
      variants: true,
    },
    take: 12,
    orderBy: {
      createdAt: "desc",
    },
  });

  const popularPhones = rawProducts.map((product) => {
    const firstVariant = product.variants?.[0] || {};
    return {
      id: product.id,
      name: product.name,
      brand: product.brand || "Mobile",
      image: getPhoneImage(product, firstVariant),
      price: firstVariant.price || 0,
      ram: firstVariant.ram || "8GB",
      storage: firstVariant.storage || "256GB",
    };
  });

  return (
    <div>
      <HeroSection />
      <Brandcard />
      <PopularPhones phones={popularPhones} />
      <BrandMarquee />
      <WhyChooseUs />
    </div>
  );
}