import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function BrandVisuals() {
  const brands = [
    { name: "Samsung", image: "/samsung.jpg", tag: "Galaxy Series", href: "/mobileshop?brand=Samsung" },
    { name: "Apple", image: "/iphone13.jpg", tag: "iPhone Pro Max", href: "/mobileshop?brand=Apple" },
    { name: "Xiaomi", image: "/xiaomi.jpg", tag: "Ultra & Series", href: "/mobileshop?brand=Xiaomi" },
    { name: "Vivo", image: "/vivo.jpg", tag: "V Series Camera", href: "/mobileshop?brand=Vivo" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs uppercase font-extrabold tracking-widest text-purple-400">Featured Collections</p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-1">Official Brand Hubs</h2>
        </div>
        <Link href="/brands" className="text-xs font-bold text-purple-400 hover:text-purple-300">
          All Brands →
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {brands.map((b) => (
          <Link
            key={b.name}
            href={b.href}
            className="group relative h-64 rounded-2xl overflow-hidden border border-gray-800 bg-[#111827] flex flex-col justify-end p-5 transition-all duration-300 hover:border-purple-500/50 hover:shadow-xl hover:shadow-purple-500/10"
          >
            <Image
              src={b.image}
              alt={b.name}
              fill
              className="object-cover opacity-50 group-hover:scale-105 group-hover:opacity-70 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/60 to-transparent"></div>

            <div className="relative z-10 flex items-end justify-between">
              <div>
                <p className="text-xs text-purple-400 font-semibold">{b.tag}</p>
                <h3 className="text-lg font-bold text-white mt-0.5">{b.name}</h3>
              </div>
              <div className="w-8 h-8 rounded-full bg-purple-600/30 border border-purple-500/40 flex items-center justify-center text-purple-300 group-hover:bg-purple-600 group-hover:text-white transition-colors">
                <ArrowUpRight className="w-4 h-4" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}