/**
 * Pharmacy Dashboard - Medicine Search
 */

import React, { useState } from "react";
import { Card, Input, Button } from "../../shared/components";

const MedicineSearch: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Medicine Search</h1>
        <p className="text-gray-600 mt-2">Search and manage medicines</p>
      </div>

      <Card>
        <div className="flex gap-4 mb-6">
          <Input
            placeholder="Search by name, generic name, or barcode..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
          <Button variant="primary">Search</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-lg mb-2">Paracetamol 500mg</h3>
              <p className="text-sm text-gray-600 mb-2">Generic: Acetaminophen</p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Stock: 150 units</p>
                  <p className="font-semibold text-blue-600">₹25.00</p>
                </div>
                <Button size="sm" variant="primary">
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default MedicineSearch;

