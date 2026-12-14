---
title: 'Designing a 60 W Flyback SMPS for 90–300 V AC Industrial Mains'
description: 'Lessons from engineering a rugged 12 V / 5 A wide-input flyback power supply — topology choice, device stress, protection, layout and the validation that proves it.'
pubDate: 2026-09-08
category: 'Power Electronics'
tags: ['SMPS', 'Flyback', 'Power supply design', 'Burn-in testing']
keywords: ['flyback SMPS design', 'wide input SMPS', '12V 5A power supply design', 'industrial SMPS', 'CCM flyback']
cover: '../../assets/images/work/smps-60w-flyback.jpg'
coverAlt: 'A 60 W wide-input flyback SMPS board designed by Tekfound System'
featured: true
---

Industrial control panels in many plants do not see a clean 230 V. Long cable runs, motor starts, welding sets and weak distribution transformers push mains anywhere from a sagging 90 V to well above 270 V. A power supply that only survives "nominal" conditions becomes the most frequent field failure in the cabinet.

This article walks through the engineering decisions behind our **60 W (12 V, 5 A) wide-input flyback SMPS** — built to run continuously at full load inside a compact enclosure across **90–300 V AC**.

## Why a flyback at 60 W?

For a single isolated output in the 20–100 W range, the flyback remains the most economical topology. One magnetic component provides both isolation and energy storage, the part count is low, and it copes naturally with a very wide input range because the duty cycle simply adapts. Above roughly 100–150 W, the peak currents and transformer size start to favour forward or LLC converters — but at 60 W the flyback is the right tool.

## CCM at low line, by design

We designed the converter to operate in **Continuous Conduction Mode (CCM) at low line**. Compared with a DCM design at the same power, CCM:

- lowers peak and RMS currents in the MOSFET, transformer and output capacitors,
- reduces conduction losses and output ripple current, and
- eases the stress on the bulk and output capacitors in a hot enclosure.

The trade-offs are real and have to be engineered, not ignored: a right-half-plane zero limits the achievable loop bandwidth, and peak-current-mode control needs slope compensation once the duty cycle approaches 50 %. At high line and light load the converter moves into DCM, so the control loop is verified across both regions.

## Surviving 300 V AC: device stress

Wide input range is mostly a voltage-stress problem on the primary side:

| Condition | Approximate value |
| --- | --- |
| Peak DC bus at 300 V AC | ≈ 424 V |
| Reflected output voltage (V<sub>OR</sub>) | designer's choice, typically 80–130 V |
| Leakage-inductance spike | clamped by an RCD snubber |

The MOSFET's drain voltage is the sum of all three, so the switch rating, the reflected voltage (set by the turns ratio) and the clamp have to be chosen together. We size them so the measured worst-case drain voltage stays comfortably inside a derated limit — and then we **prove it with a high-voltage differential probe** rather than trusting the simulation.

## Protection that matches the field

A supply inside an industrial panel needs more than an output fuse:

- **Input surge protection** — a MOV and fuse at the inlet absorb mains transients before they reach the bulk capacitor.
- **NTC inrush limiting** — limits the capacitor charging current at switch-on, protecting the bridge rectifier, fuse and upstream breaker.
- **EMI filtering** — X-capacitor and common-mode choke keep conducted noise out of the plant's mains.
- **Short-circuit hiccup protection** — on a hard overload the controller stops switching and retries at a low duty cycle, so average dissipation stays low indefinitely and the supply recovers by itself once the fault clears.

## Thermal layout with isolated FullPAK devices

The power semiconductors use **isolated FullPAK packages**. Because the tab is already insulated, the devices mount directly onto the heatsink without mica or silicone pads — simplifying assembly, removing a common source of production variation and keeping creepage distances under control.

The layout then follows a few non-negotiable rules:

1. Keep the **primary hot loop** (bulk capacitor → transformer primary → MOSFET → current-sense resistor) as small as physically possible.
2. Keep the **secondary loop** (winding → rectifier → output capacitor) equally tight.
3. Route the controller's sense and feedback signals away from switching nodes, with a quiet, single-point control ground.
4. Respect creepage and clearance across the isolation barrier, including under the transformer.

## Validation: where the design actually gets signed off

Our designs pass three stages — calculation, bench validation and real-world performance. For this supply that meant:

- Line and load sweeps across **90–300 V AC** at loads up to **5.5 A** (110 % of rating).
- **Switching waveform checks with a high-voltage differential probe** to confirm drain-voltage margin, snubber behaviour and clean gate drive.
- Ripple measurement with a short ground-spring probe connection, so the probe isn't measuring its own ground loop.
- A **72-hour continuous thermal burn-in** at full load inside the enclosure, watching component temperatures for drift.

## Takeaways

A wide-input supply is not "a standard SMPS with a bigger capacitor". It is a set of coupled decisions — topology, operating mode, device stress, protection and thermal path — that only become trustworthy once they are measured under the conditions the product will actually see.

If you need a power supply that survives your plant's real mains, [share your specification with us](/contact/) or read the full [60 W flyback SMPS case study](/portfolio/60w-wide-input-flyback-smps/).
