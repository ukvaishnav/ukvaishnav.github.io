---
title: "Demo: a plane wave and its polarization"
layout: course-section
parent: em-waves
---

This page explains the plane-wave picture in the section on electromagnetic waves. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="plane-wave-3d"></div>

## What is shown

The wave travels along $$z$$. The electric field has components

$$
E_x=E_0\cos\psi\,\cos(kz-\omega t),\qquad E_y=E_0\sin\psi\,\cos(kz-\omega t+\delta),
$$

with $$\omega=ck$$, where $$\psi$$ is the angle that sets the ratio of the amplitudes and $$\delta$$ is the phase difference between the two components. The magnetic field follows from Faraday's law: $$\vec B=\hat z\times\vec E/c$$, so $$B_x=-E_y/c$$ and $$B_y=E_x/c$$. It is perpendicular to $$\vec E$$ and has the same shape (the demo draws it with $$c=1$$).

The left panel is an oblique view in which the arrows show $$\vec E$$ (blue) and $$\vec B$$ (orange) at 26 fixed points on the axis as the wave moves to the right. The right panel shows the **polarization ellipse**: the path of the tip of $$\vec E$$ at a fixed position as time goes on.

- $$\delta=0$$ or $$180^\circ$$: linear polarization at angle $$\psi$$ (or $$-\psi$$).
- $$\psi=45^\circ$$ and $$\delta=\pm90^\circ$$: circular polarization.
- Everything else: elliptical.

## Things to try

- **Linear.** Keep $$\delta=0$$ and rotate $$\psi$$: the line in the right panel rotates.
- **Circular.** Set $$\psi=45^\circ$$ and $$\delta=90^\circ$$, then $$-90^\circ$$: the two helicities, with opposite senses of rotation.
- **Energy.** The Poynting vector $$\vec E\times\vec B$$ always points along $$+z$$ whatever the polarization.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
