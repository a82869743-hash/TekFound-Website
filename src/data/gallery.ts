/** Gallery — "A closer look inside our R&D lab, testing instrumentation, prototype builds, and custom electronics hardware at Tekfound System." */
import type { ImageMetadata } from 'astro';
import reworkBench from '../assets/images/lab/rework-bench.jpg';
import oscilloscope from '../assets/images/lab/oscilloscope-250mhz.jpg';
import hvProbe from '../assets/images/lab/hv-differential-probe.jpg';
import microscope from '../assets/images/lab/stereo-microscope.jpg';
import acPanel from '../assets/images/lab/ac-test-panel.jpg';
import tools from '../assets/images/lab/measurement-tools.jpg';
import workstation from '../assets/images/lab/design-workstation.jpg';
import smps from '../assets/images/work/smps-60w-flyback.jpg';
import led from '../assets/images/work/led-driver-48mm.jpg';
import stm32 from '../assets/images/work/stm32-master-controller.jpg';

export type GalleryCategory = 'Lab & Rework' | 'Test Instruments' | 'Hardware' | 'Design Desk';

export interface GalleryImage {
  src: ImageMetadata;
  alt: string;
  title: string;
  caption: string;
  category: GalleryCategory;
  layout?: 'tall' | 'wide';
}

export const GALLERY_INTRO =
  'A closer look inside our R&D lab, testing instrumentation, prototype builds, and custom electronics hardware at Tekfound System.';

export const GALLERY: GalleryImage[] = [
  {
    src: reworkBench,
    title: 'SMD rework bench',
    caption: 'Hot-air and soldering stations under magnified ring-light illumination on an ESD-safe mat.',
    alt: 'Tekfound electronics rework bench with hot-air rework station, soldering station, ring light and ESD-safe silicone mat',
    category: 'Lab & Rework',
    layout: 'wide',
  },
  {
    src: oscilloscope,
    title: '250 MHz 12-bit oscilloscope',
    caption: 'Four-channel, 12-bit digital oscilloscope for switching waveform, ripple and timing analysis.',
    alt: '250 MHz four-channel 12-bit digital oscilloscope used for switching waveform analysis at Tekfound System',
    category: 'Test Instruments',
  },
  {
    src: hvProbe,
    title: 'High-voltage differential probe',
    caption: 'Safe floating measurements on SMPS primaries, gate drives and industrial drive stages.',
    alt: 'High-voltage differential probe kit in a protective case for SMPS and drive measurements',
    category: 'Test Instruments',
  },
  {
    src: acPanel,
    title: 'AC test & load panel',
    caption: 'In-house built panel with RMS voltage and current metering, isolation breaker and series lamp limiter.',
    alt: 'Custom AC test panel with digital panel meters, MCB, sockets, terminals and series lamp for safe power-up testing',
    category: 'Lab & Rework',
    layout: 'tall',
  },
  {
    src: microscope,
    title: 'Trinocular stereo microscope',
    caption: 'Zoom stereo inspection for fine-pitch QFN / BGA joints, hairline cracks and rework quality.',
    alt: 'Trinocular stereo zoom microscope used for fine-pitch PCB inspection',
    category: 'Test Instruments',
  },
  {
    src: stm32,
    title: 'STM32 master controller · 6-layer',
    caption: 'High-reliability industrial controller with surge-protected field I/O, RTC and microSD logging.',
    alt: '3D render of a 6-layer STM32 industrial master controller PCB designed by Tekfound System',
    category: 'Hardware',
  },
  {
    src: led,
    title: '48 mm optical inspection LED driver',
    caption: 'Closed-loop constant-current driver on a 2 oz copper circular PCB.',
    alt: '3D render of a 48 mm circular constant-current LED driver PCB',
    category: 'Hardware',
  },
  {
    src: smps,
    title: '60 W wide-input flyback SMPS',
    caption: '90–300 V AC input, 12 V / 5 A output, validated with a 72-hour burn-in.',
    alt: '60W 12V 5A wide-input flyback SMPS board in a metal enclosure',
    category: 'Hardware',
    layout: 'tall',
  },
  {
    src: workstation,
    title: 'Design & simulation desk',
    caption: 'Dual-screen schematic capture, simulation and multi-layer PCB layout workstation.',
    alt: 'Dual monitor electronics design workstation showing a power supply schematic',
    category: 'Design Desk',
    layout: 'wide',
  },
  {
    src: tools,
    title: 'Measurement & precision tools',
    caption: 'Digital multimeters, LCR meter, vernier caliper and precision rotary tools.',
    alt: 'Digital multimeter, LCR meter, vernier caliper and precision tools on a lab desk',
    category: 'Lab & Rework',
    layout: 'wide',
  },
];

export const VIDEOS = [
  {
    src: '/videos/inside-the-lab.mp4',
    poster: '/videos/inside-the-lab-poster.jpg',
    title: 'Inside the Tekfound lab',
    caption: 'Rework bench, oscilloscope, HV differential probing, stereo microscopy and our AC test panel.',
    duration: '0:22',
  },
  {
    src: '/videos/engineered-hardware.mp4',
    poster: '/videos/engineered-hardware-poster.jpg',
    title: 'Engineered hardware',
    caption: 'A walk through recent builds — STM32 controller, LED driver and 60 W SMPS.',
    duration: '0:13',
  },
];
