import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import User from "@/models/user";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();
        if (!email || !password) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Email and password are required",
                },
                { status: 400 }
            );
        }
        await connectDB();
        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Invalid email or password",
                },
                { status: 401 }
            );
        }
        const isPasswordValid = await bcrypt.compare(
  password,
  user.password
);
if (!isPasswordValid) {
  return NextResponse.json(
    {
      success: false,
      message: "Invalid email or password",
    },
    { status: 401 }
  );
}
return NextResponse.json(
  {
    success: true,
    message: "Login successful",
    user: {
      id: user._id,
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
    },
  },
  { status: 200 }
);
    } catch (error) {
        console.error("Login error:", error);

        return NextResponse.json(

            { success: false, message: "Internal server error" },
            { status: 500 }
        );
    }
}