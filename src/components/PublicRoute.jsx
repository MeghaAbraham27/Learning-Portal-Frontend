import { Navigate } from "react-router-dom";

export default function PublicRoute({ children }) {

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  if (token) {

    if (role === "student") {
      return <Navigate to="/StudentDashboard" replace />;
    }

    if (role === "teacher") {
      return <Navigate to="/TeacherDashboard" replace />;
    }

    if (role === "admin") {
      return <Navigate to="/AdminDashboard" replace />;
    }

  }

  return children;
}