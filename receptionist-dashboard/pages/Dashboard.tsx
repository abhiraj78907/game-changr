/**
 * Receptionist Dashboard - Main Dashboard
 */

import React from "react";
import { Card, Button } from "../../shared/components";
import { useAuth } from "../../shared/hooks/useAuth";
import { Link } from "react-router-dom";

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}</h1>
        <p className="text-gray-600 mt-2">Manage patients and appointments</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">24</p>
            <p className="text-gray-600 mt-2">Today's Appointments</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">8</p>
            <p className="text-gray-600 mt-2">In Queue</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">156</p>
            <p className="text-gray-600 mt-2">Total Patients</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-600">12</p>
            <p className="text-gray-600 mt-2">Pending Registrations</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card title="Quick Actions">
          <div className="space-y-3">
            <Link to="/register">
              <Button variant="primary" className="w-full">
                Register New Patient
              </Button>
            </Link>
            <Link to="/appointments">
              <Button variant="outline" className="w-full">
                Schedule Appointment
              </Button>
            </Link>
            <Link to="/queue">
              <Button variant="outline" className="w-full">
                Manage Queue
              </Button>
            </Link>
          </div>
        </Card>

        <Card title="Today's Schedule">
          <div className="space-y-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-3 border border-gray-200 rounded-lg"
              >
                <div>
                  <p className="font-semibold">Patient {item}</p>
                  <p className="text-sm text-gray-500">10:00 AM - Dr. Smith</p>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded text-xs">
                  Scheduled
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

