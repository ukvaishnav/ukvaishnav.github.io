---
title: "Demo: the field of a uniformly moving charge"
layout: course-section
parent: relativity
---

This page explains the field-line picture in the section on relativity and electromagnetism. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="moving-charge"></div>

## What is shown

The field of a point charge moving at constant velocity $$v=\beta c$$ is the Lorentz transform of its Coulomb field in the rest frame. At the instant when the charge is at the origin it is **radial** (it points away from the present position) with magnitude

$$
E=\frac{q}{4\pi\epsilon_0}\,\frac{1-\beta^2}{r^2\,(1-\beta^2\sin^2\theta)^{3/2}},
$$

where $$\theta$$ is the angle between the direction to the field point and the velocity. Along the motion ($$\theta=0$$) the field is smaller than the static one by $$1/\gamma^2$$; perpendicular to it ($$\theta=90^\circ$$) it is larger by $$\gamma$$.

Lines are spaced equally in **flux**. The flux through the cone of half-angle $$\theta$$ (in 3D) is

$$
\Phi(\theta)\propto\frac{1}{2}\Big(1-\frac{\cos\theta}{\sqrt{1-\beta^2\sin^2\theta}}\Big)
$$

of the total, from $$0$$ at $$\theta=0$$ to $$1$$ at $$\theta=\pi$$. The demo draws the lines at the angles where $$\Phi=k/16$$, for $$k=1,\ldots,15$$, found by bisection, so the lines bunch up toward the plane perpendicular to the motion as $$\beta\to1$$. The right panel is a polar plot of the magnitude of $$E$$ at fixed distance, with the static value (dashed circle) for comparison.

## Things to try

- **$$\beta=0$$.** Evenly spaced radial lines: Coulomb.
- **$$\beta\to1$$.** The field is squeezed into a flat "pancake" perpendicular to the motion, which is why a fast charge acts on a passing particle as a short pulse.
- **Not a Lorentz-contracted Coulomb field.** The lines are still straight and radial from the *present* position, the geometry that follows from the transformation and not from the contraction of the field pattern alone.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
