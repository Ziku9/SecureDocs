import { BrowserRouter, Navigate, Routes, Route, Link } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";
import { useAuth } from "../context/AuthContext";

import LoginPage from "../pages/auth/LoginPage";
import RegisterPage from "../pages/auth/RegisterPage";
import DashboardPage from "../pages/dashboard/DashboardPage";
import DocumentsPage from "../pages/documents/DocumentsPage";
import ProfilePage from "../pages/profile/ProfilePage";

import SecurityLabsPage from "../pages/labs/SecurityLabsPage";
import GetNumericLab from "../pages/labs/get-numeric/GetNumericLab";
import GetUuidLab from "../pages/labs/get-uuid/GetUuidLab";
import PostNumericLab from "../pages/labs/post-numeric/PostNumericLab";
import PostUuidLab from "../pages/labs/post-uuid/PostUuidLab";

import { FaShieldAlt, FaFlask, FaUserLock, FaFileAlt } from "react-icons/fa";

function HomePage() {
  return (
    <div className="container py-4">
      {/* Hero Section */}
      <div className="card shadow-sm border-0 bg-dark text-white p-4 p-md-5 mb-5 rounded-4 overflow-hidden position-relative">
        <div className="position-relative z-1 col-lg-8">
          <div className="d-inline-flex align-items-center gap-2 px-3 py-1 bg-primary bg-opacity-25 text-primary rounded-pill mb-3 border border-primary border-opacity-25">
            <FaShieldAlt />
            <span className="small fw-bold">IDOR Vulnerability Training Platform</span>
          </div>
          <h1 className="display-4 fw-bold mb-3">Welcome to SecureDocs</h1>
          <p className="lead text-light text-opacity-75 mb-4">
            Practice identifying, testing, and fixing Insecure Direct Object Reference (IDOR) vulnerabilities across GET and POST endpoints in an interactive web application.
          </p>
          <div className="d-flex flex-wrap gap-3">
            <Link to="/register" className="btn btn-primary btn-lg px-4 fw-semibold">
              Get Started
            </Link>
            <Link to="/login" className="btn btn-outline-light btn-lg px-4 fw-semibold">
              Sign In
            </Link>
          </div>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 p-3">
            <div className="card-body">
              <div className="text-primary fs-2 mb-3">
                <FaFlask />
              </div>
              <h5 className="fw-bold">Interactive Security Labs</h5>
              <p className="text-muted">
                Hands-on training scenarios for GET & POST IDOR vulnerabilities using integer IDs and UUIDs.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 p-3">
            <div className="card-body">
              <div className="text-success fs-2 mb-3">
                <FaFileAlt />
              </div>
              <h5 className="fw-bold">Document Management</h5>
              <p className="text-muted">
                Manage, create, and inspect system documents with full ownership reference details.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100 p-3">
            <div className="card-body">
              <div className="text-warning fs-2 mb-3">
                <FaUserLock />
              </div>
              <h5 className="fw-bold">Role & Identifier Insights</h5>
              <p className="text-muted">
                Inspect user credentials, numeric IDs, and UUIDs to simulate multi-user attack vectors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LandingRoute() {
  const { isAuthenticated } = useAuth();

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <HomePage />;
}
export default function AppRouter() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<LandingRoute />} />

          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <RegisterPage />
              </PublicRoute>
            }
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/documents"
            element={
              <ProtectedRoute>
                <DocumentsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/labs"
            element={
              <ProtectedRoute>
                <SecurityLabsPage />
              </ProtectedRoute>
            }
          />

          <Route
            path="/labs/get-numeric"
            element={
              <ProtectedRoute>
                <GetNumericLab />
              </ProtectedRoute>
            }
          />

          <Route
            path="/labs/get-uuid"
            element={
              <ProtectedRoute>
                <GetUuidLab />
              </ProtectedRoute>
            }
          />

          <Route
            path="/labs/post-numeric"
            element={
              <ProtectedRoute>
                <PostNumericLab />
              </ProtectedRoute>
            }
          />

          <Route
            path="/labs/post-uuid"
            element={
              <ProtectedRoute>
                <PostUuidLab />
              </ProtectedRoute>
            }
          />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

