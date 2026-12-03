---
title: "Examples: adsorption and sites that hold particles"
layout: course-section
---

Many grand canonical problems have the same structure: a site (a level, a binding site on a surface, an atomic orbital, an impurity in a crystal) can hold a small number of particles, and exchanges them with a large reservoir at chemical potential $\mu$. If the sites are independent, it is enough to calculate the grand partition function of **one site**:

$$
\mathcal Q_1 = \sum_{\text{states of the site}} e^{-\beta(E - \mu N)} = \sum_N z^N Z_1(N),
$$

where $Z_1(N)$ is the partition function of the site when it holds $N$ particles. For $M$ independent sites, $\mathcal Q = \mathcal Q_1^M$, with no $M!$: the sites are at fixed positions, so they are distinguishable.

The method is always the same. **List the states of the site, with their numbers of particles and energies, then add up $z^Ne^{-\beta E}$.** A common mistake is to confuse the single-particle levels given in a problem with the energies $E$ of the states of the whole site, which may contain several particles.

## 1. A two-level system holding at most one particle

**Problem (NET).** A system has two levels, at $0$ and $\varepsilon$. It can contain either no particle or one particle, and is in contact with a reservoir at chemical potential $\mu$. Find $\mathcal Q$, the average number of particles and the average energy.

**Solution.** The states are:

| State | $N$ | $E$ |
| --- | --- | --- |
| empty | 0 | 0 |
| particle in the lower level | 1 | 0 |
| particle in the upper level | 1 | $\varepsilon$ |

So $\mathcal Q = 1 + z(1 + e^{-\beta\varepsilon}) = 1 + e^{\beta\mu} + e^{\beta(\mu - \varepsilon)}$. Then

$$
\langle N\rangle = \frac{\partial\ln\mathcal Q}{\partial(\beta\mu)} = \frac{e^{\beta\mu} + e^{\beta(\mu-\varepsilon)}}{1 + e^{\beta\mu} + e^{\beta(\mu - \varepsilon)}}, \qquad
\langle E\rangle = -\left(\frac{\partial\ln\mathcal Q}{\partial\beta}\right)_{z} = \frac{\varepsilon\,e^{\beta(\mu - \varepsilon)}}{1 + e^{\beta\mu} + e^{\beta(\mu-\varepsilon)}} .
$$

As expected, $\langle N\rangle < 1$.

## 2. Two levels, each holding at most one particle

**Problem (NET).** The same two levels, but now each level can hold at most one particle, so the system can hold 0, 1 or 2 particles. Find $\mathcal Q$.

**Solution.** There is now one more state: both levels occupied, with $N = 2$ and $E = \varepsilon$. So

$$
\mathcal Q = 1 + e^{\beta\mu} + e^{\beta(\mu - \varepsilon)} + e^{\beta(2\mu - \varepsilon)} = \left(1 + e^{\beta\mu}\right)\left(1 + e^{\beta(\mu-\varepsilon)}\right) .
$$

It factorises, because each level is filled or empty independently. Each factor $1 + e^{\beta(\mu - \varepsilon_i)}$ is the grand partition function of one level that can hold zero or one particle. This is the structure of fermions, and it leads directly to the Fermi–Dirac distribution in the next chapter.

## 3. Langmuir adsorption

A surface has $M$ binding sites. Each can hold at most one molecule from a gas above it; a bound molecule has energy $-\varepsilon$ (it is held by an attractive force), and an empty site has energy 0. The sites are far enough apart to be independent. The gas is the reservoir, fixing $T$ and $\mu$.

For one site there are two states: empty ($N = 0$, $E = 0$) and occupied ($N = 1$, $E = -\varepsilon$). So

$$
\mathcal Q_1 = 1 + e^{\beta(\mu + \varepsilon)} .
$$

The average occupancy of a site, which is also the **fraction of sites covered**, is

$$
\theta = \langle N_1\rangle = \frac{e^{\beta(\mu + \varepsilon)}}{1 + e^{\beta(\mu + \varepsilon)}} = \frac{1}{e^{-\beta(\mu + \varepsilon)} + 1} .
$$

