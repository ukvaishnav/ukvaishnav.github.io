---
title: The grand canonical ensemble
layout: course-section
---

In the canonical ensemble a system exchanges energy with its surroundings, but its number of particles is fixed. Many systems also exchange **particles**: a small region inside a gas, a surface on which molecules land and leave, the electrons on a donor atom in a semiconductor, the molecules of a vapour above a liquid. For these, the natural ensemble is the **grand canonical ensemble**, in which the temperature $T$, the volume $V$ and the chemical potential $\mu$ are fixed. It is also the most convenient ensemble for quantum gases, as we will see in the next chapter.

## Derivation

Put the system in contact with a large reservoir with which it can exchange both energy and particles. The walls between them are permeable.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/gc-reservoir.svg' | relative_url }}" alt="A small system with dashed, permeable walls inside a large reservoir, with arrows for energy and particle exchange">
  <figcaption>A system exchanging energy and particles with a large reservoir at temperature $T$ and chemical potential $\mu$. Together they form an isolated system.</figcaption>
</figure>

The argument is the same as for the canonical ensemble, with one extra variable. System plus reservoir is isolated, with fixed total energy $E_0 = E_s + E_R$ and fixed total number of particles $N_0 = N_s + N_R$. So it belongs to the microcanonical ensemble, and every joint microstate $(m_s, m_R)$ has probability $1/\Omega_{\text{total}}$. Marginalising over the reservoir, the probability of a system microstate $m_s$ with energy $E_s$ and $N_s$ particles is

$$
P(m_s) = \frac{\Omega_R(E_0 - E_s,\ N_0 - N_s)}{\Omega_{\text{total}}} \propto \exp\!\left[\frac{S_R(E_0 - E_s,\ N_0 - N_s)}{k_B}\right] .
$$

Expanding the reservoir's entropy to first order in the small quantities $E_s$ and $N_s$,

$$
S_R(E_0 - E_s, N_0 - N_s) \approx S_R(E_0, N_0) - E_s\frac{\partial S_R}{\partial E_R} - N_s\frac{\partial S_R}{\partial N_R} .
$$

From $dS = \dfrac{dE}{T} + \dfrac{P}{T}dV - \dfrac{\mu}{T}dN$, the derivatives are $\partial S/\partial E = 1/T$ and $\partial S/\partial N = -\mu/T$, both properties of the reservoir. So

$$
P(m_s) \propto e^{-\beta(E_s - \mu N_s)} .
$$

This is the **Gibbs distribution**. Normalising,

$$
\boxed{\;P(m_s) = \frac{e^{-\beta(E_s - \mu N_s)}}{\mathcal{Q}}, \qquad
\mathcal{Q}(T, V, \mu) = \sum_{m_s} e^{-\beta(E_s - \mu N_s)} .\;}
$$

$\mathcal{Q}$ is the **grand partition function**. The sum runs over all microstates of the system with **any** number of particles.

The chemical potential plays the same role for particles that the temperature plays for energy. A large positive $\mu$ favours states with many particles; a large negative $\mu$ favours states with few. If two systems can exchange particles, particles flow from the one with the higher $\mu$ to the one with the lower, until the chemical potentials are equal.

## Fugacity and the link to the canonical ensemble

Group the microstates by their number of particles. For each $N$, the sum over microstates with $N$ particles is exactly the canonical partition function $Z(T, V, N)$:

$$
\mathcal{Q}(T, V, \mu) = \sum_{N=0}^{\infty} e^{\beta\mu N}\sum_{\text{states with } N}e^{-\beta E_s} = \sum_{N=0}^{\infty} z^N\,Z(T, V, N) ,
$$

where

$$
z = e^{\beta\mu}
$$

is the **fugacity**. The word comes from the Latin *fugere*, to flee: the fugacity measures the tendency of particles to escape. For an ideal gas it is proportional to the pressure (see below), and particles move from regions of high fugacity to regions of low fugacity. Since $\mu$ can be any real number, $z$ can be any positive number. (For bosons, $\mu$ cannot exceed the energy of the lowest single-particle state, which restricts $z$; see the next chapter.)

The grand partition function is a power series in $z$ whose coefficients are canonical partition functions. If you know $Z(T, V, N)$ for every $N$, you know $\mathcal Q$.

## The grand potential

Just as $Z = e^{-\beta F}$, the grand partition function defines a thermodynamic potential:

$$
\Phi(T, V, \mu) = -k_BT\ln\mathcal{Q} .
$$

$\Phi$ is the **grand potential**. In thermodynamics it is the Legendre transform of $U(S, V, N)$ that replaces $S$ by $T$ and $N$ by $\mu$:

$$
\Phi = U - TS - \mu N, \qquad d\Phi = -S\,dT - P\,dV - N\,d\mu .
$$

Using the Euler relation $U = TS - PV + \mu N$ (from the section on the fundamental relation), this simplifies to

