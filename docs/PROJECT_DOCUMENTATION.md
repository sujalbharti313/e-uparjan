# Project Documentation — e-Uparjan Sprint 1
## AI-Based Intelligent Procurement Scheduling Decision Support System
### Government of Madhya Pradesh — Department of Agriculture & Farmers Welfare

---

## 1. Project Background

The **e-Uparjan** (e-Procurement) platform is the Government of Madhya Pradesh's digital system for Minimum Support Price (MSP) crop procurement from farmers. It enables farmers to register (Kisan Panjiyan), receive token numbers, and sell their produce at designated Government Procurement Centres at the declared MSP.

**The Problem Addressed by Sprint 1:**
The current system does not optimise the distribution of farmers across procurement centres. Farmers default to the nearest centre, causing overcrowding at some centres while others operate below capacity. Sprint 1 adds the Preferred Procurement Centres feature so that the AI scheduling system (Sprint 2) can intelligently distribute farmers.

---

## 2. Sprint 1 Deliverables

### ✅ Completed

| # | Feature | Notes |
|---|---------|-------|
| 1 | Landing Page | Hero, stats, features, process steps, MSP notice |
| 2 | Farmer Login | Captcha, password/OTP, forgot password link |
| 3 | Government Official Login | Department select, SSOID, captcha |
| 4 | Procurement Centre Login | Centre code, password, captcha |
| 5 | Forgot Password / OTP | 3-step flow: request → verify → done |
| 6 | Registration Start Page | Prerequisites, wizard overview |
| 7 | Step 1: Personal Details | 10 fields, cascaded District → Tehsil → Village |
| 8 | Step 2: Land Details | Khasra/survey, hectares, ownership, irrigation |
| 9 | Step 3: Crop Details | Crop type, season, area, yield + MSP reference table |
| **10** | **Step 4: Preferred Procurement Centres ★** | **New AI feature — 5 preference slots, duplicate guard, centre info cards, selection summary** |
| 11 | Step 5: Declaration & Submit | Full review with edit links, declaration checkbox |
| 12 | Registration Success / Acknowledgement | Registration ID, copy/print/share, next steps |
| 13 | Help & FAQ | Accordion FAQ in 4 categories, quick guide |
| 14 | Contact Us | Contact form + helpline + district numbers |
| 15 | Privacy Policy | 9-section government privacy policy |
| 16 | Terms of Service | 10-clause terms |
| 17 | Disclaimer | AI system + MSP rate + general disclaimers |
| 18 | Accessibility Statement | WCAG 2.1 AA, measures, known limitations |
| 19 | 404 Not Found | Government-style error page |
| 20 | Step guards | No out-of-order URL access |
| 21 | Form persistence | SessionStorage survives browser refresh |
| 22 | Print-ready acknowledgement | CSS print styles applied |
| 23 | WCAG 2.1 AA accessibility | All forms, nav, stepper, progress bar |
| 24 | Responsive layout | Desktop-first, mobile-responsive |
| 25 | Code-split production build | 7 chunks, zero warnings |

### ❌ Out of Scope (Sprint 2+)

- AI scheduling engine and allocation logic
- Backend API and database
- Authentication / JWT tokens
- Farmer dashboard and allocation view
- Government official dashboard and reporting
- Procurement centre operator module
- Token management system
- SMS notification integration
- UIDAI Aadhaar verification

---

## 3. The New Feature — Preferred Procurement Centres (Step 4)

### Purpose
Allows farmers to express ordered preferences for up to 5 procurement centres during registration. This preference data drives the AI scheduling system (Sprint 2).

### User Story
> As a farmer registering on e-Uparjan, I want to rank my preferred procurement centres so that the AI system can assign me to the most convenient available centre when the Government opens the procurement season.

### Business Rules

