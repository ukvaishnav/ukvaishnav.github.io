---
title: Tight binding
layout: course-section
---

The nearly free electron model starts from plane waves and treats the lattice as a weak perturbation. The **tight-binding** model starts from the opposite end: electrons that are mostly bound to their own atoms, with a small probability of hopping to a neighbour. It shows how atomic energy levels broaden into bands.

## From atoms to bands

Take $$N$$ well-separated atoms, each with an energy level $$E_0$$. Bring them together. The electron on one atom can tunnel to its neighbours, and the $$N$$-fold degenerate level $$E_0$$ spreads into a band of $$N$$ closely spaced levels. The stronger the overlap between neighbouring orbitals, the wider the band. (The Kronig–Penney model with $$P \to \infty$$ is exactly this limit.)

## The one-dimensional chain

Consider a chain of atoms with spacing $$a$$, one orbital $$\lvert n\rangle$$ on site $$n$$, and orthonormal orbitals $$\langle n\vert m\rangle = \delta_{nm}$$. The electron has energy $$E_0$$ on a site and hops to a neighbour with amplitude $$-t$$ (with $$t > 0$$):

$$H = E_0\sum_n\lvert n\rangle\langle n\rvert - t\sum_n\Big(\lvert n+1\rangle\langle n\rvert + \lvert n\rangle\langle n+1\rvert\Big).$$

In the basis of sites, $$H$$ is a matrix with $$E_0$$ on the diagonal and $$-t$$ on the two adjacent diagonals.

To find the eigenstates, write $$\lvert\psi\rangle = \sum_m\psi_m\lvert m\rangle$$. Then $$H\lvert\psi\rangle = E\lvert\psi\rangle$$ reads, component by component,

$$E_0\psi_m - t\,(\psi_{m+1} + \psi_{m-1}) = E\,\psi_m.$$

