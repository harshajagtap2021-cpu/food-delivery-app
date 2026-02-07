import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../../lib/dbConnect";
import User from "../../../../../../models/userModel";

export async function POST(request) {
    try {

        const body = await request.json();
        const { email, password } = body || {};

        if (!email || !password) {
            return NextResponse.json(
                { success: false, message: "Email and password required" },
                { status: 400 }
            );
        }
        await dbConnect();

        const userDoc = await User.findOne({ email: email.toLowerCase() });
        if (!userDoc) {
            return NextResponse.json(
                { success: false, message: "User not found" },
                { status: 404 }
            );
        }

        if (userDoc.password !== password) {
            return NextResponse.json(
                { success: false, message: "Incorrect password" },
                { status: 401 }
            );
        }


        const user = {
     id: userDoc._id.toString(),
      name: userDoc.name,
      email: userDoc.email,
      city: userDoc.city || "",
      address: userDoc.address || "",
      contact: userDoc.contact || ""
        };

        return NextResponse.json(
            { success: true, message: "Login successful", user },
            { status: 200 }
        );
    } catch (error) {
        console.error("Login Error:", error);

        return NextResponse.json(
            { success: false, message: error.message || "Server error" },
            { status: 500 }
        );
    }
}
