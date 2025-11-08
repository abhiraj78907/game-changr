/**
 * Laboratory Dashboard - Test Catalog Page
 * View available laboratory tests and their details
 */

import React, { useState } from "react";
import { Card, Input, Button } from "../../shared/components";

const TestCatalog: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const tests = [
    {
      id: "1",
      name: "Complete Blood Count (CBC)",
      category: "Hematology",
      duration: "2-4 hours",
      price: "₹500",
    },
    {
      id: "2",
      name: "Liver Function Test (LFT)",
      category: "Biochemistry",
      duration: "4-6 hours",
      price: "₹800",
    },
    {
      id: "3",
      name: "Urine Analysis",
      category: "Urinalysis",
      duration: "1-2 hours",
      price: "₹300",
    },
    {
      id: "4",
      name: "Blood Sugar (Fasting)",
      category: "Biochemistry",
      duration: "2-3 hours",
      price: "₹200",
    },
    {
      id: "5",
      name: "Lipid Profile",
      category: "Biochemistry",
      duration: "4-6 hours",
      price: "₹600",
    },
    {
      id: "6",
      name: "Thyroid Function Test",
      category: "Endocrinology",
      duration: "6-8 hours",
      price: "₹900",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Test Catalog</h1>
        <p className="text-gray-600 mt-2">Browse available laboratory tests</p>
      </div>

      <Card>
        <div className="flex gap-4 mb-6">
          <Input
            placeholder="Search tests by name or category..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1"
          />
          <Button variant="primary">Search</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tests
            .filter(
              (test) =>
                test.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                test.category.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((test) => (
              <div
                key={test.id}
                className="p-4 border border-gray-200 rounded-lg hover:shadow-md transition-shadow"
              >
                <h3 className="font-semibold text-lg mb-2">{test.name}</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Category:</span>
                    <span className="font-semibold">{test.category}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Duration:</span>
                    <span className="font-semibold">{test.duration}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">Price:</span>
                    <span className="font-semibold text-blue-600">{test.price}</span>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="primary" className="flex-1">
                    View Details
                  </Button>
                  <Button size="sm" variant="outline">
                    Add
                  </Button>
                </div>
              </div>
            ))}
        </div>
      </Card>
    </div>
  );
};

export default TestCatalog;

