---
title: Thermodynamics from the partition function
layout: course-section
---

Once the partition function $Z(T, V, N)$ is known, every thermodynamic quantity follows by differentiation. This section derives the formulas, connects $Z$ to the free energy through the Gibbs entropy, and shows that the energy fluctuations of a large system are negligible, so that the canonical and microcanonical ensembles agree.

## Average energy

The internal energy is the average energy of the system:

$$
U = \langle E \rangle = \sum_{m_s} E_s\,\frac{e^{-\beta E_s}}{Z} .
$$

The factor $E_s$ can be produced by differentiating the Boltzmann factor: $E_s e^{-\beta E_s} = -\partial e^{-\beta E_s}/\partial\beta$. So

$$
U = -\frac{1}{Z}\frac{\partial}{\partial\beta}\sum_{m_s} e^{-\beta E_s} = -\frac{1}{Z}\frac{\partial Z}{\partial\beta}
= -\frac{\partial \ln Z}{\partial\beta} .
$$

## Heat capacity

Since $d\beta/dT = -1/k_BT^2 = -k_B\beta^2$,

$$
C_V = \left(\frac{\partial U}{\partial T}\right)_{V,N} = -k_B\beta^2\frac{\partial U}{\partial\beta} = k_B\beta^2\,\frac{\partial^2\ln Z}{\partial\beta^2} .
$$

## Entropy: the Gibbs formula

To find the entropy, we need a formula that works when the microstates are not all equally likely. It is

$$
S = -k_B\sum_{m_s} P(m_s)\ln P(m_s) .
$$

This is the **Gibbs entropy**. The same expression, without $k_B$, was introduced by Claude Shannon in 1948 as the measure of the information content of a message, which is why it is also called the Shannon entropy. Shannon was asking how much a message can be compressed: a source that produces symbol $i$ with probability $p_i$ carries, on average, $-\sum_i p_i\log_2 p_i$ bits of information per symbol, and no compression scheme can do better.

**Check: the microcanonical ensemble.** There, $P = 1/\Omega$ for each of the $\Omega$ accessible microstates, so

$$
S = -k_B\sum_{m_s}\frac{1}{\Omega}\ln\frac{1}{\Omega} = k_B\ln\Omega\;\cdot\;\sum_{m_s}\frac{1}{\Omega} = k_B\ln\Omega ,
$$

which is Boltzmann's formula. The Gibbs entropy is the generalisation of Boltzmann's to unequal probabilities.

**The canonical ensemble.** Substitute $\ln P(m_s) = -\beta E_s - \ln Z$:

$$
S = -k_B\sum_{m_s}P(m_s)\left(-\beta E_s - \ln Z\right) = k_B\beta U + k_B\ln Z .
$$

Multiplying by $T$ and rearranging,

$$
U - TS = -k_BT\ln Z .
$$

The left side is the Helmholtz free energy $F$. So

$$
\boxed{\;F = -k_BT\ln Z, \qquad Z = e^{-\beta F} .\;}
$$

## All the thermodynamics

The free energy $F(T, V, N)$ has the differential $dF = -S\,dT - P\,dV + \mu\,dN$. So:

$$
S = -\left(\frac{\partial F}{\partial T}\right)_{V,N} = \frac{\partial}{\partial T}\left(k_BT\ln Z\right) = \frac{U}{T} + k_B\ln Z ,
$$

$$
P = -\left(\frac{\partial F}{\partial V}\right)_{T,N} = k_BT\,\frac{\partial\ln Z}{\partial V}, \qquad
\mu = \left(\frac{\partial F}{\partial N}\right)_{T,V} = -k_BT\,\frac{\partial\ln Z}{\partial N} .
$$

Together with $U = -\partial\ln Z/\partial\beta$ and $C_V = k_B\beta^2\,\partial^2\ln Z/\partial\beta^2$, these give everything. The recipe for a canonical problem is therefore:

1. **Identify the microstates** and their energies (or the energy levels and their degeneracies).
2. **Calculate $Z$.** For independent particles, it factorises (see the next section).
3. **Take $\ln Z$ and differentiate.**

## Energy fluctuations

In the canonical ensemble the energy of the system is not fixed. How much does it fluctuate? Calculate the variance. Differentiating twice brings down $E_s^2$:

$$
\langle E^2 \rangle = \frac{1}{Z}\sum_{m_s}E_s^2e^{-\beta E_s} = \frac{1}{Z}\frac{\partial^2 Z}{\partial\beta^2} .
$$

Then

$$
\langle E^2\rangle - \langle E\rangle^2 = \frac{1}{Z}\frac{\partial^2Z}{\partial\beta^2} - \left(\frac{1}{Z}\frac{\partial Z}{\partial\beta}\right)^2
= \frac{\partial}{\partial\beta}\left(\frac{1}{Z}\frac{\partial Z}{\partial\beta}\right) = \frac{\partial^2\ln Z}{\partial\beta^2} .
$$

Comparing with the heat capacity,

$$
\boxed{\;\sigma_E^2 = \langle E^2\rangle - \langle E\rangle^2 = k_BT^2\,C_V .\;}
$$

This is a remarkable relation: the size of the **spontaneous fluctuations** of the energy in equilibrium is fixed by the **response** of the energy to a change in temperature. It is the simplest example of a **fluctuation–response relation**. One consequence: since a variance cannot be negative, $C_V \ge 0$ for any system in the canonical ensemble, which is the condition of thermal stability from thermodynamics.

### Large systems: the ensembles agree

