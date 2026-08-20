# e-Uparjan Portal — Sprint 1
## AI-Based Intelligent Procurement Scheduling and Capacity Optimization Decision Support System

**Government of Madhya Pradesh — Department of Agriculture & Farmers Welfare**

---

## Project Overview

Sprint 1 is the enhanced **Kisan Panjiyan (Farmer Registration) Module** of the e-Uparjan platform.

The objective is an AI-enabled enhancement of the existing Madhya Pradesh e-Uparjan system. The existing Kisan Panjiyan workflow remains unchanged except for one additional module: **Preferred Procurement Centers** — a new feature that allows farmers to select their preferred procurement centers during registration.

> ⚠️ This is a frontend-only Sprint 1 implementation. No backend, no database, no AI logic, no APIs.

---

## Tech Stack

| Technology         | Version | Purpose                        |
|--------------------|---------|--------------------------------|
| React              | 18.3.1  | UI Framework                   |
| TypeScript         | 5.5.3   | Type Safety                    |
| Vite               | 5.3.4   | Build Tool                     |
| Tailwind CSS       | 3.4.7   | Government Portal Styling      |
| React Router DOM   | 6.26.0  | Client-side Routing            |
| React Hook Form    | 7.52.1  | Form State Management          |
| Zod                | 3.23.8  | Schema Validation              |
| Framer Motion      | 11.3.19 | Minimal Page Transitions       |
| Lucide React       | 0.414.0 | Icons                          |

---

## Getting Started

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

```bash
# Clone or navigate to project
cd e-uparjan-sprint1

# Install dependencies
npm install

# Start development server
npm run dev
```

The application runs at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## Project Structure

```
e-uparjan-sprint1/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                    # Static assets (images, fonts)
│   ├── components/
│   │   ├── layouts/               # Layout components
│   │   │   ├── MainLayout.tsx     # Root layout with Navbar + Footer
│   │   │   ├── Navbar.tsx         # Government portal header
│   │   │   └── Footer.tsx         # Government portal footer
│   │   └── ui/                    # Reusable UI components
│   │       ├── Alert.tsx          # Alert/notification component
│   │       ├── Badge.tsx          # Status badge component
│   │       ├── Breadcrumb.tsx     # Navigation breadcrumb
│   │       ├── Button.tsx         # Government-style button
│   │       ├── Card.tsx           # Card + CardHeader + FormSection
│   │       ├── Input.tsx          # Accessible text input
│   │       ├── PageHeader.tsx     # Page section header
│   │       ├── Select.tsx         # Accessible select dropdown
│   │       └── Stepper.tsx        # Registration wizard stepper
│   ├── constants/
│   │   ├── index.ts               # App-wide constants & select options
│   │   └── mockData.ts            # Mock JSON: districts, centers
│   ├── features/
│   │   └── registration/
│   │       └── context/
│   │           └── RegistrationContext.tsx  # Multi-step form state
│   ├── pages/
│   │   ├── LandingPage.tsx        # Homepage
│   │   ├── LoginPage.tsx          # Farmer login
│   │   ├── NotFoundPage.tsx       # 404 page
│   │   ├── PlaceholderPage.tsx    # Placeholder for future pages
│   │   └── registration/
│   │       ├── RegistrationIndex.tsx     # Registration start page
│   │       ├── RegistrationLayout.tsx    # Wizard layout with stepper
│   │       ├── SuccessPage.tsx           # Registration success
│   │       └── steps/
│   │           ├── Step1Personal.tsx     # Personal details
│   │           ├── Step2Land.tsx         # Land details
│   │           ├── Step3Crop.tsx         # Crop details
│   │           ├── Step4Centers.tsx      # ★ Preferred Procurement Centers (NEW)
│   │           └── Step5Declaration.tsx  # Declaration & submit
│   ├── routes/
│   │   └── AppRoutes.tsx          # All application routes
│   ├── styles/
│   │   └── globals.css            # Global styles + Tailwind directives
│   ├── types/
│   │   └── index.ts               # All TypeScript interfaces & types
│   ├── utils/
│   │   ├── helpers.ts             # Utility functions
│   │   └── validation.ts          # Zod validation schemas
│   ├── App.tsx                    # Root component
│   └── main.tsx                   # Entry point
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

---

## Screen Flow

```
Landing Page (/)
    ↓
