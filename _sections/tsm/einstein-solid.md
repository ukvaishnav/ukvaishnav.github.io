---
title: "Example: the Einstein solid"
layout: course-section
---

Our third example is a model of a crystal, in which each atom vibrates about its lattice site. Treating the vibrations quantum mechanically, Einstein explained in 1907 why the heat capacity of solids falls at low temperature. Counting the microstates needs a new technique: distributing **identical** quanta of energy.

## The heat capacity of solids

In 1819, Dulong and Petit observed that many solids have nearly the same molar heat capacity at room temperature, about $3R \approx 25$ J/(mol K). Classical statistical mechanics explains this. Each atom oscillates about its site in three directions; each direction is a harmonic oscillator with two quadratic terms in its energy, $p^2/2m$ and $\tfrac12m\omega^2q^2$. By equipartition, each oscillator has average energy $k_BT$, so

$$
E = 3Nk_BT, \qquad C_V = 3Nk_B = 3R \text{ per mole} .
$$

But at low temperatures, the heat capacity of every solid falls towards zero, which classical physics cannot explain. Einstein applied Planck's quantum hypothesis, that an oscillator of angular frequency $\omega$ can have only the energies

$$
\varepsilon_n = \left(n + \tfrac12\right)\hbar\omega, \qquad n = 0, 1, 2, \dots
$$

(Planck had used $n\hbar\omega$; the zero-point energy $\tfrac12\hbar\omega$ comes from later quantum mechanics and just shifts the energy by a constant.)

## The model

The **Einstein solid** consists of $N$ independent quantum oscillators, all with the same frequency $\omega$. (A crystal of $N_{\text{atoms}}$ atoms has $N = 3N_{\text{atoms}}$ of them.) The oscillators are attached to definite lattice sites, so they are distinguishable. If oscillator $j$ is in level $n_j$, the total energy is

$$
E = \sum_{j=1}^N\left(n_j + \tfrac12\right)\hbar\omega = \left(M + \tfrac{N}{2}\right)\hbar\omega,
\qquad M = \sum_{j=1}^N n_j .
$$

So fixing the energy fixes the total number $M$ of **quanta** of energy $\hbar\omega$. A microstate is a way of sharing these $M$ quanta among the $N$ oscillators.

## Counting microstates

The quanta are not objects that can be labelled; a quantum of energy in oscillator 3 is just "one more unit of energy in oscillator 3". So we must count from the start with **identical** quanta, using the stars-and-bars method from the section on permutations and combinations.

Represent a microstate by a row of $M$ quanta (circles) and $N - 1$ walls separating the oscillators. The number of circles before the first wall is $n_1$, between the first and second walls $n_2$, and so on.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-einstein-quanta.svg' | relative_url }}" alt="A row of five circles separated by four bars into groups of 2, 3, 0, 0 and 0">
  <figcaption>The microstate $(n_1, \dots, n_5) = (2, 3, 0, 0, 0)$ of five oscillators sharing five quanta. Every arrangement of the circles and walls is a different microstate, and every microstate is one arrangement.</figcaption>
</figure>

The row has $M + N - 1$ places. Arranging all of them in order gives $(M + N - 1)!$ arrangements, but permuting the quanta among themselves, or the walls among themselves, gives the same picture. So

$$
\Omega(M, N) = \frac{(M + N - 1)!}{M!\,(N-1)!} = \binom{M + N - 1}{M} .
$$

For example, 5 quanta among 5 oscillators can be arranged in $\binom{9}{5} = 126$ ways.

## Entropy and temperature

For $M, N \gg 1$ we can replace $N - 1$ by $N$ and use Stirling's approximation. The $-M - N$ terms cancel, leaving

$$
\frac{S}{k_B} = \ln\Omega \approx (M + N)\ln(M + N) - M\ln M - N\ln N .
$$

Since $dE = \hbar\omega\,dM$ at fixed $N$,

$$
\frac{1}{T} = \frac{\partial S}{\partial E} = \frac{1}{\hbar\omega}\frac{\partial S}{\partial M}
= \frac{k_B}{\hbar\omega}\ln\frac{M + N}{M} = \frac{k_B}{\hbar\omega}\ln\left(1 + \frac{N}{M}\right) .
$$

Inverting, with $\beta = 1/k_BT$, gives the average number of quanta per oscillator:

