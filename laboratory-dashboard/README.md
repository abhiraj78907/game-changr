# Laboratory Dashboard Module

## Overview
The Laboratory Dashboard module provides a comprehensive interface for laboratory technicians to manage test requests, enter test results, track samples, and maintain a test catalog.

## Structure
```
laboratory-dashboard/
├── App.tsx                 # Module entry point with routing
├── pages/                  # Page components
│   ├── Dashboard.tsx      # Main dashboard overview
│   ├── TestRequests.tsx    # View and manage test requests
│   ├── TestResults.tsx     # Enter and manage test results
│   ├── SampleManagement.tsx # Track sample collection
│   └── TestCatalog.tsx     # Browse available tests
├── components/             # Module-specific components
│   └── Layout.tsx          # Dashboard layout with navigation
├── hooks/                  # Custom React hooks
├── services/               # API services
├── types/                  # TypeScript type definitions
└── styles/                 # Module-specific styles
```

## Features
- **Test Requests**: View and manage test requests from doctors
- **Test Results Entry**: Enter and record test results
- **Sample Management**: Track sample collection and storage
- **Test Catalog**: Browse available laboratory tests
- **Urgent Test Alerts**: Highlight urgent test requests
- **Sample Tracking**: Monitor sample collection and processing status

## Dependencies
- React Router for navigation
- Shared components from `/shared/components`
- Shared hooks from `/shared/hooks`
- Shared API client from `/shared/api`

## Usage
```tsx
import LaboratoryDashboard from './laboratory-dashboard/App';

// The module handles its own routing internally
<LaboratoryDashboard />
```

## Routes
- `/` - Dashboard overview
- `/requests` - Test requests management
- `/results` - Test results entry
- `/samples` - Sample management
- `/catalog` - Test catalog

## Development
This module can be developed independently. Use mock data during development and replace with real API calls during integration.

## Integration
When merging with the main app, ensure:
1. Shared dependencies are properly imported
2. API endpoints match the shared API client
3. Authentication uses the shared `useAuth` hook
4. Types match the shared type definitions
5. Add "laboratory" role to user type definitions

