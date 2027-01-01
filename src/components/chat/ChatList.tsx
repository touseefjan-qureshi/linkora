
// "use client";

// import { useState } from "react";
// import { Search, Plus } from "lucide-react";

// type Participant = {
//   _id: string;
//   firstName: string;
//   lastName: string;
//   email: string;
// };

// type Conversation = {
//   _id: string;
//   participants: Participant[];
//   isGroup: boolean;
//   groupName?: string;
// };

// type ChatListProps = {
//   conversations: Conversation[];
//   selectedUser: Conversation | null;
//   onSelectUser: (conversation: Conversation) => void;
//   currentUserId: string;
// };

// const ChatList = ({
//   conversations,
//   selectedUser,
//   onSelectUser,
//   currentUserId,
// }: ChatListProps) => {
//   const [search, setSearch] = useState("");

//   const getConversationName = (conversation: Conversation) => {
//     if (conversation.isGroup) {
//       return conversation.groupName || "Group conversation";
//     }

//     const otherUser = conversation.participants.find(
//       (participant) => participant._id !== currentUserId
//     );

//     return otherUser
//       ? `${otherUser.firstName} ${otherUser.lastName}`
//       : "Unknown user";
//   };

//   const filteredConversations = conversations.filter((conversation) =>
//     getConversationName(conversation)
//       .toLowerCase()
//       .includes(search.toLowerCase())
//   );

//   return (
//     <section className="flex w-full flex-col border-r border-slate-200 bg-white md:w-[340px] lg:w-[360px]">

//       {/* Header */}
//       <div className="border-b border-slate-100 px-5 pb-4 pt-6">
//         <div className="flex items-center justify-between">
//           <div>
//             <h1 className="text-xl font-bold text-[#253247]">
//               Messages
//             </h1>

//             <p className="mt-1 text-xs text-slate-400">
//               Stay connected with everyone
//             </p>
//           </div>

//           <button className="rounded-lg bg-[#253247] p-2.5 text-white transition hover:bg-[#334E70]">
//             <Plus size={18} />
//           </button>
//         </div>

//         {/* Search */}
//         <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-3">
//           <Search size={17} className="text-slate-400" />

//           <input
//             value={search}
//             onChange={(e) => setSearch(e.target.value)}
//             placeholder="Search conversations..."
//             className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
//           />
//         </div>

//         {/* Filters */}
//         <div className="mt-4 flex gap-2">
//           <button className="rounded-lg bg-[#253247] px-4 py-2 text-xs font-medium text-white">
//             All
//           </button>

//           <button className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-medium text-slate-500 hover:bg-slate-200">
//             Unread
//           </button>

//           <button className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-medium text-slate-500 hover:bg-slate-200">
//             Groups
//           </button>
//         </div>
//       </div>

//       {/* Conversation List */}
//       <div className="flex-1 overflow-y-auto p-3">
//         <p className="px-3 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
//           Recent conversations
//         </p>

//         {filteredConversations.map((conversation) => (
//           <div
//             key={conversation._id}
//             onClick={() => onSelectUser(conversation)}
//           >
//             <div
//               className={`cursor-pointer rounded-xl p-3 transition ${
//                 selectedUser?._id === conversation._id
//                   ? "bg-slate-100"
//                   : "hover:bg-slate-50"
//               }`}
//             >
//               <p className="text-sm font-semibold text-[#253247]">
//                 {getConversationName(conversation)}
//               </p>

//               <p className="mt-1 text-xs text-slate-400">
//                 {conversation.isGroup ? "Group conversation" : "Direct message"}
//               </p>
//             </div>
//           </div>
//         ))}

//         {filteredConversations.length === 0 && (
//           <p className="py-8 text-center text-sm text-slate-400">
//             No conversations found.
//           </p>
//         )}
//       </div>
//     </section>
//   );
// };

// export default ChatList;





"use client";

