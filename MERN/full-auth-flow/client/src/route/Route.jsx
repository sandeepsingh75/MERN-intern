import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";

import UserSkeleton from "../components/scaleton/UserSkeleton";
import MainLayout from "../layout/MainLayout";

import Home from "../pages/Home";
import About from "../pages/About";
import Login from "../pages/Login";
import Register from "../pages/Register";

import ProtectedRoute from "./ProtectedRoute";
import PrivateRoute from "./PrivateRoute";
import Contact from "../pages/Contact";

const User = lazy(() => import("../pages/User"));

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "about",
            element: <About />,
          },
          {
            path: "contact",
            element: <Contact />,
          },
          {
            path: "users",
            element: (
              <Suspense fallback={<UserSkeleton />}>
                <User />
              </Suspense>
            ),
          },
        ],
      },

      // Public Routes
      {
        element:<PrivateRoute />,
        children:[
            {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
        ]
      },
    ],
  },
]);
