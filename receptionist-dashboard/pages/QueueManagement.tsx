/**
 * Receptionist Dashboard - Queue Management
 */

import React from "react";
import { Card, Button } from "../../shared/components";

const QueueManagement: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Queue Management</h1>
        <p className="text-gray-600 mt-2">Manage patient queue</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Waiting Queue">
          <div className="space-y-2">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-yellow-50"
              >
                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-yellow-600">#{item}</span>
                  <div>
                    <p className="font-semibold">Patient {item}</p>
                    <p className="text-sm text-gray-500">Waiting since 10:00 AM</p>
                  </div>
                </div>
                <Button size="sm" variant="primary">
                  Call Next
                </Button>
              </div>
            ))}
          </div>
        </Card>

        <Card title="In Consultation">
          <div className="space-y-2">
            {[1, 2].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg bg-green-50"
              >
                <div>
                  <p className="font-semibold">Patient {item}</p>
                  <p className="text-sm text-gray-500">With Dr. Smith</p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  In Progress
                </span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default QueueManagement;

