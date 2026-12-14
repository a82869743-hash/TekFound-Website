/**
 * Legal & policy pages — text as supplied by Tekfound System in the website brief
 * ("Legal & Policies", pages 9–10). Update `updated` when the policies change.
 */
export interface LegalPoint {
  lead: string;
  text?: string;
  sub?: string[];
}
export interface LegalDoc {
  slug: string;
  code: string;
  title: string;
  navLabel: string;
  updated: string;
  description: string;
  intro: string;
  points: LegalPoint[];
}

export const LEGAL_DOCS: LegalDoc[] = [
  {
    slug: 'privacy-policy',
    code: 'L1',
    title: 'Privacy Policy',
    navLabel: 'Privacy Policy',
    updated: 'December 2026',
    description:
      'How Tekfound System collects, uses, protects and retains the business and personal information and technical files you share through our website.',
    intro:
      'Tekfound System located in Makarpura GIDC, Vadodara, Gujarat, India, respects your privacy and is committed to protecting the business and personal information you share with us through our website.',
    points: [
      {
        lead: 'Information We Collect',
        text: 'When you submit an inquiry, request a quote, or contact us, we may collect your name, company name, work email address, phone/WhatsApp number, and technical files (such as schematics, Gerber files, BOMs, or equipment photographs) voluntarily uploaded by you.',
      },
      {
        lead: 'How We Use Your Information',
        text: 'We use this information solely to evaluate your technical requirements, prepare quotations, communicate regarding ongoing design or repair orders, and improve our engineering services. We do not sell, rent, or trade your contact details or project files to third parties.',
      },
      {
        lead: 'Technical File & Design Confidentiality',
        text: 'All technical documents, Gerber packages, schematics, and fault descriptions shared through our website are treated as strictly confidential and are accessed only by authorized engineering personnel for evaluation and execution purposes.',
      },
      {
        lead: 'Data Security & Retention',
        text: 'We implement reasonable administrative and digital safeguards to protect submitted records from unauthorized access. Information is retained only as long as necessary to fulfill business, warranty, or statutory tax/accounting obligations.',
      },
      {
        lead: 'Your Rights & Contact',
        text: 'You may request correction or deletion of your contact records at any time by emailing us at info@tekfound.com.',
      },
    ],
  },
  {
    slug: 'terms-and-conditions',
    code: 'L2',
    title: 'Terms & Conditions',
    navLabel: 'Terms & Conditions',
    updated: 'December 2026',
    description:
      'Terms governing the use of the Tekfound System website, its technical content, intellectual property, client-owned design deliverables, liability and jurisdiction.',
    intro: 'By accessing and using the Tekfound System website, you agree to comply with the following terms:',
    points: [
      {
        lead: 'Website Purpose & Technical Content',
        text: 'All descriptions, specifications, case studies, and technical articles on this website are provided for general informational and capability-overview purposes. Project timelines, pricing, and technical feasibility are confirmed only through formal written quotations issued by Tekfound System.',
      },
      {
        lead: 'Intellectual Property',
        text: 'All logos, graphics, text, 3D board renders, and original technical content published on this website are the intellectual property of Tekfound System and may not be copied, reproduced, or distributed without prior written consent.',
      },
      {
        lead: 'Client-Owned Intellectual Property',
        text: 'For custom hardware design and PCB layout projects, ownership of final design deliverables (schematics, Gerber files, BOMs) transfers to the client upon full payment of agreed project milestones, unless otherwise specified in a separate written agreement or NDA.',
      },
      {
        lead: 'Limitation of Liability',
        text: 'Tekfound System shall not be liable for any indirect, incidental, or consequential production losses arising from the use of information on this website or from delays caused by third-party component shortages, force majeure events, or incomplete client specifications.',
      },
      {
        lead: 'Governing Law & Jurisdiction',
        text: 'All commercial engagements, quotations, and disputes arising from services provided by Tekfound System shall be governed by the laws of India, subject to the exclusive jurisdiction of the courts in Vadodara, Gujarat.',
      },
    ],
  },
  {
    slug: 'repair-service-policy',
    code: 'L3',
    title: 'Repair, Design & Service Policy',
    navLabel: 'Repair & Service Policy',
    updated: 'December 2026',
    description:
      'Tekfound System policy on NDAs, repair inspection and quotation approval, repair warranty terms, prototype validation and unclaimed repair units.',
    intro:
      'To maintain transparency and clear expectations for both custom engineering and industrial repair clients, the following terms apply to our services:',
    points: [
      {
        lead: 'NDA & Design Confidentiality',
        text: 'Upon request, Tekfound System executes a formal Non-Disclosure Agreement (NDA) prior to receiving proprietary schematics, firmware, or product specifications.',
      },
      {
        lead: 'Repair Inspection & Quotation Approval',
        sub: [
          'All industrial PCBs, drives, and control cards undergo component-level diagnostic inspection before repair work begins.',
          'If a unit is found to be unrepairable due to severe multi-layer PCB burn, burnt microcontroller/ASIC without firmware recovery, or heavy prior tampering, a nominal diagnostic/inspection fee may apply as communicated during intake.',
          'No major component replacement is carried out without prior quotation approval from the client.',
        ],
      },
      {
        lead: 'Repair Warranty Terms',
        sub: [
          'Repaired industrial boards and drives carry a limited service warranty (for the period discussed with the client while providing the quotation) from the date of delivery, covering only the specific section and components repaired by Tekfound System.',
          'Warranty does not cover failures caused by external field issues such as over-voltage surges, short-circuited external motors/loads, improper wiring, liquid/moisture ingress, physical damage, or broken warranty seals.',
        ],
      },
      {
        lead: 'Prototype & Custom Hardware Validation',
        text: 'Custom prototypes are validated against mutually agreed electrical specifications prior to handover. Any post-approval specification changes requested by the client will be quoted separately as a revision milestone.',
      },
      {
        lead: 'Unclaimed Repair Units',
        text: 'Repaired or unrepairable units must be collected within 30 days of completion notice. Tekfound System is not responsible for storage or safety of units left unclaimed beyond 60 days.',
      },
    ],
  },
];
