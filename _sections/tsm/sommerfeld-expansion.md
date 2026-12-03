---
title: "Low-temperature behaviour: the Sommerfeld expansion"
layout: course-section
---

Classical physics predicts that every free electron in a metal contributes $\frac32k_B$ to the heat capacity, as an atom of a monatomic gas does. Experiments around 1900 found no such contribution: the heat capacity of metals is close to the Dulong–Petit value $3R$ of the lattice alone. This was one of the great puzzles of the electron theory of metals, and it was resolved by Sommerfeld in 1928 using Fermi–Dirac statistics. In this section we find how the Fermi gas behaves when $0 < T \ll T_F$.

## The idea

Warming the gas from $T = 0$ to a small temperature $T$ changes the occupation only within about $k_BT$ of the Fermi energy: some particles are promoted from just below $\varepsilon_F$ to just above it.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/fg-occupation.svg' | relative_url }}" alt="Left: the Fermi-Dirac occupation against energy for T = 0, 0.05, 0.2 and 0.5 T_F; the step at epsilon_F becomes rounded over a width of a few k T. Right: the number of particles per unit energy, root epsilon times the occupation, for the same temperatures">
  <figcaption>Left: the occupation of a state, $\bar n(\varepsilon)$. Right: the number of particles per unit energy, $g(\varepsilon)\bar n(\varepsilon)$, for a 3D gas. At $T = 0.05\,T_F$ only a thin sliver near $\varepsilon_F$ is rearranged. By $T = 0.5\,T_F$ the step has washed out and the gas is on its way to being classical.</figcaption>
</figure>

A rough estimate already gives the main result. The number of particles that are excited is about $g(\varepsilon_F)\,k_BT$, the number of states within $k_BT$ of the Fermi energy. Each gains an energy of about $k_BT$. So

$$
U(T) - U_0 \sim g(\varepsilon_F)(k_BT)^2, \qquad C_V \sim g(\varepsilon_F)k_B^2T .
$$

With $g(\varepsilon_F) = 3N/2\varepsilon_F$, this is $C_V \sim Nk_B\,T/T_F$: smaller than the classical value by the factor $T/T_F \approx 0.004$ at room temperature. That is why the electrons hardly contribute. To get the numerical factors we need to evaluate the integrals carefully.

## The Sommerfeld lemma

The integrals we need have the form

$$
I = \int_0^\infty\varphi(\varepsilon)\,\bar n(\varepsilon)\,d\varepsilon, \qquad \bar n(\varepsilon) = \frac{1}{e^{\beta(\varepsilon - \mu)} + 1},
$$

