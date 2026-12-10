import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Tamam fields lazmi hain" },
        { status: 400 }
      );
    }

    // Database mein customer ka message save karein
    const savedMessage = await prisma.contactMessage.create({
      data: {
        name,
        email,
        message,
      },
    });

    return NextResponse.json({ success: true, message: savedMessage });
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Message save nahi ho saka" },
      { status: 500 }
    );
  }
}