---
title: Internal energy
layout: course-section
---

Why did we count degrees of freedom? Because they let us calculate the **internal energy** of a system. Before we do that, we need a sharper definition of what the internal energy is.

## Internal energy as an average

In the first section I said that the internal energy is *not* the mechanical energy of classical mechanics. That is true, but the two are closely related:

> **Internal energy.** The internal energy $U$ of a system is the average of its energy, the Hamiltonian $H$, in an equilibrium state:
>
> $$
> U = \langle H \rangle .
> $$

Throughout the course, angle brackets $\langle \cdots \rangle$ denote an average. The microscopic energy of a system in contact with its surroundings keeps fluctuating; the internal energy is the steady value about which it fluctuates.

What kind of average do we mean? There are two natural choices.

### Time average

Follow a single system as it evolves, record its energy, and average over a long time:

$$
\langle H \rangle_{\text{time}} = \lim_{\tau \to \infty} \frac{1}{\tau} \int_{t_0}^{t_0 + \tau} H(t)\, dt .
$$

A plot of $H(t)$ looks like a stock-market chart: it goes up and down, but over a long time it hovers about a fixed value. If the result does not depend on when we start observing (on $t_0$), the system is in a **steady state**. An equilibrium state is a steady state.

### Ensemble average

Alternatively, prepare a very large number of copies of the system, all **macroscopically identical**: the same pressure, temperature, volume, and everything else we can control. Microscopically the copies differ. A molecule that sits in one corner of the box in one copy may be in the middle in another. Such a collection of identically prepared systems is called an **ensemble**. Measure the energy of every copy at the same instant and average over the copies. This is the **ensemble average**.

How much the energy varies from copy to copy depends on how the ensemble is prepared. If every copy is isolated, every copy has the same energy, and the average is just that energy. If instead every copy is held at the same temperature, the energies of the copies differ, and only their average is fixed. We will study these different ensembles in detail later in the course.

Some averages are also taken over space, for quantities that vary from place to place, but these will rarely concern us.

### The ergodic hypothesis

Do the two averages agree? For the systems we deal with, yes. This assumption is called the **ergodic hypothesis**.

Recall that the microscopic state of a system is a single point in phase space, and that this point moves as the system evolves. A system is **ergodic** if, given enough time, its trajectory passes arbitrarily close to every point of phase space that is accessible to it (for an isolated system, every point with the same energy). The system then spends time in each region of phase space in proportion to the weight that the ensemble gives that region, so following one system for a long time is equivalent to looking at many copies at once:

$$
\text{time average} = \text{ensemble average}.
$$

So for our purposes it does not matter which average we use. If this discussion feels abstract, remember just the definition: **the internal energy is the average energy of the system in equilibrium, $U = \langle H \rangle$.**

### Internal energy out of equilibrium

Can we define the internal energy of a system that is not in equilibrium? We can, but it is no longer enough to describe the system: we would also need to know how quantities change with time. Thermodynamics and the statistical mechanics in this course deal with equilibrium states, so we will not pursue this further now.

## What contributes to the internal energy

For a gas of molecules, the Hamiltonian of each molecule splits into translational, rotational and vibrational parts, as in the section on degrees of freedom:

$$
H_{\text{molecule}} = H_{\text{trans}} + H_{\text{rot}} + H_{\text{vib}} .
$$

The potential energy *between* the two atoms of a diatomic molecule is not missing: it is the potential energy of the bond, which appears in $H_{\text{vib}}$. What the ideal-gas picture neglects is the interaction between *different* molecules. Each atom feels only its partner in the same molecule.

The next section shows that, in classical mechanics, the average of each of these quadratic terms depends only on the temperature.

## Exercises

1. A particle's energy $E(t)$ in equilibrium is recorded for a long time, and its average turns out to depend on the starting time $t_0$. What can you conclude about the system?
2. An ensemble of $10^4$ isolated boxes of gas is prepared, each with energy exactly $E_0$. What are the ensemble average of the energy and the spread about it? How would the answers change for an ensemble in which each box is in contact with a heat bath at temperature $T$?
3. A single free particle bounces back and forth in a one-dimensional box, colliding elastically with the walls. Describe its trajectory in phase space. Does it visit every point with the same energy? Is it ergodic on the constant-energy surface?

<details markdown="1">
<summary>Answers</summary>

1. The system is not in a steady state, so it is not in equilibrium (or it has not yet reached equilibrium).
2. The average is $E_0$ and the spread is zero. In contact with a heat bath the copies exchange energy with the bath, so their energies differ; the average is the internal energy at temperature $T$, and the spread is non-zero.
3. The particle has momentum $+p$ or $-p$ and visits every position between the walls, so its trajectory is a rectangle traced at $p = \pm p_0$. The constant-energy surface consists exactly of the two lines $p = \pm p_0$, and the particle covers both, so it is ergodic on that surface.

</details>
