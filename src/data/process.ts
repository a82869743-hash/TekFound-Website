/** Working process — wording follows the client brief (Page 4: Working Process). */
export interface Step {
  no: string;
  title: string;
  text: string;
  tags: string[];
}

export const PROCESS_INTRO = {
  title: 'A Disciplined, Transparent Workflow from Concept to Validated Hardware',
  text: 'Whether we are engineering a custom electronic product from scratch or diagnosing a critical industrial board, every engagement follows a structured, milestone-driven process—backed by NDA protection, thorough lab validation, and clear communication at every stage.',
};

export const DESIGN_PROCESS: Step[] = [
  {
    no: '01',
    title: 'Requirement Analysis, NDA & Feasibility',
    text: 'We begin by understanding your functional specifications, operating environment, target BOM cost, and compliance goals. Confidentiality is protected under an NDA before evaluating technical feasibility and sharing a clear project scope, timeline, and quotation.',
    tags: ['Specification', 'NDA', 'Scope & quotation'],
  },
  {
    no: '02',
    title: 'System Architecture & Schematic Engineering',
    text: 'We select industrial-grade, long-lifecycle components and build clean, calculation-backed schematics. Critical power stages, protection circuits, and communication interfaces are verified against electrical and thermal design margins before moving to layout.',
    tags: ['Component selection', 'Schematics', 'Design margins'],
  },
  {
    no: '03',
    title: 'Multi-Layer PCB Layout & DFM Review',
    text: 'Using IPC-compliant footprints, we design noise-immune, thermally balanced PCB layouts optimized for Electromagnetic Compatibility (EMC) and Design for Manufacturing (DFM). Complete Gerber, BOM, and assembly packages are reviewed prior to fabrication.',
    tags: ['IPC footprints', 'EMC', 'DFM', 'Gerber & BOM'],
  },
  {
    no: '04',
    title: 'Prototyping & Controlled Board Bring-Up',
    text: 'We manage prototype PCB fabrication, authentic component sourcing, and precision SMT/through-hole assembly. During board bring-up, power rails, clock circuits, and firmware interfaces are systematically powered up and verified step by step.',
    tags: ['Fabrication', 'SMT / THT assembly', 'Bring-up'],
  },
  {
    no: '05',
    title: 'Three-Stage Lab Validation & Stress Testing',
    text: 'Every prototype undergoes rigorous bench testing—verifying theoretical calculations against real oscilloscope waveforms, differential voltage probing, thermal imaging, and continuous load/burn-in testing to ensure reliability under real industrial conditions.',
    tags: ['Waveforms', 'Thermal', 'Burn-in'],
  },
  {
    no: '06',
    title: 'Pilot Batch, Production Handover & Box-Build',
    text: 'Once validated, we deliver complete manufacturing documentation (Schematics, Gerbers, BOM, Test Procedures) or manage pilot-to-volume production—coordinating component kitting, assembly vendors, functional QC, and final enclosure packaging.',
    tags: ['Documentation', 'Pilot batch', 'Functional QC', 'Box-build'],
  },
];

export const REPAIR_PROCESS: Step[] = [
  {
    no: '01',
    title: 'Visual Inspection & Intake Logging',
    text: 'Upon receiving the faulty board, we log its physical condition, check for visible burn marks, moisture damage, or prior tampering, and record fault symptoms reported by the client.',
    tags: ['Intake log', 'Visual inspection'],
  },
  {
    no: '02',
    title: 'Component-Level Fault Diagnostics',
    text: 'Rather than relying on trial-and-error part swapping, we trace power rails, gate drive signals, feedback loops, and control ICs using precision bench instruments to isolate the exact root cause.',
    tags: ['Power rails', 'Gate drive', 'Feedback loops'],
  },
  {
    no: '03',
    title: 'Transparent Repair Estimate & Approval',
    text: 'Before replacing major components, we share a clear diagnostic summary, estimated turnaround time, and repair quotation for your approval—with zero hidden charges.',
    tags: ['Diagnostic summary', 'Quotation', 'Approval'],
  },
  {
    no: '04',
    title: 'Precision Rework & Preventive Replacements',
    text: 'Faulty semiconductors (IGBTs, MOSFETs, drivers, optocouplers) and stressed passive components (such as aged electrolytic capacitors) are replaced using controlled SMD/through-hole rework stations, followed by conformal coating restoration where required.',
    tags: ['IGBT / MOSFET', 'Rework', 'Conformal coating'],
  },
  {
    no: '05',
    title: 'Load Testing, Burn-In & Warranty Handover',
    text: 'Repaired units are tested under simulated electrical load and thermal observation to verify stable operation. Each repaired board is delivered with a detailed service report and repair warranty.',
    tags: ['Load test', 'Burn-in', 'Service report', 'Warranty'],
  },
];

export const PROCESS_PROMISES = [
  {
    icon: 'shield',
    title: 'Strict NDA & IP Protection',
    text: 'Your schematics, Gerbers, and proprietary data remain 100% confidential.',
  },
  {
    icon: 'wave',
    title: 'Milestone-Based Updates',
    text: 'Regular technical progress reports with lab test photos and waveforms.',
  },
  {
    icon: 'doc',
    title: 'Production-Ready Documentation',
    text: 'Clean, standardized files you can take to any EMS partner globally.',
  },
];
