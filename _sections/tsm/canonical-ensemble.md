---
title: The Boltzmann distribution and the partition function
layout: course-section
---

Most systems are not isolated. A cup of coffee, a gas in a cylinder, a crystal on a laboratory bench all exchange energy with their surroundings, and what is fixed is not their energy but their **temperature**. The ensemble that describes them is the **canonical ensemble**. In this section we derive its probability distribution from the microcanonical one.

## A system in contact with a reservoir

Consider a small system in thermal contact with a much larger **reservoir** (or heat bath). They can exchange energy, but not volume or particles. The reservoir is so large that, however much energy it gives to or takes from the system, its temperature $T$ does not change.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-reservoir.svg' | relative_url }}" alt="A small box of particles inside a much larger region labelled reservoir, with a double arrow showing energy exchange">
  <figcaption>A small system exchanging energy with a large reservoir at temperature $T$. The system alone is not isolated, but system and reservoir together are.</figcaption>
</figure>

Label a microstate of the system by $m_s$ and one of the reservoir by $m_R$, with energies $E_s$ and $E_R$. The system's energy is not fixed: it fluctuates as energy flows back and forth. But the **system and reservoir together are isolated**, with fixed total energy

$$
E_0 = E_s + E_R .
$$

So the combined system belongs to the microcanonical ensemble, and every one of its accessible microstates has the same probability:

$$
P(m_s, m_R) = \frac{1}{\Omega_{\text{total}}(E_0)} .
$$

## The probability of a system microstate

We want the probability that the system is in a particular microstate $m_s$, whatever the reservoir is doing. This is a **marginal** probability (see the section on joint, marginal and conditional probabilities): we sum the joint probability over all microstates of the reservoir that are compatible with $m_s$. Since the total energy is fixed, these are the microstates with energy $E_R = E_0 - E_s$:

$$
P(m_s) = \sum_{m_R:\ E_R = E_0 - E_s} \frac{1}{\Omega_{\text{total}}} = \frac{\Omega_R(E_0 - E_s)}{\Omega_{\text{total}}} .
$$

The probability of a system microstate is proportional to the number of ways the **reservoir** can arrange itself with the energy that is left over. The more energy the system takes, the less is left for the reservoir, and the fewer microstates the reservoir has.

Now use Boltzmann's formula in the form $\Omega = e^{S/k_B}$:

$$
P(m_s) \propto \Omega_R(E_0 - E_s) = \exp\!\left[\frac{S_R(E_0 - E_s)}{k_B}\right] .
$$

Since the reservoir is very large, $E_s \ll E_0$, and we can expand its entropy in a Taylor series:

$$
S_R(E_0 - E_s) = S_R(E_0) - E_s\,\frac{\partial S_R}{\partial E_R} + \frac{E_s^2}{2}\,\frac{\partial^2 S_R}{\partial E_R^2} - \cdots
$$

