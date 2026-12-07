---
title: "Critical exponents, scaling and universality"
layout: course-section
---

The section on [Landau theory]({% include section-url.html slug="landau-theory" %}) in the thermodynamics part of the course expanded the free energy in powers of the order parameter, $F = F_0 + \frac12a\,t\,m^2 + \frac14b\,m^4 - hm$, and derived the exponents $\beta = \frac12$, $\gamma = 1$, $\delta = 3$, $\alpha = 0$. In the [previous section]({% include section-url.html slug="mean-field-theory" %}) we found that mean-field theory produces exactly this expansion from the Ising model. So Landau theory and mean-field theory are the same approximation, and they share the same successes and failures. In this section we compare their predictions with the exact and measured exponents, and see why the true exponents are both different and universal.

## Exponents: theory and experiment

| | $\alpha$ | $\beta$ | $\gamma$ | $\delta$ | $\nu$ | $\eta$ |
| --- | --- | --- | --- | --- | --- | --- |
| Mean field / Landau | 0 (jump) | 1/2 | 1 | 3 | 1/2 | 0 |
| 2D Ising (exact) | 0 (log) | 1/8 | 7/4 | 15 | 1 | 1/4 |
| 3D Ising (numerical) | 0.110 | 0.326 | 1.237 | 4.79 | 0.630 | 0.036 |
| Liquid–gas critical points (CO$_2$, Xe, ...) | about 0.11 | 0.32–0.35 | about 1.24 | about 4.8 | about 0.63 | |
| Binary liquid mixtures, uniaxial magnets | | about 0.33 | about 1.24 | | about 0.63 | |

Three things stand out.

- Mean-field theory is wrong in $d = 2$ and $d = 3$, and the errors are not small: in 2D the magnetisation rises as $(T_c - T)^{1/8}$, not $(T_c - T)^{1/2}$.
- The 3D Ising exponents are not simple fractions.
- Systems as different as a fluid at its critical point, a mixture of two liquids and a magnet with an easy axis have **the same exponents**, those of the 3D Ising model.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/pt-exponents.svg' | relative_url }}" alt="Order parameter against T over T_c for three exponents: the mean-field square root, the 3D Ising curve with beta 0.326 which is steeper near T_c, and the 2D Ising curve with beta 1/8 which is almost a vertical drop">
  <figcaption>How the order parameter vanishes at $T_c$ for different values of $\beta$. The smaller $\beta$, the more abruptly order disappears. The coexistence curve of a real fluid ($\rho_{\text{liquid}} - \rho_{\text{gas}}$ against $T$) has the 3D Ising shape, flatter-topped than the van der Waals parabola.</figcaption>
</figure>

## Scaling relations

Although the exponents are not simple, they are not independent. For every system that has been measured or solved,

$$
\begin{aligned}
\alpha + 2\beta + \gamma &= 2 &&\text{(Rushbrooke)}\\
\gamma &= \beta(\delta - 1) &&\text{(Widom)}\\
\gamma &= \nu(2 - \eta) &&\text{(Fisher)}\\
d\,\nu &= 2 - \alpha &&\text{(Josephson, or hyperscaling)}
\end{aligned}
$$

Check them for the 2D Ising model: $0 + \frac14 + \frac74 = 2$; $\frac18 \times 14 = \frac74$; $1 \times \frac74 = \frac74$; $2 \times 1 = 2$. All hold. Mean-field exponents satisfy the first three, but the hyperscaling relation $d \times \frac12 = 2$ only in $d = 4$, the upper critical dimension.

These relations follow from one assumption: **near $T_c$ the only important length is $\xi$**. Then the singular part of the free energy per unit volume must scale as $\xi^{-d}$ (one unit of $k_BT$ per correlated volume), which gives $f \propto \lvert t\rvert^{d\nu}$ and hence $C \propto \lvert t\rvert^{d\nu - 2}$: the Josephson relation. The others follow by similar dimensional arguments. So only two exponents are independent, for example $\nu$ and $\eta$.

## Universality

Why should a magnet and a fluid have the same exponents? Near $T_c$ the correlation length is much larger than the lattice spacing or the size of a molecule. The fluctuations that control the singularities are large, smooth regions of up or down (or dense or dilute), and they do not see the microscopic details. Only a few features survive at large scales:

- the **dimension** of space, $d$;
- the **symmetry of the order parameter**: the number of its components $n$ (one for an Ising magnet or a fluid, two for a superfluid or a planar magnet, three for an isotropic magnet);
- whether the interactions are **short-ranged**.

