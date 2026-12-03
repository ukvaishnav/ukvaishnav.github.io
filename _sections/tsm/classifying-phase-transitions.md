---
title: Classifying phase transitions
layout: course-section
---

Boiling water and the disappearance of the meniscus above the critical point are both phase transitions, but they are very different. In the first, the density jumps and a latent heat is needed. In the second, nothing visibly changes at all. This section classifies phase transitions by how sharply the thermodynamic quantities change.

## The Ehrenfest classification

The oldest scheme, due to Ehrenfest, is based on the Gibbs free energy $G(T, P)$, the natural potential at fixed temperature and pressure.

> **Ehrenfest classification.** At any phase transition, $G$ itself is continuous. A transition is of **$n$-th order** if all derivatives of $G$ up to order $n - 1$ are continuous, and some $n$-th derivative is discontinuous.

### First-order transitions

The first derivatives of $G$ are

$$
\left(\frac{\partial G}{\partial T}\right)_P = -S, \qquad \left(\frac{\partial G}{\partial P}\right)_T = V .
$$

In a **first-order** transition these jump: the two phases have different entropies and different volumes (densities).

- The jump in volume is what we see: a liquid is much denser than its vapour.
- The jump in entropy happens at fixed temperature, so it requires heat: the **latent heat**, $L = T\,\Delta S \neq 0$.
- The two phases can **coexist** along a coexistence curve, whose slope is given by the Clausius–Clapeyron equation.

**Examples:** melting, boiling (below the critical point), sublimation; and the reversal of the magnetisation of a ferromagnet below its Curie temperature when the applied field changes sign.

### Second-order (continuous) transitions

In a **second-order** transition, $G$ and both its first derivatives are continuous: there is **no jump in entropy**, so **no latent heat**, and **no jump in volume**, so no visible change of density. Because the system changes continuously from one phase to the other, these are also called **continuous** transitions.

What jumps instead are the second derivatives of $G$, which are the response functions:

$$
\left(\frac{\partial^2 G}{\partial T^2}\right)_P = -\left(\frac{\partial S}{\partial T}\right)_P = -\frac{C_P}{T},
$$

$$
\frac{\partial^2 G}{\partial T\,\partial P} = \left(\frac{\partial V}{\partial T}\right)_P = V\alpha,
\qquad
\left(\frac{\partial^2 G}{\partial P^2}\right)_T = \left(\frac{\partial V}{\partial P}\right)_T = -V\kappa_T .
$$

So the heat capacity $C_P$, the expansion coefficient $\alpha$ and the compressibility $\kappa_T$ are discontinuous.

**Examples:** the liquid–gas transition at the critical point; the ferromagnet–paramagnet transition at the Curie temperature in zero magnetic field; the superconducting transition in zero magnetic field; order–disorder transitions in alloys such as brass.

| | First order | Second order (continuous) |
|---|---|---|
| $G$ | continuous | continuous |
| $S$, $V$ (first derivatives) | **jump** | continuous |
| Latent heat | yes, $L = T\,\Delta S$ | none |
| $C_P$, $\alpha$, $\kappa_T$ (second derivatives) | — | **jump** (or diverge) |
| Phases coexist? | yes | no |

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ehrenfest-classification.svg' | relative_url }}" alt="Two rows of three plots of G, S and heat capacity against temperature, for first- and second-order transitions">
  <figcaption>How $G$ and its derivatives behave at first-order (top) and second-order (bottom) transitions.</figcaption>
</figure>

### A modern view: the correlation length

The Ehrenfest scheme is largely historical. In many continuous transitions the response functions do not simply jump but *diverge*, which the scheme does not handle well. Today transitions are usually classified as **first-order** or **continuous** according to the behaviour of the **correlation length**.

At any temperature, the fluctuations at two points in a material, for example of the density or of the magnetisation, are correlated if the points are close and uncorrelated if they are far apart. The **correlation function** $C(r)$, which measures this, typically decays exponentially with the distance $r$. The **correlation length** $\xi$ is the distance over which it falls by a factor $e$ (to about 37% of its value at $r = 0$).

- In a **first-order** transition the correlation length stays **finite**.
- In a **continuous** transition it **diverges**, $\xi \to \infty$, at the transition point (in an infinitely large system). Fluctuations become correlated over all length scales.

We will understand this much better when we study the Ising model.

## The Ehrenfest equations

For a first-order transition, the Clausius–Clapeyron equation, $dP/dT = \Delta s/\Delta v$, gives the slope of the coexistence curve. At a second-order transition $\Delta s = \Delta v = 0$, and it becomes $0/0$. Ehrenfest found the replacement.

Although there is no coexistence curve, there is still a line in the $P$–$T$ plane separating the region where phase 1 is stable from the region where phase 2 is stable. Crossing it causes no drastic change, but it is a genuine boundary. Along this line, the entropies of the two phases stay equal, $s_1 = s_2$, so their changes are equal too: $ds_1 = ds_2$. Writing $s$ as a function of $T$ and $P$ (per mole),

$$
ds = \left(\frac{\partial s}{\partial T}\right)_P dT + \left(\frac{\partial s}{\partial P}\right)_T dP
= \frac{c_P}{T}\,dT - v\alpha\,dP ,
$$

where we used the Maxwell relation $(\partial s/\partial P)_T = -(\partial v/\partial T)_P = -v\alpha$. Setting $ds_1 = ds_2$, with $v_1 = v_2 = v$,

$$
\frac{c_{P,1}}{T}\,dT - v\alpha_1\,dP = \frac{c_{P,2}}{T}\,dT - v\alpha_2\,dP
\quad\Longrightarrow\quad
\frac{dP}{dT} = \frac{\Delta c_P}{Tv\,\Delta\alpha} .
$$

Similarly, the volumes stay equal, $dv_1 = dv_2$. With

$$
dv = \left(\frac{\partial v}{\partial T}\right)_P dT + \left(\frac{\partial v}{\partial P}\right)_T dP = v\alpha\,dT - v\kappa_T\,dP ,
$$

this gives

$$
\frac{dP}{dT} = \frac{\Delta\alpha}{\Delta\kappa_T} .
$$

> **Ehrenfest equations.** Along the boundary between two phases at a second-order transition,
>
> $$
> \frac{dP}{dT} = \frac{\Delta c_P}{Tv\,\Delta\alpha} = \frac{\Delta\alpha}{\Delta\kappa_T} ,
> $$
>
> where $\Delta$ denotes the jump in a quantity across the transition.

They play the role of the Clausius–Clapeyron equation, with the jumps in the response functions in place of the latent heat and the jump in volume.

## Exercises

1. Which derivatives of $G$ are discontinuous at (a) the melting of ice, (b) the critical point of water, (c) the Curie point of iron in zero field?
2. Use the two Ehrenfest equations to show that, at a second-order transition, $\Delta c_P = Tv\,\dfrac{(\Delta\alpha)^2}{\Delta\kappa_T}$.
3. Why can't two phases coexist at a second-order transition, as water and steam do at a first-order one?

<details markdown="1">
<summary>Answers</summary>

1. (a) First derivatives: entropy and volume jump. (b) and (c) Second derivatives: the heat capacity, expansion coefficient and compressibility (or, for the magnet, the susceptibility).
2. Equate the two expressions for $dP/dT$ and solve for $\Delta c_P$.
3. Coexisting phases are distinguishable because they differ in density, entropy or some other first derivative. At a second-order transition these are equal, so the two phases become identical at the transition point itself; there are not two different things to coexist.

</details>
