// ============================================================
// e-Uparjan Sprint 1 — Mock Data
// Source: Madhya Pradesh e-Uparjan Research Report
// ============================================================

import type { ProcurementCenter, District } from '@/types';

// ─── Districts of Madhya Pradesh ─────────────────────────────

export const MP_DISTRICTS: District[] = [
  {
    id: 'bhopal',
    name: 'Bhopal',
    tehsils: [
      {
        id: 'bhopal-city', name: 'Bhopal City',
        villages: [
          { id: 'bairagarh', name: 'Bairagarh' },
          { id: 'misrod',    name: 'Misrod' },
          { id: 'ratibad',   name: 'Ratibad' },
        ],
      },
      {
        id: 'berasia', name: 'Berasia',
        villages: [
          { id: 'berasia-village', name: 'Berasia' },
          { id: 'raisen-road',     name: 'Raisen Road' },
        ],
      },
    ],
  },
  {
    id: 'indore',
    name: 'Indore',
    tehsils: [
      {
        id: 'indore-city', name: 'Indore City',
        villages: [
          { id: 'mhow',     name: 'Mhow' },
          { id: 'palda',    name: 'Palda' },
          { id: 'rajendra', name: 'Rajendra Nagar' },
        ],
      },
      {
        id: 'depalpur', name: 'Depalpur',
        villages: [
          { id: 'depalpur-v', name: 'Depalpur' },
          { id: 'hatod',      name: 'Hatod' },
        ],
      },
    ],
  },
  {
    id: 'ujjain',
    name: 'Ujjain',
    tehsils: [
      {
        id: 'ujjain-city', name: 'Ujjain City',
        villages: [
          { id: 'maksi',    name: 'Maksi' },
          { id: 'nagda',    name: 'Nagda' },
        ],
      },
      {
        id: 'tarana', name: 'Tarana',
        villages: [
          { id: 'tarana-v', name: 'Tarana' },
          { id: 'unhel',    name: 'Unhel' },
        ],
      },
    ],
  },
  {
    id: 'jabalpur',
    name: 'Jabalpur',
    tehsils: [
      {
        id: 'jabalpur-city', name: 'Jabalpur City',
        villages: [
          { id: 'sihora',    name: 'Sihora' },
          { id: 'kundam',    name: 'Kundam' },
        ],
      },
      {
        id: 'patan-jbp', name: 'Patan',
        villages: [
          { id: 'patan-v', name: 'Patan' },
          { id: 'murwara', name: 'Murwara' },
        ],
      },
    ],
  },
  {
    id: 'gwalior',
    name: 'Gwalior',
    tehsils: [
      {
        id: 'gwalior-city', name: 'Gwalior City',
        villages: [
          { id: 'lashkar',  name: 'Lashkar' },
          { id: 'morar',    name: 'Morar' },
        ],
      },
      {
        id: 'bhitarwar', name: 'Bhitarwar',
        villages: [
          { id: 'bhitarwar-v', name: 'Bhitarwar' },
          { id: 'dabra',       name: 'Dabra' },
        ],
      },
    ],
  },
  {
    id: 'sagar',
    name: 'Sagar',
    tehsils: [
      {
        id: 'sagar-city', name: 'Sagar City',
        villages: [
          { id: 'khurai',  name: 'Khurai' },
          { id: 'banda',   name: 'Banda' },
        ],
      },
    ],
  },
  {
    id: 'rewa',
    name: 'Rewa',
    tehsils: [
      {
        id: 'rewa-city', name: 'Rewa City',
        villages: [
          { id: 'mauganj', name: 'Mauganj' },
          { id: 'sirmour', name: 'Sirmour' },
        ],
      },
    ],
  },
  {
    id: 'satna',
    name: 'Satna',
    tehsils: [
      {
        id: 'satna-city', name: 'Satna City',
        villages: [
          { id: 'nagod',  name: 'Nagod' },
          { id: 'maihar', name: 'Maihar' },
        ],
      },
    ],
  },
  {
    id: 'hoshangabad',
    name: 'Hoshangabad',
    tehsils: [
      {
        id: 'hoshangabad-city', name: 'Hoshangabad City',
        villages: [
          { id: 'itarsi', name: 'Itarsi' },
          { id: 'sohagpur', name: 'Sohagpur' },
        ],
      },
    ],
  },
  {
    id: 'dewas',
    name: 'Dewas',
    tehsils: [
      {
        id: 'dewas-city', name: 'Dewas City',
        villages: [
          { id: 'tonkkhurd', name: 'Tonk Khurd' },
          { id: 'kannod',    name: 'Kannod' },
        ],
      },
    ],
  },
];

// ─── Procurement Centers ──────────────────────────────────────

