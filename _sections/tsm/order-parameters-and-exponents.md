---
title: "Order parameters, symmetry breaking and critical exponents"
layout: course-section
---

The section on [classifying phase transitions]({% include section-url.html slug="classifying-phase-transitions" %}) in the thermodynamics part of the course sorted transitions by how the Gibbs free energy and its derivatives behave: first-order transitions have a jump in the entropy or volume (a latent heat), continuous ones do not. Thermodynamics can describe transitions but not explain them. In this chapter we ask how they come out of statistical mechanics: how a partition function, a sum of smooth exponentials, can produce a sudden change of state. The central example is the Ising model.

## Order parameters and broken symmetry

A continuous transition is described by an **order parameter**: a quantity that is zero in the disordered (high-temperature) phase and non-zero in the ordered phase.

| System | Ordered phase | Order parameter |
| --- | --- | --- |
| Ferromagnet (iron, nickel) | spontaneously magnetised | magnetisation $m$ |
| Liquid–gas, near the critical point | liquid and vapour coexisting | $\rho_{\text{liquid}} - \rho_{\text{gas}}$ |
| Binary alloy (β-brass, CuZn) | Cu and Zn on alternate sites | difference of sublattice occupations |
| Antiferromagnet | alternate spins up and down | staggered magnetisation |
| Superfluid helium-4 | superfluid | condensate amplitude $\psi$ |

In a magnet in zero field, "up" and "down" are equally good: the Hamiltonian is unchanged if every spin is reversed. Above $T_c$ the equilibrium state has the same symmetry, $m = 0$. Below $T_c$ the system settles into one of two states, $+m_0$ or $-m_0$, that do not have it. This is **spontaneous symmetry breaking**: the laws are symmetric, the state is not.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/pt-snapshots.png' | relative_url }}" alt="Three square lattices of spins. Below T_c almost all spins are dark with small pale islands. At T_c there are dark and pale clusters of every size. Above T_c the pattern is a fine random speckle">
  <figcaption>Snapshots of the 2D Ising model (a $200 \times 200$ lattice) below, at and above the critical temperature. Below $T_c$ one sign of spin dominates. Above $T_c$ the spins are correlated only over short distances. At $T_c$ there are clusters of all sizes: the correlation length is as large as the lattice.</figcaption>
</figure>

## How can a partition function be singular?

For a system of $N$ Ising spins,

$$
Z = \sum_{\{\sigma\}}e^{-\beta H(\{\sigma\})}
$$

is a sum of $2^N$ terms, each a positive, smooth (analytic) function of $T$ and $h$. A finite sum of such terms is itself positive and analytic, and so is $F = -k_BT\ln Z$. **A finite system cannot have a phase transition.** Its heat capacity may have a sharp peak, but no true discontinuity or divergence.

Phase transitions appear only in the **thermodynamic limit**, $N \to \infty$ at fixed density, where

$$
f(T, h) = -k_BT\lim_{N\to\infty}\frac1N\ln Z_N
$$

can develop singularities, as an infinite sum of smooth functions can converge to a function with a kink. Real samples, with $10^{23}$ particles, are close enough to this limit that the rounding is far too small to see.

The same limit is needed for symmetry breaking. In zero field, $\langle m\rangle = 0$ exactly for any finite system, because each configuration and its reverse have the same weight. The spontaneous magnetisation is defined by taking the limits in a definite order:

$$
m_0 = \lim_{h\to0^+}\lim_{N\to\infty}\frac{1}{N}\left\langle\sum_i\sigma_i\right\rangle .
$$

A tiny field selects one of the two states; in an infinite system the selection survives when the field is removed, because reversing a macroscopic magnetised region would take an infinite time.

## Critical exponents

Near a continuous transition, quantities behave as powers of the **reduced temperature**

$$
t = \frac{T - T_c}{T_c} .
$$

The powers are called **critical exponents**:

| Quantity | Behaviour | Exponent |
| --- | --- | --- |
| Heat capacity | $C \propto \lvert t\rvert^{-\alpha}$ | $\alpha$ |
| Order parameter ($T < T_c$, $h = 0$) | $m \propto (-t)^{\beta}$ | $\beta$ |
| Susceptibility | $\chi \propto \lvert t\rvert^{-\gamma}$ | $\gamma$ |
| Critical isotherm ($T = T_c$) | $m \propto h^{1/\delta}$ | $\delta$ |
| Correlation length | $\xi \propto \lvert t\rvert^{-\nu}$ | $\nu$ |
| Correlation function at $T_c$ | $G(r) \propto r^{-(d - 2 + \eta)}$ | $\eta$ |

Here $G(r) = \langle\sigma_0\sigma_r\rangle - m^2$ is the correlation function (called $C(r)$ in the thermodynamics section), and $d$ is the dimension of space. Away from $T_c$, $G(r)$ decays as $e^{-r/\xi}$. At $T_c$ the correlation length diverges and $G$ decays only as a power of $r$.

These exponents are remarkable for two reasons (and the exponent $\beta$ should not be confused with $\beta = 1/k_BT$), which are the subject of the last section of this chapter. They are the same for very different systems, such as a magnet and a fluid. And they are not the simple fractions that the "obvious" theory (mean-field theory) predicts.

## Plan of the chapter

1. **The van der Waals equation from the partition function**: the simplest statistical theory of a transition, and the lattice gas, which turns the liquid–gas problem into a magnet problem.
2. **The Ising model**: exact solution in 1D (no transition), the domain-wall argument, and Onsager's 2D result (a transition at $k_BT_c = 2.269J$).
3. **Mean-field theory**: an approximate solution in any dimension, and its exponents.
4. **Critical exponents, scaling and universality**: why the exponents are universal, and why mean field gets them wrong.

## Exercises

1. Two Ising spins with $H = -J\sigma_1\sigma_2 - h(\sigma_1 + \sigma_2)$. Write $Z$, and show that $F$ is analytic in $T$ and $h$ for all $T > 0$.
2. For a finite system in zero field, show that $\langle\sum_i\sigma_i\rangle = 0$ by pairing each configuration with the one in which every spin is reversed.
3. In 3D, the correlation function at $T_c$ falls as $r^{-1.036}$. What is $\eta$?

<details>
<summary>Answers</summary>

1. $Z = e^{\beta(J + 2h)} + e^{\beta(J - 2h)} + 2e^{-\beta J} = 2e^{\beta J}\cosh2\beta h + 2e^{-\beta J}$, a sum of exponentials, positive for all $T > 0$; its logarithm is analytic.
2. The map $\sigma_i \to -\sigma_i$ for all $i$ leaves $H$ (at $h = 0$) unchanged and reverses $\sum\sigma_i$, so the terms cancel in pairs.
3. $d - 2 + \eta = 1.036$ with $d = 3$, so $\eta = 0.036$.

</details>
