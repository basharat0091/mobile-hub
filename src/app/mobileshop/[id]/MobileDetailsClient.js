"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import {
  Star,
  Heart,
  ShoppingCart,
  RefreshCcw,
  CheckCircle2,
  Camera,
  Globe,
  MessageCircle,
  Play,
  Zap,
  X,
  Plus,
  Minus,
  ChevronRight,
} from "lucide-react";

const flyToTarget = (e, imageSrc, targetId) => {
  const target = document.getElementById(targetId);
  if (!target) return;

  const img = document.createElement("img");
  img.src = imageSrc;
  img.style.position = "fixed";
  img.style.zIndex = "9999";
  img.style.width = "60px";
  img.style.height = "60px";
  img.style.objectFit = "contain";
  img.style.borderRadius = "12px";
  img.style.top = `${e.clientY - 30}px`;
  img.style.left = `${e.clientX - 30}px`;
  img.style.transition = "all 0.8s cubic-bezier(0.2, 0.8, 0.2, 1)";
  img.style.pointerEvents = "none";
  document.body.appendChild(img);

  const targetRect = target.getBoundingClientRect();

  requestAnimationFrame(() => {
    img.style.top = `${targetRect.top + 10}px`;
    img.style.left = `${targetRect.left + 10}px`;
    img.style.width = "15px";
    img.style.height = "15px";
    img.style.opacity = "0.2";
  });

  setTimeout(() => {
    if (document.body.contains(img)) document.body.removeChild(img);
    target.style.transform = "scale(1.3)";
    setTimeout(() => (target.style.transform = "scale(1)"), 200);
  }, 800);
};

