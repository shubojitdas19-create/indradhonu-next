import { NextResponse } from "next/server";
import { submitStoreOrder } from "@/lib/api/client";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await submitStoreOrder(body);
    return NextResponse.json(result);
  } catch (error) {
    console.error("API shop/checkout error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process order" },
      { status: 500 }
    );
  }
}
