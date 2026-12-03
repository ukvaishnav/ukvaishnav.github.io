---
title: "Worked examples: the canonical ensemble"
layout: course-section
---

These examples, several from NET, GATE and TIFR papers, show the canonical recipe at work: find the states and their energies, calculate $Z$, and differentiate. Try each before reading the solution.

## 1. Two particles, two levels

**Problem (NET).** Two classical particles in contact with a heat bath at temperature $T$ can each occupy the energy levels $0$ and $\varepsilon$. Find the partition function.

**Solution, by listing states.** "Classical" means the particles are distinguishable; call them A and B. The microstates are:

| A | B | Energy | |
| --- | --- | --- | --- |
| 0 | 0 | $0$ | 1 state |
| $\varepsilon$ | 0 | $\varepsilon$ | 2 states |
| 0 | $\varepsilon$ | $\varepsilon$ | |
| $\varepsilon$ | $\varepsilon$ | $2\varepsilon$ | 1 state |

So $Z = 1 + 2e^{-\beta\varepsilon} + e^{-2\beta\varepsilon}$.

**Solution, by factorisation.** The particles do not interact, so $Z = z_1^2$ with $z_1 = 1 + e^{-\beta\varepsilon}$. Expanding $(1 + e^{-\beta\varepsilon})^2$ gives the same result, and the factor 2 appears automatically. There is no $1/2!$: the particles are not said to form a gas, and they are distinguishable.

## 2. Classical particles, bosons and fermions

**Problem.** Three particles occupy four non-degenerate levels with energies $0$, $\varepsilon$, $2\varepsilon$ and $3\varepsilon$. Find the partition function if the particles are (a) classical (distinguishable), (b) identical bosons, (c) identical fermions. Ignore spin. Write $y = e^{-\beta\varepsilon}$.

**(a) Classical.** The particles do not interact, so

$$
Z_{\text{cl}} = z_1^3 = \left(1 + y + y^2 + y^3\right)^3 ,
$$

a polynomial of degree 9 in $y$, with $4^3 = 64$ states in all.

**(b) Bosons.** Identical bosons cannot be labelled, so a state is specified only by how many particles are in each level, and any number may share a level. We list the possibilities by total energy. For example, energy $2\varepsilon$ can be made as $(0, 0, 2)$ or $(0, 1, 1)$ (levels of the three particles, in any order), so its degeneracy is 2. Continuing:

| $E/\varepsilon$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| configurations | 000 | 001 | 002, 011 | 003, 012, 111 | 013, 022, 112 | 023, 113, 122 | 033, 123, 222 | 133, 223 | 233 | 333 |
| $g(E)$ | 1 | 1 | 2 | 3 | 3 | 3 | 3 | 2 | 1 | 1 |

$$
Z_{\text{B}} = 1 + y + 2y^2 + 3y^3 + 3y^4 + 3y^5 + 3y^6 + 2y^7 + y^8 + y^9 ,
$$

also of degree 9, with $\binom{6}{3} = 20$ states (the stars-and-bars count of 3 identical particles in 4 levels).

**(c) Fermions.** No two fermions may share a level, so we choose 3 of the 4 levels: $\binom43 = 4$ states, with energies $(0+1+2)\varepsilon = 3\varepsilon$ up to $6\varepsilon$:

$$
Z_{\text{F}} = y^3 + y^4 + y^5 + y^6 ,
$$

a polynomial of degree 6.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-three-particles.svg' | relative_url }}" alt="Three bar charts of degeneracy against energy for three particles in four levels: classical with 64 states peaked in the middle, bosons with 20 states, fermions with 4 states between 3 and 6">
  <figcaption>The number of states at each total energy for three particles in four levels. Classical particles have the most states, because exchanging labelled particles gives a new state. Bosons have fewer. Fermions, which cannot share levels, have only four, and none with energy below $3\varepsilon$.</figcaption>
</figure>

