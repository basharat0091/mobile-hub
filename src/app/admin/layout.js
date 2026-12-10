import { auth, signOut } from "@/auth";
import { redirect } from "next/navigation";
import AdminSidebar from "./AdminSidebar";

export default async function AdminLayout({ children }) {
  const session = await auth();

  if (!session?.user) redirect("/login");
  if (session.user.role !== "ADMIN") redirect("/");

  return (
    <div className="min-h-screen bg-[#0B1120] text-white flex flex-col md:flex-row">
      <input
        type="checkbox"
        id="admin-drawer"
        className="peer hidden"
      />

      {/* Mobile top bar */}
      <div className="md:hidden flex items-center justify-between bg-[#111827] border-b border-gray-800 px-4 py-3 sticky top-0 z-30 peer-checked:hidden">
        <div>
          <h2 className="text-lg font-bold text-purple-500">
            Admin Panel
          </h2>
          <p className="text-[10px] text-gray-400">
            TechMobile Store
          </p>
        </div>

        <label
          htmlFor="admin-drawer"
          className="p-2 rounded-lg bg-gray-800 text-gray-200 hover:text-white cursor-pointer active:scale-95 transition"
          aria-label="Open menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
        </label>
      </div>

      {/* Mobile backdrop */}
      <label
        htmlFor="admin-drawer"
        className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 hidden peer-checked:block md:hidden cursor-pointer"
        aria-label="Close menu"
      />

      {/* Sidebar */}
      <aside className="fixed md:sticky top-0 left-0 z-50 w-64 h-screen bg-[#111827] border-r border-gray-800 p-6 flex flex-col transition-transform duration-300 ease-in-out -translate-x-full peer-checked:translate-x-0 md:translate-x-0 shrink-0">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-purple-500">
              Admin Panel
            </h2>
            <p className="text-xs text-gray-400 mt-1">
              TechMobile Store
            </p>
          </div>

          <label
            htmlFor="admin-drawer"
            className="md:hidden text-gray-400 hover:text-white cursor-pointer text-xl p-2 font-bold bg-slate-800 rounded-lg"
            aria-label="Close menu"
          >
            ✕
          </label>
        </div>

        <AdminSidebar />

        <form
          action={async () => {
            "use server";
            await signOut({ redirectTo: "/login" });
          }}
        >
          <button
            type="submit"
            className="w-full bg-red-600/90 hover:bg-red-600 text-white font-medium p-3 rounded-xl mt-4 transition cursor-pointer text-sm shadow-lg shadow-red-600/20 flex items-center justify-center gap-2"
          >
            <span>🚪</span> Logout
          </button>
        </form>
      </aside>

      {/* Main content */}
      <main className="flex-1 w-full min-w-0 min-h-screen p-3 sm:p-6 md:p-8 overflow-y-auto">
        <div className="space-y-8 animate-in fade-in duration-500">
          {children}
        </div>
      </main>
    </div>
  );
}