import { useState } from "react";
import { Search, Plus, UserRound } from "lucide-react";

type User = {
  _id: string;
  firstName: string;
  lastName: string;
  email: string;
};

type Conversation = {
  _id: string;
  participants: User[];
  isGroup: boolean;
  groupName?: string;
};

type ChatListProps = {
  users?: User[];
  conversations?: Conversation[];
  selectedUser: User | null;
  onSelectUser: (user: User) => void;
  currentUserId: string;
};

const ChatList = ({
  users = [],
  conversations = [],
  selectedUser,
  onSelectUser,
  currentUserId,
}: ChatListProps) => {
  const [search, setSearch] = useState("");

  // Search users by name or email
  const filteredUsers = users.filter((user) => {
    const fullName = `${user.firstName} ${user.lastName}`;

    return (
      fullName.toLowerCase().includes(search.toLowerCase()) ||
      user.email.toLowerCase().includes(search.toLowerCase())
    );
  });

  // Check whether a private conversation already exists
  const hasConversation = (userId: string) => {
    return conversations.some(
      (conversation) =>
        !conversation.isGroup &&
        conversation.participants.length === 2 &&
        conversation.participants.some(
          (participant) => participant._id === currentUserId
        ) &&
        conversation.participants.some(
          (participant) => participant._id === userId
        )
    );
  };

  return (
    <section className="flex w-full flex-col border-r border-slate-200 bg-white md:w-[340px] lg:w-[360px]">

      {/* Header */}
      <div className="border-b border-slate-100 px-5 pb-4 pt-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-[#253247]">
              Messages
            </h1>

            <p className="mt-1 text-xs text-slate-400">
              Stay connected with everyone
            </p>
          </div>

          <button
            type="button"
            className="rounded-lg bg-[#253247] p-2.5 text-white transition hover:bg-[#334E70]"
          >
            <Plus size={18} />
          </button>
        </div>

        {/* Search */}
        <div className="mt-5 flex items-center gap-2 rounded-xl bg-slate-100 px-3 py-3">
          <Search size={17} className="text-slate-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search users..."
            className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
          />
        </div>

        {/* Filters */}
        <div className="mt-4 flex gap-2">
          <button
            type="button"
            className="rounded-lg bg-[#253247] px-4 py-2 text-xs font-medium text-white"
          >
            All Users
          </button>

          <button
            type="button"
            className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-medium text-slate-500 hover:bg-slate-200"
          >
            Unread
          </button>

          <button
            type="button"
            className="rounded-lg bg-slate-100 px-4 py-2 text-xs font-medium text-slate-500 hover:bg-slate-200"
          >
            Groups
          </button>
        </div>
      </div>

      {/* User List */}
      <div className="flex-1 overflow-y-auto p-3">
        <p className="px-3 py-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
          Registered Users
        </p>

        {filteredUsers.map((user) => {
          const existingChat = hasConversation(user._id);

          return (
            <div
              key={user._id}
              onClick={() => onSelectUser(user)}
              className={`flex cursor-pointer items-center gap-3 rounded-xl p-3 transition ${
                selectedUser?._id === user._id
                  ? "bg-slate-100"
                  : "hover:bg-slate-50"
              }`}
            >
              {/* Avatar */}
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#334E70] text-white">
                <UserRound size={20} />
              </div>

              {/* User Information */}
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-[#253247]">
                  {user.firstName} {user.lastName}
                </p>

                <p className="truncate text-xs text-slate-400">
                  {user.email}
                </p>

                <p className="mt-1 text-[11px] text-slate-400">
                  {existingChat
                    ? "Existing conversation"
                    : "Start a conversation"}
                </p>
              </div>
            </div>
          );
        })}

        {filteredUsers.length === 0 && (
          <p className="py-8 text-center text-sm text-slate-400">
            No users found.
          </p>
        )}
      </div>
    </section>
  );
};

export default ChatList;
