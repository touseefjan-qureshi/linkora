
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import { auth } from "@/./auth";
import { connectDB } from "@/lib/mongodb";
import Conversation from "@/models/Conversation";

// GET: Retrieve the logged-in user's conversations
export async function GET() {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    await connectDB();

    const conversations = await Conversation.find({
      participants: session.user.id,
    })
      .populate("participants", "firstName lastName email")
      .sort({ updatedAt: -1 });

    return NextResponse.json(
      { success: true, conversations },
      { status: 200 }
    );
  } catch (error) {
    console.error("Get Conversations Error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST: Create or retrieve a personal conversation
export async function POST(request: NextRequest) {
  try {
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = session.user.id;

    const { participantId } = await request.json();

    if (
      typeof participantId !== "string" ||
      !mongoose.Types.ObjectId.isValid(participantId)
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid participant ID" },
        { status: 400 }
      );
    }

    if (userId === participantId) {
      return NextResponse.json(
        { success: false, message: "You cannot chat with yourself" },
        { status: 400 }
      );
    }

    await connectDB();

    const participantExists = await mongoose.model("User").exists({
      _id: participantId,
    });

    if (!participantExists) {
      return NextResponse.json(
        { success: false, message: "User not found" },
        { status: 404 }
      );
    }

    const conversation = await Conversation.findOne({
      participants: { $all: [userId, participantId], $size: 2 },
      isGroup: false,
    });

    if (conversation) {
      return NextResponse.json(
        { success: true, conversation },
        { status: 200 }
      );
    }

    const newConversation = await Conversation.create({
      participants: [userId, participantId],
      isGroup: false,
    });

    return NextResponse.json(
      { success: true, conversation: newConversation },
      { status: 201 }
    );
  } catch (error) {
    console.error("Create Conversation Error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
