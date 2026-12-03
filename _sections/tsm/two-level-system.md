---
title: "Example: the two-level system and negative temperature"
layout: course-section
---

The simplest system with a nontrivial entropy is a collection of independent two-level systems. It appears in many contexts and in many exam questions, and it shows something new: a temperature that can be negative.

## The system

Each of $N$ atoms has two energy levels, $0$ and $\varepsilon$. A concrete example is a spin-$\tfrac12$ magnetic moment in a magnetic field: aligned with the field it has the lower energy, opposite to it the higher one. The atoms are far enough apart that they do not interact, and they sit at fixed positions (for example, in a crystal), so they can be told apart by where they are: they are **distinguishable**.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-two-level.svg' | relative_url }}" alt="Left: two energy levels with some atoms in each. Middle: entropy per atom against x, an arch with maximum ln 2 at x = 1/2. Right: temperature against x, rising to plus infinity at x = 1/2 and returning from minus infinity beyond it">
  <figcaption>Left: $N$ atoms, $n$ of them excited. Middle: the entropy per atom against $x = n/N = E/N\varepsilon$. Right: the temperature, from $1/T = \partial S/\partial E$. Beyond $x = \tfrac12$ the entropy decreases with energy and the temperature is negative.</figcaption>
</figure>

## Counting microstates

If the total energy is $E$, the number of excited atoms is fixed:

$$
n = \frac{E}{\varepsilon} .
$$

A microstate specifies which atoms are excited. The number of ways to choose $n$ excited atoms out of $N$ is

$$
\Omega(E) = \binom{N}{n} = \frac{N!}{n!\,(N-n)!} .
$$

Think of it this way: arranging the $N$ labelled atoms in all possible orders gives $N!$ arrangements, but permuting the $n$ excited atoms among themselves, or the $N - n$ unexcited ones among themselves, does not change which atoms are excited. So we divide by $n!$ and $(N - n)!$.

For example, with $N = 4$ and $E = 2\varepsilon$, there are $\binom42 = 6$ microstates: the excited pair can be $\{1,2\}$, $\{1,3\}$, $\{1,4\}$, $\{2,3\}$, $\{2,4\}$ or $\{3,4\}$. Moving an excited atom down and a ground-state atom up gives a different microstate with the same energy, and it is counted. Swapping two atoms that are both excited changes nothing, and it is not counted again.

## Entropy

With Stirling's approximation, assuming $N$, $n$ and $N - n$ are all large,

$$
\frac{S}{k_B} = \ln\Omega \approx N\ln N - n\ln n - (N-n)\ln(N-n) .
$$

To make the extensive character visible, write everything in terms of the fraction of excited atoms,

$$
x = \frac{n}{N} = \frac{E}{N\varepsilon} .
$$

Then (exercise 1)

$$
S = -Nk_B\left[x\ln x + (1-x)\ln(1-x)\right] .
$$

This is $N$ times a function of the intensive variable $x$, as an entropy should be. It is zero when all atoms are in the ground state ($x = 0$) or all are excited ($x = 1$), since then there is only one microstate. It is largest, $Nk_B\ln 2$, when half are excited: each atom is then equally likely to be in either state.

## Temperature

Since $E = N\varepsilon x$, the temperature is

$$
\frac{1}{T} = \frac{\partial S}{\partial E} = \frac{1}{N\varepsilon}\frac{\partial S}{\partial x}
= \frac{k_B}{\varepsilon}\ln\frac{1-x}{x} .
$$

Inverting, with $\beta = 1/k_BT$, gives $(1 - x)/x = e^{\beta\varepsilon}$, so

$$
x = \frac{1}{e^{\beta\varepsilon} + 1}, \qquad
E = \frac{N\varepsilon}{e^{\beta\varepsilon} + 1} .
$$

The fraction of excited atoms, which is also the probability that any one atom is excited, can be written

$$
P(\text{excited}) = \frac{e^{-\beta\varepsilon}}{1 + e^{-\beta\varepsilon}}, \qquad
P(\text{ground}) = \frac{1}{1 + e^{-\beta\varepsilon}} .
$$

The two probabilities are in the ratio $e^{-\beta\varepsilon}$: the **Boltzmann factor**. The common denominator $Z = 1 + e^{-\beta\varepsilon}$ is the **partition function** of one atom. We will derive this form in general in the canonical ensemble; here it emerged from counting alone. (The formula for $x$ looks like the Fermi–Dirac distribution with zero chemical potential. That is a coincidence of form: each atom here can hold "one excitation or none", much as each fermion state can hold one particle or none.)

**Limits.**

- At low temperature ($k_BT \ll \varepsilon$), $x \approx e^{-\varepsilon/k_BT}$: almost all atoms are in the ground state, and the few excitations are exponentially rare.
- At high temperature ($k_BT \gg \varepsilon$), $x \to \tfrac12$: the two levels are equally populated. However hot the system, no more than half the atoms can be excited **at positive temperature**.

## Heat capacity

Differentiating $E(T)$,

$$
C = \frac{dE}{dT} = Nk_B\,\frac{(\beta\varepsilon)^2\,e^{\beta\varepsilon}}{\left(e^{\beta\varepsilon} + 1\right)^2} .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-schottky.svg' | relative_url }}" alt="Left: energy per atom rising from zero to one half with temperature. Right: heat capacity with a single peak near kT = 0.42 epsilon, falling to zero at both low and high temperature">
  <figcaption>Energy and heat capacity of $N$ two-level systems. The heat capacity has a peak, called the **Schottky anomaly**, at $k_BT \approx 0.42\,\varepsilon$.</figcaption>