The first derivative is $1/T$, the inverse temperature of the reservoir. The second derivative is $\partial(1/T)/\partial E_R = -1/(T^2C_R)$, where $C_R$ is the heat capacity of the reservoir. This is enormous for a large reservoir, so the second-order term, and all higher ones, are negligible. (Physically: the reservoir's temperature does not change when it gives energy to the system.) Therefore

$$
P(m_s) \propto e^{S_R(E_0)/k_B}\,e^{-E_s/k_BT} \propto e^{-E_s/k_BT} .
$$

## The Boltzmann distribution

Writing $\beta = 1/k_BT$, and fixing the constant by normalisation,

$$
\boxed{\;P(m_s) = \frac{e^{-\beta E_s}}{Z}, \qquad Z = \sum_{m_s} e^{-\beta E_s} .\;}
$$

This is the **Boltzmann distribution** (or canonical distribution). The factor $e^{-\beta E}$ is the **Boltzmann factor**, and the normalising sum $Z$ is the **partition function**. The name comes from the German *Zustandssumme*, "sum over states"; $Z$ describes how the probability is partitioned among the states.

Several features are worth noting.

- **The temperature enters only through the reservoir.** Nothing about the reservoir appears in the result except its temperature. This is why the canonical ensemble is described by $T$, $V$ and $N$.
- **Lower-energy states are more likely.** Every microstate of the system with the same energy has the same probability, as in the microcanonical ensemble, but now states with higher energy are exponentially suppressed. The scale is set by $k_BT$: states with $E_s - E_{\text{ground}} \ll k_BT$ are about as likely as the ground state, and states with $E_s - E_{\text{ground}} \gg k_BT$ are almost never occupied.
- **Ratios of probabilities are simple.** For two microstates, $P_1/P_2 = e^{-(E_1 - E_2)/k_BT}$. The partition function cancels.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-populations.svg' | relative_url }}" alt="Bar charts of the probabilities of eight equally spaced levels at three temperatures: almost all in the ground state at low temperature, a falling exponential at moderate temperature, and equal populations at infinite temperature">
  <figcaption>Probabilities of equally spaced non-degenerate levels at three temperatures. At low temperature the system is almost always in its ground state. As $T$ increases, higher levels become populated. In the limit $T \to \infty$ every state is equally likely.</figcaption>
</figure>

### Seeing the Boltzmann distribution emerge

The derivation can be watched in a simulation. Take an Einstein solid of $N$ oscillators (see the section on the Einstein solid) sharing a fixed number of quanta, with the same random exchange of quanta as in that section's demo. The whole solid is isolated and microcanonical. Now single out **one** oscillator as "the system". The other $N - 1$ oscillators are its reservoir.

The probability that the chosen oscillator holds $n$ quanta is proportional to the number of ways the reservoir can hold the rest, $\Omega_R(q - n)$, exactly as in the derivation above. For a large reservoir this becomes the Boltzmann distribution, $P(n) = (1 - x)x^n$ with $x = e^{-\hbar\omega/k_BT}$: a geometric distribution, a straight line on a logarithmic scale.

- The orange dots record how often the chosen oscillator has had $n$ quanta. The blue bars use every oscillator at once (they are all equivalent), so they converge much faster.
- Start with all the quanta in a single oscillator. Even from this very unequal start, the distribution relaxes to the exponential: no oscillator "knows" about temperature, but counting does the work.
- With fewer quanta per oscillator, the temperature is lower and the distribution falls faster; with more, it is flatter.

<div class="eq-demo" data-demo="boltzmann-exchange"></div>

### Energy levels and degeneracy

Often we want the probability of an **energy** rather than of a particular microstate. If $g(E)$ microstates have energy $E$, each with the same probability, then

$$
P(E) = \frac{g(E)\,e^{-\beta E}}{Z}, \qquad Z = \sum_{E} g(E)\,e^{-\beta E} .
$$

The partition function can be written either as a sum over microstates or as a sum over energy levels weighted by their degeneracies. Take care not to mix the two.

For a large system, $g(E)$ increases extremely rapidly with $E$ (as a power $E^f$ with $f \propto N$), while $e^{-\beta E}$ decreases rapidly. Their product is sharply peaked. So although the energy of a system in the canonical ensemble can fluctuate, for a large system it almost always lies very close to one value. We will make this precise in the next section.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-energy-peak.svg' | relative_url }}" alt="Three panels: a rapidly rising density of states, a rapidly falling exponential, and their product, a narrow peak">
  <figcaption>The probability of finding the system with energy $E$ is the number of states at that energy times the Boltzmann factor. For a large system the product is a narrow peak at the mean energy $U$.</figcaption>
</figure>

### Classical systems

For a classical system, the sum over microstates becomes an integral over phase space, with the same cell size $h$ and the same factor $1/N!$ for identical particles as in the microcanonical ensemble:

$$
Z = \frac{1}{N!\,h^{3N}}\int e^{-\beta H(q,p)}\,d^{3N}q\,d^{3N}p ,
$$

and the probability density in phase space is $\rho(q, p) \propto e^{-\beta H(q,p)}$. This is a function of $H$ alone, so by Liouville's theorem it is a valid equilibrium distribution.

## The partition function and the free energy

The partition function is much more than a normalisation constant. As we show in the next section, it is related to the Helmholtz free energy $F = U - TS$ by

$$
Z = e^{-\beta F}, \qquad F = -k_BT\ln Z .
$$

Since $F(T, V, N)$ is the thermodynamic potential whose natural variables are exactly those fixed in the canonical ensemble, **all of the thermodynamics follows from $Z$**. With this relation, the Boltzmann distribution can also be written

$$
P(m_s) = e^{\beta(F - E_s)} .
$$

Comparing the two ensembles:

| | Microcanonical | Canonical |
| --- | --- | --- |
| Fixed | $E$, $V$, $N$ | $T$, $V$, $N$ |
| Probability of a microstate | $1/\Omega$ (if accessible) | $e^{-\beta E_s}/Z$ |
| Central quantity | $\Omega(E, V, N)$ | $Z(T, V, N)$ |
| Link to thermodynamics | $S = k_B\ln\Omega$ | $F = -k_BT\ln Z$ |

In the microcanonical ensemble we had to count states with a fixed total energy, which is often awkward. In the canonical ensemble the sum over states is unrestricted, and for independent particles it factorises. This makes the canonical ensemble the workhorse of statistical mechanics.

## Exercises

1. A system has three non-degenerate levels with energies $0$, $\varepsilon$ and $2\varepsilon$. Write its partition function and find the probability of each level at $k_BT = \varepsilon$.
2. Show that adding a constant $E_c$ to all energies multiplies $Z$ by $e^{-\beta E_c}$ but does not change any probability. What happens to $F$?
3. A level at energy $\varepsilon$ is three-fold degenerate, and the ground level at $0$ is non-degenerate. At what temperature are the two levels equally populated (as levels, not as individual states)?
4. In the derivation, we neglected the second-order term $-E_s^2/(2T^2C_R)$ in the exponent, divided by $k_B$. Estimate it for a system with $E_s \sim 10^{-20}$ J in contact with a reservoir of 1 kg of water at 300 K ($C_R \approx 4200$ J/K).
5. Show that at high temperature ($\beta \to 0$) all microstates become equally likely, and at low temperature ($\beta \to \infty$) only the ground state(s) are occupied.

<details markdown="1">
<summary>Answers</summary>

1. $Z = 1 + e^{-1} + e^{-2} = 1.503$; the probabilities are $0.665$, $0.245$, $0.090$.
2. $Z \to Ze^{-\beta E_c}$; the factor cancels in $e^{-\beta E_s}/Z$. $F \to F + E_c$: the free energy shifts by the constant, which has no physical effect.
3. $P(\varepsilon)/P(0) = 3e^{-\beta\varepsilon} = 1$ when $k_BT = \varepsilon/\ln 3 = 0.91\varepsilon$.
4. $E_s^2/(2k_BT^2C_R) = 10^{-40}/(2 \times 1.38 \times 10^{-23} \times 9 \times 10^4 \times 4200) \approx 10^{-26}$: utterly negligible.
5. As $\beta \to 0$, every factor $e^{-\beta E_s} \to 1$, so $P = 1/(\text{number of states})$. As $\beta \to \infty$, the ratio $P(m_s)/P(\text{ground}) = e^{-\beta(E_s - E_0)} \to 0$ for every excited state.

</details>

<script src="{{ '/assets/js/demos-ensembles.js' | relative_url }}" defer></script>