export const PROCUREMENT_CENTERS: ProcurementCenter[] = [
  {
    id: 'pc-bpl-001',
    name: 'Bhopal Central Mandi Procurement Centre',
    district: 'Bhopal',
    tehsil: 'Bhopal City',
    address: 'Karond Bypass Road, Bhopal – 462038',
    capacity: 25000,
    operationalMonths: ['February', 'March', 'April', 'May'],
  },
  {
    id: 'pc-bpl-002',
    name: 'Berasia Agricultural Procurement Centre',
    district: 'Bhopal',
    tehsil: 'Berasia',
    address: 'Berasia Main Road, Bhopal – 462046',
    capacity: 12000,
    operationalMonths: ['February', 'March', 'April'],
  },
  {
    id: 'pc-ind-001',
    name: 'Indore Krishak Mandi Centre',
    district: 'Indore',
    tehsil: 'Indore City',
    address: 'Loha Mandi Road, Indore – 452001',
    capacity: 30000,
    operationalMonths: ['February', 'March', 'April', 'May'],
  },
  {
    id: 'pc-ind-002',
    name: 'Depalpur Gram Uparjan Kendra',
    district: 'Indore',
    tehsil: 'Depalpur',
    address: 'Depalpur, Indore – 453115',
    capacity: 8000,
    operationalMonths: ['March', 'April'],
  },
  {
    id: 'pc-ujj-001',
    name: 'Ujjain Madhya Pradesh State Cooperative Centre',
    district: 'Ujjain',
    tehsil: 'Ujjain City',
    address: 'Freeganj Road, Ujjain – 456001',
    capacity: 20000,
    operationalMonths: ['February', 'March', 'April', 'May'],
  },
  {
    id: 'pc-ujj-002',
    name: 'Tarana Kisan Seva Procurement Centre',
    district: 'Ujjain',
    tehsil: 'Tarana',
    address: 'Tarana, Ujjain – 456335',
    capacity: 7500,
    operationalMonths: ['March', 'April'],
  },
  {
    id: 'pc-jbp-001',
    name: 'Jabalpur Divisional Procurement Hub',
    district: 'Jabalpur',
    tehsil: 'Jabalpur City',
    address: 'Adhartal Road, Jabalpur – 482001',
    capacity: 22000,
    operationalMonths: ['February', 'March', 'April'],
  },
  {
    id: 'pc-gwa-001',
    name: 'Gwalior Regional Grain Procurement Centre',
    district: 'Gwalior',
    tehsil: 'Gwalior City',
    address: 'Lashkar, Gwalior – 474001',
    capacity: 28000,
    operationalMonths: ['March', 'April', 'May'],
  },
  {
    id: 'pc-sag-001',
    name: 'Sagar Bundelkhand Uparjan Kendra',
    district: 'Sagar',
    tehsil: 'Sagar City',
    address: 'Sagar Bypass, Sagar – 470001',
    capacity: 15000,
    operationalMonths: ['March', 'April'],
  },
  {
    id: 'pc-rew-001',
    name: 'Rewa Vindhyachal Procurement Centre',
    district: 'Rewa',
    tehsil: 'Rewa City',
    address: 'Rewa Mandi Road, Rewa – 486001',
    capacity: 18000,
    operationalMonths: ['February', 'March', 'April'],
  },
  {
    id: 'pc-sat-001',
    name: 'Satna Kisan Procurement Centre',
    district: 'Satna',
    tehsil: 'Satna City',
    address: 'Maihar Road, Satna – 485001',
    capacity: 14000,
    operationalMonths: ['March', 'April'],
  },
  {
    id: 'pc-hos-001',
    name: 'Hoshangabad Narmada Valley Centre',
    district: 'Hoshangabad',
    tehsil: 'Hoshangabad City',
    address: 'Narmada Road, Hoshangabad – 461001',
    capacity: 16000,
    operationalMonths: ['February', 'March', 'April'],
  },
  {
    id: 'pc-dew-001',
    name: 'Dewas Industrial Procurement Centre',
    district: 'Dewas',
    tehsil: 'Dewas City',
    address: 'Industrial Area, Dewas – 455001',
    capacity: 11000,
    operationalMonths: ['March', 'April'],
  },
];

// ─── Helper: Flat district names for dropdowns ────────────────

export const DISTRICT_OPTIONS = MP_DISTRICTS.map((d) => ({
  value: d.id,
  label: d.name,
}));

// ─── Helper: Get tehsils by district ─────────────────────────

export const getTehsilsByDistrict = (districtId: string) => {
  const district = MP_DISTRICTS.find((d) => d.id === districtId);
  return district ? district.tehsils.map((t) => ({ value: t.id, label: t.name })) : [];
};

// ─── Helper: Get villages by tehsil ──────────────────────────

export const getVillagesByTehsil = (districtId: string, tehsilId: string) => {
  const district = MP_DISTRICTS.find((d) => d.id === districtId);
  if (!district) return [];
  const tehsil = district.tehsils.find((t) => t.id === tehsilId);
  return tehsil ? tehsil.villages.map((v) => ({ value: v.id, label: v.name })) : [];
};

// ─── Helper: Procurement center options for dropdowns ────────

export const PROCUREMENT_CENTER_OPTIONS = PROCUREMENT_CENTERS.map((c) => ({
  value: c.id,
  label: `${c.name} — ${c.district}`,
}));
