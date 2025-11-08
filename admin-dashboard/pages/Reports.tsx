/**
 * Admin Dashboard - Reports
 */

import React from "react";
import { Card, Button } from "../../shared/components";

const Reports: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Reports</h1>
        <p className="text-gray-600 mt-2">Generate and view system reports</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card title="Daily Report">
          <p className="text-gray-600 mb-4">Generate daily activity report</p>
          <Button variant="primary" className="w-full">Generate</Button>
        </Card>

        <Card title="Monthly Report">
          <p className="text-gray-600 mb-4">Generate monthly statistics report</p>
          <Button variant="primary" className="w-full">Generate</Button>
        </Card>

        <Card title="Patient Report">
          <p className="text-gray-600 mb-4">Generate patient statistics report</p>
          <Button variant="primary" className="w-full">Generate</Button>
        </Card>

        <Card title="Revenue Report">
          <p className="text-gray-600 mb-4">Generate revenue and financial report</p>
          <Button variant="primary" className="w-full">Generate</Button>
        </Card>

        <Card title="Appointment Report">
          <p className="text-gray-600 mb-4">Generate appointment statistics report</p>
          <Button variant="primary" className="w-full">Generate</Button>
        </Card>

        <Card title="Custom Report">
          <p className="text-gray-600 mb-4">Create a custom report</p>
          <Button variant="outline" className="w-full">Create</Button>
        </Card>
      </div>
    </div>
  );
};

export default Reports;

