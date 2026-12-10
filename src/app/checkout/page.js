"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const { cartItems, clearCart, isLoaded } = useCart();  // ✅ Sahi naam

  const [formData, setFormData] = useState({ fullName: "", phone: "", city: "", address: "" });
  const [loading, setLoading] = useState(false);

  // Auth redirect
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login?callbackUrl=/checkout");
    }
  }, [status, router]);

  const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

  // Loading / Auth check
  if (status === "loading" || !isLoaded || status === "unauthenticated") {
    return <div className="text-white p-10 text-center">Loading...</div>;
  }

  // Cart empty check (ab sahi kaam karega)
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#050811] text-white flex flex-col items-center justify-center p-10">
        <h1 className="text-2xl font-bold mb-4">Aapka cart khali hai!</h1>
        <p className="text-gray-400 mb-6">Pehle koi product cart mein add karo.</p>
        <button
          onClick={() => router.push("/mobileshop")}
          className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-bold transition"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone: formData.phone,
          address: `${formData.address}, ${formData.city}`,
          totalAmount,
          items: cartItems.map((item) => ({
            variantId: item.variantId,  // ✅ ab sirf asli variantId jayega
            quantity: item.quantity,
            price: item.price,
          })),
        }),
      });

      if (res.ok) {
        clearCart();
        alert("Order successfully place ho gaya!");
        router.push("/");
        router.refresh();
      } else {
        const errorData = await res.json();
        alert(errorData.error || "Order place karne mein masla hua.");
      }
    } catch (error) {
      alert("Network error!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050811] text-white py-12 px-4">
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-[#0A1120] p-6 rounded-2xl border border-gray-800">
          <h2 className="text-2xl font-bold mb-6 text-purple-400">Shipping Details</h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input type="text" placeholder="Full Name" required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500" />
            <input type="text" placeholder="Phone Number" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500" />
            <input type="text" placeholder="City" required value={formData.city} onChange={(e) => setFormData({ ...formData, city: e.target.value })} className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500" />
            <textarea placeholder="Complete Address" required rows="3" value={formData.address} onChange={(e) => setFormData({ ...formData, address: e.target.value })} className="w-full bg-[#111827] border border-gray-700 rounded-lg px-4 py-3 text-white outline-none focus:border-purple-500 resize-none"></textarea>

            <button type="submit" disabled={loading} className="w-full bg-purple-600 hover:bg-purple-700 py-3 rounded-lg font-bold transition disabled:opacity-50">
              {loading ? "Processing..." : `Place Order (PKR ${totalAmount.toLocaleString()})`}
            </button>
          </form>
        </div>

        <div className="bg-[#0A1120] p-6 rounded-2xl border border-gray-800 h-fit">
          <h2 className="text-2xl font-bold mb-6 text-purple-400">Order Summary</h2>
          <div className="space-y-4 mb-6">
            {cartItems.map((item, index) => (
              <div key={index} className="flex justify-between items-center border-b border-gray-800 pb-3">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-sm text-gray-400">
                    {item.selectedColor && `${item.selectedColor} • `}
                    {item.selectedStorage && `${item.selectedStorage} • `}
                    Qty: {item.quantity}
                  </p>
                </div>
                <p className="font-bold">PKR {(item.price * item.quantity).toLocaleString()}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-between text-xl font-bold border-t border-gray-700 pt-4">
            <span>Total:</span>
            <span className="text-purple-400">PKR {totalAmount.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}