---
title: "Worked examples: phase transitions and the Ising model"
layout: course-section
---

Several of these problems are from CSIR-NET papers. Most can be done by counting configurations and their energies; for the small systems, the demo at the end lists every configuration so that you can check the counting.

## 1. A chain at very low temperature (NET, December 2012)

*Consider a 1D Ising chain of $N$ spins at very low temperature. When almost all spins are aligned, there are a few spin flips, each costing energy $2J$. A configuration with $r$ flips has energy $E = -NJ + 2rJ$, and the number of such configurations is $\binom{N}{r}$, with $r$ from 0 to $N$. The partition function is proportional to (a) $(J/k_BT)^N$, (b) $e^{-NJ/k_BT}$, (c) $[\sinh(J/k_BT)]^N$, (d) $[\cosh(J/k_BT)]^N$.*

Sum over $r$ with the binomial theorem:

$$
Z = \sum_{r=0}^N\binom Nr e^{-\beta(-NJ + 2rJ)} = e^{\beta NJ}\left(1 + e^{-2\beta J}\right)^N = \left(e^{\beta J} + e^{-\beta J}\right)^N = \left(2\cosh\beta J\right)^N .
$$

The answer is **(d)**. Each "flip" behaves as an independent two-level system with levels $-J$ and $+J$, whose partition function is $2\cosh\beta J$. The independent objects are really the bonds: what the problem calls a flip is a broken bond, $\tau_i = \sigma_i\sigma_{i+1} = -1$. This is the bond-variable solution of the section on [the Ising model]({% include section-url.html slug="ising-model" %}), and the answer agrees with the exact transfer-matrix result $Z \approx \lambda_+^N = (2\cosh\beta J)^N$ at $h = 0$.

## 2. Three spins on a triangle (NET, 2012)

*Three spins $S_1, S_2, S_3 = \pm1$ have energy $E = -J(S_1S_2 + S_2S_3 + S_3S_1)$ with $J > 0$. Find the minimum energy and the number of configurations with that energy.*

For $J > 0$ the interaction is ferromagnetic, so the energy is lowest when all three bonds are satisfied: all spins up or all spins down. Then $E_{\min} = -3J$, with **2** configurations. (The other six configurations have one spin opposite to the other two, two bonds broken, and $E = +J$.)

## 3. Ground states of a $q$-state chain (NET)

*A periodic 1D chain of $N$ spins, each with values $\sigma_i = 1, 2, \ldots, q$, has $H = -J\sum_i\delta_{\sigma_i,\sigma_{i+1}}$ with $J > 0$. How many ground states are there?*

The energy is lowest, $-NJ$, when every bond has $\sigma_i = \sigma_{i+1}$. Around a ring this forces all spins to be equal: $\sigma_1 = \sigma_2 = \cdots = \sigma_N$. The common value can be any of $1, \ldots, q$, so there are **$q$** ground states. (This is the $q$-state **Potts model**; for $q = 2$ it is the Ising model.)

## 4. A frustrated pentagon (NET)

*Five Ising spins sit at the vertices of a regular pentagon, with $H = J\sum_iS_iS_{i+1}$, $J > 0$. What is the degeneracy of the ground state?*

Now neighbours prefer to be **opposite** (antiferromagnetic). Around a ring with an odd number of sites this is impossible for every bond: going round the pentagon, the spin would have to change sign five times and return to its starting value. At least one bond must be "unhappy". This is **frustration**.

So the ground state has exactly one unhappy bond: four bonds contribute $-J$ and one $+J$, giving $E_0 = -3J$. To count the ground states:

- choose which of the 5 bonds is unhappy (5 ways);
- the spins are then fixed up to a global reversal (2 ways).

The degeneracy is $5 \times 2 = $ **10**. For an even ring there would be just 2 ground states (the two Néel states). Frustration produces a large ground-state degeneracy, and on some lattices (such as the triangular antiferromagnet) an extensive entropy even at $T = 0$.

## 5. Ferromagnetic state versus the best unmagnetised state (NET)

*A ring of $2N$ Ising spins has $H = -J\sum_iS_iS_{i+1}$ with $J > 0$. Let F be the fully ferromagnetic state and A the lowest-energy state with zero magnetisation. Find $E_A - E_F$.*

In state F all $2N$ bonds are satisfied: $E_F = -2NJ$.

Zero magnetisation needs $N$ up spins and $N$ down spins. The lowest energy is reached by putting them in two blocks, $N$ up spins followed by $N$ down spins. On a ring this creates **two** domain walls (one where up meets down, one where down meets up), each breaking one bond:

$$
E_A = -(2N - 2)J + 2J = -2NJ + 4J, \qquad E_A - E_F = 4J .
$$

(The alternating state, up–down–up–down, also has zero magnetisation, but every bond is broken: $E = +2NJ$, the highest energy.)

## 6. Checking the transfer matrix

*For a ring of three spins with $H = -J(\sigma_1\sigma_2 + \sigma_2\sigma_3 + \sigma_3\sigma_1)$ in zero field, compute $Z$ directly and compare with $\lambda_+^3 + \lambda_-^3$.*

Directly: 2 configurations with $E = -3J$ and 6 with $E = +J$, so $Z = 2e^{3\beta J} + 6e^{-\beta J}$.

