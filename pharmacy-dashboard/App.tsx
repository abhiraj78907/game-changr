/**
 * Pharmacy Dashboard Module Entry Point
 */

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "../shared/hooks/useAuth";
import Dashboard from "./pages/Dashboard";
import MedicineSearch from "./pages/MedicineSearch";
import InventoryManagement from "./pages/InventoryManagement";
import OrderProcessing from "./pages/OrderProcessing";
import Layout from "./components/Layout";

const PharmacyDashboard: React.FC = () => {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || user?.role !== "pharmacy") {
    return <Navigate to="/login" replace />;
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/search" element={<MedicineSearch />} />
          <Route path="/inventory" element={<InventoryManagement />} />
          <Route path="/orders" element={<OrderProcessing />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
};

export default PharmacyDashboard;

