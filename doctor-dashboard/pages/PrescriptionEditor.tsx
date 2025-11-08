/**
 * Doctor Dashboard - Prescription Editor Page
 * Create and edit prescriptions for patients
 */

import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Button, Input } from "../../shared/components";

const PrescriptionEditor: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [medicines, setMedicines] = useState([
    { id: 1, name: "", dosage: "", frequency: "", duration: "" },
  ]);

  const addMedicine = () => {
    setMedicines([
      ...medicines,
      { id: Date.now(), name: "", dosage: "", frequency: "", duration: "" },
    ]);
  };

  const removeMedicine = (id: number) => {
    setMedicines(medicines.filter((m) => m.id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Prescription Editor</h1>
        <p className="text-gray-600 mt-2">
          {id ? `Edit Prescription #${id}` : "Create New Prescription"}
        </p>
      </div>

      <Card title="Patient Information">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Input label="Patient Name" defaultValue="Rajesh Kumar" />
          <Input label="Age" type="number" defaultValue="35" />
          <Input label="Gender" defaultValue="Male" />
          <Input label="Date" type="date" defaultValue={new Date().toISOString().split('T')[0]} />
        </div>
      </Card>

      <Card title="Medicines" headerActions={<Button onClick={addMedicine}>Add Medicine</Button>}>
        <div className="space-y-4">
          {medicines.map((medicine, index) => (
            <div
              key={medicine.id}
              className="p-4 border border-gray-200 rounded-lg space-y-4"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Input
                  label="Medicine Name"
                  placeholder="Enter medicine name"
                  value={medicine.name}
                  onChange={(e) => {
                    const updated = [...medicines];
                    updated[index].name = e.target.value;
                    setMedicines(updated);
                  }}
                />
                <Input
                  label="Dosage"
                  placeholder="e.g., 500mg"
                  value={medicine.dosage}
                  onChange={(e) => {
                    const updated = [...medicines];
                    updated[index].dosage = e.target.value;
                    setMedicines(updated);
                  }}
                />
                <Input
                  label="Frequency"
                  placeholder="e.g., 3 times a day"
                  value={medicine.frequency}
                  onChange={(e) => {
                    const updated = [...medicines];
                    updated[index].frequency = e.target.value;
                    setMedicines(updated);
                  }}
                />
                <div className="flex items-end gap-2">
                  <Input
                    label="Duration"
                    placeholder="e.g., 5 days"
                    value={medicine.duration}
                    onChange={(e) => {
                      const updated = [...medicines];
                      updated[index].duration = e.target.value;
                      setMedicines(updated);
                    }}
                  />
                  {medicines.length > 1 && (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={() => removeMedicine(medicine.id)}
                    >
                      Remove
                    </Button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <Card title="Additional Instructions">
        <textarea
          className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter any additional instructions or notes..."
        />
      </Card>

      <div className="flex gap-4">
        <Button variant="primary">Save Prescription</Button>
        <Button variant="outline">Print</Button>
        <Button variant="secondary">Send to Pharmacy</Button>
      </div>
    </div>
  );
};

export default PrescriptionEditor;

