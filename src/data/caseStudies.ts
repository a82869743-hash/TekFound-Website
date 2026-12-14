/** Portfolio — wording follows the client brief (Page 5: Portfolio / Case Studies). */
import type { ImageMetadata } from 'astro';
import smps from '../assets/images/work/smps-60w-flyback.jpg';
import led from '../assets/images/work/led-driver-48mm.jpg';
import stm32 from '../assets/images/work/stm32-master-controller.jpg';

export interface CaseStudy {
  slug: string;
  no: string;
  title: string;
  shortTitle: string;
  category: string;
  specification: string;
  specs: { label: string; value: string }[];
  highlights: { value: string; label: string }[];
  challenge: string;
  solution: string[];
  image: ImageMetadata;
  imageAlt: string;
  imageFit: 'cover' | 'contain';
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  services: string[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: '60w-wide-input-flyback-smps',
    no: '01',
    title: 'Industrial 60W (12V, 5A) Wide-Input Flyback SMPS',
    shortTitle: '60W Wide-Input Flyback SMPS',
    category: 'Power Electronics & SMPS',
    specification: 'Input 90V–300V AC, Output 12VDC, 5A',
    specs: [
      { label: 'Topology', value: 'CCM flyback' },
      { label: 'Input', value: '90 – 300 V AC' },
      { label: 'Output', value: '12 V DC · 5 A (60 W)' },
      { label: 'Validated load', value: 'Up to 5.5 A' },
      { label: 'Protection', value: 'Input surge · NTC inrush · short-circuit hiccup' },
      { label: 'Power devices', value: 'Isolated FullPAK semiconductors' },
      { label: 'Burn-in', value: '72-hour continuous thermal test' },
    ],
    highlights: [
      { value: '90–300', label: 'V AC input range' },
      { value: '60', label: 'Watts continuous' },
      { value: '72h', label: 'Thermal burn-in' },
    ],
    challenge:
      'Industrial control Board required a rugged 60W power supply capable of surviving wide AC mains fluctuations (90V–300V AC) and continuous full-load operation inside compact enclosures.',
    solution: [
      'Designed a Continuous Conduction Mode (CCM) flyback SMPS with robust input surge, NTC inrush, and short-circuit hiccup protection.',
      'Engineered a thermally optimized PCB layout using isolated FullPAK power semiconductors for simplified heatsink mounting.',
      'Validated across 90V–300V AC up to 5.5A load, including high-voltage differential switching waveform checks and a 72-hour continuous thermal burn-in test.',
    ],
    image: smps,
    imageAlt: 'Tekfound 60W 12V 5A wide-input flyback SMPS board inside its enclosure with terminal block, transformer and filter capacitors',
    imageFit: 'cover',
    seoTitle: 'Case Study: Industrial 60W 12V 5A Wide-Input Flyback SMPS Design',
    seoDescription:
      'How Tekfound System designed and validated a rugged 60W CCM flyback SMPS for 90–300V AC industrial mains, with surge, NTC inrush and hiccup protection and a 72-hour burn-in.',
    keywords: ['flyback SMPS design', 'wide input power supply', '12V 5A SMPS', 'industrial power supply design', 'SMPS design company Vadodara'],
    services: ['hardware-design-pcb-engineering', 'hardware-debugging-signal-validation'],
  },
  {
    slug: 'optical-inspection-led-driver',
    no: '02',
    title: 'Closed-Loop Constant-Current Optical Inspection LED Driver',
    shortTitle: 'Optical Inspection LED Driver',
    category: 'Custom PCB Design',
    specification: '48mm Circular PCB, 2oz Copper FR-4, Closed-Loop Optical Feedback',
    specs: [
      { label: 'Form factor', value: '48 mm circular PCB' },
      { label: 'Stack-up', value: '2-layer FR-4 · 2 oz copper' },
      { label: 'Driver', value: 'High-efficiency constant-current LED driver' },
      { label: 'Control', value: 'Microcontroller with closed-loop optical feedback' },
      { label: 'Sensing', value: 'Ambient optical feedback sensor' },
      { label: 'Thermal', value: 'Single-sided thermal dissipation paths' },
    ],
    highlights: [
      { value: '48', label: 'mm circular form factor' },
      { value: '2oz', label: 'Copper FR-4' },
      { value: 'Closed', label: 'Loop optical feedback' },
    ],
    challenge:
      'A precision industrial optical inspection system needed flicker-free, thermally stable high-brightness illumination within a strict 48mm circular mechanical form factor.',
    solution: [
      'Designed a compact 48mm circular, 2-layer 2oz copper FR-4 PCB integrating a high-efficiency constant-current LED driver, microcontroller control and ambient optical feedback sensor.',
      'Engineered single-sided thermal dissipation paths to keep LED junction temperatures stable during continuous inspection cycles.',
    ],
    image: led,
    imageAlt: '3D render of the 48mm circular constant-current LED driver PCB with gold copper ring, inductor, microcontroller and connector',
    imageFit: 'contain',
    seoTitle: 'Case Study: Closed-Loop Constant-Current LED Driver for Optical Inspection',
    seoDescription:
      'A 48mm circular, 2oz copper LED driver PCB with microcontroller control and closed-loop optical feedback for flicker-free, thermally stable industrial inspection lighting.',
    keywords: ['constant current LED driver design', 'circular PCB design', 'machine vision lighting PCB', 'custom PCB design'],
    services: ['hardware-design-pcb-engineering', 'prototyping-board-bring-up'],
  },
  {
    slug: 'stm32-industrial-master-controller',
    no: '03',
    title: 'Industrial STM32 Master Controller Board (6-Layer High-Reliability Design)',
    shortTitle: 'STM32 Master Controller · 6-Layer',
    category: 'Embedded & Industrial Automation',
    specification: '6-Layer Industrial PCB, STM32 Architecture, MOV & Fuse Surge Protection, RTC & MicroSD Logging',
    specs: [
      { label: 'Stack-up', value: '6-layer with dedicated ground & power reference planes' },
      { label: 'MCU', value: 'High-pin-count STM32 microcontroller' },
      { label: 'Field I/O protection', value: 'MOV surge arrestors · TVS diodes · resettable fuses (PPTC)' },
      { label: 'Power', value: 'Multi-rail switching stage, shielded inductors, reverse-polarity & over-current protection' },
      { label: 'Logging', value: 'Onboard microSD card storage' },
      { label: 'Timekeeping', value: 'Coin-cell RTC backup' },
      { label: 'Expansion', value: 'Dedicated LCD & expansion headers' },
    ],
    highlights: [
      { value: '6', label: 'Layer stack-up' },
      { value: 'MOV+TVS', label: 'At every field terminal' },
      { value: 'RTC+SD', label: 'Local data logging' },
    ],
    challenge:
      'Industrial automation and process control environments require a rugged central controller capable of handling multiple field communication buses, local data logging, and UI interfacing while surviving harsh electrical surges, ground loops, and continuous factory-floor operation.',
    solution: [
      'Architected a 6-layer industrial controller PCB centred around a high-pin-count STM32 microcontroller, featuring dedicated ground and power reference planes for superior noise immunity and EMC performance.',
      'Engineered multi-channel industrial communication ports protected with MOV surge arrestors, TVS diodes, and resettable fuses (PPTCs) at every field terminal block to prevent field wiring transients from damaging core logic.',
      'Integrated a multi-rail switching power supply stage (with shielded power inductors and reverse-polarity/over-current input protection), onboard microSD card storage, coin-cell RTC backup, and dedicated LCD/expansion headers for modular system integration.',
    ],
    image: stm32,
    imageAlt: '3D render of the Tekfound 6-layer STM32 industrial master controller board with terminal blocks, MOV surge arrestors, microSD slot and RTC coin cell',
    imageFit: 'contain',
    seoTitle: 'Case Study: 6-Layer STM32 Industrial Master Controller PCB',
    seoDescription:
      'A 6-layer high-reliability STM32 controller board with dedicated ground/power planes, MOV/TVS/PPTC protected field I/O, multi-rail power, RTC backup and microSD logging.',
    keywords: ['STM32 board design', '6 layer PCB design', 'industrial controller PCB', 'embedded hardware design India'],
    services: ['hardware-design-pcb-engineering', 'production-support-vendor-coordination'],
  },
];