export default function MobileDetailsClient({ phone, allPhones = [] }) {
      const router = useRouter();
  const [selectedColor, setSelectedColor] = useState(phone?.colors?.[0] || "");
  const [selectedStorage, setSelectedStorage] = useState(phone?.storage || "128GB");
  const [activeTab, setActiveTab] = useState("Specifications");
  const [activeImage, setActiveImage] = useState(phone?.image || "");
  const [specsOpen, setSpecsOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [comparePhoneId, setComparePhoneId] = useState("");
  const [activeSpec, setActiveSpec] = useState("Performance");
  const [quantity, setQuantity] = useState(1);

  // ⭐ Cart & Wishlist Hooks
  const { addToCart, cartItems } = useCart();
  const { addToWishlist, wishlistItems } = useWishlist();

  const isInCart = cartItems?.some((item) => item.id === phone?.id);
  const isInWishlist = wishlistItems?.some((item) => item.id === phone?.id);

  // Compare mobile ab allPhones (database se aane wale saare mobiles) se find hoga
  const comparePhone = allPhones.find(
    (item) => String(item.id) === comparePhoneId
  );

  if (!phone) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#050811] text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Mobile Not Found</h1>
          <Link
            href="/mobileshop"
            className="mt-5 inline-block rounded-xl bg-purple-600 px-6 py-3"
          >
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const colors = phone.colors || [];

  const colorMap = {
    Black: "#171717",
    Blue: "#2563EB",
    Green: "#16A34A",
    Silver: "#94A3B8",
    Purple: "#9333EA",
    Gold: "#D6AD60",
    Pink: "#EC4899",
    Brown: "#92400E",
    Orange: "#F97316",
    White: "#F8FAFC",
    Gray: "#6B7280",
    Grey: "#6B7280",
  };

  const getColorImage = (color) => {
    return phone.colorImages?.[color] || phone.image;
  };

  const galleryImages =
    phone.images?.length > 0 ? phone.images : Array(4).fill(phone.image);

  const storageOptions = [
    ...new Set([phone.storage, "256GB", "512GB"].filter(Boolean)),
  ];

  const features = phone.features || [
    phone.chipset || "High Performance Processor",
    phone.mainCamera || "Advanced Camera",
    phone.screenSize || "Premium Display",
    phone.battery || "Long Lasting Battery",
  ];

  const specificationSections = [
     {
    title: "Performance",
    items: [
      ["Brand", phone.brand],
      ["Model", phone.name],
      ["Processor", phone.processor || "Not Specified"],
      ["CPU / GPU", phone.processor || "Not Specified"], // Humne alag CPU field nahi banayi, isliye processor hi dikhayenge
      ["RAM", phone.ram || "Not Specified"],
      ["Storage", selectedStorage],
      ["Operating System", phone.os || "Not Specified"],
    ],
  },
  {
    title: "Display",
    items: [
      ["Screen Size", phone.display || "Not Specified"],
      ["Display Type", phone.display || "Not Specified"],
      ["Resolution", phone.display || "Not Specified"],
      ["Refresh Rate", phone.display || "Not Specified"],
    ],
  },
  {
    title: "Camera",
    items: [
      ["Main Camera", phone.mainCamera || "Not Specified"],
      ["Front Camera", phone.frontCamera || "Not Specified"], // Yahan frontCamera kiya hai
      ["Video", phone.video || "HD Video Recording"],
    ],
  },
  {
    title: "Battery",
    items: [
      ["Battery", phone.battery || "Not Specified"],
      ["Charging", phone.charging || "Fast Charging"],
    ],
  },
  {
    title: "Build & Connectivity",
    items: [
      ["Weight", phone.weight || "Not Specified"],
      ["Water Resistance", phone.ipRating || "Not specified"],
      ["SIM", phone.os === "iOS" ? "Nano-SIM / eSIM" : "Dual SIM"],
      ["Colours", colors.join(", ")],
    ],
  },
];

  const handleColorChange = (color) => {
    setSelectedColor(color);
    const newImage = getColorImage(color);
    setActiveImage(newImage);
  };

      const handleAddToCart = (e) => {
    // 1. Animation chalao
    flyToTarget(e, phone.image, "cart-icon");

    // 2. Cart mein add karo
   addToCart({
  ...phone,
  selectedColor,
  selectedStorage,
  quantity: quantity || 1,
  variantId: phone.variants?.[0]?.id,  // 👈 Ye line ZAROORI hai
});
  };

  const handleBuyNow = (e) => {
    // 1. Animation chalao
    flyToTarget(e, phone.image, "cart-icon");

    // 2. Cart mein add karo
    addToCart({
      ...phone,
      selectedColor,
      selectedStorage,
      quantity,
      variantId: phone.variants?.[0]?.id || phone.variantId
    });
    
    // 3. Checkout page pe bhejne se pehle 1 second ka time do 
    // taake cart update ho jaye aur empty ka error na aaye
    setTimeout(() => {
      router.push("/checkout"); 
    }, 1000); 
  };

  const handleWishlist = (e) => {
    // Wishlist ke liye animation
    flyToTarget(e, phone.image, "wishlist-icon");
    addToWishlist(phone);
  };

  const scrollToSpec = (sectionTitle) => {
    setActiveSpec(sectionTitle);
    const panel = document.getElementById("mobile-spec-panel");
    const section = document.getElementById(`spec-${sectionTitle}`);

    if (!panel || !section) return;

    const top =
      section.getBoundingClientRect().top -
      panel.getBoundingClientRect().top +
      panel.scrollTop -
      75;

    panel.scrollTo({
      top,
      behavior: "smooth",
    });
  };

  const handleSpecScroll = (event) => {
    const panel = event.currentTarget;
    const sections = specificationSections.map((section) => ({
      title: section.title,
      element: document.getElementById(`spec-${section.title}`),
    }));

    const current = sections
      .filter(
        (item) =>
          item.element &&
          item.element.getBoundingClientRect().top <
            panel.getBoundingClientRect().top + 125
      )
      .pop();

    if (current) {
      setActiveSpec(current.title);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050811] pb-28 text-white sm:pb-8">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-[-200px] top-[300px] h-[400px] w-[400px] rounded-full bg-blue-600/10 blur-[150px]" />
      <div className="pointer-events-none absolute right-[-200px] top-[500px] h-[400px] w-[400px] rounded-full bg-purple-600/10 blur-[150px]" />

      {/* Breadcrumb */}
      <div className="relative mx-auto max-w-[1200px] px-4 pt-5 text-[10px] text-gray-400 sm:px-8 sm:pt-7 sm:text-xs">
        <Link href="/" className="transition hover:text-purple-400">Home</Link>
        <span className="mx-2">›</span>
        <Link href="/mobileshop" className="transition hover:text-purple-400">Mobiles</Link>
        <span className="mx-2">›</span>
        <span className="text-white">{phone.name}</span>
      </div>

      {/* Main Product Section */}
      <section className="relative mx-auto mt-5 grid max-w-[1200px] grid-cols-1 gap-5 px-4 sm:mt-7 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:gap-7 sm:px-8 lg:gap-10">
        {/* Product Gallery */}
        <div className="flex min-w-0 flex-col-reverse gap-3 sm:flex-row sm:gap-5">
          {/* Thumbnails */}
          <div className="flex w-full shrink-0 flex-row justify-center gap-2 overflow-x-auto sm:w-[85px] sm:flex-col sm:justify-start sm:gap-3">
            {galleryImages.map((image, index) => (
              <button
                key={index}
                onClick={() => setActiveImage(image)}
                className={`group relative flex h-[66px] w-[58px] shrink-0 items-center justify-center overflow-hidden rounded-lg border bg-[#0A1120] p-1 transition duration-300 sm:h-[100px] sm:w-full ${
                  activeImage === image
                    ? "border-purple-500 shadow-[0_0_15px_rgba(139,92,246,0.45)]"
                    : "border-blue-900/60 hover:border-purple-500/60"
                }`}
              >
                <img
                  src={image}
                  alt={`${phone.name} view ${index + 1}`}
                  className="h-full w-full object-contain transition duration-300 group-hover:scale-110"
                />
              </button>
            ))}
          </div>

          {/* Main Image */}
          <div className="group relative flex min-h-[280px] min-w-0 w-full flex-1 items-center justify-center overflow-hidden rounded-xl border border-blue-900/60 bg-gradient-to-b from-[#0D1932] via-[#080F20] to-[#050811] p-4 shadow-[0_0_25px_rgba(37,99,235,0.08)] sm:min-h-[420px] sm:p-5 lg:min-h-[490px]">
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/20 blur-[70px] sm:h-48 sm:w-48 sm:blur-[90px]" />
            <img
              src={activeImage || phone.image}
              alt={phone.name}
              className="relative z-10 max-h-[250px] w-full object-contain transition duration-500 group-hover:scale-105 sm:max-h-[390px] lg:max-h-[460px]"
            />
            <div className="pointer-events-none absolute bottom-0 right-0 h-32 w-32 rounded-full bg-purple-600/10 blur-[70px]" />
          </div>
        </div>

        {/* Product Information */}
        <div className="flex min-w-0 flex-col justify-center py-1">
          <p className="text-[10px] font-semibold uppercase tracking-wider text-purple-400 sm:text-xs sm:tracking-[3px]">
            {phone.brand} Official Store
          </p>
          <h1 className="mt-2 break-words text-xl font-bold sm:text-3xl">
            {phone.name}
          </h1>

          {/* Rating */}
          <div className="mt-2 flex flex-wrap items-center gap-1 text-[10px] sm:mt-3 sm:gap-2 sm:text-xs">
            <div className="flex text-yellow-400">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={12}
                  fill={
                    star <= Math.round(phone.rating || 0)
                      ? "currentColor"
                      : "none"
                  }
                />
              ))}
            </div>
            <span className="text-gray-300">
              {phone.rating || "New"}{" "}
              {phone.rating ? "(Customer Reviews)" : ""}
            </span>
          </div>

          {/* Price */}
          <div className="mt-3 flex flex-wrap items-center gap-2 sm:mt-5 sm:gap-4">
            <p className="text-2xl font-bold sm:text-3xl">
              Rs. {phone.price.toLocaleString("en-PK")}
            </p>
            {phone.originalPrice && (
              <>
                <span className="text-[9px] text-gray-500 line-through sm:text-sm">
                  Rs. {phone.originalPrice.toLocaleString("en-PK")}
                </span>
                <span className="rounded-full border border-green-500/40 bg-green-500/10 px-2 py-1 text-[8px] font-bold text-green-400 sm:text-[10px]">
                  SALE
                </span>
              </>
            )}
          </div>

          {/* Color Selection - Image Cards */}
          <div className="mt-5 sm:mt-7">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-xs font-semibold text-gray-300">Colour</h3>
              <span className="text-[10px] text-gray-400">{selectedColor}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:gap-3">
              {colors.map((color, index) => {
                const colorImage = getColorImage(color);
                return (
                  <button
                    key={color}
                    onClick={() => handleColorChange(color)}
                    className={`relative flex min-w-0 flex-col items-center justify-center overflow-hidden rounded-xl border p-2 transition duration-300 sm:w-[100px] ${
                      selectedColor === color
                        ? "border-purple-500 bg-purple-500/10 shadow-[0_0_15px_rgba(168,85,247,0.25)]"
                        : "border-blue-900/60 bg-[#0A1120] hover:border-purple-500/60"
                    }`}
                  >
                    <div className="flex h-[75px] w-full items-center justify-center rounded-lg bg-gradient-to-b from-[#152039] to-[#080D18] sm:h-[90px]">
                      <img
                        src={colorImage}
                        alt={`${phone.name} ${color}`}
                        className="h-full w-full object-contain p-1"
                        style={{
                          filter: phone.colorImages?.[color]
                            ? "none"
                            : `drop-shadow(0 0 5px ${colorMap[color] || "#64748B"}55)`,
                        }}
                      />
                    </div>
                    <span className="mt-2 text-[10px] font-medium text-gray-300">
                      {color}
                    </span>
                    {selectedColor === color && (
                      <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-purple-500 text-white">
                        <CheckCircle2 size={11} />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Storage Selection */}
          <div className="mt-5 sm:mt-7">
            <h3 className="mb-3 text-xs font-semibold text-gray-300">Storage:</h3>
            <div className="flex flex-wrap gap-2 sm:gap-3">
              {storageOptions.map((storage) => (
                <button
                  key={storage}
                  onClick={() => setSelectedStorage(storage)}
                  className={`rounded-lg border px-3 py-2 text-[10px] font-semibold transition duration-300 sm:rounded-xl sm:px-4 sm:py-2 sm:text-xs ${
                    selectedStorage === storage
                      ? "border-purple-500 bg-purple-500/10 text-white shadow-[0_0_12px_rgba(168,85,247,0.3)]"
                      : "border-blue-900/70 bg-[#0A1120] text-gray-400 hover:border-purple-500 hover:text-white"
                  }`}
                >
                  {storage}
                </button>
              ))}
            </div>
          </div>

          {/* Stock */}
          <div className="mt-4 flex items-center gap-2 text-xs font-semibold text-green-400 sm:mt-7 sm:text-sm">
            <span className="h-2 w-2 rounded-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.7)]" />
            In Stock
          </div>

          {/* Mobile Specification and Compare */}
          <div className="mt-5 grid grid-cols-2 gap-2 sm:hidden">
            <button
              onClick={() => setSpecsOpen(true)}
              className="flex items-center justify-center gap-2 rounded-xl border border-purple-500/50 bg-[#0A1120] py-3 text-xs font-semibold text-purple-300"
            >
              <CheckCircle2 size={15} /> Specifications
            </button>
            <button
              onClick={() => setCompareOpen(true)}
              className="flex items-center justify-center gap-2 rounded-xl border border-blue-900/70 bg-[#0A1120] py-3 text-xs font-semibold text-gray-200"
            >
              <RefreshCcw size={15} /> Compare
            </button>
          </div>

          {/* Mobile Wishlist */}
          <button
            onClick={handleWishlist}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl border border-blue-900/50 bg-[#0A1120] py-3 text-xs font-semibold text-gray-300 sm:hidden"
          >
            <Heart size={15} /> Add to Wishlist
          </button>
        </div>
      </section>

<section className="relative mx-auto mt-5 hidden max-w-[1200px] grid-cols-2 gap-2 px-4 sm:mt-8 sm:grid">
  <button
    onClick={(e) => handleAddToCart(e)}
    className="group flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-purple-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-500/30 transition hover:from-purple-500 hover:to-purple-400 active:scale-[0.98]"
  >
    Add to Cart
  </button>

  <button
    onClick={(e) => handleBuyNow(e)}
    className="group flex items-center justify-center gap-2 rounded-xl border border-purple-500/40 bg-[#111827] px-6 py-3 text-sm font-semibold text-purple-300 transition hover:bg-purple-500/10 active:scale-[0.98]"
  >
    Buy Now
  </button>
</section>
      {/* Desktop Product Tabs */}
      <section className="relative mx-auto mt-7 hidden max-w-[1200px] px-4 sm:mt-8 sm:block sm:px-8">
        <div className="flex gap-6 overflow-x-auto border-b border-blue-900/50 sm:gap-8">
          {["Specifications", "Reviews", "FAQs"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`relative whitespace-nowrap pb-3 text-sm font-semibold transition ${
                activeTab === tab ? "text-purple-400" : "text-gray-400 hover:text-white"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 h-[3px] w-full rounded-full bg-gradient-to-r from-purple-500 to-blue-500 shadow-[0_0_10px_rgba(168,85,247,0.6)]" />
              )}
            </button>
          ))}
        </div>

        {/* Desktop Specifications */}
        {activeTab === "Specifications" && (
          <div className="mt-4 space-y-5">
            <div className="relative overflow-hidden rounded-2xl border border-blue-900/60 bg-gradient-to-br from-[#0A1221] to-[#060B15] p-7 shadow-[0_0_25px_rgba(37,99,235,0.08)]">
              <div className="pointer-events-none absolute right-0 top-0 h-40 w-40 rounded-full bg-blue-600/10 blur-[80px]" />
              <h2 className="relative text-lg font-bold">Key Features</h2>
              <div className="relative mt-5 grid grid-cols-2 gap-4">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 text-sm text-gray-300">
                    <CheckCircle2 size={16} className="shrink-0 text-green-400" />
                    {feature}
                  </div>
                ))}
              </div>
            </div>

            {specificationSections.map((section) => (
              <div key={section.title} className="overflow-hidden rounded-xl border border-blue-900/50 bg-[#080F1D]">
                <h3 className="border-b border-blue-900/40 bg-[#0D1729] px-5 py-4 text-sm font-bold text-purple-400">
                  {section.title}
                </h3>
                <div className="divide-y divide-white/5 px-5">
                  {section.items.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-2 gap-3 py-3">
                      <span className="text-xs text-gray-500">{label}</span>
                      <span className="text-xs font-medium text-gray-200">{value || "Not specified"}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Desktop Reviews */}
        {activeTab === "Reviews" && (
          <div className="mt-5 rounded-2xl border border-blue-900/60 bg-[#080F1D] p-6">
            <h2 className="text-lg font-bold">Customer Reviews</h2>
            <div className="mt-5 flex items-center gap-3">
              <Star size={24} fill="currentColor" className="text-yellow-400" />
              <span className="text-xl font-bold">{phone.rating || "N/A"}</span>
              <span className="text-xs text-gray-400">Product Rating</span>
            </div>
            <p className="mt-4 text-xs leading-6 text-gray-400">
              Customer reviews will be displayed here when available.
            </p>
          </div>
        )}

        {/* Desktop FAQs */}
        {activeTab === "FAQs" && (
          <div className="mt-5 rounded-2xl border border-blue-900/60 bg-[#080F1D] p-6">
            <h2 className="text-lg font-bold">Frequently Asked Questions</h2>
            <div className="mt-5 space-y-5 text-xs">
              <div>
                <h3 className="font-semibold text-purple-400">Is this mobile original?</h3>
                <p className="mt-2 text-gray-400">Product authenticity and warranty information can be confirmed with the seller.</p>
              </div>
              <div>
                <h3 className="font-semibold text-purple-400">What is the available storage?</h3>
                <p className="mt-2 text-gray-400">Available storage options are shown in the product section above.</p>
              </div>
              <div>
                <h3 className="font-semibold text-purple-400">Can I order online?</h3>
                <p className="mt-2 text-gray-400">Use the Add to Cart or Buy Now button to continue.</p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Mobile Specifications Bottom Sheet */}
      {specsOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 sm:hidden"
          onClick={() => setSpecsOpen(false)}
        >
          <div
            className="relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-3xl border-t border-purple-500/60 bg-[#080F1D] shadow-[0_-8px_40px_rgba(91,33,182,0.25)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="shrink-0 px-4 pt-3">
              <div className="mx-auto mb-3 h-1 w-10 rounded-full bg-gray-600" />
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-[10px] uppercase tracking-[2px] text-purple-400">TechMobile</p>
                  <h2 className="mt-1 text-lg font-bold">Specifications</h2>
                </div>
                <button onClick={() => setSpecsOpen(false)} className="rounded-full border border-white/15 p-2 text-gray-300">
                  <X size={17} />
                </button>
              </div>
            </div>

            <div className="sticky top-0 z-20 shrink-0 border-y border-white/10 bg-[#080F1D]">
              <div className="flex gap-5 overflow-x-auto px-4 scrollbar-hide">
                {specificationSections.map((section) => (
                  <button
                    key={section.title}
                    onClick={() => scrollToSpec(section.title)}
                    className={`relative shrink-0 whitespace-nowrap py-3 text-[10px] font-semibold transition ${
                      activeSpec === section.title ? "text-purple-400" : "text-gray-500"
                    }`}
                  >
                    {section.title === "Performance" ? "Key Feature" : section.title}
                    {activeSpec === section.title && (
                      <span className="absolute bottom-0 left-0 h-[2px] w-full rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div
              id="mobile-spec-panel"
              onScroll={handleSpecScroll}
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 pb-8"
            >
              <div id="spec-Performance" className="scroll-mt-20 border-b border-white/10 py-4">
                <h3 className="mb-3 text-xs font-bold text-purple-300">Key Feature</h3>
                <div className="space-y-3">
                  {features.map((feature, index) => (
                    <div key={index} className="flex items-center gap-2 text-[11px] text-gray-300">
                      <CheckCircle2 size={14} className="shrink-0 text-green-400" />
                      {feature}
                    </div>
                  ))}
                </div>
                <div className="mt-5 space-y-0">
                  {specificationSections[0].items.map(([label, value]) => (
                    <div key={label} className="grid grid-cols-[0.9fr_1.1fr] gap-3 border-t border-white/5 py-3 text-[10px]">
                      <span className="text-gray-500">{label}</span>
                      <span className="break-words text-gray-200">{value || "Not specified"}</span>
                    </div>
                  ))}
                </div>
              </div>

              {specificationSections.slice(1).map((section) => (
                <div key={section.title} id={`spec-${section.title}`} className="scroll-mt-20 border-b border-white/10 py-4">
                  <h3 className="mb-3 text-xs font-bold text-purple-300">{section.title}</h3>
                  <div>
                    {section.items.map(([label, value]) => (
                      <div key={label} className="grid grid-cols-[0.9fr_1.1fr] gap-3 border-t border-white/5 py-3 text-[10px]">
                        <span className="text-gray-500">{label}</span>
                        <span className="break-words text-gray-200">{value || "Not specified"}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Compare Window */}
      {compareOpen && (
        <div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-black/75 p-0 sm:items-center sm:p-5"
          onClick={() => setCompareOpen(false)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-[650px] overflow-y-auto rounded-t-3xl border-t border-purple-500/60 bg-[#080F1D] p-4 shadow-[0_-8px_40px_rgba(91,33,182,0.25)] sm:rounded-2xl sm:border sm:border-purple-500/40"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-gray-600 sm:hidden" />
            <div className="mb-5 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[2px] text-purple-400">TechMobile</p>
                <h2 className="mt-1 text-lg font-bold">Compare Mobiles</h2>
              </div>
              <button onClick={() => setCompareOpen(false)} className="rounded-full border border-white/15 p-2 text-gray-300">
                <X size={17} />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-purple-500/50 bg-[#0D1729] p-3 text-center">
                <img src={phone.image} alt={phone.name} className="mx-auto h-28 w-full object-contain" />
                <p className="mt-2 min-h-8 text-xs font-bold">{phone.name}</p>
                <p className="mt-1 text-xs font-bold text-purple-300">Rs. {phone.price.toLocaleString("en-PK")}</p>
                <p className="mt-1 text-[10px] text-gray-500">Current Mobile</p>
              </div>

              <div className="rounded-xl border border-blue-900/70 bg-[#0D1729] p-3 text-center">
                {comparePhone ? (
                  <>
                    <img src={comparePhone.image} alt={comparePhone.name} className="mx-auto h-28 w-full object-contain" />
                    <p className="mt-2 min-h-8 text-xs font-bold">{comparePhone.name}</p>
                    <p className="mt-1 text-xs font-bold text-purple-300">Rs. {comparePhone.price.toLocaleString("en-PK")}</p>
                  </>
                ) : (
                  <div className="flex h-28 items-center justify-center text-3xl text-purple-400">+</div>
                )}
                
                <select
                  value={comparePhoneId}
                  onChange={(event) => setComparePhoneId(event.target.value)}
                  className="mt-2 w-full rounded-lg border border-blue-900 bg-[#050B16] px-2 py-2 text-[10px] text-white outline-none"
                >
                  <option value="">Choose Mobile</option>
                  {allPhones
                    .filter((item) => String(item.id) !== String(phone.id))
                    .map((item) => (
                      <option key={item.id} value={String(item.id)}>
                        {item.name}
                      </option>
                    ))}
                </select>
              </div>
            </div>

            {comparePhone ? (
              <div className="mt-5 overflow-hidden rounded-xl border border-blue-900/50">
                <h3 className="bg-[#101C30] px-3 py-3 text-xs font-bold text-purple-300">Specification Comparison</h3>
                {[
                  ["Brand", phone.brand, comparePhone.brand],
                  ["Price", `Rs. ${phone.price.toLocaleString("en-PK")}`, `Rs. ${comparePhone.price.toLocaleString("en-PK")}`],
                  ["Processor", phone.chipset, comparePhone.chipset],
                  ["RAM", phone.ram, comparePhone.ram],
                  ["Storage", phone.storage, comparePhone.storage],
                  ["Display", phone.screenSize, comparePhone.screenSize],
                  ["Main Camera", phone.mainCamera, comparePhone.mainCamera],
                  ["Battery", phone.battery, comparePhone.battery],
                  ["Operating System", phone.os, comparePhone.os],
                  ["Rating", phone.rating, comparePhone.rating],
                ].map(([label, first, second]) => (
                  <div key={label} className="grid grid-cols-[0.7fr_1fr_1fr] gap-2 border-t border-white/5 px-3 py-3 text-[10px]">
                    <span className="text-gray-500">{label}</span>
                    <span className="break-words text-gray-200">{first || "Not specified"}</span>
                    <span className="break-words text-purple-200">{second || "Not specified"}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-5 rounded-xl bg-[#0D1729] p-4 text-center text-xs text-gray-400">
                Select another mobile to compare its specifications with {phone.name}.
              </p>
            )}
          </div>
        </div>
      )}

      {/* Mobile Fixed Purchase Bar */}
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-blue-900/70 bg-[#050811]/95 px-3 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xl sm:hidden">
        <div className="mx-auto grid max-w-[600px] grid-cols-2 gap-2">
          <button
            onClick={handleAddToCart}
            className={`flex items-center justify-center gap-2 rounded-xl py-3.5 text-xs font-bold text-white transition ${
              isInCart
                ? "bg-green-600"
                : "bg-gradient-to-r from-purple-600 to-violet-600 shadow-[0_0_20px_rgba(124,58,237,0.35)]"
            }`}
          >
            <ShoppingCart size={16} />
            {isInCart ? "✓ Added" : "Add to Cart"}
          </button>

         <button
  onClick={(e) => handleBuyNow(e)}
  className="flex items-center justify-center gap-2 rounded-xl border border-blue-500/60 bg-[#080c1a] px-6 py-3 text-sm font-semibold text-blue-300 transition hover:bg-blue-500/10 active:scale-[0.98]"
>
  <Zap size={16} /> Buy Now
</button>
        </div>
      </div>

      {/* Neon Background Line */}
      <div className="pointer-events-none relative mt-12 h-12 overflow-hidden">
        <div className="absolute -bottom-16 left-[-5%] h-32 w-[110%] rounded-[50%] border-t border-blue-500/60 shadow-[0_-5px_20px_rgba(37,99,235,0.35)]" />
      </div>

      {/* Footer */}
      <footer className="relative mx-auto mt-4 max-w-[1200px] px-4 pb-4 sm:px-8">
        <div className="rounded-xl border border-blue-900/60 bg-[#060B15] p-4 shadow-[0_0_20px_rgba(37,99,235,0.08)] sm:rounded-2xl sm:p-5">
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-4 sm:gap-6">
            {/* Logo */}
            <div className="col-span-2 sm:col-span-1">
              <Link href="/mobileshop" className="text-base font-bold sm:text-lg">
                <span className="text-purple-500">▯</span>
                Tech<span className="text-purple-500">Mobile</span>
              </Link>
              <p className="mt-2 text-[9px] text-gray-400 sm:text-[10px]">
                Smart Choice. Better Life.
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="mb-3 text-[10px] font-bold sm:text-xs">Quick Links</h3>
              <div className="flex flex-col gap-2 text-[9px] text-gray-400 sm:text-[10px]">
                <Link href="/" className="hover:text-purple-400">Home</Link>
                <Link href="/mobileshop" className="hover:text-purple-400">Mobiles</Link>
                <Link href="/brands" className="hover:text-purple-400">Brands</Link>
                <Link href="/about" className="hover:text-purple-400">About</Link>
              </div>
            </div>

            {/* Support */}
            <div>
              <h3 className="mb-3 text-[10px] font-bold sm:text-xs">Support</h3>
              <div className="flex flex-col gap-2 text-[9px] text-gray-400 sm:text-[10px]">
                <Link href="/contact" className="hover:text-purple-400">Help</Link>
                <Link href="/contact" className="hover:text-purple-400">Returns</Link>
                <Link href="/contact" className="hover:text-purple-400">Contact</Link>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="mb-3 text-[10px] font-bold sm:text-xs">Follow Us</h3>
              <div className="flex items-center gap-3 text-gray-400">
                <Globe size={14} />
                <Play size={14} />
                <Camera size={14} />
                <MessageCircle size={14} />
              </div>
            </div>
          </div>

          <div className="mt-5 border-t border-blue-900/40 pt-4 text-center text-[9px] text-gray-500">
            © 2026 TechMobile. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  );
}