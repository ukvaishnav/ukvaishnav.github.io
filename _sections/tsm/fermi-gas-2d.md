---
title: "An exact result: the 2D Fermi gas"
layout: course-section
---

In three dimensions the integrals for the Fermi gas cannot be done in closed form, and we needed the Sommerfeld expansion. In two dimensions the density of states is constant, and the number of particles can be found exactly at every temperature. The result is a useful check on the expansion, and it shows clearly what an asymptotic series can and cannot see. Two-dimensional Fermi gases are also real: electrons trapped at the interface of two semiconductors (as in a GaAs/AlGaAs heterostructure or a silicon MOSFET), and helium-3 atoms adsorbed on graphite.

## The chemical potential

For spin-$s$ particles of mass $m$ in an area $A$, the density of states is constant (see the section on the density of states):

$$
g(\varepsilon) = \frac{g_sAm}{2\pi\hbar^2} \equiv g .
$$

At $T = 0$ the states are filled up to $\varepsilon_F$, so $N = g\varepsilon_F$, which gives $\varepsilon_F = 2\pi\hbar^2n/g_sm$ with $n = N/A$. At any temperature,

$$
N = g\int_0^\infty\frac{d\varepsilon}{e^{\beta(\varepsilon - \mu)} + 1} .
$$

This integral is elementary. With $x = \beta\varepsilon$ and $z = e^{\beta\mu}$, the integrand is $\dfrac{1}{z^{-1}e^{x} + 1} = \dfrac{ze^{-x}}{1 + ze^{-x}} = -\dfrac{d}{dx}\ln\left(1 + ze^{-x}\right)$, so the integral over $x$ is $\ln(1 + z)$. Therefore

$$
N = gk_BT\ln\left(1 + e^{\beta\mu}\right) .
$$

Setting $N = g\varepsilon_F = gk_BT_F$ and solving for $\mu$:

$$
\boxed{\;\mu = k_BT\ln\left(e^{T_F/T} - 1\right)\;}
$$

exactly, for all $T$.

**High temperature.** For $T \gg T_F$, $e^{T_F/T} - 1 \approx T_F/T$, and $\mu \approx k_BT\ln(T_F/T)$, large and negative. Since $k_BT_F/k_BT = n\lambda_T^2/g_s$, this is $\mu = k_BT\ln(n\lambda_T^2/g_s)$: the classical ideal gas in two dimensions. The chemical potential passes through zero at $T = T_F/\ln2 \approx 1.44\,T_F$.

**Low temperature.** Write $\mu = k_BT\ln\left[e^{T_F/T}\left(1 - e^{-T_F/T}\right)\right]$:

$$
\mu = \varepsilon_F + k_BT\ln\left(1 - e^{-T_F/T}\right) \approx \varepsilon_F - k_BT\,e^{-T_F/T} .
$$

The correction is **exponentially small**. At $T = 0.1\,T_F$ it is $0.1e^{-10}\varepsilon_F \approx 5 \times 10^{-6}\varepsilon_F$.

## What the Sommerfeld expansion sees

The Sommerfeld formula for $\mu$ has corrections proportional to $g'(\varepsilon_F)$, $g'''(\varepsilon_F)$ and so on. In 2D all these derivatives vanish, so the expansion predicts $\mu = \varepsilon_F$ to **all orders** in $T/T_F$. The exact result agrees with this, and shows what the expansion has missed: a term $e^{-T_F/T}$. Such a term has no Taylor series about $T = 0$; every derivative of $e^{-1/t}$ vanishes at $t = 0$. It is smaller than any power of $T/T_F$, and invisible to a power series.

So the Sommerfeld expansion is an **asymptotic** series, not a convergent one. In deriving it we moved the lower limit of the integral from $0$ to $-\infty$; that step throws away exactly such exponentially small terms, which come from the bottom of the band: there the occupation is not quite 1, but $1 - \bar n(0) = 1/(e^{\beta\mu} + 1) \approx e^{-T_F/T}$. For a metal, with $T_F/T \sim 300$, they are of order $e^{-300}$ and utterly negligible. Near $T \approx T_F$ they are not, and the expansion fails.

## Energy and heat capacity

The energy cannot be integrated in elementary functions, but the Sommerfeld formula is again exact up to exponentially small terms. With $\varphi = \varepsilon g$, $\varphi' = g$ is constant and all higher derivatives vanish, so

$$
U = \int_0^\mu\varepsilon g\,d\varepsilon + \frac{\pi^2}{6}g(k_BT)^2 = \frac12N\varepsilon_F + \frac{\pi^2}{6}\frac{N}{\varepsilon_F}(k_BT)^2 + O\!\left(e^{-T_F/T}\right),
$$

and the heat capacity is

$$
C = \frac{\pi^2}{3}Nk_B\frac{T}{T_F} + O\!\left(e^{-T_F/T}\right) .
$$

At high temperature it approaches the classical 2D value $Nk_B$ (two quadratic degrees of freedom per particle).

## A surprise: bosons in 2D

Now take spinless bosons in 2D, with the same constant $g$. The same integral, with $-1$ in place of $+1$, gives

