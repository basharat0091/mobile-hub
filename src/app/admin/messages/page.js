import React from "react";
import { prisma } from "@/lib/prisma";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="min-h-screen bg-[#0B1120] text-white p-6 sm:p-10">
      <div className="max-w-6xl mx-auto">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 border-b border-gray-800 pb-6">
          <div>
            <h1 className="text-3xl font-bold">
              Customer <span className="text-purple-500">Inquiries</span>
            </h1>
            <p className="text-gray-400 text-sm mt-1">
              Contact form se aane wale tamam customer messages
            </p>
          </div>
          <Link
            href="/admin"
            className="rounded-xl border border-gray-700 bg-gray-800/60 px-4 py-2 text-sm hover:bg-gray-700 transition"
          >
            ← Back to Dashboard
          </Link>
        </div>

        {/* Messages List */}
        {messages.length === 0 ? (
          <div className="rounded-2xl border border-gray-800 bg-[#111827] p-12 text-center text-gray-400">
            <p className="text-4xl mb-3">📬</p>
            <h3 className="text-lg font-semibold text-white">Koi message nahi aaya</h3>
            <p className="text-sm mt-1">Jab koi customer contact form bharega, yahan show hoga.</p>
          </div>
        ) : (
          <div className="grid gap-5">
            {messages.map((item) => {
              // Direct Gmail Web Compose Link
              const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                item.email
              )}&su=${encodeURIComponent(
                "TechMobile Support - Regarding Your Inquiry"
              )}&body=${encodeURIComponent(
                `Assalam-o-Alaikum ${item.name},\n\nAapne message kiya tha: "${item.message}"\n\n`
              )}`;

              return (
                <div
                  key={item.id}
                  className="rounded-2xl border border-gray-800 bg-[#111827] p-6 shadow-xl hover:border-purple-500/40 transition"
                >
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 border-b border-gray-800 pb-3">
                    <div>
                      <h3 className="text-lg font-bold text-white">{item.name}</h3>
                      <p className="text-sm text-purple-400 font-mono mt-0.5">
                        {item.email}
                      </p>
                    </div>
                    <span className="text-xs text-gray-400 bg-gray-900 px-3 py-1.5 rounded-full border border-gray-800">
                      🕒 {new Date(item.createdAt).toLocaleDateString("en-PK", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  {/* Message Content */}
                  <div className="bg-[#0B1120] p-4 rounded-xl border border-gray-800">
                    <p className="text-xs text-gray-400 mb-1 font-semibold uppercase tracking-wider">
                      Customer Message:
                    </p>
                    <p className="text-gray-200 text-sm leading-relaxed whitespace-pre-line">
                      "{item.message}"
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-5 flex flex-wrap items-center justify-end gap-3">
                    {/* Direct Gmail Web Button */}
                    <a
                      href={gmailLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-600 to-blue-500 px-5 py-2.5 rounded-xl text-xs font-semibold text-white shadow-lg shadow-purple-600/30 hover:opacity-90 transition cursor-pointer"
                    >
                      <span>✉️</span> Reply via Gmail
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}