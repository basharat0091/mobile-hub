import React from "react";
import { prisma } from "@/lib/prisma";
import HeroSection from "@/Components/Herosection";
import Brandcard from "@/Components/Brandcard";
import PopularPhones from "@/Components/PopularPhones";
import BrandMarquee from "@/Components/BrandMarquee";
import WhyChooseUs from "@/Components/WhyChooseUs";

export const dynamic = "force-dynamic";

function getPhoneImage(product, firstVariant) {
  let img = null;
  if (Array.isArray(firstVariant?.images) && firstVariant.images.length > 0) {
    img = firstVariant.images[0];
  } else if (firstVariant?.image) {
    img = firstVariant.image;
  } else if (product?.image) {
    img = product.image;
  }

  if (img && typeof img === "string" && img.length > 3 && img !== "/") {
    return img.startsWith("http") || img.startsWith("/") ? img : `/${img}`;
  }

  const brand = (product.brand || "").toLowerCase();
  const name = (product.name || "").toLowerCase();
  if (brand.includes("apple") || name.includes("iphone")) return "/iphone.png";
  if (brand.includes("xiaomi") || name.includes("redmi")) return "/phone2.png";
  if (brand.includes("oneplus")) return "/phone.jpg";
  return "/phone.png";
}

export default async function Page() {
  // Tamam database products fetch karein
  const rawProducts = await prisma.product.findMany({
    include: {
      variants: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  // Hero Section ke liye Flagship mobiles dhoondein
  const applePhone = rawProducts.find(
    (p) =>
      p.brand?.toLowerCase().includes("apple") ||
      p.name?.toLowerCase().includes("iphone")
  );
  const samsungPhone = rawProducts.find(
    (p) =>
      p.brand?.toLowerCase().includes("samsung") ||
      p.name?.toLowerCase().includes("galaxy")
  );
  const xiaomiPhone = rawProducts.find(
    (p) =>
      p.brand?.toLowerCase().includes("xiaomi") ||
      p.name?.toLowerCase().includes("redmi")
  );

  const heroPhones = [
    {
      id: applePhone ? applePhone.id : "apple",
      brand: "APPLE",
      name: applePhone ? applePhone.name : "iPhone 16 Pro",
      desc: "Titanium. So strong.\nSo light. So Pro.",
      price: applePhone?.variants?.[0]?.price
        ? `Rs. ${applePhone.variants[0].price.toLocaleString()}`
        : "Rs. 399,999",
      image: "/iphone.png",
      videoUrl: "https://www.youtube.com/embed/eDqfg_LexCQ?autoplay=1",
      detailsUrl: applePhone
        ? `/mobileshop/${applePhone.id}`
        : "/brands/apple",
    },
    {
      id: samsungPhone ? samsungPhone.id : "samsung",
      brand: "SAMSUNG",
      name: samsungPhone ? samsungPhone.name : "Galaxy S24 Ultra",
      desc: "Epic power with built-in S Pen and AI camera.",
      price: samsungPhone?.variants?.[0]?.price
        ? `Rs. ${samsungPhone.variants[0].price.toLocaleString()}`
        : "Rs. 349,999",
      image: "/phone.png",
      videoUrl: "https://www.youtube.com/embed/J7x0EW_58vA?autoplay=1",
      detailsUrl: samsungPhone
        ? `/mobileshop/${samsungPhone.id}`
        : "/brands/samsung",
    },
    {
      id: xiaomiPhone ? xiaomiPhone.id : "xiaomi",
      brand: "XIAOMI",
      name: xiaomiPhone ? xiaomiPhone.name : "Xiaomi 14 Ultra",
      desc: "Leica professional optics and extreme battery performance.",
      price: xiaomiPhone?.variants?.[0]?.price
        ? `Rs. ${xiaomiPhone.variants[0].price.toLocaleString()}`
        : "Rs. 259,999",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&auto=format&fit=crop&q=80",
      videoUrl: "https://www.youtube.com/embed/v9qC80x3Y84?autoplay=1",
      detailsUrl: xiaomiPhone
        ? `/mobileshop/${xiaomiPhone.id}`
        : "/brands/xiaomi",
    },
  ];

  // Popular phones slider ke liye
  const popularPhones = rawProducts.slice(0, 12).map((product) => {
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
      <HeroSection heroPhones={heroPhones} />
      <Brandcard />
      <PopularPhones phones={popularPhones} />
      <BrandMarquee />
      <WhyChooseUs />
    </div>
  );
}