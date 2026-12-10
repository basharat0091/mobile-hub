import { prisma } from "@/lib/prisma";
import Link from "next/link";

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: true },
  });

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-white">Orders</h1>
        <p className="mt-1 text-sm text-slate-400">
          Total orders: {orders.length}
        </p>
      </div>

      {orders.length === 0 ? (
        <p className="text-slate-400">Abhi koi order nahi hai.</p>
      ) : (
        <>
          {/* Mobile: order cards */}
          <div className="space-y-3 md:hidden">
            {orders.map((order) => (
              <div
                key={order.id}
                className="space-y-3 rounded-xl border border-slate-800 bg-slate-900 p-4"
              >
                <div>
                  <p className="text-xs text-slate-400">Order ID</p>
                  <p className="break-all font-mono text-sm text-white">
                    {order.id}
                  </p>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-400">Customer</span>
                  <span className="text-right text-slate-200">
                    {order.user?.name || "Guest / Customer"}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-400">Date</span>
                  <span className="text-slate-200">
                    {new Date(order.createdAt).toLocaleDateString("en-PK")}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-400">Status</span>
                  <span className="font-medium text-purple-400">
                    {order.status}
                  </span>
                </div>

                <div className="flex justify-between gap-4 text-sm">
                  <span className="text-slate-400">Total</span>
                  <span className="font-semibold text-white">
                    Rs. {Number(order.totalAmount).toLocaleString()}
                  </span>
                </div>

                <Link
                  href={`/admin/orders/${order.id}`}
                  className="block rounded-lg bg-purple-600 px-4 py-2.5 text-center text-sm font-medium text-white transition hover:bg-purple-500"
                >
                  View Details
                </Link>
              </div>
            ))}
          </div>

          {/* Desktop: orders table */}
          <div className="hidden overflow-x-auto rounded-xl border border-slate-800 md:block">
            <table className="w-full min-w-[650px] text-left text-sm">
              <thead className="bg-slate-900 text-slate-400">
                <tr>
                  <th className="p-4">Order ID</th>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Status</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Details</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-800">
                {orders.map((order) => (
                  <tr key={order.id} className="text-slate-200">
                    <td className="p-4 font-mono">
                      {order.id.slice(0, 8)}...
                    </td>
                    <td className="p-4">
                      {order.user?.name || "Guest / Customer"}
                    </td>
                    <td className="p-4">
                      {new Date(order.createdAt).toLocaleDateString("en-PK")}
                    </td>
                    <td className="p-4">{order.status}</td>
                    <td className="p-4">
                      Rs. {Number(order.totalAmount).toLocaleString()}
                    </td>
                    <td className="p-4">
                      <Link
                        href={`/admin/orders/${order.id}`}
                        className="text-purple-400 hover:text-purple-300"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}