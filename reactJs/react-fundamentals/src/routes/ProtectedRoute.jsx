import React, { useEffect } from 'react'
import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import Login from '../pages/Login';

const ProtectedRoute = () => {

  const loggedIn = localStorage.getItem('login');

  return loggedIn === "true"
    ? <Outlet />
    : <Navigate to="/login" replace />;
}

export default ProtectedRoute
