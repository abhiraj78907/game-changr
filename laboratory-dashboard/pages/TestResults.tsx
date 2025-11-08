/**
 * Laboratory Dashboard - Test Results Page
 * Enter and manage test results
 */

import React, { useState } from "react";
import { Card, Button, Input } from "../../shared/components";

const TestResults: React.FC = () => {
  const [selectedTest, setSelectedTest] = useState<string | null>(null);
  const [results, setResults] = useState<Record<string, string>>({});

  const tests = [
    { id: "1", name: "Blood Test - CBC", patient: "Rajesh Kumar", status: "completed" },
    { id: "2", name: "Urine Analysis", patient: "Priya Sharma", status: "in-progress" },
    { id: "3", name: "Liver Function Test", patient: "Amit Patel", status: "pending" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Test Results</h1>
        <p className="text-gray-600 mt-2">Enter and manage test results</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Test List */}
        <Card title="Tests" className="lg:col-span-1">
          <div className="space-y-2">
            {tests.map((test) => (
              <button
                key={test.id}
                onClick={() => setSelectedTest(test.id)}
                className={`w-full text-left p-4 border rounded-lg transition-colors ${
                  selectedTest === test.id
                    ? "border-blue-500 bg-blue-50"
                    : "border-gray-200 hover:bg-gray-50"
                }`}
              >
                <p className="font-semibold">{test.name}</p>
                <p className="text-sm text-gray-500">{test.patient}</p>
                <span
                  className={`mt-2 inline-block px-2 py-1 rounded text-xs ${
                    test.status === "completed"
                      ? "bg-green-100 text-green-800"
                      : test.status === "in-progress"
                      ? "bg-yellow-100 text-yellow-800"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {test.status}
                </span>
              </button>
            ))}
          </div>
        </Card>

        {/* Result Entry */}
        <Card title="Enter Results" className="lg:col-span-2">
          {selectedTest ? (
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-lg mb-4">
                  {tests.find((t) => t.id === selectedTest)?.name}
                </h3>
                <div className="space-y-4">
                  <Input
                    label="Hemoglobin (g/dL)"
                    type="number"
                    placeholder="12.0 - 16.0"
                    value={results.hemoglobin || ""}
                    onChange={(e) =>
                      setResults({ ...results, hemoglobin: e.target.value })
                    }
                  />
                  <Input
                    label="White Blood Cells (WBC)"
                    type="number"
                    placeholder="4000 - 11000"
                    value={results.wbc || ""}
                    onChange={(e) =>
                      setResults({ ...results, wbc: e.target.value })
                    }
                  />
                  <Input
                    label="Red Blood Cells (RBC)"
                    type="number"
                    placeholder="4.5 - 5.5"
                    value={results.rbc || ""}
                    onChange={(e) =>
                      setResults({ ...results, rbc: e.target.value })
                    }
                  />
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Notes
                    </label>
                    <textarea
                      className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                      placeholder="Enter any additional notes or observations..."
                    />
                  </div>
                  <div className="flex gap-4">
                    <Button variant="primary">Save Results</Button>
                    <Button variant="outline">Print Report</Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <p>Select a test from the list to enter results</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default TestResults;