Now use the gas as the reservoir. For an ideal gas, $e^{\beta\mu} = z = P\lambda_T^3/k_BT$. So

$$
\theta = \frac{P}{P + P_0(T)}, \qquad P_0(T) = \frac{k_BT}{\lambda_T^3}e^{-\varepsilon/k_BT} .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/gc-adsorption.svg' | relative_url }}" alt="Left: molecules of a gas above a surface with binding sites, some occupied. Right: fraction of sites covered against pressure, rising and saturating, more slowly at higher temperature">
  <figcaption>Left: gas molecules bind to independent sites on a surface. Right: the Langmuir isotherm. At low pressure the coverage is proportional to $P$; at high pressure the surface saturates. At higher temperature, $P_0$ is larger and more pressure is needed to cover the surface.</figcaption>
</figure>

This is the **Langmuir adsorption isotherm** (1918). At low pressure the coverage grows linearly with pressure; at high pressure it saturates at $\theta = 1$. Half the sites are covered when $P = P_0(T)$, and since $P_0 \propto T^{5/2}e^{-\varepsilon/k_BT}$, measuring this pressure at several temperatures gives the binding energy. The same model describes oxygen binding to myoglobin in muscle.

## 4. A site holding up to two atoms

**Problem (TIFR).** An ideal monatomic gas at chemical potential $\mu = -1$ eV and $k_BT = 0.1$ eV is in equilibrium with a surface with isolated binding sites. Each site can hold 0, 1 or 2 atoms, the energy released on binding being 0, 1 eV and 1.9 eV respectively. Find the average number of atoms per site.

**Solution.** (The problem as set gives the released energies as $0$, $-1$ and $-1.9$ eV. "Energy released" should be positive, so we take the energies of the bound states to be $0$, $-1$ eV and $-1.9$ eV.)

$$
\mathcal Q_1 = 1 + e^{\beta(\mu + 1\,\text{eV})} + e^{\beta(2\mu + 1.9\,\text{eV})} .
$$

With $\beta = 10\ \text{eV}^{-1}$ and $\beta\mu = -10$, the exponents are $-10 + 10 = 0$ and $-20 + 19 = -1$. So $\mathcal Q_1 = 2 + e^{-1}$. The average number is

$$
\langle N\rangle = \frac{\partial\ln\mathcal Q_1}{\partial(\beta\mu)} = \frac{1\cdot e^{0} + 2\cdot e^{-1}}{2 + e^{-1}} = \frac{e + 2}{2e + 1} \approx 0.73 .
$$

Notice the trick: differentiate with respect to $\beta\mu$ before substituting the numbers. Each term picks up a factor $N$.

## 5. The Hubbard atom

A single atomic orbital of energy $\varepsilon$ can hold up to two electrons, one of each spin. When it holds two, they repel each other with an extra energy $U$. This is the one-site version of the **Hubbard model**, a central model of interacting electrons in solids.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/gc-hubbard.svg' | relative_url }}" alt="Left: the four states of the orbital: empty, one electron up, one electron down, two electrons. Right: average number of electrons against chemical potential at three temperatures, showing a plateau at one electron at low temperature">
  <figcaption>Left: the four states of a Hubbard atom. Right: the average number of electrons against $\mu$. At low temperature, $\langle N\rangle$ rises in steps; the plateau at $\langle N\rangle = 1$, of width $U$, shows that the repulsion makes double occupancy costly. At $\mu = \varepsilon + U/2$, $\langle N\rangle = 1$ exactly at every temperature.</figcaption>
</figure>

There are four states: empty ($N = 0$, $E = 0$), one electron with spin up or spin down ($N = 1$, $E = \varepsilon$, two states), and two electrons ($N = 2$, $E = 2\varepsilon + U$; only one state, since the two electrons must have opposite spins and are indistinguishable). So

