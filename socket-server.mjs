
import { createServer } from "node:http";
import { loadEnvFile } from "node:process";
import mongoose, { Schema } from "mongoose";
import { createHmac, timingSafeEqual } from "node:crypto";
import { Server } from "socket.io";

// 1. Load environment variables
loadEnvFile(".env.local");

const MONGODB_URI = process.env.MONGODB_URI;
const SOCKET_TOKEN_SECRET = process.env.SOCKET_TOKEN_SECRET;

if (!MONGODB_URI || !SOCKET_TOKEN_SECRET) {
  throw new Error("Missing MongoDB or socket secret environment variable");
}

// 2. Connect to MongoDB
async function connectDB() {
  if (mongoose.connection.readyState === 1) {
    return;
  }

  await mongoose.connect(MONGODB_URI);
  console.log("Socket server connected to MongoDB");
}

// 3. Reuse the existing conversations collection
const conversationSchema = new Schema(
  {
    participants: [
      {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true,
      },
    ],
    isGroup: {
      type: Boolean,
      default: false,
    },
    groupName: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

const Conversation =
  mongoose.models.Conversation ||
  mongoose.model("Conversation", conversationSchema);

// 4. Create HTTP and Socket.IO servers
const httpServer = createServer();

const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
  },
  transports: ["websocket"],
});

// 5. Authenticate every socket connection
io.use((socket, next) => {
  try {
    const token = socket.handshake.auth?.token;

    if (typeof token !== "string") {
      return next(new Error("Authentication required"));
    }

    const [encodedPayload, receivedSignature] = token.split(".");

    if (!encodedPayload || !receivedSignature) {
      return next(new Error("Invalid token"));
    }

    const expectedSignature = createHmac(
      "sha256",
      SOCKET_TOKEN_SECRET
    )
      .update(encodedPayload)
      .digest("base64url");

    const received = Buffer.from(receivedSignature);
    const expected = Buffer.from(expectedSignature);

    if (
      received.length !== expected.length ||
      !timingSafeEqual(received, expected)
    ) {
      return next(new Error("Invalid signature"));
    }

    const payload = JSON.parse(
      Buffer.from(encodedPayload, "base64url").toString("utf8")
    );

    const now = Math.floor(Date.now() / 1000);

    if (
      typeof payload.sub !== "string" ||
      !mongoose.isValidObjectId(payload.sub) ||
      typeof payload.exp !== "number" ||
      payload.exp <= now
    ) {
      return next(new Error("Invalid or expired token"));
    }

    socket.data.userId = payload.sub;

    next();
  } catch (error) {
    next(new Error("Authentication failed"));
  }
});

// 6. Handle authenticated connections
io.on("connection", (socket) => {
  const userId = socket.data.userId;

  console.log("Authenticated user connected:", userId);

  // Join a conversation room
  socket.on("join_conversation", async (conversationId, callback) => {
    try {
      if (
        typeof conversationId !== "string" ||
        !mongoose.isValidObjectId(conversationId)
      ) {
        return callback?.({
          success: false,
          message: "Invalid conversation ID",
        });
      }

      await connectDB();

      // Verify that this user belongs to this conversation
     const conversation = await Conversation.findOne({
  _id: conversationId,
  participants: userId,
  isGroup: false,
  $expr: {
    $eq: [{ $size: "$participants" }, 2],
  },
}).select("_id");

      if (!conversation) {
        return callback?.({
          success: false,
          message: "You are not a participant in this conversation",
        });
      }

      const room = `conversation:${conversationId}`;

      await socket.join(room);

      console.log(`${userId} joined room: ${room}`);

      callback?.({
        success: true,
        message: "Joined conversation successfully",
      });
    } catch (error) {
      console.error("Join conversation error:", error);

      callback?.({
        success: false,
        message: "Could not join conversation",
      });
    }
  });

  // Leave a conversation room
  socket.on("leave_conversation", async (conversationId, callback) => {
    if (
      typeof conversationId !== "string" ||
      !mongoose.isValidObjectId(conversationId)
    ) {
      return callback?.({
        success: false,
        message: "Invalid conversation ID",
      });
    }

    const room = `conversation:${conversationId}`;

    await socket.leave(room);

    callback?.({
      success: true,
      message: "Left conversation successfully",
    });
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", userId);
  });
});

// 7. Start server
const PORT = 4000;

httpServer.listen(PORT, () => {
  console.log(`Secure Socket.IO server running on port ${PORT}`);
});
