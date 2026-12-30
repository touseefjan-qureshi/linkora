
import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";

import { auth } from "@/./auth";
import { connectDB } from "@/lib/mongodb";
import Conversation from "@/models/Conversation";
import Message from "@/models/Message";

type RouteContext = {
  params: Promise<{ conversationId: string }>;
};

// GET: Retrieve conversation messages
export async function GET(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    // 1. Identify logged-in user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const { conversationId } = await params;

    // 2. Validate conversation ID
    if (!mongoose.Types.ObjectId.isValid(conversationId)) {
      return NextResponse.json(
        { success: false, message: "Invalid conversation ID" },
        { status: 400 }
      );
    }

    await connectDB();

    // 3. Check conversation ownership
    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: userId,
    });

    if (!conversation) {
      return NextResponse.json(
        { success: false, message: "Conversation not found" },
        { status: 404 }
      );
    }

    // 4. Retrieve messages
    const messages = await Message.find({
      conversation: conversationId,
    })
      .sort({ createdAt: 1 })
      .populate("sender", "firstName lastName");

    return NextResponse.json(
      { success: true, messages },
      { status: 200 }
    );

  } catch (error) {
    console.error("Get Messages Error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}

// POST: Create a message
export async function POST(
  request: NextRequest,
  { params }: RouteContext
) {
  try {
    // 1. Identify logged-in user
    const session = await auth();

    if (!session?.user?.id) {
      return NextResponse.json(
        { success: false, message: "Unauthorized" },
        { status: 401 }
      );
    }

    const userId = session.user.id;
    const { conversationId } = await params;
    const { content } = await request.json();

    // 2. Validate IDs
    if (!mongoose.Types.ObjectId.isValid(conversationId)) {
      return NextResponse.json(
        { success: false, message: "Invalid conversation ID" },
        { status: 400 }
      );
    }

    // 3. Validate message content
    if (
      typeof content !== "string" ||
      !content.trim() ||
      content.length > 5000
    ) {
      return NextResponse.json(
        { success: false, message: "Invalid message content" },
        { status: 400 }
      );
    }

    await connectDB();

    // 4. Verify user belongs to conversation
    const conversation = await Conversation.findOne({
      _id: conversationId,
      participants: userId,
    });

    if (!conversation) {
      return NextResponse.json(
        { success: false, message: "Conversation not found" },
        { status: 404 }
      );
    }

    // 5. Create message
    const message = await Message.create({
      conversation: conversationId,
      sender: userId,
      content: content.trim(),
      readBy: [userId],
    });

    // 6. Update conversation activity
    conversation.updatedAt = new Date();
    await conversation.save();

    return NextResponse.json(
      { success: true, message },
      { status: 201 }
    );

  } catch (error) {
    console.error("Create Message Error:", error);

    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
