export type NavId = 'ecosystem' | 'organisations' | 'operations' | 'library';
export type ContextId = 'framework' | 'airline' | 'caa' | 'ato' | 'engineering';
export type OrgId = 'airline' | 'caa' | 'ato' | 'engineering';
export type OrgTag = 'CAA' | 'Airline' | 'ATO' | 'MRO';
export type OpsTabId = 'training' | 'scheduling' | 'safety' | 'audits' | 'engineering' | 'expiry';

export const IMAGES = {
  framework: '/src/assets/images/globe_framework_1797682878257.jpg',
  airline: '/src/assets/images/aircraft_hero_1797682878925.jpg',
  caa: '/src/assets/images/caa_tower_1797682879500.jpg',
  ato: '/src/assets/images/ato_simulator_1797682879147.jpg',
  engineering: '/src/assets/images/mro_engine_1797682879813.jpg',
} as const;

export interface ContextEntity {
  id: ContextId;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  entityName: string;
  entityCode: string;
  jurisdiction: string;
  connectedOrgs: string[];
  standards: string[];
  departments?: string[];
  programmes?: string[];
  simulators?: string;
  instructors?: string;
  qualifications?: string[];
  branches?: string[];
  activities?: string[];
}

export const CONTEXTS: Record<ContextId, ContextEntity> = {
  framework: {
    id: 'framework',
    label: 'Global Framework',
    title: 'Global Aviation Ecosystem',
    subtitle: 'International conventions, ICAO Annexes 1–19, and sovereign regulatory alignment',
    image: IMAGES.framework,
    imageAlt: 'Global aviation network sphere with international flight corridors',
    entityName: 'ICAO & Chicago Convention 1944',
    entityCode: 'INT-CONV-1944',
    jurisdiction: '193 Contracting States',
    connectedOrgs: [
      'State Civil Aviation Authorities (CAA)',
      'Commercial Airlines (AOC)',
      'Approved Training Organisations (ATO)',
      'Part-145 Maintenance (MRO)',
    ],
    standards: [
      'ICAO Annex 1 — Personnel Licensing',
      'ICAO Annex 6 — Operation of Aircraft',
      'ICAO Annex 8 — Airworthiness',
      'ICAO Annex 19 — Safety Management',
    ],
    branches: ['Aviation Legal System', 'ICAO SARPs & PANS', 'EASA Implementing Rules', 'IATA IOSA / ISAGO'],
  },
  airline: {
    id: 'airline',
    label: 'Airline',
    title: 'Global Aviation Ecosystem',
    subtitle: 'Commercial Air Operator Certificate (AOC) fleet readiness, crew legality, and dispatch',
    image: IMAGES.airline,
    imageAlt: 'Commercial passenger twin-jet aircraft in clean white and navy livery',
    entityName: 'Jetstream International Airways (AOC-004)',
    entityCode: 'KWI · OKBK / AOC-004',
    jurisdiction: 'Kuwait DGCA (OKAC) · EASA TCO',
    connectedOrgs: [
      'Kuwait DGCA (Regulator)',
      'Gulf Flight Academy (ATO)',
      'Horizon Part-145 (MRO)',
      'AeMC Aero-Medical Centre',
    ],
    departments: [
      'Flight Operations',
      'Crew Management',
      'Training & Checking',
      'Safety Management',
      'Compliance Monitoring',
      'Engineering (CAMO)',
    ],
    standards: ['ICAO Annex 6 Part I', 'EASA Part-ORO.FTL', 'IOSA ISM Ed. 16'],
    activities: [
      '42 Active Aircraft Sectors Today',
      '148 Flight Crew & 180 Cabin Crew',
      'Real-Time FTL & Licence Gatekeeping',
    ],
  },
  caa: {
    id: 'caa',
    label: 'CAA',
    title: 'Global Aviation Ecosystem',
    subtitle: 'State regulatory oversight, AOC certification, inspector surveillance, and USOAP compliance',
    image: IMAGES.caa,
    imageAlt: 'International airport Air Traffic Control tower and civil aviation authority complex',
    entityName: 'Directorate General of Civil Aviation (DGCA)',
    entityCode: 'OKAC · STATE AUTHORITY',
    jurisdiction: 'Sovereign State Airspace & Registry',
    connectedOrgs: [
      'Jetstream Airways (AOC-004)',
      'Gulf Flight Academy (ATO-011)',
      'Horizon MRO (Part-145-08)',
    ],
    standards: [
      'USOAP-CMA 8 Critical Elements',
      'State Safety Programme (SSP)',
      'Doc 9841 ATO Approvals',
    ],
    branches: [
      'Flight Operations Inspectorate',
      'Personnel Licensing (PEL)',
      'Airworthiness Directorate',
      'Aviation Security (AVSEC)',
    ],
  },
  ato: {
    id: 'ato',
    label: 'ATO',
    title: 'Global Aviation Ecosystem',
    subtitle: 'Approved Training Organisation: Level D simulators, EBT programmes, and licence issuance',
    image: IMAGES.ato,
    imageAlt: 'Level D full-flight simulator and glass cockpit training environment',
    entityName: 'Gulf Aviation Training Academy (ATO-011)',
    entityCode: 'DOC 9841 · FSTD LEVEL D',
    jurisdiction: 'DGCA & EASA Approved ATO',
    connectedOrgs: [
      'Jetstream Airways (Partner AOC)',
      'Kuwait DGCA (Examiner Oversight)',
    ],
    programmes: [
      'A320neo / A350 Type Rating',
      'Mixed Evidence-Based Training (EBT)',
      'Command Upgrade & LIFUS',
      'TRI / TRE Standardization',
    ],
    instructors: '28 Active TRI / TRE / SFE Examiners',
    simulators: '4 Level D Full-Flight Simulators (A320, A350, B777, B737 MAX)',
    qualifications: ['Part-FCL.905 TRI', 'Part-FCL.1005 TRE', 'Doc 9995 EBT Assessment'],
    standards: ['ICAO Doc 9841', 'ICAO Doc 9995 EBT', 'EASA Part-FCL'],
  },
  engineering: {
    id: 'engineering',
    label: 'Engineering',
    title: 'Global Aviation Ecosystem',
    subtitle: 'Part-145 base & line maintenance, Part-66 certifying engineers, and continuing airworthiness',
    image: IMAGES.engineering,
    imageAlt: 'Commercial high-bypass turbofan engine inside a bright Part-145 maintenance hangar',
    entityName: 'Horizon Aerospace Engineering (Part-145-08)',
    entityCode: 'EASA PART-145 · PART-66',
    jurisdiction: 'DGCA & EASA Part-145 Approved',
    connectedOrgs: [
      'Jetstream Airways (CAMO)',
      'Kuwait DGCA Airworthiness',
      'OEM Airbus / Boeing Support',
    ],
    standards: [
      'EASA Part-145 MOE Rev 9',
      'Part-66 B1.1 / B2 Licensing',
      'ICAO Annex 8 Airworthiness',
    ],
    branches: [
      'Base Maintenance Hangar',
      'Line Release & AOG',
      'NDT & Engine Shop',
      'Quality & Tool Calibration',
    ],
  },
};

