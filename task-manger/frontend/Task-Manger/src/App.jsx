// App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageTasks from "./pages/Admin/ManageTasks";
import CreateTask from "./pages/Admin/CreateTask";
import ManageUsers from "./pages/Admin/ManageUsers";
import Login from "./pages/Auth/Login";
import SignUp from "./pages/Auth/SignUp";
import PrivateRoutes from "./routes/PrivateRoutes";
import UserDashboard from "./pages/User/UserDashboard";
import MyTasks from "./pages/User/MyTasks";
import ViewTaskDetails from "./pages/User/ViewTaskDetails";

const App = () => {
  return (
    <div>
      <Router>
        <Routes>
          {/* {Public Routes} */}
          <Route
            path="/login"
            element={<Login />}
          />
          <Route
            path="/signUp"
            element={<SignUp />}
          />

          {/* Admin Routes */}
          <Route element={<PrivateRoutes allowedRoles={["admin"]} />}>
            <Route
              path="/admin/dashboard"
              element={<AdminDashboard />}
            />
            <Route
              path="/admin/tasks"
              element={<ManageTasks />}
            />
            <Route
              path="/admin/create-task"
              element={<CreateTask />}
            />
            <Route
              path="/admin/users"
              element={<ManageUsers />}
            />
          </Route>

          {/* User Routes */}
          <Route element={<PrivateRoutes allowedRoles={["user"]} />}>
            <Route
              path="/user/dashboard"
              element={<UserDashboard />}
            />
            <Route
              path="/user/my-tasks"
              element={<MyTasks />}
            />
            <Route
              path="/user/task-details/:id"
              element={<ViewTaskDetails />}
            />
          </Route>
        </Routes>
      </Router>
    </div>
  );
};

export default App;
