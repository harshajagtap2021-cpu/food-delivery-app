import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../../lib/dbConnect";
import OrderModel from "../../../../../../models/orderModel";

export async function PATCH(request) {
  try {
    await dbConnect();

    const body = await request.json();
    const { orderId, status } = body;

    if (!orderId || !status) {
      return NextResponse.json(
        { success: false, message: "orderId and status required" },
        { status: 400 }
      );
    }

    // Update order
    const order = await OrderModel.findById(orderId);
    if (!order) {
      return NextResponse.json(
        { success: false, message: "Order not found" },
        { status: 404 }
      );
    }

    order.status = status; // example: "confirm", "on_way", "delivered", "failed"
    await order.save();

    return NextResponse.json(
      { success: true, message: "Status updated", order },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "Server error", error: err.toString() },
      { status: 500 }
    );
  }
}
