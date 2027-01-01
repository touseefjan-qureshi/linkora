import { NextResponse } from "next/server";
import { auth } from "@/./auth";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";

export async function GET() {
  try {
    // 1. Get the currently logged-in user
    const session = await auth();

    // 2. Check authentication
    if (!session?.user?.id) {
      return NextResponse.json(
        {
          success: false,
          message: "Unauthorized",
        },
        { status: 401 }
      );
    }

    // 3. Connect to MongoDB
    await connectDB();

    // 4. Find the user in MongoDB
    const user = await User.findById(session.user.id).select(
      "firstName lastName email"
    );

    // 5. Check whether user exists
    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User not found",
        },
        { status: 404 }
      );
    }

    // 6. Return current user's information
    return NextResponse.json(
      {
        success: true,
        user: {
          _id: user._id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get Current User Error:", error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}