---
title: "Demo: a wave hitting a plasma slab"
layout: course-section
parent: conductors-plasma
---

This page explains the plasma-slab calculation in the section on conductors and plasmas. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="plasma-slab"></div>

## What is shown

For a cold, collisionless plasma the dielectric function is $$\epsilon(\omega)=1-\omega_p^2/\omega^2$$, so the refractive index is $$n=\sqrt{\epsilon}$$. For $$\omega>\omega_p$$, $$n$$ is real and a wave propagates; for $$\omega<\omega_p$$, $$n$$ is imaginary and the wave is evanescent, with decay length $$c/\sqrt{\omega_p^2-\omega^2}$$.

A slab of thickness $$d$$ sits in vacuum, with a wave incident from the left at normal incidence. Matching $$E$$ and $$B$$ at both faces gives, with $$r_{12}=(1-n)/(1+n)$$ and $$\phi=n\omega d/c$$,

$$
r=\frac{r_{12}\,(1-e^{2i\phi})}{1-r_{12}^2e^{2i\phi}},\qquad
t=\frac{(1-r_{12}^2)\,e^{i\phi}}{1-r_{12}^2e^{2i\phi}} ,
$$

with $$R=\vert r\vert^2$$ and $$T=\vert t\vert^2$$, and $$R+T=1$$ since the plasma is lossless. The left panel plots both against $$\omega/\omega_p$$. The right panel shows $$\vert E\vert^2$$ along the line of travel for the chosen frequency, found from the same amplitudes: outside on the left, the sum of incident and reflected waves, which forms a standing-wave pattern; in the slab, a pair of forward and backward waves (or decaying and growing exponentials); on the right, the transmitted wave alone.

Distances are in units of $$c/\omega_p$$.

## Things to try

- **Thick slab below $$\omega_p$$.** For $$\omega/\omega_p<1$$ and $$d$$ several decay lengths, the transmission is small and the reflection nearly total: this is how the ionosphere reflects radio waves.
- **Tunnelling.** For a thin slab ($$d\ll$$ decay length), a lot of the wave gets through even below $$\omega_p$$.
- **Above $$\omega_p$$.** The plasma becomes transparent, with oscillations in $$T$$ from interference between the two faces (Fabry–Pérot).

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
