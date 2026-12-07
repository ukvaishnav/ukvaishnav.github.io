---
title: "Demo: power against frequency and the bandwidth"
layout: course-section
parent: ac-circuits
---

This page explains the resonance curves in the section on AC circuits. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="resonance-power"></div>

## What is shown

For a source of fixed amplitude $$V_0$$ driving a series LCR circuit, the mean power delivered is

$$
\langle P\rangle=\tfrac12\,\frac{V_0^2R}{R^2+(\omega L-1/\omega C)^2},
$$

plotted here for $$L=C=1$$ (so $$\omega_0=1$$) for three resistances $$R$$, $$2R$$ and $$4R$$. The peak is at $$\omega_0$$ and has height $$V_0^2/2R$$. The power falls to half its peak when $$\vert\omega L-1/\omega C\vert=R$$, which gives two frequencies

$$
\omega_\pm=\omega_0\Big(\sqrt{1+\tfrac{1}{4Q^2}}\pm\frac{1}{2Q}\Big),\qquad Q=\frac{\omega_0L}{R},
$$

whose difference is the **bandwidth**

$$
\Delta\omega=\omega_+-\omega_-=\frac{R}{L}=\frac{\omega_0}{Q}.
$$

The dashed line marks half the peak power of the selected $$R$$ and the dots its half-power points; the readout gives the exact values.

## Things to try

- **Sharper with lower $$R$$.** Halving $$R$$ doubles the height and halves the width: the area under the curve stays roughly constant.
- **Narrow resonance.** For $$R=0.05$$ the half-power points are $$\pm2.5\%$$ from $$\omega_0$$: a radio receiver that picks one station.
- **Symmetry.** The curve is symmetric in $$\ln\omega$$ (not in $$\omega$$): $$\omega_+\omega_-=\omega_0^2$$.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