</figure>

The heat capacity vanishes at both ends. At low temperature, the energy needed to excite an atom is much more than $k_BT$, so heating hardly changes $E$. At high temperature, the levels are already equally populated and cannot absorb more energy. In between there is a peak, the **Schottky anomaly**, which is observed in many magnetic and paramagnetic solids. Its position measures the level spacing $\varepsilon$.

## Negative temperature

Look again at the entropy curve. For $x > \tfrac12$, adding energy *decreases* the entropy, because there are fewer ways to arrange the atoms when most of them are excited. So $\partial S/\partial E < 0$, and the temperature is **negative**.

Following the temperature as the energy increases from zero: $T$ rises from $0^+$ to $+\infty$ at $x = \tfrac12$, jumps to $-\infty$, and then rises from $-\infty$ to $0^-$ as $x \to 1$. In terms of $\beta = 1/k_BT$, the variation is smooth: $\beta$ decreases steadily from $+\infty$ through $0$ to $-\infty$. Negative temperatures are **hotter** than all positive ones: if a negative-temperature system touches an ordinary one, energy flows from the negative-temperature system.

Two conditions make negative temperatures possible:

1. The energy of each part is **bounded above**. In an ordinary gas there is no maximum kinetic energy, the entropy increases with energy without limit, and $T$ is always positive.
2. The system is **well isolated** from systems that lack such a bound, such as the vibrations of the crystal lattice. Otherwise energy leaks out and the system cools to positive temperatures.

Nuclear spins in a crystal can satisfy both for seconds to minutes. In 1951 Purcell and Pound reversed the magnetic field on such a spin system faster than the spins could follow, putting most spins in the higher level. The spins then came to equilibrium among themselves at a negative temperature, before slowly giving their energy to the lattice.

A **population inversion**, with more atoms in an upper level than a lower one, is also what makes a laser work. There the inversion is maintained by continuously pumping energy in, so it is a steady state far from equilibrium, rather than an equilibrium state. Negative temperature here has nothing to do with the motion of particles. It describes how the population of the levels varies with energy: with $T < 0$, the Boltzmann factor $e^{-E/k_BT}$ *increases* with $E$, so higher levels are more populated.

## Exercises

1. Starting from $\ln\Omega \approx N\ln N - n\ln n - (N - n)\ln(N - n)$, derive $S = -Nk_B[x\ln x + (1 - x)\ln(1-x)]$.
2. For $N = 4$ and $E = 2\varepsilon$, the formula gives $\Omega = 6$. Compute $S/k_B$ exactly and from the Stirling formula. Why do they differ?
3. Find the temperature at which 10% of the atoms are excited, in units of $\varepsilon/k_B$.
4. Show that $C \approx Nk_B(\varepsilon/k_BT)^2e^{-\varepsilon/k_BT}$ at low temperature and $C \approx \tfrac14Nk_B(\varepsilon/k_BT)^2$ at high temperature.
5. Find the position of the Schottky peak by solving $dC/dT = 0$ numerically. (Answer: $k_BT \approx 0.417\,\varepsilon$.)
6. A system of $N$ spins with energies $\pm\mu B$ (instead of $0$ and $\varepsilon$) has total energy $E$. Show that $E = -N\mu B\tanh(\mu B/k_BT)$ and that the magnetisation is $M = N\mu\tanh(\mu B/k_BT)$.
7. Two two-level systems, one at $T = -100$ K and one at $T = +100$ K, are brought into contact. Which way does energy flow?

<details markdown="1">
<summary>Answers</summary>

1. Write $n = xN$, $N - n = (1-x)N$. Then $n\ln n = xN(\ln x + \ln N)$ and $(N-n)\ln(N-n) = (1-x)N(\ln(1-x) + \ln N)$. The $N\ln N$ terms cancel, leaving $-N[x\ln x + (1-x)\ln(1-x)]$.
2. Exactly, $\ln 6 = 1.79$. Stirling gives $4\ln 2 = 2.77$. Stirling's approximation needs large numbers; with $N = 4$ it is poor.
3. $k_BT/\varepsilon = 1/\ln[(1 - x)/x] = 1/\ln 9 = 0.455$.
4. With $y = \beta\varepsilon$: for large $y$, $e^y/(e^y + 1)^2 \approx e^{-y}$; for small $y$, $(e^y + 1)^2 \approx 4$ and $e^y \approx 1$.
5. Setting $u = \beta\varepsilon$, the condition is $u\tanh(u/2) = 2$, with solution $u \approx 2.40$, so $k_BT \approx 0.417\varepsilon$.
6. Shifting all energies by a constant does not change the counting: with levels $-\mu B$ and $+\mu B$, $\varepsilon = 2\mu B$ and $E = -N\mu B + N\varepsilon x$. Using $x = 1/(e^{2\beta\mu B} + 1)$ gives $E = -N\mu B\tanh(\beta\mu B)$. Each up-spin (along $B$) contributes $+\mu$ and each down-spin $-\mu$, so $M = -E/B$.
7. From the negative-temperature system to the positive one. In terms of $\beta$: energy flows from the system with smaller $\beta$ to the one with larger $\beta$, and $\beta = -1/(100k_B) < +1/(100k_B)$.

</details>
