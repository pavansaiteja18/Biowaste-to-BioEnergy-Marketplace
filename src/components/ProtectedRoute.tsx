import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';

const ProtectedRoute: React.FC<{ allowedRoles: string[] }> = ({ allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    // If no user, redirect to login
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    // If user role doesn't match allowed roles, redirect to unauthorized page
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />; // Render child routes
};

export default ProtectedRoute;
