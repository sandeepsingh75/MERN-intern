
import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";

const Header = () => {
  const navigate = useNavigate();

  const [isLoggedin, setIsLoggedin] = useState(
    localStorage.getItem("login") === "true"
  );

  const loggedInHandler = () => {
    setIsLoggedin(true);
    localStorage.setItem("login", "true");
    navigate("/user");
  };

  const logoutHandler = () => {
    setIsLoggedin(false);
    localStorage.removeItem("login");
    navigate("/login");
  };

  const navLinkClass = ({ isActive }) =>
    `text-lg font-bold px-3 py-2 rounded-lg transition duration-300 ${
      isActive
        ? "text-white bg-indigo-600"
        : "text-gray-800 hover:text-indigo-600 hover:bg-indigo-50"
    }`;

  return (
    <div className="w-full h-16 bg-white shadow-lg sticky top-0 z-50 relative flex items-center justify-center">

      {/* Center Navigation Links */}
      <div className="flex items-center justify-center gap-2 pt-2">

        <NavLink to="/" className={navLinkClass}>
          Home
        </NavLink>

        <NavLink to="/contact" className={navLinkClass}>
          Contact
        </NavLink>

        <NavLink to="/about" className={navLinkClass}>
          About
        </NavLink>

        <NavLink to="/users" className={navLinkClass}>
          Users
        </NavLink>

        <NavLink to="/login" className={navLinkClass}>
          Login
        </NavLink>

        <NavLink to="/signup" className={navLinkClass}>
          Sign up
        </NavLink>

      </div>

      {/* Right Side Login / Logout Button */}
      <div className="absolute right-6">

        {!isLoggedin ? (
          <button
            onClick={loggedInHandler}
            className="bg-indigo-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-indigo-700 transition"
          >
            Login
          </button>
        ) : (
          <button
            onClick={logoutHandler}
            className="bg-red-500 text-white px-5 py-2 rounded-lg font-semibold hover:bg-red-600 transition"
          >
            Logout
          </button>
        )}

      </div>

    </div>
  );
};

export default Header;
