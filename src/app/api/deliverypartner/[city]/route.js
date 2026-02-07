import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../lib/dbConnect";
import DeliveryModel from "../../../../../models/deliveryModel";

export async function GET(request, { params }) {
  try {
    const city = params?.city;

    if (!city) {
      return NextResponse.json(
        { success: false, message: "City is required" },
        { status: 400 }
      );
    }

    await dbConnect();
    const partners = await DeliveryModel.find({
      city: { $regex: `^${city}$`, $options: "i" }
    }).select("_id name mobile city address isAvailable").lean();

    return NextResponse.json(
      { success: true, partners },
      { status: 200 }
    );

  } catch (err) {
    console.error("deliverypartners GET error:", err);
    return NextResponse.json(
      { success: false, message: "Server error", error: String(err) },
      { status: 500 }
    );
  }
}
