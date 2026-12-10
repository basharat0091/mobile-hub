import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AuthProvider } from '@/context/AuthContext';
import { CartProvider } from '@/context/CartContext';
import { WishlistProvider } from "@/context/WishlistContext";
import Providers from "./providers";
import LayoutWrapper from "@/Components/LayoutWrapper"; // Naya Wrapper import kiya

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "TechMobile - Mobile Store",
  description: "Vivo inspired e-commerce mobile shop",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="bg-[#050811] text-white min-h-screen flex flex-col">
        <Providers>  
          <AuthProvider>
            <CartProvider>
              <WishlistProvider>
                
                {/* Yahan Navbar/Footer ki jagah LayoutWrapper laga diya */}
                <LayoutWrapper>
                  {children}
                </LayoutWrapper>
                
              </WishlistProvider>
            </CartProvider>
          </AuthProvider>
        </Providers> 
      </body>
    </html>
  );
}