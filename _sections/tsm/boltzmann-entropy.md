---
title: Counting microstates and Boltzmann's entropy
layout: course-section
---

In the microcanonical ensemble every accessible microstate is equally likely. Everything else follows from **how many** there are. This section defines the count precisely, connects it to the entropy through Boltzmann's formula, and shows that the formula reproduces familiar thermodynamics.

## Counting classical microstates

For a quantum system, counting microstates is straightforward: count the energy eigenstates in the range of interest. For a classical system, positions and momenta vary continuously, and any region of phase space contains infinitely many points. To get a finite number, we divide phase space into cells and count the cells. Two microstates in the same cell are treated as the same.

It is convenient to define three related quantities.

**The number of microstates with energy up to $E$:**

$$
\Sigma(E, V, N) = \frac{1}{N!\,h^{3N}} \int_{H(q,p)\,\le\,E} d^{3N}q\, d^{3N}p .
$$

**The density of states,** the number of microstates per unit energy:

$$
g(E) = \frac{\partial \Sigma}{\partial E} .
$$

**The number of microstates in the energy shell** from $E$ to $E + \Delta E$:

$$
\Omega(E) = \Sigma(E + \Delta E) - \Sigma(E) \approx g(E)\,\Delta E .
$$

Two factors in $\Sigma$ need explaining.

- **$h^{3N}$.** Each pair $(q_i, p_i)$ is divided into cells of area $\Delta q\,\Delta p = h$. Classically the size of the cell is arbitrary; it only shifts the entropy by a constant. Quantum mechanics fixes it: the uncertainty principle means that states cannot be distinguished within an area of order $h$, and counting quantum states of, say, a harmonic oscillator gives exactly one state per area $h$ of phase space. With this choice, classical counting agrees with the high-temperature limit of quantum counting.
- **$1/N!$.** Classically, identical particles can still be labelled and followed, so swapping two of them gives a different point in phase space. But identical particles are truly indistinguishable, and permuting them does not produce a new state. Without the $1/N!$, every state would be counted $N!$ times. This factor was introduced by Gibbs, to resolve the paradox discussed in the section on the classical ideal gas; it makes the entropy extensive.

**Example: one free particle.** For a single particle in a box of volume $V$ with $H = p^2/2m$, the condition $H \le E$ means $\lvert\mathbf p\rvert \le \sqrt{2mE}$. The position integral gives $V$ and the momentum integral is the volume of a sphere:

$$
\Sigma(E) = \frac{V}{h^3}\cdot\frac{4\pi}{3}(2mE)^{3/2} .
$$

For $N$ particles, the momentum integral is the volume of a sphere in $3N$ dimensions; we do this calculation in the section on the ideal gas.

## For large systems, $\ln\Omega \approx \ln\Sigma$

For a large system, $\Sigma$ grows as a huge power of the energy, $\Sigma \propto E^{f}$, where $f$ is proportional to $N$ ($f = 3N/2$ for the ideal gas). Then

$$
g(E) = \frac{f\,\Sigma}{E}, \qquad \Omega = g\,\Delta E = \Sigma\,\frac{f\,\Delta E}{E},
$$

and so

$$
\ln \Omega = \ln \Sigma + \ln\!\left(\frac{f\,\Delta E}{E}\right) .
$$

The first term is proportional to $N$. The second is at most of order $\ln N$ (for any reasonable choice of $\Delta E$), which is utterly negligible next to $N$ when $N \sim 10^{23}$. So for a macroscopic system it does not matter whether we count the states in the shell or all the states below $E$, nor how thick the shell is.

This is a property of spaces with many dimensions: almost all the volume of a ball lies in a thin layer just inside its surface. The fraction of a $d$-dimensional ball within a distance $\delta R$ of its surface is $1 - (1 - \delta)^d$, which approaches 1 as $d$ grows, however small $\delta$ is.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-high-dim.svg' | relative_url }}" alt="Fraction of a ball's volume in its outer 1%, 5% and 20% shells against the number of dimensions; all three approach 1">
  <figcaption>The fraction of the volume of a $d$-dimensional ball that lies in a thin outer shell. In three dimensions the outer 1% of the radius holds 3% of the volume; in 200 dimensions it holds 87%. Phase space has $6N \sim 10^{24}$ dimensions.</figcaption>
</figure>

## Boltzmann's entropy

Boltzmann proposed that the entropy of a macrostate is determined by the number of its microstates:

$$
S = k_B \ln \Omega, \qquad \text{or equivalently} \qquad \Omega = e^{S/k_B} .
$$

This is the bridge between the microscopic and macroscopic descriptions. It is not derived; it is a hypothesis, justified by the fact that it reproduces thermodynamics in every case where it can be tested. Two properties make it the natural choice.

