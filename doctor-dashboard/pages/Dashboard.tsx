/**
 * Doctor Dashboard - Main Dashboard Page
 * Overview of consultations, appointments, and patient statistics
 */

import React from "react";
import { Card } from "../../shared/components";
import { useAuth } from "../../shared/hooks/useAuth";

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome, Dr. {user?.name}
        </h1>
        <p className="text-gray-600 mt-2">Manage your consultations and patients</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">12</p>
            <p className="text-gray-600 mt-2">Today's Appointments</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">3</p>
            <p className="text-gray-600 mt-2">Active Consultations</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">45</p>
            <p className="text-gray-600 mt-2">This Month</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-600">8</p>
            <p className="text-gray-600 mt-2">Pending Prescriptions</p>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <div className="text-center">
              <p className="font-semibold text-gray-700">Start New Consultation</p>
              <p className="text-sm text-gray-500 mt-1">Begin a patient consultation</p>
            </div>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors">
            <div className="text-center">
              <p className="font-semibold text-gray-700">View Patient History</p>
              <p className="text-sm text-gray-500 mt-1">Access medical records</p>
            </div>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors">
            <div className="text-center">
              <p className="font-semibold text-gray-700">Create Prescription</p>
              <p className="text-sm text-gray-500 mt-1">Write new prescription</p>
            </div>
          </button>
        </div>
      </Card>

      {/* Recent Consultations */}
      <Card title="Recent Consultations">
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="font-semibold">Rajesh Kumar</p>
              <p className="text-sm text-gray-500">Fever, Headache - 2 hours ago</p>
            </div>
            <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
              Completed
            </span>
          </div>
          <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
            <div>
              <p className="font-semibold">Priya Sharma</p>
              <p className="text-sm text-gray-500">Cough, Cold - 4 hours ago</p>
            </div>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
              In Progress
            </span>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;

