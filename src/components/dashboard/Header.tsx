import { useState } from "react";
import { createPortal } from "react-dom";
import {
  Search,
  Bell,
  Settings,
  LogOut,
  User,
  Hash,
  Users,
} from "lucide-react";
import { Input } from "@/components/ui/input";

export default function DashboardHeader() {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchBarRect, setSearchBarRect] = useState<DOMRect | null>(null);
  const [notificationButtonRect, setNotificationButtonRect] =
    useState<DOMRect | null>(null);
  const [avatarButtonRect, setAvatarButtonRect] = useState<DOMRect | null>(
    null,
  );

  // Mock search data
  const searchData = {
    users: [
      {
        id: 1,
        name: "Sarah Johnson",
        email: "sarah@example.com",
        avatar: "SJ",
        status: "online",
      },
      {
        id: 2,
        name: "Mike Chen",
        email: "mike@example.com",
        avatar: "MC",
        status: "away",
      },
      {
        id: 3,
        name: "Emily Davis",
        email: "emily@example.com",
        avatar: "ED",
        status: "offline",
      },
      {
        id: 4,
        name: "Alex Rodriguez",
        email: "alex@example.com",
        avatar: "AR",
        status: "online",
      },
    ],
    channels: [
      { id: 1, name: "general", memberCount: 124, type: "public" },
      { id: 2, name: "random", memberCount: 98, type: "public" },
      { id: 3, name: "dev-team", memberCount: 12, type: "private" },
      { id: 4, name: "marketing", memberCount: 24, type: "public" },
    ],
    messages: [
      {
        id: 1,
        user: "Sarah Johnson",
        content: "Hey, can we schedule a meeting?",
        channel: "general",
        time: "10 min ago",
      },
      {
        id: 2,
        user: "Mike Chen",
        content: "The new feature is ready for testing",
        channel: "dev-team",
        time: "1 hour ago",
      },
      {
        id: 3,
        user: "Emily Davis",
        content: "Great work on the presentation!",
        channel: "marketing",
        time: "2 hours ago",
      },
    ],
  };

  // Filter search results
  const getSearchResults = () => {
    if (!searchQuery.trim()) return null;

    const query = searchQuery.toLowerCase();

    return {
      users: searchData.users.filter(
        (user) =>
          user.name.toLowerCase().includes(query) ||
          user.email.toLowerCase().includes(query),
      ),
      channels: searchData.channels.filter((channel) =>
        channel.name.toLowerCase().includes(query),
      ),
      messages: searchData.messages.filter(
        (message) =>
          message.content.toLowerCase().includes(query) ||
          message.user.toLowerCase().includes(query),
      ),
    };
  };

  const searchResults = getSearchResults();
  const hasResults =
    searchResults &&
    (searchResults.users.length > 0 ||
      searchResults.channels.length > 0 ||
      searchResults.messages.length > 0);

  // Mock notifications
  const notifications = [
    {
      id: 1,
      message: "New message from Sarah",
      time: "2 min ago",
      unread: true,
    },
    {
      id: 2,
      message: "John joined the team chat",
      time: "1 hour ago",
      unread: true,
    },
    {
      id: 3,
      message: "Meeting reminder at 3 PM",
      time: "2 hours ago",
      unread: false,
    },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  const handleSearchFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    const rect = e.target.getBoundingClientRect();
    setSearchBarRect(rect);
    setIsSearchOpen(true);
  };

  return (
    <header className="bg-gray-900/95 backdrop-blur-sm border-b border-gray-800 ">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between gap-6">
          {/* Left Side - Logo and Search */}
          <div className="flex items-center gap-6 flex-1 max-w-3xl">
            {/* Logo */}
            <div className="flex items-center gap-2 flex-shrink-0">
              <img
                src="/messenger.png"
                alt="Lite Chat Logo"
                className="w-8 h-8"
              />
              <span
                className="text-xl text-white font-bold tracking-tight hidden sm:block"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                Lite Chat
              </span>
            </div>

            {/* Search Bar */}
            <div className="relative flex-1 max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none z-10" />
              <Input
                type="text"
                placeholder="Search messages, users, or channels..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (!isSearchOpen && e.target.value) {
                    const rect = e.target.getBoundingClientRect();
                    setSearchBarRect(rect);
                    setIsSearchOpen(true);
                  }
                }}
                onFocus={handleSearchFocus}
                className="pl-10 bg-gray-800/50 border-gray-700 focus:border-orange-500 focus:ring-orange-500/20 text-white placeholder:text-gray-500 h-10"
              />
              {searchQuery && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setIsSearchOpen(false);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 z-10"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              )}
            </div>
          </div>

          {/* Right Side - Notifications and Avatar */}
          <div className="flex items-center gap-3">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setNotificationButtonRect(rect);
                  setIsNotificationOpen(!isNotificationOpen);
                  setIsDropdownOpen(false);
                }}
                className="relative w-10 h-10 rounded-lg bg-gray-800/50 hover:bg-gray-700/50 border border-gray-700 flex items-center justify-center text-gray-400 hover:text-gray-300 transition-colors"
              >
                <Bell className="w-5 h-5" />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-orange-600 rounded-full text-xs font-semibold flex items-center justify-center text-white">
                    {unreadCount}
                  </span>
                )}
              </button>
            </div>

            {/* Avatar Dropdown */}
            <div className="relative">
              <button
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  setAvatarButtonRect(rect);
                  setIsDropdownOpen(!isDropdownOpen);
                  setIsNotificationOpen(false);
                }}
                className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-gray-800/50 transition-colors"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-semibold text-sm">
                  JD
                </div>
                <div className="hidden md:block text-left">
                  <p className="text-sm font-medium text-white">John Doe</p>
                  <p className="text-xs text-gray-400">john@example.com</p>
                </div>
                <svg
                  className={`w-4 h-4 text-gray-400 transition-transform hidden md:block ${
                    isDropdownOpen ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Search Results Portal */}
      {isSearchOpen &&
        searchQuery &&
        searchBarRect &&
        typeof document !== "undefined" &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[9998]"
              onClick={() => setIsSearchOpen(false)}
            />
            <div
              className="fixed bg-gray-900 border border-gray-800 rounded-xl shadow-2xl overflow-hidden z-[9999] max-h-[500px] overflow-y-auto"
              style={{
                top: `${searchBarRect.bottom + 8}px`,
                left: `${searchBarRect.left}px`,
                width: `${searchBarRect.width}px`,
              }}
            >
              {hasResults ? (
                <>
                  {/* Users Section */}
                  {searchResults.users.length > 0 && (
                    <div className="p-2">
                      <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase">
                        Users
                      </div>
                      {searchResults.users.map((user) => (
                        <button
                          key={user.id}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800/50 transition-colors text-left"
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                        >
                          <div className="relative">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-semibold text-sm">
                              {user.avatar}
                            </div>
                            <div
                              className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-gray-900 ${
                                user.status === "online"
                                  ? "bg-green-500"
                                  : user.status === "away"
                                    ? "bg-yellow-500"
                                    : "bg-gray-500"
                              }`}
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {user.name}
                            </p>
                            <p className="text-xs text-gray-400 truncate">
                              {user.email}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Channels Section */}
                  {searchResults.channels.length > 0 && (
                    <div className="p-2 border-t border-gray-800">
                      <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase">
                        Channels
                      </div>
                      {searchResults.channels.map((channel) => (
                        <button
                          key={channel.id}
                          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800/50 transition-colors text-left"
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                        >
                          <div className="w-10 h-10 rounded-lg bg-gray-800 flex items-center justify-center">
                            {channel.type === "private" ? (
                              <Users className="w-5 h-5 text-gray-400" />
                            ) : (
                              <Hash className="w-5 h-5 text-gray-400" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-white truncate">
                              {channel.type === "private" ? "" : "#"}
                              {channel.name}
                            </p>
                            <p className="text-xs text-gray-400">
                              {channel.memberCount} members
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}

                  {/* Messages Section */}
                  {searchResults.messages.length > 0 && (
                    <div className="p-2 border-t border-gray-800">
                      <div className="px-3 py-2 text-xs font-semibold text-gray-400 uppercase">
                        Messages
                      </div>
                      {searchResults.messages.map((message) => (
                        <button
                          key={message.id}
                          className="w-full flex items-start gap-3 px-3 py-2 rounded-lg hover:bg-gray-800/50 transition-colors text-left"
                          onClick={() => {
                            setIsSearchOpen(false);
                            setSearchQuery("");
                          }}
                        >
                          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white font-semibold text-xs flex-shrink-0">
                            {message.user
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="text-sm font-medium text-white">
                                {message.user}
                              </p>
                              <span className="text-xs text-gray-500">
                                in #{message.channel}
                              </span>
                            </div>
                            <p className="text-sm text-gray-400 truncate">
                              {message.content}
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                              {message.time}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <div className="p-8 text-center">
                  <Search className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                  <p className="text-sm text-gray-400">
                    No results found for "{searchQuery}"
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    Try searching for users, channels, or messages
                  </p>
                </div>
              )}
            </div>
          </>,
          document.body,
        )}

      {/* Notification Dropdown Portal */}
      {isNotificationOpen &&
        notificationButtonRect &&
        typeof document !== "undefined" &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[9998]"
              onClick={() => setIsNotificationOpen(false)}
            />
            <div
              className="fixed w-80 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl overflow-hidden z-[9999]"
              style={{
                top: `${notificationButtonRect.bottom + 8}px`,
                right: `${window.innerWidth - notificationButtonRect.right}px`,
              }}
            >
              <div className="p-4 border-b border-gray-800">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold text-white">Notifications</h3>
                  <button className="text-sm text-orange-500 hover:text-orange-400">
                    Mark all read
                  </button>
                </div>
              </div>
              <div className="max-h-96 overflow-y-auto">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    className={`p-4 border-b border-gray-800 hover:bg-gray-800/50 transition-colors cursor-pointer ${
                      notification.unread ? "bg-gray-800/30" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {notification.unread && (
                        <div className="w-2 h-2 bg-orange-500 rounded-full mt-2 flex-shrink-0" />
                      )}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-300">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {notification.time}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-3 border-t border-gray-800">
                <button className="w-full text-center text-sm text-orange-500 hover:text-orange-400 font-medium">
                  View all notifications
                </button>
              </div>
            </div>
          </>,
          document.body,
        )}

      {/* Avatar Dropdown Portal */}
      {isDropdownOpen &&
        avatarButtonRect &&
        typeof document !== "undefined" &&
        createPortal(
          <>
            <div
              className="fixed inset-0 z-[9998]"
              onClick={() => setIsDropdownOpen(false)}
            />
            <div
              className="fixed w-56 bg-gray-900 border border-gray-800 rounded-xl shadow-2xl overflow-hidden z-[9999]"
              style={{
                top: `${avatarButtonRect.bottom + 8}px`,
                right: `${window.innerWidth - avatarButtonRect.right}px`,
              }}
            >
              <div className="p-3 border-b border-gray-800">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-orange-600 flex items-center justify-center text-white font-semibold">
                    JD
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      John Doe
                    </p>
                    <p className="text-xs text-gray-400 truncate">
                      john@example.com
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-2">
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800/50 transition-colors text-left">
                  <User className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300">Profile</span>
                </button>
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-800/50 transition-colors text-left">
                  <Settings className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300">Settings</span>
                </button>
              </div>

              <div className="p-2 border-t border-gray-800">
                <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-red-500/10 transition-colors text-left group">
                  <LogOut className="w-4 h-4 text-gray-400 group-hover:text-red-400" />
                  <span className="text-sm text-gray-300 group-hover:text-red-400">
                    Log out
                  </span>
                </button>
              </div>
            </div>
          </>,
          document.body,
        )}
    </header>
  );
}
