"use client";

import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import DashboardHeader from "@/components/dashboard/Header";
// import Sidebar, { type Chat, type Message } from "@/components/dashboard/Sidebar";
import Sidebar, { type Chat } from "@/components/dashboard/Sidebar";

// Mock chat data with messages embedded in each chat
const mockChats: Chat[] = [
  {
    id: "1",
    name: "John Doe",
    avatar: "JD",
    lastMessage: "Hey, how are you?",
    time: "2m",
    unread: 2,
    online: true,
    messages: [
      {
        id: "1",
        senderId: "1",
        text: "Hey there!",
        time: "10:30 AM",
        isOwn: false,
      },
      {
        id: "2",
        senderId: "me",
        text: "Hi John! How are you?",
        time: "10:31 AM",
        isOwn: true,
      },
      {
        id: "3",
        senderId: "1",
        text: "I'm doing great, thanks for asking!",
        time: "10:32 AM",
        isOwn: false,
      },
      {
        id: "4",
        senderId: "me",
        text: "That's awesome to hear!",
        time: "10:33 AM",
        isOwn: true,
      },
      {
        id: "5",
        senderId: "1",
        text: "Hey, how are you?",
        time: "10:35 AM",
        isOwn: false,
      },
    ],
  },
  {
    id: "2",
    name: "Jane Smith",
    avatar: "JS",
    lastMessage: "The meeting is at 3pm",
    time: "15m",
    unread: 0,
    online: true,
    messages: [
      {
        id: "1",
        senderId: "2",
        text: "Hi! Don't forget about our meeting",
        time: "9:00 AM",
        isOwn: false,
      },
      {
        id: "2",
        senderId: "me",
        text: "Yes, I remember. What time again?",
        time: "9:05 AM",
        isOwn: true,
      },
      {
        id: "3",
        senderId: "2",
        text: "The meeting is at 3pm",
        time: "9:06 AM",
        isOwn: false,
      },
    ],
  },
  {
    id: "3",
    name: "Mike Johnson",
    avatar: "MJ",
    lastMessage: "Thanks for your help!",
    time: "1h",
    unread: 5,
    online: false,
    messages: [
      {
        id: "1",
        senderId: "me",
        text: "Here are the documents you requested",
        time: "Yesterday",
        isOwn: true,
      },
      {
        id: "2",
        senderId: "3",
        text: "Perfect! Let me review them",
        time: "Yesterday",
        isOwn: false,
      },
      {
        id: "3",
        senderId: "3",
        text: "These look great!",
        time: "Yesterday",
        isOwn: false,
      },
      {
        id: "4",
        senderId: "me",
        text: "Glad I could help!",
        time: "Yesterday",
        isOwn: true,
      },
      {
        id: "5",
        senderId: "3",
        text: "Thanks for your help!",
        time: "1h ago",
        isOwn: false,
      },
    ],
  },
  {
    id: "4",
    name: "Sarah Williams",
    avatar: "SW",
    lastMessage: "Can you send the files?",
    time: "2h",
    unread: 0,
    online: true,
    messages: [
      {
        id: "1",
        senderId: "4",
        text: "Hey, do you have the project files?",
        time: "2h ago",
        isOwn: false,
      },
      {
        id: "2",
        senderId: "me",
        text: "Which ones do you need?",
        time: "2h ago",
        isOwn: true,
      },
      {
        id: "3",
        senderId: "4",
        text: "Can you send the files?",
        time: "2h ago",
        isOwn: false,
      },
    ],
  },
  {
    id: "5",
    name: "David Brown",
    avatar: "DB",
    lastMessage: "Let me check and get back",
    time: "3h",
    unread: 1,
    online: false,
    messages: [
      {
        id: "1",
        senderId: "me",
        text: "Did you get a chance to look at the proposal?",
        time: "3h ago",
        isOwn: true,
      },
      {
        id: "2",
        senderId: "5",
        text: "Let me check and get back",
        time: "3h ago",
        isOwn: false,
      },
    ],
  },
];