| Rule | How It's Implemented |
|------|----------------------|
| Preference 1 is mandatory | `z.string().min(1, ...)` in Zod schema |
| Preferences 2–5 are optional | `.optional()` in Zod schema |
| No duplicate centres allowed | Cross-field `.refine()` via Set deduplication |
| UI warns of duplicates in real time | `useWatch` + `hasDuplicates` flag disables submit |
| Peer dropdowns show "(Already Selected)" | `getOptionsForSlot()` computed per slot via `useMemo` |
| Selected centre shows info card | `CenterInfoBadge` — name, address, capacity, months |
| Real-time selection summary | Bottom of Step 4 form, updates live |

### Data Saved
```ts
{
  preference1: "pc-bpl-001",   // required
  preference2: "pc-ind-001",   // optional
  preference3: "pc-ujj-001",   // optional
  preference4: undefined,
  preference5: undefined
}
```

### AI Integration Hook (Sprint 2)
```
POST /api/v1/ai/schedule
Body:
{
  registrationId: "EU-2024-XXXXXXXX",
  preferences: ["pc-bpl-001", "pc-ind-001", "pc-ujj-001"],
  cropType: "wheat",
  expectedYield: 50.0,
  district: "bhopal"
}
Response:
{
  allocatedCentreId: "pc-bpl-001",
  centreName: "Bhopal Central Mandi Procurement Centre",
  allocationDate: "2025-02-15",
  timeSlot: "09:00–12:00",
  tokenNumber: "BPL-2025-00123"
}
```

---

## 4. Validation Details

### Step 1 — Personal Details

| Field | Rule |
|-------|------|
| Farmer Name | Required, 3–100 chars, `/^[a-zA-Z\s.]+$/` |
| Father's Name | Required, 3–100 chars, letters + spaces |
| Gender | Required, enum: male/female/other |
| Date of Birth | Required, age ≥ 18 years |
| Mobile Number | Required, `/^[6-9]\d{9}$/` |
| Aadhaar Number | Required, exactly 12 digits `/^\d{12}$/` |
| Address | Required, 10–250 characters |
| District | Required, from dropdown |
| Tehsil | Required, cascaded from District |
| Village | Required, cascaded from Tehsil |

### Step 2 — Land Details

| Field | Rule |
|-------|------|
| Survey / Khasra Number | Required, max 50 chars |
| Land Area | Required, float 0.01–999 hectares |
| Ownership Type | Required, enum: self/leased/shared |
| Irrigation Type | Required, enum: rainfed/canal/borewell/drip/sprinkler |
| Land District | Required, from dropdown |
| Land Village | Required, text |

### Step 3 — Crop Details

| Field | Rule |
|-------|------|
| Crop Type | Required, enum (10 MSP crops) |
| Season | Required, enum: kharif/rabi/zaid |
| Area Under Cultivation | Required, float 0.01–999 hectares |
| Expected Yield | Required, float 0.01–99,999 quintals |

### Step 4 — Preferred Procurement Centres

| Field | Rule |
|-------|------|
| Preference 1 | Required, must be a valid centre ID |
| Preferences 2–5 | Optional |
| Cross-field | No duplicate centre IDs across all 5 preferences |

### Step 5 — Declaration

| Field | Rule |
|-------|------|
| Agreement Checkbox | Must be `true` — `z.literal(true)` |

---

## 5. Mock Data

### Procurement Centres (13)

| ID | Name | District | Capacity |
|----|------|----------|----------|
| pc-bpl-001 | Bhopal Central Mandi Procurement Centre | Bhopal | 25,000 MT |
| pc-bpl-002 | Berasia Agricultural Procurement Centre | Bhopal | 12,000 MT |
| pc-ind-001 | Indore Krishak Mandi Centre | Indore | 30,000 MT |
| pc-ind-002 | Depalpur Gram Uparjan Kendra | Indore | 8,000 MT |
| pc-ujj-001 | Ujjain MP State Cooperative Centre | Ujjain | 20,000 MT |
| pc-ujj-002 | Tarana Kisan Seva Centre | Ujjain | 7,500 MT |
| pc-jbp-001 | Jabalpur Divisional Procurement Hub | Jabalpur | 22,000 MT |
| pc-gwa-001 | Gwalior Regional Grain Procurement Centre | Gwalior | 28,000 MT |
| pc-sag-001 | Sagar Bundelkhand Uparjan Kendra | Sagar | 15,000 MT |
| pc-rew-001 | Rewa Vindhyachal Procurement Centre | Rewa | 18,000 MT |
| pc-sat-001 | Satna Kisan Procurement Centre | Satna | 14,000 MT |
| pc-hos-001 | Hoshangabad Narmada Valley Centre | Hoshangabad | 16,000 MT |
| pc-dew-001 | Dewas Industrial Procurement Centre | Dewas | 11,000 MT |

