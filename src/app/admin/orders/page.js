import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminOrdersPage() {
  // Saare orders database se fetch karein (latest order pehle)
  const orders = await prisma.order.findMany({
    orderBy: {
      createdAt: "desc",
    },
    include: {
      orderItems: true,
      user: true,
    },
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "DELIVERED":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "SHIPPED":
        return "bg-purple-500/10 text-purple-400 border-purple-500/20";
      case "PROCESSING":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "CANCELLED":
        return "bg-rose-500/10 text-rose-400 border-rose-500/20";
      default:
        return "bg-yellow-500/10 text-yellow-400 border-yellow-500/20";
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1120] text-slate-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto space-y-6">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Orders Management</h1>
          <p className="text-slate-400 text-sm mt-1">
            Total Orders: <span className="text-purple-400 font-semibold">{orders.length}</span>
          </p>
        </div>

        {/* Orders Table */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-slate-300">
              <thead className="bg-slate-800/60 text-slate-400 text-xs uppercase font-semibold border-b border-slate-800">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Method</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Date</th>
                  <th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan="8" className="p-6 text-center text-slate-500">
                      Abhi tak koi order nahi aaya.
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="hover:bg-slate-800/30 transition">
                      <td className="p-4 font-mono text-xs text-purple-400">
                        {order.id.slice(0, 10)}...
                      </td>
                      <td className="p-4">
                        <div className="font-medium text-slate-200">
                          {order.user?.name || "Customer"}
                        </div>
                        <div className="text-xs text-slate-500">{order.phone || "No phone"}</div>
                      </td>
                      <td className="p-4">{order.orderItems?.length || 0} items</td>
                      <td className="p-4 font-semibold text-slate-200">
                        Rs. {order.totalAmount?.toLocaleString()}
                      </td>
                      <td className="p-4 text-xs font-mono text-slate-400">
                        {order.paymentMethod}
                      </td>
                      <td className="p-4">
                        <span
                          className={`px-2.5 py-1 text-xs rounded-full border font-medium ${getStatusBadge(
                            order.status
                          )}`}
                        >
                          {order.status}
                        </span>
                      </td>
                      <td className="p-4 text-xs text-slate-400">
                        {new Date(order.createdAt).toLocaleDateString("en-PK", {
                          day: "numeric",
                          month: "short",
                        })}
                      </td>
                      <td className="p-4 text-right">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="px-3 py-1.5 bg-purple-600/20 text-purple-400 hover:bg-purple-600 hover:text-white rounded-lg text-xs font-semibold transition border border-purple-500/30 inline-block"
                        >
                          View Details &rarr;
                        </Link>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}