$$
\mathcal Q_1 = 1 + 2z\,e^{-\beta\varepsilon} + z^2e^{-\beta(2\varepsilon + U)} ,
\qquad
\langle N\rangle = \frac{2z\,e^{-\beta\varepsilon} + 2z^2e^{-\beta(2\varepsilon + U)}}{\mathcal Q_1} .
$$

**Half filling.** If $\mu = \varepsilon + U/2$, then $ze^{-\beta\varepsilon} = e^{\beta U/2}$ and $z^2e^{-\beta(2\varepsilon + U)} = 1$, so

$$
\langle N\rangle = \frac{2e^{\beta U/2} + 2}{1 + 2e^{\beta U/2} + 1} = 1
$$

at every temperature. The empty state and the doubly occupied state have exactly the same weight.

**No interaction.** If $U = 0$, $\mathcal Q_1 = (1 + ze^{-\beta\varepsilon})^2$: two independent spin states, each filled or empty. The repulsion $U$ is what couples them.

## 6. A donor level in a semiconductor

**Problem.** A phosphorus atom in silicon provides a bound level at energy $\varepsilon_d$ that can hold one electron of either spin, but not two (the repulsion is too strong). Find the average occupancy of the level.

**Solution.** This is the Hubbard atom with $U \to \infty$: the states are empty, or one electron with spin up or down.

$$
\mathcal Q_1 = 1 + 2e^{-\beta(\varepsilon_d - \mu)}, \qquad
\langle N\rangle = \frac{2e^{-\beta(\varepsilon_d - \mu)}}{1 + 2e^{-\beta(\varepsilon_d-\mu)}} = \frac{1}{\tfrac12e^{\beta(\varepsilon_d - \mu)} + 1} .
$$

Compare the Fermi–Dirac occupancy of a single state, $1/(e^{\beta(\varepsilon - \mu)} + 1)$. The factor $\tfrac12$ comes from the two ways of occupying the level with one electron. If $\varepsilon_d - \mu = 2k_BT$, a single state would be occupied with probability $1/(e^2 + 1) = 0.12$, but the donor level is occupied with probability $1/(\tfrac12e^2 + 1) = 0.21$: nearly twice as often.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/gc-donor.svg' | relative_url }}" alt="Occupancy against (epsilon_d minus mu) over kT for a Fermi-Dirac state and for a donor level; the donor curve is shifted to the right">
  <figcaption>Occupancy of a donor level compared with a single Fermi–Dirac state. The spin degeneracy of the singly occupied state shifts the curve by $k_BT\ln 2$.</figcaption>
</figure>

## Exercises

1. In problem 3, find the average energy of the adsorbed molecules per site.
2. For the Hubbard atom, find the probability of double occupancy at half filling, and its limits for $U \gg k_BT$ and $U = 0$.
3. A site can hold any number of non-interacting bosons in a single level of energy $\varepsilon$. Show that $\mathcal Q_1 = 1/(1 - ze^{-\beta\varepsilon})$ and find $\langle N\rangle$. What condition must $\mu$ satisfy?
4. In problem 4, what happens to $\langle N\rangle$ as $T \to 0$ (at fixed $\mu = -1$ eV)?

<details markdown="1">
<summary>Answers</summary>

1. $\langle E\rangle = -\varepsilon\theta$.
2. $P(2) = 1/(2 + 2e^{\beta U/2})$. For $U \gg k_BT$ it vanishes as $\tfrac12e^{-\beta U/2}$; for $U = 0$ it is $\tfrac14$ (each spin state is occupied with probability $\tfrac12$, independently).
3. A geometric series: $\langle N\rangle = 1/(e^{\beta(\varepsilon - \mu)} - 1)$. The series converges only if $\mu < \varepsilon$. This is the Bose–Einstein distribution.
4. The weights are $1$, $e^{0} = 1$ and $e^{-\beta(0.1\ \text{eV})} \to 0$: the empty and singly occupied states are equally likely and double occupancy disappears, so $\langle N\rangle \to \tfrac12$.

</details>
