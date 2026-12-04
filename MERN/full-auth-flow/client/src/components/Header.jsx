
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import Api from "../api/axiosInstance";
import { useAuth0 } from "@auth0/auth0-react";

const Header = () => {
  const { loginWithRedirect, logout, isAuthenticated, user} = useAuth0();
  const navigate = useNavigate();
  const location = useLocation();

  const [token, setToken] = useState(
    localStorage.getItem("accessToken")
  );

  // Update token whenever route changes
  useEffect(() => {
    const accessToken = localStorage.getItem("accessToken");
    setToken(accessToken);
  }, [location.pathname]);

  // Logout
  const logoutHandler = async () => {
    console.log("logout clicked")
    try{
      await Api.post("/logout");
      localStorage.removeItem("accessToken");
      setToken(null);
      navigate("/login", { replace: true });
    }catch(error){
       console.log(
        error.response?.data?.message || error.message
      );
    }
  };

  // Login
  const loginBtnHandler = () => {
    navigate("/login");
  };

  const auth0LogoutHandler = () =>{
    logout();
    navigate("/login", { replace: true });
  }

  return (
    <div className="flex justify-between items-center p-3 bg-blue-200 h-[10vh] font-bold shadow-3xl">

      <div className="text-3xl">Logo</div>

      <div>
        <ul className="flex text-xl">
          <li className="mx-2">
            <NavLink to="/">Home</NavLink>
          </li>

          <li className="mx-2">
            <NavLink to="/about">About</NavLink>
          </li>

          <li className="mx-2">
            <NavLink to="/contact">Contact</NavLink>
          </li>

          {token && (
            <li className="mx-2">
              <NavLink to="/users">Users</NavLink>
            </li>
          )}

          {!token && (
            <>
              <li className="mx-2">
                <NavLink to="/login">Login</NavLink>
              </li>

              <li className="mx-2">
                <NavLink to="/register">Register</NavLink>
              </li>
            </>
          )}
        </ul>
      </div>
{isAuthenticated && (
  <div className="flex ">
  <h2 className="mx-2 font-bold text-xl">{user.name}</h2>
  <button onClick={auth0LogoutHandler} className="bg-red-500 text-white py-1 px-3 rounded-2xl">Logout</button>
  </div>
)}

      {!isAuthenticated && (
      <div className="text-lg">
        
        {!token ? (
          <button
            className="bg-blue-500 text-white mx-2 py-1 px-3 rounded-2xl"
            onClick={loginBtnHandler}
          >
            Login
          </button>
        ) : (
          <button
            onClick={logoutHandler}
            className="bg-red-500 text-white py-1 px-3 rounded-2xl"
          >
            Logout
          </button>
        )}
        
      </div>
)}
    </div>
  );
};

export default Header;
