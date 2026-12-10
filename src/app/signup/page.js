
"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/context/AuthContext";

export default function SignupPage() {
  const { signup } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password) {
      setError("Please fill all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    signup(name.trim(), email.trim(), password);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#050811] p-4">

      <div className="w-full max-w-md rounded-2xl border border-purple-500/20 bg-[#0A1120] p-8 shadow-[0_0_40px_rgba(168,85,247,0.1)]">

        <h1 className="mb-2 text-3xl font-bold text-white">
          Create Account
        </h1>

        <p className="mb-6 text-sm text-gray-400">
          Join TechMobile today.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-700 bg-[#111827] p-3 text-white outline-none transition focus:border-purple-500"
          />

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-lg border border-gray-700 bg-[#111827] p-3 text-white outline-none transition focus:border-purple-500"
          />

          <input
            type="password"
            placeholder="Password (Minimum 6 characters)"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
            className="w-full rounded-lg border border-gray-700 bg-[#111827] p-3 text-white outline-none transition focus:border-purple-500"
          />

          {error && (
            <p className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-gradient-to-r from-purple-600 to-blue-600 py-3 font-bold text-white transition hover:opacity-90"
          >
            Sign Up
          </button>

        </form>

        <p className="mt-6 text-center text-sm text-gray-400">
          Already have an account?{" "}
          <Link
            href="/login"
            className="text-purple-400 hover:underline"
          >
            Login here
          </Link>
        </p>

      </div>
    </div>
  );
}
