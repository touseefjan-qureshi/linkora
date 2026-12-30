
export const conversations = [
  {
    id: 1,
    name: "Sarah Johnson",
    message: "Hey! How are you doing?",
    time: "10:42 AM",
    unread: 2,
    online: true,
    initials: "SJ",
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: 2,
    name: "Alex Morgan",
    message: "Let's discuss the project.",
    time: "09:35 AM",
    unread: 0,
    online: true,
    initials: "AM",
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: 3,
    name: "Emily Wilson",
    message: "Thanks for your help!",
    time: "Yesterday",
    unread: 0,
    online: false,
    initials: "EW",
    color: "bg-pink-100 text-pink-700",
  },
  {
    id: 4,
    name: "Development Team",
    message: "David: New update is ready.",
    time: "Yesterday",
    unread: 3,
    online: true,
    initials: "DT",
    color: "bg-emerald-100 text-emerald-700",
  },
];

export const chatMessages = {
  1: [
    {
      id: 1,
      text: "Hey! How are you doing?",
      time: "10:30 AM",
      sender: "other",
    },
    {
      id: 2,
      text: "I'm doing great! How about you?",
      time: "10:32 AM",
      sender: "me",
    },
    {
      id: 3,
      text: "I'm good too. Are we still working on the project today?",
      time: "10:35 AM",
      sender: "other",
    },
    {
      id: 4,
      text: "Yes! Let's review the design.",
      time: "10:38 AM",
      sender: "me",
    },
  ],

  2: [
    {
      id: 5,
      text: "Let's discuss the project.",
      time: "09:35 AM",
      sender: "other",
    },
    {
      id: 6,
      text: "Sure! I'm available.",
      time: "09:40 AM",
      sender: "me",
    },
  ],

  3: [
    {
      id: 7,
      text: "Thanks for your help!",
      time: "Yesterday",
      sender: "other",
    },
  ],

  4: [
    {
      id: 8,
      text: "David: New update is ready.",
      time: "Yesterday",
      sender: "other",
    },
  ],
};
