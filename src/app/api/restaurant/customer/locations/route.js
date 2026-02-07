import { dbConnect } from "../../../../../../lib/dbConnect";
import restaurantModel from "../../../../../../models/restaurantModel";
import { NextResponse } from "next/server";


export async function GET() {
  try {
    await dbConnect();

    let cities = await restaurantModel.distinct("city");

   
    cities = (cities || [])
      .filter(c => typeof c === "string" && c.trim().length > 0)
      .map(c => {
        const s = c.trim();
        return s.charAt(0).toUpperCase() + s.slice(1).toLowerCase();
      })
      .sort();

    return NextResponse.json({ success: true, result: cities });
  } catch (err) {
    console.error("GET /api/restaurant/customer/locations error:", err);
    return NextResponse.json(
      { success: false, message: err.message || "Server error" },
      { status: 500 }
    );
  }
}
