---
title: Phase equilibrium and the Clausius–Clapeyron equation
layout: course-section
---

Along a coexistence curve two phases are in equilibrium (see the section on phases and phase diagrams). The slope of the curve, $dP/dT$, tells us how much the pressure must change, when the temperature changes, for the two phases to stay in equilibrium. The **Clausius–Clapeyron equation** gives this slope in terms of measurable quantities. We derive it in two ways.

## Derivation from a Maxwell relation

Consider a substance on the liquid–gas coexistence curve, partly liquid and partly gas, at temperature $T$. Along the curve the pressure depends only on the temperature, $P = P_{\text{coex}}(T)$; it does not depend on how much of the substance is liquid and how much is gas. So, at fixed volume,

$$
\left(\frac{\partial P}{\partial T}\right)_V = \frac{dP}{dT}\bigg|_{\text{coex}} .
$$

Now use the Maxwell relation from the free energy:

$$
\left(\frac{\partial P}{\partial T}\right)_V = \left(\frac{\partial S}{\partial V}\right)_T .
$$

The right-hand side asks how the entropy changes when the volume is changed at constant temperature. In the coexistence region, increasing the volume at constant $T$ (and therefore constant $P$) simply turns more liquid into gas. Converting a mass $m$ increases the volume by $m(v_g - v_l)$, where $v = 1/\rho$ is the **specific volume** (volume per unit mass), and absorbs heat $mL$ at temperature $T$, increasing the entropy by $mL/T$. So

$$
\left(\frac{\partial S}{\partial V}\right)_T = \frac{L/T}{v_g - v_l} .
$$

Putting these together:

> **Clausius–Clapeyron equation.**
>
> $$
> \frac{dP}{dT} = \frac{L}{T\,(v_2 - v_1)} = \frac{L}{T\left(\dfrac{1}{\rho_2} - \dfrac{1}{\rho_1}\right)} ,
> $$
>
> where $L$ is the latent heat (per unit mass) for the transition from phase 1 to phase 2, and $v_1$, $v_2$ are the specific volumes of the two phases.

The same argument applies to any coexistence curve. The slope of the curve is fixed by three measurable quantities: the latent heat, the transition temperature and the change in specific volume.

## Derivation from the chemical potentials

Along the coexistence curve the two phases always have equal chemical potentials, $\mu_1(T, P) = \mu_2(T, P)$. If we move a little way along the curve, to $(T + dT, P + dP)$, they must still be equal, so their changes must be equal too:

$$
d\mu_1 = d\mu_2 .
$$

The Gibbs–Duhem relation, $N\,d\mu = -S\,dT + V\,dP$, written per particle (or per mole, or per unit mass) with $s = S/N$ and $v = V/N$, reads $d\mu = -s\,dT + v\,dP$. So

$$
-s_1\,dT + v_1\,dP = -s_2\,dT + v_2\,dP
\quad\Longrightarrow\quad
\frac{dP}{dT} = \frac{s_2 - s_1}{v_2 - v_1} = \frac{\Delta s}{\Delta v} .
$$

The jump in entropy is related to the latent heat, $L = T\,\Delta s$, which gives the Clausius–Clapeyron equation again. This derivation shows clearly what the equation needs: a jump in entropy (a latent heat) and a jump in volume between the two phases. These are the hallmarks of a *first-order* phase transition, discussed in the next section.

## The vapour pressure of a liquid

An important special case is the coexistence of a liquid with its vapour. Two approximations make the equation easy to integrate:

1. The vapour occupies a far larger volume per mole than the liquid, $v_g \gg v_l$, so $\Delta v \approx v_g$.
2. The vapour behaves as an ideal gas, $v_g = RT/P$ per mole.

With $L_m$ the latent heat per mole,

$$
\frac{dP}{dT} = \frac{L_m}{T\,v_g} = \frac{L_mP}{RT^2}
\quad\Longrightarrow\quad
\frac{dP}{P} = \frac{L_m}{R}\frac{dT}{T^2} .
$$

If $L_m$ is roughly constant, integrating gives

$$
\ln P = -\frac{L_m}{RT} + \text{constant},
\qquad
P = P_0\exp\left[-\frac{L_m}{R}\left(\frac{1}{T} - \frac{1}{T_0}\right)\right] .
$$

The vapour pressure rises steeply, roughly exponentially, with temperature. A liquid boils when its vapour pressure reaches the pressure of its surroundings, so the same equation tells us how the boiling point depends on pressure.

## Two examples

**Boiling water.** At 100 °C, $L = 2.26\times10^6$ J kg$^{-1}$, $v_g \approx 1.67$ m$^3$ kg$^{-1}$ and $v_l \approx 0.001$ m$^3$ kg$^{-1}$, so

$$
\frac{dP}{dT} \approx \frac{2.26\times10^6}{373 \times 1.67} \approx 3.6\times10^3\ \text{Pa K}^{-1} .
$$

The boiling point rises by about 1 K for every 3.6 kPa (about 0.036 atm) increase in pressure. This is why a pressure cooker, at about 2 atm, cooks at about 120 °C, and why water boils below 100 °C on a mountain.

**Melting ice.** At 0 °C, $L = 3.34\times10^5$ J kg$^{-1}$, $v_l = 1.000\times10^{-3}$ m$^3$ kg$^{-1}$ and $v_s = 1.091\times10^{-3}$ m$^3$ kg$^{-1}$. Ice is *less* dense than water, so $v_l - v_s < 0$ and

$$
\frac{dP}{dT} \approx \frac{3.34\times10^5}{273 \times (-0.091\times10^{-3})} \approx -1.3\times10^7\ \text{Pa K}^{-1} \approx -130\ \text{atm K}^{-1} .
$$

The slope is negative: increasing the pressure *lowers* the melting point of ice, though only slightly, by about 0.0075 K per atmosphere. Water is unusual in this; for most substances the solid is denser and the melting curve has a positive slope.

## Exercises

1. Estimate the boiling point of water at 0.7 atm (roughly the pressure at 3000 m altitude). Take $L_m = 40.7$ kJ mol$^{-1}$.
2. The vapour pressure of a liquid doubles between 20 °C and 35 °C. Estimate its molar latent heat of vaporisation.
3. Why does the derivation from the chemical potentials fail if the two phases have the same entropy and volume?

<details markdown="1">
<summary>Answers</summary>

1. $\dfrac{1}{T} = \dfrac{1}{373} - \dfrac{R}{L_m}\ln 0.7 = 0.002681 + 0.0000729$, so $T \approx 363$ K, about 90 °C.
2. $\ln 2 = \dfrac{L_m}{R}\left(\dfrac{1}{293} - \dfrac{1}{308}\right)$, so $L_m \approx 8.314 \times 0.693/(1.66\times10^{-4}) \approx 35$ kJ mol$^{-1}$.
3. Then $\Delta s = \Delta v = 0$ and the formula gives $0/0$. This is the situation in a second-order transition, which needs the Ehrenfest equations instead (next section).

</details>
