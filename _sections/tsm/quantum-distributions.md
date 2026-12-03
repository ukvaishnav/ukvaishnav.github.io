---
title: The Bose–Einstein and Fermi–Dirac distributions
layout: course-section
---

The quantum distributions follow most simply from the grand canonical ensemble. For non-interacting particles, each **single-particle state** can be treated as a separate system that exchanges particles with all the others, which act as a reservoir at temperature $T$ and chemical potential $\mu$. There is no need for Stirling's approximation or Lagrange multipliers.

## One single-particle state

Take one single-particle state with energy $\varepsilon$. If it contains $n$ non-interacting particles, its energy is $n\varepsilon$ and its number of particles is $n$, so its grand partition function is

$$
\mathcal Q_\varepsilon = \sum_n\left(ze^{-\beta\varepsilon}\right)^n = \sum_ne^{-\beta(\varepsilon - \mu)n} .
$$

Because the occupation of one state does not constrain any other (the reservoir supplies or absorbs particles as needed), the grand partition function of the whole gas is the product over states:

$$
\mathcal Q = \prod_{\text{states}}\mathcal Q_\varepsilon, \qquad \ln\mathcal Q = \sum_{\text{states}}\ln\mathcal Q_\varepsilon .
$$

**Fermions.** $n = 0$ or $1$ only:

$$
\mathcal Q_\varepsilon = 1 + e^{-\beta(\varepsilon - \mu)} .
$$

**Bosons.** $n = 0, 1, 2, \dots$: a geometric series,

$$
\mathcal Q_\varepsilon = \frac{1}{1 - e^{-\beta(\varepsilon - \mu)}}, \qquad \text{which converges only if } \mu < \varepsilon .
$$

## Average occupation

The average number of particles in the state is $\bar n = \partial\ln\mathcal Q_\varepsilon/\partial(\beta\mu)$:

$$
\boxed{\;\bar n_{\text{FD}}(\varepsilon) = \frac{1}{e^{\beta(\varepsilon - \mu)} + 1}, \qquad
\bar n_{\text{BE}}(\varepsilon) = \frac{1}{e^{\beta(\varepsilon - \mu)} - 1} .\;}
$$

These are the **Fermi–Dirac** and **Bose–Einstein distribution functions**, the same as found from the most probable distribution.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/qs-occupation.svg' | relative_url }}" alt="Average occupation against (epsilon minus mu) over kT for Fermi-Dirac, Bose-Einstein and Maxwell-Boltzmann; Fermi-Dirac stays below 1, Bose-Einstein diverges at zero, and all three merge at large x">
  <figcaption>The three distributions. Fermi–Dirac occupation never exceeds 1 (Pauli exclusion). Bose–Einstein occupation diverges as $\varepsilon \to \mu$. When the occupation is small, the $\pm1$ is negligible and both approach the Maxwell–Boltzmann form $e^{-\beta(\varepsilon - \mu)}$.</figcaption>
</figure>

**Restrictions on $\mu$.**

- For **bosons**, $\mu$ must lie **below the lowest single-particle energy**: otherwise the geometric series diverges and the occupation of the lowest state would be negative or infinite. If the lowest energy is taken as zero, then $\mu < 0$ and $0 < z < 1$. As $\mu$ approaches the lowest level from below, that level's occupation grows without limit; this is the origin of Bose–Einstein condensation.
- For **fermions**, there is no restriction: $\mu$ can take any value, and $\bar n_{\text{FD}}$ is always between 0 and 1. At $T = 0$, $\bar n_{\text{FD}}$ is a step: states below $\mu$ are full and states above are empty. The value of $\mu$ at $T = 0$ is the **Fermi energy**.

## The whole gas

Adding up over all single-particle states $k$ (each with its own energy $\varepsilon_k$, and counting each spin state separately),

$$
\langle N\rangle = \sum_k\frac{1}{z^{-1}e^{\beta\varepsilon_k} \pm 1}, \qquad
U = \sum_k\frac{\varepsilon_k}{z^{-1}e^{\beta\varepsilon_k} \pm 1}, \qquad
\frac{PV}{k_BT} = \ln\mathcal Q = \pm\sum_k\ln\left(1 \pm ze^{-\beta\varepsilon_k}\right),
$$

with the upper sign for fermions and the lower for bosons. In practice, the first equation is used to find $z$ (and hence $\mu$) for a given density and temperature; the others then give the energy and pressure. To evaluate the sums we need to know how the states are distributed in energy: the density of states, in the next section.

## A simulation of the three statistics

The distributions can also be seen emerging from the counting of states alone, in a small system with a **fixed** number of particles. The demo puts $N$ particles on a ladder of levels $\varepsilon_i = i\Delta$, with $g_i$ single-particle states in level $i$, and moves them at random between levels. A move of one particle from level $i$ to level $j$ is accepted with a probability set by the change in the number of microstates (from the section on identical particles and counting states) and the Boltzmann factor:

