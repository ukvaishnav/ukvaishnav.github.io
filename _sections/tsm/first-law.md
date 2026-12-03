---
title: First law of thermodynamics
layout: course-section
---

We have already used the first law informally, for example in the capacitor example of the previous section. Here we state it properly and use it to find the heat capacities of an ideal gas in the named processes.

## Statement

Consider any system with internal energy $U$. Suppose it receives heat $Q$ from its surroundings and does work $W$ on them. Energy is conserved, so whatever heat comes in and is not spent on work must have gone into internal energy:

> **First law of thermodynamics.**
>
> $$
> Q = \Delta U + W ,
> $$
>
> where $Q$ is the heat given **to** the system and $W$ is the work done **by** the system.

The first law is the law of conservation of energy, extended to include heat as a form of energy transfer.

**A note on signs.** Many chemistry books, and some physics books, use $W$ for the work done *on* the system, and write the first law as $\Delta U = Q + W$. The physics is the same; only the sign of $W$ differs. Always check which convention a book or an exam question is using.

### Differential form

For a small change,

$$
\text{đ}Q = dU + \text{đ}W .
$$

The bars are a reminder that heat and work are not state functions (see the previous section), whereas $U$ is. So $dU$ is an exact differential and $\text{đ}Q$ and $\text{đ}W$ are not, even though the first two combine to give the third.

### Cyclic processes

A **cyclic process** returns the system to its initial state; on a $P$–$V$ diagram it is a closed curve. Because $U$ is a state function,

$$
\oint dU = 0 ,
$$

so over a complete cycle

$$
Q_{\text{net}} = W_{\text{net}} = \oint P\,dV .
$$

The net heat absorbed equals the net work done, which is the **area enclosed** by the cycle on the $P$–$V$ diagram: positive if the cycle runs clockwise, negative if anticlockwise. In general neither is zero. A cycle that encloses no area does no net work: for example, cooling a gas at constant volume and then heating it back up along the same vertical line.

## The internal energy of an ideal gas

From the equipartition theorem, an ideal gas whose molecules have $f$ degrees of freedom has

$$
U = \frac{f}{2}nRT = \frac{f}{2}PV = \frac{PV}{\gamma - 1} ,
\qquad \gamma = 1 + \frac{2}{f} .
$$

The crucial feature is that **$U$ depends only on $T$**. So for any process of an ideal gas, whatever the path,

$$
\Delta U = \frac{f}{2}nR\,\Delta T = \frac{nR\,\Delta T}{\gamma - 1} = \frac{\Delta(PV)}{\gamma - 1} .
$$

In particular, $\Delta U = 0$ whenever the initial and final temperatures are equal. This is special to the ideal gas: in a real gas the molecules interact, and $U$ depends on the volume as well.

## Heat capacities of an ideal gas

Recall that the molar heat capacity in a given process is $C = \dfrac{1}{n}\dfrac{\text{đ}Q}{dT}$. The first law gives $\text{đ}Q = dU + \text{đ}W$, and we know both terms on the right for each named process.

### Constant volume

No work is done, $\text{đ}W = 0$, so all the heat goes into internal energy: $\text{đ}Q = dU = \dfrac{nR\,dT}{\gamma - 1}$. Hence

$$
C_V = \frac{R}{\gamma - 1} = \frac{f}{2}R .
$$

Since $U$ depends only on $T$, this gives a useful result for an ideal gas in **any** process:

$$
dU = nC_V\,dT .
$$

### Constant pressure

Now $\text{đ}W = P\,dV = nR\,dT$, so

$$
\text{đ}Q = \frac{nR\,dT}{\gamma - 1} + nR\,dT = \frac{\gamma}{\gamma - 1}\,nR\,dT ,
$$

and

$$
C_P = \frac{\gamma R}{\gamma - 1} = \left(\frac{f}{2} + 1\right)R .
$$

Comparing with $C_V$ gives **Mayer's relation**,

$$
C_P - C_V = R ,
$$

which holds for an ideal gas. At constant pressure the gas expands as it warms, and the extra heat, $R$ per mole per kelvin, pays for the work it does.

The **adiabatic exponent** is defined as the ratio of the two heat capacities,

$$
\gamma = \frac{C_P}{C_V} ,
$$

which for an ideal gas agrees with $\gamma = 1 + 2/f$.

**A shortcut.** For an isobaric process of an ideal gas, $W = \Delta(PV)$, while $\Delta U = \Delta(PV)/(\gamma - 1)$. So if you know only the work done and the type of gas,

$$
\Delta U = \frac{W}{\gamma - 1}, \qquad Q = \frac{\gamma}{\gamma - 1}W ,
$$

