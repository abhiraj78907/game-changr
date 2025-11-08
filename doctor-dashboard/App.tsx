/**
 * Doctor Dashboard Module Entry Point
 * Main application component for the doctor dashboard
 */

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../shared/hooks/useAuth";
import Dashboard from "./pages/Dashboard";
import ActiveConsultation from "./pages/ActiveConsultation";
import PatientHistory from "./pages/PatientHistory";
import PrescriptionEditor from "./pages/PrescriptionEditor";
import Layout from "./components/Layout";

const DoctorDashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  // Redirect if not authenticated or not a doctor
  if (!isAuthenticated || user?.role !== "doctor") {
    return <Navigate to="/login" replace />;
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/consultation/:id?" element={<ActiveConsultation />} />
          <Route path="/patient/:id/history" element={<PatientHistory />} />
          <Route path="/prescription/:id?" element={<PrescriptionEditor />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default DoctorDashboard;

