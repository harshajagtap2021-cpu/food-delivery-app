import { dbConnect } from "../../../../../lib/dbConnect";
import restaurantModel from "../../../../../models/restaurantModel";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    await dbConnect();

    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({
        success: false,
        message: "Restaurant ID missing",
      });
    }

    const restaurant = await restaurantModel.findById(id);

    return NextResponse.json({
      success: true,
      data: restaurant,
    });
  } catch (error) {
    return NextResponse.json({ success: false, message: error.message });
  }
}
