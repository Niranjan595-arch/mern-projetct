import React from "react";
import { Navigate } from "react-router-dom";

function AdminRoute({ children }) {
  const token = localStorage.getItem("token");
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;

  if (!token || !user || user.role !== "admin") {
    return <Navigate to="/login" />;
  }

  return children;
}

export default AdminRoute;
