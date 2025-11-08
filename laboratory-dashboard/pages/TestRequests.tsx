/**
 * Laboratory Dashboard - Test Requests Page
 * View and manage test requests from doctors
 */

import React, { useState } from "react";
import { Card, Button } from "../../shared/components";

const TestRequests: React.FC = () => {
  const [filter, setFilter] = useState<"all" | "pending" | "urgent">("all");

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Test Requests</h1>
          <p className="text-gray-600 mt-2">Manage laboratory test requests</p>
        </div>
        <div className="flex gap-2">
          <Button
            variant={filter === "all" ? "primary" : "outline"}
            size="sm"
            onClick={() => setFilter("all")}
          >
            All
          </Button>
          <Button
            variant={filter === "pending" ? "primary" : "outline"}
            size="sm"
            onClick={() => setFilter("pending")}
          >
            Pending
          </Button>
          <Button
            variant={filter === "urgent" ? "primary" : "outline"}
            size="sm"
            onClick={() => setFilter("urgent")}
          >
            Urgent
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Pending Requests" className="lg:col-span-2">
          <div className="space-y-4">
            {[1, 2, 3, 4, 5].map((item) => (
              <div
                key={item}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="font-semibold text-lg">
                        Blood Test - Complete Blood Count (CBC)
                      </h3>
                      {item === 1 && (
                        <span className="px-2 py-1 bg-red-100 text-red-800 rounded text-xs">
                          Urgent
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                      <div>
                        <p className="text-gray-500">Patient</p>
                        <p className="font-semibold">Rajesh Kumar</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Requested By</p>
                        <p className="font-semibold">Dr. Smith</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Request Date</p>
                        <p className="font-semibold">
                          {new Date().toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-gray-500">Status</p>
                        <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                          Pending
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <Button size="sm" variant="primary">
                      Accept
                    </Button>
                    <Button size="sm" variant="outline">
                      View Details
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default TestRequests;

