import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, allowedRole }) {

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRole && role !== allowedRole) {

    if (role === "student") {
      return <Navigate to="/studentDashboard" replace />;
    }

    if (role === "teacher") {
      return <Navigate to="/teacherDashboard" replace />;
    }

    if (role === "admin") {
      return <Navigate to="/adminDashboard" replace />;
    }
  }

  return children;
}