export interface EcosystemModule {
  id: ContextId | 'safety';
  title: string;
  desc: string;
  image: string | null;
  action: string;
  wide?: boolean;
}

export const ECOSYSTEM_MODULES: EcosystemModule[] = [
  {
    id: 'framework',
    title: 'Global Aviation Framework',
    desc: 'International conventions, ICAO Annexes, and sovereign regulatory relationships.',
    image: IMAGES.framework,
    action: 'Explore Framework',
    wide: true,
  },
  {
    id: 'caa',
    title: 'Civil Aviation Authorities',
    desc: 'National authorities, AOC certification, licensing, and inspector oversight.',
    image: IMAGES.caa,
    action: 'Inspect Authority',
  },
  {
    id: 'airline',
    title: 'Airline Organisations',
    desc: 'Airline organisational trees, flight operations, and fleet readiness.',
    image: IMAGES.airline,
    action: 'Explore Airline',
  },
  {
    id: 'ato',
    title: 'Training Organisations',
    desc: 'Flight simulators, instructors, EBT programmes, and qualification records.',
    image: IMAGES.ato,
    action: 'Open ATO Suite',
  },
  {
    id: 'engineering',
    title: 'Engineering & Maintenance',
    desc: 'Part-66 certifying staff, Part-145 hangar releases, and airworthiness.',
    image: IMAGES.engineering,
    action: 'Open Engineering',
  },
  {
    id: 'safety',
    title: 'Safety & Compliance',
    desc: 'SMS hazard matrix, audit findings, corrective actions, and verification.',
    image: null,
    action: 'Open Safety & Audits',
    wide: true,
  },
];

