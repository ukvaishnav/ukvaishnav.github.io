---
title: Clausius's theorem and entropy
layout: course-section
---

The second law, as stated by Clausius and by Kelvin and Planck, is a statement about what cannot happen. Clausius turned it into an inequality, and from that inequality defined a new state function, the **entropy**, which makes the second law quantitative.

## Clausius's theorem

> **Clausius's theorem.** For any cyclic process,
>
> $$
> \oint \frac{\text{đ}Q}{T} \leq 0 ,
> $$
>
> where $\text{đ}Q$ is the heat absorbed by the system from a reservoir at temperature $T$. **Equality holds if and only if the whole cycle is reversible.**

The theorem can be proved from either statement of the second law. Here we check it for the simplest case, a cycle that exchanges heat with just two reservoirs.

### Check: an engine between two reservoirs

An engine absorbs $Q_H$ from the reservoir at $T_H$ and rejects $Q_C$ at $T_C$ (both positive). Heat is exchanged only with the two reservoirs, so

$$
\oint \frac{\text{đ}Q}{T} = \frac{Q_H}{T_H} - \frac{Q_C}{T_C} .
$$

For a **Carnot engine**, which is reversible, we showed in the section on heat engines that $Q_C/Q_H = T_C/T_H$, so

$$
\oint \frac{\text{đ}Q}{T} = \frac{Q_H}{T_H} - \frac{Q_C}{T_C} = 0 ,
$$

in agreement with the theorem.

Conversely, the theorem proves **Carnot's theorem**. For any engine between the two reservoirs, $Q_H/T_H - Q_C/T_C \le 0$ gives $Q_C/Q_H \ge T_C/T_H$, so

$$
\eta = 1 - \frac{Q_C}{Q_H} \leq 1 - \frac{T_C}{T_H} ,
$$

with equality only for a reversible engine.

## Entropy

For a reversible cycle, $\oint \text{đ}Q/T = 0$. But a quantity whose integral around every closed path vanishes is exactly what a **state function** looks like: its change between two states does not depend on the path. So we define a state function $S$, the **entropy**, by

> $$
> dS = \frac{\text{đ}Q_{\text{rev}}}{T} ,
> \qquad
> \Delta S = S_B - S_A = \int_A^B \frac{\text{đ}Q_{\text{rev}}}{T} ,
> $$
>
> where the integral is taken along any **reversible** path from $A$ to $B$.

Although $\text{đ}Q$ is not an exact differential, dividing it by $T$ makes it one. (In the language of differential equations, $1/T$ is an *integrating factor* for heat.) Entropy is extensive, and its SI unit is J K$^{-1}$.

For a reversible process we can now write the heat as

$$
\text{đ}Q_{\text{rev}} = T\,dS ,
$$

just as we wrote the reversible work as $\text{đ}W = P\,dV$. Both hold *only* for reversible processes.

### The Clausius inequality

What about an irreversible process from $A$ to $B$? Make a cycle: go from $A$ to $B$ along the irreversible path, and return from $B$ to $A$ along a reversible one. Clausius's theorem applies to the cycle as a whole, which is irreversible:

$$
\int_A^B \frac{\text{đ}Q}{T}\Bigg|_{\text{irrev}} + \int_B^A \frac{\text{đ}Q_{\text{rev}}}{T} < 0 .
$$

The second integral is $S_A - S_B = -\Delta S$. So

> $$
> \int_A^B \frac{\text{đ}Q}{T} \leq \Delta S ,
> $$
>
> with equality only for a reversible process. This is the **Clausius inequality**.

### Entropy of the universe

The heat $\text{đ}Q$ absorbed by the system comes from its surroundings, which, if they are a large reservoir at temperature $T$, change their entropy by $-\text{đ}Q/T$. So $-\int \text{đ}Q/T$ is the entropy change of the surroundings, $\Delta S_{\text{surr}}$, and the Clausius inequality becomes

$$
\Delta S_{\text{total}} = \Delta S_{\text{system}} + \Delta S_{\text{surr}} \geq 0 .
$$

> The total entropy of a system and its surroundings never decreases. It stays constant in a reversible process and increases in an irreversible one.

This is the most famous form of the second law. Note that the entropy of the *system* can go down, for example when a hot object cools; it is the total that cannot.

