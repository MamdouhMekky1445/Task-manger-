// src/routes/PrivateRoutes.jsx
import { Outlet, Navigate, useLocation } from "react-router-dom";

const PrivateRoutes = ({ allowedRoles = [] }) => {
  const location = useLocation();

  // TODO: replace with your real auth (context / Redux).
  // Example: read a user object from localStorage
  const user = JSON.parse(localStorage.getItem("user") || "null"); // { role: "admin", ... }

  if (!user) {
    // not logged in → go to login
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  if (allowedRoles.length && !allowedRoles.includes(user.role)) {
    // logged in but wrong role
    return (
      <Navigate
        to="/unauthorized"
        replace
      />
    );
  }

  // allowed → render the nested routes
  return <Outlet />;
};

export default PrivateRoutes;