export interface OrgNode {
  id: string;
  title: string;
  type: string;
  icon: 'compass' | 'users' | 'graduation' | 'shield' | 'badge-check' | 'wrench' | 'landmark' | 'folder' | 'id-card' | 'plane' | 'book' | 'monitor' | 'award' | 'factory';
  hasSubTree?: boolean;
  children: string[];
}

export interface OrgTree {
  root: {
    id: string;
    title: string;
    type: string;
    icon: 'plane' | 'landmark' | 'graduation' | 'wrench';
  };
  nodes: OrgNode[];
}

export const ORG_TREES: Record<OrgId, OrgTree> = {
  airline: {
    root: { id: 'air-root', title: 'Jetstream Airways (AOC-004)', type: 'Commercial Air Operator', icon: 'plane' },
    nodes: [
      { id: 'flt-ops', title: 'Flight Operations', type: 'OM-A / Dispatch', icon: 'compass', children: ['Route Qualification', 'IOCC Flight Watch', 'MEL Governance'] },
      { id: 'crew-mgmt', title: 'Crew Management', type: 'Roster & FTL', icon: 'users', children: ['FTL 28-Day Rolling', 'Manpower Capacity', 'Crew Pairing'] },
      {
        id: 'trn-chk',
        title: 'Training and Checking',
        type: 'Sub-Tree Available',
        icon: 'graduation',
        hasSubTree: true,
        children: [
          'Pilot Training',
          'Cabin Crew Training',
          'Recurrent Training',
          'Simulator Training',
          'Proficiency Checks',
          'Command Upgrade',
          'TRI/TRE/SFI/SFE Qualifications',
        ],
      },
      { id: 'sms', title: 'Safety Management', type: 'ICAO Annex 19', icon: 'shield', children: ['5×5 Risk Matrix', 'FDM Exceedances', 'Safety Investigations'] },
      { id: 'comp', title: 'Compliance', type: 'QMS & Audits', icon: 'badge-check', children: ['Internal Audit Plan', 'CAA Findings & CAPA', 'IOSA Readiness'] },
      { id: 'eng', title: 'Engineering', type: 'CAMO / Part-145', icon: 'wrench', children: ['AMP Maintenance', 'AD/SB Tracking', 'Line Release'] },
      { id: 'mgmt', title: 'Management', type: 'Accountable Mgr', icon: 'landmark', children: ['Management Review', 'Postholders', 'OpSpecs'] },
      { id: 'docs', title: 'Documents and Registers', type: 'Controlled Library', icon: 'folder', children: ['OM-A / OM-B / OM-C', 'Linked ATO Manuals', 'State Directives'] },
    ],
  },
  caa: {
    root: { id: 'caa-root', title: 'Kuwait DGCA (OKAC)', type: 'National Civil Aviation Authority', icon: 'landmark' },
    nodes: [
      { id: 'caa-pel', title: 'Personnel Licensing (PEL)', type: 'Annex 1 Oversight', icon: 'id-card', children: ['ATPL / CPL Issuance', 'TRE Designation', 'Medical Validation'] },
      { id: 'caa-ops', title: 'Flight Operations Inspectorate', type: 'AOC Surveillance', icon: 'plane', children: ['5-Phase AOC Cert', 'Ramp Inspections', 'FRMS Approvals'] },
      { id: 'caa-ato', title: 'ATO & FSTD Oversight', type: 'Doc 9841 / 9625', icon: 'graduation', children: ['Level D QTG', 'EBT Programme Approval', 'Examiner Audits'] },
      { id: 'caa-air', title: 'Airworthiness Directorate', type: 'Annex 8 / Part-145', icon: 'wrench', children: ['ARC Renewals', 'Part-145 Audits', 'AD Compliance'] },
    ],
  },
  ato: {
    root: { id: 'ato-root', title: 'Gulf Aviation Training Academy (ATO-011)', type: 'Approved Training Organisation', icon: 'graduation' },
    nodes: [
      { id: 'ato-ebt', title: 'EBT & Type Rating', type: 'Doc 9995 / Part-FCL', icon: 'book', children: ['A320neo Type Rating', 'A350 Differences', 'Mixed EBT Modules'] },
      { id: 'ato-sim', title: 'Simulator Operations', type: '4× Level D FFS', icon: 'monitor', children: ['FFS-01 A320', 'FFS-02 A350', 'Annual QTG Log'] },
      { id: 'ato-inst', title: 'Instructors & Examiners', type: 'TRI / TRE / SFE', icon: 'award', children: ['Standardization', 'Examiner Briefings', 'Synced Check Records'] },
      { id: 'ato-docs', title: 'Linked Training Documents', type: 'Shared with AOC', icon: 'folder', children: ['Training Manual Part A-D', 'EBT Syllabi', 'Check Forms'] },
    ],
  },
  engineering: {
    root: { id: 'mro-root', title: 'Horizon Aerospace Engineering (Part-145-08)', type: 'Approved Maintenance Organisation', icon: 'wrench' },
    nodes: [
      { id: 'mro-base', title: 'Base Maintenance Hangar', type: 'C-Check / Structural', icon: 'factory', children: ['Bay 1: A330-900', 'Bay 2: B777-300ER', 'NDT & Composites'] },
      { id: 'mro-line', title: 'Line Maintenance & AOG', type: 'KWI / DXB / ATH', icon: 'wrench', children: ['Transit Checks', 'MEL Deferrals', 'CRS Sign-Off'] },
      { id: 'mro-p66', title: 'Part-66 Certifying Staff', type: 'B1.1 & B2 Auth', icon: 'id-card', children: ['Type Authorizations', 'EWIS & Fuel Tank', 'Human Factors'] },
      { id: 'mro-docs', title: 'Technical Records & MOE', type: 'Shared with CAMO', icon: 'folder', children: ['MOE Rev 9', 'Task Card Revisions', 'Calibration Logs'] },
    ],
  },
};

