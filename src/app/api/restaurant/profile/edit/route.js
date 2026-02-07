import { dbConnect } from "../../../../../../lib/dbConnect";
import restaurantModel from "../../../../../../models/restaurantModel";
import { NextResponse } from "next/server";

export async function PUT(request) {
  try {
    await dbConnect();
    const body = await request.json();

    const updated = await restaurantModel.findByIdAndUpdate(
      body._id,
      {
        name: body.name,
        email: body.email,
        contact: body.contact,
        address: body.address,
      },
      { new: true }
    );

    return NextResponse.json({
      success: true,
      data: updated,
      message: "Restaurant updated successfully",
    });
  } catch (e) {
    return NextResponse.json({ success: false, message: e.message });
  }
}
