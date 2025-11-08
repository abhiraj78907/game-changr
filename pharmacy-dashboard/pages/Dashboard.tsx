/**
 * Pharmacy Dashboard - Main Dashboard
 */

import React from "react";
import { Card } from "../../shared/components";
import { useAuth } from "../../shared/hooks/useAuth";

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Welcome, {user?.name}</h1>
        <p className="text-gray-600 mt-2">Manage medicines and orders</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-blue-600">1,245</p>
            <p className="text-gray-600 mt-2">Total Medicines</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-red-600">23</p>
            <p className="text-gray-600 mt-2">Low Stock Items</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-green-600">18</p>
            <p className="text-gray-600 mt-2">Pending Orders</p>
          </div>
        </Card>
        <Card>
          <div className="text-center">
            <p className="text-3xl font-bold text-purple-600">₹45,230</p>
            <p className="text-gray-600 mt-2">Today's Revenue</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Recent Orders">
          <div className="space-y-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <div>
                  <p className="font-semibold">Order #{item}</p>
                  <p className="text-sm text-gray-500">Patient Name - 3 medicines</p>
                </div>
                <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                  Processing
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Low Stock Alert">
          <div className="space-y-2">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-4 border border-red-200 rounded-lg bg-red-50"
              >
                <div>
                  <p className="font-semibold">Medicine {item}</p>
                  <p className="text-sm text-red-600">Only 5 units left</p>
                </div>
                <button className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700">
                  Reorder
                </button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

