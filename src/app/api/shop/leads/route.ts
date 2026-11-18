import { NextResponse } from "next/server";

const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
const STORE_SLUG = process.env.NEXT_PUBLIC_STORE_SLUG || "indradhonu";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, address, message } = body;

    const res = await fetch(`${BACKEND_URL}/api/storefront/${STORE_SLUG}/leads`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: String(name ?? "").trim(),
        phone: String(phone ?? "").trim(),
        address: String(address ?? "Kolkata, WB").trim(),
        message: String(message ?? "").trim(),
      }),
    });

    const data = await res.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("[API shop/leads] error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit consultation request" },
      { status: 500 }
    );
  }
}
