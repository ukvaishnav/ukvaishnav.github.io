---
title: Response functions
layout: course-section
---

A **response function** measures how strongly a system responds when we change one of its variables. Heat capacity, which tells us how much the temperature rises when we add heat, is one example. In non-equilibrium settings, an electrical or thermal conductivity, which tells us how much current flows for a given driving force, is another.

In this section we meet three response functions that describe how the volume of a system responds to changes in temperature and pressure.

## Three response functions

### Volume expansion coefficient

Heat a substance and its volume changes. For a small change in temperature $\Delta T$, the change in volume $\Delta V$ is proportional to $\Delta T$, and also to the volume we started with. So $\Delta V = \alpha V\,\Delta T$, which defines the **volume expansion coefficient**

$$
\alpha = \frac{1}{V}\frac{dV}{dT} = \frac{d\ln V}{dT} :
$$

the fractional change in volume per unit change in temperature. (In school the volume coefficient is often called $\gamma$, but we have reserved $\gamma$ for the adiabatic exponent.)

### Bulk modulus

The **bulk modulus** measures how hard a substance is to compress. It is the ratio of the volumetric stress, an extra pressure $dP$, to the volumetric strain, the fractional decrease in volume $-dV/V$:

$$
B = -V\frac{dP}{dV} = -\frac{dP}{d\ln V} .
$$

The minus sign makes $B$ positive, since an increase in pressure decreases the volume.

### Compressibility

The **compressibility** is the fractional decrease in volume per unit increase in pressure,

$$
\kappa = -\frac{1}{V}\frac{dV}{dP} = -\frac{d\ln V}{dP} = \frac{1}{B} .
$$

### Which process?

The derivatives above are not complete until we say what else is held fixed, since the response depends on the process. By convention:

- $\alpha$ is measured at constant pressure: $\alpha = \dfrac{1}{V}\left(\dfrac{\partial V}{\partial T}\right)_P$.
- $\kappa$ and $B$ are usually *isothermal*, at constant temperature: $\kappa_T = -\dfrac{1}{V}\left(\dfrac{\partial V}{\partial P}\right)_T$. The *adiabatic* compressibility $\kappa_S$, at constant entropy, is also important, for example in the theory of sound.

Below, for an ideal gas, we work out the same quantities along each named process.

## Response along a polytropic process

> For an ideal gas undergoing the polytropic process $PV^k = $ constant, find (a) the volume expansion coefficient, (b) the bulk modulus, (c) the compressibility and (d) the slope of the $P$–$V$ curve.

Take logarithms of the process equation:

$$
\ln P + k\ln V = \text{constant}. \tag{1}
$$

Using $PV = nRT$ to replace $P$, the process can also be written $TV^{k-1} = $ constant, or

$$
\ln T + (k - 1)\ln V = \text{constant}. \tag{2}
$$

**(a)** Differentiate (2) with respect to $T$:
$\dfrac{1}{T} + (k-1)\dfrac{1}{V}\dfrac{dV}{dT} = 0$, so

$$
\alpha = -\frac{1}{(k - 1)\,T} .
$$

**(b)** Differentiate (1) with respect to $V$:
$\dfrac{1}{P}\dfrac{dP}{dV} + \dfrac{k}{V} = 0$, so

$$
B = -V\frac{dP}{dV} = kP .
$$

**(c)** $\kappa = 1/B = \dfrac{1}{kP}$.

**(d)** From (b), the slope is

$$
\frac{dP}{dV} = -\frac{kP}{V} .
$$

Putting in the values of $k$ for the named processes:

| Process | $k$ | $\alpha$ | $B$ | $\kappa$ | $dP/dV$ |
|---|---|---|---|---|---|
| Isobaric | $0$ | $1/T$ | $0$ | $\infty$ | $0$ |
| Isothermal | $1$ | $\infty$ | $P$ | $1/P$ | $-P/V$ |
| Adiabatic | $\gamma$ | $-\dfrac{1}{(\gamma - 1)T}$ | $\gamma P$ | $\dfrac{1}{\gamma P}$ | $-\gamma P/V$ |
| Isochoric | $\infty$ | $0$ | $\infty$ | $0$ | $\infty$ |

