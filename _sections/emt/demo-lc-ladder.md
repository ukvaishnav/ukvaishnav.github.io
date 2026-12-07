---
title: "Demo: a ladder of L–C cells"
layout: course-section
parent: transmission-lines
---

This page explains the simulation of a discrete transmission line in the section on transmission lines. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="lc-ladder"></div>

## What is simulated

A line of total length 1 is built from $$N$$ identical cells, each with a series inductor $$L_c=L/N$$ and a shunt capacitor $$C_c=C/N$$, where $$L$$ and $$C$$ are the total inductance and capacitance. Units are chosen so that $$\sqrt{LC}=1$$ (the wave takes unit time to cross the line) and $$Z_0=\sqrt{L/C}=1$$. Let $$V_j$$ be the voltage on the capacitor of cell $$j$$ and $$I_j$$ the current in the inductor that feeds it. Kirchhoff's laws give

$$
L_c\,\dot I_j=V_{j-1}-V_j,\qquad C_c\,\dot V_j=I_j-I_{j+1},
$$

with $$V_0=1$$ for $$t>0$$ (a step source) and the last current $$I_{N+1}=V_N/Z_0$$ (a terminating resistor).

The equations are integrated with the leapfrog scheme: the currents are updated first from the voltages, then the voltages from the new currents, with step $$h=0.2/N$$ (which satisfies the stability condition $$h<2\sqrt{L_cC_c}=2/N$$ with room to spare).

## What the lattice does

In the limit of many cells, these equations become the telegrapher's equations and the step travels undistorted at $$1/\sqrt{LC}$$ (the section on transmission lines). For finite $$N$$, a sinusoidal wave on the ladder satisfies the dispersion relation

$$
\omega=\frac{2}{\sqrt{L_cC_c}}\,\sin\frac{ka}{2},
$$

where $$a$$ is the cell length: waves of short wavelength travel slower, and there is a **cutoff** at $$\omega_c=2/\sqrt{L_cC_c}=2N$$. A sharp step contains all frequencies, so its high-frequency parts lag behind the front and appear as ripples. The termination $$Z_0$$ matches the line only at low frequency, which causes a small reflection from the ripples.

## Things to try

- **Coarse line.** With $$N=4$$, the front is smeared into a few steps with strong ringing behind it.
- **Fine line.** With $$N=160$$, the step is sharp and arrives at the dashed marker.
- **Reflections.** Watch what happens at the right end with the matched resistor: almost nothing comes back, for the same reason that a matched line shows no reflection.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
