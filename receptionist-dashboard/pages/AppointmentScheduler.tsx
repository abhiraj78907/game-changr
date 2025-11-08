/**
 * Receptionist Dashboard - Appointment Scheduler
 */

import React, { useState } from "react";
import { Card, Button, Input } from "../../shared/components";

const AppointmentScheduler: React.FC = () => {
  const [appointment, setAppointment] = useState({
    patientId: "",
    doctorId: "",
    date: "",
    time: "",
    reason: "",
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Schedule Appointment</h1>
        <p className="text-gray-600 mt-2">Book a new appointment</p>
      </div>

      <Card title="Appointment Details">
        <form className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Patient"
              placeholder="Search patient..."
              value={appointment.patientId}
              onChange={(e) =>
                setAppointment({ ...appointment, patientId: e.target.value })
              }
            />
            <Input
              label="Doctor"
              placeholder="Select doctor..."
              value={appointment.doctorId}
              onChange={(e) =>
                setAppointment({ ...appointment, doctorId: e.target.value })
              }
            />
            <Input
              label="Date"
              type="date"
              value={appointment.date}
              onChange={(e) =>
                setAppointment({ ...appointment, date: e.target.value })
              }
            />
            <Input
              label="Time"
              type="time"
              value={appointment.time}
              onChange={(e) =>
                setAppointment({ ...appointment, time: e.target.value })
              }
            />
            <Input
              label="Reason"
              placeholder="Reason for visit..."
              value={appointment.reason}
              onChange={(e) =>
                setAppointment({ ...appointment, reason: e.target.value })
              }
            />
          </div>
          <div className="flex gap-4">
            <Button variant="primary">Schedule Appointment</Button>
            <Button variant="outline">Cancel</Button>
          </div>
        </form>
      </Card>

      <Card title="Upcoming Appointments">
        <div className="space-y-2">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
            >
              <div>
                <p className="font-semibold">Patient {item}</p>
                <p className="text-sm text-gray-500">
                  {new Date().toLocaleDateString()} at 10:00 AM - Dr. Smith
                </p>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline">
                  Edit
                </Button>
                <Button size="sm" variant="danger">
                  Cancel
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AppointmentScheduler;

