import React from 'react'
import { Navigate, Outlet } from 'react-router-dom'

const PrivateRoute = () => {
    const isLoggedin = localStorage.getItem("login")

 return isLoggedin === "true"
    ? <Navigate to="/users" replace /> :<Outlet />;
}

export default PrivateRoute
