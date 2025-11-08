/**
 * Laboratory Dashboard - Main Dashboard Page
 * Overview of test requests, pending tests, and lab statistics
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
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome, {user?.name}
        </h1>
        <p className="text-gray-600 mt-2">Manage laboratory tests and results</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">18</p>
            <p className="text-gray-600 mt-2">Pending Tests</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">45</p>
            <p className="text-gray-600 mt-2">Completed Today</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">12</p>
            <p className="text-gray-600 mt-2">Samples Collected</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-orange-600">8</p>
            <p className="text-gray-600 mt-2">Urgent Tests</p>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card title="Quick Actions">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/requests">
            <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
              <div className="text-center">
                <p className="font-semibold text-gray-700">View Test Requests</p>
                <p className="text-sm text-gray-500 mt-1">Check pending tests</p>
              </div>
            </button>
          </Link>
          <Link to="/results">
            <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-green-500 hover:bg-green-50 transition-colors">
              <div className="text-center">
                <p className="font-semibold text-gray-700">Enter Test Results</p>
                <p className="text-sm text-gray-500 mt-1">Record test outcomes</p>
              </div>
            </button>
          </Link>
          <Link to="/samples">
            <button className="w-full p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-purple-500 hover:bg-purple-50 transition-colors">
              <div className="text-center">
                <p className="font-semibold text-gray-700">Manage Samples</p>
                <p className="text-sm text-gray-500 mt-1">Track sample collection</p>
              </div>
            </button>
          </Link>
        </div>
      </Card>

      {/* Recent Test Requests */}
      <Card title="Recent Test Requests">
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
            >
              <div>
                <p className="font-semibold">Blood Test - Patient {item}</p>
                <p className="text-sm text-gray-500">
                  Requested by Dr. Smith - 2 hours ago
                </p>
              </div>
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                  Pending
                </span>
                <Button size="sm" variant="primary">
                  Process
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default Dashboard;

