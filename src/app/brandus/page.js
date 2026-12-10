import Link from 'next/link';

export default function BrandsPage() {
  const brands = [
    { id: 1, name: 'Apple', phones: 24, country: 'USA', color: 'from-gray-700 to-gray-900', icon: '🍎' },
    { id: 2, name: 'Samsung', phones: 62, country: 'South Korea', color: 'from-blue-600 to-blue-900', icon: '🌌' },
    { id: 3, name: 'Xiaomi', phones: 45, country: 'China', color: 'from-orange-500 to-orange-700', icon: '🟠' },
    { id: 4, name: 'OnePlus', phones: 18, country: 'China', color: 'from-red-500 to-red-700', icon: '🔴' },
    { id: 5, name: 'Oppo', phones: 38, country: 'China', color: 'from-green-500 to-green-700', icon: '🟢' },
    { id: 6, name: 'Vivo', phones: 35, country: 'China', color: 'from-blue-400 to-blue-600', icon: '🔵' },
    { id: 7, name: 'Realme', phones: 29, country: 'China', color: 'from-yellow-400 to-yellow-600', icon: '🟡' },
    { id: 8, name: 'Google', phones: 12, country: 'USA', color: 'from-blue-500 to-red-500', icon: '🔍' },
    { id: 9, name: 'Huawei', phones: 22, country: 'China', color: 'from-red-600 to-red-800', icon: '🌸' },
    { id: 10, name: 'Nothing', phones: 6, country: 'UK', color: 'from-gray-400 to-gray-600', icon: '⭕' },
    { id: 11, name: 'Motorola', phones: 31, country: 'USA', color: 'from-blue-700 to-blue-900', icon: 'Ⓜ️' },
    { id: 12, name: 'Infinix', phones: 27, country: 'China', color: 'from-purple-500 to-purple-700', icon: '♾️' },
  ];

  const countries = ['All', 'China', 'USA', 'South Korea', 'UK'];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white">
      
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-6 pt-6">
        <nav className="text-sm text-gray-400">
          <Link href="/" className="hover:text-purple-400 transition">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-purple-400">Brands</span>
        </nav>
      </div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-12 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Explore <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500">Top Brands</span>
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto">
          Discover smartphones from the world's leading manufacturers. Compare, choose, and find your perfect device.
        </p>
      </div>

      {/* Search & Filter Bar */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="bg-[#111827] border border-gray-800 rounded-2xl p-4 flex flex-col md:flex-row gap-4 items-center">
          
          {/* Search */}
          <div className="relative flex-1 w-full">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500">🔍</span>
            <input
              type="text"
              placeholder="Search brand..."
              className="w-full bg-[#0B0F19] border border-gray-700 rounded-xl py-3 pl-11 pr-4 text-white placeholder-gray-500 focus:outline-none focus:border-purple-500 transition"
            />
          </div>

          {/* Country Filter */}
          <div className="flex gap-2 flex-wrap">
            {countries.map((country) => (
              <button
                key={country}
                className="px-4 py-2 rounded-xl border border-gray-700 text-sm text-gray-300 hover:bg-purple-600 hover:border-purple-600 hover:text-white transition"
              >
                {country}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Popular Brands Highlight */}
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-2xl font-bold mb-6">🔥 Popular Brands</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {brands.slice(0, 4).map((brand) => (
            <Link key={brand.id} href={`/brands/${brand.name.toLowerCase()}`}>
              <div className="bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/30 rounded-2xl p-6 text-center hover:scale-105 transition-transform cursor-pointer">
                <div className="text-4xl mb-2">{brand.icon}</div>
                <h3 className="font-bold text-lg">{brand.name}</h3>
                <p className="text-sm text-purple-300">{brand.phones} Phones</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* All Brands Grid */}
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold mb-6">All Brands</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          
          {brands.map((brand) => (
            <Link key={brand.id} href={`/brands/${brand.name.toLowerCase()}`}>
              <div className="group bg-[#111827] border border-gray-800 rounded-2xl p-6 hover:border-purple-500/50 transition-all duration-300 hover:shadow-[0_0_25px_rgba(168,85,247,0.2)] flex flex-col items-center text-center">
                
                {/* Brand Logo Circle */}
                <div className={`w-20 h-20 bg-gradient-to-br ${brand.color} rounded-full flex items-center justify-center text-4xl mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                  {brand.icon}
                </div>

                {/* Brand Info */}
                <h3 className="text-xl font-bold text-white mb-1">{brand.name}</h3>
                <p className="text-xs text-gray-500 mb-2">{brand.country}</p>
                <p className="text-sm text-purple-400 font-medium mb-5">{brand.phones} Phones Available</p>

                {/* View Button */}
                <button className="w-full py-2.5 rounded-xl border border-gray-700 text-gray-300 text-sm font-medium hover:bg-purple-600 hover:text-white hover:border-purple-600 transition-all duration-300 flex items-center justify-center gap-2">
                  View Phones 
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </Link>
          ))}

        </div>
      </div>

    </div>
  );
}