## Examples

### Heat flowing from hot to cold

Heat $Q$ flows from a large body at $T_H$ to another at $T_C$. Each body is so large that its temperature does not change, and each exchanges heat reversibly with its own interior. Then

$$
\Delta S_{\text{total}} = -\frac{Q}{T_H} + \frac{Q}{T_C} = Q\left(\frac{1}{T_C} - \frac{1}{T_H}\right) ,
$$

which is positive when $T_H > T_C$. Heat flowing from cold to hot would give a negative total, which is forbidden: this is the Clausius statement again.

### Entropy of an ideal gas

For a reversible change of an ideal gas, $\text{đ}Q_{\text{rev}} = dU + P\,dV = nC_V\,dT + nRT\,dV/V$, so

$$
dS = nC_V\frac{dT}{T} + nR\frac{dV}{V},
\qquad
\Delta S = nC_V\ln\frac{T_2}{T_1} + nR\ln\frac{V_2}{V_1} .
$$

### Free expansion revisited

In the free expansion of an ideal gas from $V$ to $2V$, no heat flows, so $\int \text{đ}Q/T = 0$. But entropy is a state function, and the initial and final states are at the same temperature, so we can calculate $\Delta S$ along the reversible isotherm joining them:

$$
\Delta S = nR\ln 2 > 0 = \int \frac{\text{đ}Q}{T} .
$$

The Clausius inequality is strict, confirming that free expansion is irreversible. The surroundings are untouched, so this is also the entropy change of the universe. (It also shows, as promised, that $Q \neq \int T\,dS$ for an irreversible process.)

## The fundamental equation of thermodynamics

For a reversible process, substitute $\text{đ}Q = T\,dS$ and $\text{đ}W = P\,dV$ into the first law, $\text{đ}Q = dU + \text{đ}W$:

$$
T\,dS = dU + P\,dV ,
\qquad\text{or}\qquad
dU = T\,dS - P\,dV .
$$

This is the **fundamental equation of thermodynamics**, the first law written entirely in terms of state functions.

Although we derived it for a reversible process, it relates changes of state functions only, so it holds for **any** two neighbouring equilibrium states, however the system is taken from one to the other. What depends on the process is only how $dU$ is split between heat and work. In the free expansion, for example, $dU = 0$ and $T\,dS = P\,dV$, while the actual heat and work are both zero.

This equation is the starting point for the mathematical structure of thermodynamics, which we develop in the next sections.

## Exercises

1. 1 kg of water at 100 °C is turned into steam at 100 °C. Find its change in entropy ($L_V = 2.26\times10^6$ J kg$^{-1}$).
2. 1 kg of water is heated from 20 °C to 80 °C ($s = 4186$ J kg$^{-1}$ K$^{-1}$). Find its change in entropy.
3. That water is heated by putting it in contact with a reservoir at 80 °C. Find the entropy change of the reservoir and of the universe.
4. One mole of a monatomic ideal gas is taken from (300 K, 10 L) to (600 K, 20 L). Find $\Delta S$.
5. Use Clausius's theorem to show that a refrigerator working between $T_C$ and $T_H$ needs work $W \ge Q_C(T_H/T_C - 1)$ to remove heat $Q_C$ from the cold reservoir.

<details markdown="1">
<summary>Answers</summary>

1. $\Delta S = mL/T = 2.26\times10^6/373 \approx 6.06\times10^3$ J K$^{-1}$.
2. $\Delta S = ms\ln(T_2/T_1) = 4186\ln(353/293) \approx 780$ J K$^{-1}$.
3. The reservoir gives heat $Q = 4186 \times 60 \approx 2.51\times10^5$ J at 353 K: $\Delta S_{\text{res}} \approx -711$ J K$^{-1}$. $\Delta S_{\text{total}} \approx +69$ J K$^{-1} > 0$.
4. $\Delta S = \tfrac{3}{2}R\ln 2 + R\ln 2 = \tfrac{5}{2}R\ln 2 \approx 14.4$ J K$^{-1}$.
5. The refrigerator absorbs $Q_C$ at $T_C$ and rejects $Q_C + W$ at $T_H$. Clausius: $Q_C/T_C - (Q_C + W)/T_H \le 0$, which rearranges to the result.

</details>
