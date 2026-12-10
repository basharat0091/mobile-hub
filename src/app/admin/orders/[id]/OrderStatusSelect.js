"use client";

import { useState } from "react";
import { updateOrderStatus } from "../actions";

const STATUSES = [
  { label: "Pending", value: "PENDING" },
  { label: "Processing", value: "PROCESSING" },
  { label: "Shipped", value: "SHIPPED" },
  { label: "Delivered", value: "DELIVERED" },
  { label: "Cancelled", value: "CANCELLED" },
];

export default function OrderStatusSelect({ orderId, currentStatus }) {
  const [status, setStatus] = useState(currentStatus);
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (e) => {
    const newStatus = e.target.value;
    setLoading(true);

    const res = await updateOrderStatus(orderId, newStatus);
    if (res.success) {
      setStatus(newStatus);
    } else {
      alert("Status change nahi ho saka!");
    }
    setLoading(false);
  };

  return (
    <div className="flex items-center gap-3">
      <span className="text-sm text-slate-400">Change Status:</span>
      <select
        value={status}
        onChange={handleStatusChange}
        disabled={loading}
        className="bg-[#0B1120] text-slate-200 border border-slate-700 rounded-lg px-3 py-2 text-sm font-medium focus:outline-none focus:border-purple-500 transition cursor-pointer disabled:opacity-50"
      >
        {STATUSES.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
      {loading && <span className="text-xs text-purple-400 animate-pulse">Saving...</span>}
    </div>
  );
}