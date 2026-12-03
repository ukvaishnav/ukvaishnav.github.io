---
title: Landau theory of continuous phase transitions
layout: course-section
---

Landau proposed a simple and remarkably general way of thinking about phase transitions, based only on the shape of the free energy. This section develops it for continuous transitions, using a magnet as the running example.

## The free-energy landscape

Imagine plotting the free energy of a material at a given temperature against some variable that describes its state, such as its density. The material settles where the free energy is lowest. If there is a single minimum, there is a single phase; as the temperature changes, the minimum moves, but the picture stays the same.

When two phases are possible, the free energy has **two minima**. Liquid in a box with its vapour above it is an example: one minimum corresponds to the liquid, the other to the vapour, and they are separated by a barrier. The deeper minimum is the more stable phase, and most of the material is found there. Only the few molecules with enough energy to cross the barrier escape into the shallower one, which is why a liquid has only a little vapour above it, not half its molecules.

In general the free-energy landscape may have many minima, and the lowest one is the stable phase. The variable on the horizontal axis, chosen so that it distinguishes the phases, is the **order parameter**.

### The order parameter

> An **order parameter** is a quantity that is zero in one phase (usually the high-temperature, disordered phase) and non-zero in the other.

In a first-order transition the density can play this role, since it jumps between the phases. But the term is used above all for **continuous** transitions, where the density, entropy and other obvious quantities change smoothly, and some other quantity is needed to tell the phases apart:

| Transition | Order parameter |
|---|---|
| Ferromagnet → paramagnet | magnetisation $m$ |
| Liquid–gas critical point | $\rho_{\text{liquid}} - \rho_{\text{gas}}$ |
| Superconductor → normal metal | superconducting wavefunction |
| Order–disorder in an alloy | fraction of atoms on "correct" sites |

