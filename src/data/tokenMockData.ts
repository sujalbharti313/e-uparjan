// ============================================================
// e-Uparjan Sprint 2B — Token Mock Data
// ============================================================

export type TokenStatus = 'generated' | 'called' | 'in-progress' | 'completed' | 'expired';

export interface TokenSummary {
  tokensGenerated:     number;
  tokensUsed:          number;
  tokensPending:       number;
  farmersAwaitingProc: number;
}

export interface TokenRow {
  tokenNumber:     string;
  registrationId:  string;
  farmerName:      string;
  centre:          string;
  procurementDate: string;
  status:          TokenStatus;
}

export const TOKEN_SUMMARY: TokenSummary = {
  tokensGenerated:     11430,
  tokensUsed:          4280,
  tokensPending:       7150,
  farmersAwaitingProc: 7150,
};

export const TOKEN_ROWS: TokenRow[] = [
  { tokenNumber: 'TKN-BPL-0001', registrationId: 'EU-2025-A4X9KP', farmerName: 'Ramesh Kumar Yadav',     centre: 'Bhopal Central Mandi Centre',        procurementDate: '15 Feb 2026', status: 'generated'   },
  { tokenNumber: 'TKN-IND-0001', registrationId: 'EU-2025-B7M2QR', farmerName: 'Sunita Devi Patel',      centre: 'Depalpur Gram Uparjan Kendra',        procurementDate: '16 Feb 2026', status: 'generated'   },
  { tokenNumber: 'TKN-GWA-0001', registrationId: 'EU-2025-C3N8TS', farmerName: 'Mahesh Singh Rajput',    centre: 'Gwalior Regional Grain Centre',       procurementDate: '17 Feb 2026', status: 'called'      },
  { tokenNumber: 'TKN-UJJ-0001', registrationId: 'EU-2025-D6P1LW', farmerName: 'Laxmi Bai Verma',        centre: 'Ujjain MP State Cooperative Centre',  procurementDate: '18 Feb 2026', status: 'in-progress' },
  { tokenNumber: 'TKN-JBP-0001', registrationId: 'EU-2025-E9Q4VX', farmerName: 'Arvind Kumar Tiwari',    centre: 'Jabalpur Divisional Procurement Hub', procurementDate: '19 Feb 2026', status: 'completed'   },
  { tokenNumber: 'TKN-REW-0001', registrationId: 'EU-2025-F2R7YZ', farmerName: 'Geeta Kumari Sharma',    centre: 'Rewa Vindhyachal Centre',             procurementDate: '20 Feb 2026', status: 'generated'   },
  { tokenNumber: 'TKN-SAG-0001', registrationId: 'EU-2025-G5S0MA', farmerName: 'Dinesh Prasad Gupta',    centre: 'Sagar Bundelkhand Kendra',            procurementDate: '21 Feb 2026', status: 'completed'   },
  { tokenNumber: 'TKN-IND-0002', registrationId: 'EU-2025-H8T3NB', farmerName: 'Pradeep Singh Chauhan',  centre: 'Indore Krishak Mandi Centre',         procurementDate: '15 Feb 2026', status: 'expired'     },
  { tokenNumber: 'TKN-BPL-0002', registrationId: 'EU-2025-I1U6PC', farmerName: 'Meena Devi Prajapati',   centre: 'Berasia Agricultural Centre',         procurementDate: '22 Feb 2026', status: 'generated'   },
  { tokenNumber: 'TKN-HOS-0001', registrationId: 'EU-2025-J4V9QD', farmerName: 'Rajendra Prasad Mishra', centre: 'Hoshangabad Narmada Valley Centre',   procurementDate: '18 Feb 2026', status: 'in-progress' },
];
