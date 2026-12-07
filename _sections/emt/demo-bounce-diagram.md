---
title: "Demo: the bounce diagram"
layout: course-section
parent: transmission-lines
---

This page explains the bounce diagram in the section on transmission lines. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="bounce-diagram"></div>

## What is shown

A battery of voltage $$V_g$$ with series resistance $$R_s$$ is connected at $$t=0$$ to a line of characteristic impedance $$Z_0$$ and one-way delay $$T$$, terminated in $$R_L$$. The first wave launched has voltage

$$
V_1=V_g\,\frac{Z_0}{R_s+Z_0}.
$$

At each end the wave is partly reflected, with reflection coefficients

$$
\Gamma_L=\frac{R_L-Z_0}{R_L+Z_0},\qquad \Gamma_s=\frac{R_s-Z_0}{R_s+Z_0}.
$$

The left panel is the **lattice diagram**: the line runs horizontally and time runs downward; each diagonal segment is a wave on its way to one end and carries its voltage as a label. The wave after $$k$$ round trips has amplitude $$V_1(\Gamma_L\Gamma_s)^k$$ going toward the load.

The right panel adds up the waves at each end. The voltage at the load jumps by $$V(1+\Gamma_L)$$ when each wave arrives, at $$t=T,3T,\ldots$$; at the source end it jumps by $$V\Gamma_L(1+\Gamma_s)$$ at $$t=2T,4T,\ldots$$, starting from $$V_1$$ at $$t=0$$. The series converges to the d.c. value

$$
V_\infty=V_g\,\frac{R_L}{R_s+R_L},
$$

which is just what a d.c. analysis of the circuit with the line removed gives.

## Things to try

- **Matched load.** $$R_L=Z_0$$ gives $$\Gamma_L=0$$: the final value is reached at $$t=T$$, in one step.
- **$$R_s<Z_0$$ and open end.** With $$R_s=0.1$$ and $$R_L=20$$ both reflection coefficients are near $$+1$$, and the voltage climbs in big steps to twice the launched value: the classic overshoot.
- **Opposite signs.** $$R_s>Z_0$$ with a nearly shorted load gives alternating signs and a decaying ringing.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
