
"use client";

import { useEffect, useState } from "react";

import Sidebar from "./sidebar";
import ChatList from "./ChatList";
import ChatHeader from "./chatHeader";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

type Conversation = {
  _id: string;
  participants: {
    _id: string;
    firstName: string;
    lastName: string;
    email: string;
  }[];
  isGroup: boolean;
  groupName?: string;
};
type DashboardProps = {
  currentUserId: string;
};

const Dashboard = ({ currentUserId }: DashboardProps) => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch conversations from our backend
  useEffect(() => {
    const fetchConversations = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/conversations");

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Failed to load conversations");
        }

        setConversations(data.conversations);

        if (data.conversations.length > 0) {
          setSelectedUser(data.conversations[0]);
        }
      } catch (error) {
        console.error("Fetch Conversations Error:", error);
        setError(
          error instanceof Error
            ? error.message
            : "Something went wrong"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchConversations();
  }, []);

  const handleSendMessage = (text: string) => {
    console.log("Message to send:", text);
    console.log("Selected conversation:", selectedUser?._id);
  };

  if (loading) {
    return (
      <main className="flex h-screen items-center justify-center bg-slate-100">
        <p className="text-slate-500">Loading conversations...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="flex h-screen items-center justify-center bg-slate-100">
        <p className="text-red-500">{error}</p>
      </main>
    );
  }

  return (
    <main className="flex h-screen overflow-hidden bg-slate-100">
      <Sidebar />

      <ChatList
  conversations={conversations}
  selectedUser={selectedUser}
  onSelectUser={setSelectedUser}
  currentUserId={currentUserId}
/>

      <section className="flex min-w-0 flex-1 flex-col bg-white">
        {selectedUser ? (
          <>
            <ChatHeader user={selectedUser} />

            <MessageList messages={[]} />

            <MessageInput onSend={handleSendMessage} />
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center text-slate-500">
            No conversations yet. Start a new conversation!
          </div>
        )}
      </section>
    </main>
  );
};

export default Dashboard;
