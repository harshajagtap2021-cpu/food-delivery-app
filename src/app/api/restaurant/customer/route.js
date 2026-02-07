// src/app/api/restaurant/customer/route.js
import { dbConnect } from "../../../../../lib/dbConnect";
import restaurantModel from "../../../../../models/restaurantModel";
import { NextResponse } from "next/server";

export async function GET(request) {
  try {
    const params = request.nextUrl.searchParams;
    const city = (params.get("city") || "").trim();
    const q = (params.get("q") || "").trim();

    const filter = {};

    // ⭐ PARTIAL CITY SEARCH
    if (city) {
      const escaped = escapeForRegex(city);
      filter.city = { $regex: escaped, $options: "i" }; 
      // matches: P, Pu, Pun, Pune
    }

    // TEXT Search
    if (q) {
      const rg = new RegExp(escapeForRegex(q), "i");
      filter.$or = [
        { name: rg },
        { description: rg },
        { cuisine: rg }
      ];
    }

    await dbConnect();
    const result = await restaurantModel.find(filter).lean();

    return NextResponse.json({
      success: true,
      result,
    });

  } catch (err) {
    console.error("Search API error:", err);
    return NextResponse.json(
      { success: false, message: err.message },
      { status: 500 }
    );
  }
}

function escapeForRegex(s = "") {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