export interface AviationDocument {
  id: string;
  folder: string;
  title: string;
  version: string;
  date: string;
  scope: string;
  linkedOrgs: OrgTag[];
  summary: string;
}

export const INITIAL_DOCS: AviationDocument[] = [
  {
    id: 'DOC-ANX1-14',
    folder: 'ICAO Annexes',
    title: 'ICAO Annex 1 — Personnel Licensing (14th Ed.)',
    version: 'v14.2',
    date: '2026-01-15',
    scope: 'Regulatory Public',
    linkedOrgs: ['CAA', 'Airline', 'ATO', 'MRO'],
    summary: 'International SARPs governing flight crew licensing, medical fitness, and language proficiency.',
  },
  {
    id: 'DOC-CONV-44',
    folder: 'International Conventions',
    title: 'Chicago Convention on International Civil Aviation',
    version: 'v9.0',
    date: '2025-10-01',
    scope: 'Sovereign Treaty',
    linkedOrgs: ['CAA', 'Airline'],
    summary: 'Foundational treaty establishing sovereignty of airspace and ICAO mandate.',
  },
  {
    id: 'DOC-DGCA-PEL',
    folder: 'National Aviation Regulations',
    title: 'DGCA PEL-01 National Flight Crew Licensing Order',
    version: 'v4.1',
    date: '2026-03-10',
    scope: 'CAA & Operators',
    linkedOrgs: ['CAA', 'Airline', 'ATO'],
    summary: 'State implementing regulation for ATPL, MPL, LPC/OPC, and foreign licence validation.',
  },
  {
    id: 'DOC-OMA-14',
    folder: 'Operations Manuals',
    title: 'Jetstream Operations Manual Part A (OM-A)',
    version: 'Rev 14',
    date: '2026-04-02',
    scope: 'Airline & CAA',
    linkedOrgs: ['Airline', 'CAA'],
    summary: 'General operational policies, FTL scheme, commander authority, and dispatch procedures.',
  },
  {
    id: 'DOC-EBT-2026',
    folder: 'Training Documents',
    title: 'Mixed Evidence-Based Training (EBT) Programme',
    version: 'v3.4',
    date: '2026-05-12',
    scope: 'Shared: CAA ↔ Airline ↔ ATO',
    linkedOrgs: ['CAA', 'Airline', 'ATO'],
    summary: 'Approved recurrent simulator assessment programme linking ATO check results directly to Airline & CAA.',
  },
  {
    id: 'DOC-SMS-9859',
    folder: 'Safety Manuals',
    title: 'Safety Management System (SMS) Manual & 5×5 Matrix',
    version: 'v5.0',
    date: '2026-02-20',
    scope: 'All Organisations',
    linkedOrgs: ['Airline', 'CAA', 'ATO', 'MRO'],
    summary: 'Hazard reporting, FDM exceedance taxonomy, and risk tolerability governance.',
  },
  {
    id: 'DOC-CAPA-05',
    folder: 'Compliance Documents',
    title: 'Compliance Monitoring & CAPA Closure Procedure',
    version: 'v2.8',
    date: '2026-03-28',
    scope: 'QMS & CAA',
    linkedOrgs: ['Airline', 'CAA', 'MRO'],
    summary: 'Level 1/2 finding classification, 5-Why root cause, and 30/15/7-day closure workflow.',
  },
  {
    id: 'DOC-MOE-09',
    folder: 'Engineering Records',
    title: 'Part-145 Maintenance Organisation Exposition (MOE)',
    version: 'Rev 9',
    date: '2026-06-01',
    scope: 'MRO, CAMO & CAA',
    linkedOrgs: ['MRO', 'Airline', 'CAA'],
    summary: 'Scope of work, Part-66 certifying staff register, and Certificate of Release to Service rules.',
  },
];