with no need for the temperatures, volumes or number of moles. Questions that seem to give too little information can often be answered this way.

### Constant temperature

$\Delta U = 0$, so $Q = W = nRT\ln(V_f/V_i)$. Heat flows in but the temperature does not change, so

$$
C = \frac{1}{n}\frac{\text{đ}Q}{dT} = \infty .
$$

### Adiabatic

$\text{đ}Q = 0$ by definition, while the temperature does change, so

$$
C = 0 .
$$

**Deriving $PV^\gamma = $ constant.** We can now prove the adiabatic law that we have been using. With $\text{đ}Q = 0$,

$$
0 = dU + P\,dV = \frac{d(PV)}{\gamma - 1} + P\,dV = \frac{P\,dV + V\,dP}{\gamma - 1} + P\,dV .
$$

Multiplying by $\gamma - 1$ and collecting terms,

$$
\gamma P\,dV + V\,dP = 0
\quad\Longrightarrow\quad
\gamma\frac{dV}{V} + \frac{dP}{P} = 0 .
$$

Integrating, $\gamma\ln V + \ln P = \text{constant}$, that is,

$$
PV^\gamma = \text{constant} .
$$

This derivation used the ideal-gas internal energy. For a general substance an adiabatic process still obeys a relation of this kind locally, with $\gamma = C_P/C_V$, but showing that needs the Maxwell relations, which we meet later.

### Polytropic

For $PV^x = $ constant, the work is $W = -\dfrac{nR\,\Delta T}{x - 1}$, so

$$
Q = \Delta U + W = \left(\frac{1}{\gamma - 1} - \frac{1}{x - 1}\right)nR\,\Delta T ,
$$

and

$$
C = \frac{R}{\gamma - 1} - \frac{R}{x - 1} .
$$

This one formula contains all the others:

| $x$ | Process | $C$ |
|---|---|---|
| $0$ | isobaric | $\dfrac{R}{\gamma-1} + R = C_P$ |
| $1$ | isothermal | $\infty$ |
| $\gamma$ | adiabatic | $0$ |
| $\infty$ | isochoric | $\dfrac{R}{\gamma-1} = C_V$ |

Notice that for $1 < x < \gamma$ the heat capacity is **negative**: the gas absorbs heat and yet cools down, because it does more work than the heat it receives.

### Summary

For $n$ moles of ideal gas in quasi-static processes:

| Process | $W$ | $\Delta U$ | $Q$ | $C$ |
|---|---|---|---|---|
| Isochoric | $0$ | $nC_V\Delta T$ | $nC_V\Delta T$ | $C_V = \dfrac{R}{\gamma - 1}$ |
| Isobaric | $nR\,\Delta T$ | $nC_V\Delta T$ | $nC_P\Delta T$ | $C_P = \dfrac{\gamma R}{\gamma - 1}$ |
| Isothermal | $nRT\ln\dfrac{V_f}{V_i}$ | $0$ | $nRT\ln\dfrac{V_f}{V_i}$ | $\infty$ |
| Adiabatic | $-nC_V\Delta T$ | $nC_V\Delta T$ | $0$ | $0$ |
| Polytropic | $-\dfrac{nR\,\Delta T}{x - 1}$ | $nC_V\Delta T$ | $nC\,\Delta T$ | $\dfrac{R}{\gamma-1} - \dfrac{R}{x-1}$ |

## Worked problems

A handy conversion for problems set in atmospheres and litres: $1\ \text{atm} \approx 10^5\ \text{Pa}$ and $1\ \text{L} = 10^{-3}\ \text{m}^3$, so

$$
1\ \text{atm L} \approx 100\ \text{J} .
$$

(More precisely, 101.3 J.)

### Problem 1: two paths between the same states

> Two moles of a diatomic ideal gas are taken from state $A$ (5 L, 2 atm) to state $C$ (1 L, 4 atm) along two different paths: (i) isobarically to $B$ (1 L, 2 atm) and then isochorically to $C$; (ii) along the straight line from $A$ to $C$ on the $P$–$V$ diagram. Find the heat given to the gas in $AB$, $BC$ and $AC$.

The gas is diatomic and nothing suggests a high temperature, so we ignore vibrations: $f = 5$ and $\Delta U = \tfrac{5}{2}\Delta(PV)$.

**$A \to B$** (isobaric compression). The volume decreases, so the work done by the gas is negative:
$W_{AB} = 2 \times (1 - 5)\ \text{atm L} = -8\ \text{atm L} = -800\ \text{J}$.
$\Delta U_{AB} = \tfrac{5}{2}(2 \times 1 - 2 \times 5) \times 100\ \text{J} = -2000\ \text{J}$.
$Q_{AB} = \Delta U_{AB} + W_{AB} = -2800\ \text{J}$.

