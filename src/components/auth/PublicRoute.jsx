import React, { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import useAuthStore from "../../store/authStore";

const PublicRoute = ({ children }) => {
  const location = useLocation();
  const { user, isAuthenticated, isLoading } = useAuthStore();

  // If user is authenticated, redirect to profile or dashboard
  if (isAuthenticated && user) {
    // If coming from login/register page, redirect to profile
    if (location.pathname === "/login" || location.pathname === "/register") {
      return <Navigate to="/admin/services" replace />;
    }
    // Otherwise, redirect to dashboard
    return <Navigate to="/admin/services" replace />;
  }

  // If not authenticated and not loading, render the public route
  if (!isLoading) {
    return children ? children : <Outlet />;
  }

  // While loading, render nothing or a spinner
  return null;
};

export default PublicRoute;
