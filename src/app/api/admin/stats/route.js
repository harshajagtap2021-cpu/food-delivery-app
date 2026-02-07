import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../lib/dbConnect";

import User from "../../../../../models/userModel";
import Order from "../../../../../models/orderModel";
import Restaurant from "../../../../../models/restaurantModel";
import DeliveryPartner from "../../../../../models/deliveryModel";

export async function GET() {
  try {
    await dbConnect();

    const users = await User.countDocuments();
    const orders = await Order.countDocuments();
    const restaurants = await Restaurant.countDocuments();
    const deliveryPartners = await DeliveryPartner.countDocuments();

    return NextResponse.json({
      success: true,
      data: {
        users,
        orders,
        restaurants,
        deliveryPartners,
      },
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to load stats" },
      { status: 500 }
    );
  }
}
