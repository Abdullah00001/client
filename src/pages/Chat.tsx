"use client";

import { useState, type FC } from "react";
import { useOutletContext } from "react-router-dom";
import type { Chat as ChatType } from "@/components/dashboard/Sidebar";

interface ChatContextType {
  selectedChat: ChatType | null;
}

const Chat: FC = () => {
  const { selectedChat } = useOutletContext<ChatContextType>();
  const messages = selectedChat?.messages || [];
  const [inputValue, setInputValue] = useState("");

  const getAvatarColor = (id: string) => {
    const colors = [
      "from-blue-400 to-blue-600",
      "from-purple-400 to-purple-600",
      "from-green-400 to-green-600",
      "from-orange-400 to-orange-600",
      "from-pink-400 to-pink-600",
      "from-cyan-400 to-cyan-600",
    ];
    const index = parseInt(id) % colors.length;
    return colors[index];
  };

  if (!selectedChat) {
    return (
      <div className="h-full flex items-center justify-center">
        <p className="text-zinc-500">Select a chat to start messaging</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col">
      {/* Chat Header */}
      <div className="p-4 border-b border-zinc-700 flex items-center gap-3">
        {/* Avatar */}
        <div
          className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor(selectedChat.id)} flex items-center justify-center text-zinc-100 font-semibold text-xs`}
        >
          {selectedChat.avatar}
        </div>
        {/* Name */}
        <h2 className="text-lg font-semibold text-zinc-100">
          {selectedChat.name}
        </h2>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 p-4 overflow-y-auto">
        {messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <p className="text-zinc-500">No messages yet</p>
          </div>
        ) : (
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isOwn ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[70%] px-4 py-2 rounded-2xl ${
                    message.isOwn
                      ? "bg-orange-600 text-zinc-100 rounded-br-md"
                      : "bg-zinc-800 text-zinc-100 rounded-bl-md"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                  <p
                    className={`text-xs mt-1 ${
                      message.isOwn ? "text-orange-200" : "text-zinc-500"
                    }`}
                  >
                    {message.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Message Input */}
      <div className="p-4 border-t border-zinc-700">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-4 py-2 bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-100 placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500/20"
          />
          <button className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white font-medium rounded-lg transition-colors">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;
