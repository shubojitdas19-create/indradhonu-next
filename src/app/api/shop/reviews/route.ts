import { NextResponse } from "next/server";
import { getStoreReviews, submitStoreReview } from "@/lib/api/client";

export async function GET() {
  const reviews = await getStoreReviews();
  return NextResponse.json({ success: true, data: reviews });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = await submitStoreReview(body);
    return NextResponse.json(result);
  } catch (error) {
    console.error("API shop/reviews error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit review" },
      { status: 500 }
    );
  }
}
