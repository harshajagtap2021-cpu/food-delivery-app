import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../lib/dbConnect";
import Order from "../../../../../models/orderModel";

export async function GET() {
  try {
    await dbConnect();

    const orders = await Order.find()
      .populate("user_name", "name email")
      .populate("restaurant_name", "name")
      .sort({ createdAt: -1 });

    return NextResponse.json({
      success: true,
      data: orders,
    });
  } catch (error) {
    console.error("Admin orders error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to load orders" },
      { status: 500 }
    );
  }
}
