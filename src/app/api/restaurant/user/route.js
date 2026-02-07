import { NextResponse } from "next/server";
import { dbConnect } from "../../../../../lib/dbConnect";
import User from "../../../../../models/userModel";

export async function POST(request) {
    try {

        const body = await request.json();
        const { name, email, password, confirmPassword, city, address, contact } = body || {};


        if (!email || !password || !confirmPassword) {
            return NextResponse.json(
                { success: false, message: "Email, password & confirm password required" },
                { status: 400 }
            );
        }

        if (password !== confirmPassword) {
            return NextResponse.json(
                { success: false, message: "Passwords do not match" },
                { status: 400 }
            );
        }

        await dbConnect();

        const existing = await User.findOne({ email: email.toLowerCase() });
        if (existing) {
            return NextResponse.json(
                { success: false, message: "Email already exists" },
                { status: 409 }
            );
        }


        const userDoc = new User({
            name,
            email: email.toLowerCase(),
            password,
            city,
            address,
            contact,
        });


        await userDoc.save();

       return NextResponse.json(
  {
    success: true,
    message: "User created!",
    user: {
      id: userDoc._id,
      name: userDoc.name,
      email: userDoc.email,
      city: userDoc.city,
      address: userDoc.address,
      contact: userDoc.contact
    }
  },
  { status: 201 }
);


    } catch (error) {
        console.error("Signup Error:", error);
        return NextResponse.json(
            { success: false, message: "Server error" },
            { status: 500 }
        );
    }
}
