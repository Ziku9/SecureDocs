import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";
import ProtectedRoute from "./ProtectedRoute";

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

function HomePage() {
  return (
    <div className="card shadow">
      <div className="card-body">
        <h2>SecureDocs</h2>
        <p>Welcome to SecureDocs.</p>
      </div>
    </div>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>

          <Route path="/" element={<HomePage />} />

          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegisterPage />} />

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
