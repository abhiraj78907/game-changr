# MedFlare - Medical Consultation Web Application

A comprehensive Indian medical consultation web application with role-based dashboards for doctors, receptionists, pharmacy staff, and administrators.

## 🏗️ Project Structure

The project is organized into **4 independent role-based modules** and a **shared components library**:

```
medflare/
├── doctor-dashboard/          # Doctor module
│   ├── pages/                 # Consultation, Prescription, Patient History
│   ├── components/            # Module-specific components
│   └── App.tsx                # Module entry point
│
├── receptionist-dashboard/    # Receptionist module
│   ├── pages/                 # Registration, Appointments, Queue
│   ├── components/
│   └── App.tsx
│
├── pharmacy-dashboard/        # Pharmacy module
│   ├── pages/                 # Medicine Search, Inventory, Orders
│   ├── components/
│   └── App.tsx
│
├── admin-dashboard/            # Admin module
│   ├── pages/                 # Analytics, Users, Settings, Reports
│   ├── components/
│   └── App.tsx
│
├── shared/                    # Shared code across all modules
│   ├── components/           # Button, Input, Card, etc.
│   ├── hooks/                 # useAuth, etc.
│   ├── api/                  # API client
│   ├── types/                # TypeScript definitions
│   ├── lib/                  # AI services (Whisper, Symptom Normalization)
│   └── styles/               # Global styles
│
├── src/                      # Root application
│   ├── App.tsx              # Main router with lazy loading
│   └── main.tsx             # Entry point
│
└── netlify/
    └── functions/            # Backend functions
        └── whisper-transcribe.ts
```

## 🚀 Features

### Doctor Dashboard
- Real-time consultation interface
- AI-powered voice transcription (multilingual support)
- Patient history and medical records
- Prescription editor with medicine search
- Symptom normalization (regional languages → English)

### Receptionist Dashboard
- Patient registration and management
- Appointment scheduling with calendar
- Patient queue management
- Quick patient search

### Pharmacy Dashboard
- Medicine search and catalog
- Inventory management with stock tracking
- Prescription order processing
- Low stock alerts
- Barcode scanning support

### Admin Dashboard
- System-wide analytics and statistics
- User management and role assignment
- System settings and configuration
- Report generation (daily, monthly, custom)
- Audit logs and activity tracking

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **AI Services**: OpenAI Whisper API
- **Backend**: Netlify Functions
- **Build Tool**: Vite

## 📦 Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 🔐 Authentication & Roles

The application supports 4 user roles:
- **Doctor**: Access to consultation and prescription features
- **Receptionist**: Patient registration and appointment management
- **Pharmacy**: Medicine inventory and order processing
- **Admin**: System administration and analytics

### Login
For development, use these email prefixes to access different roles:
- `doctor@medflare.com` - Doctor dashboard
- `receptionist@medflare.com` - Receptionist dashboard
- `pharmacy@medflare.com` - Pharmacy dashboard
- `admin@medflare.com` - Admin dashboard

## 📁 Module Development

Each module can be developed independently:

1. **Isolated Development**: Each module has its own folder structure
2. **Shared Dependencies**: Import from `/shared` for common functionality
3. **Mock Data**: Use mock data during development
4. **API Integration**: Replace mocks with real API calls during integration

### Adding a New Page to a Module

```tsx
// 1. Create page component
// doctor-dashboard/pages/NewPage.tsx

// 2. Add route in module's App.tsx
<Route path="/new-page" element={<NewPage />} />

// 3. Add navigation link in Layout.tsx
```

## 🔄 Lazy Loading

The root application uses React lazy loading to load only the required dashboard module based on user role:

```tsx
const DoctorDashboard = lazy(() => import("../doctor-dashboard/App"));
```

This ensures optimal performance by loading only the necessary code for each user role.

## 🌐 API Integration

All modules use the shared API client from `/shared/api/client.ts`:

```tsx
import { apiClient } from "../shared/api/client";

const response = await apiClient.get<Patient>("/patients/123");
```

## 🎨 Shared Components

Common UI components are available in `/shared/components`:

```tsx
import { Button, Input, Card } from "../shared/components";
```

## 📝 Type Definitions

Shared TypeScript types are defined in `/shared/types/index.ts`:

```tsx
import type { Patient, Appointment, Prescription } from "../shared/types";
```

## 🧪 Development Workflow

1. **Module Development**: Work on your assigned module independently
2. **Shared Code**: Add common functionality to `/shared`
3. **Testing**: Test your module in isolation
4. **Integration**: Merge changes to main branch
5. **Testing**: Test integrated application

## 📚 Module Documentation

- [Doctor Dashboard](./doctor-dashboard/README.md)
- [Receptionist Dashboard](./receptionist-dashboard/README.md)
- [Pharmacy Dashboard](./pharmacy-dashboard/README.md)
- [Admin Dashboard](./admin-dashboard/README.md)

## 🔧 Configuration

### Environment Variables

Create a `.env` file:

```env
VITE_API_BASE_URL=http://localhost:3000/api
OPENAI_API_KEY=your_openai_api_key
```

### Netlify Functions

The Whisper transcription function requires:
- `OPENAI_API_KEY` environment variable in Netlify dashboard

## 📦 Deployment

```bash
# Build the application
npm run build

# Deploy to Netlify (or your preferred platform)
netlify deploy --prod
```

## 🤝 Contributing

1. Each team member works on their assigned module
2. Use shared components and utilities from `/shared`
3. Follow consistent coding styles
4. Test thoroughly before merging
5. Update module README when adding features

## 📄 License

This project is proprietary software for MedFlare.

---

**Built with ❤️ for efficient medical consultation management**

