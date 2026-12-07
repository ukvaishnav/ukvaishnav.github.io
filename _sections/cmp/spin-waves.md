---
title: Spin waves and magnons
layout: course-section
---

The ground state of a ferromagnet has all spins parallel. The lowest excitations are not single spin flips, which are expensive, but collective, wave-like tilts of the spins: **spin waves**. Their quanta are **magnons**.

## One spin flip versus a spin wave

For the Heisenberg ferromagnet $$H = -J\sum\vec S_i\cdot\vec S_{i+1}$$ with spin $$S$$ on a chain, reversing one spin costs about $$4JS^2$$. Spreading this single flip coherently over the whole crystal, with a phase $$e^{ikna}$$ at site $$n$$, costs much less: each spin is tilted only by a small angle, and the energy per spin is tiny.

![A spin wave: the spins precess about the field with a phase advancing from site to site](/assets/images/cmp/spin-wave.svg)

## Dispersion

Use the classical picture: each spin precesses around the direction of the net exchange field of its neighbours. Writing $$S^\pm = S^x \pm iS^y$$ and linearising, the equation of motion on a chain with lattice spacing $$a$$ gives a wave $$S^+_n \propto e^{i(kna - \omega t)}$$ with

$$\boxed{\;\hbar\omega_k = 4JS\,(1 - \cos ka)\;}$$

(for a one-dimensional chain; for a cubic lattice the factor $$1 - \cos ka$$ is summed over the neighbours). For small $$k$$,

$$\hbar\omega_k \approx 2JSa^2k^2 \equiv Dk^2.$$

The magnon dispersion is **quadratic** in $$k$$ (unlike phonons, which are linear). The frequency vanishes at $$k = 0$$ (a uniform rotation of all spins costs nothing, since the Hamiltonian is rotation-invariant, which is the Goldstone mode).

## Magnons as bosons and the $$T^{3/2}$$ law

Each excitation lowers the total spin by one unit: a magnon carries spin $$-\hbar$$ and obeys Bose statistics. With the quadratic dispersion, the number of thermally excited magnons in three dimensions is

$$n_\text{mag} = \int\frac{d^3k}{(2\pi)^3}\frac1{e^{\hbar\omega_k/k_BT} - 1} \;\propto\; T^{3/2}.$$

Each magnon reduces the magnetisation by the same amount, hence **Bloch's $$T^{3/2}$$ law**:

$$\boxed{\;\frac{M(0) - M(T)}{M(0)} = \alpha\,T^{3/2}\;}$$

The magnetisation drops faster at low temperature than mean-field theory predicts (which gives an exponentially small change).

The magnon energy per volume is $$u \propto \int\hbar\omega\,n\,d^3k \propto T^{5/2}$$, so the magnon contribution to the specific heat is $$C_\text{mag} \propto T^{3/2}$$ (compare $$T^3$$ for phonons).

## Antiferromagnetic magnons

In an antiferromagnet the magnons have a **linear** dispersion, $$\omega \propto \vert k\vert $$, as the two sublattices precess in opposite senses. The magnon specific heat is then $$\propto T^3$$, which looks like the phonon contribution.

**Mermin–Wagner.** In one and two dimensions, the density of low-energy magnons diverges for the isotropic Heisenberg model, so long-range magnetic order is impossible at any $$T > 0$$.

**Demo:** *Magnon dispersion for a chain and the thermal population; Bloch's $$T^{3/2}$$ law* (in preparation)

## Going deeper

*To be written: Holstein–Primakoff transformation; inelastic neutron scattering as a probe of magnon dispersion; magnon–magnon interactions; spin waves in antiferromagnets and ferrimagnets; magnonics.*

## Exercises

1. How does the magnetisation of a three-dimensional ferromagnet change at low temperature? *(NET)* (A) $$\propto T^{3/2}$$ decrease (B) $$\propto T^3$$ decrease (C) $$\propto e^{-\Delta/k_BT}$$ (D) no change
2. What is the low-temperature specific heat contribution of ferromagnetic magnons in three dimensions?
3. Why is the magnon dispersion gapless?
4. A ferromagnet has $$M(T)/M(0) = 1 - \alpha T^{3/2}$$ with $$M = 0.99M(0)$$ at 10 K. Find $$M(T)/M(0)$$ at 20 K.

<details markdown="1"><summary>Answers</summary>

1. **(A)**, Bloch's law.
2. $$C \propto T^{3/2}$$.
3. A uniform rotation of all the spins (the $$k = 0$$ mode) leaves the exchange energy unchanged, so it costs no energy (Goldstone's theorem).
4. $$\alpha\,10^{3/2} = 0.01$$, so $$\alpha\,20^{3/2} = 0.01\times2^{3/2} = 0.0283$$ and $$M(20)/M(0) = 0.972$$.

</details>
