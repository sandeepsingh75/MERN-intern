import { useMutation, useQueryClient } from "@tanstack/react-query";

import React, { useState } from "react";
import Api from "../api/AxiosInstance";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth0 } from "@auth0/auth0-react";
import { FaGoogle,FaGooglePlusG } from "react-icons/fa";

const Login = () => {
  const { loginWithRedirect, logout, isAuthenticated, user } = useAuth0();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [data, setData] = useState({
    email: "",
    password: "",
  });

  // API Function
  const userLogin = async (data) => {
    const response = await Api.post("/login", data);

    return response.data;
  };

  // Mutation
  const mutation = useMutation({
    mutationFn: userLogin,

    onSuccess: (response) => {
      console.log("Login Success:", response);

      if (response.success) {
        localStorage.setItem("accessToken", response.accessToken);

        queryClient.invalidateQueries({
          queryKey: ["users"],
        });

        navigate("/users");
      }
    },

    onError: (error) => {
      console.log("API Error:", error.response?.data?.message);
    },
  });

  // Submit Handler
  const onSubmitHandler = (e) => {
    e.preventDefault();
    mutation.mutate(data);
  };

  // Change Handler
  const onChangeHandler = (e) => {
    const { name, value } = e.target;

    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: "url('/bg.jpg')" }}
    >
      <div className="w-full max-w-md rounded-2xl border border-white/40 bg-white/20 p-8 shadow-2xl backdrop-blur-xl">
        <h2 className="font-bold text-white text-3xl text-center mb-8">
          Login
        </h2>

        <form
          onSubmit={onSubmitHandler}
          autoComplete="off"
          className="space-y-6"
        >
          <div>
            <label className="block text-md text-white font-semibold mb-2">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={data.email}
              placeholder="Enter the email"
              onChange={onChangeHandler}
              autoComplete="off"
              className="w-full text-white border-b border-white/80 bg-transparent outline-none px-2 py-2 placeholder:text-white"
            />
          </div>

          <div>
            <label className="font-semibold text-md text-white block mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={data.password}
              placeholder="Enter the password"
              onChange={onChangeHandler}
              autoComplete="new-password"
              className="w-full border-b border-white/80 text-white bg-transparent outline-none px-2 py-2 placeholder:text-white"
            />
          </div>

          {/* Error Message */}
          {mutation.isError && (
            <p className="bg-red-100 text-red-700 p-3 rounded-lg">
              {mutation.error?.response?.data?.message ||
                "Something went wrong!"}
            </p>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={mutation.isPending}
            className="w-full bg-white text-gray-900 py-3 font-bold rounded-full hover:bg-purple-200 transition disabled:opacity-50"
          >
            {mutation.isPending ? "Please wait..." : "Login"}
          </button>
        </form>

        <div className="py-5">
          <span className="font-bold">
            If you haven't account,
            <NavLink to="/register" className="text-blue-900">
              Create account
            </NavLink>
          </span>
        </div>
        <div>
          {!isAuthenticated && (<div onClick={()=>loginWithRedirect()} className="bg-blue-500 text-white py-2 px-4 rounded-full hover:bg-blue-600 transition w-full font-bold flex items-center justify-center gap-2 cursor-pointer">
           <FaGooglePlusG  className="fa-solid fa-lg text-red-500"/><button>Login with google </button>
          </div>)}
        </div>
      </div>
    </div>
  );
};

export default Login;
