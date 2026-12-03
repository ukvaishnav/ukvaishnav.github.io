---
title: The ideal gas
layout: course-section
---

The workhorse of thermodynamics, and of much of statistical mechanics, is the **ideal gas**. No real gas is exactly ideal, but the model is simple enough to solve completely and accurate enough to describe dilute gases well. It is worth being precise about what it is.

## Definition

> **Ideal gas.** A gas of particles that
> 1. have zero size (point particles), and
> 2. do not interact with one another.

Both conditions matter. A gas of particles that do not interact but have a finite size is *not* ideal: the particles exclude one another from part of the volume, and the results below no longer hold exactly. (We will see how to correct for this when we study real gases and the van der Waals equation.)

## The equation of state

The macroscopic variables of an ideal gas, its pressure $P$, volume $V$, temperature $T$ and amount $n$, are not independent. They are related by the **equation of state**

$$
PV = nRT,
$$

where $n$ is the number of moles, $T$ is the absolute temperature in kelvin, and

$$
R = 8.314\ \text{J K}^{-1}\text{mol}^{-1}
$$

is the **gas constant**.

### Other forms of the equation of state

The gas constant is Boltzmann's constant per mole,

$$
R = N_A k_B, \qquad N_A = 6.022 \times 10^{23}\ \text{mol}^{-1} ,
$$

where $N_A$ is **Avogadro's number**, the number of particles in one mole. The total number of particles is $N = nN_A$, so $nR = Nk_B$ and

$$
PV = N k_B T .
$$

The number of moles can also be written as $n = m/M$, where $m$ is the mass of the gas and $M$ its **molar mass** (the mass of one mole). With the density $\rho = m/V$,

$$
P = \frac{\rho R T}{M} .
$$

All three forms say the same thing: $PV = nRT$, $PV = Nk_BT$ and $P = \rho RT/M$.

## The thermodynamic state of an ideal gas

In most processes the gas is held in a closed container, a cylinder with a piston for example, so $n$ is fixed. That leaves three variables, $P$, $V$ and $T$, and the equation of state fixes any one of them in terms of the other two. So:

> The thermodynamic state of a fixed amount of ideal gas is specified by **any two** of $P$, $V$ and $T$.

It is conventional to use $P$ and $V$. Each point of the $P$–$V$ plane then represents one equilibrium state of the gas, and a process appears as a curve in that plane. We study such processes in the next section.

Other systems may need more variables. A magnetic material, for instance, also needs its magnetisation, and it has its own equation of state relating magnetisation to field and temperature.

## Exercises

1. Find the volume of one mole of ideal gas at $0\,^\circ$C and $1.013 \times 10^5$ Pa.
2. Find the number density $N/V$ of air at room temperature and atmospheric pressure. What is the average spacing between molecules?
3. The density of air at $27\,^\circ$C and atmospheric pressure is about $1.18\ \text{kg m}^{-3}$. Estimate the molar mass of air.
4. Two identical vessels contain helium and nitrogen at the same temperature and pressure. Which contains more molecules? Which gas has the larger internal energy?

<details markdown="1">
<summary>Answers</summary>

1. $V = RT/P = (8.314)(273.15)/(1.013\times10^5) \approx 2.24 \times 10^{-2}\ \text{m}^3$, that is, 22.4 litres.
2. $N/V = P/k_BT \approx (1.01\times10^5)/(1.38\times10^{-23} \times 300) \approx 2.4 \times 10^{25}\ \text{m}^{-3}$. The spacing is $(V/N)^{1/3} \approx 3.5\ \text{nm}$, about ten times the size of a molecule.
3. $M = \rho RT/P \approx (1.18)(8.314)(300)/(1.013\times10^5) \approx 0.029\ \text{kg mol}^{-1}$.
4. Both contain the same number of molecules, since $N = PV/k_BT$ is the same. Nitrogen has the larger internal energy: $U = \tfrac{5}{2}Nk_BT$ against $\tfrac{3}{2}Nk_BT$ for helium.

</details>