Both $U$ and $C_V$ are extensive, proportional to $N$, while $T$ is intensive. So the relative size of the fluctuations is

$$
\frac{\sigma_E}{U} = \frac{\sqrt{k_BT^2C_V}}{U} \propto \frac{\sqrt N}{N} = \frac{1}{\sqrt N} .
$$

For an ideal gas, $U = \tfrac32Nk_BT$ and $C_V = \tfrac32Nk_B$, so $\sigma_E/U = \sqrt{2/3N}$. For $N = 10^{20}$ this is about $10^{-10}$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-energy-narrowing.svg' | relative_url }}" alt="Distributions of the energy per particle of an ideal gas in the canonical ensemble for 10, 100 and 1000 particles, all centred on 1.5 kT and becoming narrower as N increases">
  <figcaption>The distribution of the energy per particle of an ideal gas in the canonical ensemble. All are centred on $\tfrac32k_BT$, and the width shrinks as $1/\sqrt N$. For a macroscopic system the energy is, in practice, fixed.</figcaption>
</figure>

For a macroscopic system, then, the energy in the canonical ensemble is sharply defined, and a system at fixed temperature behaves just like an isolated system with energy $U$. The two ensembles give the same thermodynamics. This **equivalence of ensembles** means we can use whichever is more convenient for a given problem; usually that is the canonical ensemble.

The equivalence can fail in special situations. At a first-order phase transition, two phases coexist and the energy distribution in the canonical ensemble has two peaks, so its fluctuations are not small. In systems with long-range interactions, such as self-gravitating star clusters, entropy is not additive and the microcanonical ensemble can even show a negative heat capacity, which is impossible in the canonical ensemble. In such cases, the choice of ensemble must match the physical situation.

## Explore: from levels to thermodynamics

The demo computes $Z$, $U$, $C$ and $S$ for a few simple spectra, and shows how the populations of the levels change with temperature. Some things to look for:

- **Two levels.** The heat capacity has a peak (the Schottky anomaly) at $k_BT \approx 0.42\Delta$, where the upper level is starting to fill. At high temperature both levels are equally populated, $U \to \Delta/2$, and $C \to 0$: the system cannot absorb any more energy.
- **Degeneracy.** Make the upper level 3-fold degenerate. At high temperature the populations approach the ratio 1 : 3, not 1 : 1, and the peak of $C$ moves to a lower temperature and grows.
- **The harmonic oscillator.** $C$ rises to the classical value $k_B$ and stays there: an infinite ladder of levels can always take more energy. Compare the rise with the Einstein solid.
- **The rigid rotor.** $C$ overshoots the classical value slightly before settling at $k_B$, a well-known feature of the rotational heat capacity of molecules.
- In every case, $C$ is the variance of the energy divided by $k_BT^2$. Where the populations are changing fastest with temperature, the energy fluctuates most.

<div class="eq-demo" data-demo="canonical-levels"></div>

## Exercises

1. A system has two non-degenerate levels, $0$ and $\varepsilon$. Find $Z$, $U$, $F$, $S$ and $C_V$. Check that $S \to k_B\ln 2$ as $T \to \infty$ and $S \to 0$ as $T \to 0$.
2. Using the Gibbs formula, find the entropy of a system with three states of probabilities $\tfrac12$, $\tfrac13$ and $\tfrac16$.
3. Show that $C_V = \dfrac{\langle E^2\rangle - \langle E\rangle^2}{k_BT^2}$ for the two-level system of exercise 1 by computing both sides.
4. Show that $S = -\partial F/\partial T$ gives the same result as $S = U/T + k_B\ln Z$.
5. For $N$ classical harmonic oscillators in one dimension, $C_V = Nk_B$. Find the relative energy fluctuation $\sigma_E/U$.

<details markdown="1">
<summary>Answers</summary>

1. $Z = 1 + e^{-\beta\varepsilon}$, $U = \varepsilon/(e^{\beta\varepsilon} + 1)$, $F = -k_BT\ln(1 + e^{-\beta\varepsilon})$, $S = k_B\ln(1 + e^{-\beta\varepsilon}) + U/T$, $C_V = k_B(\beta\varepsilon)^2e^{\beta\varepsilon}/(e^{\beta\varepsilon}+1)^2$. As $T \to \infty$, $\beta \to 0$ and $S \to k_B\ln 2$; as $T \to 0$, both terms vanish.
2. $S = k_B\left(\tfrac12\ln 2 + \tfrac13\ln 3 + \tfrac16\ln 6\right) = k_B\left(\tfrac23\ln 2 + \tfrac12\ln 3\right) \approx 1.01\,k_B$.
3. $\langle E\rangle = \varepsilon p$ and $\langle E^2\rangle = \varepsilon^2p$ with $p = 1/(e^{\beta\varepsilon} + 1)$, so the variance is $\varepsilon^2p(1-p) = \varepsilon^2e^{\beta\varepsilon}/(e^{\beta\varepsilon}+1)^2$; dividing by $k_BT^2$ gives $C_V$.
4. $-\partial F/\partial T = k_B\ln Z + k_BT\,\partial\ln Z/\partial T$, and $\partial\ln Z/\partial T = (\partial\ln Z/\partial\beta)(-1/k_BT^2) = U/k_BT^2$.
5. $U = Nk_BT$, so $\sigma_E/U = \sqrt{k_BT^2\cdot Nk_B}/(Nk_BT) = 1/\sqrt N$.

</details>

<script src="{{ '/assets/js/demos-ensembles.js' | relative_url }}" defer></script>
