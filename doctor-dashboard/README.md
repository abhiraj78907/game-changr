# Doctor Dashboard Module

## Overview
The Doctor Dashboard module provides a comprehensive interface for doctors to manage consultations, view patient history, create prescriptions, and interact with patients using AI-powered voice transcription.

## Structure
```
doctor-dashboard/
├── App.tsx                 # Module entry point with routing
├── pages/                  # Page components
│   ├── Dashboard.tsx      # Main dashboard overview
│   ├── ActiveConsultation.tsx  # Real-time consultation interface
│   ├── PatientHistory.tsx # Patient medical history viewer
│   └── PrescriptionEditor.tsx  # Prescription creation/editing
├── components/            # Module-specific components
│   └── Layout.tsx         # Dashboard layout with navigation
├── hooks/                 # Custom React hooks
├── services/              # API services
├── types/                 # TypeScript type definitions
└── styles/                # Module-specific styles
```

## Features
- **Active Consultations**: Real-time consultation interface with voice transcription
- **Patient History**: View complete medical history and past consultations
- **Prescription Editor**: Create and manage prescriptions with medicine search
- **Voice Transcription**: AI-powered multilingual speech-to-text using Whisper
- **Symptom Analysis**: Normalize symptoms from regional languages to English

## Dependencies
- React Router for navigation
- Shared components from `/shared/components`
- Shared hooks from `/shared/hooks`
- AI services from `/shared/lib/ai`

## Usage
```tsx
import DoctorDashboard from './doctor-dashboard/App';

// The module handles its own routing internally
<DoctorDashboard />
```

## Routes
- `/` - Dashboard overview
- `/consultation/:id?` - Active consultation page
- `/patient/:id/history` - Patient history
- `/prescription/:id?` - Prescription editor

## Development
This module can be developed independently. Use mock data during development and replace with real API calls during integration.

## Integration
When merging with the main app, ensure:
1. Shared dependencies are properly imported
2. API endpoints match the shared API client
3. Authentication uses the shared `useAuth` hook
4. Types match the shared type definitions