$$
\Phi = -PV, \qquad\text{so}\qquad PV = k_BT\ln\mathcal Q .
$$

This is a very useful result: **the logarithm of the grand partition function gives the pressure directly.**

From $d\Phi$, the other variables follow:

$$
S = -\left(\frac{\partial\Phi}{\partial T}\right)_{V,\mu}, \qquad
P = -\left(\frac{\partial\Phi}{\partial V}\right)_{T,\mu}, \qquad
\langle N\rangle = -\left(\frac{\partial\Phi}{\partial\mu}\right)_{T,V} .
$$

**Why not a fourth ensemble with $T$, $P$ and $\mu$ fixed?** Such an ensemble would need a potential $U - TS + PV - \mu N$, which is identically zero by the Euler relation. The reason is the Gibbs–Duhem relation: $T$, $P$ and $\mu$ are not independent, so fixing all three does not fix the size of the system. At least one extensive variable must be held fixed.

## Averages

**Number of particles.** Differentiating $\mathcal Q$ with respect to $\beta\mu$ brings down a factor $N_s$:

$$
\langle N\rangle = \frac{1}{\mathcal Q}\sum_{m_s}N_s\,e^{-\beta(E_s - \mu N_s)} = \left(\frac{\partial\ln\mathcal Q}{\partial(\beta\mu)}\right)_{\beta} = z\left(\frac{\partial\ln\mathcal Q}{\partial z}\right)_{\beta} .
$$

**Energy.** Differentiating with respect to $\beta$ brings down $E_s - \mu N_s$. To get $E_s$ alone, the derivative must be taken **at fixed $\beta\mu$** (that is, at fixed fugacity):

$$
U = \langle E\rangle = -\left(\frac{\partial\ln\mathcal Q}{\partial\beta}\right)_{\beta\mu} .
$$

This is the one point where care is needed. In practice: write $\mathcal Q$ in terms of $\beta$ and $z$, and differentiate with respect to $\beta$ treating $z$ as a constant.

## Fluctuations

Differentiating once more gives the variances, exactly as in the canonical ensemble:

$$
\sigma_E^2 = \left(\frac{\partial^2\ln\mathcal Q}{\partial\beta^2}\right)_{\beta\mu}, \qquad
\sigma_N^2 = \langle N^2\rangle - \langle N\rangle^2 = \left(\frac{\partial^2\ln\mathcal Q}{\partial(\beta\mu)^2}\right)_\beta = k_BT\left(\frac{\partial\langle N\rangle}{\partial\mu}\right)_{T,V} .
$$

The number fluctuations are fixed by how strongly the number responds to the chemical potential, another fluctuation–response relation. Since $\langle N\rangle$ is extensive and $\mu$ intensive, $\sigma_N^2 \propto N$ and

$$
\frac{\sigma_N}{\langle N\rangle} \propto \frac{1}{\sqrt{\langle N\rangle}} .
$$

As before, for a large system the fluctuations are negligible, and the grand canonical, canonical and microcanonical ensembles give the same thermodynamics. We are free to choose whichever is most convenient.

## The classical ideal gas

For the ideal gas, $Z(T, V, N) = \dfrac{1}{N!}\left(\dfrac{V}{\lambda_T^3}\right)^N$, so

$$
\mathcal Q = \sum_{N=0}^\infty \frac{1}{N!}\left(\frac{zV}{\lambda_T^3}\right)^N = \exp\!\left(\frac{zV}{\lambda_T^3}\right) .
$$

The canonical calculation needed Stirling's approximation; here the sum is exact. Then:

$$
\frac{PV}{k_BT} = \ln\mathcal Q = \frac{zV}{\lambda_T^3}, \qquad
\langle N\rangle = z\frac{\partial\ln\mathcal Q}{\partial z} = \frac{zV}{\lambda_T^3} .
$$

Comparing the two, $PV = \langle N\rangle k_BT$: the ideal gas law. The fugacity is

$$
z = \frac{\langle N\rangle\lambda_T^3}{V} = n\lambda_T^3 = \frac{P\lambda_T^3}{k_BT}, \qquad \mu = k_BT\ln\left(n\lambda_T^3\right),
$$

proportional to the pressure at fixed temperature, and with the same chemical potential as before.

**Number fluctuations.** The probability of finding exactly $N$ particles is $z^NZ_N/\mathcal Q = \dfrac{\langle N\rangle^N}{N!}e^{-\langle N\rangle}$: a **Poisson distribution**. So $\sigma_N^2 = \langle N\rangle$. This is the result found in the section on common distributions for the number of molecules in a small part of a gas: the open subvolume is exactly a system in the grand canonical ensemble, with the rest of the gas as its reservoir.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/gc-number-fluctuations.svg' | relative_url }}" alt="Poisson distributions of N divided by its mean for means of 10, 100 and 1000, narrowing as the mean grows">
  <figcaption>The number of ideal-gas particles in an open region follows a Poisson distribution. Relative to the mean, it narrows as $1/\sqrt{\langle N\rangle}$.</figcaption>
