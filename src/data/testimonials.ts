/**
 * ⚠️  SAMPLE TESTIMONIALS — REPLACE BEFORE LAUNCH.
 *
 * No client testimonials were supplied with the brief, so these entries are
 * placeholders written to show the layout and the auto-sliding carousel.
 * Replace each one with a real, approved quote (and set `sample: false`),
 * or delete it. The build prints a warning while any `sample: true` entry remains.
 */
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
  company: string;
  service: string;
  sample: boolean;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'Our drive control card was failing intermittently and two vendors had simply suggested a full replacement. Tekfound traced it to the gate-drive section, shared a clear estimate before touching anything and returned the board load-tested with a service report.',
    name: 'Client name',
    role: 'Maintenance Head',
    company: 'Manufacturing unit, Vadodara',
    service: 'Industrial PCB Repair',
    sample: true,
  },
  {
    quote:
      'We came with a rough idea and a target cost. The schematic reviews were calculation-backed, the layout was DFM-ready on the first fabrication and the documentation package was clean enough to hand straight to our assembly partner.',
    name: 'Client name',
    role: 'Founder',
    company: 'Industrial IoT start-up, Gujarat',
    service: 'Custom Hardware Design',
    sample: true,
  },
  {
    quote:
      'Several components on our legacy controller had gone end-of-life. Tekfound identified verified alternatives and recreated the schematics and Gerbers from the old board, so we could restart production without a full redesign.',
    name: 'Client name',
    role: 'Engineering Manager',
    company: 'Automation OEM, Ahmedabad',
    service: 'Reverse Engineering & Obsolescence',
    sample: true,
  },
  {
    quote:
      'What stood out was the transparency — milestone updates with waveform captures and thermal data, and an NDA in place before we shared a single file. It felt like having an in-house hardware team.',
    name: 'Client name',
    role: 'Product Manager',
    company: 'Power electronics company, India',
    service: 'Prototyping & Validation',
    sample: true,
  },
];
