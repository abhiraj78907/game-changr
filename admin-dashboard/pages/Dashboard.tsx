/**
 * Admin Dashboard - Main Dashboard
 */

import React from "react";
import { Card } from "../../shared/components";
import { useAuth } from "../../shared/hooks/useAuth";

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome, {user?.name}</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">1,245</p>
            <p className="text-gray-600 mt-2">Total Patients</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">24</p>
            <p className="text-gray-600 mt-2">Active Doctors</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">₹2,45,230</p>
            <p className="text-gray-600 mt-2">Monthly Revenue</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-600">156</p>
            <p className="text-gray-600 mt-2">Today's Appointments</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="System Health">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span>Server Status</span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                Online
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>Database</span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                Connected
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>API Status</span>
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                Operational
              </span>
            </div>
          </div>
        </Card>

        <Card title="Recent Activities">
          <div className="space-y-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
              >
                <div>
                  <p className="text-sm font-semibold">Activity {item}</p>
                  <p className="text-xs text-gray-500">2 hours ago</p>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                  Info
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