**A remark on $1/N!$.** For identical classical particles we would normally divide by $3! = 6$. Here that gives a "number of states" of $64/6$, not an integer, and neither the boson nor the fermion count. Dividing by $N!$ corrects exactly only for states in which every particle is in a different level. When the number of available levels is much larger than the number of particles, as in a dilute gas, such states dominate and $z_1^N/N!$ is an excellent approximation. Here, with 3 particles in 4 levels, it is not, and the quantum nature of the particles matters. This is the starting point of quantum statistics.

## 3. A single spin

**Problem.** A system has one particle with two states of energy $\pm\varepsilon$. Find its average energy and heat capacity.

**Solution.** $Z = e^{\beta\varepsilon} + e^{-\beta\varepsilon} = 2\cosh\beta\varepsilon$, so

$$
U = -\frac{\partial\ln Z}{\partial\beta} = -\varepsilon\tanh\beta\varepsilon, \qquad
C = \frac{dU}{dT} = k_B\,\frac{(\beta\varepsilon)^2}{\cosh^2\beta\varepsilon} .
$$

## 4. Heat capacity of spins at a given field

**Problem (NET).** $N$ non-interacting spins have $H = -\mu_0B\sum_iS_i^z$ with $S_i^z = \pm1$. If $e^{\beta\mu_0B} = 2$, find the heat capacity per spin.

**Solution.** This is example 3 with $\varepsilon = \mu_0B$, so $c = k_Bx^2/\cosh^2x$ with $x = \beta\mu_0B = \ln 2$. Then $\cosh x = \tfrac12(2 + \tfrac12) = \tfrac54$, and

$$
c = k_B(\ln 2)^2\cdot\frac{16}{25} = \frac{16}{25}\,k_B(\ln 2)^2 .
$$

## 5. Degenerate levels at high temperature

**Problem.** A particle has a doubly degenerate level at $E = 0$ and a triply degenerate level at $E = \varepsilon$. If $\beta\varepsilon \ll 1$, what is its average energy?

**Solution.** Rather than calculating $Z$ and expanding, note that when $\beta\varepsilon \to 0$ every Boltzmann factor approaches 1, so all **states** (not levels) become equally likely. There are 5 states, 3 of them with energy $\varepsilon$, so

$$
\langle E\rangle \approx \frac35\,\varepsilon .
$$

(Check: $\langle E\rangle = 3\varepsilon e^{-\beta\varepsilon}/(2 + 3e^{-\beta\varepsilon}) \to 3\varepsilon/5$.)

## 6. Ultra-relativistic gas

**Problem.** Find the partition function of an ideal gas of $N$ ultra-relativistic particles ($\varepsilon = pc$) in a volume $V$ at temperature $T$, and its energy.

**Solution.**

$$
z_1 = \frac{V}{h^3}\int_0^\infty 4\pi p^2e^{-\beta pc}\,dp = \frac{4\pi V}{(\beta hc)^3}\int_0^\infty t^2e^{-t}\,dt = \frac{8\pi V}{(\beta hc)^3},
$$

using $\int_0^\infty t^2e^{-t}dt = \Gamma(3) = 2$. Then $Z = z_1^N/N!$, $\ln Z = -3N\ln\beta + \cdots$, and $U = 3Nk_BT$, twice the non-relativistic value. This agrees with the microcanonical result.

## 7. A Hamiltonian given as a matrix

**Problem (NET).** A system has the Hamiltonian $H = \begin{pmatrix}\gamma & \delta \\ \delta & -\gamma\end{pmatrix}$. Find $Z$.

**Solution.** The partition function is $Z = \operatorname{Tr}e^{-\beta H} = \sum_i e^{-\beta E_i}$, where $E_i$ are the **eigenvalues** of $H$. A $2 \times 2$ matrix with trace $\tau$ and determinant $\Delta$ has eigenvalues $\tfrac{\tau}{2} \pm \sqrt{\tfrac{\tau^2}{4} - \Delta}$. Here $\tau = 0$ and $\Delta = -(\gamma^2 + \delta^2)$, so $E = \pm\sqrt{\gamma^2 + \delta^2}$ and