$$
\langle n \rangle = \frac{M}{N} = \frac{1}{e^{\beta\hbar\omega} - 1} .
$$

The energy is

$$
E = N\hbar\omega\left(\frac12 + \frac{1}{e^{\beta\hbar\omega} - 1}\right) .
$$

**Limits.**

- At high temperature, $k_BT \gg \hbar\omega$, use $e^{x} - 1 \approx x + x^2/2$: then $\langle n\rangle \approx k_BT/\hbar\omega - \tfrac12$, and $E \approx Nk_BT$. This is the classical result: each oscillator has energy $k_BT$.
- At low temperature, $k_BT \ll \hbar\omega$, $\langle n\rangle \approx e^{-\hbar\omega/k_BT}$: the oscillators are almost all in their ground states, and $E \approx \tfrac12N\hbar\omega$, the zero-point energy.

## Heat capacity

Differentiating $E$ with respect to $T$, with $x = \hbar\omega/k_BT$,

$$
C = Nk_B\,\frac{x^2e^x}{\left(e^x - 1\right)^2} .
$$

For a crystal of $N_{\text{atoms}}$ atoms, replace $N$ by $3N_{\text{atoms}}$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-einstein-solid.svg' | relative_url }}" alt="The Einstein heat capacity rising from zero at low temperature to the classical value 3NkB at high temperature">
  <figcaption>Heat capacity of the Einstein solid. At high temperature it approaches the classical Dulong–Petit value; at low temperature it falls to zero, because the oscillators cannot absorb energy in amounts smaller than $\hbar\omega$.</figcaption>
</figure>

The physical reason for the fall is that energy can be added to an oscillator only in units of $\hbar\omega$. When $k_BT \ll \hbar\omega$, the thermal energy available is too small to excite oscillators, so heating the solid hardly changes its energy. The scale is set by the **Einstein temperature** $\Theta_E = \hbar\omega/k_B$, typically a few hundred kelvin. Solids such as diamond, with stiff bonds and light atoms, have high $\Theta_E$; this is why diamond's heat capacity at room temperature is well below $3R$, one of the anomalies Einstein set out to explain.

The model captures the main effect, but not the details. At low temperature it predicts $C \propto x^2e^{-x}$, which falls exponentially, whereas experiments find $C \propto T^3$. The reason is that a real crystal has a whole spectrum of vibration frequencies, and the low-frequency modes (long-wavelength sound waves) are still excited at low temperature. Debye's model, which includes these, is discussed in the chapter on the ideal Bose gas: see [Phonons: the Debye model]({% include section-url.html slug="debye-model" %}).

## Two solids in thermal contact

The Einstein solid makes it easy to see, by direct simulation, the argument of the section on Boltzmann's entropy: two systems that can exchange energy settle into the macrostate with the most microstates, and that is the state in which their temperatures are equal.

Take two Einstein solids, A with $N_A$ oscillators and B with $N_B$, sharing $q$ quanta in all. If A holds $q_A$ of them, the number of microstates of the combined system is

$$
\Omega_A(q_A)\,\Omega_B(q - q_A) = \binom{q_A + N_A - 1}{q_A}\binom{q - q_A + N_B - 1}{q - q_A} .
$$

In the demo, energy moves one quantum at a time: pick two oscillators at random, anywhere in A or B, and move a quantum from the first to the second (if the first has one). A move and its reverse are equally likely, so in the long run every microstate of the combined system is visited equally often, which is the microcanonical postulate. The histogram therefore approaches $\Omega_A\Omega_B/\Omega_{\text{total}}$, a sharp peak at $q_A = qN_A/(N_A + N_B)$: the energy is shared in proportion to the number of oscillators.

The readout gives each solid's temperature from $1/T = \partial S/\partial E$, using the formula found above, $k_BT/\hbar\omega = 1/\ln(1 + N/q)$. Starting with all the energy in A, the two temperatures approach each other as the system moves to the peak. Things to try:

- **Fluctuations.** The width of the peak is a few per cent of $q$ for these sizes, and shrinks as $1/\sqrt N$ for larger solids. The total entropy $\ln(\Omega_A\Omega_B)$ ends up within a few units of $\ln\Omega_{\text{total}}$: the most probable macrostate accounts for nearly all of the microstates.
- **Unequal sizes.** With $N_B = 4N_A$, solid B ends up with four-fifths of the energy, and the same temperature.
- **Heat flows from hot to cold.** Start with all the energy in B. Energy flows to A until the temperatures match, never the other way, simply because that direction increases the number of microstates.

