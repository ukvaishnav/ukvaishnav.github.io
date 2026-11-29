---
published: false   # in preparation: not built; delete this line when the page is ready
title: Velocity Verlet Integrator
order: 3
language: Python / C
description: A transparent symplectic integrator for Hamiltonian particle and lattice dynamics.
hero_image: /assets/images/sections/codes.svg
hero_alt: Numerical trajectory and integration steps
---
## What it covers

- Kick–drift–kick structure
- Energy-conservation diagnostics
- Modular force functions
- Example lattice simulation

The method follows the symmetric operator splitting

$$
e^{\Delta t(L_T+L_V)}
\simeq
e^{\frac{\Delta t}{2}L_V}
e^{\Delta t L_T}
e^{\frac{\Delta t}{2}L_V}.
$$

<div class="callout"><strong>Availability:</strong> An educational implementation will be released publicly.</div>
