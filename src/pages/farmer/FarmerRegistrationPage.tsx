// ============================================================
// e-Uparjan Sprint 4 — Farmer Registration Page /farmer/registration
// ============================================================

import React from 'react';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { StatusBadge }        from '@/components/admin/StatusBadge';
import { PreferredCentreList }from '@/components/farmer/PreferredCentreList';
import {
  FARMER_PROFILE, FARMER_LAND, FARMER_CROP, FARMER_PREFERRED_CENTRES, FARMER_SCHEDULE,
} from '@/data/farmerDashboardMockData';
import { GOVERNMENT_NAME, PORTAL_NAME } from '@/constants';

const fadeIn  = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0, transition: { duration: 0.25 } } };
const stagger = { visible: { transition: { staggerChildren: 0.07 } } };

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white border border-gov-gray-200 shadow-sm">
    <div className="px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50">
      <h2 className="text-sm font-bold text-gov-blue-800">{title}</h2>
    </div>
    <div className="p-5">{children}</div>
  </div>
);

const Row: React.FC<{ label: string; value: React.ReactNode }> = ({ label, value }) => (
  <div className="flex py-2 border-b border-gov-gray-100 last:border-0 gap-3">
    <span className="text-xs text-gov-gray-500 w-44 flex-shrink-0">{label}:</span>
    <span className="text-xs font-medium text-gov-gray-800 flex-1">{value ?? '—'}</span>
  </div>
);

export const FarmerRegistrationPage: React.FC = () => (
  <motion.div initial="hidden" animate="visible" variants={stagger}
    className="p-5 lg:p-6 space-y-6 max-w-screen-xl mx-auto">

    <motion.div variants={fadeIn}>
      <p className="text-xs text-gov-gray-400 mb-1 uppercase tracking-wider font-medium">
        {GOVERNMENT_NAME} &rsaquo; {PORTAL_NAME} &rsaquo; Farmer Portal &rsaquo; My Registration
      </p>
      <div className="flex items-center gap-3">
        <FileText size={22} className="text-gov-blue-700" aria-hidden="true" />
        <div>
          <h1 className="text-xl font-bold text-gov-blue-900">My Registration</h1>
          <p className="text-sm text-gov-gray-500 mt-0.5">View-only. All information is as submitted during Kisan Panjiyan.</p>
        </div>
      </div>
    </motion.div>

    {/* Personal Information */}
    <motion.div variants={fadeIn}>
      <Section title="Personal Information">
        <Row label="Farmer Name"         value={FARMER_PROFILE.farmerName} />
        <Row label="Father's Name"       value={FARMER_PROFILE.fatherName} />
        <Row label="Gender"              value={FARMER_PROFILE.gender} />
        <Row label="Date of Birth"       value={FARMER_PROFILE.dateOfBirth} />
        <Row label="Mobile Number"       value={FARMER_PROFILE.mobileNumber} />
        <Row label="Aadhaar (Last 4)"    value={`XXXX-XXXX-${FARMER_PROFILE.aadhaarLast4}`} />
        <Row label="District"            value={FARMER_PROFILE.district} />
        <Row label="Tehsil"              value={FARMER_PROFILE.tehsil} />
        <Row label="Village"             value={FARMER_PROFILE.village} />
        <Row label="Address"             value={FARMER_PROFILE.address} />
        <Row label="Registration Date"   value={FARMER_PROFILE.registrationDate} />
        <Row label="Registration ID"     value={<span className="font-mono">{FARMER_PROFILE.registrationId}</span>} />
        <Row label="Registration Status" value={<StatusBadge status={FARMER_PROFILE.registrationStatus} />} />
      </Section>
    </motion.div>

    {/* Land Information */}
    <motion.div variants={fadeIn}>
      <Section title="Land Information">
        <Row label="Survey / Khasra No." value={FARMER_LAND.surveyNumber} />
        <Row label="Land Area"           value={`${FARMER_LAND.landAreaHa} Hectares`} />
        <Row label="Ownership Type"      value={FARMER_LAND.ownershipType} />
        <Row label="Irrigation Type"     value={FARMER_LAND.irrigationType} />
        <Row label="Land District"       value={FARMER_LAND.landDistrict} />
        <Row label="Land Village"        value={FARMER_LAND.landVillage} />
      </Section>
    </motion.div>

    {/* Crop Information */}
    <motion.div variants={fadeIn}>
      <Section title="Crop Information">
        <Row label="Crop Type"              value={FARMER_CROP.cropType} />
        <Row label="Season"                 value={FARMER_CROP.season} />
        <Row label="Area Under Cultivation" value={`${FARMER_CROP.areaUnderCultivation} Hectares`} />
        <Row label="Expected Yield"         value={`${FARMER_CROP.expectedYieldMT} Metric Tonnes`} />
      </Section>
    </motion.div>

    {/* Preferred Centres */}
    <motion.div variants={fadeIn}>
      <PreferredCentreList
        centres={FARMER_PREFERRED_CENTRES}
        assignedCentre={FARMER_SCHEDULE.assignedCentreName}
      />
    </motion.div>

    <div className="h-4" aria-hidden="true" />
  </motion.div>
);
