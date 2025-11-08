/**
 * Doctor Dashboard - Patient History Page
 * View patient's medical history and past consultations
 */

import React from "react";
import { useParams } from "react-router-dom";
import { Card } from "../../shared/components";

const PatientHistory: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Patient History</h1>
        <p className="text-gray-600 mt-2">Patient ID: {id}</p>
      </div>

      <Card title="Patient Information">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-gray-500">Name</p>
            <p className="font-semibold">Rajesh Kumar</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Age</p>
            <p className="font-semibold">35 years</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Gender</p>
            <p className="font-semibold">Male</p>
          </div>
          <div>
            <p className="text-sm text-gray-500">Phone</p>
            <p className="font-semibold">+91 98765 43210</p>
          </div>
        </div>
      </Card>

      <Card title="Medical History">
        <div className="space-y-4">
          {[1, 2, 3].map((item) => (
            <div
              key={item}
              className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-4 mb-2">
                    <p className="font-semibold text-gray-900">
                      Consultation #{item}
                    </p>
                    <span className="text-sm text-gray-500">
                      {new Date().toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Diagnosis:</strong> Viral Fever
                  </p>
                  <p className="text-sm text-gray-600 mb-2">
                    <strong>Symptoms:</strong> Fever, Headache, Body Pain
                  </p>
                  <p className="text-sm text-gray-600">
                    <strong>Prescription:</strong> Paracetamol 500mg, 3 times a day
                  </p>
                </div>
                <button className="px-4 py-2 text-sm text-blue-600 hover:text-blue-800">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default PatientHistory;

