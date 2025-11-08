# Project Structure Overview

## Complete Directory Tree

```
medflare/
│
├── doctor-dashboard/              # Module 1: Doctor Dashboard
│   ├── App.tsx                    # Entry point with routing
│   ├── pages/
│   │   ├── Dashboard.tsx         # Main dashboard
│   │   ├── ActiveConsultation.tsx # Consultation interface
│   │   ├── PatientHistory.tsx     # Patient records
│   │   └── PrescriptionEditor.tsx # Prescription creation
│   ├── components/
│   │   └── Layout.tsx            # Dashboard layout
│   ├── hooks/                     # Custom hooks
│   ├── services/                  # API services
│   ├── types/                     # Type definitions
│   ├── styles/                    # Module styles
│   └── README.md                  # Module documentation
│
├── receptionist-dashboard/        # Module 2: Receptionist Dashboard
│   ├── App.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── PatientRegistration.tsx
│   │   ├── AppointmentScheduler.tsx
│   │   └── QueueManagement.tsx
│   ├── components/
│   │   └── Layout.tsx
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── styles/
│   └── README.md
│
├── pharmacy-dashboard/            # Module 3: Pharmacy Dashboard
│   ├── App.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── MedicineSearch.tsx
│   │   ├── InventoryManagement.tsx
│   │   └── OrderProcessing.tsx
│   ├── components/
│   │   └── Layout.tsx
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── styles/
│   └── README.md
│
├── admin-dashboard/               # Module 4: Admin Dashboard
│   ├── App.tsx
│   ├── pages/
│   │   ├── Dashboard.tsx
│   │   ├── Analytics.tsx
│   │   ├── UserManagement.tsx
│   │   ├── SystemSettings.tsx
│   │   └── Reports.tsx
│   ├── components/
│   │   └── Layout.tsx
│   ├── hooks/
│   ├── services/
│   ├── types/
│   ├── styles/
│   └── README.md
│
├── shared/                        # Shared Code Library
│   ├── components/                # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Card.tsx
│   │   └── index.ts              # Barrel export
│   ├── hooks/                     # Shared React hooks
│   │   └── useAuth.ts            # Authentication hook
│   ├── api/                       # API client
│   │   └── client.ts             # Centralized API client
│   ├── types/                     # Shared TypeScript types
│   │   └── index.ts              # All type definitions
│   ├── lib/                       # Shared libraries
│   │   └── ai/                   # AI services
│   │       ├── whisperService.ts # Voice transcription
│   │       └── symptomNormalization.ts # Symptom processing
│   ├── utils/                     # Utility functions
│   └── styles/                    # Global styles
│       └── global.css             # Tailwind CSS setup
│
├── src/                           # Root Application
│   ├── App.tsx                   # Main router with lazy loading
│   └── main.tsx                  # Application entry point
│
├── netlify/                       # Backend Functions
│   └── functions/
│       └── whisper-transcribe.ts # Whisper API proxy
│
├── public/                        # Static assets
│   └── robots.txt
│
├── package.json                   # Dependencies
├── vite.config.ts                 # Vite configuration
├── netlify.toml                   # Netlify configuration
├── README.md                      # Main documentation
└── PROJECT_STRUCTURE.md          # This file
```

## Module Responsibilities

### Doctor Dashboard
- **Primary Function**: Consultation management
- **Key Features**: 
  - Real-time consultations with voice transcription
  - Patient history viewing
  - Prescription creation
  - Symptom analysis
- **Dependencies**: Shared AI services, shared components

### Receptionist Dashboard
- **Primary Function**: Patient and appointment management
- **Key Features**:
  - Patient registration
  - Appointment scheduling
  - Queue management
- **Dependencies**: Shared API client, shared components

### Pharmacy Dashboard
- **Primary Function**: Medicine and order management
- **Key Features**:
  - Medicine search and catalog
  - Inventory tracking
  - Order processing
- **Dependencies**: Shared API client, shared components

### Admin Dashboard
- **Primary Function**: System administration
- **Key Features**:
  - Analytics and reporting
  - User management
  - System configuration
- **Dependencies**: Shared API client, shared components, chart libraries

## Shared Code Organization

### Components (`/shared/components`)
Reusable UI components used across all modules:
- `Button` - Styled button with variants
- `Input` - Form input with validation
- `Card` - Container component

### Hooks (`/shared/hooks`)
Shared React hooks:
- `useAuth` - Authentication state and methods

### API (`/shared/api`)
Centralized API communication:
- `client.ts` - API client with authentication

### Types (`/shared/types`)
TypeScript type definitions:
- User, Patient, Appointment types
- Prescription, Medicine, Order types
- API response types

### Libraries (`/shared/lib`)
Shared business logic:
- `ai/whisperService.ts` - Voice transcription service
- `ai/symptomNormalization.ts` - Symptom processing

## Routing Strategy

### Root Level (`/src/App.tsx`)
- Handles authentication
- Lazy loads appropriate dashboard based on user role
- Routes:
  - `/login` - Authentication page
  - `/doctor/*` - Doctor dashboard (lazy loaded)
  - `/receptionist/*` - Receptionist dashboard (lazy loaded)
  - `/pharmacy/*` - Pharmacy dashboard (lazy loaded)
  - `/admin/*` - Admin dashboard (lazy loaded)

### Module Level (Each `App.tsx`)
- Each module handles its own internal routing
- Uses React Router for navigation
- Protected by role-based access control

## Import Patterns

### From Shared Components
```tsx
import { Button, Input, Card } from "../../shared/components";
```

### From Shared Hooks
```tsx
import { useAuth } from "../../shared/hooks/useAuth";
```

### From Shared Types
```tsx
import type { Patient, Appointment } from "../../shared/types";
```

### From Shared API
```tsx
import { apiClient } from "../../shared/api/client";
```

### From Shared Libraries
```tsx
import { WhisperService } from "../../shared/lib/ai/whisperService";
```

## Development Workflow

1. **Module Development**: Work independently in your module folder
2. **Shared Code**: Add common functionality to `/shared`
3. **Testing**: Test module in isolation
4. **Integration**: Merge to main branch
5. **Testing**: Test integrated application

## File Naming Conventions

- **Components**: PascalCase (e.g., `PatientCard.tsx`)
- **Hooks**: camelCase with `use` prefix (e.g., `usePatient.ts`)
- **Services**: camelCase (e.g., `patientService.ts`)
- **Types**: camelCase (e.g., `patientTypes.ts`)
- **Pages**: PascalCase (e.g., `Dashboard.tsx`)

## Best Practices

1. **Keep modules independent**: Each module should work standalone
2. **Use shared code**: Don't duplicate functionality
3. **Consistent styling**: Use Tailwind CSS classes
4. **Type safety**: Use TypeScript types from `/shared/types`
5. **API consistency**: Use shared API client
6. **Error handling**: Implement proper error boundaries
7. **Loading states**: Show loading indicators during async operations

## Integration Points

When merging modules:
1. Ensure all shared dependencies are properly imported
2. Verify API endpoints match shared API client
3. Check authentication uses shared `useAuth` hook
4. Validate types match shared type definitions
5. Test cross-module interactions (if any)

