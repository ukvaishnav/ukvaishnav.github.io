---
title: "Demo: the phasor diagram of a series LCR circuit"
layout: course-section
parent: ac-circuits
---

This page explains the phasor diagram in the section on AC circuits. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="phasor"></div>

## What is shown

A source of angular frequency $$\omega$$ drives a series circuit of $$R$$, $$L$$ and $$C$$ (in the demo, units are chosen so $$L=C=1$$ and $$\omega_0=1$$). The current is $$I=I_0\cos(\omega t-\delta)$$ and the voltages across the elements are

$$
V_R=RI,\qquad V_L=\omega L\,I\ \text{(ahead of the current by }90^\circ),\qquad V_C=\frac{I}{\omega C}\ \text{(behind by }90^\circ).
$$

The left panel draws these as rotating arrows ("phasors") head to tail: $$V_R$$ along the current, $$V_L$$ perpendicular and ahead, $$V_C$$ perpendicular and behind. Their vector sum is the source voltage, of magnitude and phase

$$
V_0=I_0\vert Z\vert,\quad \vert Z\vert=\sqrt{R^2+(\omega L-1/\omega C)^2},\quad \tan\varphi=\frac{\omega L-1/\omega C}{R},
$$

where $$\varphi$$ is the phase by which the source voltage leads the current. The projection of each rotating arrow on the horizontal axis is the physical voltage at that instant, and the right panel shows $$v(t)$$ and $$i(t)$$. The current amplitude is fixed to 1 so that $$V_L=\omega$$ and $$V_C=1/\omega$$ are read directly.

At resonance $$\omega=\omega_0$$ the $$V_L$$ and $$V_C$$ phasors are equal and opposite, and the source drives only $$R$$. Each can be much larger than the source voltage, by the factor $$Q=\omega_0L/R$$.

## Things to try

- **Resonance.** Set $$\omega=1$$: the diagram collapses into a single arrow, and $$v$$ and $$i$$ are in phase.
- **Low $$R$$.** At resonance with $$R=0.1$$, the voltage across $$L$$ or $$C$$ is ten times the source voltage.
- **Phase flips.** Slide $$\omega$$ through 1 and watch $$\varphi$$ change sign: capacitive below, inductive above.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
