// src/app/api/restaurant/foods/route.js
import { dbConnect } from "../../../../../lib/dbConnect";
import Food from "../../../../../models/foodModel";
import { NextResponse } from "next/server";

import mongoose from "mongoose";

export async function POST(req) {
  try {
    await dbConnect();

    let body;
    try {
      body = await req.json();
    } catch (e) {
      console.error("Failed to parse JSON body:", e);
      return NextResponse.json({ success: false, message: "Invalid JSON body" }, { status: 400 });
    }

    console.log("POST /api/restaurant/foods body:", body);

    const { name, price, path = "", description = "", restro_id } = body;

    // Validate
    if (!name || name.toString().trim() === "" || price === undefined) {
      return NextResponse.json({ success: false, message: "Name and price are required" }, { status: 400 });
    }
    if (!restro_id) {
      return NextResponse.json({ success: false, message: "restro_id is required" }, { status: 400 });
    }
    if (!mongoose.Types.ObjectId.isValid(restro_id)) {
      return NextResponse.json({ success: false, message: "restro_id must be a valid ObjectId" }, { status: 400 });
    }

    const payload = {
      name: name.toString().trim(),
      price: Number(price),
      path,
      description,
      restro_id: new mongoose.Types.ObjectId(restro_id),
    };

    console.log("Creating Food with payload:", payload);
    const newFood = await Food.create(payload);
    console.log("Created food:", newFood);

    return NextResponse.json({ success: true, message: "Food item added", data: newFood }, { status: 201 });
  } catch (err) {
    console.error("POST /api/restaurant/foods error:", err);
    return NextResponse.json({ success: false, message: err.message || "Failed to add food item" }, { status: 500 });
  }
}

export async function GET(req) {
  await dbConnect();

  const { searchParams } = new URL(req.url);
  const restro_id = searchParams.get("restro_id");

  let query = {};

  if (restro_id) {
    query = { restro_id };
  }

  const foods = await Food.find(query);

  return NextResponse.json({ success: true, data: foods });
}

