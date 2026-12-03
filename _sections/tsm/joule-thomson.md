---
title: The Joule–Thomson expansion
layout: course-section
---

Refrigerators and air conditioners cool by letting a high-pressure fluid expand through a narrow opening into a region of lower pressure. Look at the back of a fridge, or at the pipes running to an air-conditioning unit, and you will see a thin pipe and a thicker one: the fluid is pushed through a constriction from one to the other, and it comes out cold. This is the **Joule–Thomson** (or **throttling**) process, and it is also how gases such as nitrogen are liquefied.

## The process

A gas is pushed steadily through a **porous plug** (or a narrow valve) separating two regions held at different pressures. The plug's only job is to maintain the pressure difference: gas leaks through it only slowly, so the pressure on each side can be kept fixed.

Picture the gas in a cylinder with a piston on each side of the plug. On the left, a piston pushes at constant pressure $P_1$; on the right, another piston retreats at constant pressure $P_2 < P_1$. A fixed amount of gas starts entirely on the left, with volume $V_1$, temperature $T_1$ and internal energy $U_1$, and is pushed through until it is entirely on the right, with $V_2$, $T_2$ and $U_2$. The whole apparatus is thermally insulated, so $Q = 0$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/joule-thomson.svg' | relative_url }}" alt="Two stages of a throttling experiment: gas on the left of a porous plug pushed by a piston, then the same gas on the right of the plug">
  <figcaption>The Joule–Thomson process: the same gas before and after being pushed through the plug.</figcaption>
</figure>

**Work.** The gas does work on both pistons, each at its constant pressure. On the left, its volume goes from $V_1$ to 0; on the right, from 0 to $V_2$:

$$
W = P_1(0 - V_1) + P_2(V_2 - 0) = P_2V_2 - P_1V_1 .
$$

**First law.** With $Q = 0$, $\Delta U + W = 0$:

$$
U_2 - U_1 + P_2V_2 - P_1V_1 = 0
\quad\Longrightarrow\quad
U_1 + P_1V_1 = U_2 + P_2V_2 .
$$

That is,

> $$
> H_1 = H_2 .
> $$
>
> The Joule–Thomson expansion is an **isenthalpic** process: the enthalpy of the gas is the same before and after.

(It is irreversible, so the gas passes through non-equilibrium states inside the plug. Only the end states are equilibrium states with equal enthalpy.)

## The Joule–Thomson coefficient

How much does the temperature change? The **Joule–Thomson coefficient** is defined as

$$
\mu_{JT} = \left(\frac{\partial T}{\partial P}\right)_H .
$$

The pressure drops in the expansion, so the gas **cools** if $\mu_{JT} > 0$ and **warms** if $\mu_{JT} < 0$.

To express $\mu_{JT}$ in measurable quantities, first remove the awkward constant $H$ with the cyclic relation:

$$
\left(\frac{\partial T}{\partial P}\right)_H = -\frac{(\partial H/\partial P)_T}{(\partial H/\partial T)_P} .
$$

From $dH = T\,dS + V\,dP$:

- the denominator is $(\partial H/\partial T)_P = T(\partial S/\partial T)_P = C_P$;
- the numerator is $(\partial H/\partial P)_T = T(\partial S/\partial P)_T + V = -T(\partial V/\partial T)_P + V = V(1 - \alpha T)$, using the Maxwell relation from $G$.

Therefore

$$
\mu_{JT} = \frac{V}{C_P}\,(\alpha T - 1) = \frac{v}{c_P}\,(\alpha T - 1) ,
$$

where in the second form $v$ is the molar volume and $c_P$ the molar heat capacity.

- If $\alpha T > 1$, then $\mu_{JT} > 0$ and the gas **cools** on expansion.
- If $\alpha T < 1$, then $\mu_{JT} < 0$ and the gas **warms** on expansion.

### The ideal gas

For an ideal gas, $\alpha = \dfrac{1}{V}\left(\dfrac{\partial V}{\partial T}\right)_P = \dfrac{1}{T}$, so $\alpha T = 1$ and

$$
\mu_{JT} = 0 .
$$

An ideal gas does not change temperature in a Joule–Thomson expansion. (Its enthalpy, $H = C_PT$ per mole, depends only on $T$, so constant $H$ means constant $T$.) The cooling in a refrigerator is entirely a consequence of the forces between real molecules.

## Why real gases cool

The internal energy of a real gas is kinetic energy plus the potential energy of the interactions between molecules. Suppose the forces between molecules are mainly **attractive**. The potential energy of a pair of molecules is then negative, and larger in magnitude when they are close together.

On the high-pressure side the molecules are crowded together, so their potential energy is large and negative. After expanding to low pressure they are farther apart, so their potential energy is higher (less negative). The energy for this has to come from somewhere, and it comes from the kinetic energy of the molecules: they slow down, and the gas cools.

This is only a sketch, because the conserved quantity is the enthalpy rather than the internal energy (the $PV$ terms also change), but it captures the essential physics.

If instead the **repulsive** forces dominate, as they do at high temperature, when collisions are violent and the molecules come very close, the argument runs the other way and the gas warms on expansion. So for each gas there is an **inversion temperature**: below it, Joule–Thomson expansion cools the gas; above it, it warms it. For nitrogen and air the inversion temperature is far above room temperature, so they cool. For hydrogen and helium it is far below (about 200 K and 40 K), so they must be pre-cooled before throttling can liquefy them.

For a van der Waals gas at low density, the coefficient is approximately (we derive this, and the exact expression, in the section on real gases and the van der Waals equation)

$$
\mu_{JT} \approx \frac{1}{c_P}\left(\frac{2a}{RT} - b\right) ,
$$

where the attraction parameter $a$ favours cooling and the molecular-size parameter $b$ favours warming. The inversion temperature is where they balance, $T_{\text{inv}} \approx 2a/Rb$.

## Exercises

1. Check that $\mu_{JT} = 0$ for an ideal gas directly from $H = U + PV$, without using the formula for $\mu_{JT}$.
2. For nitrogen at room temperature, $\mu_{JT} \approx 0.2$ K atm$^{-1}$. Estimate the temperature drop when nitrogen at 300 K is throttled from 100 atm to 1 atm.
3. Using the van der Waals values for nitrogen, $a = 0.137$ Pa m$^6$ mol$^{-2}$ and $b = 3.9\times10^{-5}$ m$^3$ mol$^{-1}$, estimate its inversion temperature.
4. Why must the apparatus be thermally insulated for the process to be isenthalpic?

<details markdown="1">
<summary>Answers</summary>

1. For an ideal gas, $U$ depends only on $T$ and $PV = nRT$, so $H$ depends only on $T$. Constant $H$ means constant $T$.
2. Roughly $0.2 \times 99 \approx 20$ K, down to about 280 K. (In practice $\mu_{JT}$ varies over this range, so this is an estimate.)
3. $T_{\text{inv}} \approx 2(0.137)/(8.314 \times 3.9\times10^{-5}) \approx 850$ K. (The measured value is about 620 K; the van der Waals model is only approximate.)
4. Any heat exchanged with the surroundings would add $Q$ to the energy balance, so $H_2 - H_1 = Q \neq 0$.

</details>
