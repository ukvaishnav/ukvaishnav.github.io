---
title: Impurity dynamics in a zero-temperature gas
short_title: Impurity dynamics
order: 2
topic: Blast waves and kinetic theory
description: Kick a few particles in a gas at rest and a blast wave races outward. The kicked particles themselves do not follow it; they stay trapped in a hot core at the centre, wandering by rules that link molecular collisions to hydrodynamics.
citation: U. Kumar, A. Dhar, and P. L. Krapivsky, Journal of Statistical Mechanics (2026) 023216.
doi: https://doi.org/10.1088/1742-5468/ae4586
arxiv: https://arxiv.org/abs/2505.02225
hero_image: /assets/images/research/impurity-dynamics.svg
hero_alt: A blast in a cold hard-disc gas. Moving particles pile up behind a circular shock front while four impurity trajectories wander inside a small hot core at the centre. Side panels show the scaling laws of impurity displacement, collision number and speed.
hero_caption: The shock front grows as √t, but the impurities that started the blast stay inside the hot core, whose size grows only as $t^{2/5}$.
thumbnail: /assets/images/research/impurity-dynamics.svg
thumbnail_alt: Blast wave in a cold gas with impurity trajectories confined to the hot core
---
## The question

Take a gas of hard spheres that are all at rest, a gas at zero temperature, and suddenly give a large kick to a handful of particles at the centre. The kicked particles collide with their neighbours, those collide with theirs, and a blast wave expands outward. Its shock front separates moving particles from particles that have not yet been hit.

The growth of the shock is a classic result, the Taylor–von Neumann–Sedov solution worked out for strong explosions in the 1940s. We asked a different question: **what happens to the particles that started it all?** Do the impurities ride outward with the shock, or do they stay behind?

<div class="callout"><strong>Main result.</strong> The impurities do not follow the shock. They remain inside a small, hot core at the centre of the blast, where heat conduction dominates. Combining hydrodynamics with kinetic theory, we derived how far an impurity travels, how often it collides and how fast it moves, and confirmed these laws with large-scale molecular-dynamics simulations.</div>

## A blast with an unusual centre

In $d$ dimensions, the shock radius grows as

$$
R(t) \sim \left(\frac{E\,t^{2}}{n_\infty}\right)^{1/(d+2)},
$$

where $E$ is the injected energy and $n_\infty$ the density of the gas. In two dimensions this gives $R \sim t^{1/2}$. Because the gas ahead of the shock is at zero temperature and has no sound speed, the shock never weakens into a sound wave. The blast stays "infinitely strong" for all time, which makes this a clean, idealized setting for studying explosions.

Most of the blast is well described by the Euler equations of ideal fluid flow, which push the moving particles into a dense shell just behind the shock. The centre is different. There the gas is thin and very hot, and heat conduction, which the Euler equations ignore, takes over. This **hot core** grows more slowly than the blast itself, and its temperature relative to the surrounding gas keeps increasing with time.

## Where the impurities go

If an impurity could roam the whole blast, its displacement would have to keep pace with $R(t)$. A self-consistent argument shows that this is impossible. Instead, the impurity is confined to the hot core, and its typical displacement grows as

$$
R_{\mathrm{imp}} \sim \lambda \left(\frac{R}{\lambda}\right)^{h_d},
\qquad
h_d = \frac{4 + 3d^2}{8 + 3d^2},
$$

where $\lambda$ is the mean free path of the original gas. This is exactly the scaling of the core size. The mean free path appearing here is notable: the shock law knows nothing about individual collisions, but the impurity's motion keeps a memory of the microscopic scale.

The same reasoning gives the number of collisions an impurity has suffered, $C_{\mathrm{imp}} \sim (R/\lambda)^{(8+2d^2)/(8+3d^2)}$, and a typical speed that decays as a power of time.

## The predictions in two and three dimensions

| Quantity | 2D | 3D |
|---|---|---|
| Shock radius, $R$ | $t^{1/2}$ | $t^{2/5}$ |
| Impurity displacement, $R_{\mathrm{imp}}$ | $t^{2/5}$ | $t^{62/175}$ |
| Number of collisions, $C_{\mathrm{imp}}$ | $t^{2/5}$ | $t^{52/175}$ |
| Impurity speed, $V_{\mathrm{imp}}$ | $t^{-2/5}$ | $t^{-87/175}$ |
| Core density, $n_0$ | $t^{-1/5}$ | $t^{-36/175}$ |
| Core temperature, $T_0$ | $t^{-4/5}$ | $t^{-174/175}$ |

These are unusual rational exponents, a signature of the interplay between the hydrodynamic blast and the kinetic motion of a single particle. The picture is of a particle that keeps colliding and wandering while the whole blast expands and cools around it.

## Testing the theory with simulations

We simulated a two-dimensional gas of hard discs using event-driven molecular dynamics, which follows every collision exactly. Four particles at the centre received the initial energy with zero total momentum. The simulations used 40,000 particles at packing fraction $\phi \approx 0.12$, ran to $t = 4000$, and averaged over 30,000 independent initial configurations.

The measured exponents agree well with the predictions for the impurity: about $0.42$ for the displacement (predicted $2/5$), $0.36$ for the collision number ($2/5$) and $-0.40$ for the speed ($-2/5$). Bulk quantities such as the core temperature approach their predicted values more slowly, which suggests that longer simulations would sharpen the agreement further.

Unlike the shock position, which becomes deterministic at late times, the impurity's position remains random from one run to the next. Its distribution, scaled by $t^{2/5}$, is close to a Gaussian, although a rigorous justification for that form is still lacking.

## Three levels of description in one problem

This problem brings together three levels of physics that are usually studied separately:

- **microscopic:** individual hard-sphere collisions;
- **kinetic:** the random motion of a tagged particle, described in full by a Lorentz–Boltzmann equation;
- **hydrodynamic:** the Euler flow of the blast and the heat-conducting core at its centre.

The impurity acts as a probe of the blast's interior: its motion reveals the hot core, a region the standard explosion solution does not describe. The work also shows both the reach and the limits of hydrodynamics in a gas whose surroundings start at zero temperature.

## Open questions

The derivations are scaling arguments and leave numerical prefactors undetermined. A full solution would require solving the Navier–Stokes equations in the core and the Lorentz–Boltzmann equation for the impurity, both open problems. Natural extensions include impurities heavier or larger than the gas particles, and the limit of high dimensions.

## Publication

U. Kumar, A. Dhar, and P. L. Krapivsky, "Impurity dynamics in a zero-temperature gas," *Journal of Statistical Mechanics: Theory and Experiment* (2026) 023216.

[Journal article](https://doi.org/10.1088/1742-5468/ae4586) · [arXiv preprint](https://arxiv.org/abs/2505.02225)
