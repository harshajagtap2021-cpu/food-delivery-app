import { dbConnect } from "../../../../lib/dbConnect";
import Admin from "../../../../models/adminModel";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const { action, name, email, password } = body;

    // 🔹 SIGNUP
    if (action === "signup") {
      const exists = await Admin.findOne({ email });
      if (exists) {
        return NextResponse.json(
          { success: false, message: "Admin already exists" },
          { status: 409 }
        );
      }

      const hashedPassword = await bcrypt.hash(password, 10);

      const created = await Admin.create({
        name,
        email,
        password: hashedPassword,
      });

      return NextResponse.json({
        success: true,
        message: "Admin signup successful",
        admin: {
          id: created._id,
          name: created.name,
          email: created.email,
        },
      });
    }

    // 🔹 LOGIN
    const admin = await Admin.findOne({ email });
    if (!admin) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return NextResponse.json(
        { success: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    return NextResponse.json({
      success: true,
      message: "Admin login successful",
      admin: {
        id: admin._id,
        name: admin.name,
        email: admin.email,
      },
    });
  } catch (err) {
    return NextResponse.json(
      { success: false, message: "Operation failed" },
      { status: 500 }
    );
  }
}
