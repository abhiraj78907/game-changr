/**
 * Doctor Dashboard - Active Consultation Page
 * Real-time consultation interface with voice transcription
 */

import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { Card, Button } from "../../shared/components";
import { WhisperService } from "../../shared/lib/ai/whisperService";

const ActiveConsultation: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [whisperService] = useState(() => new WhisperService());

  const handleStartRecording = async () => {
    try {
      await whisperService.initialize();
      whisperService.onTranscript((result) => {
        setTranscript(result.transcript);
      });
      await whisperService.start();
      setIsRecording(true);
    } catch (error) {
      console.error("Failed to start recording:", error);
    }
  };

  const handleStopRecording = () => {
    whisperService.stop();
    setIsRecording(false);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Active Consultation</h1>
        <p className="text-gray-600 mt-2">Patient ID: {id || "New Consultation"}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Patient Info */}
        <Card title="Patient Information" className="lg:col-span-1">
          <div className="space-y-4">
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
              <p className="text-sm text-gray-500">Chief Complaint</p>
              <p className="font-semibold">Fever and Headache</p>
            </div>
          </div>
        </Card>

        {/* Consultation Panel */}
        <Card title="Consultation Notes" className="lg:col-span-2">
          <div className="space-y-4">
            {/* Voice Transcription */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm font-medium text-gray-700">
                  Voice Transcription
                </label>
                <div className="flex gap-2">
                  {!isRecording ? (
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={handleStartRecording}
                    >
                      Start Recording
                    </Button>
                  ) : (
                    <Button
                      variant="danger"
                      size="sm"
                      onClick={handleStopRecording}
                    >
                      Stop Recording
                    </Button>
                  )}
                </div>
              </div>
              <textarea
                className="w-full h-32 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={transcript}
                onChange={(e) => setTranscript(e.target.value)}
                placeholder="Transcription will appear here or type manually..."
              />
            </div>

            {/* Symptoms */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Symptoms
              </label>
              <input
                type="text"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter symptoms..."
              />
            </div>

            {/* Diagnosis */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Diagnosis
              </label>
              <textarea
                className="w-full h-24 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter diagnosis..."
              />
            </div>

            {/* Actions */}
            <div className="flex gap-4">
              <Button variant="primary">Save Consultation</Button>
              <Button variant="outline">Create Prescription</Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ActiveConsultation;

