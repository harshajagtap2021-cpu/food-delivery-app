
import { dbConnect } from "../../../../lib/dbConnect";
import restaurantModel from "../../../../models/restaurantModel";
import { NextResponse } from "next/server";


async function handleDbConnect() {
  try {
    await dbConnect();
  } catch (err) {
    console.error("DB connect failed:", err);
    throw err;
  }
}

export async function GET() {
  try {
    await handleDbConnect();
    const docs = await restaurantModel.find().lean();
    const safeData = docs.map(doc => {
      const copy = { ...doc };
      delete copy.password;
      return copy;
    });
    return NextResponse.json({ result: true, data: safeData }, { status: 200 });
  } catch (error) {
    console.error("GET /api/restaurant - Error fetching data:", error);
    return NextResponse.json({ result: false, error: error?.message || "Failed to fetch data" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    await handleDbConnect();

    const body = await req.json();
    console.log("API /api/restaurant received body ->", body);

    const action = body.action || (body.restaurantName ? "signup" : "login");

     if (action === "signup") {
      const { email, password, restaurantName, city, address, contact } = body;
      const name = restaurantName;
      
      if (!name || !email || !password || !restaurantName || !city || !address || !contact) {
        return NextResponse.json(
          { result: false, message: "All fields are required for signup" },
          { status: 400 }
        );
      }

      const existing = await restaurantModel.findOne({ email }).lean();
      if (existing) {
        return NextResponse.json(
          { result: false, message: "Email already registered" },
          { status: 409 }
        );
      }

      const created = await restaurantModel.create({
        name,                
        restaurantName,      
        email,
        password,
        city,
        address,
        contact
      });

      const safe = created.toObject ? created.toObject() : { ...created };
      delete safe.password;

      return NextResponse.json(
        { result: true, message: "Signup successful", data: safe },
        { status: 201 }
      );
    }

    const { email, password } = body;

    if (!email || !password) {
      return NextResponse.json(
        { result: false, message: "Email and password are required" },
        { status: 400 }
      );
    }

    const restaurant = await restaurantModel.findOne({ email });
    if (!restaurant) {
      return NextResponse.json(
        { result: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    if (restaurant.password !== password) {
      return NextResponse.json(
        { result: false, message: "Invalid email or password" },
        { status: 401 }
      );
    }

    const safe = restaurant.toObject ? restaurant.toObject() : { ...restaurant };
    delete safe.password;

    return NextResponse.json(
      { result: true, message: "Login successful", data: safe },
      { status: 200 }
    );

  } catch (err) {
    console.error("POST /api/restaurant error:", err);
    return NextResponse.json(
      { result: false, message: err.message || "Operation failed" },
      { status: 500 }
    );
  }
}