Systems with the same $d$, $n$ and range of interaction form a **universality class** and have identical exponents. The lattice-gas mapping makes it plausible that the liquid–gas critical point is in the Ising class ($n = 1$: the order parameter is the single number $\rho - \rho_c$). In 1945 Guggenheim plotted the coexistence curves of eight different fluids (neon, argon, krypton, xenon, nitrogen, oxygen, carbon monoxide and methane) in reduced units, $\rho/\rho_c$ against $T/T_c$, and found that they all lie on one curve, with $\rho_{\text{liquid}} - \rho_{\text{gas}} \propto (T_c - T)^{1/3}$ rather than the van der Waals square root.

Other classes: superfluid helium-4 is in the $n = 2$ ("XY") class, with $\alpha \approx -0.015$, which is why its heat capacity has a sharp cusp rather than a jump. Isotropic ferromagnets such as nickel are in the $n = 3$ (Heisenberg) class, with $\beta \approx 0.37$.

## Scale invariance and the renormalisation group

At $T_c$ the correlation length is infinite, and the system has no characteristic length at all. A snapshot of the critical Ising model looks statistically the same if you zoom out: clusters within clusters, with no typical size. This **scale invariance** is why the correlation function is a power law at $T_c$.

Kadanoff (1966) turned this into a calculation. Group the spins into blocks of $b \times b$, and replace each block by a single "block spin" given by the majority vote of its spins. The new lattice of block spins looks like an Ising model again, but with a different effective temperature, and lengths are reduced by the factor $b$, so $\xi \to \xi/b$.

- **Above $T_c$**, $\xi$ is finite, and after a few steps it is less than one block: the block spins look random. Coarse-graining drives the system towards $T = \infty$.
- **Below $T_c$**, the minority islands are smaller than the blocks and get outvoted: the block spins look more ordered. Coarse-graining drives the system towards $T = 0$.
- **At $T_c$**, $\xi = \infty$ is unchanged by the rescaling, and the block-spin picture looks just like the original. $T_c$ is a **fixed point** of the coarse-graining.

The critical exponents are determined by how quickly a small departure from the fixed point grows under repeated coarse-graining. Microscopic details, such as the lattice or the value of $J$, change where the fixed point is ($T_c$) but not how the flow behaves near it: this is universality. Wilson turned these ideas into the **renormalisation group** (Nobel Prize, 1982), which computes the exponents systematically.

### Explore: coarse-graining the Ising model

Use the 2D Ising demo with **Show: block spins**. Equilibrate at a temperature, then switch between the spins and the 3 × 3 and 9 × 9 block spins.

- At $k_BT = 2.6J$ (above $T_c$) the original picture has visible clusters, but the 9 × 9 block spins look almost random.
- At $k_BT = 2.0J$ (below $T_c$) the block spins look more uniform than the spins: small islands are outvoted.
- At $T_c$ (use Wolff clusters) the three pictures look statistically alike, apart from their resolution.

<div class="eq-demo" data-demo="ising-2d"></div>

## Exercises

1. Check the Rushbrooke, Widom and Fisher relations with the 3D Ising exponents in the table.
2. Using $\gamma = \nu(2 - \eta)$ and $d\nu = 2 - \alpha$ for the 3D Ising model, find $\alpha$ and $\gamma$ from $\nu = 0.630$ and $\eta = 0.036$.
3. Show that mean-field exponents satisfy hyperscaling only for $d = 4$.
4. For a fluid near its critical point, $\rho_{\text{liquid}} - \rho_{\text{gas}} = B(1 - T/T_c)^\beta$. If the density difference is $0.20\rho_c$ at $T = 0.99\,T_c$, estimate it at $T = 0.999\,T_c$ using $\beta = 0.326$, and compare with the mean-field estimate.

<details>
<summary>Answers</summary>

1. $0.110 + 0.652 + 1.237 = 1.999$; $0.326 \times 3.79 = 1.236$; $0.630 \times 1.964 = 1.237$.
2. $\gamma = 0.630 \times 1.964 = 1.237$; $\alpha = 2 - 3 \times 0.630 = 0.110$.
3. $d\nu = d/2$ must equal $2 - \alpha = 2$, so $d = 4$.
4. With $\beta = 0.326$: $0.20 \times (0.1)^{0.326} = 0.094\rho_c$. Mean field: $0.20 \times 0.1^{0.5} = 0.063\rho_c$.

</details>

<script src="{{ '/assets/js/demos-ising.js' | relative_url }}" defer></script>
