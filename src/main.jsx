import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Signup from "./pages/Signup.jsx";
import Login from './pages/Login.jsx';
import "./styles/main.css";
import CCWDashboard from './pages/Ccw.jsx';
import StudentDashboard from './pages/StudentDashboard.jsx';
import GateDashboard from './pages/Gatedashboard.jsx';
import TestPage from './pages/TestPage.jsx';
import TeacherDashboard from './pages/Teacherdashboard.jsx';
import AdminDashboard from './pages/AdminDashboard.jsx';
import ScoreBoard from './pages/ScoreBoard.jsx';
import ViewResults from './pages/ViewResult.jsx';
import AlreadyAttempted from './pages/AlreadyAttempted.jsx';
import ProtectedRoute from './components/ProtectedRoute';
import PublicRoute from "./components/PublicRoute";
import NotFound from "./pages/NotFound";
import ManageQuestions from './pages/ManageQuestions.jsx';
import MockTestsTable from './pages/MockTestsTable.jsx';
import StudentAnalysis from './pages/StudentAnalysis.jsx';
import StudentProgress from './pages/StudentProgress.jsx';
import ManageUsers from "./pages/ManageUsers.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/signup" replace />} />
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />

        <Route
          path="/signup"
          element={
            <PublicRoute>
              <Signup />
            </PublicRoute>
          }
        />
        <Route
          path="/StudentDashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/CCWDashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <CCWDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/GateDashboard"
          element={
            <ProtectedRoute allowedRole="student">
              <GateDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/test/:mockTestId"
          element={
            <ProtectedRoute allowedRole="student">
              <TestPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/TeacherDashboard"
          element={
            <ProtectedRoute allowedRole="teacher">
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/AdminDashboard"
          element={
            <ProtectedRoute allowedRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

  <Route
          path="/ManageUsers"
          element={
            <ProtectedRoute allowedRole="admin">
              <ManageUsers />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ScoreBoard"
          element={
            <ProtectedRoute allowedRole="student">
              <ScoreBoard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/view-results/:mockTestId"
          element={
            <ProtectedRoute allowedRole="student">
              <ViewResults />
            </ProtectedRoute>
          }
        />

        <Route
          path="/already-attempted"
          element={
            <ProtectedRoute allowedRole="student">
              <AlreadyAttempted />
            </ProtectedRoute>
          }
        />

        <Route
          path="/StudentProgress"
          element={
            <ProtectedRoute allowedRole="student">
              <StudentProgress />
            </ProtectedRoute>
          }
        />

        <Route
          path="/MockTestsTable"
          element={
            <ProtectedRoute allowedRole="teacher">
              <MockTestsTable />
            </ProtectedRoute>
          }
        />

        <Route
          path="/ManageQuestions/:id?"
          element={
            <ProtectedRoute allowedRole="teacher">
              <ManageQuestions />
            </ProtectedRoute>
          }
        />

        <Route
          path="/StudentAnalysis"
          element={
            <ProtectedRoute allowedRole="teacher">
              <StudentAnalysis />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />

      </Routes>
    </BrowserRouter>
  </StrictMode>,
)


