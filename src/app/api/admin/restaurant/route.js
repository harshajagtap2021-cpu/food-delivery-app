import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../lib/dbConnect";
import Restaurant from "../../../../../models/restaurantModel";

export async function GET() {
  try {
    await dbConnect();

    const restaurants = await Restaurant.find().select("-password");

    return NextResponse.json({
      success: true,
      data: restaurants,
    });
  } catch (error) {
    console.error("Admin restaurants error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to load restaurants" },
      { status: 500 }
    );
  }
}