Try a plane wave, $$\psi_m = e^{ikma}$$ (this is Bloch's theorem). Then

$$E(k) = E_0 - t\,(e^{ika} + e^{-ika}) = \boxed{\;E_0 - 2t\cos ka\;}$$

![Tight-binding band of a one-dimensional chain: a cosine of width 4t](/assets/images/cmp/tight-binding-1d.svg)

With periodic boundary conditions for $$N$$ sites, $$k = 2\pi m/Na$$, $$m = 0, 1, \dots, N-1$$: $$N$$ states in the band, as in any band. The band is centred on $$E_0$$ and has width $$4t$$, from $$E_0 - 2t$$ (at $$k = 0$$) to $$E_0 + 2t$$ (at $$k = \pm\pi/a$$).

## Effective mass

Near the bottom of the band, $$ka \ll 1$$, so $$\cos ka \approx 1 - (ka)^2/2$$ and

$$E(k) \approx E_0 - 2t + ta^2k^2 .$$

Comparing with $$E = \hbar^2k^2/2m^*$$, the electron behaves as a free particle with **effective mass**

$$m^* = \hbar^2\left(\frac{d^2E}{dk^2}\right)^{-1} = \frac{\hbar^2}{2ta^2}.$$

The narrower the band (the smaller $$t$$), the heavier the electron: it hops slowly. Near the *top* of the band, at $$ka = \pi$$, the curvature is negative and the effective mass is $$m^* = -\hbar^2/2ta^2$$. The same band therefore gives a positive mass at the bottom and a negative mass at the top (see the section on [semiclassical dynamics](../semiclassical/)).

## Higher dimensions

For the **simple cubic** lattice with nearest neighbours at $$(\pm a, 0, 0)$$, $$(0, \pm a, 0)$$ and $$(0, 0, \pm a)$$,

$$E(\vec k) = E_0 - t\sum_{\vec\delta}e^{i\vec k\cdot\vec\delta} = E_0 - 2t\,(\cos k_xa + \cos k_ya + \cos k_za).$$

The 2D square lattice has just the first two terms. For other cubic lattices, sum over the nearest neighbours:

| Lattice | Nearest neighbours | $$E(\vec k)$$ |
|---|---|---|
| SC | $$(\pm a,0,0)$$ and permutations | $$E_0 - 2t\,(\cos k_xa + \cos k_ya + \cos k_za)$$ |
| BCC | $$(\pm\tfrac a2, \pm\tfrac a2, \pm\tfrac a2)$$ | $$E_0 - 8t\cos\tfrac{k_xa}2\cos\tfrac{k_ya}2\cos\tfrac{k_za}2$$ |
| FCC | $$(\pm\tfrac a2, \pm\tfrac a2, 0)$$ and permutations | $$E_0 - 4t\left[\cos\tfrac{k_xa}2\cos\tfrac{k_ya}2 + \cos\tfrac{k_ya}2\cos\tfrac{k_za}2 + \cos\tfrac{k_za}2\cos\tfrac{k_xa}2\right]$$ |

In 3D the effective mass is a tensor,

$$\big(m^{*-1}\big)_{ij} = \frac1{\hbar^2}\frac{\partial^2E}{\partial k_i\partial k_j}.$$

At the bottom of the SC band ($$\vec k = 0$$) it is isotropic: $$m^*_{ij} = \dfrac{\hbar^2}{2ta^2}\,\delta_{ij}$$.

**Demo:** *Tight-binding bands: choose the lattice (1D, square, hexagonal) and the hopping $$t$$; watch the band and the density of states* (in preparation)

## Graphene

Graphene's honeycomb lattice has two atoms (A and B) per unit cell, so the tight-binding Hamiltonian is a $$2\times2$$ matrix. Hopping only between A and B nearest neighbours gives two bands,

$$E_\pm(\vec k) = \pm t\,\left\lvert 1 + e^{i\vec k\cdot\vec a_1} + e^{i\vec k\cdot\vec a_2}\right\rvert,$$

which touch at the two inequivalent corners $$K$$ and $$K'$$ of the Brillouin zone. Near them, the energy is linear in $$\lvert\vec k - \vec K\rvert$$: $$E = \pm\hbar v_F\lvert\delta\vec k\rvert$$ with $$v_F = 3ta_{cc}/2\hbar \approx 10^6$$ m/s. These "Dirac cones" make the electrons behave as massless relativistic particles. With one $$\pi$$ electron per carbon atom, the lower band is completely filled and the Fermi level sits exactly at the touching points: graphene is a zero-gap semiconductor (a semimetal).

## Going deeper

*To be written: the derivation of the hopping parameter $$t$$ from overlap integrals; second-neighbour hopping and the asymmetric band; multiple orbitals per site ($$s$$–$$p$$ bands, the origin of the valence and conduction bands in Si); the full graphene Hamiltonian and its Berry phase; relation between tight binding and Wannier functions; tight binding for the density of states, with the van Hove singularity at the band centre in 2D.*

## Exercises

1. A one-dimensional tight-binding chain has $$E(k) = E_0 - 2t\cos ka$$. Find the bandwidth, the group velocity and the effective mass at the band bottom.
2. Let $$E(\vec k) = E_0(\cos k_xa + \cos k_ya + \cos k_za)$$ be the energy of a tight-binding model in 3D. Find the effective mass tensor.
3. In the tight-binding model, $$E(\vec k) = E_0 - E_1(\cos k_xa + \cos k_ya + \cos k_za)$$. The effective mass tensor at the centre of the Brillouin zone is: (A) $$\dfrac{\hbar^2}{E_1a^2}\begin{pmatrix}1&1&0\\0&1&0\\0&0&1\end{pmatrix}$$ (B) $$\dfrac{\hbar^2}{E_1a^2}\,\mathbb 1$$ (C) $$\dfrac{\hbar^2}{E_1a^2}\,\mathrm{diag}(1,-1,-1)$$ (D) $$\dfrac{\hbar^2}{E_1a^2}\,\mathrm{diag}(1,0,0)$$ *(JEST)*
4. For the 1D chain, what is the effective mass at $$ka = \pi/2$$? What does that mean?

<details markdown="1"><summary>Answers</summary>

1. Bandwidth $$4t$$. $$v_g = \hbar^{-1}dE/dk = (2ta/\hbar)\sin ka$$. At the bottom, $$m^* = \hbar^2/2ta^2$$.
2. $$\partial^2E/\partial k_i\partial k_j = -E_0a^2\,\mathrm{diag}(\cos k_xa,\cos k_ya,\cos k_za)$$, so $$m^*_{ij} = -\dfrac{\hbar^2}{E_0a^2}\,\mathrm{diag}(\sec k_xa,\ \sec k_ya,\ \sec k_za)$$.
3. $$\partial^2E/\partial k_i^2 = E_1a^2\cos k_ia = E_1a^2$$ at the centre, and the mixed derivatives are zero, so the tensor is $$\dfrac{\hbar^2}{E_1a^2}$$ times the identity. **(B)**
4. $$d^2E/dk^2 = 2ta^2\cos ka = 0$$ at $$ka = \pi/2$$, so $$m^*$$ diverges: this is the inflection point of the band, where the group velocity is at its maximum and the electron does not accelerate any further.

</details>