$$
N = -gk_BT\ln\left(1 - e^{\beta\mu}\right), \qquad \mu = k_BT\ln\left(1 - e^{-T_F/T}\right),
$$

defining $T_F$ by $N = gk_BT_F$ as before. As $T \to 0$, $\mu \to 0^-$, but it never reaches zero at any non-zero temperature: there is no Bose–Einstein condensation in a uniform 2D gas (we will see why in the next chapter).

The two chemical potentials are related simply: $\mu_{\text{FD}} - \mu_{\text{BE}} = k_BT\ln\left[(e^{T_F/T} - 1)/(1 - e^{-T_F/T})\right] = \varepsilon_F$. Less obviously, the energies are related in the same way. Writing $U = g(k_BT)^2\times$(a dilogarithm) and using a classical identity for dilogarithms (Landen's identity, see the exercises), one finds that at every temperature

$$
U_{\text{FD}}(T) - U_{\text{BE}}(T) = \frac12N\varepsilon_F ,
$$

a constant. So the **ideal Fermi and Bose gases in 2D have exactly the same heat capacity** at all temperatures, despite their completely different statistics. This curious result (R. M. May, 1964) has no analogue in three dimensions.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/fg-2d.svg' | relative_url }}" alt="Left: chemical potential against temperature for the 2D Fermi gas, starting at epsilon_F, and the 2D Bose gas, starting at zero; they are parallel, a constant epsilon_F apart, and approach the classical curve at high T. Right: heat capacity of both gases, which lie exactly on top of each other">
  <figcaption>The ideal gas in two dimensions. Left: the Fermi and Bose chemical potentials differ by exactly $\varepsilon_F$ at all temperatures, and both approach the classical result $k_BT\ln(T_F/T)$. Right: their heat capacities are identical.</figcaption>
</figure>

## Exercises

1. Check that $\mu = k_BT\ln(e^{T_F/T} - 1)$ satisfies $\mu \to \varepsilon_F$ as $T \to 0$, and find $T$ for which $\mu = 0$.
2. For electrons in a GaAs heterostructure, $n = 3 \times 10^{15}$ m$^{-2}$ and the effective mass is $0.067\,m_e$. Find $\varepsilon_F$ and $T_F$. Is the gas degenerate at 4 K? At 300 K?
3. Show that $\mu_{\text{FD}} - \mu_{\text{BE}} = \varepsilon_F$ at all temperatures in 2D.
4. Show that $\frac{d^n}{dt^n}e^{-1/t} \to 0$ as $t \to 0^+$ for every $n$, so that $e^{-1/t}$ has the Taylor series $0 + 0\,t + 0\,t^2 + \cdots$.
5. The energy of the 2D Fermi gas is $U_{\text{FD}} = g(k_BT)^2f_2(z_F)$ with $$f_2(z) = -\mathrm{Li}_2 (-z)$$, and that of the Bose gas is $$U_{\text{BE}} = g(k_BT)^2\mathrm{Li}_2(z_B)$$, where $$\mathrm{Li}_2(z) = \sum_{k\ge1}z^k/k^2$$. Landen's identity states $$\mathrm{Li}_2(-x) + \mathrm{Li}_2\!\left(\frac{x}{1 + x}\right) = -\frac12\ln^2(1 + x)$$ for $x > 0$. Using $$z_F = e^{T_F/T} - 1$$ and $$z_B = 1 - e^{-T_F/T}$$, show that $$U_{\text{FD}} - U_{\text{BE}} = \frac12N\varepsilon_F$$.

<details markdown="1">
<summary>Answers</summary>

1. For $T \ll T_F$, $\ln(e^{T_F/T} - 1) \approx T_F/T$, so $\mu \to k_BT_F = \varepsilon_F$. $\mu = 0$ when $e^{T_F/T} = 2$: $T = T_F/\ln 2$.
2. $\varepsilon_F = \pi\hbar^2n/m^{\ast} = 1.7 \times 10^{-21}$ J $= 10.7$ meV, $T_F = 124$ K. At 4 K it is highly degenerate; at 300 K, $T > T_F$ and it is nearly classical.
3. $\mu_{\text{FD}} - \mu_{\text{BE}} = k_BT\ln\dfrac{e^{T_F/T} - 1}{1 - e^{-T_F/T}} = k_BT\ln e^{T_F/T} = k_BT_F$.
4. Each derivative is $e^{-1/t}$ times a polynomial in $1/t$, and $e^{-1/t}$ goes to zero faster than any power of $1/t$ grows.
5. With $x = e^{T_F/T} - 1$: $z_F = x$, $z_B = x/(1 + x)$, and $\ln(1 + x) = T_F/T$. Then $U_{\text{FD}} - U_{\text{BE}} = -g(k_BT)^2\left[\mathrm{Li}_2(-x) + \mathrm{Li}_2(x/(1+x))\right] = \frac{1}{2}g(k_BT)^2(T_F/T)^2 = \frac12g(k_BT_F)^2 = \frac12N\varepsilon_F$.

</details>
