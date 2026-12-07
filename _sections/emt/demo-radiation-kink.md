---
title: "Demo: the radiation pulse from a charge that stops"
layout: course-section
parent: radiation
---

This page explains the field-line construction in the section on radiation. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="radiation-kink"></div>

## What is shown

A charge moves with speed $$v=\beta c$$ along $$+x$$ and comes to rest at the origin at time $$t=0$$. At a later time $$t$$, no information about the stop has reached points farther than $$ct$$ from the origin. So:

- Outside the sphere of radius $$ct$$, the field is that of a charge still moving at $$v$$, which has by now reached $$x=vt$$ (the hollow circle).
- Inside it, the field is that of a charge at rest at the origin.

Field lines must be continuous across the thin shell of radius $$ct$$ (Gauss's law for lines in the shell), so the line from the origin inside meets the line from the extrapolated position outside at a point on the shell. The shell contains the kinks, and since they are transverse to the radial direction, a sharp transverse field is present there. This is the **radiation field**, and it moves out at speed $$c$$.

**Construction used.** For an outside line leaving $$(vt,0)$$ at angle $$\gamma$$, its point of intersection with the shell is found from $$\vert(vt,0)+s(\cos\gamma,\sin\gamma)\vert=ct$$, and the inner line joins that point to the origin:

$$
s=-vt\cos\gamma+ct\sqrt{1-\beta^2\sin^2\gamma} .
$$

The outer lines are spaced equally in $$\gamma$$. This is the nonrelativistic (Purcell) construction: for $$\beta\ll1$$ the field of the moving charge is nearly that of a static one, so equal angles give equal flux, and the picture becomes inaccurate as $$\beta\to1$$.

## Things to try

- **Kink size.** The kink grows with $$\beta$$ (the size of the velocity change) and is largest at $$90^\circ$$ to the direction of motion; there is none along the line of motion.
- **Falling off.** The sideways displacement across the shell grows in proportion to $$ct$$ while the shell's thickness stays fixed, so the transverse field in the shell falls only as $$1/r$$, not as the Coulomb $$1/r^2$$; the kink therefore dominates far away.
- **No radiation without acceleration.** A charge moving uniformly has no kink; the section on radiation shows the Larmor formula.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
