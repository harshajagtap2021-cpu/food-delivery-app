import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../lib/dbConnect";
import DeliveryModel from "../../../../../models/deliveryModel";

export async function POST(request) {
  try {
    const body = await request.json();
    const { mobile, password } = body;

    if (!mobile || !password) {
      return NextResponse.json(
        { success: false, message: "Mobile & password required" },
        { status: 400 }
      );
    }

    await dbConnect();

    const partner = await DeliveryModel.findOne({ mobile });
    if (!partner) {
      return NextResponse.json(
        { success: false, message: "Delivery partner not found" },
        { status: 404 }
      );
    }

    if (partner.password !== password) {
      return NextResponse.json(
        { success: false, message: "Incorrect password" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Login successful",
      user: {
        id: partner._id,
        name: partner.name,
        mobile: partner.mobile,
        city: partner.city,
        address: partner.address,
        role: "delivery",
      },
    });
  } catch (err) {
    console.log("Login error:", err);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
