"use client";
import { usePathname } from "next/navigation";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();
  
  // Check karo ke user Admin panel mein hai ya nahi
  const isAdminRoute = pathname.startsWith("/admin");

  // Agar Admin panel mein hai, toh sirf page dikhao (Navbar/Footer mat dikhao)
  if (isAdminRoute) {
    return <>{children}</>;
  }

  // Normal website ke liye Navbar aur Footer ke sath dikhao
  return (
    <>
      <Navbar />
      {children}
      <Footer />
    </>
  );
}