/**
 * Pharmacy Dashboard - Order Processing
 */

import React from "react";
import { Card, Button } from "../../shared/components";

const OrderProcessing: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Order Processing</h1>
        <p className="text-gray-600 mt-2">Process prescription orders</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card title="Pending Orders" className="lg:col-span-2">
          <div className="space-y-4">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="p-4 border border-gray-200 rounded-lg"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <p className="font-semibold text-lg">Order #{item}</p>
                    <p className="text-sm text-gray-500">Patient: Rajesh Kumar</p>
                    <p className="text-sm text-gray-500">Prescription ID: PR-{item}</p>
                  </div>
                  <span className="px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm">
                    Pending
                  </span>
                </div>
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span>Paracetamol 500mg x 10</span>
                    <span className="font-semibold">₹250</span>
                  </div>
                  <div className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <span>Amoxicillin 250mg x 15</span>
                    <span className="font-semibold">₹375</span>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t">
                  <span className="font-semibold">Total: ₹625</span>
                  <div className="flex gap-2">
                    <Button size="sm" variant="primary">
                      Process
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

        <Card title="Quick Stats">
          <div className="space-y-4">
            <div>
              <p className="text-sm text-gray-500">Today's Orders</p>
              <p className="text-2xl font-bold">18</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Completed</p>
              <p className="text-2xl font-bold text-green-600">12</p>
            </div>
            <div>
              <p className="text-sm text-gray-500">Pending</p>
              <p className="text-2xl font-bold text-yellow-600">6</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default OrderProcessing;

