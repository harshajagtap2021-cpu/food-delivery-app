import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../lib/dbConnect";
import DeliveryPartner from "../../../../../models/deliveryModel";

export async function GET() {
  try {
    await dbConnect();

    const partners = await DeliveryPartner.find().select("-password");

    return NextResponse.json({
      success: true,
      data: partners,
    });
  } catch (error) {
    console.error("Admin delivery partners error:", error);
    return NextResponse.json(
      {
        success: false,
        message: "Failed to load delivery partners",
      },
      { status: 500 }
    );
  }
}
