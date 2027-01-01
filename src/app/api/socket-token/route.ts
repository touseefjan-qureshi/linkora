
import { NextResponse } from "next/server";
import { createHmac } from "node:crypto";
import { auth } from "@/auth";

export async function GET() {
  try {
    // 1. Check the logged-in user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 }
      );
    }

    // 2. Get our private signing secret
    const secret = process.env.SOCKET_TOKEN_SECRET;

    if (!secret) {
      throw new Error("SOCKET_TOKEN_SECRET is missing");
    }

    // 3. Create token data
    const now = Math.floor(Date.now() / 1000);

    const payload = {
      sub: session.user.id,
      iat: now,
      exp: now + 60 * 5,
    };

    // 4. Convert data into Base64URL
    const encodedPayload = Buffer
      .from(JSON.stringify(payload))
      .toString("base64url");

    // 5. Sign the token
    const signature = createHmac("sha256", secret)
      .update(encodedPayload)
      .digest("base64url");

    const token = `${encodedPayload}.${signature}`;

    // 6. Send token to the browser
    return NextResponse.json(
      { token },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      }
    );
  } catch (error) {
    console.error("Socket token error:", error);

    return NextResponse.json(
      { message: "Could not create socket token" },
      { status: 500 }
    );
  }
}
