
import { NextResponse } from "next/server";
import { auth } from "@/./auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";

export async function GET() {
  try {
    // 1. Get the currently logged-in user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Connect to MongoDB
    await connectDB();

    // 3. Find all users except the logged-in user
    const users = await User.find({
      _id: { $ne: session.user.id },
    }).select("firstName lastName email");

    // 4. Return registered users
    return NextResponse.json(
      {
        success: true,
        count: users.length,
        users,
      },
      { status: 200 }
    );

  } catch (error) {
    console.error("Get Users Error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
