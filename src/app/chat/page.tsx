// 


import Dashboard from "@/components/chat/Dashboard";
import { auth } from "@/./auth";
import { redirect } from "next/navigation";
export const instant = false;

const ChatPage = async () => {
  const session = await auth();

  if (!session?.user?.id) {
    redirect("/login");
  }

  return <Dashboard currentUserId={session.user.id} />;
};

export default ChatPage;
