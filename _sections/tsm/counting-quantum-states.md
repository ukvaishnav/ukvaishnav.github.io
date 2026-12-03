---
title: Identical particles and counting states
layout: course-section
---

So far, identical particles have been treated classically, with a factor $1/N!$ added by hand to account for their indistinguishability. This works only when the particles are spread thinly over many states. When particles crowd into the same states, at low temperature or high density, we need the correct quantum-mechanical counting. This chapter develops it, and derives the distributions that govern quantum gases.

## Bosons and fermions

In quantum mechanics, identical particles are truly indistinguishable: there is no way, even in principle, to label them and follow them. The state of two identical particles must therefore be unchanged, up to a sign, when they are exchanged. Nature uses both signs:

- **Bosons** (integer spin: photons, phonons, $^4$He atoms, ...) have wave functions that are **symmetric** under exchange: $\psi(x_2, x_1) = +\psi(x_1, x_2)$. Any number of bosons may occupy the same single-particle state.
- **Fermions** (half-integer spin: electrons, protons, neutrons, $^3$He atoms, ...) have wave functions that are **antisymmetric**: $\psi(x_2, x_1) = -\psi(x_1, x_2)$. If both particles were in the same state, the wave function would equal minus itself and so vanish. This is the **Pauli exclusion principle**: no two identical fermions can occupy the same single-particle state.

(In two dimensions there can also be quasiparticles, called **anyons**, whose wave function picks up a complex phase factor under exchange. They arise in some condensed-matter systems, such as the fractional quantum Hall effect, and are not needed in this course.)

For non-interacting particles, a state of the whole system is specified completely by the **occupation numbers**: how many particles are in each single-particle state. Since the particles cannot be labelled, it is meaningless to ask *which* particles are in a state.

## Counting states in one level

Consider a single energy level $\varepsilon_i$ with $g_i$ single-particle states (its degeneracy), containing $n_i$ particles. Think of the $g_i$ states as boxes. How many distinct ways are there to put $n_i$ particles into them?

**Classical (distinguishable) particles.** Each particle independently chooses one of the $g_i$ boxes:

$$
W_i^{\text{cl}} = g_i^{\,n_i} .
$$

**Fermions.** Each box holds at most one particle, and the particles are indistinguishable, so we only choose which $n_i$ of the $g_i$ boxes are occupied:

$$
W_i^{\text{FD}} = \binom{g_i}{n_i} = \frac{g_i!}{n_i!\,(g_i - n_i)!}, \qquad\text{zero if } n_i > g_i .
$$

**Bosons.** Any number of particles per box, and the particles are indistinguishable. This is the stars-and-bars count from the section on permutations and combinations: arrange $n_i$ particles and $g_i - 1$ walls between boxes in a row of $n_i + g_i - 1$ places, and choose which places hold particles:

$$
W_i^{\text{BE}} = \binom{n_i + g_i - 1}{n_i} = \frac{(n_i + g_i - 1)!}{n_i!\,(g_i - 1)!} .
$$

The indistinguishability is built into these counts from the start, not imposed afterwards.

**Example.** Two particles ($n = 2$) in a level with two states ($g = 2$).

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/qs-two-particles.svg' | relative_url }}" alt="Pairs of boxes showing the arrangements of two particles: four for labelled classical particles, three for bosons, one for fermions">
  <figcaption>Two particles in two states. Labelled classical particles: 4 arrangements, since swapping the particles between boxes gives a new one. Bosons: 3 (both in the first box, both in the second, one in each). Fermions: 1 (one in each box).</figcaption>
</figure>

- Classical: $2^2 = 4$.
- Bosons: $\binom{3}{2} = 3$.
- Fermions: $\binom22 = 1$.

What about classical particles "treated as identical", by dividing by $n!$? That gives $4/2! = 2$, which is neither 3 nor 1. With 3 particles in 2 states, it gives $2^3/3! = 4/3$, not even an integer, while bosons give $\binom43 = 4$ and fermions give 0 (three fermions cannot fit in two states). Dividing by $n!$ is a correction that becomes accurate only when $g_i \gg n_i$, so that almost all arrangements have every particle in a different state. Then all three counts agree:

$$
\frac{g^n}{n!} \approx \binom{g}{n} \approx \binom{n + g - 1}{n} \qquad (g \gg n) .
$$

## Counting states of the whole system

Now consider many levels $\varepsilon_1, \varepsilon_2, \dots$ with degeneracies $g_1, g_2, \dots$, and a distribution of the particles among them, $\{n_1, n_2, \dots\}$ with $\sum_in_i = N$. The levels are independent, so the number of microstates is a product.

**Bosons** (Bose–Einstein counting):

$$
\Omega_{\text{BE}}\{n_i\} = \prod_i\frac{(n_i + g_i - 1)!}{n_i!\,(g_i - 1)!} .
$$

**Fermions** (Fermi–Dirac counting):

$$
\Omega_{\text{FD}}\{n_i\} = \prod_i\frac{g_i!}{n_i!\,(g_i - n_i)!} .
$$

**Classical distinguishable particles** (Maxwell–Boltzmann counting). There is an extra factor, because now it also matters *which* particles are in each level: there are $N!/(n_1!\,n_2!\cdots)$ ways to divide $N$ labelled particles into groups of $n_1, n_2, \dots$ (the multinomial coefficient). So

$$
\Omega_{\text{MB}}\{n_i\} = N!\prod_i\frac{g_i^{\,n_i}}{n_i!} .
$$

For identical classical particles, dividing by $N!$ gives the **corrected Boltzmann counting** $\prod_ig_i^{n_i}/n_i!$, which is the dilute limit of both quantum counts.

## Exercises

1. Three particles occupy a level with $g = 3$. Count the arrangements for classical particles, bosons and fermions, and list them for the bosons.
2. Show that for $g \gg n$, $\binom{n + g - 1}{n} \approx g^n/n!$ and $\binom gn \approx g^n/n!$.
3. Two levels, $\varepsilon_1$ with $g_1 = 2$ and $\varepsilon_2$ with $g_2 = 1$, contain two particles in total. Find $\Omega$ for each distribution $(n_1, n_2)$ for bosons, fermions and classical particles.
4. Why is it meaningless, for identical bosons, to ask "which particle is in the ground state"?

<details markdown="1">
<summary>Answers</summary>

1. Classical: $3^3 = 27$. Bosons: $\binom53 = 10$: (3,0,0)$\times3$, (2,1,0)$\times6$, (1,1,1). Fermions: $\binom33 = 1$.
2. $\binom{n+g-1}{n} = \dfrac{(g + n - 1)(g + n - 2)\cdots g}{n!} \approx \dfrac{g^n}{n!}$ when each factor is $\approx g$; similarly $\binom gn = \dfrac{g(g-1)\cdots(g - n + 1)}{n!}$.
3. $(2, 0)$: bosons 3, fermions 1, classical $\tfrac{2!}{2!0!}2^2 = 4$. $(1, 1)$: bosons $2 \times 1 = 2$, fermions 2, classical $2!\times2\times1 = 4$. $(0, 2)$: bosons 1, fermions 0, classical 1.
4. The particles have no individual identities; only the occupation numbers describe the state.

</details>
