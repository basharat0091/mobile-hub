// app/cart/page.jsx
"use client";
import { useCart } from '@/context/CartContext';
import Link from 'next/link';

export default function CartPage() {
  const { cartItems, removeFromCart, updateQuantity, totalAmount } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-[#0B0F19] text-white flex flex-col items-center justify-center p-4">
        <h1 className="text-3xl font-bold mb-4">Aap ka Cart khaali hai!</h1>
        <p className="text-gray-400 mb-6">Kuch zabardast mobiles add karein.</p>
        <Link href="/mobileshop" className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-full transition">
          Explore Mobiles
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B0F19] text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
        
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items List */}
          <div className="flex-1 space-y-4">
            {cartItems.map((item) => (
              <div key={item.id} className="flex items-center bg-[#111827] p-4 rounded-xl border border-gray-800">
                {/* Product Image (Placeholder) */}
                <div className="w-20 h-20 bg-gray-800 rounded-lg flex items-center justify-center mr-4">
                  <span className="text-2xl">📱</span>
                </div>
                
                {/* Product Details */}
                <div className="flex-1">
                  <h3 className="font-semibold text-lg">{item.name}</h3>
                  <p className="text-gray-400 text-sm">Rs. {item.price.toLocaleString()}</p>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 mx-4">
                  <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center"
                  >-</button>
                  <span className="font-bold w-6 text-center">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-8 h-8 rounded-full bg-gray-700 hover:bg-gray-600 flex items-center justify-center"
                  >+</button>
                </div>

                {/* Remove Button */}
                <button 
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-500 hover:text-red-400 ml-4"
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="w-full lg:w-80 bg-[#111827] p-6 rounded-xl border border-gray-800 h-fit">
            <h2 className="text-xl font-bold mb-4">Order Summary</h2>
            <div className="flex justify-between mb-2 text-gray-400">
              <span>Subtotal</span>
              <span>Rs. {totalAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mb-4 text-gray-400">
              <span>Shipping</span>
              <span>Rs. 0</span>
            </div>
            <div className="border-t border-gray-700 my-4"></div>
            <div className="flex justify-between mb-6 text-xl font-bold">
              <span>Total</span>
              <span className="text-purple-400">Rs. {totalAmount.toLocaleString()}</span>
            </div>
            <Link 
  href="/checkout"
  className="block text-center w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 rounded-lg transition"
>
  Proceed to Checkout
</Link>
          </div>
        </div>
      </div>
    </div>
  );
}