**$B \to C$** (isochoric). $W_{BC} = 0$, so
$Q_{BC} = \Delta U_{BC} = \tfrac{5}{2}(4 \times 1 - 2 \times 1) \times 100\ \text{J} = 500\ \text{J}$.

**$A \to C$** (straight line). The work is the area of the trapezium under the line, with parallel sides 2 atm and 4 atm, a width of 4 L, and a negative sign because the volume decreases:
$W_{AC} = -\tfrac{1}{2}(2 + 4) \times 4 \times 100\ \text{J} = -1200\ \text{J}$.
$\Delta U_{AC} = \tfrac{5}{2}(4 \times 1 - 2 \times 5) \times 100\ \text{J} = -1500\ \text{J}$, which equals $\Delta U_{AB} + \Delta U_{BC}$, as it must.
$Q_{AC} = -1500 - 1200 = -2700\ \text{J}$.

Along $A \to B \to C$ the heat is $-2800 + 500 = -2300$ J, but along $A \to C$ it is $-2700$ J. The change in internal energy is the same for both paths; the heat is not.

### Problem 2: using the state function

> A gas is taken from $A$ (2 L, 4 atm) to $B$ (6 L, 4 atm) at constant pressure, and then to $C$ (6 L, 2 atm) at constant volume. The heat given to it is $Q_{AB} = 100$ J and $Q_{BC} = 150$ J. Find the heat given to the gas when it goes from $A$ straight to $C$ along a line on the $P$–$V$ diagram. Options: (a) 100 J (b) −100 J (c) −150 J (d) −200 J.

We are not told what gas it is, so we cannot calculate $\Delta U$ directly. But $\Delta U$ does not depend on the path, so

$$
Q_{AC} - W_{AC} = \Delta U_{AC} = \Delta U_{ABC} = Q_{ABC} - W_{ABC} ,
$$

giving

$$
Q_{AC} = Q_{ABC} + W_{AC} - W_{ABC} .
$$

Here $Q_{ABC} = 100 + 150 = 250$ J. The works are areas under the paths (both positive, since the volume increases):
$W_{AC} = \tfrac{1}{2}(4 + 2) \times 4 \times 100\ \text{J} = 1200$ J (a trapezium), and
$W_{ABC} = 4 \times 4 \times 100\ \text{J} = 1600$ J (only $AB$ contributes).
Therefore

$$
Q_{AC} = 250 + 1200 - 1600 = -150\ \text{J},
$$

answer **(c)**.

## Exercises

1. In a cyclic process a gas absorbs 500 J of heat in total and rejects 300 J. How much net work does it do? What is its net change in internal energy?
2. One mole of a monatomic ideal gas is heated from 300 K to 400 K (a) at constant volume, (b) at constant pressure. Find $Q$, $W$ and $\Delta U$ in each case.
3. For a polytropic process with $x = 1.2$ in a monatomic ideal gas, find the molar heat capacity. Does the gas warm up or cool down when it absorbs heat?
4. Using $TV^{\gamma - 1} = $ constant, find the final temperature when air ($\gamma = 1.4$) at 300 K is compressed adiabatically to one tenth of its volume (roughly what happens in a diesel engine).
5. Show that the work done by an ideal gas in an adiabatic process equals $-nC_V\Delta T$, directly from the first law.
6. An ideal gas expands isobarically and does 400 J of work. If the gas is diatomic (rigid molecules), how much heat did it absorb, and by how much did its internal energy change?

<details markdown="1">
<summary>Answers</summary>

1. $W_{\text{net}} = Q_{\text{net}} = 500 - 300 = 200$ J; $\Delta U = 0$.
2. (a) $W = 0$, $Q = \Delta U = \tfrac{3}{2}R(100) \approx 1247$ J. (b) $\Delta U \approx 1247$ J (the same, since it depends only on $T$), $W = R(100) \approx 831$ J, $Q = \tfrac{5}{2}R(100) \approx 2079$ J.
3. $\gamma = 5/3$: $C = \dfrac{R}{2/3} - \dfrac{R}{0.2} = 1.5R - 5R = -3.5R$. The heat capacity is negative, so the gas cools while absorbing heat.
4. $T_2 = 300 \times 10^{0.4} \approx 754$ K.
5. With $Q = 0$, $W = -\Delta U = -nC_V\Delta T$.
6. $\gamma = 7/5$: $\Delta U = W/(\gamma - 1) = 400/0.4 = 1000$ J and $Q = \gamma W/(\gamma - 1) = 1400$ J.

</details>
