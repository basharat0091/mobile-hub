"use client";
import { useState } from "react";
import { deleteProduct } from "./actions";

export default function DeleteButton({ id }) {
  const [loading, setLoading] = useState(false);

  async function handleDelete() {
    // Confirmation pop-up (client galti se click na kare)
    if (!confirm("Kya aap waqai yeh product delete karna chahte hain? Yeh wapas nahi aayega!")) {
      return;
    }
    setLoading(true);
    await deleteProduct(id);
    setLoading(false);
  }

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg text-sm disabled:opacity-50"
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
}