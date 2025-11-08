/**
 * Laboratory Dashboard Module Entry Point
 * Main application component for the laboratory dashboard
 */

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../shared/hooks/useAuth";
import Dashboard from "./pages/Dashboard";
import TestRequests from "./pages/TestRequests";
import TestResults from "./pages/TestResults";
import SampleManagement from "./pages/SampleManagement";
import TestCatalog from "./pages/TestCatalog";
import Layout from "./components/Layout";

const LaboratoryDashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  // Redirect if not authenticated or not a lab technician
  if (!isAuthenticated || user?.role !== "laboratory") {
    return <Navigate to="/login" replace />;
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/requests" element={<TestRequests />} />
          <Route path="/results" element={<TestResults />} />
          <Route path="/samples" element={<SampleManagement />} />
          <Route path="/catalog" element={<TestCatalog />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default LaboratoryDashboard;

