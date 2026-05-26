import { Navigate, Outlet } from "react-router-dom";
import { useEffect, useState,useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function ProtectedRoute() {
  const {  isAuthenticated } = useContext(AuthContext);


  

  // Loading state
  if (isAuthenticated === null) {
    return <h1>Loading...</h1>;
  }

  // Not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Authenticated
  return <Outlet />;
}

export default ProtectedRoute;