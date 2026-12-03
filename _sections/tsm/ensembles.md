---
title: Microstates, macrostates and ensembles
layout: course-section
---

Thermodynamics describes a system with a handful of variables: energy, volume, number of particles, temperature, pressure. Statistical mechanics explains these in terms of the motion of the particles. The bridge between the two descriptions is the idea of an **ensemble**, and this chapter builds the simplest one.

## Microstates and macrostates

A **microstate** specifies everything about the system at the microscopic level. For $N$ classical particles in three dimensions, it is the list of all positions and momenta,

$$
(\mathbf{q}_1, \dots, \mathbf{q}_N;\ \mathbf{p}_1, \dots, \mathbf{p}_N),
$$

$6N$ numbers in all. For a quantum system, it is the quantum state, for example a particular energy eigenstate.

A **macrostate** specifies only the macroscopic variables. For a simple isolated system, the energy $E$, volume $V$ and number of particles $N$ are enough. Other quantities, such as temperature, pressure and entropy, are then functions of these three: $T = T(E, V, N)$ and so on. $E$, $V$ and $N$ form the smallest independent set.

Many different microstates correspond to the same macrostate. Swapping two particles, or giving them different positions with the same total energy, changes the microstate without changing $E$, $V$ or $N$. The map from microstates to macrostates is **many to one**.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-micro-macro.svg' | relative_url }}" alt="Two boxes of particles, identical except that two labelled particles A and B have swapped places">
  <figcaption>Two different microstates of the same macrostate. Exchanging particles A and B changes the microstate, but not the energy, volume or number of particles.</figcaption>
</figure>

The central quantity of this chapter is the number of microstates that are compatible with a given macrostate,

$$
\Omega(E, V, N) .
$$

## Two kinds of average

A measured quantity, such as the pressure on a wall, is a function $A(q, p)$ of the microstate. Since the microstate is always changing, what we measure is an average. There are two natural ways to define it.

The **time average** follows one system for a long time:

$$
\bar{A} = \lim_{\tau \to \infty} \frac{1}{\tau}\int_0^\tau A\big(q(t), p(t)\big)\, dt .
$$

The **ensemble average** imagines a very large collection of copies of the system, all prepared in the same macrostate but in different microstates. This collection is called an **ensemble**. If $\rho(q, p)$ is the probability density of finding a member of the ensemble at the phase-space point $(q, p)$, then

$$
\langle A \rangle = \int A(q, p)\, \rho(q, p)\, d\Gamma, \qquad \int \rho\, d\Gamma = 1,
$$

where $d\Gamma = d^{3N}q\, d^{3N}p$ is the volume element of phase space.

Time averages are what experiments measure; ensemble averages are what we can calculate, because they need only the distribution $\rho$ and not the solution of the equations of motion. The **ergodic hypothesis** is the assumption that the two are equal: over a long time, a single system visits all the microstates compatible with its macrostate, spending equal times in equal volumes of phase space. It is not true for every system (a single harmonic oscillator is a counterexample: it stays on one ellipse), but for the large interacting systems of thermodynamics it is an excellent working assumption.

## The three ensembles

Which distribution $\rho$ to use depends on how the system is prepared, that is, on which macroscopic variables are held fixed.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-ensembles.svg' | relative_url }}" alt="An isolated box; a box exchanging energy with a surrounding bath; a box with permeable walls exchanging energy and particles with a bath">
  <figcaption>The three ensembles of this course. An isolated system; a system in contact with a heat bath; a system that exchanges both energy and particles with a reservoir.</figcaption>
</figure>

| Ensemble | Fixed | Physical situation |
| --- | --- | --- |
| Microcanonical | $E$, $V$, $N$ | isolated system |
| Canonical | $T$, $V$, $N$ | in contact with a heat bath; energy can flow |
| Grand canonical | $T$, $V$, $\mu$ | in contact with a heat and particle reservoir; energy and particles can flow |

In the canonical ensemble, the energy of the system fluctuates, but its temperature, $1/T = (\partial S/\partial E)_{V,N}$, is fixed by the bath. In the grand canonical ensemble, the number of particles also fluctuates, but the chemical potential, $-\mu/T = (\partial S/\partial N)_{E,V}$, is fixed by the reservoir.

This chapter deals with the microcanonical ensemble. It is the most fundamental of the three, since an isolated system is the simplest situation, and the other two can be derived from it by treating the system and its bath together as one large isolated system.

## Exercises

1. A system consists of 3 distinguishable coins, and the macrostate is the number of heads. List the microstates of each macrostate and give $\Omega$ for each.
2. For the 3 coins, what is the ensemble average of the number of heads if all 8 microstates are equally likely? If a single coin is tossed repeatedly, what is the time average of the number of heads on that coin?
3. Explain why a single harmonic oscillator is not ergodic in its full phase space, but is ergodic on its constant-energy ellipse.
4. Which ensemble best describes (a) a sealed thermos flask of coffee, (b) a cup of coffee on a table, (c) a small region inside the coffee?

<details markdown="1">
<summary>Answers</summary>

1. 0 heads: TTT, $\Omega = 1$. 1 head: HTT, THT, TTH, $\Omega = 3$. 2 heads: HHT, HTH, THH, $\Omega = 3$. 3 heads: HHH, $\Omega = 1$.
2. Each coin is heads with probability $\tfrac12$, so the ensemble average is $\tfrac32$. A single coin is heads half of the time, so its time average is $\tfrac12$, and the three coins together average $\tfrac32$: the two averages agree.
3. Energy is conserved, so the trajectory stays on the ellipse $H(q,p) = E$ and never visits other energies. On the ellipse it moves at a speed such that the time spent in each part is proportional to that part's share of the ensemble on the ellipse (the microcanonical distribution for one degree of freedom), so time and ensemble averages agree there.
4. (a) Microcanonical (isolated, as nearly as possible). (b) Canonical: it exchanges heat with the room at fixed $T$. (c) Grand canonical: the region exchanges both energy and molecules with the rest of the coffee.

</details>
