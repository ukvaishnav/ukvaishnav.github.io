---
title: Heat engines
layout: course-section
---

Thermodynamics grew up around engines. Around the turn of the nineteenth century, steam engines were transforming industry, much as new technologies transform it today. Engineers burnt coal and wood and turned the heat into mechanical work, and physicists such as Carnot and Clausius began to ask the natural questions. How much of the heat can be turned into work? Could *all* of it be? Their answers led to the second law of thermodynamics.

A charming modern example is the **Stirling engine**. A small one, the size of the palm of your hand, set on top of a cup of hot coffee, will turn its flywheel indefinitely; some will even run on the warmth of a hand. All it needs is a temperature difference.

## The working substance and the cycle

Strip any heat engine down to its essentials and you find three parts:

- a **hot reservoir** at temperature $T_H$, the *source* of heat (the furnace of a steam engine, the reactor of a nuclear power station);
- a **cold reservoir** at temperature $T_C < T_H$, the *sink* into which waste heat is dumped (usually the surroundings);
- a **working substance** that carries energy between them and does the work.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/heat-engine.svg' | relative_url }}" alt="Schematic of a heat engine: heat Q_H flows from a hot reservoir into the engine, work W comes out, and heat Q_C flows to a cold reservoir">
  <figcaption>Every heat engine, reduced to its essentials.</figcaption>
</figure>

The working substance goes through a **cycle**. In each cycle it absorbs heat $Q_H$ from the hot reservoir, does work $W$, rejects heat $Q_C$ to the cold reservoir, and returns to its initial state. Remarkably, the working substance of most power stations, even nuclear ones, is still the same as in the earliest steam engines: water and steam. Water is abundant, it boils at a convenient temperature, and its other properties suit the purpose well (though impurities such as dissolved salts must be removed, because they deposit on and corrode the pipes).

## Efficiency

The working substance returns to its initial state, so over a cycle $\Delta U = 0$, and the first law gives

$$
W = Q_H - Q_C ,
$$

where $Q_H$ and $Q_C$ are both taken as positive amounts. The **efficiency** is the fraction of the heat taken in that comes out as work:

$$
\eta = \frac{W}{Q_H} = 1 - \frac{Q_C}{Q_H} .
$$

The efficiency would be 1 (100%) only if $Q_C = 0$, that is, if no heat at all were rejected. Early steam engines managed 20–30% at best, and no one, however ingenious, could build an engine that rejected no heat. That observation is the heart of the second law, which is the subject of the next section.

## The Carnot engine

The simplest engine that works between just two reservoirs is the **Carnot engine**. Its cycle has four reversible stages:

1. **Isothermal expansion** at $T_H$ ($A \to B$): the working substance, in contact with the hot reservoir, absorbs heat $Q_H$.
2. **Adiabatic expansion** ($B \to C$): isolated from both reservoirs, it expands and cools from $T_H$ to $T_C$.
3. **Isothermal compression** at $T_C$ ($C \to D$): in contact with the cold reservoir, it rejects heat $Q_C$.
4. **Adiabatic compression** ($D \to A$): isolated again, it is compressed and warms back up to $T_H$.

Heat is exchanged only in the two isothermal stages.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/carnot-cycle.svg' | relative_url }}" alt="The Carnot cycle on a P-V diagram: two isotherms and two adiabats enclosing a shaded region">
  <figcaption>The Carnot cycle. The enclosed area is the work done in one cycle.</figcaption>
</figure>

### Efficiency of a Carnot engine

Take an ideal gas as the working substance. In an isothermal stage $\Delta U = 0$, so the heat exchanged equals the work:

$$
Q_H = nRT_H\ln\frac{V_B}{V_A}, \qquad Q_C = nRT_C\ln\frac{V_C}{V_D} .
$$

The two adiabatic stages connect the two isotherms, and along each, $TV^{\gamma - 1} = $ constant:

$$
T_H V_B^{\gamma - 1} = T_C V_C^{\gamma - 1}, \qquad T_H V_A^{\gamma - 1} = T_C V_D^{\gamma - 1} .
$$

Dividing one by the other gives $V_B/V_A = V_C/V_D$, so the logarithms in $Q_H$ and $Q_C$ are equal and

$$
\frac{Q_C}{Q_H} = \frac{T_C}{T_H} .
$$

The efficiency of a Carnot engine is therefore

$$
\eta_{\text{Carnot}} = 1 - \frac{T_C}{T_H} ,
$$