Farmer Login (/login)

New Farmer Registration:
    /register               → Registration Start Page
    /register/personal      → Step 1: Personal Details
    /register/land          → Step 2: Land Details
    /register/crop          → Step 3: Crop Details
    /register/centers       → Step 4: Preferred Procurement Centers ★ NEW
    /register/declaration   → Step 5: Declaration & Submit
    /register/success       → Registration Successful
```

---

## New Feature: Preferred Procurement Centers (Step 4)

This is the **only new feature** added to the existing Kisan Panjiyan workflow.

### Purpose
Allows farmers to select up to 5 preferred procurement centers in order of priority.

### Behavior
- **Preference 1** is mandatory (Primary choice)
- **Preferences 2–5** are optional
- No duplicate center selection is allowed
- After selecting a center, an information card shows capacity and operational months
- A real-time selection summary is shown at the bottom of the form

### AI Integration (Sprint 2)
The AI-based scheduling system will use these preferences to:
1. Attempt to allocate the farmer's Preference 1 center first
2. Fall back to Preference 2, 3, 4, 5 based on operational availability and capacity
3. Send SMS notification to the farmer with allocated center and time slot

---

## Validation

All form fields use **React Hook Form** + **Zod** schemas:

| Step | Key Validations |
|------|----------------|
| Personal | Name format, age ≥ 18, Aadhaar 12 digits, mobile 10 digits |
| Land | Valid hectares (0.01–999), Khasra number format |
| Crop | Valid yield/area range |
| Centers | Preference 1 required, no duplicates across all preferences |
| Declaration | Checkbox must be checked |

---

## Mock Data

The application uses mock JSON data for:

- **13 Procurement Centers** across 10 districts of Madhya Pradesh
- **10 Districts** with tehsils and villages (cascaded dropdowns)
- All center data includes: name, district, address, capacity (MT), operational months

---

## Government Portal Design Standards

The UI strictly follows government portal conventions:
- White backgrounds, blue headers (`#1e3a8a`)
- Green primary action buttons (`#15803d`)
- Professional Inter typography
- No animations except minimal framer-motion page transitions
- No gradients, glassmorphism, or modern startup UI
- WCAG 2.1 AA accessible (labels, aria attributes, focus rings, error messages)
- Desktop-first, mobile-responsive layout
- Print-ready acknowledgement page

---

## Developer Notes

### Adding New Districts/Centers
Edit `src/constants/mockData.ts` — add to `MP_DISTRICTS` or `PROCUREMENT_CENTERS` arrays.

### Adding a New Wizard Step
1. Create `Step6*.tsx` in `src/pages/registration/steps/`
2. Add to `WIZARD_STEPS` constant in `src/constants/index.ts`
3. Add step to `RegistrationContext` state and save function
4. Add route in `src/routes/AppRoutes.tsx`

### Form Validation
All schemas are in `src/utils/validation.ts`. Each step's schema can be independently modified.

### Context Management
`RegistrationContext` stores all multi-step form data in local React state. No Redux. No localStorage persistence (by design for Sprint 1).

---

## Sprint Scope

| Feature                          | Sprint 1 | Sprint 2 |
|----------------------------------|----------|----------|
| Landing Page                     | ✅        |          |
| Farmer Login (UI only)           | ✅        |          |
| Kisan Panjiyan Registration      | ✅        |          |
| Preferred Procurement Centers    | ✅        |          |
| Registration Acknowledgement     | ✅        |          |
| AI Slot Allocation               |          | 🔜       |
| Token Management                 |          | 🔜       |
| Farmer Dashboard                 |          | 🔜       |
| Government Login & Dashboard     |          | 🔜       |
| Procurement Center Module        |          | 🔜       |
| Backend / API Integration        |          | 🔜       |

---

## License

Government of Madhya Pradesh — e-Uparjan Portal  
Sprint 1 — Internal Development Build
