---
title: "Demo: field of two coaxial loops"
layout: course-section
parent: biot-savart
---

This page explains the on-axis curves in the section on the Biot–Savart law. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="helmholtz"></div>

## What is shown

A circular loop of radius $$R$$ carrying current $$I$$ has, on its axis at distance $$z$$ from its centre, the field

$$
B_z=\frac{\mu_0I}{2}\,\frac{R^2}{(R^2+z^2)^{3/2}}.
$$

Two such loops on the same axis, centred at $$z=\pm d/2$$ and carrying currents in the same direction, give $$B_z(z)=B_{\text{loop}}(z-d/2)+B_{\text{loop}}(z+d/2)$$. Expanding about the midpoint, the first derivative vanishes by symmetry and the second derivative is

$$
\frac{d^2B_z}{dz^2}\Big\vert_0\ \propto\ \frac{d^2-R^2}{(R^2+d^2/4)^{7/2}} .
$$

It vanishes at $$d=R$$: that is the **Helmholtz** arrangement. The third derivative also vanishes by symmetry, so the field is flat up to terms of order $$z^4$$.

The readout finds the extent of the region where $$B$$ stays within $$1\%$$ of its central value, by stepping outward along the axis, and estimates the second derivative by finite differences with step $$0.02R$$.

## Things to try

- **Helmholtz.** Set $$d=1$$: the blue curve is flat across the middle.
- **Too close or too far.** Make $$d$$ smaller than $$R$$ and the centre becomes a peak; larger and it becomes a dip between two peaks.
- **Uniformity.** The $$1\%$$ region for $$d=R$$ is about a third of the loop radius on each side; compare with a single loop.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
