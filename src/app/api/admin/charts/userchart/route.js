import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../../lib/dbConnect";
import Order from "../../../../../../models/orderModel";

export async function GET() {
  try {
    await dbConnect();

    const data = await Order.aggregate([
      // 1️⃣ Group orders by user_id
      {
        $group: {
          _id: "$user_id",
          userName: { $first: "$user_name" },
          totalOrders: { $sum: 1 },
        },
      },

      // 2️⃣ Sort by highest orders
      { $sort: { totalOrders: -1 } },

      // 3️⃣ Shape response
      {
        $project: {
          _id: 0,
          userId: "$_id",
          userName: 1,
          totalOrders: 1,
        },
      },
    ]);

    return NextResponse.json({ success: true, data });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}
