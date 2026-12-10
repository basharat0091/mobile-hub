import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminDashboard() {
  // Database se data fetch kar rahe hain
  const totalProducts = await prisma.product.count();
  const totalOrders = await prisma.order.count();
  const totalUsers = await prisma.user.count({ where: { role: "USER" } });
  
  const recentOrders = await prisma.order.findMany({
    take: 5,
    orderBy: { createdAt: "desc" },
    include: { user: true },
  });

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-white">Store Overview</h1>
        <p className="text-gray-400 mt-1">Welcome back! Here is what is happening with your store today.</p>
      </div>

      {/* STATS CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-[#1F2937] to-[#111827] border border-gray-800 p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm font-medium">Total Orders</p>
              <h2 className="text-3xl font-bold text-white mt-2">{totalOrders}</h2>
            </div>
            <div className="p-3 bg-blue-500/10 rounded-xl">
              <span className="text-2xl">📦</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1F2937] to-[#111827] border border-gray-800 p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm font-medium">Total Products</p>
              <h2 className="text-3xl font-bold text-white mt-2">{totalProducts}</h2>
            </div>
            <div className="p-3 bg-purple-500/10 rounded-xl">
              <span className="text-2xl">📱</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-[#1F2937] to-[#111827] border border-gray-800 p-6 rounded-2xl shadow-lg">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-gray-400 text-sm font-medium">Total Customers</p>
              <h2 className="text-3xl font-bold text-white mt-2">{totalUsers}</h2>
            </div>
            <div className="p-3 bg-yellow-500/10 rounded-xl">
              <span className="text-2xl">👥</span>
            </div>
          </div>
        </div>
      </div>

      {/* RECENT ORDERS */}
      <div className="bg-[#111827] border border-gray-800 rounded-2xl overflow-hidden shadow-lg max-w-3xl">
        <div className="p-6 border-b border-gray-800 flex justify-between items-center">
          <h2 className="text-xl font-bold text-white">Recent Orders</h2>
          <Link href="/admin/orders" className="text-sm text-purple-400 hover:text-purple-300">View All</Link>
        </div>
        <div className="p-6">
          {recentOrders.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No orders yet.</p>
          ) : (
            <div className="space-y-4">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex justify-between items-center border-b border-gray-800/50 pb-4 last:border-0 last:pb-0">
                  <div>
                    <p className="text-white font-medium">{order.user?.name || "Guest User"}</p>
                    <p className="text-xs text-gray-500">Order ID: #{order.id.slice(-6).toUpperCase()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-purple-400 font-bold">PKR {order.totalAmount || 0}</p>
                    <span className="text-xs bg-yellow-500/10 text-yellow-500 px-2 py-1 rounded-full">{order.status || "Pending"}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}