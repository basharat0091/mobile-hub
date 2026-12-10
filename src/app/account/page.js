"use client";

import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { 
  Package, 
  Heart, 
  ShoppingCart, 
  MapPin, 
  CreditCard, 
  Bell, 
  Settings, 
  LogOut, 
  LayoutDashboard, 
  ExternalLink, 
  X, 
  CheckCircle2, 
  Truck, 
  Clock, 
  ChevronRight,
  ShieldCheck,
  Eye
} from "lucide-react";

export default function AccountPage() {
  const { data: session } = useSession();
  const [selectedOrder, setSelectedOrder] = useState(null);

  // Orders data with clear product images & details
  const orders = [
    {
      id: "TM-8921",
      date: "28 Nov 2026",
      product: "Samsung Galaxy S26 Ultra",
      specs: "12GB RAM • 512GB Storage • Titanium Black",
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400&q=80",
      status: "Delivered",
      statusColor: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
      price: "Rs. 349,999",
      quantity: 1,
      paymentMethod: "Cash on Delivery",
      shippingAddress: "House #12, Street 4, F-10/2, Islamabad",
      trackingNumber: "TCS-99281741",
      slug: "samsung-galaxy-s26-ultra"
    },
    {
      id: "TM-8922",
      date: "25 Nov 2026",
      product: "iPhone 17 Pro Max",
      specs: "16GB RAM • 256GB Storage • Natural Titanium",
      image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&q=80",
      status: "Shipped",
      statusColor: "text-blue-400 bg-blue-500/10 border-blue-500/20",
      price: "Rs. 429,999",
      quantity: 1,
      paymentMethod: "Credit Card (Ending in 4242)",
      shippingAddress: "House #12, Street 4, F-10/2, Islamabad",
      trackingNumber: "LEO-44102931",
      slug: "iphone-17-pro-max"
    },
    {
      id: "TM-8923",
      date: "20 Nov 2026",
      product: "Xiaomi 14 Ultra",
      specs: "16GB RAM • 512GB Storage • Ceramic White",
      image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&q=80",
      status: "Processing",
      statusColor: "text-amber-400 bg-amber-500/10 border-amber-500/20",
      price: "Rs. 219,999",
      quantity: 1,
      paymentMethod: "Cash on Delivery",
      shippingAddress: "House #12, Street 4, F-10/2, Islamabad",
      trackingNumber: "Pending Allocation",
      slug: "xiaomi-14-ultra"
    }
  ];

  const user = {
    name: session?.user?.name || "Basharat Naqvi",
    email: session?.user?.email || "basharat19@gmail.com",
    role: session?.user?.role || "CUSTOMER",
    phone: "+92 300 1234567",
    address: "Islamabad, Pakistan"
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-gray-200 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Top Welcome Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-gray-800 pb-5">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              My Account
            </h1>
            <p className="text-sm text-gray-400 mt-1">
              Welcome back, <span className="text-purple-400 font-semibold">{user.name}</span>!
            </p>
          </div>
          {user.role === "ADMIN" && (
            <Link
              href="/admin"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-sm font-medium rounded-xl hover:from-purple-500 hover:to-indigo-500 transition-all shadow-lg shadow-purple-600/20 border border-purple-400/30"
            >
              <ShieldCheck className="w-4 h-4" />
              Go to Admin Dashboard
            </Link>
          )}
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* User Profile Card */}
            <div className="bg-[#111827]/80 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-6 text-center relative overflow-hidden shadow-xl">
              <div className="absolute top-0 left-0 right-0 h-20 bg-gradient-to-b from-purple-600/20 to-transparent"></div>
              
              <div className="relative z-10">
                <div className="w-20 h-20 mx-auto rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-500 p-0.5 shadow-xl shadow-purple-600/20 mb-4">
                  <div className="w-full h-full bg-[#0B1120] rounded-2xl flex items-center justify-center">
                    <span className="text-2xl font-bold text-purple-400">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold text-white">{user.name}</h3>
                <p className="text-xs text-gray-400 mt-0.5 truncate">{user.email}</p>
                <div className="mt-3 inline-block px-3 py-1 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-full text-xs font-semibold uppercase tracking-wider">
                  {user.role}
                </div>
              </div>
            </div>

            {/* Sidebar Navigation */}
            <div className="bg-[#111827]/80 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-3 space-y-1 shadow-xl">
              <Link
                href="/account"
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl bg-purple-600/20 text-purple-300 border border-purple-500/30 transition-all"
              >
                <LayoutDashboard className="w-4 h-4 text-purple-400" />
                Dashboard
              </Link>
              <Link
                href="/orders"
                className="flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
              >
                <span className="flex items-center gap-3">
                  <Package className="w-4 h-4" />
                  My Orders
                </span>
                <ChevronRight className="w-4 h-4 opacity-50" />
              </Link>
              <Link
                href="/wishlist"
                className="flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
              >
                <span className="flex items-center gap-3">
                  <Heart className="w-4 h-4" />
                  Wishlist
                </span>
                <span className="text-xs px-2 py-0.5 bg-gray-800 text-gray-300 rounded-full">4</span>
              </Link>
              <Link
                href="/cart"
                className="flex items-center justify-between px-4 py-3 text-sm font-medium rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
              >
                <span className="flex items-center gap-3">
                  <ShoppingCart className="w-4 h-4" />
                  Cart
                </span>
                <span className="text-xs px-2 py-0.5 bg-purple-500/20 text-purple-400 rounded-full">1</span>
              </Link>
              <Link
                href="/account"
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
              >
                <MapPin className="w-4 h-4" />
                Addresses
              </Link>
              <Link
                href="/account"
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
              >
                <CreditCard className="w-4 h-4" />
                Payment Methods
              </Link>
              <Link
                href="/account"
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
              >
                <Bell className="w-4 h-4" />
                Notifications
              </Link>
              <Link
                href="/account"
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
              >
                <Settings className="w-4 h-4" />
                Settings
              </Link>

              <div className="pt-2 border-t border-gray-800/80">
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 transition-all"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>

          </div>

          {/* Right Main Content */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Stat Counters */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#111827]/80 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-5 shadow-xl flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase font-bold tracking-wider text-purple-400">Cart Items</p>
                  <p className="text-2xl font-bold text-white mt-1">1</p>
                  <p className="text-xs text-gray-400 mt-0.5">Rs. 58,000</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                  <ShoppingCart className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-[#111827]/80 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-5 shadow-xl flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase font-bold tracking-wider text-blue-400">Wishlist</p>
                  <p className="text-2xl font-bold text-white mt-1">4</p>
                  <p className="text-xs text-gray-400 mt-0.5">Saved for later</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                  <Heart className="w-6 h-6" />
                </div>
              </div>

              <div className="bg-[#111827]/80 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-5 shadow-xl flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase font-bold tracking-wider text-emerald-400">Total Orders</p>
                  <p className="text-2xl font-bold text-white mt-1">3</p>
                  <p className="text-xs text-gray-400 mt-0.5">All time purchases</p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Package className="w-6 h-6" />
                </div>
              </div>
            </div>

            {/* Recent Orders with Images & Interactive Modal */}
            <div className="bg-[#111827]/80 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-lg font-bold text-white">Recent Orders</h2>
                  <p className="text-xs text-gray-400 mt-0.5">Click any order to view picture and tracking details</p>
                </div>
                <Link
                  href="/orders"
                  className="text-xs font-semibold text-purple-400 hover:text-purple-300 hover:underline transition-all"
                >
                  View All Orders →
                </Link>
              </div>

              {/* Orders Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="border-b border-gray-800 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      <th className="pb-3 pl-2">Order ID</th>
                      <th className="pb-3">Product</th>
                      <th className="pb-3">Date</th>
                      <th className="pb-3">Status</th>
                      <th className="pb-3 text-right">Price</th>
                      <th className="pb-3 pr-2 text-center">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/60">
                    {orders.map((order) => (
                      <tr
                        key={order.id}
                        onClick={() => setSelectedOrder(order)}
                        className="group hover:bg-gray-800/40 cursor-pointer transition-colors"
                      >
                        <td className="py-4 pl-2 font-mono font-semibold text-purple-400 text-xs sm:text-sm">
                          #{order.id}
                        </td>

                        {/* Product with Clear Thumbnail Image */}
                        <td className="py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-xl bg-gray-900 border border-gray-700/60 p-1 flex items-center justify-center shrink-0 overflow-hidden group-hover:border-purple-500/50 transition-colors">
                              <Image
                                src={order.image}
                                alt={order.product}
                                width={48}
                                height={48}
                                className="object-cover w-full h-full rounded-lg"
                                unoptimized
                              />
                            </div>
                            <div>
                              <p className="font-semibold text-white group-hover:text-purple-300 transition-colors">
                                {order.product}
                              </p>
                              <p className="text-xs text-gray-400 mt-0.5 hidden sm:block">
                                {order.specs}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 text-xs text-gray-400 whitespace-nowrap">
                          {order.date}
                        </td>

                        <td className="py-4">
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${order.statusColor}`}
                          >
                            {order.status}
                          </span>
                        </td>

                        <td className="py-4 text-right font-bold text-white whitespace-nowrap">
                          {order.price}
                        </td>

                        <td className="py-4 pr-2 text-center">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedOrder(order);
                            }}
                            className="p-2 rounded-lg bg-gray-800 text-gray-300 hover:bg-purple-600 hover:text-white transition-all"
                            title="Open Order Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Account Details Box */}
            <div className="bg-[#111827]/80 backdrop-blur-xl border border-gray-800/80 rounded-2xl p-6 shadow-xl">
              <h2 className="text-lg font-bold text-white mb-4">Account Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 text-sm">
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Full Name</p>
                  <p className="font-medium text-white mt-1">{user.name}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Email Address</p>
                  <p className="font-medium text-white mt-1">{user.email}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Phone Number</p>
                  <p className="font-medium text-white mt-1">{user.phone}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Default Shipping Address</p>
                  <p className="font-medium text-white mt-1">{user.address}</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>

      {/* Interactive Order Detail Popup Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-[#111827] border border-gray-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl relative">
            
            {/* Modal Header */}
            <div className="flex items-center justify-between p-5 border-b border-gray-800 bg-[#161F33]">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-purple-400" />
                <h3 className="font-bold text-white text-base">Order Details #{selectedOrder.id}</h3>
              </div>
              <button
                onClick={() => setSelectedOrder(null)}
                className="p-1.5 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
              
              {/* Product Card with Big Picture */}
              <div className="flex items-start gap-4 p-4 rounded-xl bg-gray-900/80 border border-gray-800">
                <div className="w-20 h-20 rounded-xl bg-black border border-gray-700/60 p-1 shrink-0 overflow-hidden flex items-center justify-center">
                  <Image
                    src={selectedOrder.image}
                    alt={selectedOrder.product}
                    width={80}
                    height={80}
                    className="object-cover w-full h-full rounded-lg"
                    unoptimized
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="font-bold text-white text-base leading-snug">{selectedOrder.product}</h4>
                  <p className="text-xs text-gray-400 mt-1">{selectedOrder.specs}</p>
                  <div className="flex items-center justify-between mt-3">
                    <span className="text-sm font-bold text-purple-400">{selectedOrder.price}</span>
                    <span className="text-xs text-gray-400 font-medium">Qty: {selectedOrder.quantity}</span>
                  </div>
                </div>
              </div>

              {/* Status Timeline */}
              <div className="p-4 rounded-xl bg-gray-900/50 border border-gray-800">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-400 font-semibold uppercase tracking-wider">Current Status</span>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-semibold border ${selectedOrder.statusColor}`}>
                    {selectedOrder.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-300">
                  {selectedOrder.status === "Delivered" ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  ) : selectedOrder.status === "Shipped" ? (
                    <Truck className="w-4 h-4 text-blue-400 shrink-0" />
                  ) : (
                    <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                  )}
                  <span>Tracking Code: <strong className="font-mono text-white">{selectedOrder.trackingNumber}</strong></span>
                </div>
              </div>

              {/* Delivery & Payment Info */}
              <div className="space-y-3 text-xs text-gray-300">
                <div className="flex justify-between py-1 border-b border-gray-800/80">
                  <span className="text-gray-400">Order Date:</span>
                  <span className="font-medium text-white">{selectedOrder.date}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-gray-800/80">
                  <span className="text-gray-400">Payment Method:</span>
                  <span className="font-medium text-white">{selectedOrder.paymentMethod}</span>
                </div>
                <div className="py-1">
                  <span className="text-gray-400 block mb-1">Shipping Address:</span>
                  <span className="font-medium text-white leading-relaxed block bg-gray-900/60 p-2.5 rounded-lg border border-gray-800">
                    {selectedOrder.shippingAddress}
                  </span>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-800 bg-[#161F33] flex items-center justify-between gap-3">
              <Link
                href="/mobileshop"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors"
              >
                <span>Browse Store</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </Link>
              <button
                onClick={() => setSelectedOrder(null)}
                className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-semibold transition-all shadow-lg shadow-purple-600/20"
              >
                Close Details
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}