$$
Z = 2\cosh\!\left(\beta\sqrt{\gamma^2 + \delta^2}\right) .
$$

**Try this.** $H = \begin{pmatrix}10\varepsilon & 0 & 0 \\ 0 & 5\varepsilon & 3\varepsilon \\ 0 & 3\varepsilon & 5\varepsilon\end{pmatrix}$. The matrix is block diagonal: one eigenvalue is $10\varepsilon$, and the $2 \times 2$ block has eigenvalues $5\varepsilon \pm 3\varepsilon$. So $Z = e^{-10\beta\varepsilon} + e^{-8\beta\varepsilon} + e^{-2\beta\varepsilon}$.

## 8. A molecular zipper

**Problem.** A zipper (a simple model of a DNA molecule) has $N$ links. Each link is either closed, with energy 0, or open, with energy $\varepsilon$. The zipper can only open from the left: link $s$ can be open only if links $1, \dots, s-1$ are all open. Find the partition function and the average number of open links.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-zipper.svg' | relative_url }}" alt="Two strands joined by links; the first four links on the left are open and the strands are separated there, the remaining links are closed">
  <figcaption>A zipper with its first $n = 4$ links open. Because links open only in order from the left, the state is fully specified by $n$.</figcaption>
</figure>

**Solution.** The links are not independent, so $Z$ does not factorise into a product over links. Instead, notice that the state of the whole zipper is specified by one number: the number $n$ of open links, from $0$ to $N$. Each value of $n$ is one state, with energy $n\varepsilon$. So

$$
Z = \sum_{n=0}^{N}e^{-n\beta\varepsilon} = \frac{1 - e^{-(N+1)\beta\varepsilon}}{1 - e^{-\beta\varepsilon}} .
$$

The average number of open links is

$$
\langle n\rangle = \sum_n n\,\frac{e^{-n\beta\varepsilon}}{Z} = -\frac{\partial\ln Z}{\partial(\beta\varepsilon)} .
$$

At low temperature ($\varepsilon \gg k_BT$), $Z \approx 1 + e^{-\beta\varepsilon}$ and $\langle n\rangle \approx e^{-\beta\varepsilon}$: the zipper is almost always closed. Compare $N$ independent links, which would give $\langle n\rangle \approx Ne^{-\beta\varepsilon}$. Opening the zipper is much harder because the links must open in sequence.

## Exercises

1. For problem 2, find the average energy of the three fermions at very high temperature, and at $T = 0$.
2. For problem 1, write the partition function if the two particles are (a) identical bosons, (b) identical fermions.
3. Find the average energy for problem 5 exactly, and its first correction for small $\beta\varepsilon$.
4. Show that for the zipper, $\langle n\rangle = \dfrac{1}{e^{\beta\varepsilon} - 1} - \dfrac{N+1}{e^{(N+1)\beta\varepsilon} - 1}$.

<details markdown="1">
<summary>Answers</summary>

1. At high temperature all 4 states are equally likely: $\langle E\rangle = (3 + 4 + 5 + 6)\varepsilon/4 = 4.5\varepsilon$. At $T = 0$: the ground state, $3\varepsilon$.
2. (a) Bosons: states (0,0), (0,$\varepsilon$), ($\varepsilon$,$\varepsilon$), so $Z = 1 + e^{-\beta\varepsilon} + e^{-2\beta\varepsilon}$. (b) Fermions: only one state, $Z = e^{-\beta\varepsilon}$.
3. $\langle E\rangle = \dfrac{3\varepsilon e^{-\beta\varepsilon}}{2 + 3e^{-\beta\varepsilon}}$. Expanding, $\langle E\rangle \approx \tfrac35\varepsilon\left(1 - \tfrac25\beta\varepsilon\right)$.
4. $\ln Z = \ln(1 - e^{-(N+1)y}) - \ln(1 - e^{-y})$ with $y = \beta\varepsilon$; differentiate with respect to $y$ and change sign.

</details>
