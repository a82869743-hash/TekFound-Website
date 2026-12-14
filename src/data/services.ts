/** Service catalogue — wording follows the client brief (Page 3: Services). */
export interface ServiceItem {
  title: string;
  text: string;
}
export interface Service {
  id: string;
  code: string; // PCB-style reference designator used as a visual label
  icon: string;
  title: string;
  short: string;
  /** Short accent line shown under the title on the home carousel. */
  tagline: string;
  /** Status chip on the home carousel card. */
  status: string;
  /** Carousel filter group. */
  group: 'engineering' | 'production' | 'repair';
  /** What the client walks away with (home carousel "You receive" row). */
  deliverables: string[];
  /** Matching option of the contact form (?inquiry=…). */
  inquiry: 'design' | 'layout' | 'reverse' | 'pilot' | 'mass' | 'repair' | 'other';
  summary: string;
  items: ServiceItem[];
  keywords: string[];
}

export const SERVICES: Service[] = [
  {
    id: 'hardware-design-pcb-engineering',
    code: 'U1',
    icon: 'chip',
    title: 'Custom Hardware Design & PCB Engineering',
    short: 'Hardware Design & PCB Engineering',
    tagline: 'Architecture to DFM-ready layout',
    status: 'Concept → Gerber',
    group: 'engineering',
    deliverables: ['Schematics', 'Multi-layer layout', 'Gerber + BOM'],
    inquiry: 'design',
    summary:
      'Analog, digital and mixed-signal hardware engineered around your operating environment — taken from architecture to a DFM-ready multi-layer layout.',
    items: [
      {
        title: 'End-to-End Hardware Architecture',
        text: 'Custom analog, digital, and mixed-signal circuit design tailored to industrial applications.',
      },
      {
        title: 'Power Electronics & Embedded Systems',
        text: 'Design of SMPS, DC-DC converters, microcontroller boards, and industrial IoT/RS-485 interfaces.',
      },
      {
        title: 'Schematic Clean-Up & CAD Tool Migration',
        text: 'Restructuring legacy schematics and migrating designs into standardized, error-free CAD workflows.',
      },
      {
        title: 'Multi-Layer PCB Layout & Signal Integrity',
        text: 'High-density, DFM/DFA-compliant routing with a strong focus on thermal management, grounding, and EMC/EMI control.',
      },
      {
        title: 'IPC-Compliant Footprint & Library Management',
        text: 'Creation of verified standard and custom 3D PCB libraries for reliable manufacturing.',
      },
    ],
    keywords: ['PCB design services', 'multi-layer PCB layout', 'SMPS design', 'embedded hardware design', 'RS-485 interface design'],
  },
  {
    id: 'prototyping-board-bring-up',
    code: 'U2',
    icon: 'layers',
    title: 'Prototyping & Board Bring-Up Services',
    short: 'Prototyping & Bring-Up',
    tagline: 'First boards that tell the truth',
    status: 'Bench-verified',
    group: 'engineering',
    deliverables: ['Assembled prototypes', 'Bring-up report', 'Flashed firmware'],
    inquiry: 'design',
    summary:
      'Precision low-volume assembly and a disciplined first power-on, so your first boards tell you the truth about the design.',
    items: [
      {
        title: 'Low-Volume Prototype SMT & Through-Hole Assembly',
        text: 'Precision assembly supporting fine-pitch components including QFN, BGA, and high-pin-count controllers.',
      },
      {
        title: 'First-Time Power-On & Board Bring-Up',
        text: 'Step-by-step power rail verification, clock/reset checks, and initial firmware flashing.',
      },
    ],
    keywords: ['PCB prototyping', 'board bring-up', 'prototype PCB assembly', 'BGA QFN assembly'],
  },
  {
    id: 'hardware-debugging-signal-validation',
    code: 'U3',
    icon: 'wave',
    title: 'Hardware Debugging, Troubleshooting & Signal Validation',
    short: 'Debugging & Signal Validation',
    tagline: 'Intermittent faults, turned into facts',
    status: 'Root cause, measured',
    group: 'engineering',
    deliverables: ['Failure analysis', 'Waveform & thermal data', 'Hardening plan'],
    inquiry: 'other',
    summary:
      'Root-cause analysis and lab-bench validation that turns intermittent field failures into measured, fixable facts.',
    items: [
      {
        title: 'Root-Cause Failure Analysis',
        text: 'Diagnosing noise issues, thermal hotspots, ground loops, and intermittent field failures in existing designs.',
      },
      {
        title: 'Lab Bench Validation',
        text: 'High-voltage differential probing, switching waveform analysis, ripple/efficiency measurement, and thermal profiling under load.',
      },
      {
        title: 'Pre-Compliance Design Hardening',
        text: 'Identifying and resolving EMI/EMC and surge-protection weak points before mass production.',
      },
    ],
    keywords: ['hardware debugging', 'root cause failure analysis', 'EMI EMC pre-compliance', 'signal integrity testing'],
  },
  {
    id: 'supply-chain-reverse-engineering',
    code: 'U4',
    icon: 'cycle',
    title: 'Supply Chain, Reverse Engineering & Lifecycle Support',
    short: 'Reverse Engineering & Lifecycle',
    tagline: 'Keep products manufacturable for years',
    status: 'Legacy recovered',
    group: 'production',
    deliverables: ['Optimised BOM', 'EOL alternatives', 'Recreated Gerbers'],
    inquiry: 'reverse',
    summary:
      'Keep products manufacturable for years — lower BOM cost, replace end-of-life parts and recover undocumented legacy boards.',
    items: [
      {
        title: 'BOM Optimization for Cost & Availability',
        text: 'Reviewing Bills of Materials to reduce unit cost without compromising industrial reliability.',
      },
      {
        title: 'Component Obsolescence Management',
        text: 'Identifying verified pin-to-pin or functional alternatives for end-of-life (EOL) or long-lead-time components.',
      },
      {
        title: 'Reverse Engineering of Legacy Boards',
        text: 'Recreating complete schematics, BOMs, and production-ready Gerber packages from existing or un-documented PCBs.',
      },
    ],
    keywords: ['PCB reverse engineering', 'BOM optimization', 'component obsolescence management', 'EOL component replacement'],
  },
  {
    id: 'production-support-vendor-coordination',
    code: 'U5',
    icon: 'factory',
    title: 'End-to-End Production Support & Vendor Coordination',
    short: 'Production Support',
    tagline: 'Validated prototype to volume',
    status: 'Pilot → volume',
    group: 'production',
    deliverables: ['Kitting', 'Vendor QC', 'Test jigs & box-build'],
    inquiry: 'pilot',
    summary:
      'From authentic component sourcing to functional QC and box-build — we manage the path from validated prototype to volume.',
    items: [
      {
        title: 'Component Sourcing & Kitting',
        text: 'Managing authentic component procurement and organized production kitting.',
      },
      {
        title: 'PCB Fabrication & EMS Vendor Coordination',
        text: 'Handling technical queries, DFM feedback, and quality checkpoints with PCB fabricators and assembly houses.',
      },
      {
        title: 'Functional QC & Box-Build Integration',
        text: 'Developing test jigs, executing functional quality checks, and supporting final enclosure assembly and packaging.',
      },
    ],
    keywords: ['electronics production support', 'EMS vendor coordination', 'component sourcing', 'box build assembly', 'test jig development'],
  },
  {
    id: 'industrial-pcb-repair',
    code: 'U6',
    icon: 'repair',
    title: 'Component-Level Industrial PCB Repair',
    short: 'Industrial PCB Repair',
    tagline: 'Back in service — no board swap',
    status: 'Load-tested',
    group: 'repair',
    deliverables: ['Component-level fix', 'Burn-in report', 'Repair warranty'],
    inquiry: 'repair',
    summary:
      'Fault isolation down to the individual component and validated under load — so critical machines return to service without full-board replacement.',
    items: [
      {
        title: 'Component-Level Diagnostics',
        text: 'Fault isolation down to the IC, MOSFET, IGBT, optocoupler, or passive component level—avoiding costly full-board replacements.',
      },
      {
        title: 'Load & Burn-In Testing',
        text: 'Post-repair electrical validation under simulated load conditions before final handover.',
      },
    ],
    keywords: ['industrial PCB repair', 'component level repair', 'drive card repair', 'SMPS repair', 'industrial electronics repair Vadodara'],
  },
];

