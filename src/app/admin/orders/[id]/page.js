import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { notFound } from "next/navigation";
import OrderStatusSelect from "./OrderStatusSelect";

export default async function AdminOrderDetailPage({ params }) {
  const resolvedParams = await params;
  const { id } = resolvedParams;

  // Schema ke mutabiq include orderItems -> variant -> product
  const order = await prisma.order.findUnique({
    where: { id },
    include: {
      orderItems: {
        include: {
          variant: {
            include: {
              product: true,
            },
          },
        },
      },
      user: true,
    },
  });

  if (!order) {
    notFound();
  }

  const getBadgeColor = (status) => {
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
      <div className="max-w-6xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
          <div>
            <Link
              href="/admin/orders"
              className="text-sm text-purple-400 hover:text-purple-300 transition inline-block"
            >
              &larr; Back to All Orders
            </Link>
            <h1 className="text-2xl md:text-3xl font-bold mt-2">Order Details</h1>
            <p className="text-slate-400 text-sm mt-1">
              Order ID: <span className="font-mono text-purple-400">{order.id}</span>
            </p>
          </div>

          {/* Status Dropdown */}
          <div className="bg-slate-900/60 p-3 rounded-xl border border-slate-800 flex items-center gap-4">
            <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${getBadgeColor(order.status)}`}>
              {order.status}
            </span>
            <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
          </div>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Left: Ordered Items */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
              <h2 className="text-lg font-semibold mb-4 text-purple-400">
                Ordered Products ({order.orderItems?.length || 0})
              </h2>

              <div className="divide-y divide-slate-800">
                {order.orderItems?.map((item) => {
                  const product = item.variant?.product;
                  const variant = item.variant;

                  return (
                    <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-4">
                        {product?.images?.[0] ? (
                          <img
                            src={product.images[0]}
                            alt={product.title}
                            className="w-16 h-16 object-cover rounded-lg border border-slate-700 bg-slate-800"
                          />
                        ) : (
                          <div className="w-16 h-16 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-xs text-slate-500">
                            No Image
                          </div>
                        )}

                        <div>
                          <h3 className="font-medium text-slate-200">
                            {product?.name || product?.title || "Mobile Product"}
                          </h3>
                          <div className="text-xs text-slate-400 flex flex-wrap gap-2 mt-1">
                            {variant?.color && (
                              <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                                Color: <span className="text-slate-200">{variant.color}</span>
                              </span>
                            )}
                            {variant?.storage && (
                              <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                                Storage: <span className="text-slate-200">{variant.storage}</span>
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        <p className="text-sm font-semibold text-slate-200">
                          Rs. {(item.price * item.quantity).toLocaleString()}
                        </p>
                        <p className="text-xs text-slate-400">
                          Rs. {item.price.toLocaleString()} x {item.quantity}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Total Calculation */}
              <div className="border-t border-slate-800 mt-6 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span>Rs. {order.totalAmount?.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Shipping</span>
                  <span className="text-emerald-400">Free</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Payment Method</span>
                  <span className="font-mono text-purple-400">{order.paymentMethod}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-slate-100 pt-2 border-t border-slate-800/60">
                  <span>Grand Total</span>
                  <span className="text-purple-400">
                    Rs. {order.totalAmount?.toLocaleString()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Customer Details */}
          <div className="space-y-6">
            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-semibold text-purple-400">Customer Details</h2>

              <div className="text-sm space-y-3 text-slate-300">
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">Name</p>
                  <p className="font-medium mt-0.5">{order.user?.name || "Guest / Customer"}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">Email</p>
                  <p className="font-medium mt-0.5">{order.user?.email || "N/A"}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">Phone</p>
                  <p className="font-medium mt-0.5">{order.phone || "N/A"}</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-semibold text-purple-400">Shipping Address</h2>

              <div className="text-sm space-y-3 text-slate-300">
                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">Address</p>
                  <p className="font-medium mt-0.5">{order.address || "No address provided"}</p>
                </div>

                <div>
                  <p className="text-xs text-slate-500 uppercase font-semibold">Placed On</p>
                  <p className="font-medium mt-0.5 text-slate-400">
                    {new Date(order.createdAt).toLocaleDateString("en-PK", {
                      day: "numeric",
                      month: "short",
                      year: "numeric",
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}