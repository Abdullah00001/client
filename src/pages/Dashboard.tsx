import { type FC } from "react";

const Dashboard: FC = () => {
  return (
    <div className="h-full flex items-center justify-center">
      <div className="text-center">
        <div className="mb-4">
          <svg
            className="w-16 h-16 text-zinc-600 mx-auto"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
            />
          </svg>
        </div>
        <h2 className="text-xl font-semibold text-zinc-100 mb-2">
          Welcome to Lite Chat
        </h2>
        <p className="text-zinc-500 max-w-md">
          Select a chat from the sidebar to start messaging, or start a new
          conversation.
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
