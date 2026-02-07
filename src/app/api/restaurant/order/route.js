import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { dbConnect } from "../../../../../lib/dbConnect";
import OrderModel from "../../../../../models/orderModel";
import User from "../../../../../models/userModel";
import Restaurant from "../../../../../models/restaurantModel";

/* ======================
   POST → PLACE ORDER
====================== */
export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();

    const {
      userId,
      items,
      total,
      address,
      city,
      contact,
      res_id,
      deliveryBoyId,
      status = "confirm",
    } = body;

    if (
      !userId ||
      !Array.isArray(items) ||
      items.length === 0 ||
      !total ||
      !res_id ||
      !deliveryBoyId
    ) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 }
      );
    }

    const user = await User.findById(userId);
    const restaurant = await Restaurant.findById(res_id);

    if (!user || !restaurant) {
      return NextResponse.json(
        { success: false, message: "Invalid user or restaurant" },
        { status: 404 }
      );
    }

   const foodItems = items.map(item => ({
  foodId: item.foodId,
  name: item.name,
  price: item.price,
  qty: item.qty,
}));


console.log(foodItems);

    const orderDoc = new OrderModel({
      user_id: userId,
      user_name: user.name,
      res_id,
      restaurant_name: restaurant.name,
      foodItems,
   
      deliveryBoy_Id: deliveryBoyId,
      status,
      total,
      contact: contact || user.contact,
      address: address || user.address,
      city: city || user.city,
    });
console.log(orderDoc);
    await orderDoc.save();

    return NextResponse.json(
      { success: true, order: orderDoc },
      { status: 201 }
    );
  } catch (err) {
    console.error("POST Order error:", err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}

/* ======================
   GET → MY ORDERS
====================== */
export async function GET(req) {
  try {
    await dbConnect();

    const { searchParams } = new URL(req.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "userId required" },
        { status: 400 }
      );
    }

    const orders = await OrderModel.find({ user_id: userId })
      .sort({ createdAt: -1 });

    return NextResponse.json(
      { success: true, orders },
      { status: 200 }
    );
  } catch (err) {
    console.error("GET Orders error:", err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}