**Why a magnet orders.** In a ferromagnet, the interaction between neighbouring atomic magnetic moments favours aligning them. Through chains of neighbours, a moment can "talk to" others far away and coordinate with them. Temperature acts as noise that disrupts this conversation. (Think of a group of friends who can easily follow each other's conversation in the street, but not in a crowded hall where everyone is talking at once.) Above the Curie temperature the thermal noise wins, the moments point randomly, and $m = 0$: the paramagnetic phase. Below it the interaction wins and the moments align: $m \neq 0$.

Even below the Curie temperature, a lump of iron is not magnetised as a whole. It breaks up into **domains**, each fully magnetised but pointing in different directions, so on large scales the magnetisation averages out. This is why iron, whose Curie temperature is about 770 °C, does not stick to other iron at room temperature.

## The Landau free energy

Near a continuous transition the order parameter $m$ is small, so Landau expanded the free energy in powers of $m$. For a magnet in a field $h$:

$$
F(m, T, h) = F_0(T) + \tfrac{1}{2}a\,t\,m^2 + \tfrac{1}{4}b\,m^4 - hm,
\qquad
t = \frac{T - T_c}{T_c},
$$

with $a, b > 0$. Only even powers of $m$ appear in zero field, because magnetisation up and magnetisation down are equally good (the system is symmetric under $m \to -m$). The field $h$ breaks that symmetry through the term $-hm$.

The key assumption is that the coefficient of $m^2$ changes sign at $T_c$. In zero field:

- **Above $T_c$** ($t > 0$): both terms are positive, and $F$ has a single minimum at $m = 0$. This is the disordered phase.
- **At $T_c$** ($t = 0$): the quadratic term vanishes and the minimum becomes very flat, $F - F_0 \propto m^4$.
- **Below $T_c$** ($t < 0$): the quadratic term is negative, $m = 0$ becomes a maximum, and $F$ takes a "W" shape with two equal minima at $\pm m_0$. The system chooses one of them, magnetised up or down. Choosing between two equally good states that are related by a symmetry is called *spontaneous symmetry breaking*.

A field $h \neq 0$ tilts the landscape, making one of the two minima deeper.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/landau-free-energy.svg' | relative_url }}" alt="Left: Landau free energy against m above, at and below the critical temperature. Right: the double well tilted by a field">
  <figcaption>The Landau free energy. Below $T_c$ the single minimum splits into two (left); a field makes one of them deeper (right).</figcaption>
</figure>

The equilibrium state minimises $F$:

$$
\frac{\partial F}{\partial m} = a\,t\,m + b\,m^3 - h = 0 . \tag{1}
$$

From this one equation, Landau theory predicts how all the thermodynamic quantities behave near $T_c$. Each behaves as a power of $\lvert t\rvert$ (or of $h$), and the powers are called **critical exponents**.

## Predictions

### The order parameter: exponent $\beta$

In zero field, (1) gives $m(at + bm^2) = 0$. Above $T_c$ the only solution is $m = 0$. Below $T_c$ the minima are at

$$
m_0 = \pm\sqrt{\frac{a\lvert t\rvert}{b}} \propto \lvert t\rvert^{1/2} .
$$

Writing $m_0 \propto \lvert t\rvert^\beta$, Landau theory predicts $\beta = \tfrac{1}{2}$. Plotted against temperature, $m_0$ is zero above $T_c$ and splits into two branches, $\pm m_0$, below it.

### The critical isotherm: exponent $\delta$

At $T = T_c$ ($t = 0$), (1) becomes $bm^3 = h$:

$$
m = \left(\frac{h}{b}\right)^{1/3} \propto h^{1/\delta}, \qquad \delta = 3 .
$$

### The susceptibility: exponent $\gamma$

The **susceptibility** measures how strongly the order parameter responds to the field:

$$
\chi = \left(\frac{\partial m}{\partial h}\right)_{h = 0} .
$$

Differentiate (1) with respect to $h$: $(at + 3bm^2)\,\chi = 1$.

- Above $T_c$, $m = 0$, so $\chi = \dfrac{1}{a\,t}$.
- Below $T_c$, $bm_0^2 = a\lvert t\rvert = -at$, so $at + 3bm_0^2 = -2at = 2a\lvert t\rvert$ and $\chi = \dfrac{1}{2a\lvert t\rvert}$.

On both sides $\chi \propto \lvert t\rvert^{-\gamma}$ with $\gamma = 1$: the susceptibility diverges at $T_c$. The amplitudes differ by a factor of two:

$$
\frac{\chi_+}{\chi_-} = 2 ,
$$

where $\chi_+$ and $\chi_-$ are the amplitudes above and below $T_c$.

### The heat capacity: exponent $\alpha$

Substitute the equilibrium $m$ back into $F$ (in zero field). Above $T_c$, $m = 0$ and $F = F_0$. Below $T_c$, $m_0^2 = -at/b$, so

$$
F = F_0 + \tfrac{1}{2}at\left(-\frac{at}{b}\right) + \tfrac{1}{4}b\left(\frac{at}{b}\right)^2 = F_0 - \frac{a^2t^2}{4b} .
$$

The entropy is $S = -\partial F/\partial T$, and with $dt/dT = 1/T_c$,

$$
S = S_0 + \frac{a^2 t}{2bT_c} \quad (T < T_c), \qquad S = S_0 \quad (T > T_c).
$$

The entropy is continuous at $T_c$ (both expressions equal $S_0$ at $t = 0$): there is **no latent heat**, as expected for a continuous transition. The heat capacity $C = T\,\partial S/\partial T$, however, is not continuous:

$$
C_{T \to T_c^-} - C_{T \to T_c^+} = \frac{a^2}{2bT_c} .
$$

It has a finite **jump** at $T_c$, and no divergence. In the language of critical exponents, $C \propto \lvert t\rvert^{-\alpha}$ with $\alpha = 0$.

### Summary

| Quantity | Behaviour | Exponent | Landau value |
|---|---|---|---|
| Order parameter ($T < T_c$) | $m_0 \propto \lvert t\rvert^\beta$ | $\beta$ | $1/2$ |
| Critical isotherm ($T = T_c$) | $m \propto h^{1/\delta}$ | $\delta$ | $3$ |
| Susceptibility | $\chi \propto \lvert t\rvert^{-\gamma}$ | $\gamma$ | $1$ |
| Heat capacity | $C \propto \lvert t\rvert^{-\alpha}$ | $\alpha$ | $0$ (a jump) |

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/landau-predictions.svg' | relative_url }}" alt="Three small plots against temperature: the order parameter splitting into two branches, the susceptibility diverging on both sides, and the heat capacity jumping">
  <figcaption>Landau theory's predictions near $T_c$.</figcaption>
</figure>

These values do not depend on $a$ or $b$, or on what the material is: Landau theory predicts the same exponents for every continuous transition. Experiments show that the exponents are indeed **universal**, shared by large classes of very different systems, but their measured values generally differ from Landau's. For example, $\beta \approx 0.33$ for the liquid–gas critical point and for real three-dimensional magnets. Landau theory neglects the large fluctuations near $T_c$ (remember that the correlation length diverges there). We will see what it misses, and why it is still a very good starting point, when we study the Ising model and mean-field theory.

## Exercises

1. Sketch $F(m) - F_0$ for $T > T_c$, $T = T_c$ and $T < T_c$, first with $h = 0$ and then with a small positive $h$.
2. Show that the exponents satisfy the relations $\alpha + 2\beta + \gamma = 2$ and $\gamma = \beta(\delta - 1)$ (the *Rushbrooke* and *Widom* relations).
3. Add a term $\tfrac{1}{6}c\,m^6$ with $c > 0$ and take $b < 0$. Sketch the free energy near the transition and explain why the transition becomes first order. (This is how Landau theory describes first-order transitions.)
4. The measured exponents of three-dimensional magnets are roughly $\beta \approx 0.33$, $\gamma \approx 1.24$, $\delta \approx 4.8$. Do they satisfy the Widom relation?

<details markdown="1">
<summary>Answers</summary>

1. Above $T_c$: a single parabola-like well at $m = 0$. At $T_c$: a flat-bottomed ($m^4$) well. Below $T_c$: a W with equal minima at $\pm m_0$. A positive $h$ tilts each curve, so the minimum at positive $m$ is the deeper one.
2. $0 + 2(\tfrac{1}{2}) + 1 = 2$; and $\beta(\delta - 1) = \tfrac{1}{2}(3 - 1) = 1 = \gamma$.
3. With $b < 0$, a third minimum appears at non-zero $m$ while the minimum at $m = 0$ is still present. As $T$ falls, the outer minima become deeper than the central one at some temperature, and the stable state jumps discontinuously from $m = 0$ to a finite $m$.
4. $\beta(\delta - 1) \approx 0.33 \times 3.8 \approx 1.25 \approx \gamma$. Yes.

</details>
