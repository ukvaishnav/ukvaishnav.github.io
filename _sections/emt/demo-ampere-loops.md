---
title: "Demo: Ampèrian loops"
layout: course-section
parent: ampere
---

This page explains the circulation curves in the section on Ampère's law. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="ampere-loops"></div>

## What is shown

For a long straight current distribution, symmetry makes $$\vec B$$ azimuthal and constant on a circle of radius $$r$$, so Ampère's law $$\oint\vec B\cdot d\vec l=\mu_0I_{\text{enc}}$$ gives $$B(r)=\mu_0I_{\text{enc}}(r)/2\pi r$$. The three cases (with $$R=1$$, field in units of $$\mu_0I/2\pi R$$):

- **Thin wire:** $$I_{\text{enc}}=I$$ at every $$r$$, $$B=1/r$$.
- **Solid wire with uniform current density:** $$I_{\text{enc}}=I\,r^2/R^2$$ inside, so $$B=r$$ for $$r<1$$ and $$B=1/r$$ outside.
- **Coaxial cable:** a thin inner wire carries $$I$$ and a shell $$1<r<2$$ carries $$-I$$ uniformly in area. The enclosed current is $$I\,[1-(r^2-1)/3]$$ inside the shell, and zero outside: the field of a coaxial cable is confined to the space between the conductors, which is why it does not interfere with its neighbours.

The orange curve is the circulation $$2\pi rB$$ in units of $$\mu_0I$$, equal to $$I_{\text{enc}}/I$$.

## Things to try

- **Circulation is not field.** Move the loop through the solid wire: $$B$$ rises linearly but the circulation rises as $$r^2$$.
- **Outside the coaxial cable.** The circulation is exactly zero for any loop with $$r>2$$, however large.
- **Thin wire.** The orange curve is a constant: the circulation does not depend on the loop's size, only on whether it encloses the current.

<script src="{{ '/assets/js/demos-emt.js' | relative_url }}" defer></script>
