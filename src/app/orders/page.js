import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Package, Calendar, MapPin, Phone } from "lucide-react";
export const dynamic = "force-dynamic"
// Status Badges ki styling
const statusColors = {
  PENDING: "bg-amber-500/10 text-amber-400 border-amber-500/30",
  PROCESSING: "bg-blue-500/10 text-blue-400 border-blue-500/30",
  SHIPPED: "bg-purple-500/10 text-purple-400 border-purple-500/30",
  DELIVERED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
  CANCELLED: "bg-red-500/10 text-red-400 border-red-500/30",
};

export default async function MyOrdersPage() {
  const session = await auth();

  // Agar user logged in nahi hai, to login page par bhej do
  if (!session?.user) {
    redirect("/login?callbackUrl=/orders");
  }

  // Sirf logged in user ke orders fetch karein
  const orders = await prisma.order.findMany({
    where: {
      userId: session.user.id,
    },
    orderBy: {
      createdAt: "desc",
    },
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
    },
  });

  return (
    <div className="min-h-screen bg-[#0B0F19] text-gray-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Page Header */}
        <div className="mb-8 border-b border-gray-800 pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            <Package className="text-purple-500 h-8 w-8" />
            My Orders
          </h1>
          <p className="mt-2 text-sm text-gray-400">
            Aapke place kiye gaye tamam orders aur unka live delivery status yahan dekhein.
          </p>
        </div>

        {/* Agar koi order na ho (Empty State) */}
        {orders.length === 0 ? (
          <div className="bg-[#111827] rounded-2xl border border-gray-800 p-12 text-center">
            <Package className="mx-auto h-16 w-16 text-gray-600 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">Abhi koi order nahi hai</h3>
            <p className="text-gray-400 mb-6 max-w-sm mx-auto">
              Aapne abhi tak koi order place nahi kiya. Humari nayi phone collection explore karein!
            </p>
            <Link
              href="/mobileshop"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-medium transition duration-200"
            >
              Start Shopping
            </Link>
          </div>
        ) : (
          /* Orders List */
          <div className="space-y-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-[#111827] border border-gray-800/80 rounded-2xl overflow-hidden shadow-lg transition duration-200 hover:border-gray-700"
              >
                {/* Order Top Bar */}
                <div className="bg-[#0A111F] px-6 py-4 border-b border-gray-800 flex flex-wrap items-center justify-between gap-4 text-sm">
                  <div className="flex flex-wrap items-center gap-6 text-gray-300">
                    <div>
                      <span className="text-gray-500 block text-[10px] uppercase tracking-wider">Order Placed</span>
                      <span className="font-medium text-gray-200 flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5 text-purple-400" />
                        {new Date(order.createdAt).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>

                    <div>
                      <span className="text-gray-500 block text-[10px] uppercase tracking-wider">Total</span>
                      <span className="font-semibold text-purple-400">
                        Rs. {order.totalAmount.toLocaleString()}
                      </span>
                    </div>

                    <div>
                      <span className="text-gray-500 block text-[10px] uppercase tracking-wider">Order ID</span>
                      <span className="font-mono text-xs text-gray-300 bg-gray-900/60 px-2 py-0.5 rounded border border-gray-800">
                        #{order.id.slice(-8).toUpperCase()}
                      </span>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <span
                    className={`px-3 py-1 text-xs font-semibold rounded-full border ${
                      statusColors[order.status] || "bg-gray-800 text-gray-300 border-gray-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                {/* Items & Shipping Details */}
                <div className="p-6 divide-y divide-gray-800/60">
                  {/* Order Items */}
                  <div className="space-y-4 pb-6">
                    {order.orderItems.map((item) => {
                      const product = item.variant?.product;
                      const imageUrl = product?.images?.[0] || "/placeholder.png";

                      return (
                        <div key={item.id} className="flex items-center gap-4">
                          <div className="w-16 h-16 bg-[#0A111F] rounded-lg p-2 border border-gray-800 flex-shrink-0">
                            <img
                              src={imageUrl}
                              alt={product?.name || "Product"}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-white text-base">
                              {product?.name || "Deleted Product"}
                            </h4>
                            <div className="text-xs text-gray-400 mt-1 flex flex-wrap gap-2">
                              {item.variant?.color && <span>Color: {item.variant.color}</span>}
                              {item.variant?.ram && item.variant?.storage && (
                                <span>• {item.variant.ram}/{item.variant.storage}</span>
                              )}
                              <span>• Qty: {item.quantity}</span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-gray-200">
                              Rs. {(item.price * item.quantity).toLocaleString()}
                            </p>
                            <p className="text-xs text-gray-500">
                              (Rs. {item.price.toLocaleString()} each)
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Delivery Info */}
                  <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-gray-400">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-gray-300 font-medium block">Delivery Address:</span>
                        <span>{order.address}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 md:justify-end flex-wrap">
                      <Phone className="w-4 h-4 text-purple-400 shrink-0" />
                      <span>Contact: <strong className="text-gray-300">{order.phone}</strong></span>
                      <span className="text-gray-600">|</span>
                      <span>Payment: <strong className="text-gray-300">{order.paymentMethod}</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}