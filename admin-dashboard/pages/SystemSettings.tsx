/**
 * Admin Dashboard - System Settings
 */

import React from "react";
import { Card, Input, Button } from "../../shared/components";

const SystemSettings: React.FC = () => {
  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
        <p className="text-gray-600 mt-2">Configure system parameters</p>
      </div>

      <Card title="General Settings">
        <form className="space-y-4">
          <Input label="Clinic Name" defaultValue="MedFlare Clinic" />
          <Input label="Address" defaultValue="123 Medical Street" />
          <Input label="Phone" defaultValue="+91 98765 43210" />
          <Input label="Email" type="email" defaultValue="info@medflare.com" />
          <div className="flex gap-4">
            <Button variant="primary">Save Settings</Button>
            <Button variant="outline">Reset</Button>
          </div>
        </form>
      </Card>

      <Card title="Notification Settings">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">Email Notifications</p>
              <p className="text-sm text-gray-500">Receive email alerts</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-semibold">SMS Notifications</p>
              <p className="text-sm text-gray-500">Receive SMS alerts</p>
            </div>
            <input type="checkbox" className="w-5 h-5" />
          </div>
        </div>
      </Card>
    </div>
  );
};

export default SystemSettings;