### Districts (10)
Bhopal, Indore, Ujjain, Jabalpur, Gwalior, Sagar, Rewa, Satna, Hoshangabad, Dewas — each with 2 tehsils and 2–3 villages.

### MSP Reference (Indicative 2024-25)
| Crop | Season | MSP |
|------|--------|-----|
| Wheat | Rabi | ₹2,275/quintal |
| Paddy | Kharif | ₹2,183/quintal |
| Soybean | Kharif | ₹4,892/quintal |
| Gram | Rabi | ₹5,440/quintal |
| Mustard | Rabi | ₹5,650/quintal |

---

## 6. Screen Flow

```
/ (Landing)
│
├── /login → Farmer Login
│   └── /forgot-password → 3-step OTP reset
│
├── /gov-login → Government Official Login
├── /center-login → Procurement Centre Login
│
├── /register → Registration Start (prerequisites + overview)
│   ├── /register/personal → Step 1: Personal Details
│   ├── /register/land     → Step 2: Land Details
│   ├── /register/crop     → Step 3: Crop Details
│   ├── /register/centers  → Step 4: Preferred Centres ★
│   └── /register/declaration → Step 5: Declaration & Submit
│       └── /register/success → Acknowledgement
│
├── /help → FAQ, user guide, helpline
├── /contact → Contact form + office details
│
└── /privacy, /terms, /disclaimer, /accessibility
```

---

## 7. Accessibility Compliance (WCAG 2.1 AA)

| Criterion | Implementation |
|-----------|----------------|
| Skip to main content | First `<a>` in DOM, appears on focus |
| All form controls labelled | `<label htmlFor>` + `aria-label` on unlabelled inputs |
| Error announcement | `role="alert"` on all error messages |
| Focus management | `focus-visible` ring on all interactive elements |
| Current page indicator | `aria-current="page"` on active nav links |
| Current step indicator | `aria-current="step"` on active stepper item |
| Progress disclosure | `role="progressbar"` with `aria-valuenow/min/max` |
| Expandable controls | `aria-expanded` on accordion, dropdown, mobile menu |
| Decorative icons | `aria-hidden="true"` on all Lucide icons |
| Required fields | `aria-required` + visual asterisk + error message |
| Invalid fields | `aria-invalid` + `aria-describedby` → error ID |
| Colour contrast | ≥ 4.5:1 for all body text (WCAG AA) |
| Keyboard navigation | All interactive elements reachable by Tab |
| Zoom support | Layout works at 200% browser zoom |

---

## 8. File Count

```
Source files (src/):        54
├── Pages:                  21
├── UI Components:          12 + 1 barrel = 13
├── Layout Components:       4
├── Hooks:                   3 + 1 barrel = 4
├── Context:                 1
├── Services:                2
├── Utils:                   2
├── Constants:               2
├── Types:                   1
├── Routes:                  1
├── Styles:                  1
Config files:                5 (vite, tailwind, tsconfig×2, postcss)
Documentation:               3 (README, DEVELOPER_NOTES, PROJECT_DOCUMENTATION)
```

---

## 9. Sprint Roadmap

| Sprint | Scope |
|--------|-------|
| **Sprint 1 ✅** | Enhanced Kisan Panjiyan UI — this deliverable |
| Sprint 2 | AI scheduling API, real backend, farmer allocation dashboard |
| Sprint 3 | Government official module, season management, analytics |
| Sprint 4 | Procurement centre module, token management, real-time capacity |
| Sprint 5 | Payment integration, Aadhaar verification, mobile app, production hardening |