export interface FolderItem {
  id: string;
  desc: string;
  preview: 'aircraft' | 'sim' | 'engine' | 'caa' | 'treaty' | 'annex' | 'safety' | 'audit';
}

export const FOLDERS: FolderItem[] = [
  { id: 'International Conventions', desc: 'Chicago 1944, Tokyo 1963, Montreal treaties', preview: 'treaty' },
  { id: 'ICAO Annexes', desc: 'Annexes 1, 6, 8, 13, 17, 19 SARPs', preview: 'annex' },
  { id: 'National Aviation Regulations', desc: 'State CAA orders, PEL, and OpSpecs', preview: 'caa' },
  { id: 'Operations Manuals', desc: 'OM-A, OM-B, MEL, and dispatch SOPs', preview: 'aircraft' },
  { id: 'Training Documents', desc: 'EBT syllabi, FSTD manuals, TRI/TRE guides', preview: 'sim' },
  { id: 'Safety Manuals', desc: 'SMS framework, FDM, and TEM protocols', preview: 'safety' },
  { id: 'Compliance Documents', desc: 'Audit schedules, IOSA, and CAPA records', preview: 'audit' },
  { id: 'Engineering Records', desc: 'MOE Part-145, AD/SB, and Part-66 logs', preview: 'engine' },
];

export interface CrewQualification {
  name: string;
  exp: string;
  days: number;
}

export interface CrewMember {
  id: string;
  name: string;
  role: 'Pilot' | 'Cabin Crew' | 'Engineer';
  rank: string;
  fleet: string;
  base: string;
  license: string;
  daysLeft: number;
  status: 'Overdue' | '7-Day' | '15-Day' | '30-Day' | 'Valid';
  hours28d: number;
  hours12m: number;
  quals: CrewQualification[];
}

