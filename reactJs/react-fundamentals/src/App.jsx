
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import MainLayout from "./layout/UI/MainLayout";

import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Users from "./pages/Users";
import ProtectedRoute from "./routes/ProtectedRoute";
import PrivateRoute from "./routes/PrivateRoute";
import Unauthorized from "./pages/Unauthorized";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [

      // Home Route
      {
        path: "/",
        element: <Home />,
      },

      // Public Routes (Only for logged-out users)
      {
        element: <PrivateRoute />,
        children: [
          {
            path: "login",
            element: <Login />,
          },
          {
            path: "signup",
            element: <Register />,
          },
        ],
      },

      // Protected Routes (Only for logged-in users)
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "contact",
            element: <Contact />,
          },
          {
            path: "users",
            element: <Users />,
          },
          {
            path: "about",
            element: <About />,
          },
        ],
      },

      // Unauthorized Route
      {
        path: "unauthorize",
        element: <Unauthorized />,
      },

      // 404 Route
      {
        path: "*",
        element: <h1>404 - Page Not Found</h1>,
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
