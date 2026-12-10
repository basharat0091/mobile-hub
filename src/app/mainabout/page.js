import {
  Target,
  Eye,
  ShieldCheck,
  Truck,
  Headphones,
  CreditCard,
  ArrowRight,
  CheckCircle2,
  Smartphone,
  Zap,
  Award,
  Heart,
  Star,
  Globe,
} from "lucide-react";
import Link from "next/link";

const features = [
  {
    icon: ShieldCheck,
    title: "100% Genuine Products",
    description: "Shop authentic smartphones from trusted brands.",
    color: "text-emerald-400",
    bg: "bg-emerald-400/10",
  },
  {
    icon: Truck,
    title: "Fast Delivery",
    description: "Get your favorite smartphone delivered safely.",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    icon: Headphones,
    title: "24/7 Customer Support",
    description: "We are always here to help you.",
    color: "text-purple-400",
    bg: "bg-purple-400/10",
  },
  {
    icon: CreditCard,
    title: "Secure Payments",
    description: "Enjoy safe and reliable payment options.",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
];

const values = [
  {
    icon: Heart,
    title: "Customer First",
    description:
      "Our customers always come first. We focus on providing the best shopping experience.",
    color: "text-purple-400",
    bg: "bg-purple-500/10",
  },
  {
    icon: Star,
    title: "Quality Products",
    description:
      "We believe in quality, reliability and genuine smartphones.",
    color: "text-blue-400",
    bg: "bg-blue-500/10",
  },
  {
    icon: Globe,
    title: "Innovation",
    description:
      "We bring the latest mobile technology closer to everyone.",
    color: "text-cyan-400",
    bg: "bg-cyan-500/10",
  },
];

export default function About() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050811] text-white">
      {/* HERO SECTION */}
      <section className="relative mx-auto grid max-w-[1200px] items-center gap-8 px-6 py-16 md:grid-cols-2 lg:min-h-[540px]">
        <div className="absolute left-10 top-20 h-72 w-72 rounded-full bg-purple-600/15 blur-[120px]" />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-xs font-semibold text-purple-300">
            <Zap size={14} />
            ABOUT TECHMOBILE
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Technology
            <br />
            That Moves
            <span className="block bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 bg-clip-text text-transparent">
              You Forward.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-sm leading-7 text-gray-400 sm:text-base">
            TechMobile is more than just a mobile store. We bring you the latest
            smartphones, premium quality and a seamless shopping experience.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/mobileshop"
              className="group flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-7 py-3.5 text-sm font-semibold shadow-lg shadow-purple-600/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-blue-500/30"
            >
              Explore Our Collection
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <Link
              href="/contact"
              className="rounded-full border border-white/15 bg-white/5 px-7 py-3.5 text-sm font-semibold transition-all duration-300 hover:border-purple-400 hover:bg-purple-500/10"
            >
              Contact Us
            </Link>
          </div>
        </div>

        <div className="group relative z-10 mx-auto w-full max-w-lg">
          <div className="absolute inset-10 rounded-full bg-blue-600/20 blur-[100px]" />
          <img
            src="/pic1.jpg"
            alt="Premium smartphones"
            className="relative w-full rounded-2xl object-contain drop-shadow-[0_20px_50px_rgba(75,65,255,0.35)] transition-transform duration-700 group-hover:scale-105"
          />
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <span className="text-xs font-bold uppercase tracking-[3px] text-blue-400">
            WHO WE ARE
          </span>

          <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
            More Than Just
            <span className="block bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              A Mobile Store.
            </span>
          </h2>

          <p className="mt-6 text-sm leading-8 text-gray-400">
            We are passionate about technology and committed to providing the best
            devices with unmatched service and support.
          </p>

          <p className="mt-4 text-sm leading-8 text-gray-400">
            From premium flagship smartphones to everyday devices, we help you
            discover the perfect phone for your lifestyle.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-5">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400">
                <Smartphone size={23} />
              </div>
              <span className="text-sm font-medium text-gray-300">
                Latest Devices
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                <Award size={23} />
              </div>
              <span className="text-sm font-medium text-gray-300">
                Trusted Brands
              </span>
            </div>
          </div>
        </div>

        <div className="group relative">
          <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-purple-600/30 to-blue-500/30 opacity-40 blur-xl transition duration-500 group-hover:opacity-100" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0B1220]">
            <img
              src="/pic5.jpg"
              alt="TechMobile smartphone collection"
              className="h-[300px] w-full object-cover transition duration-700 group-hover:scale-105 sm:h-[380px]"
            />
          </div>
        </div>
      </section>

      {/* MISSION AND VISION */}
      <section className="relative overflow-hidden border-y border-white/5 bg-[#080D1A] py-20">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-purple-600/10 blur-[120px]" />
        <div className="absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative mx-auto max-w-[1200px] px-6">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-purple-400">
              OUR PURPOSE
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              What Drives
              <span className="text-purple-400"> Us Forward.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="group rounded-2xl border border-white/10 bg-[#0D1728] p-8 transition duration-300 hover:-translate-y-2 hover:border-purple-500/50">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400 transition duration-300 group-hover:scale-110">
                <Target size={28} />
              </div>
              <h3 className="mb-4 text-xl font-bold">Our Mission</h3>
              <p className="text-sm leading-8 text-gray-400">
                Our mission is to make the latest technology accessible to
                everyone through quality smartphones, genuine products and
                excellent customer service.
              </p>
            </div>

            <div className="group rounded-2xl border border-white/10 bg-[#0D1728] p-8 transition duration-300 hover:-translate-y-2 hover:border-blue-500/50">
              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400 transition duration-300 group-hover:scale-110">
                <Eye size={28} />
              </div>
              <h3 className="mb-4 text-xl font-bold">Our Vision</h3>
              <p className="text-sm leading-8 text-gray-400">
                Our vision is to become a trusted destination for mobile
                technology where every customer enjoys innovation, reliability
                and value.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="mx-auto max-w-[1200px] px-6 py-20">
        <div className="mb-12 text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-blue-400">
            WHY CHOOSE US
          </span>
          <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
            Better Phones.
            <span className="text-purple-400"> Better Life.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-400">
            We make smartphone shopping simple, secure and enjoyable with
            services you can trust.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group rounded-2xl border border-white/10 bg-[#0B1220] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/40 hover:bg-[#101A2D]"
              >
                <div
                  className={`mb-6 flex h-12 w-12 items-center justify-center rounded-xl ${feature.bg} ${feature.color} transition duration-300 group-hover:scale-110`}
                >
                  <Icon size={25} />
                </div>
                <h3 className="mb-3 text-base font-bold">{feature.title}</h3>
                <p className="text-xs leading-7 text-gray-400">
                  {feature.description}
                </p>
                <div className="mt-5 flex items-center gap-2 text-xs font-medium text-purple-400">
                  <CheckCircle2 size={15} />
                  TechMobile Promise
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* OUR VALUES */}
      <section className="border-y border-white/5 bg-[#080D1A] py-20">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-12 text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-purple-400">
              WHAT WE BELIEVE
            </span>
            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Our Core
              <span className="text-purple-400"> Values.</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-white/10 bg-[#0D1728] p-7 text-center transition-all duration-300 hover:-translate-y-2 hover:border-purple-500/40"
                >
                  <div
                    className={`mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${item.bg} ${item.color} transition duration-300 group-hover:rotate-6 group-hover:scale-110`}
                  >
                    <Icon size={27} />
                  </div>
                  <h3 className="mb-3 text-lg font-bold">{item.title}</h3>
                  <p className="text-sm leading-7 text-gray-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="px-6 py-20">
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-8 overflow-hidden rounded-3xl border border-purple-500/20 bg-gradient-to-r from-[#17102E] via-[#111D3C] to-[#09243A] p-8 sm:p-12 md:grid-cols-2">
          <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-purple-500/20 blur-[100px]" />

          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-[3px] text-blue-400">
              FIND YOUR NEXT SMARTPHONE
            </span>

            <h2 className="mt-5 text-3xl font-bold leading-tight sm:text-4xl">
              Ready to Discover
              <span className="block text-purple-400">Your Next Phone?</span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-gray-300">
              Explore the latest smartphones, discover your favorite brands and
              find the perfect device for your lifestyle.
            </p>

            <Link
              href="/mobileshop"
              className="group mt-7 inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-purple-600 to-blue-500 px-7 py-3.5 text-sm font-bold shadow-lg shadow-purple-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-blue-500/30"
            >
              Explore Now
              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-sm">
            <img
              src="/pic6.jpg"
              alt="Premium smartphone"
              className="w-full rounded-2xl object-contain drop-shadow-[0_20px_40px_rgba(90,70,255,0.35)] transition duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>
    </main>
  );
}