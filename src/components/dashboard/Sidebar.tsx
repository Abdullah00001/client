"use client";

export interface Message {
  id: string;
  senderId: string;
  text: string;
  time: string;
  isOwn: boolean;
}

export interface Chat {
  id: string;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
  messages: Message[];
}

interface SidebarProps {
  chats: Chat[];
  totalChats: number;
  onChatSelect: (chatId: string) => void;
  selectedChatId: string | null;
}

export default function Sidebar({
  chats,
  totalChats,
  onChatSelect,
  selectedChatId,
}: SidebarProps) {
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

  return (
    <aside className="w-[320px] border-r border-zinc-700 h-full flex flex-col bg-zinc-900/50">
      {/* Header */}
      <div className="p-4 border-b border-zinc-700">
        <h2 className="text-lg font-semibold text-orange-500">
          Total Chats <span className="text-zinc-100">{totalChats}</span>
        </h2>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        <div className="p-2">
          <div className="space-y-0.5">
            {chats.map((chat) => (
              <button
                key={chat.id}
                onClick={() => onChatSelect(chat.id)}
                className={`w-full flex items-center gap-3 px-2 py-2.5 rounded-lg transition-colors text-left ${
                  selectedChatId === chat.id
                    ? "bg-orange-600/10 border border-orange-600/20"
                    : "hover:bg-zinc-800/50 border border-transparent"
                }`}
              >
                {/* Avatar */}
                <div className="relative flex-shrink-0">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${getAvatarColor(chat.id)} flex items-center justify-center text-zinc-100 font-semibold text-xs`}
                  >
                    {chat.avatar}
                  </div>
                  {chat.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-zinc-900" />
                  )}
                </div>

                {/* Chat Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-0.5">
                    <span
                      className={`text-sm font-medium truncate ${
                        selectedChatId === chat.id
                          ? "text-zinc-100"
                          : "text-zinc-200"
                      }`}
                    >
                      {chat.name}
                    </span>
                    <span className="text-xs text-zinc-500 ml-2 flex-shrink-0">
                      {chat.time}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <p
                      className={`text-xs truncate ${
                        chat.unread > 0
                          ? "text-zinc-300 font-medium"
                          : "text-zinc-500"
                      }`}
                    >
                      {chat.lastMessage}
                    </p>
                    {chat.unread > 0 && (
                      <span className="ml-2 px-1.5 py-0.5 bg-orange-600 text-zinc-100 text-xs font-semibold rounded-full flex-shrink-0 min-w-[20px] text-center">
                        {chat.unread > 9 ? "9+" : chat.unread}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
}
