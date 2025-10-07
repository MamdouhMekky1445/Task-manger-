// routes/PrivateRoute.jsx
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = ({ allowedRoles = [] }) => {
  // Replace with your real auth (context/store)
  const user = { isAuthenticated: true, role: "admin" };

  if (!user.isAuthenticated)
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  return allowedRoles.includes(user.role) ? (
    <Outlet />
  ) : (
    <Navigate
      to="/"
      replace
    />
  );
};

export default PrivateRoute;
