---
title: "Named processes: isochoric, isobaric, isothermal, adiabatic and polytropic"
layout: course-section
---

In a **thermodynamic process** we change one thermodynamic variable and watch how the others respond. For example, we compress a gas and see how its pressure and temperature change.

For a fixed amount of ideal gas the state is fixed by two variables, say $P$ and $V$. If we change $V$, the equation of state $PV = nRT$ alone does not tell us how $P$ and $T$ change; it fixes only how they are related. To define a process we must say what else is held fixed: the temperature, the pressure, the volume, or some combination of them.

> **Process.** A process is the way the thermodynamic variables change as one of them is varied. For an ideal gas it is a curve $P(V)$ in the $P$–$V$ plane; each point on the curve is an equilibrium state.

The processes below are common enough to have names.

## Isochoric process ($V$ constant)

*Iso* means "same" and *choric* refers to volume. On a $P$–$V$ diagram an isochoric process is a vertical line, traversed upwards or downwards.

With $V$ fixed, $PV = nRT$ gives

$$
P \propto T .
$$

So an increase in pressure means an increase in temperature (**heating**), and a decrease in pressure means **cooling**. On a $P$–$T$ diagram the process is a straight line through the origin with slope $nR/V$.

## Isobaric process ($P$ constant)

*Baric* refers to pressure. On a $P$–$V$ diagram this is a horizontal line. Increasing volume is an **expansion**; decreasing volume is a **compression**.

With $P$ fixed,

$$
V \propto T ,
$$

so on a $V$–$T$ diagram the process is a straight line through the origin with slope $nR/P$. Of two such lines, the **less steep** one corresponds to the **higher** pressure.

## Isothermal process ($T$ constant)

With $T$ fixed,

$$
PV = \text{constant}, \qquad P \propto \frac{1}{V} .
$$

On a $P$–$V$ diagram an isotherm is a rectangular hyperbola. On a $T$–$V$ or $T$–$P$ diagram it is a horizontal line.

## Adiabatic process ($Q = 0$)

An **adiabatic** process is one in which **no heat is exchanged** with the surroundings. Here none of $P$, $V$ or $T$ is constant; instead a combination of them is. For an ideal gas (we will prove this from the first law),

$$
PV^{\gamma} = \text{constant} ,
$$

where $\gamma$ is the **adiabatic exponent**. In general $\gamma = C_P/C_V$, the ratio of the heat capacities at constant pressure and at constant volume. For an ideal gas whose molecules have $f$ degrees of freedom,

$$
\gamma = 1 + \frac{2}{f} .
$$

| Gas | $f$ | $\gamma$ |
|---|---|---|
| Monatomic | 3 | $5/3 \approx 1.67$ |
| Diatomic (rigid) | 5 | $7/5 = 1.40$ |
| Non-linear triatomic (rigid) | 6 | $4/3 \approx 1.33$ |

As the molecules become more complex, $f$ increases and $\gamma$ decreases towards 1.

Using $P \propto T/V$, the adiabatic condition can be rewritten in terms of $T$ and $V$:

$$
TV^{\gamma - 1} = \text{constant} .
$$

On a $P$–$V$ diagram an adiabat looks like an isotherm but is **steeper**. Differentiating, the slope of an isotherm is $dP/dV = -P/V$, while that of an adiabat is $dP/dV = -\gamma P/V$, and $\gamma > 1$.

## Polytropic process

All of the processes above are special cases of the **polytropic process**,

$$
PV^{x} = \text{constant} ,
$$

where $x$ is the **polytropic exponent**. Note that the pressure appears to the first power; $x$ is the exponent of $V$ when the equation is written in this form.

The point of this general form is that any formula derived for a polytropic process (for the work done, say) immediately gives the result for each named process:

| $x$ | Process |
|---|---|
| $0$ | isobaric ($P$ constant) |
| $1$ | isothermal ($PV$ constant) |
| $\gamma$ | adiabatic |
| $\infty$ | isochoric |

The last case follows by taking the $x$-th root: $P^{1/x}V = \text{constant}$, and as $x \to \infty$ this becomes $V = \text{constant}$.

## Exercises

1. An ideal gas is compressed isothermally to half its volume. By what factor does its pressure change? What if the compression is adiabatic and the gas is monatomic?
2. A diatomic ideal gas (rigid molecules) at 300 K expands adiabatically to twice its volume. Find its final temperature.
3. Show that for a polytropic process $PV^x = \text{const}$ of an ideal gas, $TV^{x-1}$ is also constant, and find the relation between $T$ and $P$.
4. On a single $P$–$V$ diagram, sketch the isobar, isochore, isotherm and adiabat through a given state $(P_0, V_0)$. Which of the curves through that point is steepest?
5. For a polytropic process with exponent $x$, find the slope $dP/dV$ at $(P_0, V_0)$. Check that your result reproduces the four named processes.

<details markdown="1">
<summary>Answers</summary>

1. Isothermal: $P$ doubles. Adiabatic, monatomic: $P$ increases by $2^{5/3} \approx 3.17$.
2. $T_2 = T_1 (V_1/V_2)^{\gamma - 1} = 300 \times 2^{-0.4} \approx 227\ \text{K}$.
3. Substituting $P = nRT/V$ gives $nRT\,V^{x-1} = \text{const}$, so $TV^{x-1}$ is constant. Substituting $V = nRT/P$ instead gives $P^{1-x}T^{x} = \text{const}$.
4. The isochore (vertical) is steepest; then the adiabat ($-\gamma P_0/V_0$), the isotherm ($-P_0/V_0$), and the isobar (horizontal, slope zero).
5. $dP/dV = -xP_0/V_0$. This is $0$ for $x = 0$ (isobaric), $-P_0/V_0$ for $x = 1$ (isothermal), $-\gamma P_0/V_0$ for $x = \gamma$ (adiabatic), and infinite for $x \to \infty$ (isochoric).

</details>
