---
title: Dual description
permalink: /teaching/tsm/dual-description/
layout: course-section
---

## What thermodynamics is about

Thermodynamics is the study of energy and how it changes from one form to another. By about 1900 the subject was essentially complete: its laws were stated and well understood, before quantum mechanics or relativity existed.

The most remarkable feature of thermodynamics is that it does not depend on the microscopic laws of motion. Classical and quantum mechanics give rules for how individual particles move. Thermodynamics deals with large systems in equilibrium and has its own set of rules, which make no reference to the Hamiltonian of the constituents. A system may be made of atoms, of electrons in a metal, or of some exotic matter we have not yet discovered; as long as it is a large physical system, thermodynamics applies to it.

This is why Einstein regarded thermodynamics as the one physical theory he was confident would never be overturned. Our microscopic theories may change, but the relations between equilibrium properties cannot. Einstein put this to use himself: his A and B coefficients for spontaneous and stimulated emission (the physics behind the laser) came from demanding that atoms and radiation be in thermal equilibrium.

### The laws, briefly

Thermodynamics rests on a small number of laws: the zeroth, first, second and third laws. The zeroth law is often treated as a triviality, but it does real work:

> If system A is in thermal equilibrium with B, and B is in thermal equilibrium with C, then A is in thermal equilibrium with C.

This is what allows us to define *temperature*: a single property shared by all systems that are in equilibrium with one another. Temperature is our first example of a **state function**: a quantity that depends only on the present equilibrium state of the system, not on the process by which the system got there.

## Three forms of energy

Thermodynamics tracks energy in three forms.

| Form | Character |
|---|---|
| **Internal energy**, $U$ | Belongs to the system; a property of its state |
| **Heat**, $Q$ | Energy exchanged in a *random*, disordered way |
| **Work**, $W$ | Energy exchanged in an *ordered*, non-random way |

### Internal energy

Internal energy is innate to the system. Think of a phone being charged: electrical work is done on it by the charger, and that energy is stored as the phone's internal energy. When the phone is used, the energy leaves again as light, sound, and (unwanted) heat.

Is the internal energy the same thing as the Hamiltonian of the system? **Not in general.** Microscopically, the internal energy has kinetic contributions (from the motion of the particles) and potential contributions (from their interactions), just like the mechanical energy. But thermodynamics deals with large systems in equilibrium, and the internal energy is a macroscopic quantity, related to the Hamiltonian but not equal to it. The precise connection is made by statistical mechanics, where $U$ turns out to be the *average* of the Hamiltonian over the equilibrium state. We will come to this later.

### Heat versus work

Imagine a box of gas whose temperature we raise. Every particle speeds up *on average*, but not by the same amount, and not in the same direction: some move much faster, some barely change, and directions keep changing through collisions. The energy we supplied was spread over the particles randomly. **Heat is a random exchange of energy.**

Now imagine pushing a piston into a cylinder of gas. The piston moves in one definite direction, in a predictable way. The energy transferred to the gas is organised, not random. **Work is a non-random exchange of energy.** When we push the piston in, we do work on the gas; when the gas pushes the piston out, the gas does work on us.

The first law of thermodynamics is the bookkeeping of these three forms: heat added to a system goes partly into work done by the system and partly into raising its internal energy. We will make this precise in a later section.

The distinction between random and ordered energy transfer may seem informal. It is, however, exactly the point of view that becomes essential in non-equilibrium statistical mechanics at the end of the course.

## Two descriptions of a system

There are two quite different ways to describe the state of a system.

### The microscopic description

Suppose we want to simulate a gas of $N$ particles on a computer. At the starting instant we need to know, for every particle, its position and its momentum. With these we can advance the system by a small time step $\Delta t$:

$$
x_i(t+\Delta t) = x_i(t) + \frac{p_i(t)}{m}\,\Delta t ,
$$

and similarly for $y_i$ and $z_i$. Whenever two particles collide (or a particle hits a wall) we must also update their momenta according to the collision rules.

In three dimensions each particle needs six numbers,

$$
(x_i, y_i, z_i;\; p_{x,i}, p_{y,i}, p_{z,i}), \qquad i = 1, \dots, N ,
$$

so the system needs $6N$ numbers in all. It is convenient to relabel the positions as $q_1, q_2, \dots, q_{3N}$ (so $q_1 = x_1$, $q_2 = y_1$, $q_3 = z_1$, $q_4 = x_2$, and so on), and the momenta as $p_1, \dots, p_{3N}$. The Hamiltonian is then a function

$$
H = H(\{q_j\}, \{p_j\}), \qquad j = 1, \dots, 3N .
$$

> **Microscopic state.** The microscopic state of a system is specified by the full set of coordinates and momenta, $(\{q_j\}, \{p_j\})$.

The goal of mechanics is to find how this state changes in time.

#### Phase space and μ-space

The space of all $(\{q_j\},\{p_j\})$ is called **phase space**. For $N$ particles in three dimensions it has $6N$ dimensions, far too many to draw, but we can picture it schematically with all the $q$'s along one axis and all the $p$'s along the other.

The key point is that **a single point in phase space represents the state of the whole system**, not of one particle. Specifying that one point means specifying the position and momentum of every particle at once. As the system evolves, this point moves and traces out a single *trajectory* in phase space. We have not reduced the information at all; we have simply moved to a space of higher dimension in which the whole system becomes one point.

This should not be confused with **μ-space**, the six-dimensional space $(x, y, z, p_x, p_y, p_z)$ of a *single* particle. In μ-space the state of the system is described by $N$ points, one per particle, each moving along its own trajectory. Both pictures are useful, and we will meet μ-space again in kinetic theory.

#### Why the microscopic description fails for large systems