/** Inquiry dropdown — exact options requested in the brief. */
export const INQUIRY_OPTIONS = [
  'Custom Hardware Design & Prototyping',
  'PCB Layout',
  'Reverse Engineering',
  'Pilot Production',
  'Mass Production',
  'Industrial PCB Repair',
  'Other Technical Inquiry',
] as const;

export const CAPABILITY_TAGS = [
  'SMPS design',
  'Flyback converters',
  'DC-DC converters',
  'STM32 controllers',
  'RS-485 / Modbus interfaces',
  'Industrial IoT',
  'Mixed-signal design',
  '2 – 6+ layer PCB layout',
  'EMC / EMI control',
  'Thermal management',
  'DFM / DFA review',
  'IPC-compliant footprints',
  '3D PCB libraries',
  'QFN / BGA assembly',
  'Board bring-up',
  'Firmware flashing',
  'Differential HV probing',
  'Ripple & efficiency measurement',
  'Burn-in testing',
  'Surge protection (MOV / TVS / PPTC)',
  'BOM cost optimisation',
  'EOL component alternatives',
  'Reverse engineering',
  'Gerber & BOM packages',
  'Test jig development',
  'Box-build integration',
  'IGBT / MOSFET repair',
  'Drive & control card repair',
];

export const INDUSTRIES = [
  {
    title: 'Industrial Automation & Process Control',
    signal: 'square',
    scope: 'Field I/O · 24 V logic',
    stress: ['Surges', 'Ground loops', '24×7 duty'],
    text: 'Controller boards, field I/O, communication interfaces and data logging for factory-floor duty.',
    icon: 'cpu',
  },
  {
    title: 'Power Electronics & SMPS',
    signal: 'surge',
    scope: 'Mains · transients',
    stress: ['Unstable mains', 'Heat', 'Inrush'],
    text: 'Wide-input supplies, DC-DC stages and protection circuits built to survive unstable mains.',
    icon: 'bolt',
  },
  {
    title: 'Optical Inspection & Lighting',
    signal: 'ripple',
    scope: 'Constant-current · low ripple',
    stress: ['Precision', 'Flicker-free', 'Closed loop'],
    text: 'Precision constant-current LED drivers with closed-loop feedback for inspection systems.',
    icon: 'eye',
  },
  {
    title: 'Manufacturing Plants & Maintenance',
    signal: 'pulse',
    scope: 'Uptime · MTTR',
    stress: ['Downtime cost', 'Drives', 'Power boards'],
    text: 'Component-level repair of control cards, drives and power boards to cut downtime.',
    icon: 'factory',
  },
  {
    title: 'OEMs & Product Start-ups',
    signal: 'ramp',
    scope: 'Idea → production',
    stress: ['NDA', 'DFM', 'Documentation'],
    text: 'Idea-to-production engineering with NDA protection and production-ready documentation.',
    icon: 'box',
  },
  {
    title: 'Legacy Equipment Owners',
    signal: 'decay',
    scope: 'EOL · undocumented',
    stress: ['Obsolete parts', 'No schematics', 'Re-documentation'],
    text: 'Reverse engineering, obsolescence management and re-documentation of undocumented boards.',
    icon: 'cycle',
  },
];
