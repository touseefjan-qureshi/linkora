
"use client";

import { useEffect, useRef, useState } from "react";
import { socket } from "@/lib/socket";

import Sidebar from "./sidebar";
import ChatList from "./ChatList";
import ChatHeader from "./chatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

// User structure
type User = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
};

// Conversation structure
type Conversation = {
  _id: string;
  participants: User[];
  isGroup: boolean;
  groupName?: string;
};

// Message structure
type Message = {
  _id: string;
  content: string;
  createdAt: string;
  sender: {
    _id: string;
    firstName: string;
    lastName: string;
  };
};

type DashboardProps = {
  currentUserId: string;
};

const Dashboard = ({ currentUserId }: DashboardProps) => {
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedConversation, setSelectedConversation] =
    useState<Conversation | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);

  const [loading, setLoading] = useState(true);
  const [openingChat, setOpeningChat] = useState(false);
  const [error, setError] = useState("");

  // Remember the currently joined conversation
  const activeRoomRef = useRef<string | null>(null);

  // ========================================
  // 1. SOCKET CONNECTION
  // ========================================

  useEffect(() => {
    const handleConnect = () => {
      console.log("Linkora Socket connected:", socket.id);
    };

    const handleDisconnect = () => {
      console.log("Linkora Socket disconnected");
      activeRoomRef.current = null;
    };

    const handleConnectError = (error: Error) => {
      console.error("Socket connection error:", error.message);
    };

    socket.on("connect", handleConnect);
    socket.on("disconnect", handleDisconnect);
    socket.on("connect_error", handleConnectError);

    socket.connect();

    return () => {
      socket.off("connect", handleConnect);
      socket.off("disconnect", handleDisconnect);
      socket.off("connect_error", handleConnectError);

      socket.disconnect();
      activeRoomRef.current = null;
    };
  }, []);

  // ========================================
  // 2. FETCH USERS, CONVERSATIONS AND PROFILE
  // ========================================

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);
        setError("");

        const [
          usersResponse,
          conversationsResponse,
          currentUserResponse,
        ] = await Promise.all([
          fetch("/api/users"),
          fetch("/api/conversations"),
          fetch("/api/users/me"),
        ]);

        const usersData = await usersResponse.json();
        const conversationsData = await conversationsResponse.json();
        const currentUserData = await currentUserResponse.json();

        if (!usersResponse.ok) {
          throw new Error(usersData.message || "Failed to load users");
        }

        if (!conversationsResponse.ok) {
          throw new Error(
            conversationsData.message || "Failed to load conversations"
          );
        }

        if (!currentUserResponse.ok) {
          throw new Error(
            currentUserData.message || "Failed to load current user"
          );
        }

        setUsers(usersData.users);
        setConversations(conversationsData.conversations);
        setCurrentUser(currentUserData.user);
      } catch (error) {
        console.error("Dashboard Error:", error);

        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  // ========================================
  // 3. JOIN SELECTED CONVERSATION ROOM
  // ========================================

  useEffect(() => {
    const conversationId = selectedConversation?._id;

    if (!conversationId) return;

    const joinRoom = () => {
      // Leave the previous conversation room
      if (activeRoomRef.current) {
        socket.emit(
          "leave_conversation",
          activeRoomRef.current,
          (response: { success: boolean; message: string }) => {
            console.log("Leave room:", response.message);
          }
        );

        activeRoomRef.current = null;
      }

      // Join the newly selected conversation
      socket.emit(
        "join_conversation",
        conversationId,
        (response: { success: boolean; message: string }) => {
          if (response.success) {
            activeRoomRef.current = conversationId;
            console.log("Joined conversation room:", conversationId);
          } else {
            console.error("Room join rejected:", response.message);
            setError(response.message);
          }
        }
      );
    };

    // Join immediately if connected
    if (socket.connected) {
      joinRoom();
    }

    // Also join when connection becomes available
    socket.on("connect", joinRoom);

    return () => {
      socket.off("connect", joinRoom);
    };
  }, [selectedConversation?._id]);

  // ========================================
  // 4. SELECT USER AND OPEN CONVERSATION
  // ========================================

  const handleSelectUser = async (user: User) => {
    try {
      setSelectedUser(user);
      setSelectedConversation(null);
      setMessages([]);

      setOpeningChat(true);
      setError("");

      const response = await fetch("/api/conversations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          participantId: user._id,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to open conversation"
        );
      }

      const conversation: Conversation = data.conversation;

      const messagesResponse = await fetch(
        `/api/conversations/${conversation._id}/messages`
      );

      const messagesData = await messagesResponse.json();

      if (!messagesResponse.ok) {
        throw new Error(
          messagesData.message || "Failed to load messages"
        );
      }

      setSelectedConversation(conversation);
      setMessages(messagesData.messages);

      setConversations((previous) => {
        const exists = previous.some(
          (item) => item._id === conversation._id
        );

        return exists
          ? previous
          : [...previous, conversation];
      });
    } catch (error) {
      console.error("Open Conversation Error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Could not open conversation"
      );
    } finally {
      setOpeningChat(false);
    }
  };

  // ========================================
  // 5. SEND MESSAGE
  // ========================================

  const handleSendMessage = async (text: string) => {
    if (!selectedConversation) return;

    try {
      setError("");

      const response = await fetch(
        `/api/conversations/${selectedConversation._id}/messages`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            content: text,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Failed to send message"
        );
      }

      const newMessage: Message = {
        ...data.message,
        sender: {
          _id: currentUserId,
          firstName: currentUser?.firstName ?? "You",
          lastName: currentUser?.lastName ?? "",
        },
      };

      setMessages((previous) => [...previous, newMessage]);
    } catch (error) {
      console.error("Send Message Error:", error);

      setError(
        error instanceof Error
          ? error.message
          : "Could not send message"
      );
    }
  };

  // ========================================
  // 6. LOADING
  // ========================================

  if (loading) {
    return (
      <main className="flex h-screen items-center justify-center bg-slate-100">
        <p className="text-slate-500">
          Loading dashboard...
        </p>
      </main>
    );
  }

  // ========================================
  // 7. DASHBOARD UI
  // ========================================

  return (
    <main className="flex h-screen overflow-hidden bg-slate-100">

      {currentUser && <Sidebar user={currentUser} />}

      <ChatList
        users={users}
        conversations={conversations}
        selectedUser={selectedUser}
        onSelectUser={handleSelectUser}
        currentUserId={currentUserId}
      />

      <section className="flex min-w-0 flex-1 flex-col bg-white">

        {openingChat ? (
          <div className="flex flex-1 items-center justify-center text-slate-500">
            Opening conversation...
          </div>
        ) : error ? (
          <div className="flex flex-1 items-center justify-center text-red-500">
            {error}
          </div>
        ) : selectedConversation && selectedUser ? (
          <>
            <ChatHeader
              user={{
                id: selectedUser._id,
                name: `${selectedUser.firstName} ${selectedUser.lastName}`,
                online: false,
                initials: `${selectedUser.firstName.charAt(0)}${selectedUser.lastName.charAt(0)}`.toUpperCase(),
                color: "#334E70",
              }}
            />

            <MessageList
              messages={messages}
              currentUserId={currentUserId}
            />

            <MessageInput onSend={handleSendMessage} />
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-slate-500">
            Select a user to start a conversation!
          </div>
        )}

      </section>
    </main>
  );
};

export default Dashboard;