Each entry makes physical sense:

- At constant pressure, nothing resists compression ($B = 0$): the slightest push changes the volume.
- At constant volume, the gas cannot be compressed at all ($\kappa = 0$).
- At constant temperature, the volume can change with no change in temperature, so $\alpha$ is infinite.
- The adiabatic $\alpha$ is negative: in an adiabatic process the gas warms up when it is *compressed*.

The adiabatic bulk modulus $\gamma P$ is the one that sets the **speed of sound** in a gas, $v = \sqrt{B/\rho}$. Newton assumed the compressions in a sound wave were isothermal and used $B = P$, which gave a speed about 15% too low for air. Laplace pointed out that they are too fast for heat to flow, so they are adiabatic, and $B = \gamma P$. This is the *Laplace correction*.

## Comparing curves on a $P$–$V$ diagram

At any point $(P, V)$, the slope of an adiabat is $-\gamma P/V$ and that of an isotherm is $-P/V$. Since $\gamma > 1$:

> Where an adiabat and an isotherm cross, the **adiabat is steeper**.

Similarly, where the adiabats of two different gases cross, the gas with the **larger $\gamma$** has the steeper adiabat. Both statements compare slopes at the same point, where $P$ and $V$ are the same, so only $\gamma$ matters.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/isotherm-adiabat.svg' | relative_url }}" alt="An isotherm and a steeper adiabat crossing at a point on a P-V diagram">
  <figcaption>Through any point, the adiabat is steeper than the isotherm by the factor $\gamma$.</figcaption>
</figure>

### Worked problems

> **1.** Two curves on a $P$–$V$ diagram cross at a point; at that point curve 2 is steeper than curve 1. One is an isotherm and the other an adiabat of the same gas. Which is which?

The steeper curve at the crossing is the adiabat: curve 1 is the isotherm and curve 2 the adiabat.

> **2.** Two adiabats cross at a point; curve 2 is steeper there. One is for hydrogen and the other for helium. Which is which?

Hydrogen, H$_2$, is diatomic: $f = 5$ and $\gamma = 7/5 = 1.4$. Helium is monatomic: $f = 3$ and $\gamma = 5/3 \approx 1.67$. Helium has the larger $\gamma$, so its adiabat is steeper: curve 2 is helium and curve 1 is hydrogen.

## Exercises

1. Show that for an ideal gas $\alpha = 1/T$ and $\kappa_T = 1/P$. Evaluate both for air at 300 K and 1 atm.
2. Estimate the speed of sound in air at 300 K using (a) $B = P$ (Newton) and (b) $B = \gamma P$ (Laplace). Take the density of air as $1.18\ \text{kg m}^{-3}$.
3. For a polytropic process with $k = 1.2$, is $\alpha$ positive or negative? What does this mean physically?
4. Show that $B_S/B_T = \gamma$ for an ideal gas, where $B_S$ and $B_T$ are the adiabatic and isothermal bulk moduli.

<details markdown="1">
<summary>Answers</summary>

1. $V = nRT/P$ gives $(\partial V/\partial T)_P = nR/P = V/T$ and $(\partial V/\partial P)_T = -nRT/P^2 = -V/P$. At 300 K and 1 atm: $\alpha \approx 3.3\times10^{-3}\ \text{K}^{-1}$, $\kappa_T \approx 9.9\times10^{-6}\ \text{Pa}^{-1}$.
2. (a) $\sqrt{1.013\times10^5/1.18} \approx 293\ \text{m s}^{-1}$. (b) $\sqrt{1.4\times1.013\times10^5/1.18} \approx 347\ \text{m s}^{-1}$, close to the measured value.
3. $\alpha = -1/(0.2\,T) < 0$: along this process the volume decreases as the temperature rises (the gas heats up while being compressed).
4. $B_S = \gamma P$ and $B_T = P$.

</details>
