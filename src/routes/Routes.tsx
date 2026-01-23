import { createBrowserRouter } from "react-router-dom";
import Home from "@/pages/Home";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import Dashboard from "@/pages/Dashboard";
import Main from "@/layouts/Main";
import Chat from "@/pages/Chat";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/chats",
    element: <Main />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: ":chatid",
        element: <Chat />,
      },
    ],
  },
]);

export default router;