// const mockMessages: { [key: string]: Message[] } = {
//   "1": [
//     {
//       id: "1",
//       senderId: "1",
//       text: "Hey there!",
//       time: "10:30 AM",
//       isOwn: false,
//     },
//     {
//       id: "2",
//       senderId: "me",
//       text: "Hi John! How are you?",
//       time: "10:31 AM",
//       isOwn: true,
//     },
//     {
//       id: "3",
//       senderId: "1",
//       text: "I'm doing great, thanks for asking!",
//       time: "10:32 AM",
//       isOwn: false,
//     },
//     {
//       id: "4",
//       senderId: "me",
//       text: "That's awesome to hear!",
//       time: "10:33 AM",
//       isOwn: true,
//     },
//     {
//       id: "5",
//       senderId: "1",
//       text: "Hey, how are you?",
//       time: "10:35 AM",
//       isOwn: false,
//     },
//   ],
//   "2": [
//     {
//       id: "1",
//       senderId: "2",
//       text: "Hi! Don't forget about our meeting",
//       time: "9:00 AM",
//       isOwn: false,
//     },
//     {
//       id: "2",
//       senderId: "me",
//       text: "Yes, I remember. What time again?",
//       time: "9:05 AM",
//       isOwn: true,
//     },
//     {
//       id: "3",
//       senderId: "2",
//       text: "The meeting is at 3pm",
//       time: "9:06 AM",
//       isOwn: false,
//     },
//   ],
//   "3": [
//     {
//       id: "1",
//       senderId: "me",
//       text: "Here are the documents you requested",
//       time: "Yesterday",
//       isOwn: true,
//     },
//     {
//       id: "2",
//       senderId: "3",
//       text: "Perfect! Let me review them",
//       time: "Yesterday",
//       isOwn: false,
//     },
//     {
//       id: "3",
//       senderId: "3",
//       text: "These look great!",
//       time: "Yesterday",
//       isOwn: false,
//     },
//     {
//       id: "4",
//       senderId: "me",
//       text: "Glad I could help!",
//       time: "Yesterday",
//       isOwn: true,
//     },
//     {
//       id: "5",
//       senderId: "3",
//       text: "Thanks for your help!",
//       time: "1h ago",
//       isOwn: false,
//     },
//   ],
//   "4": [
//     {
//       id: "1",
//       senderId: "4",
//       text: "Hey, do you have the project files?",
//       time: "2h ago",
//       isOwn: false,
//     },
//     {
//       id: "2",
//       senderId: "me",
//       text: "Which ones do you need?",
//       time: "2h ago",
//       isOwn: true,
//     },
//     {
//       id: "3",
//       senderId: "4",
//       text: "Can you send the files?",
//       time: "2h ago",
//       isOwn: false,
//     },
//   ],
//   "5": [
//     {
//       id: "1",
//       senderId: "me",
//       text: "Did you get a chance to look at the proposal?",
//       time: "3h ago",
//       isOwn: true,
//     },
//     {
//       id: "2",
//       senderId: "5",
//       text: "Let me check and get back",
//       time: "3h ago",
//       isOwn: false,
//     },
//   ],
// };

export default function Main() {
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);
  const navigate = useNavigate();
  // const messages = selectedChatId ? mockMessages[selectedChatId] : [];

  const handleChatSelect = (chatId: string) => {
    setSelectedChatId(chatId);
    navigate(`/chats/${chatId}`);
  };

  const selectedChat =
    mockChats.find((chat) => chat.id === selectedChatId) || null;

  return (
    <div className="bg-gray-900/95 backdrop-blur-sm min-h-screen min-w-full">
      {/* Header */}
      <DashboardHeader />

      {/* Main Layout: Sidebar + Content */}
      <div className="flex h-[calc(100vh-83px)]">
        {/* Sidebar */}
        <Sidebar
          chats={mockChats}
          totalChats={mockChats.length}
          onChatSelect={handleChatSelect}
          selectedChatId={selectedChatId}
        />

        {/* Main Content Area with rounded corners */}
        <main className="flex-1 p-4">
          <div className="h-full w-full rounded-2xl border border-zinc-700 bg-zinc-900/50 overflow-hidden">
            {/* Your content goes here */}
            <Outlet context={{ selectedChat }} />
          </div>
        </main>
      </div>
    </div>
  );
}
