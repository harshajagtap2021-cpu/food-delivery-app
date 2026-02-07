import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { dbConnect } from "../../../../../../lib/dbConnect";
import Food from "../../../../../../models/foodModel";

export async function GET(request, { params }) {
  const id = params.id;

  try {
    await dbConnect();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.warn("GET: invalid id", id);
      return NextResponse.json({ success: false, message: "Invalid ID" }, { status: 400 });
    }

    const result = await Food.findById(id).lean();
    if (!result) {
      return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, result }, { status: 200 });
  } catch (err) {
    console.error("GET /api/restaurant/foods/[id] error:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}






export async function DELETE(request, { params }) {
  const id = params.id;

  try {
    await dbConnect();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      console.warn("DELETE: invalid id", id);
      return NextResponse.json({ success: false, message: "Invalid ID" }, { status: 400 });
    }

    // findByIdAndDelete returns the deleted doc (or null)
    const deleted = await Food.findByIdAndDelete(id).lean();
    if (!deleted) {
      return NextResponse.json({ success: false, message: "Food not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Deleted", deleted }, { status: 200 });
  } catch (err) {
    console.error("DELETE /api/restaurant/foods/[id] error:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}