with $\varphi = g$ for the number of particles and $\varphi = \varepsilon g$ for the energy. Define $\Phi(\varepsilon) = \int_0^\varepsilon\varphi(\varepsilon')\,d\varepsilon'$ and integrate by parts. The boundary terms vanish ($\Phi(0) = 0$ and $\bar n(\infty) = 0$), leaving

$$
I = \int_0^\infty\Phi(\varepsilon)\left(-\frac{\partial\bar n}{\partial\varepsilon}\right)d\varepsilon .
$$

The function $-\partial\bar n/\partial\varepsilon$ is a sharp peak of width a few $k_BT$ centred on $\mu$, with unit area. (At $T = 0$ it is a delta function.) It is even about $\mu$. So expand $\Phi$ in a Taylor series about $\mu$,

$$
\Phi(\varepsilon) = \Phi(\mu) + (\varepsilon - \mu)\Phi'(\mu) + \tfrac12(\varepsilon - \mu)^2\Phi''(\mu) + \cdots
$$

Since $\mu \gg k_BT$, the lower limit can be moved to $-\infty$ with an exponentially small error. The odd terms vanish by symmetry, and with $x = \beta(\varepsilon - \mu)$,

$$
I = \Phi(\mu) + \frac12\Phi''(\mu)(k_BT)^2\int_{-\infty}^{\infty}\frac{x^2e^x}{(e^x + 1)^2}\,dx + \cdots
$$

The integral is $\pi^2/3$. With $\Phi'' = \varphi'$:

$$
\boxed{\;\int_0^\infty\varphi(\varepsilon)\,\bar n(\varepsilon)\,d\varepsilon = \int_0^\mu\varphi(\varepsilon)\,d\varepsilon + \frac{\pi^2}{6}(k_BT)^2\varphi'(\mu) + \frac{7\pi^4}{360}(k_BT)^4\varphi'''(\mu) + \cdots\;}
$$

The first term is the $T = 0$ result with $\varepsilon_F$ replaced by $\mu$. The corrections come in even powers of $k_BT/\mu$.

## The chemical potential

Take $\varphi = g$. The number of particles is fixed, and at $T = 0$ it is $\int_0^{\varepsilon_F}g\,d\varepsilon$. So

$$
\int_0^{\varepsilon_F}g\,d\varepsilon = \int_0^\mu g\,d\varepsilon + \frac{\pi^2}{6}(k_BT)^2g'(\mu) .
$$

The difference between the two integrals is $\int_\mu^{\varepsilon_F}g\,d\varepsilon \approx (\varepsilon_F - \mu)g(\varepsilon_F)$, to the order we need. Therefore

$$
\mu = \varepsilon_F - \frac{\pi^2}{6}(k_BT)^2\frac{g'(\varepsilon_F)}{g(\varepsilon_F)} .
$$

The chemical potential moves so as to keep $N$ fixed. If $g$ increases with energy, there are more states above $\varepsilon_F$ than below, and particles spreading symmetrically about $\mu$ would add particles; to prevent that, $\mu$ must fall. In 3D, $g \propto \sqrt\varepsilon$ and $g'/g = 1/2\varepsilon_F$:

$$
\boxed{\;\mu = \varepsilon_F\left[1 - \frac{\pi^2}{12}\left(\frac{T}{T_F}\right)^2 + \cdots\right] .\;}
$$

In 2D, $g$ is constant and the correction vanishes. (In fact all the power-law corrections vanish; see the next section.) In 1D, $g$ decreases and $\mu$ rises.

## The energy and the heat capacity

Now take $\varphi = \varepsilon g$, so that $\varphi' = g + \varepsilon g'$:

$$
U = \int_0^\mu\varepsilon g\,d\varepsilon + \frac{\pi^2}{6}(k_BT)^2\left[g(\mu) + \mu g'(\mu)\right] .
$$

The first term is $U_0 + (\mu - \varepsilon_F)\varepsilon_Fg(\varepsilon_F)$. Inserting $\mu - \varepsilon_F$ from above, the terms in $g'$ cancel, leaving

$$
U = U_0 + \frac{\pi^2}{6}g(\varepsilon_F)(k_BT)^2 .
$$

This is the rough estimate with the factor $\pi^2/6$. The heat capacity is

$$
\boxed{\;C_V = \frac{\pi^2}{3}g(\varepsilon_F)\,k_B^2T = \frac{\pi^2}{2}Nk_B\frac{T}{T_F}\qquad (3\text{D}) .\;}
$$

It is **linear in $T$**, and depends on the gas only through the density of states at the Fermi energy. This is a general result for fermions: it holds for any $g(\varepsilon)$, and even for interacting electrons in a real metal, with $g(\varepsilon_F)$ replaced by the true density of states at the Fermi surface. In 3D,

$$
U = \frac35N\varepsilon_F\left[1 + \frac{5\pi^2}{12}\left(\frac{T}{T_F}\right)^2 + \cdots\right], \qquad
P = \frac23\frac UV .
$$

The entropy follows from $S = \int_0^T(C_V/T')\,dT'$. Since $C_V \propto T$, this gives $S = C_V = \frac{\pi^2}{2}Nk_B\,T/T_F$, which vanishes as $T \to 0$, as the third law requires.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/fg-mu-heat-capacity.svg' | relative_url }}" alt="Left: chemical potential over epsilon_F against T over T_F for the 3D gas (exact and Sommerfeld), the 2D gas, and the classical gas. Right: heat capacity per particle against T over T_F, rising linearly at first and approaching 3/2">
  <figcaption>Left: the chemical potential of the ideal Fermi gas. The Sommerfeld formula (dotted) is accurate up to about $T \approx 0.3\,T_F$. At high temperature $\mu$ becomes large and negative and joins the classical result. In 2D, $\mu$ stays almost exactly at $\varepsilon_F$ until $T \approx 0.3\,T_F$. Right: the heat capacity rises linearly, $C_V = \frac{\pi^2}{2}Nk_B\,T/T_F$, and approaches the classical $\frac32Nk_B$ only for $T \gtrsim T_F$.</figcaption>
</figure>

## Explore

The demo calculates $\mu$, $U$ and $C_V$ exactly, by solving $\int g\bar n\,d\varepsilon = N$ numerically, and compares them with the Sommerfeld formulas. Try the following.

- At $T = 0.01\,T_F$, the occupation is still almost a step, and only about 1% of the particles are above $\varepsilon_F$.
- Find the temperature at which the Sommerfeld heat capacity is 10% too large. (It is about $0.16\,T_F$.)
- Switch to 2D and watch $\mu$: it stays at $\varepsilon_F$ to many decimal places at low temperature.
- Switch to 1D: $\mu$ rises above $\varepsilon_F$ at first, because $g(\varepsilon)$ decreases with energy.

<div class="eq-demo" data-demo="fermi-gas"></div>

## Electrons in metals

At low temperature, the heat capacity of a metal has two parts: the electrons, $\gamma T$, and the lattice vibrations, which follow the Debye law $AT^3$ (see the chapter on the Bose gas):

$$
C = \gamma T + AT^3, \qquad \frac CT = \gamma + AT^2 .
$$

A plot of $C/T$ against $T^2$ is a straight line, with intercept $\gamma$ and slope $A$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/fg-potassium.svg' | relative_url }}" alt="Straight line of C over T against T squared, with intercept 2.08 and slope 2.57 in millijoules per mole per kelvin to the fourth">
  <figcaption>$C/T$ against $T^2$ for potassium below 0.55 K, using the measured coefficients $\gamma \approx 2.08$ mJ mol$^{-1}$ K$^{-2}$ and $A \approx 2.57$ mJ mol$^{-1}$ K$^{-4}$. Below about 1 K the electrons dominate.</figcaption>
</figure>

Per mole, with one free electron per atom, the Sommerfeld result is $\gamma = \frac{\pi^2}{2}R/T_F$. For potassium, $T_F = 2.46 \times 10^4$ K gives $\gamma = 1.67$ mJ mol$^{-1}$ K$^{-2}$, close to the measured 2.08. For copper the free-electron value is $0.50$ against the measured $0.70$. The ratio of measured to calculated $\gamma$ is called the **thermal effective mass**, $m^{\ast}/m$ (since $g(\varepsilon_F) \propto m$). It is close to 1 for simple metals, and can be several hundred in "heavy-fermion" compounds, but the linear law survives in all of them.

The electronic contribution equals the lattice one at $T^{\ast} = \sqrt{\gamma/A}$: about 0.9 K for potassium and 4 K for copper. Above a few kelvin the lattice dominates, and at room temperature the electrons add only about 1% to $3R$. Sommerfeld's puzzle is solved.

## Exercises

1. Evaluate $\int_{-\infty}^{\infty}x^2e^x(e^x + 1)^{-2}\,dx$. (Write the integrand as $x^2\,d(-1/(e^x + 1))/dx$, integrate by parts, and use $\int_0^\infty x\,dx/(e^x + 1) = \pi^2/12$.)
2. Using $g(\varepsilon) = \frac{3N}{2}\varepsilon^{1/2}\varepsilon_F^{-3/2}$, show that $\mu = \varepsilon_F[1 - \frac{\pi^2}{12}(T/T_F)^2]$ and $U = \frac35N\varepsilon_F[1 + \frac{5\pi^2}{12}(T/T_F)^2]$.
3. Show that the entropy of the degenerate Fermi gas is $S = \frac{\pi^2}{3}g(\varepsilon_F)k_B^2T$. Interpret it as roughly $k_B$ for each of the $g(\varepsilon_F)k_BT$ excited particles.
4. Find $\gamma$ for sodium ($T_F = 3.7 \times 10^4$ K) and the temperature at which the electronic heat capacity equals the lattice heat capacity, given $A = 12\pi^4R/5\theta_D^3$ with $\theta_D = 158$ K.
5. A gas of fermions has $g(\varepsilon) = C\varepsilon^2$ (for example, ultra-relativistic particles). Find $\mu(T)$ to order $T^2$.

<details markdown="1">
<summary>Answers</summary>

1. The integrand is even, and $e^x/(e^x + 1)^2 = -\frac{d}{dx}\frac{1}{e^x + 1}$. So the integral is $2\int_0^\infty x^2\left(-\frac{d}{dx}\frac{1}{e^x+1}\right)dx = 2\left[-\frac{x^2}{e^x + 1}\right]_0^\infty + 4\int_0^\infty\frac{x\,dx}{e^x + 1} = 4\cdot\frac{\pi^2}{12} = \frac{\pi^2}{3}$.
2. $g'/g = 1/2\varepsilon_F$ in the formula for $\mu$. For $U$, $\frac{\pi^2}{6}g(\varepsilon_F)(k_BT)^2 = \frac{\pi^2}{4}N(k_BT)^2/\varepsilon_F = \frac35N\varepsilon_F\cdot\frac{5\pi^2}{12}(T/T_F)^2$.
3. $S = \int_0^T C_V\,dT'/T' = C_V$ for $C_V \propto T$. With $g(\varepsilon_F)k_BT$ particles excited, $S/k_B \approx \frac{\pi^2}{3}$ per excited particle: each has a choice of a few states.
4. $\gamma = \frac{\pi^2}{2}\cdot8.314/3.7 \times 10^4 = 1.1$ mJ mol$^{-1}$ K$^{-2}$. $A = 12\pi^4(8.314)/5(158)^3 = 0.49$ mJ mol$^{-1}$ K$^{-4}$. $T^{\ast} = \sqrt{\gamma/A} \approx 1.5$ K.
5. $g'/g = 2/\varepsilon_F$, so $\mu = \varepsilon_F\left[1 - \frac{\pi^2}{3}(T/T_F)^2\right]$.

</details>

<script src="{{ '/assets/js/demos-ensembles.js' | relative_url }}" defer></script>