export const INITIAL_CREW: CrewMember[] = [
  {
    id: 'c1',
    name: 'Capt. Tariq Al-Mansoor',
    role: 'Pilot',
    rank: 'Captain / TRE',
    fleet: 'A320',
    base: 'KWI',
    license: 'KWI-ATPL-4419',
    daysLeft: 0,
    status: 'Overdue',
    hours28d: 64,
    hours12m: 780,
    quals: [
      { name: 'LPC (A320)', exp: '2026-12-18', days: 0 },
      { name: 'Class 1 Medical', exp: '2027-04-12', days: 114 },
    ],
  },
  {
    id: 'c2',
    name: 'Capt. Elena Papadopoulos',
    role: 'Pilot',
    rank: 'Captain / TRI',
    fleet: 'A350',
    base: 'ATH',
    license: 'HCAA-ATPL-8821',
    daysLeft: 4,
    status: '7-Day',
    hours28d: 88,
    hours12m: 840,
    quals: [
      { name: 'Class 1 Medical', exp: '2026-12-23', days: 4 },
      { name: 'LPC (A350)', exp: '2027-05-10', days: 142 },
    ],
  },
  {
    id: 'c3',
    name: 'FO Faisal Al-Sabah',
    role: 'Pilot',
    rank: 'Senior First Officer',
    fleet: 'B777',
    base: 'KWI',
    license: 'KWI-CPL-9104',
    daysLeft: 6,
    status: '7-Day',
    hours28d: 82,
    hours12m: 810,
    quals: [
      { name: 'OPC (B777)', exp: '2026-12-25', days: 6 },
      { name: 'CRM Recurrent', exp: '2027-07-11', days: 204 },
    ],
  },
  {
    id: 'c4',
    name: 'Eng. Omar Al-Hashimi',
    role: 'Engineer',
    rank: 'B1.1 / B2 Certifying Eng',
    fleet: 'A350',
    base: 'DXB',
    license: 'GCAA-P66-3310',
    daysLeft: 0,
    status: 'Overdue',
    hours28d: 72,
    hours12m: 740,
    quals: [
      { name: 'Part-66 B1.1 Auth', exp: '2026-12-18', days: 0 },
      { name: 'EWIS Recurrent', exp: '2027-04-01', days: 103 },
    ],
  },
  {
    id: 'c5',
    name: 'FO Marcus Vance',
    role: 'Pilot',
    rank: 'First Officer',
    fleet: 'B737 MAX',
    base: 'DXB',
    license: 'GCAA-ATPL-7742',
    daysLeft: 14,
    status: '15-Day',
    hours28d: 91,
    hours12m: 865,
    quals: [
      { name: 'LPC (B737 MAX)', exp: '2027-01-02', days: 14 },
      { name: 'Class 1 Medical', exp: '2027-06-18', days: 181 },
    ],
  },
  {
    id: 'c6',
    name: 'SCCM Nadia Al-Kuwari',
    role: 'Cabin Crew',
    rank: 'Senior Cabin Crew',
    fleet: 'B777',
    base: 'KWI',
    license: 'KWI-CC-5120',
    daysLeft: 24,
    status: '30-Day',
    hours28d: 76,
    hours12m: 790,
    quals: [
      { name: 'SEP Wet Drill', exp: '2027-01-12', days: 24 },
      { name: 'Dangerous Goods', exp: '2027-03-22', days: 93 },
    ],
  },
  {
    id: 'c7',
    name: 'Capt. Layla Al-Harbi',
    role: 'Pilot',
    rank: 'Fleet Chief Pilot',
    fleet: 'G650',
    base: 'KWI',
    license: 'KWI-ATPL-2091',
    daysLeft: 142,
    status: 'Valid',
    hours28d: 58,
    hours12m: 620,
    quals: [
      { name: 'Class 1 Medical', exp: '2027-05-09', days: 142 },
      { name: 'G650 LPC/OPC', exp: '2027-08-22', days: 246 },
    ],
  },
  {
    id: 'c8',
    name: 'Eng. Nikos Georgiou',
    role: 'Engineer',
    rank: 'B2 Avionics Lead',
    fleet: 'B737 MAX',
    base: 'ATH',
    license: 'HCAA-P66-6091',
    daysLeft: 185,
    status: 'Valid',
    hours28d: 68,
    hours12m: 720,
    quals: [{ name: 'Part-66 B2 Auth', exp: '2027-06-22', days: 185 }],
  },
];

export interface FindingItem {
  id: string;
  type: string;
  level: string;
  title: string;
  owner: string;
  daysLeft: number;
  status: 'Open' | 'Closed';
  riskInit: string;
  riskRes: string;
}

export const INITIAL_FINDINGS: FindingItem[] = [
  {
    id: 'CAPA-104',
    type: 'CAA Oversight Inspection',
    level: 'Level 1 Critical',
    title: 'Incomplete EWIS Inspection Sign-off on A330-900',
    owner: 'Eng. Omar Al-Hashimi',
    daysLeft: 5,
    status: 'Open',
    riskInit: '4C',
    riskRes: '2B',
  },
  {
    id: 'CAPA-109',
    type: 'Internal Audit',
    level: 'Level 2 Major',
    title: 'FTL Commander Discretion Report Missing Post-Flight Narrative',
    owner: 'Capt. Layla Al-Harbi',
    daysLeft: 12,
    status: 'Open',
    riskInit: '3D',
    riskRes: '1B',
  },
  {
    id: 'CAPA-112',
    type: 'SMS / FDM Investigation',
    level: 'Level 2 Major',
    title: 'Unstabilized Approach Below 1,000ft AGL at LGAV RWY 03R',
    owner: 'Capt. Elena Papadopoulos',
    daysLeft: 21,
    status: 'Open',
    riskInit: '4B',
    riskRes: '2A',
  },
];

export const ORG_TAG_BY_ID: Record<OrgId, OrgTag> = {
  airline: 'Airline',
  caa: 'CAA',
  ato: 'ATO',
  engineering: 'MRO',
};