- **Additivity.** For two independent systems, every microstate of one can be combined with every microstate of the other, so $\Omega = \Omega_1\Omega_2$. Entropy, on the other hand, is additive: $S = S_1 + S_2$. The logarithm turns the product into a sum.
- **Maximum in equilibrium.** The second law says that an isolated system evolves to the macrostate of largest entropy. Boltzmann's formula reads this as: the system ends up in the macrostate with the **most microstates**. It is a matter of numbers. If every microstate is equally likely, a macrostate that has overwhelmingly more microstates than any other will be found overwhelmingly often.

### Example: a gas in two halves of a box

Consider $N$ molecules in a box, and take as the macrostate the number $n$ of molecules in the left half. A microstate specifies which half each molecule is in, so there are $2^N$ microstates in all, and the number with $n$ on the left is

$$
W(n) = \binom{N}{n} = \frac{N!}{n!\,(N-n)!} .
$$

The macrostate "all molecules on the left" has just one microstate, so its entropy is zero. The even split $n = N/2$ has the most. Using Stirling's approximation,

$$
\ln W(N/2) = \ln N! - 2\ln (N/2)! \approx N\ln N - N - 2\left(\tfrac{N}{2}\ln\tfrac{N}{2} - \tfrac{N}{2}\right) = N \ln 2 .
$$

So when a gas that was confined to the left half expands to fill the box, Boltzmann's formula gives

$$
\Delta S = k_B \ln W(N/2) - k_B\ln 1 = Nk_B \ln 2 .
$$

Compare thermodynamics. In the free expansion of an ideal gas from $V/2$ to $V$ the temperature does not change, and integrating $dS = (P/T)\,dV = Nk_B\,dV/V$ along a reversible isothermal path between the same states gives $\Delta S = Nk_B \ln 2$. The two agree. This agreement was one of the clues that led Boltzmann to his formula.

The simulation below follows a simple model of this process, the **Ehrenfest urn model**. At each step, one molecule chosen at random moves to the other half. Nothing in the rule favours the even split: each molecule is equally likely to be picked, wherever it is. Yet the system moves to $n \approx N/2$ and stays there, simply because there are far more ways to be near the even split.

<div class="eq-demo" data-demo="ehrenfest-urn"></div>

*How it works:* the model and what the charts show are explained on the page [Demo: the Ehrenfest urn]({% include section-url.html slug="demo-ehrenfest-urn" %}).

Things to notice:

- **Fluctuations.** At equilibrium, $n$ fluctuates about $N/2$ with standard deviation $\sqrt{N}/2$. As a fraction of $N/2$, this is $1/\sqrt{N}$: 30% for $N = 10$, 3% for $N = 1000$, and $3 \times 10^{-12}$ for $N = 10^{23}$. For a macroscopic system the entropy sits at its maximum, and the fluctuations are invisible.
- **Recurrence.** Nothing forbids a return to the initial state. The average time to return to any particular microstate is $2^N$ steps, so each extra molecule doubles it. For $N = 10$, all the molecules are back on one side (either one) about once every $2^9 \approx 500$ steps, and you can watch it happen. For $N = 100$ it is about $10^{30}$ steps; for a mole of gas, the number has more than $10^{22}$ digits. (In mechanics, the corresponding result is the **Poincaré recurrence theorem**.)
- **Irreversibility.** Newton's equations are unchanged if $t \to -t$, so why does a gas never gather itself back into one half? Not because it is forbidden, but because the macrostates with the gas spread out contain so overwhelmingly many more microstates. The arrow of time in thermodynamics is a statement about numbers.

## Thermal contact and temperature

Boltzmann's formula also gives the conditions for equilibrium. Consider two systems that can exchange energy through a fixed wall, but are otherwise isolated. The total energy $E_0 = E_1 + E_2$ is fixed. When system 1 has energy $E_1$, the number of microstates of the combined system is

$$
\Omega(E_1) = \Omega_1(E_1)\,\Omega_2(E_0 - E_1) .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-thermal-contact.svg' | relative_url }}" alt="Left: ln Omega1 rising and ln Omega2 falling with E1, and their sum with a maximum. Right: the product Omega1 Omega2 as a sharp peak, narrower for larger systems">
  <figcaption>Two ideal gases in thermal contact ($N_2 = 2N_1$). Left: $\ln\Omega_1$ increases with $E_1$ while $\ln\Omega_2$ decreases, and their sum has a maximum. Right: the number of microstates of the combined system is sharply peaked at the energy split where the temperatures are equal; the peak gets narrower as the systems get larger.</figcaption>
</figure>

$\Omega_1$ grows rapidly with $E_1$ and $\Omega_2$ falls rapidly, so their product has a sharp maximum. All microstates of the combined system are equally likely, so the most likely split of the energy is the one that maximises $\Omega$, or equivalently $\ln\Omega$:

$$
\frac{d}{dE_1}\Big[\ln\Omega_1(E_1) + \ln\Omega_2(E_0 - E_1)\Big]
= \frac{\partial \ln\Omega_1}{\partial E_1} - \frac{\partial \ln\Omega_2}{\partial E_2} = 0 .
$$

With $S = k_B\ln\Omega$ and the thermodynamic definition $1/T = (\partial S/\partial E)_{V,N}$, this is

