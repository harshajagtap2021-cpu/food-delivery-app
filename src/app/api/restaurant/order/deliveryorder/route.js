import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../../lib/dbConnect";
import OrderModel from "../../../../../../models/orderModel";
import Food from "../../../../../../models/foodModel";
import User from "../../../../../../models/userModel";
import Restaurant from "../../../../../../models/restaurantModel";

export async function GET(request) {
  try {
    await dbConnect();

    const url = new URL(request.url);
    const deliveryBoyId = url.searchParams.get("deliveryBoyId");

    if (!deliveryBoyId) {
      return NextResponse.json(
        { success: false, message: "deliveryBoyId is required" },
        { status: 400 }
      );
    }

    const orders = await OrderModel
      .find({ deliveryBoy_Id: deliveryBoyId })
      .sort({ createdAt: -1 })
      .lean();

    if (!orders || orders.length === 0) {
      return NextResponse.json({ success: true, orders: [] }, { status: 200 });
    }

    const fullOrders = await Promise.all(
      orders.map(async (order) => {
        const foodDetails = await Promise.all(
          (order.foodItemIds || []).map(async (fid) => {
            try {
              return await Food.findById(fid).lean();
            } catch {
              return null;
            }
          })
        );

        const restaurant = await Restaurant.findById(order.res_id)
          .select("name")
          .lean()
          .catch(() => null);

        return {
          ...order,
          restaurantName: restaurant?.name || "Unknown Restaurant",
          foodDetails,
        };
      })
    );

    return NextResponse.json({ success: true, orders: fullOrders }, { status: 200 });

  } catch (err) {
    console.error("Delivery Order GET error:", err);
    return NextResponse.json(
      { success: false, message: "Server error", error: String(err) },
      { status: 500 }
    );
  }
}