With $\lambda_+ = 2\cosh\beta J$ and $\lambda_- = 2\sinh\beta J$:

$$
\lambda_+^3 + \lambda_-^3 = (e^{\beta J} + e^{-\beta J})^3 + (e^{\beta J} - e^{-\beta J})^3 = 2e^{3\beta J} + 6e^{-\beta J} .
$$

They agree, as they must: the trace formula is exact for any $N$, not just large $N$.

## 7. Correlation length of a chain

*Find the correlation length of the 1D Ising chain at $k_BT = J$, and the probability that two spins 10 sites apart are parallel.*

$\tanh 1 = 0.762$, so $\xi = -1/\ln0.762 = 3.67$ lattice spacings. The correlation is $\langle\sigma_0\sigma_{10}\rangle = 0.762^{10} = 0.066$. Since $\langle\sigma_0\sigma_{10}\rangle = P_{\parallel} - P_{\text{antiparallel}} = 2P_\parallel - 1$, the probability that they are parallel is $P_\parallel = 0.533$: barely more than a coin toss.

## 8. Mean field on the triangular lattice

*Estimate $T_c$ for the Ising model on the triangular lattice ($q = 6$) using mean-field theory, and compare with the exact value $k_BT_c = 4J/\ln3$.*

Mean field: $k_BT_c = qJ = 6J$. Exact: $4J/\ln3 = 3.64J$. Mean field overestimates $T_c$ by 65%, less badly than on the square lattice (76%), because each spin has more neighbours.

## 9. The liquid–gas transition as an Ising model

*A lattice gas has nearest-neighbour attraction $\varepsilon$ on a lattice with $q$ neighbours per site. At what chemical potential do liquid and gas coexist below $T_c$, and what is the density at the critical point?*

From the lattice-gas mapping, $h = q\varepsilon/4 + \mu/2$. Coexistence of the "up" (liquid) and "down" (gas) phases happens at $h = 0$:

$$
\mu_{\text{coex}} = -\frac{q\varepsilon}{2} .
$$

At the critical point, $h = 0$ and $m = 0$, so the density is $n = \frac12(1 + m) = \frac12$: half the cells are occupied. The coexistence curve is symmetric about half filling, $n_{\text{liquid}} + n_{\text{gas}} = 1$, by the up–down symmetry of the Ising model. (In real fluids this "law of rectilinear diameters" holds approximately.)

## Explore: small Ising systems

The demo lists all $2^N$ configurations of a small ring or open chain, grouped by energy, with their degeneracies. Click spins to flip them; unhappy bonds are drawn in orange.

- With $N = 5$ and an antiferromagnetic coupling (the default), the ground state has energy $-3\lvert J\rvert$ and degeneracy 10 (example 4). Change to $N = 6$: the frustration disappears, and the degeneracy drops to 2.
- With $N = 3$ and a ferromagnetic coupling, check example 2: $E_0 = -3\lvert J\rvert$ with $g = 2$ and $E_1 = +\lvert J\rvert$ with $g = 6$.
- With $N = 10$ (a ring of $2N$ spins with $N = 5$) and a ferromagnetic coupling, find the lowest level with 5 up and 5 down spins by clicking: its energy is $4\lvert J\rvert$ above the ground state (example 5).
- Raise the temperature and watch the probability (shading) move from the ground state to the many excited states: entropy at work.

<div class="eq-demo" data-demo="ising-ring"></div>

## Exercises

1. Find the ground-state energy and degeneracy of a ring of $N$ spins with antiferromagnetic coupling, for $N$ even and for $N$ odd.
2. Four Ising spins sit at the corners of a square, with $H = -J\sum_{\text{edges}}\sigma_i\sigma_j$. List the energy levels and their degeneracies, and write $Z$.
3. Three spins on a triangle interact antiferromagnetically, $E = J(S_1S_2 + S_2S_3 + S_3S_1)$ with $J > 0$. Find the ground-state energy and degeneracy, and the entropy per spin at $T = 0$.
4. In example 1, find the average number of broken bonds at temperature $T$.

<details>
<summary>Answers</summary>

1. $N$ even: $E_0 = -N\lvert J\rvert$, degeneracy 2. $N$ odd: one bond must be broken, $E_0 = -(N-2)\lvert J\rvert$, degeneracy $2N$.
2. $E = -4J$ ($g = 2$, all aligned), $E = 0$ ($g = 12$: one spin reversed, 8 ways, or two adjacent spins reversed, 4 ways), $E = +4J$ ($g = 2$, alternating). $Z = 2e^{4\beta J} + 12 + 2e^{-4\beta J}$; the total is $2 + 12 + 2 = 16 = 2^4$.
3. Every configuration has at least one satisfied (ferromagnetic) bond. $E_0 = -J$, with one bond unhappy: 3 choices of the unhappy bond times 2 for reversal gives 6 ground states out of 8. The entropy is $k_B\ln6$ for 3 spins, $\frac13k_B\ln6 = 0.60k_B$ per spin.
4. Each bond is broken with probability $e^{-\beta J}/(e^{\beta J} + e^{-\beta J})$, so $\langle r\rangle = N/(e^{2\beta J} + 1)$.

</details>

<script src="{{ '/assets/js/demos-ising.js' | relative_url }}" defer></script>
