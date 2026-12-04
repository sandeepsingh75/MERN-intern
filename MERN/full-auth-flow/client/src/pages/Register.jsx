import React, { useState } from 'react'
import { useMutation } from '@tanstack/react-query';
import Api from '../api/AxiosInstance';
import { NavLink, useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate = useNavigate();
    const [formData, setFormData] = useState({
      name: "",
      email: "",
    password: "",
  });

  const createUser = async (formData) =>{
    const response = await Api.post("/register", formData)
    return response.data;
  }




const mutation = useMutation({
    mutationFn: createUser,
    onSuccess: (data)=>{
      console.log("success");
      alert("User created successfully");
      setFormData({
        name: "",
      email: "",
    password: "",
      })
    },
    onError:(error)=>{
      console.log("Error");
      alert(error.response.data.message || "Something went wrong")
    }
})


  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(formData);
    mutation.mutate(formData);
    // alert("User created successfully");
    navigate("/login")
  };

  return (
   <div className="min-h-screen w-full flex items-center justify-center bg-cover bg-center bg-no-repeat px-4"
      style={{
        backgroundImage: "url('/bg.jpg')",
      }}>

        {/* Login Card */}
        <div className="w-full max-w-md rounded-2xl border border-white/40 bg-white/20 p-8 shadow-2xl backdrop-blur-xl">

        <h2 className="mb-8 text-center text-3xl font-bold text-white">
          Register
        </h2>

        <form onSubmit={handleSubmit} autoComplete='off' className="space-y-6">

          {/* Name */}
          <div>
            <label className="mb-2 block text-md font-semibold text-white">
              Name
            </label>

            <input
              type="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              required
              autoComplete='off'
              className="w-full border-b border-white/80 bg-transparent px-2 py-2 text-white outline-none placeholder:text-white/60 focus:border-white"
            />  
          </div>
          {/* Email */}
          <div>
            <label className="mb-2 block text-md font-semibold text-white">
              Email
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
              autoComplete="off"
              className="w-full border-b border-white/80 bg-transparent px-2 py-2 text-white outline-none placeholder:text-white/60 focus:border-white"
            />  
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-md font-semibold text-white">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
              autoComplete="new-password"
              className="w-full border-b border-white/80 bg-transparent px-2 py-2 text-white outline-none placeholder:text-white/60 focus:border-white"
            />
          </div>

          {/* Remember Me */}
          {/* <div className="flex items-center justify-between gap-2 text-sm text-white">

            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                className="accent-purple-600"
              />
              Remember Me
            </label>

            <a href="#" className="font-semibold hover:underline">
              Forgot Password?
            </a>

          </div> */}

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-full bg-white py-3 font-bold text-gray-900 transition hover:bg-purple-200 hover:shadow-lg outline-none active:bg-purple-300"
          >
            Register
          </button>

        </form>
        <div className="py-5">
        <span className="font-bold my-3 py-3">if you have already account, <NavLink to="/login" className="text-blue-900">Login</NavLink></span>
        </div>

        </div>

   </div>
  )
}

export default Register
