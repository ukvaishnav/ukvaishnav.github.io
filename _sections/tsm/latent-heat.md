---
title: Latent heat
layout: course-section
---

Heat given to a system either changes its temperature or changes its phase. The section on work and heat dealt with the first case, through the heat capacity. This section deals with the second.

## Phase changes happen at constant temperature

Suppose a substance is in phase 1, say a solid, and we keep adding heat until it has turned completely into phase 2, say a liquid. A change of this kind is called a **phase transition**.

The remarkable fact is that, as long as the transition is under way, **the temperature and pressure stay constant**. All the heat goes into changing the phase. Only when the transition is complete does the temperature start to change again.

Since nothing else changes, the heat needed depends only on how much substance there is:

$$
Q = mL ,
$$

which defines the **latent heat** $L$: the heat needed to change the phase of unit mass of the substance.

*Latent* means hidden. We usually judge whether heat is going into a system by watching its temperature rise; during a phase change the heat goes in but the thermometer shows nothing.

Two values for water, at atmospheric pressure:

| Transition | Temperature | Latent heat |
|---|---|---|
| Melting (fusion), ice → water | 0 °C | $L_F \approx 80\ \text{cal g}^{-1} \approx 3.34\times10^5\ \text{J kg}^{-1}$ |
| Boiling (vaporisation), water → steam | 100 °C | $L_V \approx 540\ \text{cal g}^{-1} \approx 2.26\times10^6\ \text{J kg}^{-1}$ |

So 80 cal turns 1 g of ice at 0 °C into 1 g of water still at 0 °C, and 540 cal turns 1 g of water at 100 °C into steam still at 100 °C.

## Worked problem

> How much heat is needed to turn 10 g of ice at −10 °C into steam at 100 °C? Use $s_{\text{ice}} = 0.5\ \text{cal g}^{-1}\,{}^\circ\text{C}^{-1}$, $s_{\text{water}} = 1\ \text{cal g}^{-1}\,{}^\circ\text{C}^{-1}$, $L_F = 80\ \text{cal g}^{-1}$ and $L_V = 540\ \text{cal g}^{-1}$.

A substance can melt or boil only at its melting or boiling point. So the heating happens in four stages, alternating between changes of temperature ($Q = ms\,\Delta T$) and changes of phase ($Q = mL$):

| Stage | What happens | Heat |
|---|---|---|
| $Q_1$ | ice warms from −10 °C to 0 °C | $10 \times 0.5 \times 10 = 50$ cal |
| $Q_2$ | ice melts at 0 °C | $10 \times 80 = 800$ cal |
| $Q_3$ | water warms from 0 °C to 100 °C | $10 \times 1 \times 100 = 1000$ cal |
| $Q_4$ | water boils at 100 °C | $10 \times 540 = 5400$ cal |

The total is

$$
Q = 50 + 800 + 1000 + 5400 = 7250\ \text{cal} .
$$

Most of the heat goes into boiling: turning water into steam takes more than five times as much heat as warming it from freezing to boiling.

We will see later, through the Clausius–Clapeyron equation, how the latent heat is related to the way the transition temperature changes with pressure.

## Exercises

1. How much heat must be removed from 50 g of water at 20 °C to turn it into ice at 0 °C?
2. 20 g of ice at 0 °C is dropped into 100 g of water at 50 °C in an insulated container. Find the final temperature.
3. Steam at 100 °C causes much worse burns than the same mass of water at 100 °C. Explain why, with numbers.

<details markdown="1">
<summary>Answers</summary>

1. $50 \times 1 \times 20 + 50 \times 80 = 1000 + 4000 = 5000$ cal.
2. Melting the ice takes $20 \times 80 = 1600$ cal; cooling the water to 0 °C would release $100 \times 50 = 5000$ cal, so all the ice melts. Then $100(50 - T) = 1600 + 20T$, giving $T = 3400/120 \approx 28$ °C.
3. Each gram of steam releases 540 cal on condensing before it even starts to cool, compared with at most about 100 cal from cooling a gram of water from 100 °C to skin temperature.

</details>