$$
\frac{P(\text{after})}{P(\text{before})} = \frac{g_j + s\,n_j}{g_i + s\,(n_i - 1)}\,e^{-(\varepsilon_j - \varepsilon_i)/k_BT},
\qquad s = \begin{cases} +1 & \text{bosons} \\ -1 & \text{fermions} \\ 0 & \text{Maxwell–Boltzmann} \end{cases}
$$

(including a correction for how the particle to move is chosen). The factor $g_j + s\,n_j$ is the heart of quantum statistics. For fermions, a level that is already full ($n_j = g_j$) accepts no more particles. For bosons, a level that already holds $n_j$ particles is $n_j + g_j$ times as easy to enter: bosons are attracted into occupied states. (This is the origin of stimulated emission of photons.)

- **Fermions** at low temperature fill the lowest levels completely, one particle per state, up to a sharp edge: the Fermi energy. Raise the temperature and the edge softens into the Fermi–Dirac curve.
- **Bosons** at low temperature crowd into the lowest level. With $g_i = i + 1$ (like a 2D harmonic trap) a large fraction occupies the single lowest level even when $k_BT$ is several times the level spacing: Bose–Einstein condensation in miniature (see the chapter on the ideal Bose gas).
- At **high temperature** all three agree: every state has a small occupation, and quantum statistics no longer matters.

The curve is the grand canonical distribution with $\mu$ chosen to give the right average $N$. With only a few dozen particles, the agreement is good but not perfect: the simulation has exactly $N$ particles, and the canonical and grand canonical ensembles differ slightly for small systems.

<div class="eq-demo" data-demo="quantum-ladder"></div>

## Fluctuations in the occupation of a state

The average occupation does not tell the whole story. The probability that the state holds exactly $n$ particles is $P(n) = e^{-\beta(\varepsilon - \mu)n}/\mathcal Q_\varepsilon$.

**Fermions.** $P(1) = \bar n$ and $P(0) = 1 - \bar n$. For fermions, the distribution function is also the probability that the state is occupied. The variance is $\bar n(1 - \bar n)$, smaller than for classical particles.

**Bosons.** $P(n)$ is a geometric distribution. Writing $x = e^{-\beta(\varepsilon - \mu)}$, so that $\bar n = x/(1 - x)$:

$$
P(n) = (1 - x)x^n = \frac{\bar n^{\,n}}{(1 + \bar n)^{n+1}}, \qquad
P(0) = \frac{1}{1 + \bar n}, \qquad \sigma_n^2 = \bar n(1 + \bar n) .
$$

The probability that the state holds exactly one boson is $\bar n/(1 + \bar n)^2$, **not** $\bar n$: for bosons, the distribution function is an average, not a probability. The variance is larger than for classical particles: bosons tend to **bunch**. (This is the physics behind the Hanbury Brown–Twiss effect for photons from thermal sources, whose number fluctuations are larger than those of laser light.)

**Classical particles** (independent, Poisson distributed): $\sigma_n^2 = \bar n$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/qs-occupancy-distribution.svg' | relative_url }}" alt="Bar charts of the probability of finding n particles in a state with mean 0.5: fermions only 0 or 1 with equal probability, classical particles Poisson, bosons geometric with a longer tail">
  <figcaption>Probability of finding $n$ particles in one state, for the same mean occupation $\bar n = 0.5$. Fermions: 0 or 1 only. Classical particles: Poisson. Bosons: geometric, with the largest chance of an empty state and the longest tail.</figcaption>
</figure>

**A useful relation.** For both kinds, the probability that a state is **empty** determines $\bar n$:

$$
P_{\text{FD}}(0) = 1 - \bar n, \qquad P_{\text{BE}}(0) = \frac{1}{1 + \bar n} .
$$

For example, if a bosonic state has $\bar n = 10$ on average, it is empty with probability $1/11$.

## The classical limit

When $z = e^{\beta\mu} \ll 1$, the exponential $z^{-1}e^{\beta\varepsilon} \gg 1$ for every state, the $\pm1$ is negligible, and both distributions reduce to

$$
\bar n(\varepsilon) \approx ze^{-\beta\varepsilon} = e^{-\beta(\varepsilon - \mu)} ,
$$

the Maxwell–Boltzmann distribution. Every state has a small average occupation, so the question of whether two particles may share a state never arises, and quantum statistics does not matter.

For a gas of particles with $g_s$ spin states, we will find in the next section that in the classical limit

$$
z = \frac{n\lambda_T^3}{g_s} .
$$

So the classical limit is

$$
n\lambda_T^3 \ll g_s, \qquad\text{or roughly}\qquad \lambda_T \ll n^{-1/3} :
$$

