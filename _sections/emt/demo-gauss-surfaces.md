---
title: "Demo: Gaussian surfaces"
layout: course-section
parent: gauss
---

This page explains the field curves in the section on Gauss's law. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="gauss-surfaces"></div>

## What is shown

In each of the three cases the symmetry lets Gauss's law $$\oint\vec E\cdot d\vec a=Q_{\text{enc}}/\epsilon_0$$ be solved for $$E$$ on a surface of radius $$r$$. The right-hand panel plots the resulting $$E(r)$$ and a marker follows the slider.

**Thin spherical shell** (charge $$Q$$ on radius $$R$$):
$$
E(r)=0\ (r<R),\qquad E(r)=\frac{Q}{4\pi\epsilon_0 r^2}\ (r>R).
$$

**Uniform solid sphere** (total charge $$Q$$, radius $$R$$): inside, the enclosed charge is $$Q\,r^3/R^3$$, so
$$
E(r)=\frac{Q\,r}{4\pi\epsilon_0R^3}\ (r<R),\qquad E(r)=\frac{Q}{4\pi\epsilon_0r^2}\ (r>R).
$$

**Uniform infinite cylinder** (charge $$\lambda$$ per unit length, radius $$R$$): the cylindrical Gaussian surface of length $$\ell$$ encloses $$\lambda\ell\,r^2/R^2$$ inside and $$\lambda\ell$$ outside, and the flux goes through the curved side only:
$$
E(r)=\frac{\lambda r}{2\pi\epsilon_0R^2}\ (r<R),\qquad E(r)=\frac{\lambda}{2\pi\epsilon_0r}\ (r>R).
$$

The curves are drawn in the units given on the axes, with $$R=1$$. The readout gives the fraction of the total charge enclosed by the dashed surface, computed from the same formulas.

## Things to try

- **Continuity.** For the solid sphere and the cylinder, $$E$$ is continuous at $$r=R$$. For the thin shell, it jumps from $$0$$ to its maximum there. The size of the jump is $$\sigma/\epsilon_0$$ (section on Gauss's law).
- **Same outside, different inside.** Compare the shell and the solid sphere beyond $$r=R$$: the curves coincide, because Gauss's law only sees the enclosed charge.
- **Cylinder against sphere.** The cylinder's field falls off as $$1/r$$, the sphere's as $$1/r^2$$. Look at $$r=3$$.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