with the temperatures in kelvin. It depends only on the temperatures of the two reservoirs.

### Carnot's theorem

> **Carnot's theorem.** No engine working between two reservoirs at temperatures $T_H$ and $T_C$ can be more efficient than a Carnot engine working between the same reservoirs:
>
> $$
> \eta \leq 1 - \frac{T_C}{T_H} .
> $$
>
> All reversible engines working between the same two reservoirs have this same efficiency, whatever their working substance.

We will prove this from the second law. It sets an absolute limit: a power station with steam at 600 K rejecting heat at 300 K can never exceed 50% efficiency, however well it is engineered.

## Worked problem: a rectangular cycle

> A diatomic ideal gas is taken around a rectangular cycle on the $P$–$V$ diagram, from $(V_0, P_0)$ to $(V_0, 4P_0)$ to $(3V_0, 4P_0)$ to $(3V_0, P_0)$ and back. Find the efficiency.

The four stages are: (1) heating at constant volume, (2) expansion at constant pressure, (3) cooling at constant volume and (4) compression at constant pressure.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rectangular-cycle.svg' | relative_url }}" alt="A rectangular cycle on a P-V diagram between V_0 and 3V_0 and between P_0 and 4P_0">
  <figcaption>The rectangular cycle of the worked problem.</figcaption>
</figure>

**Work.** Over a cycle, the net work is the area enclosed:
$W = (4P_0 - P_0)(3V_0 - V_0) = 6P_0V_0$.

**Heat absorbed.** With $f = 5$, $\Delta U = \tfrac{5}{2}\Delta(PV)$.

- Stage 1: $W_1 = 0$, so $Q_1 = \Delta U_1 = \tfrac{5}{2}V_0(4P_0 - P_0) = \tfrac{15}{2}P_0V_0$.
- Stage 2: $W_2 = 4P_0 \times 2V_0 = 8P_0V_0$ and $\Delta U_2 = \tfrac{5}{2}\times 4P_0 \times 2V_0 = 20P_0V_0$, so $Q_2 = 28P_0V_0$.
- Stages 3 and 4: both $Q_3$ and $Q_4$ come out negative (check this), so in these stages heat is rejected.

The heat absorbed is $Q_H = Q_1 + Q_2 = \tfrac{71}{2}P_0V_0$, so

$$
\eta = \frac{W}{Q_H} = \frac{6}{71/2} = \frac{12}{71} \approx 17\% .
$$

Compare a Carnot engine working between the highest and lowest temperatures reached in this cycle, $T_{\max} = 12P_0V_0/nR$ at $(3V_0, 4P_0)$ and $T_{\min} = P_0V_0/nR$ at $(V_0, P_0)$: its efficiency would be $1 - 1/12 \approx 92\%$. The rectangular cycle exchanges heat over a whole range of temperatures, not just at the extremes, and pays for it.

## Exercises

1. Find $Q_3$ and $Q_4$ for the rectangular cycle, and check that $Q_1 + Q_2 + Q_3 + Q_4 = W$.
2. A Carnot engine works between 500 K and 300 K and absorbs 1000 J per cycle. How much work does it do, and how much heat does it reject?
3. To improve the efficiency of a Carnot engine, is it better to raise $T_H$ by 10 K or to lower $T_C$ by 10 K?
4. A car engine burns fuel at about 2000 K and exhausts at about 400 K. What is the largest efficiency it could have? (Real car engines reach about 25–35%.)

<details markdown="1">
<summary>Answers</summary>

1. Stage 3: $W_3 = 0$, $Q_3 = \tfrac{5}{2}\times 3V_0(P_0 - 4P_0) = -\tfrac{45}{2}P_0V_0$. Stage 4: $W_4 = P_0(V_0 - 3V_0) = -2P_0V_0$, $\Delta U_4 = \tfrac{5}{2}P_0(-2V_0) = -5P_0V_0$, so $Q_4 = -7P_0V_0$. Total: $\tfrac{15}{2} + 28 - \tfrac{45}{2} - 7 = 6$, equal to $W/P_0V_0$.
2. $\eta = 1 - 300/500 = 0.4$, so $W = 400$ J and $Q_C = 600$ J.
3. Since $\partial\eta/\partial T_C = -1/T_H$ and $\partial\eta/\partial T_H = T_C/T_H^2$, and $T_C < T_H$, lowering $T_C$ helps more.
4. $1 - 400/2000 = 80\%$.

</details>