the thermal de Broglie wavelength must be much smaller than the average distance between particles. Then the particles' wave packets rarely overlap, and they behave as classical, distinguishable objects.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/qs-overlap.svg' | relative_url }}" alt="Two boxes of particles: left, each particle with a small halo of size lambda that does not overlap others; right, large overlapping halos">
  <figcaption>The size of each halo represents the thermal wavelength $\lambda_T = h/\sqrt{2\pi mk_BT}$. At high temperature or low density the halos are small and separate: the gas is classical. At low temperature or high density they overlap and quantum statistics takes over.</figcaption>
</figure>

**Examples.**

| System | $n$ (m$^{-3}$) | $\lambda_T$ | $n\lambda_T^3$ | Regime |
| --- | --- | --- | --- | --- |
| N$_2$ gas, 300 K, 1 atm | $2.4 \times 10^{25}$ | 0.019 nm | $2 \times 10^{-7}$ | classical |
| Liquid $^4$He, 4 K | $2 \times 10^{28}$ | 0.44 nm | 1.6 | quantum (Bose) |
| Electrons in copper, 300 K | $8.5 \times 10^{28}$ | 4.3 nm | $7 \times 10^3$ | very quantum (Fermi) |

Electrons are so light that their thermal wavelength is large, and in a metal they are so dense that their statistics are completely quantum even at room temperature (and far above).

## What quantum statistics does to a gas

Even without interactions, the statistics changes the behaviour of a gas dramatically at low temperature. The figure compares the pressure of classical, Bose and Fermi gases at the same density.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/qs-pressure.svg' | relative_url }}" alt="Pressure against temperature at fixed density: a straight line for the classical gas, a curve above it that stays finite at zero temperature for the Fermi gas, and a curve below it for the Bose gas that falls steeply below a critical temperature">
  <figcaption>Pressure at fixed density for ideal classical, Fermi and Bose gases (spinless, calculated from the formulas of the next chapters). At high temperature all approach $P = nk_BT$. The Fermi gas keeps a finite **degeneracy pressure** at $T = 0$. Below $T_c$ the Bose gas undergoes Bose–Einstein condensation and its pressure falls as $T^{5/2}$.</figcaption>
</figure>

- **Fermions** cannot share states, so even at $T = 0$ they fill states up to the Fermi energy, with large kinetic energy and a large **degeneracy pressure**. This pressure is what supports white dwarf and neutron stars against gravitational collapse.
- **Bosons** prefer to bunch, and below a critical temperature a macroscopic fraction of them occupies the single lowest state: **Bose–Einstein condensation**. Particles in the condensate carry no momentum, so the pressure falls below the classical value.

These are the subjects of the next two chapters.

## Exercises

1. Derive $\bar n_{\text{BE}}$ from $\mathcal Q_\varepsilon = 1/(1 - ze^{-\beta\varepsilon})$.
2. Show that for bosons $\sigma_n^2 = \bar n(1 + \bar n)$, and for fermions $\sigma_n^2 = \bar n(1 - \bar n)$.
3. A bosonic state is empty 20% of the time. What is its average occupation? What is the probability that it holds exactly 2 particles?
4. Show that the fermion occupation is symmetric about $\mu$: $\bar n(\mu + \delta) = 1 - \bar n(\mu - \delta)$. Interpret $1 - \bar n$.
5. Calculate $\lambda_T$ for electrons at 300 K, and for $^4$He atoms at 2 K.

<details markdown="1">
<summary>Answers</summary>

1. $\ln\mathcal Q_\varepsilon = -\ln(1 - e^{\beta\mu - \beta\varepsilon})$; differentiating with respect to $\beta\mu$ gives $e^{\beta(\mu-\varepsilon)}/(1 - e^{\beta(\mu - \varepsilon)}) = 1/(e^{\beta(\varepsilon - \mu)} - 1)$.
2. $\sigma_n^2 = \partial\bar n/\partial(\beta\mu)$. For bosons, $\partial\bar n/\partial(\beta\mu) = e^{y}/(e^{y} - 1)^2 = \bar n(1 + \bar n)$ with $y = \beta(\varepsilon - \mu)$; for fermions $e^y/(e^y + 1)^2 = \bar n(1 - \bar n)$.
3. $1/(1 + \bar n) = 0.2$ gives $\bar n = 4$. $P(2) = 4^2/5^3 = 0.128$.
4. $1/(e^{\beta\delta} + 1) = 1 - 1/(e^{-\beta\delta} + 1)$. $1 - \bar n$ is the probability that the state is empty: the occupation of "holes".
5. Electrons: 4.3 nm. $^4$He at 2 K: about 0.62 nm.

</details>

<script src="{{ '/assets/js/demos-ensembles.js' | relative_url }}" defer></script>
