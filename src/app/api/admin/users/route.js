import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../lib/dbConnect";
import User from "../../../../../models/userModel";

export async function GET() {
  try {
    await dbConnect();
    const users = await User.find().select("-password");

    return NextResponse.json({
      success: true,
      data: users,
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "Failed to load users" },
      { status: 500 }
    );
  }
}
