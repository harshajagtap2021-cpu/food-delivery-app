import { dbConnect } from "../../../../../../lib/dbConnect";

import FoodSchema from "../../../../../../models/foodModel";
import RestaurantSchema from "../../../../../../models/restaurantModel";
import { NextResponse } from "next/server";
import mongoose from "mongoose";

export async function GET(request, { params }) {
  try {
    console.log("Restaurant ID:", params.id);

    // Database connect
    await dbConnect();

    const restroId = params.id;
    console.log(restroId);

    // Validate MongoDB ObjectId
    if (!mongoose.Types.ObjectId.isValid(restroId)) {
      return NextResponse.json(
        { success: false, message: "Invalid ID format" },
        { status: 400 }
      );
    }

    // Fetch restaurant details
    const details = await RestaurantSchema.findOne({ _id: restroId });

    // Fetch food items by restaurant ID
    const foodItems = await FoodSchema.find({ restro_id: restroId });
 

    return NextResponse.json({
      success: true,
      details,
      foodItems,
    });
  } catch (error) {
    console.error("API Error:", error);
    return NextResponse.json(
      { success: false, message: "Server Error", error: error.message },
      { status: 500 }
    );
  }
}
