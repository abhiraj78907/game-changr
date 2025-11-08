/**
 * Root Application Component
 * Main entry point with role-based routing and lazy loading
 */

import React, { Suspense, lazy } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../shared/hooks/useAuth";

// Lazy load dashboard modules
const DoctorDashboard = lazy(() => import("../doctor-dashboard/App"));
const ReceptionistDashboard = lazy(() => import("../receptionist-dashboard/App"));
const PharmacyDashboard = lazy(() => import("../pharmacy-dashboard/App"));
const AdminDashboard = lazy(() => import("../admin-dashboard/App"));
const LaboratoryDashboard = lazy(() => import("../laboratory-dashboard/App"));

// Loading component
const LoadingSpinner: React.FC = () => (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
      <p className="mt-4 text-gray-600">Loading dashboard...</p>
    </div>
  </div>
);

// Login page component (placeholder)
const LoginPage: React.FC = () => {
  const { login } = useAuth();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    // For demo, set role based on email
    const roleMap: Record<string, "doctor" | "receptionist" | "pharmacy" | "admin" | "laboratory"> = {
      doctor: "doctor",
      receptionist: "receptionist",
      pharmacy: "pharmacy",
      admin: "admin",
      laboratory: "laboratory",
      lab: "laboratory",
    };
    const role = roleMap[email.toLowerCase().split("@")[0]] || "doctor";
    
    await login(email, password);
    // After login, user will be redirected based on role
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white rounded-lg shadow-md p-8">
        <h1 className="text-2xl font-bold text-center text-gray-900 mb-6">
          MedFlare Login
        </h1>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="doctor@medflare.com"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Try: doctor, receptionist, pharmacy, admin, or laboratory
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

// Role-based route component
const RoleBasedRoute: React.FC<{ children: React.ReactNode; allowedRoles: string[] }> = ({
  children,
  allowedRoles,
}) => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
};

// Main App component
const App: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  return (
    <BrowserRouter>
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Public routes */}
          <Route
            path="/login"
            element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />}
          />
          <Route
            path="/unauthorized"
            element={
              <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-2xl font-bold text-gray-900">Unauthorized</h1>
                  <p className="text-gray-600 mt-2">
                    You don't have permission to access this page.
                  </p>
                </div>
              </div>
            }
          />

          {/* Role-based dashboard routes */}
          <Route
            path="/doctor/*"
            element={
              <RoleBasedRoute allowedRoles={["doctor"]}>
                <DoctorDashboard />
              </RoleBasedRoute>
            }
          />
          <Route
            path="/receptionist/*"
            element={
              <RoleBasedRoute allowedRoles={["receptionist"]}>
                <ReceptionistDashboard />
              </RoleBasedRoute>
            }
          />
          <Route
            path="/pharmacy/*"
            element={
              <RoleBasedRoute allowedRoles={["pharmacy"]}>
                <PharmacyDashboard />
              </RoleBasedRoute>
            }
          />
          <Route
            path="/admin/*"
            element={
              <RoleBasedRoute allowedRoles={["admin"]}>
                <AdminDashboard />
              </RoleBasedRoute>
            }
          />
          <Route
            path="/laboratory/*"
            element={
              <RoleBasedRoute allowedRoles={["laboratory"]}>
                <LaboratoryDashboard />
              </RoleBasedRoute>
            }
          />

          {/* Root redirect based on role */}
          <Route
            path="/"
            element={
              isAuthenticated && user ? (
                <Navigate
                  to={`/${user.role}`}
                  replace
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="min-h-screen flex items-center justify-center">
                <div className="text-center">
                  <h1 className="text-2xl font-bold text-gray-900">404 - Page Not Found</h1>
                  <p className="text-gray-600 mt-2">The page you're looking for doesn't exist.</p>
                </div>
              </div>
            }
          />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
};

export default App;

