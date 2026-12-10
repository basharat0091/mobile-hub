"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function updateOrderStatus(orderId, status) {
  try {
    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { status: status },
    });

    // Admin + Customer dono pages fresh data dikhayenge
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${orderId}`);
    revalidatePath("/orders");

    return { success: true, order: updated };
  } catch (error) {
    console.error("Status update error:", error);
    return { success: false, message: "Status update nahi ho saka" };
  }
}