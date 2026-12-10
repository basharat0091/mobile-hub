import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";

export default async function AdminLayout({ children }) {
  // 1. Session check karo
  const session = await auth();

  // 2. Agar login nahi hai, toh login page pe bhej do
  if (!session?.user) {
    redirect("/login");
  }

  // 3. Agar login hai par ADMIN nahi hai, toh home page pe bhej do
  if (session.user.role !== "ADMIN") {
    redirect("/");
  }

  // 4. Agar Admin hai, toh Dashboard UI dikhao
  return (
    <div className="flex min-h-screen bg-[#0B1120] text-white">
      {/* Sidebar */}
      <aside className="w-64 bg-[#111827] border-r border-gray-800 p-6 flex flex-col">
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-purple-500">Admin Panel</h2>
          <p className="text-xs text-gray-400 mt-1">TechMobile Store</p>
        </div>

        <nav className="flex flex-col gap-2 flex-1">
          <Link
            href="/admin"
            className="flex items-center gap-3 hover:bg-purple-600/20 p-3 rounded-xl transition text-sm font-medium hover:text-purple-300"
          >
            <span>📊</span> Dashboard
          </Link>
          
          <Link
            href="/admin/products"
            className="flex items-center gap-3 hover:bg-purple-600/20 p-3 rounded-xl transition text-sm font-medium hover:text-purple-300"
          >
            <span>📱</span> Products
          </Link>

          <Link
            href="/admin/orders"
            className="flex items-center gap-3 hover:bg-purple-600/20 p-3 rounded-xl transition text-sm font-medium hover:text-purple-300"
          >
            <span>📦</span> Orders
          </Link>

          {/* New Messages Option */}
          <Link
            href="/admin/messages"
            className="flex items-center gap-3 hover:bg-purple-600/20 p-3 rounded-xl transition text-sm font-medium hover:text-purple-300"
          >
            <span>💬</span> Messages
          </Link>

          <Link
            href="/"
            className="flex items-center gap-3 hover:bg-gray-800 p-3 rounded-xl transition text-sm text-gray-400 hover:text-white mt-auto border-t border-gray-800 pt-4"
          >
            <span>⬅️</span> Back to Store
          </Link>
        </nav>

        {/* Logout Button */}
        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <button
            type="submit"
            className="w-full bg-red-600/90 hover:bg-red-600 text-white font-medium p-3 rounded-xl mt-4 transition cursor-pointer text-sm shadow-lg shadow-red-600/20"
          >
            🚪 Logout
          </button>
        </form>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-8 sm:p-10 overflow-y-auto max-h-screen">
        {children}
      </main>
    </div>
  );
}