<div class="eq-demo" data-demo="einstein-contact"></div>

## A connection to Bose statistics

The average occupation $\langle n\rangle = 1/(e^{\beta\hbar\omega} - 1)$ has exactly the form of the **Bose–Einstein distribution**, $1/(e^{\beta(\varepsilon - \mu)} - 1)$, with chemical potential $\mu = 0$. This is not a coincidence. The quanta behave like identical particles, and any number of them can occupy the same oscillator; we counted them exactly as we will later count bosons. In a solid, these quanta are called **phonons**.

Why $\mu = 0$? The number of quanta is not conserved: heating the solid creates more of them, and nothing fixes $M$ independently of the energy. A conserved particle number is what gives rise to a chemical potential, so for phonons, and likewise for photons, $\mu = 0$. For bosons whose number is conserved, such as helium-4 atoms, $\mu$ is not zero: it is negative, and it approaches zero from below as the temperature falls towards Bose–Einstein condensation.

## Exercises

1. List all microstates of 3 quanta shared among 3 oscillators, and check that there are $\binom{5}{3} = 10$.
2. Two Einstein solids, each of 3 oscillators, share 6 quanta. For each split $(M_1, M_2)$, find $\Omega_1\Omega_2$. Which split is most probable, and with what probability?
3. Using the classical Hamiltonian $H = \sum_j\left(\frac{p_j^2}{2m} + \frac12m\omega^2q_j^2\right)$ for $N$ distinguishable one-dimensional oscillators, show that $\Sigma(E) = \dfrac{1}{N!}\left(\dfrac{E}{\hbar\omega}\right)^N$. Hence show $E = Nk_BT$. (The $1/N!$ here comes from the volume of a $2N$-dimensional ellipsoid, not from indistinguishability.)
4. Show that the high-temperature expansion of the Einstein heat capacity is $C \approx Nk_B\left(1 - \dfrac{x^2}{12}\right)$.
5. Diamond has $\Theta_E \approx 1300$ K. Estimate its molar heat capacity at 300 K, as a fraction of $3R$.
6. Show that the entropy of the Einstein solid can be written $S = Nk_B\left[(1 + \langle n\rangle)\ln(1 + \langle n\rangle) - \langle n\rangle\ln\langle n\rangle\right]$.

<details markdown="1">
<summary>Answers</summary>

1. (3,0,0), (0,3,0), (0,0,3); (2,1,0), (2,0,1), (1,2,0), (0,2,1), (1,0,2), (0,1,2); (1,1,1). That is 3 + 6 + 1 = 10.
2. $\Omega(M, 3) = \binom{M+2}{2}$: 1, 3, 6, 10, 15, 21, 28 for $M = 0, \dots, 6$. Products for $M_1 = 0, \dots, 6$: 28, 63, 90, 100, 90, 63, 28, total 462. The even split (3, 3) is the most probable, with probability $100/462 \approx 0.22$.
3. In the variables $u_j = p_j/\sqrt{2m}$ and $v_j = \sqrt{m/2}\,\omega q_j$, the region is a $2N$-dimensional ball of radius $\sqrt E$, with $d^Nq\,d^Np = (2/\omega)^N d^Nu\,d^Nv$. Its volume is $\pi^NE^N/N!$, so $\Sigma = (2\pi E/\omega h)^N/N! = (E/\hbar\omega)^N/N!$. Then $S = Nk_B\ln E + \cdots$ and $E = Nk_BT$.
4. Expand $x^2e^x/(e^x-1)^2 = (x/2)^2/\sinh^2(x/2) \approx 1 - x^2/12$.
5. $x = 1300/300 = 4.33$: $x^2e^x/(e^x - 1)^2 = 18.8 \times 76.2/75.2^2 \approx 0.25$. So $C \approx 0.25 \times 3R \approx 6$ J/(mol K), close to the measured value.
6. Write $M = N\langle n\rangle$ in $S/k_B = (M+N)\ln(M+N) - M\ln M - N\ln N$; the $\ln N$ terms cancel.

</details>

<script src="{{ '/assets/js/demos-ensembles.js' | relative_url }}" defer></script>
