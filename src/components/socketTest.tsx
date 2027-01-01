
"use client";

import { useEffect } from "react";
import { socket } from "@/lib/socket";

export default function SocketTest() {
  useEffect(() => {
    console.log("SocketTest mounted");

    const handleConnect = () => {
      console.log("Connected to Socket.IO:", socket.id);
    };

    const handleDisconnect = () => {
      console.log("Disconnected from Socket.IO");
    };

    const handleError = (error: Error) => {
      console.error("Socket connection error:", error.message);
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleError);

    socket.connect();

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleError);
      socket.disconnect();
    };
  }, []);

  return <div>Socket connection test</div>;
}
