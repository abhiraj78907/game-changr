/**
 * Admin Dashboard - Analytics Page
 */

import React from "react";
import { Card } from "../../shared/components";

const Analytics: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
        <p className="text-gray-600 mt-2">View system analytics and metrics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Patient Growth">
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Chart placeholder - Patient growth over time</p>
          </div>
        </Card>

        <Card title="Revenue Trends">
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Chart placeholder - Revenue trends</p>
          </div>
        </Card>

        <Card title="Appointment Statistics">
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Chart placeholder - Appointment statistics</p>
          </div>
        </Card>

        <Card title="User Activity">
          <div className="h-64 flex items-center justify-center bg-gray-50 rounded-lg">
            <p className="text-gray-500">Chart placeholder - User activity</p>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;