How many particles are there in a glass of water? Even treating each H$_2$O molecule as a single particle, a mole contains about $6\times10^{23}$ molecules. A microscopic description would require of order $10^{24}$ numbers, and many more for larger amounts of matter.

No computer can follow that many particles: even the largest simulations fall short of $10^{23}$ by many orders of magnitude. For quantum systems the situation is far worse, since the cost grows exponentially with the number of particles. The microscopic description is useful only when the number of particles is small.

### The macroscopic description

The remedy is to step back and ask what we can actually *measure* about a glass of water. We can read its volume, put a thermometer in it to find the temperature, measure its pressure, weigh it, and find its density. So, macroscopically, the system is described by a handful of quantities:

- pressure, $P$
- volume, $V$
- temperature, $T$
- density, $\rho$
- mass, $m$
- number of moles, $n$
- internal energy, $U$

and perhaps a few others. This list is tiny compared with $6N$.

Moreover, **these quantities are not all independent**. For example,

$$
\rho = \frac{m}{V}, \qquad n = \frac{m}{M}\;(M = \text{molar mass}),
$$

and for an ideal gas the equation of state $PV = nRT$ relates $P$, $V$, $n$ and $T$. So we need only a *subset* of the list to specify the macroscopic state completely.

### Which description is better?

Neither: they answer different questions. If someone sneezes in the corner of a room, knowing the temperature, pressure and density of the air will not tell you when the droplets will reach you; that needs a much more detailed description. On the other hand, most questions about a glass of water do not care what one particular molecule at the bottom is doing. For those questions the macroscopic description is all we need, and it requires far fewer variables.

Thermodynamics works entirely with the macroscopic description. **Statistical mechanics** is the set of tools that connects the two descriptions: it tells us how the macroscopic behaviour follows from the microscopic dynamics.

Note also that a macroscopic description exists only for large systems. For a system of a few particles there is no thermodynamics in this sense, although the methods of statistical mechanics can still be applied.

## Extensive and intensive quantities

The two descriptions differ in a way that is worth stating precisely.

1. The microscopic description requires an **extensive** number of variables: $6N$, which grows with the number of particles.
2. The macroscopic description requires only a **few, system-size-independent** variables. In this sense the macroscopic description is **intensive**.

These two words are used for physical properties as well.

> **Extensive:** a property proportional to the size of the system, $\propto N$.
> *Examples:* mass, volume, amount of substance (moles), internal energy.
>
> **Intensive:** a property independent of the size of the system, $\propto N^0$.
> *Examples:* pressure, temperature, density.

A simple test: take two identical bags of sugar, each with 1 kg, and pour them into one bag. The mass, the volume and the internal energy all double. The temperature, the pressure and the density stay the same. (Two bags bought from different shops may differ microscopically in tiny ways, but macroscopically they are the same sugar, and that is all the macroscopic description cares about.)

Note that "size" here means the size of the *system* (its total mass or number of particles), not the mass of the individual particles.

Finally, observe that density is the ratio of two extensive quantities, mass and volume. Both are proportional to $N$, so the $N$ cancels:

> The ratio of two extensive quantities is an intensive quantity.

## Exercises

1. A litre of air at room conditions contains roughly how many molecules? How many real numbers would a classical microscopic description of it require?
2. Classify each of the following as extensive, intensive, or neither: entropy, specific heat capacity, heat capacity, chemical potential, magnetisation, magnetisation per unit volume, $PV$, $P/T$.
3. Show that if $A$ and $B$ are extensive, then $A/B$ is intensive and $AB$ is neither. What about $\sqrt{AB}$?
4. For $N$ particles moving in two dimensions, what is the dimension of phase space? Of $\mu$-space? How many points are needed to specify the state in each?
5. Explain in your own words why a single trajectory in phase space corresponds to $N$ trajectories in $\mu$-space.

<details>
<summary>Answers</summary>

1. Treat air as an ideal gas at $P \approx 1.0\times10^5$ Pa and $T \approx 300$ K. Then
   $n = PV/RT = (1.0\times10^5)(10^{-3})/(8.31\times300) \approx 0.04$ mol,
   so $N = nN_A \approx 0.04 \times 6.0\times10^{23} \approx 2.4\times10^{22}$ molecules.
   A classical microscopic description needs $6N \approx 1.5\times10^{23}$ real numbers (ignoring the internal rotations and vibrations of the molecules, which would add more).

2. Extensive: entropy, heat capacity, magnetisation (the total magnetic moment), $PV$.
   Intensive: specific heat capacity, chemical potential, magnetisation per unit volume, $P/T$.
   ($PV$ is an intensive quantity times an extensive one, so it is extensive. $P/T$ is a ratio of two intensive quantities, so it is intensive.)
   None of the listed quantities is "neither", but see the next question for how such quantities arise.

3. Write $A = aN$ and $B = bN$, where $a$ and $b$ do not depend on the size of the system. Then
   $A/B = a/b \propto N^0$, which is intensive;
   $AB = abN^2 \propto N^2$, which is neither extensive nor intensive;
   $\sqrt{AB} = \sqrt{ab}\,N \propto N$, which is extensive.

4. Each particle has two position and two momentum coordinates.
   Phase space has $4N$ dimensions, and the state of the system is a single point in it.
   $\mu$-space has 4 dimensions, $(x, y, p_x, p_y)$, and the state of the system needs $N$ points, one for each particle.

5. A point in phase space lists the coordinates and momenta of all $N$ particles at once. Reading off the four numbers that belong to particle $i$ gives one point in $\mu$-space, so the single phase-space point splits into $N$ points in $\mu$-space. As time passes, the phase-space point moves along one trajectory, and at every instant each of the $N$ $\mu$-space points moves with it. Each of those $N$ points therefore traces its own trajectory. The two pictures contain exactly the same information, arranged differently.

</details>
