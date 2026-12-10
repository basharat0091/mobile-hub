"use client";
import { useState } from 'react';
import Link from 'next/link';
import { signIn } from 'next-auth/react'; // NextAuth import kiya
import { useRouter } from 'next/navigation'; // Redirect ke liye

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    // Purane useAuth ki jagah NextAuth ka signIn use kar rahe hain
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    setLoading(false);

    if (res?.error) {
      setError("Invalid email or password!");
    } else {
      // Agar password sahi hai, toh Admin dashboard par bhej do
      router.push("/admin");
      router.refresh(); 
    }
  };

  return (
    <div className="min-h-screen bg-[#050811] flex items-center justify-center p-4">
      <div className="w-full max-w-md rounded-2xl border border-purple-500/20 bg-[#0A1120] p-8 shadow-[0_0_40px_rgba(168,85,247,0.1)]">
        <h1 className="text-3xl font-bold text-white mb-2">Welcome Back</h1>
        <p className="text-gray-400 mb-6 text-sm">Login to your TechMobile account.</p>
        
        {error && <p className="mb-4 rounded-lg bg-red-500/10 p-3 text-sm text-red-400">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            type="email" 
            placeholder="Email Address" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)} 
            required 
            className="w-full rounded-lg border border-gray-700 bg-[#111827] p-3 text-white outline-none focus:border-purple-500" 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password} 
            onChange={(e) => setPassword(e.target.value)} 
            required 
            className="w-full rounded-lg border border-gray-700 bg-[#111827] p-3 text-white outline-none focus:border-purple-500" 
          />
          
          <button 
            type="submit" 
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 py-3 font-bold text-white hover:opacity-90 transition disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>
        
        <p className="mt-6 text-center text-sm text-gray-400">
          Don't have an account? <Link href="/signup" className="text-purple-400 hover:underline">Sign up</Link>
        </p>
      </div>
    </div>
  );
}