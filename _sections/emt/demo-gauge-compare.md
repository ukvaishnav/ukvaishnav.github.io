---
title: "Demo: one wave in two gauges"
layout: course-section
parent: gauge
---

This page explains the potentials drawn in the section on gauge transformations. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="gauge-compare"></div>

## What is shown

Take a plane wave with $$\vec E=\hat y\,\sin(kx-\omega t)$$ and $$\omega=ck$$ (the demo uses $$k=\omega=c=1$$).

**Gauge 1.** The potentials $$\phi=0$$ and $$\vec A=-\hat y\cos(kx-\omega t)$$ give $$\vec E=-\partial_t\vec A=\hat y\sin(kx-\omega t)$$ and $$\vec B=\nabla\times\vec A=\hat z\,\sin(kx-\omega t)$$. This choice satisfies both the Coulomb condition $$\nabla\cdot\vec A=0$$ and the Lorenz condition.

**Gauge 2.** Choose $$\chi=\lambda\cos(kx-\omega t)$$ and transform

$$
\vec A'=\vec A+\nabla\chi,\qquad \phi'=\phi-\frac{\partial\chi}{\partial t}.
$$

Now $$A'_x=-\lambda k\sin(kx-\omega t)$$ and $$\phi'=-\lambda\omega\sin(kx-\omega t)$$. The potentials look different (left panel): there is a longitudinal vector potential and a scalar potential that were not there before. But when the fields are computed from them by differentiation (right panel) the $$x$$ component

$$
E_x=-\partial_x\phi'-\partial_tA'_x=\lambda k\omega\cos-\lambda k\omega\cos=0
$$

vanishes and $$E_y$$, $$B_z$$ are unchanged. The curves in the right panel are computed by numerical differentiation of the potentials, not from the formulas above, so you are seeing the cancellation work.

Because $$\chi$$ satisfies the wave equation, the transformation preserves the Lorenz condition $$\nabla\cdot\vec A+c^{-2}\partial_t\phi=0$$; it does *not* preserve the Coulomb condition, since $$\nabla\cdot\nabla\chi=\nabla^2\chi\neq0$$. The $$E_y$$ and $$B_z$$ curves coincide in these units (because $$c=1$$ for a wave in vacuum).

## Things to try

- **$$\lambda=0$$.** The two gauges are the same.
- **Larger $$\lambda$$.** The orange and green potentials grow, but the right panel does not change: gauge freedom.
- **Physical content.** Only $$\vec E$$ and $$\vec B$$ are measurable; the potentials are not, which is why the same physics can be written in many gauges.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
