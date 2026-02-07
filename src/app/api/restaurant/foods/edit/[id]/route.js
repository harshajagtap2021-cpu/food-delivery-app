import mongoose from "mongoose";
import { dbConnect } from "../../../../../../../lib/dbConnect";
import Food from "../../../../../../../models/foodModel";
import { NextResponse } from "next/server";


export async function GET(request, content) {
  const id = content.params.id;

  try {
    await dbConnect(); 

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: "Invalid ID" }, { status: 400 });
    }

    const result = await Food.findById(id);
 
    if (!result) {
      return NextResponse.json({ success: false, message: "Not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, result });
  } catch (err) {
    console.error("GET /api/restaurant/foods/edit/[id] error:", err);
    return NextResponse.json({ success: false, message: err.message }, { status: 500 });
  }
}


export async function PUT(request, { params }) {
  const id = String(params?.id || "").trim();

  try {
    await dbConnect();

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, message: "Invalid ID" }, { status: 400 });
    }

    // read body and log for debugging
    const body = await request.json();
    console.log("PUT body:", body);

    const { name, price, path, description } = body || {};

    // basic validation
    if (!name?.toString().trim() ||
        !price?.toString().trim() ||
        !path?.toString().trim() ||
        !description?.toString().trim()
    ) {
      return NextResponse.json({ success: false, message: "All fields are required" }, { status: 400 });
    }

    // --- HERE: create the update object BEFORE using it ---
    const update = {
      name: name.toString().trim(),
      price: Number(price), // convert to number
      path: path.toString().trim(),
      description: description.toString().trim(),
    };

    // perform update and return updated document
    const updated = await Food.findByIdAndUpdate(id, update, { new: true }).lean();

    if (!updated) {
      return NextResponse.json({ success: false, message: "Food not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, message: "Updated", data: updated });
  } catch (err) {
    console.error("PUT /api/restaurant/foods/edit/[id] error:", err);
    return NextResponse.json({ success: false, message: "Server error: " + err.message }, { status: 500 });
  }
}
