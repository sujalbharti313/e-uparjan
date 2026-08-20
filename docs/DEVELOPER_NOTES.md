# Developer Notes — e-Uparjan Sprint 1

## Architecture Overview

Sprint 1 is a **pure frontend** React 18 + TypeScript SPA (Vite). No backend, no database, no real API calls. All data is mocked.

```
Browser (SPA)
├── React Router v6        → Client-side routing
├── RegistrationContext    → Multi-step wizard state (no Redux)
├── React Hook Form + Zod  → Per-step form state + validation
├── Framer Motion          → Page fade-in transitions (minimal)
├── Tailwind CSS           → Government portal design system
└── Mock Data              → 13 Procurement Centres, 10 MP Districts
```

---

## State Management

No Redux, no Zustand. A single **React Context** lives for the duration of the wizard session:

```
src/features/registration/context/RegistrationContext.tsx

State shape:
{
  currentStep: number              // 1–5, set by useStepGuard
  personal:    Partial<PersonalDetails>
  land:        Partial<LandDetails>
  crop:        Partial<CropDetails>
  centers:     Partial<ProcurementCenterPreferences>
  declaration: Partial<DeclarationDetails>
  result:      RegistrationResult | null
}

Actions:
  setCurrentStep(n)        → updates currentStep
  savePersonal(data)       → stores Step 1 data
  saveLand(data)           → stores Step 2 data
  saveCrop(data)           → stores Step 3 data
  saveCenters(data)        → stores Step 4 data
  saveDeclaration(data)    → stores Step 5 data
  submitRegistration()     → generates Registration ID, returns result
  resetRegistration()      → clears all state + sessionStorage
```

`RegistrationProvider` wraps all `/register/*` routes via `RegistrationLayout`. Each step calls its `save*()` action on `handleSubmit` success before navigating forward.

**Session Persistence:** `useFormPersistence(form, storageKey)` writes every field change to `sessionStorage`, so a browser refresh within the same tab restores the form automatically. Keys: `euparjan_step1_personal`, `euparjan_step2_land`, `euparjan_step3_crop`, `euparjan_step4_centers`. All keys are cleared after successful submission.

---

## Routing Structure

```
/                      LandingPage
/login                 LoginPage
/gov-login             GovLoginPage
/center-login          CenterLoginPage
/forgot-password       ForgotPasswordPage
/help                  HelpPage
/contact               ContactPage
/privacy               PrivacyPage
/terms                 TermsPage
/disclaimer            DisclaimerPage
/accessibility         AccessibilityPage

/register              RegistrationLayout → RegistrationIndex
/register/personal     RegistrationLayout → Step1Personal
/register/land         RegistrationLayout → Step2Land
/register/crop         RegistrationLayout → Step3Crop
/register/centers      RegistrationLayout → Step4Centers  ★ NEW
/register/declaration  RegistrationLayout → Step5Declaration
/register/success      SuccessPage  (outside RegistrationLayout)

*                      NotFoundPage
```

`RegistrationLayout` is the wizard shell — it renders the Banner, Stepper, ProgressBar, and notice bar for steps 1–5. The `/register` index renders `RegistrationIndex` (wizard entry) without the stepper chrome. `SuccessPage` sits outside the layout entirely.

---

## Step Guards

`useStepGuard(isReady, fallbackPath, stepId)` — runs on mount:
- Sets `currentStep` in context
- If `isReady` is `false`, calls `navigate(fallbackPath, { replace: true })`

```
Step 1  isReady=true         (always accessible)
Step 2  isReady=!!personal.farmerName     → /register/personal
Step 3  isReady=!!land.surveyNumber       → /register/land
Step 4  isReady=!!crop.cropType           → /register/crop
Step 5  isReady=!!centers.preference1     → /register/centers
```

---

## Validation Schemas (src/utils/validation.ts)

| Schema | Key Rules |
|--------|-----------|
| `personalDetailsSchema` | Name regex (letters+spaces), age ≥ 18, Aadhaar = 12 digits, mobile `^[6-9]\d{9}$` |
| `landDetailsSchema` | Positive float 0.01–999 ha, enum types |
| `cropDetailsSchema` | Positive float, yield max 99,999 quintals |
| `procurementCentersSchema` | `preference1` required; cross-field `.refine()` deduplication via Set |
| `declarationSchema` | `z.literal(true)` — checkbox must be checked |

The **duplicate centres check** in Step 4 has two layers:
1. **Zod `.refine()`** — blocks form submit if any two preferences share the same centre ID
2. **UI layer** — `useWatch` + `useMemo` appends `(Already Selected)` to options selected in peer dropdowns in real time

---

## Custom Hooks

| Hook | Args | Effect |
|------|------|--------|
| `useStepGuard` | `(isReady, fallback, stepId)` | Redirect if out-of-order, set currentStep |
| `useFormPersistence` | `(form, storageKey)` | Restore from sessionStorage on mount; save on every change |
| `useScrollToTop` | — | Scroll to top on every pathname change |

