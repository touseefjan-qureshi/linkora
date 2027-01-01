
import { io, Socket } from "socket.io-client";

const SOCKET_URL = "http://localhost:4000";

export const socket: Socket = io(SOCKET_URL, {
  autoConnect: false,
  transports: ["websocket"],

  // Get a fresh token for every connection attempt
  auth: (callback) => {
    fetch("/api/socket-token", {
      cache: "no-store",
    })
      .then(async (response) => {
        if (!response.ok) {
          throw new Error("Unable to authenticate socket");
        }

        return response.json();
      })
      .then(({ token }) => {
        callback({ token });
      })
      .catch((error) => {
        console.error("Socket authentication error:", error);
        callback({ token: "" });
      });
  },
});
