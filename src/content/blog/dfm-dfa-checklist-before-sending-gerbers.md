---
title: 'A DFM / DFA Checklist Before You Send Gerbers to Fabrication'
description: 'The design-for-manufacturing and assembly checks that prevent respins, assembly defects and production delays — from footprints and fiducials to the files your EMS partner needs.'
pubDate: 2026-12-08
category: 'Production'
tags: ['DFM', 'DFA', 'PCB fabrication', 'EMS']
keywords: ['DFM checklist PCB', 'design for manufacturing PCB', 'Gerber BOM package', 'PCB assembly DFA', 'production ready PCB documentation']
cover: '../../assets/images/lab/stereo-microscope.jpg'
coverAlt: 'Trinocular stereo microscope used for PCB inspection'
featured: false
---

A board that works on the bench is not yet a board that can be built a thousand times. **Design for Manufacturing (DFM)** and **Design for Assembly (DFA)** close that gap. These are the checks we run before any Gerber package leaves our desk.

## Footprints and libraries

- Land patterns follow **IPC-7351** guidance and the manufacturer's recommendations — not a quickly drawn approximation.
- Every footprint is checked against a **3D model** for body size, height and polarity.
- Pin 1 and polarity markings are visible on silkscreen *and* on the assembly drawing.

## Fabrication checks

- **Drill sizes and annular rings** within the fabricator's capability, with margin.
- **Trace width and spacing** sized for current, voltage and the chosen copper weight.
- **Solder mask** — enough web between fine-pitch pads to prevent bridging, and correct solder-mask-defined vs non-solder-mask-defined pads.
- **Thermal reliefs** on plane connections so through-hole parts can actually be soldered.
- **Via-in-pad** under QFN and BGA parts specified as filled and capped where required.
- **Copper balance** across layers to reduce warpage.
- **Controlled impedance** and stack-up stated explicitly in the fab notes when needed.

## Assembly checks

- **Fiducials** — global fiducials on the panel/board and local fiducials near fine-pitch parts.
- **Component spacing** for pick-and-place nozzles, inspection and rework access.
- **Tombstoning prevention** — symmetric pads and balanced copper connections on small passives.
- **Orientation consistency** for polarised parts where practical, speeding inspection.
- **Panelisation** — rails, tooling holes and V-score or tab routing agreed with the assembler.
- **Test points** for functional test or ICT, reachable by a test jig.

## The production package

A clean handover means any capable EMS partner can build the board without a phone call:

| File | Purpose |
| --- | --- |
| Gerber (RS-274X / X2) or ODB++ | Copper, mask, silkscreen, outline |
| NC drill files | Plated and non-plated holes |
| Fabrication drawing | Stack-up, finish, copper weight, tolerances |
| BOM with manufacturer part numbers | Including approved alternates |
| Pick-and-place / centroid | Machine programming |
| Assembly drawing | Polarity, special instructions |
| Test procedure | Functional QC criteria |

## Why it matters

Each missed DFM item costs something later: a respin, a batch with bridged QFNs, a slow first-article inspection or a fabricator query that delays the order by days. Catching them at review costs minutes.

Our deliverables are **clean, standardised files you can take to any EMS partner globally**. Need a DFM review or a production-ready package? [Get in touch](/contact/?inquiry=layout) or see how we handle [pilot and volume production](/services/#production-support-vendor-coordination).