</figure>

### Explore: an open region of a lattice gas

In the demo, particles hop at random between the cells of a lattice. The framed square is an open system: particles cross its edges freely, and the rest of the lattice acts as its reservoir of particles. The histogram shows how often the square holds $N$ particles.

- **Ideal gas** (particles pass through each other). For a small square the distribution is close to Poisson, $\sigma_N^2/\langle N\rangle \approx 1$. Make the square larger: the ratio falls to $1 - V_{\text{open}}/V_{\text{total}}$, because the reservoir is now not much larger than the system and the total number of particles is fixed. The grand canonical result needs a reservoir much larger than the system.
- **Exclusion** (at most one particle per cell). Now $\sigma_N^2/\langle N\rangle \approx 1 - \rho$, smaller than for the ideal gas, and much smaller at high density: particles that avoid each other fill space more evenly. In terms of the fluctuation–response relation, $\sigma_N^2 = k_BT(\partial\langle N\rangle/\partial\mu)$, a gas with repulsion is harder to compress.

The lattice gas with exclusion is solved exactly in the section on vapour pressure and the lattice gas. Each cell is a system that holds 0 or 1 particle, and its variance is $\bar n(1 - \bar n)$: the same as for a single fermion state in the chapter on quantum statistics.

<div class="eq-demo" data-demo="open-subvolume"></div>

## Summary

| | Canonical | Grand canonical |
| --- | --- | --- |
| Fixed | $T$, $V$, $N$ | $T$, $V$, $\mu$ |
| Weight of a microstate | $e^{-\beta E_s}$ | $e^{-\beta(E_s - \mu N_s)}$ |
| Partition function | $Z = \sum e^{-\beta E_s}$ | $\mathcal Q = \sum_N z^NZ_N$ |
| Potential | $F = -k_BT\ln Z$ | $\Phi = -k_BT\ln\mathcal Q = -PV$ |
| Mean energy | $-\partial\ln Z/\partial\beta$ | $-\partial\ln\mathcal Q/\partial\beta$ at fixed $z$ |
| Mean number | fixed | $z\,\partial\ln\mathcal Q/\partial z$ |

## Exercises

1. Show that $\langle N^2\rangle - \langle N\rangle^2 = \partial^2\ln\mathcal Q/\partial(\beta\mu)^2$.
2. For the classical ideal gas, show that $P(N) = \dfrac{\langle N\rangle^N}{N!}e^{-\langle N\rangle}$.
3. Using $\mathcal Q = \exp(zV/\lambda_T^3)$, find $U$ by differentiating with respect to $\beta$ at fixed $z$, and show that $U = \tfrac32\langle N\rangle k_BT$.
4. Find the entropy of the classical ideal gas from $S = -(\partial\Phi/\partial T)_{V,\mu}$ and show that it is the Sackur–Tetrode result.
5. Show that $\sigma_N^2/\langle N\rangle = nk_BT\kappa_T$, where $\kappa_T = -\frac1V(\partial V/\partial P)_T$ is the isothermal compressibility. Check it for the ideal gas. (Hint: use the Gibbs–Duhem relation $d\mu = v\,dP$ at constant $T$, with $v = V/N$.)

<details markdown="1">
<summary>Answers</summary>

1. With $x = \beta\mu$: $\partial_x\ln\mathcal Q = \langle N\rangle$, and $\partial_x\langle N\rangle = \langle N^2\rangle - \langle N\rangle^2$ (the same steps as for the canonical energy variance).
2. $P(N) = z^NZ_N/\mathcal Q = \dfrac{(zV/\lambda_T^3)^N}{N!}e^{-zV/\lambda_T^3}$, and $zV/\lambda_T^3 = \langle N\rangle$.
3. $\ln\mathcal Q = zV\lambda_T^{-3} \propto z\beta^{-3/2}$; $-\partial/\partial\beta$ at fixed $z$ gives $\tfrac32\beta^{-1}\ln\mathcal Q = \tfrac32\langle N\rangle k_BT$.
4. $\Phi = -k_BT\,zV/\lambda_T^3$ with $z = e^{\mu/k_BT}$. Differentiating, $S = \langle N\rangle k_B\left(\tfrac52 - \ln z\right) = \langle N\rangle k_B\left[\ln\dfrac{V}{\langle N\rangle\lambda_T^3} + \tfrac52\right]$.
5. $\sigma_N^2 = k_BT(\partial N/\partial\mu)_{T,V}$. At fixed $T$ and $V$, $d\mu = v\,dP$ and $dP = (\partial P/\partial n)\,dn$, which leads to $(\partial N/\partial\mu)_{T,V} = N n\kappa_T$. For the ideal gas $\kappa_T = 1/P = 1/nk_BT$, so $\sigma_N^2 = \langle N\rangle$.

</details>

<script src="{{ '/assets/js/demos-ensembles.js' | relative_url }}" defer></script>