$$
\frac{1}{T_1} = \frac{1}{T_2} .
$$

Two systems in thermal contact reach equilibrium when their temperatures are equal, exactly as thermodynamics requires. This is strong evidence for Boltzmann's formula. Since the peak is extremely sharp for large systems, the most likely split is, in practice, the only one ever observed.

The same argument works for the other variables:

- If the wall between the systems can **move** (and conduct heat), the volume can be shared as well, $V_1 + V_2 = V_0$. Maximising with respect to $V_1$ gives $(\partial S_1/\partial V_1) = (\partial S_2/\partial V_2)$, that is, $P_1/T_1 = P_2/T_2$. Together with $T_1 = T_2$, the **pressures** are equal.
- If the wall lets **particles** through, maximising with respect to $N_1$ gives $\mu_1/T_1 = \mu_2/T_2$, so the **chemical potentials** are equal.

(A movable wall that does *not* conduct heat is a famously subtle case, the "adiabatic piston": entropy maximisation alone does not then fix the final state, and the dynamics of the piston matter.)

## How to solve a microcanonical problem

1. **Identify the ensemble.** Check that the system is isolated: $E$, $V$ and $N$ are fixed.
2. **Count the microstates**, $\Omega(E, V, N)$. For a large system you may count $\Sigma$ instead. For a small system, count $\Omega$ exactly.
3. **Find the entropy**, $S = k_B\ln\Omega$, usually with Stirling's approximation $\ln N! \approx N\ln N - N$.
4. **Take derivatives** to find the other variables, using $dS = \dfrac{dE}{T} + \dfrac{P}{T}\,dV - \dfrac{\mu}{T}\,dN$:
   $$
   \frac{1}{T} = \left(\frac{\partial S}{\partial E}\right)_{V,N}, \qquad
   \frac{P}{T} = \left(\frac{\partial S}{\partial V}\right)_{E,N}, \qquad
   -\frac{\mu}{T} = \left(\frac{\partial S}{\partial N}\right)_{E,V} .
   $$
5. **Invert and differentiate.** These give $T$, $P$ and $\mu$ as functions of $E$, $V$, $N$. Inverting gives, for example, $E(T, V, N)$, from which the heat capacity $C_V = (\partial E/\partial T)_{V,N}$ and other response functions follow.

The next three sections work through this recipe for three important systems.

## Exercises

1. Show that for the harmonic oscillator with energy below $E$, $\Sigma(E) = E/\hbar\omega$ (with one cell per area $h$). Compare with the number of quantum states $E_n = (n + \tfrac12)\hbar\omega$ below $E$.
2. Use $\Sigma = \tfrac{V}{h^3}\tfrac{4\pi}{3}(2mE)^{3/2}$ to find the density of states $g(E)$ for a free particle in a box. Show that $g(E) \propto V\sqrt{E}$.
3. In the two-halves model with $N = 4$, list $W(n)$ for $n = 0, \dots, 4$. What fraction of the time does the gas spend with all molecules on one side (either one)?
4. For $N = 100$, find the probability that $n$ is within one standard deviation of $N/2$, and the probability that $n \le 30$.
5. Two systems have $\Omega_1 = A E_1^{3N_1/2}$ and $\Omega_2 = B E_2^{3N_2/2}$, with $E_1 + E_2 = E_0$. Find the most probable $E_1$ and show that the energy per particle is the same in both.
6. By how much does the entropy of 1 mol of gas change when it doubles its volume at constant temperature? By what factor does $\Omega$ change?

<details markdown="1">
<summary>Answers</summary>

1. The ellipse $H \le E$ has area $2\pi E/\omega$ (previous section), so $\Sigma = 2\pi E/h\omega = E/\hbar\omega$. Quantum states with $(n + \tfrac12)\hbar\omega \le E$ number about $E/\hbar\omega$ too: one state per area $h$.
2. $g = d\Sigma/dE = \dfrac{2\pi V}{h^3}(2m)^{3/2}\sqrt{E}$.
3. $W = 1, 4, 6, 4, 1$ out of 16. All on one side: $2/16 = 1/8$ of the time.
4. $\sigma = 5$, so $45 \le n \le 55$: $\sum_{n=45}^{55}\binom{100}{n}/2^{100} \approx 0.73$. And $P(n \le 30) \approx 4 \times 10^{-5}$.
5. Maximise $\tfrac32N_1\ln E_1 + \tfrac32N_2\ln(E_0 - E_1)$: $N_1/E_1 = N_2/E_2$, so $E_1 = E_0N_1/(N_1 + N_2)$, and $E_1/N_1 = E_2/N_2$ (both equal $\tfrac32k_BT$).
6. $\Delta S = R\ln 2 = 5.76$ J/K. $\Omega$ increases by a factor $e^{\Delta S/k_B} = 2^{N_A}$, that is, $2^{6 \times 10^{23}}$.

</details>

<script src="{{ '/assets/js/demos.js' | relative_url }}" defer></script>
