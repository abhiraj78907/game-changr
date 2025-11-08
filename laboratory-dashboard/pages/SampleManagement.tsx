/**
 * Laboratory Dashboard - Sample Management Page
 * Track sample collection and storage
 */

import React from "react";
import { Card, Button } from "../../shared/components";

const SampleManagement: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Sample Management</h1>
          <p className="text-gray-600 mt-2">Track sample collection and storage</p>
        </div>
        <Button variant="primary">Collect New Sample</Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Samples Collected Today">
          <div className="space-y-3">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <div>
                  <p className="font-semibold">Sample #{item}</p>
                  <p className="text-sm text-gray-500">
                    Patient: Rajesh Kumar - Blood Sample
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Collected: {new Date().toLocaleTimeString()}
                  </p>
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                  Collected
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card title="Samples in Storage">
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
              >
                <div>
                  <p className="font-semibold">Sample #{item}</p>
                  <p className="text-sm text-gray-500">
                    Storage Location: Refrigerator A-{item}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    Stored: {new Date().toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline">
                    View
                  </Button>
                  <Button size="sm" variant="primary">
                    Process
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Card title="Sample Statistics">
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">24</p>
            <p className="text-sm text-gray-600 mt-1">Collected Today</p>
          </div>
          <div className="text-center p-4 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">18</p>
            <p className="text-sm text-gray-600 mt-1">Processed</p>
          </div>
          <div className="text-center p-4 bg-yellow-50 rounded-lg">
            <p className="text-2xl font-bold text-yellow-600">6</p>
            <p className="text-sm text-gray-600 mt-1">Pending</p>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SampleManagement;

