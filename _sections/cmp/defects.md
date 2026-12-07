---
title: Crystal defects
layout: course-section
---

A real crystal is never perfect. Atoms go missing, extra atoms squeeze in, and whole planes slip. Defects are rare, yet they control a surprising amount of physics: the strength of metals, the colour of gemstones, the conductivity of semiconductors and the diffusion of atoms through a solid.

## Classification

Defects are grouped by their dimensionality.

| Dimension | Defect | Example |
|---|---|---|
| 0 | Point defects | vacancy, interstitial, substitutional impurity |
| 1 | Line defects | edge and screw dislocations |
| 2 | Planar defects | stacking faults, grain boundaries |
| 3 | Volume defects | voids, precipitates |

Point defects are "atomic-size" defects. They come in two families:

- **Intrinsic**: made of the host atoms themselves. A **vacancy** is a missing atom; a **self-interstitial** is a host atom squeezed in between lattice sites.
- **Extrinsic**: foreign atoms. A **substitutional** impurity replaces a host atom; an **interstitial** impurity sits between host atoms.

![Point defects in a square lattice: vacancy, self-interstitial, substitutional and interstitial impurity](/assets/images/cmp/point-defects.svg)

## How many defects at equilibrium?

A defect costs energy $$\epsilon$$ to create, so one might expect a perfect crystal to be the ground state. At any finite temperature, though, entropy favours defects: there are many ways to choose which atoms are missing.

Suppose a crystal has $$N$$ lattice sites and $$n \ll N$$ vacancies. The number of ways to choose their positions is $$\binom{N}{n}$$, so the configurational entropy is $$S = k_B\ln\binom{N}{n}$$. Minimizing the free energy $$F = n\epsilon - TS$$ over $$n$$, using Stirling's approximation, gives

$$\frac{n}{N} = e^{-\epsilon/k_BT}.$$

(Strictly, $$n/(N-n) = e^{-\epsilon/k_BT}$$, which is the same thing for small $$n$$.) For a general defect type $$j$$ with $$N_j$$ available sites, $$n_j = N_j\,e^{-E_j/k_BT}$$. The number grows exponentially with temperature, so the concentration depends on how the crystal was prepared: if you cool it quickly ("quench") from a high temperature, the atoms do not have time to reach new equilibrium positions and the high-temperature vacancy count is frozen in.

**Demo:** *Vacancies in a 2D crystal: raise the temperature with a slider and watch the number of vacancies follow $$e^{-\epsilon/k_BT}$$* (in preparation)

## Schottky and Frenkel defects in ionic crystals

In an ionic crystal such as NaCl or KCl, creating a single vacancy would leave a net charge. Charge neutrality forces defects to appear in pairs, and there are two ways to do it.

![A perfect ionic crystal, one with a Schottky defect, and one with a Frenkel defect](/assets/images/cmp/schottky-frenkel.svg)

**Schottky defect.** One positive-ion vacancy and one negative-ion vacancy, in equal numbers. If the crystal has $$N$$ pairs of sites and the pair costs energy $$E_S$$,

$$n_1 = n_2 = N\,e^{-E_S/2k_BT},$$

where $$n_1$$ and $$n_2$$ are the numbers of positive and negative vacancies. The factor of 2 in the exponent appears because $$E_S$$ is the cost of the *pair*: each vacancy gets half.

**Frenkel defect.** An ion leaves its site and goes into an interstitial position, leaving a vacancy behind. If there are $$N_1$$ lattice sites and $$N_2$$ interstitial sites available for that ion,

$$n_1 = n_2 = \sqrt{N_1N_2}\;e^{-E_F/2k_BT}.$$

Schottky defects are common when the ions are of similar size (NaCl, KCl). Frenkel defects occur when one ion is much smaller than the other and fits into interstitial holes (AgCl, with the small Ag$$^+$$).

## Line defects: dislocations

A **dislocation** is a line along which the crystal is out of registry. The two basic types are:

- **Edge dislocation**: an extra half-plane of atoms inserted into the crystal. The dislocation line is the edge of that half-plane.
- **Screw dislocation**: the lattice planes spiral around the dislocation line like a parking-garage ramp.

Both are described by the **Burgers vector** $$\vec b$$, found by going around the dislocation in a closed loop of equal steps in the perfect crystal and measuring the vector needed to close the loop in the defective one. For an edge dislocation $$\vec b$$ is perpendicular to the line; for a screw dislocation it is parallel.

Dislocations explain why metals are so much weaker than the theoretical strength of a perfect crystal. To slip one plane over another in a perfect lattice, all bonds must break at once. A dislocation lets the slip move one row of bonds at a time, like moving a ruck in a carpet.

## Planar defects

- **Stacking fault**: an error in the stacking sequence of close-packed planes, e.g. ABCABABC… in FCC.
- **Grain boundary**: the interface between two crystallites (grains) of different orientation. A real piece of metal is usually polycrystalline.

## Going deeper

*To be written: the elastic energy of a dislocation, $$E \approx \tfrac12 Gb^2$$ per unit length, and why dislocation lines cannot end inside a crystal; the Peierls–Nabarro stress; work hardening; colour centres (F-centres) in alkali halides; vacancy-mediated diffusion and the Arrhenius law.*

## Exercises

1. The energy of formation of a vacancy in copper is 1 eV. (a) Find the fraction of vacant sites just below the melting point, 1356 K. (b) Estimate the relative change in density due to vacancy formation, assuming the volume does not change. (Use $$k_B = 8.6\times10^{-5}$$ eV/K.)
2. Calculate the ratio of the number of vacancies in aluminium at 300 K that were produced by rapid quenching from 800 K, to the number in equilibrium at 800 K. The vacancy formation energy is $$E_v = 0.7$$ eV. *(NET)*
3. The density of Schottky defects in a sample of NaCl is $$5\times10^{11}\ \text{m}^{-3}$$ at 300 K. If the interionic separation is 2.82 Å, find the average energy required to create one Schottky defect.
4. Explain why a Frenkel defect is unlikely in NaCl.

<details markdown="1"><summary>Answers</summary>

1. (a) $$n/N = e^{-1/(8.6\times10^{-5}\times1356)} = e^{-8.58} \approx 1.9\times10^{-4}$$. (b) Removing $$n$$ atoms at fixed volume reduces the mass by the fraction $$n/N$$, so $$\Delta\rho/\rho = -n/N \approx -1.9\times10^{-4}$$.
2. Quenching freezes in the 800 K count: $$n_{300}^{\text{quenched}} = n_{800}$$. The equilibrium count at 300 K is $$n_{300}$$. The question asks for $$n_{300}/n_{800} = \exp\!\left[-\dfrac{E_v}{k_B}\left(\dfrac1{300} - \dfrac1{800}\right)\right] = e^{-16.96} \approx 4.4\times10^{-8}$$. So the quenched crystal has about $$2\times10^{7}$$ times more vacancies than it would at equilibrium.
3. NaCl has 4 formula units per cube of side $$a = 2\times2.82 = 5.64$$ Å, so $$N = 4/a^3 = 2.23\times10^{28}\ \text{m}^{-3}$$. From $$n = N e^{-E_S/2k_BT}$$, $$E_S = 2k_BT\ln(N/n) = 2(0.0258\ \text{eV})\ln(4.5\times10^{16}) \approx 1.98$$ eV, about 2 eV.
4. Na$$^+$$ and Cl$$^-$$ ions are of comparable size, and both are larger than the interstitial holes, so an interstitial ion would cost a lot of energy.

</details>
