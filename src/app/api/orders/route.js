import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";

export async function POST(req) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Login zaroori hai!" }, { status: 401 });
    }

    const { phone, address, totalAmount, items } = await req.json();

    if (!items || items.length === 0) {
      return NextResponse.json({ error: "Cart khali hai!" }, { status: 400 });
    }

    // Prisma Transaction: Dono kaam ek sath honge (Stock Minus + Order Create)
    const order = await prisma.$transaction(async (tx) => {
      // 1. Pehle har item ka stock check karein aur minus (-) karein
      for (const item of items) {
        const variant = await tx.variant.findUnique({
          where: { id: item.variantId },
          include: { product: true },
        });

        if (!variant) {
          throw new Error("Product variant nahi mila!");
        }

        // Check stock availability
        if (variant.stock < item.quantity) {
          const productName = variant.product?.name || "Product";
          throw new Error(
            `Afsoos! "${productName} (${variant.color}, ${variant.storage})" ka stock kam hai. Sirf ${variant.stock} available hain!`
          );
        }

        // Variant ka stock minus (-) karein
        await tx.variant.update({
          where: { id: item.variantId },
          data: {
            stock: {
              decrement: item.quantity,
            },
          },
        });
      }

      // 2. Order create karein
      const newOrder = await tx.order.create({
        data: {
          userId: session.user.id,
          totalAmount: totalAmount,
          address: address,
          phone: phone,
          status: "PENDING",
          paymentMethod: "COD",
          orderItems: {
            create: items.map((item) => ({
              variantId: item.variantId,
              quantity: item.quantity,
              price: item.price,
            })),
          },
        },
      });

      return newOrder;
    });

    return NextResponse.json({ success: true, orderId: order.id });
  } catch (error) {
    console.error("Order Error:", error);
    // Custom error message frontend ko bhejein
    return NextResponse.json(
      { error: error.message || "Order save nahi hua. Dobara koshish karein." },
      { status: 400 }
    );
  }
}