---
title: "Demo: helical motion in a magnetic field"
layout: course-section
parent: lorentz-force
---

This page explains the helical orbit in the section on the Lorentz force. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="helix-orbit"></div>

## What is shown

In a uniform field $$\vec B=B\hat z$$ the equation of motion of a particle of charge $$q$$ and mass $$m$$ is $$m\,d\vec v/dt=q\vec v\times\vec B$$. Resolve $$\vec v$$ into $$v_\parallel=v\cos\alpha$$ along $$\vec B$$ and $$v_\perp=v\sin\alpha$$ perpendicular to it. Then $$v_\parallel$$ is constant and the perpendicular motion is a circle:

$$
r=\frac{mv_\perp}{\vert q\vert B},\qquad \omega_c=\frac{\vert q\vert B}{m},\qquad \text{pitch}=\frac{2\pi}{\omega_c}\,v_\parallel .
$$

A positive charge circulates clockwise when $$\vec B$$ points toward the viewer (as in the right panel, where $$\vec B$$ is out of the page), and a negative charge anticlockwise. The sense follows from $$\vec\omega=-q\vec B/m$$.

The demo uses $$m=\vert q\vert=B=v=1$$ so that $$r=\sin\alpha$$ and the pitch is $$2\pi\cos\alpha$$.

## How the picture is drawn

The left panel is a simple perspective projection (a rotation about the vertical axis followed by a tilt towards the viewer). To keep the particle in view the figure follows the guiding centre along $$\vec B$$ rather than letting the helix run off the frame. The right panel shows only the projection onto the plane perpendicular to $$\vec B$$.

## Things to try

- **$$\alpha=90^\circ$$.** A circle of radius 1 and no motion along $$\vec B$$.
- **Small $$\alpha$$.** A tight, nearly straight helix: particles are tied to field lines (the picture behind the magnetic bottle and the radiation belts).
- **The period** is $$2\pi/\omega_c$$ whatever $$\alpha$$ is: the faster the particle, the larger the circle, in the same time.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
