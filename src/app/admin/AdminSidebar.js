"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AdminSidebar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Dashboard", href: "/admin", icon: "📊" },
    { name: "Products", href: "/admin/products", icon: "📱" },
    { name: "Orders", href: "/admin/orders", icon: "📦" },
    { name: "Messages", href: "/admin/messages", icon: "💬" },
  ];

  function closeDrawer() {
    const drawer = document.getElementById("admin-drawer");
    if (drawer) drawer.checked = false;
  }

  return (
    <nav className="flex flex-col gap-2 flex-1">
      {navLinks.map((link) => {
        const isActive =
          pathname === link.href ||
          (link.href !== "/admin" &&
            pathname.startsWith(`${link.href}/`));

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={closeDrawer}
            className={`flex items-center gap-3 p-3 rounded-xl transition text-sm font-medium ${
              isActive
                ? "bg-purple-600 text-white shadow-lg shadow-purple-600/30"
                : "text-gray-300 hover:bg-purple-600/10 hover:text-purple-300"
            }`}
          >
            <span>{link.icon}</span>
            {link.name}
          </Link>
        );
      })}

      <Link
        href="/"
        onClick={closeDrawer}
        className="flex items-center gap-3 hover:bg-gray-800 p-3 rounded-xl transition text-sm text-gray-400 hover:text-white border-t border-gray-800 pt-4 mt-auto"
      >
        <span>⬅️</span> Back to Store
      </Link>
    </nav>
  );
}