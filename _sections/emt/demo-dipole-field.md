---
title: "Demo: the physical dipole and the ideal dipole"
layout: course-section
parent: multipoles
---

This page explains the dipole picture in the section on multipole expansion. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="dipole-field"></div>

## What is shown

Two charges $$\pm q$$ are placed a distance $$d$$ apart on the vertical axis, with $$q d=p$$ held fixed as $$d$$ is changed. Field lines (black) and equipotentials (colour) are those of the **exact** two-charge potential

$$
V=\frac{1}{4\pi\epsilon_0}\Big(\frac{q}{r_+}-\frac{q}{r_-}\Big),
\qquad r_\pm=\sqrt{x^2+(y\mp d/2)^2}.
$$

The right panel compares the exact potential on the axis with the ideal-dipole potential $$p\cos\theta/(4\pi\epsilon_0r^2)$$ at $$\theta=0$$:

$$
\frac{V_{\text{exact}}}{V_{\text{dipole}}}=\frac{r^2}{r^2-d^2/4},
$$

which is $$1+d^2/4r^2+\cdots$$: the first correction is of relative order $$(d/r)^2$$ because the next multipole after the dipole, the octupole for a symmetric pair, enters two orders higher.

## How the picture is drawn

The field lines are traced as on the page for the field-line demo. Equipotentials are found with a contour-following ("marching squares") routine on a grid: the potential is evaluated at the grid points and the contour is placed by linear interpolation along cell edges, for a fixed list of potential values.

## Things to try

- **Shrink the pair.** As $$d\to0$$ at fixed $$p$$ the field pattern stops changing outside a small circle, and the ratio in the right panel tends to 1 for all $$r$$ outside it.
- **Make the pair large.** At $$d=1.2$$ the lines near the charges look like those of two separate point charges, and the ratio departs strongly from 1 on the axis.
- **Equipotentials.** They cross field lines at right angles everywhere; the $$V=0$$ plane (not drawn) is the horizontal line through the middle.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
