---
title: Real gases and the van der Waals equation
layout: course-section
---

The ideal gas has no interactions and no phase transitions: it never condenses. The **van der Waals equation** is the simplest model of a real gas, and despite its simplicity it captures the liquid–gas transition, the critical point and the Joule–Thomson inversion temperature.

## The equation

An ideal gas is made of point particles that do not interact. The van der Waals model corrects both assumptions.

**Attraction.** Real molecules attract one another. A molecule about to hit the wall is pulled back by the rest of the gas behind it, so it hits the wall less hard, and the pressure on the wall is *lower* than for an ideal gas. The reduction is proportional to the number of molecules hitting the wall and to the number pulling them back, so to $(n/V)^2$. To recover the "ideal" pressure we must add it back: $P \to P + a n^2/V^2$.

**Finite size.** Real molecules take up space, so not all of the container's volume is available to them. The excluded volume is proportional to the number of molecules: $V \to V - nb$, where $b$ is the excluded volume per mole.

Together:

$$
\left(P + \frac{an^2}{V^2}\right)(V - nb) = nRT ,
$$

or, in terms of the molar volume $v = V/n$,

$$
\left(P + \frac{a}{v^2}\right)(v - b) = RT .
$$

The constants $a$ and $b$ are different for each gas. For nitrogen, $a \approx 0.137$ Pa m$^6$ mol$^{-2}$ and $b \approx 3.9\times10^{-5}$ m$^3$ mol$^{-1}$.

## The Joule–Thomson coefficient

In the section on the Joule–Thomson expansion we found $\mu_{JT} = \dfrac{1}{c_P}\left[T\left(\dfrac{\partial v}{\partial T}\right)_P - v\right]$. For a van der Waals gas we can calculate it.

Write $P = \dfrac{RT}{v - b} - \dfrac{a}{v^2}$ and differentiate at constant pressure:

$$
0 = \frac{R}{v - b}\,dT + \left[-\frac{RT}{(v - b)^2} + \frac{2a}{v^3}\right]dv ,
\qquad
\left(\frac{\partial v}{\partial T}\right)_P = \frac{R(v - b)}{RT - 2a(v - b)^2/v^3} .
$$

Then

$$
T\left(\frac{\partial v}{\partial T}\right)_P - v = \frac{RT(v - b) - RTv + 2a(v - b)^2/v^2}{RT - 2a(v - b)^2/v^3} ,
$$

so, exactly,

$$
\mu_{JT} = \frac{1}{c_P}\,\frac{\dfrac{2a}{v^2}(v - b)^2 - RTb}{RT - \dfrac{2a}{v^3}(v - b)^2} .
$$

### The inversion temperature

$\mu_{JT}$ changes sign where the numerator vanishes, at the **inversion temperature**

$$
T_i = \frac{2a}{Rb}\left(1 - \frac{b}{v}\right)^2 .
$$

For a dilute gas we can simplify with two approximations: the molecules occupy a small fraction of the volume, $b \ll v$, and the attraction energy is small compared with the thermal energy, $a/v \ll RT$. Then

$$
T_i \approx \frac{2a}{Rb},
\qquad
\mu_{JT} \approx \frac{1}{c_P}\left(\frac{2a}{RT} - b\right) = \frac{b}{c_P}\left(\frac{T_i}{T} - 1\right) .
$$

- Below $T_i$, $\mu_{JT} > 0$: Joule–Thomson expansion **cools** the gas.
- Above $T_i$, $\mu_{JT} < 0$: it **warms** the gas.

Notice that even in the dilute limit $\mu_{JT}$ is not zero, as it would be for an ideal gas. Some properties of a dilute van der Waals gas approach those of an ideal gas, but the gas does not *become* ideal. To cool a gas by throttling, it must start below its inversion temperature; otherwise other methods are needed, such as evaporative cooling, or at very low temperatures magnetic or laser cooling.

## The critical point

Plot the van der Waals isotherms, $P(v)$ at fixed $T$, for a range of temperatures.

