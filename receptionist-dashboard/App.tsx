/**
 * Receptionist Dashboard Module Entry Point
 */

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../shared/hooks/useAuth";
import Dashboard from "./pages/Dashboard";
import PatientRegistration from "./pages/PatientRegistration";
import AppointmentScheduler from "./pages/AppointmentScheduler";
import QueueManagement from "./pages/QueueManagement";
import Layout from "./components/Layout";

const ReceptionistDashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || user?.role !== "receptionist") {
    return <Navigate to="/login" replace />;
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/register" element={<PatientRegistration />} />
          <Route path="/appointments" element={<AppointmentScheduler />} />
          <Route path="/queue" element={<QueueManagement />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default ReceptionistDashboard;

