import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../lib/dbConnect";
import DeliveryModel from "../../../../../models/deliveryModel";

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, mobile, password, city, address } = body;

    if (!name || !mobile || !password) {
      return NextResponse.json(
        { success: false, message: "Required fields missing" },
        { status: 400 }
      );
    }

    await dbConnect();

    const exists = await DeliveryModel.findOne({ mobile });
    if (exists) {
      return NextResponse.json(
        { success: false, message: "Mobile already registered" },
        { status: 409 }
      );
    }

    const partner = await DeliveryModel.create({
      name,
      mobile,
      password, // plain text
      city,
      address,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Signup successful",
        user: {
          id: partner._id,
          name: partner.name,
          mobile: partner.mobile,
          city: partner.city,
          address: partner.address,
          role: "delivery",
        },
      },
      { status: 201 }
    );
  } catch (err) {
    console.log("Signup error:", err);
    return NextResponse.json({ success: false, message: "Server error" }, { status: 500 });
  }
}