---

## UI Component Library (src/components/ui/)

| Component | Key Props |
|-----------|-----------|
| `Button` | `variant` (primary/secondary/outline/danger/ghost), `size`, `loading`, `icon`, `iconRight`, `fullWidth` |
| `Input` | `label`, `error`, `helpText`, `required` — forwards ref |
| `Select` | `label`, `options[]`, `error`, `placeholder` — forwards ref, custom chevron |
| `Textarea` | `label`, `error`, `helpText`, `required` — forwards ref, resizable |
| `CaptchaInput` | `error` — renders striped captcha + refresh + input field. `useCaptcha()` hook provides `captchaText`, `refresh()`, `validate(input)` |
| `Card` | `padding` (none/sm/md/lg) |
| `CardHeader` | `title`, `subtitle`, `icon`, `actions` |
| `FormSection` | `title`, `children` — labelled fieldset group |
| `Stepper` | `steps[]`, `currentStep` — desktop circles+connectors; mobile dots+label |
| `ProgressBar` | `currentStep`, `totalSteps`, `size` — `role="progressbar"` |
| `Badge` | `variant` (blue/green/orange/red/gray) |
| `Alert` | `variant` (info/success/warning/error), `title` |
| `Breadcrumb` | `items[]` — Home icon + ChevronRight separators |
| `PageHeader` | `title`, `subtitle`, `icon`, `actions` |

All exported from `src/components/ui/index.ts`.

---

## Government Design System

Tailwind colour tokens (tailwind.config.js):
```
gov-blue-700   #1e3a8a  primary navy (header)
gov-blue-800   #1e3469  identity bar
gov-green-600  #15803d  primary action buttons
gov-orange-400 #fb923c  accent, emblem, notices
gov-gray-*              neutral palette
```

Rules strictly followed:
- No gradients, no glassmorphism, no dark mode
- Framer Motion only for `opacity 0→1, y 16→0` fade-in (0.3s ease-out)
- Inter font (Google Fonts), no decorative typefaces
- White backgrounds, bordered cards, minimal shadow

---

## Services Layer (Sprint 1 Stubs)

`src/services/` contains mock functions ready for Sprint 2 API wiring:

```ts
// registrationService.ts
submitRegistration(data)     → mock result after 1.5s delay
checkDuplicateMobile(mobile) → always returns { exists: false }
verifyAadhaar(aadhaar)       → always returns { verified: true }

// procurementService.ts
getAllCentres()               → returns PROCUREMENT_CENTERS array
getCentresByDistrict(id)     → filtered by district
getCentreAvailability(id)    → mock availability object
```

In Sprint 2: replace function bodies with `fetch('/api/v1/...')` or `axios.get(...)` calls. Add `VITE_API_BASE_URL` to `.env`.

---

## Mock Data Reference

**Districts** (10): Bhopal, Indore, Ujjain, Jabalpur, Gwalior, Sagar, Rewa, Satna, Hoshangabad, Dewas — each with nested tehsils and villages for cascaded dropdowns.

**Procurement Centres** (13): One or two per district. Each has `id`, `name`, `district`, `tehsil`, `address`, `capacity` (MT), `operationalMonths[]`.

**Crops** (10): Wheat, Paddy, Soybean, Maize, Gram, Urad, Moong, Groundnut, Mustard, Sunflower.

---

## Build Output

After `npm run build`:
```
dist/
├── index.html                    1.3 KB
├── assets/index-*.css           ~32 KB (Tailwind purged)
├── assets/vendor-react-*.js     ~0.04 KB
├── assets/vendor-icons-*.js     ~19 KB (lucide-react, gzip 3.9 KB)
├── assets/vendor-forms-*.js     ~83 KB (react-hook-form + zod, gzip 23 KB)
├── assets/vendor-motion-*.js   ~112 KB (framer-motion, gzip 37 KB)
├── assets/vendor-router-*.js   ~162 KB (react-router-dom, gzip 52 KB)
└── assets/index-*.js           ~141 KB (app code, gzip 33 KB)
```

Total gzipped transfer: **~150 KB** — well within government portal performance targets.

---

## Adding Sprint 2 Features

### Connect to real backend
1. `npm install axios`
2. Create `src/services/api.ts` with Axios instance + `VITE_API_BASE_URL`
3. Replace mock bodies in `src/services/*.ts`
4. Add `.env`: `VITE_API_BASE_URL=https://api.euparjan.mp.gov.in/v1`

### AI Scheduling Module (Sprint 2)
The `ProcurementCenterPreferences` already stored in context feeds directly into:
```
POST /api/v1/ai/schedule
{ registrationId, preferences: [centreId1..5], cropYield, district }
→ { allocatedCentreId, allocationDate, timeSlot }
```

### Authentication (Sprint 2)
1. Create `src/services/authService.ts`
2. Add JWT storage in a `useAuth` context
3. Add a `<ProtectedRoute>` wrapper for farmer/govt/centre dashboards
