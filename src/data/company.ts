/** About-page content — wording follows the client brief (Page 2: About Us). */

export const STORY = {
  lead:
    'Located in Makarpura GIDC, Vadodara, Tekfound System was built with a clear engineering purpose: to solve real-world industrial challenges through dependable hardware design and precision electronics repair.',
  body: [
    'In demanding industrial environments, equipment downtime is costly and generic solutions often fall short. We design hardware tailored to the specific operational challenges and application needs of each customer’s industry—focusing not only on high quality and accuracy, but also on helping our clients build products that stand out and succeed in competitive markets.',
    'Alongside custom product engineering, we support industrial operations with reliable, component-level diagnostics and repair so critical systems stay up and running.',
  ],
};

export const VISION =
  'Our vision is to build a company that transforms a customer’s idea into a real-world, market-ready product with a well-established standard of accuracy and reliability. Our vision is to fulfill our customers’ vision.';

export const MISSION = [
  {
    icon: 'layers',
    title: 'Three-Stage Proven Engineering',
    text: 'Deliver hardware designs that pass across three critical stages—theoretical calculation, thorough bench validation, and real-world working performance.',
  },
  {
    icon: 'box',
    title: 'Idea-to-Mass-Production Support',
    text: 'Enable clients to bring a raw idea and take it all the way to a product ready for real-world commercial volume—managing the journey from design and component sourcing to testing, assembly, and packaging.',
  },
  {
    icon: 'shield',
    title: 'Trust, Transparency & Confidentiality',
    text: 'Work with complete transparency, strict design confidentiality, and strong engineering accountability, becoming the go-to hardware partner clients trust most for critical engineering needs.',
  },
  {
    icon: 'repair',
    title: 'High-Accuracy Industrial Repair',
    text: 'Provide industrial-grade repair services that reduce client downtime through accurate, component-level diagnostics and thorough lab testing before handover.',
  },
];

export const THREE_STAGES = [
  { no: '01', title: 'Theoretical calculation', text: 'Every stage is sized on paper first — stresses, losses and margins.' },
  { no: '02', title: 'Bench validation', text: 'Calculations are proven against real waveforms, probes and thermal data.' },
  { no: '03', title: 'Real-world performance', text: 'Hardware is signed off only when it works under real industrial conditions.' },
];

const PHILOSOPHY_LEAD = 'A product is not truly best simply because it looks good on paper or in CAD software—it is best when it';
const PHILOSOPHY_TESTS = [
  { text: 'survives real-world market competition', tag: 'Market' },
  { text: 'performs reliably under harsh industrial challenges', tag: 'Field' },
  { text: 'complies with established electronics standards', tag: 'Standards' },
];

export const FOUNDER = {
  name: 'Jagdish Ramchandani',
  honorific: 'Mr.',
  role: 'Founder & Lead Hardware Engineer',
  cardRole: 'Founder & Hardware Engineer',
  experience: '12+',
  /**
   * Founder portrait: src/assets/images/team/jagdish-ramchandani.webp (any of jpg/png/webp
   * with that name is picked up automatically (see components/FounderPortrait.astro).
   */
  bio: [
    'With over 12 years of hands-on experience across electronics hardware design, production operations, and industrial troubleshooting, the founder leads technical architecture, PCB engineering, and quality validation at Tekfound System.',
    'His core technical specialization spans power electronics, embedded microcontroller systems, industrial communication interfaces, and production-ready multi-layer PCB layout with a strong focus on thermal management and Electromagnetic Compatibility (EMC).',
    'Having managed real-world electronics production alongside R&D, he brings a rare lab-to-manufacturing perspective—ensuring every circuit is not only electrically sound on the bench, but also practical, repeatable, and cost-effective to assemble at scale.',
  ],
  /** The philosophy, split into its lead-in and its three tests (the home founder section lays them out as a test report). */
  philosophyLead: PHILOSOPHY_LEAD,
  philosophyTests: PHILOSOPHY_TESTS,
  philosophy: `${PHILOSOPHY_LEAD} ${PHILOSOPHY_TESTS[0].text}, ${PHILOSOPHY_TESTS[1].text}, and ${PHILOSOPHY_TESTS[2].text}.`,
  specializations: [
    'Power electronics',
    'Embedded microcontroller systems',
    'Industrial communication interfaces',
    'Multi-layer PCB layout',
    'Thermal management',
    'EMC / EMI',
    'Production operations',
    'Industrial troubleshooting',
  ],
};

export const STATS = [
  { value: 12, suffix: '+', label: 'Years of hands-on hardware experience' },
  { value: 3, suffix: '', label: 'Stage validation — calculation, bench, real world' },
  { value: 6, suffix: '', label: 'Layer industrial controller boards engineered' },
  { value: 72, suffix: 'h', label: 'Continuous thermal burn-in on power designs' },
  { value: 100, suffix: '%', label: 'Design confidentiality under NDA' },
];

export const FAQS = [
  {
    q: 'Do you sign an NDA before we share schematics or product details?',
    a: 'Yes. Upon request, Tekfound System executes a formal Non-Disclosure Agreement (NDA) before receiving proprietary schematics, firmware, or product specifications. All technical files are accessed only by authorised engineering personnel.',
  },
  {
    q: 'Who owns the design files at the end of a project?',
    a: 'For custom hardware design and PCB layout projects, ownership of the final deliverables — schematics, Gerber files and BOMs — transfers to you upon full payment of the agreed project milestones, unless a separate written agreement or NDA specifies otherwise.',
  },
  {
    q: 'Can you take a product from an idea all the way to production?',
    a: 'Yes. We cover requirement analysis, schematic and multi-layer PCB design, prototyping and bring-up, three-stage lab validation, and then either hand over complete manufacturing documentation or manage pilot-to-volume production, including kitting, EMS coordination, functional QC and box-build.',
  },
  {
    q: 'Do you repair industrial boards at component level?',
    a: 'Yes. We isolate faults down to the IC, MOSFET, IGBT, optocoupler or passive component level instead of swapping entire boards. No major component is replaced without your approval of a transparent repair quotation, and every repaired board is load-tested before handover.',
  },
  {
    q: 'Is there a warranty on repaired boards?',
    a: 'Repaired industrial boards and drives carry a limited service warranty, as discussed with you while providing the quotation, covering the specific section and components repaired by Tekfound System. Failures caused by external field issues — surges, shorted loads, improper wiring, moisture or physical damage — are not covered.',
  },
  {
    q: 'What happens if a board cannot be repaired?',
    a: 'Some units are unrepairable — for example severe multi-layer PCB burn, a burnt microcontroller/ASIC without firmware recovery, or heavy prior tampering. In such cases a nominal diagnostic/inspection fee may apply, which is communicated during intake.',
  },
  {
    q: 'Can you replace obsolete or long-lead-time components on our existing boards?',
    a: 'Yes. Our component obsolescence service identifies verified pin-to-pin or functional alternatives for end-of-life and long-lead-time parts, and we can reverse-engineer undocumented boards into complete schematics, BOMs and Gerber packages.',
  },
  {
    q: 'Where are you located and when can we visit?',
    a: 'Our lab is at 306, Sahajanand Arcade, near Hanuman Temple, Makarpura GIDC, Vadodara – 390014, Gujarat. We are open Monday to Saturday, 9 AM – 6 PM (closed on Sunday).',
  },
];
