---
title: "Demo: image charges"
layout: course-section
parent: images
---

This page explains the construction in the section on the method of images. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="image-charge"></div>

## What is shown

A point charge $$q$$ is placed near a **grounded conducting plane** or a **grounded conducting sphere** of radius $$R$$. The potential outside the conductor equals that of $$q$$ together with an *image charge* inside the conductor, chosen to make the potential zero on the surface.

**Plane.** For $$q$$ at distance $$d$$, the image is $$-q$$ at distance $$d$$ on the other side. The induced surface charge density is
$$
\sigma(\rho)=-\frac{q\,d}{2\pi\,(\rho^2+d^2)^{3/2}},
$$
and its integral is $$-q$$. The attractive force is $$q^2/(4\pi\epsilon_0(2d)^2)$$.

**Sphere.** For $$q$$ at distance $$a>R$$ from the centre, the image is
$$
q'=-\frac{R}{a}\,q\quad\text{at}\quad b=\frac{R^2}{a}
$$
from the centre, on the same line. The induced charge is
$$
\sigma(\theta)=-\frac{q}{4\pi R}\,\frac{a^2-R^2}{(R^2+a^2-2aR\cos\theta)^{3/2}},
$$
with total $$q'$$. The force is attractive and equal to $$\dfrac{q^2}{4\pi\epsilon_0}\dfrac{Ra}{(a^2-R^2)^2}$$.

## How the picture is drawn

The field lines are traced (as on the page for the field-line demo) in the field of the real charge and its image, and stopped where they reach the conductor. The image is drawn dashed because it is a mathematical device: the field exists only outside the conductor, where it is correct. The right panel plots $$\sigma$$ normalized to its largest value.

## Things to try

- **Plane, small $$d$$.** The induced charge is concentrated in a spot of size $$\sim d$$ right under the charge, and the force grows as $$1/d^2$$.
- **Sphere, $$a\to R$$.** The image approaches the real charge and the pair looks like a dipole very near the surface; $$q'\to -q$$.
- **Sphere, $$a\to\infty$$.** The image charge shrinks like $$R/a$$ and sits near the centre; the induced charge density becomes nearly uniform over the sphere, although it is always largest on the side facing the charge (the right panel flattens out).

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
