# Receptionist Dashboard Module

## Overview
The Receptionist Dashboard module handles patient registration, appointment scheduling, and queue management for the clinic reception staff.

## Structure
```
receptionist-dashboard/
├── App.tsx                 # Module entry point
├── pages/
│   ├── Dashboard.tsx      # Main dashboard
│   ├── PatientRegistration.tsx  # New patient registration
│   ├── AppointmentScheduler.tsx  # Schedule appointments
│   └── QueueManagement.tsx # Manage patient queue
├── components/
│   └── Layout.tsx         # Dashboard layout
├── hooks/
├── services/
├── types/
└── styles/
```

## Features
- **Patient Registration**: Register new patients with complete information
- **Appointment Scheduling**: Book and manage appointments with doctors
- **Queue Management**: Monitor and manage patient waiting queue
- **Patient Search**: Quick search and access to patient records

## Dependencies
- React Router
- Shared components and utilities
- Shared API client

## Routes
- `/` - Dashboard
- `/register` - Patient registration
- `/appointments` - Appointment scheduler
- `/queue` - Queue management

## Development Notes
- Use mock patient data during development
- Calendar component for appointment scheduling
- Real-time queue updates (can use WebSocket in production)