- At **high temperature** the isotherms are smooth, decreasing curves, much like those of an ideal gas: $dP/dv < 0$ everywhere.
- At **low temperature** each isotherm develops a wiggle, with a local minimum and a local maximum. Between them $dP/dv > 0$: the pressure would *increase* as the gas expands, which is mechanically unstable. This unstable stretch is where the real substance separates into coexisting liquid and vapour. (The van der Waals isotherm is replaced there by a horizontal line at the vapour pressure, located by the *Maxwell construction*.)
- In between there is one **critical isotherm**, at the **critical temperature** $T_c$, where the maximum and minimum merge into a single point at which the isotherm is momentarily flat: a **point of inflection**.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/vdw-isotherms.svg' | relative_url }}" alt="Van der Waals isotherms in reduced units, with the critical isotherm, an isotherm below it showing a loop, and the Maxwell construction">
  <figcaption>Van der Waals isotherms in units of the critical values. Below $T_c$ each isotherm has an unstable loop, replaced in reality by a horizontal line where liquid and vapour coexist. At $T_c$ the loop shrinks to a single point of inflection.</figcaption>
</figure>

So at the critical point both the first and the second derivative of $P$ vanish:

$$
\left(\frac{\partial P}{\partial v}\right)_T = 0, \qquad \left(\frac{\partial^2 P}{\partial v^2}\right)_T = 0 .
$$

From $P = \dfrac{RT}{v - b} - \dfrac{a}{v^2}$:

$$
\frac{RT_c}{(v_c - b)^2} = \frac{2a}{v_c^3}, \tag{1}
$$

$$
\frac{2RT_c}{(v_c - b)^3} = \frac{6a}{v_c^4}. \tag{2}
$$

Dividing (1) by (2) gives $\dfrac{v_c - b}{2} = \dfrac{v_c}{3}$, that is,

$$
v_c = 3b .
$$

Substituting back into (1), $\dfrac{RT_c}{4b^2} = \dfrac{2a}{27b^3}$, so

$$
T_c = \frac{8a}{27Rb} ,
$$

and from the equation of state,

$$
P_c = \frac{RT_c}{2b} - \frac{a}{9b^2} = \left(\frac{4}{27} - \frac{1}{9}\right)\frac{a}{b^2} = \frac{a}{27b^2} .
$$

> **Critical constants of a van der Waals gas.**
>
> $$
> v_c = 3b, \qquad T_c = \frac{8a}{27Rb}, \qquad P_c = \frac{a}{27b^2} .
> $$

Two useful consequences:

- **The compressibility factor** $Z = Pv/RT$ measures how far a gas is from ideal ($Z = 1$ for an ideal gas). At the critical point,
  $$
  Z_c = \frac{P_cv_c}{RT_c} = \frac{3}{8} = 0.375 .
  $$
  This is a universal prediction for all van der Waals gases. Real gases have $Z_c \approx 0.23$–$0.31$, so the model is only qualitatively right.
- **Critical and inversion temperatures.** Comparing with $T_i \approx 2a/Rb$,
  $$
  T_c = \frac{4}{27}\,T_i \approx 0.15\,T_i .
  $$
  A gas must be cooled well below its inversion temperature before it can be liquefied.

## Exercises

1. Show that the van der Waals equation reduces to the ideal gas law when $v \gg b$ and $a/v \ll RT$.
2. Using the values of $a$ and $b$ for nitrogen given above, calculate its critical temperature and pressure, and compare with the measured values, 126 K and 34 bar.
3. Define reduced variables $\tilde P = P/P_c$, $\tilde v = v/v_c$, $\tilde T = T/T_c$. Show that the van der Waals equation becomes $\left(\tilde P + \dfrac{3}{\tilde v^2}\right)(3\tilde v - 1) = 8\tilde T$, which contains no constants specific to the gas. (This is the *law of corresponding states*.)
4. Find $Z = Pv/RT$ for a van der Waals gas to first order in $1/v$, and show that the gas behaves ideally ($Z \approx 1$) at the *Boyle temperature* $T_B = a/Rb$.

<details markdown="1">
<summary>Answers</summary>

1. Drop $b$ compared with $v$ and $a/v^2$ compared with $P \approx RT/v$.
2. $T_c = 8(0.137)/(27 \times 8.314 \times 3.9\times10^{-5}) \approx 125$ K; $P_c = 0.137/(27 \times (3.9\times10^{-5})^2) \approx 3.3\times10^6$ Pa $= 33$ bar. Both are close to the measured values.
3. Substitute $P = \tilde P a/27b^2$, $v = 3b\tilde v$, $T = 8a\tilde T/27Rb$ and simplify.
4. $Z = \dfrac{v}{v - b} - \dfrac{a}{RTv} \approx 1 + \dfrac{1}{v}\left(b - \dfrac{a}{RT}\right)$, which equals 1 to this order when $T = a/Rb$.

</details>
