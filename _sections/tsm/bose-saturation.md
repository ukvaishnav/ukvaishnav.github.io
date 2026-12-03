---
title: Saturation of excited states
layout: course-section
---

For fermions, the exclusion principle sets the scale of everything at low temperature. Bosons have no such principle; any number of them can share a state. One might expect an ideal Bose gas to behave like a classical gas all the way down to $T = 0$. Instead, something remarkable happens: below a critical temperature, the excited states can hold only a limited number of particles, and the rest are forced into the single lowest state. In this section we find this limit; in the next we follow its consequences.

## The equations of state

Take $N$ spinless bosons of mass $m$ in a box of volume $V$, with the lowest single-particle energy at $\varepsilon = 0$. The occupation of a state is

$$
\bar n(\varepsilon) = \frac{1}{z^{-1}e^{\beta\varepsilon} - 1}, \qquad z = e^{\beta\mu} .
$$

As shown in the section on the Bose–Einstein distribution, this requires $\mu < 0$, or $0 < z < 1$: otherwise the occupation of the lowest state would be infinite or negative.

Replacing the sum over states by an integral with $g(\varepsilon) = \dfrac{2}{\sqrt\pi}\dfrac{V}{\lambda_T^3}\dfrac{\sqrt{\varepsilon}}{(k_BT)^{3/2}}$, and writing $x = \beta\varepsilon$,

$$
N = \frac{V}{\lambda_T^3}\cdot\frac{2}{\sqrt\pi}\int_0^\infty\frac{x^{1/2}\,dx}{z^{-1}e^x - 1} .
$$

The integrals that appear here define the **Bose–Einstein functions**

$$
g_\nu(z) = \frac{1}{\Gamma(\nu)}\int_0^\infty\frac{x^{\nu - 1}\,dx}{z^{-1}e^x - 1} = \sum_{k=1}^\infty\frac{z^k}{k^\nu} = z + \frac{z^2}{2^\nu} + \frac{z^3}{3^\nu} + \cdots
$$

(The series follows from expanding $1/(z^{-1}e^x - 1) = \sum_{k\ge1}z^ke^{-kx}$ and integrating term by term. Mathematicians call $g_\nu$ the polylogarithm $\mathrm{Li}_\nu$. The name $g_\nu$ is traditional; do not confuse it with the density of states.) With $\Gamma(\tfrac32) = \sqrt\pi/2$,

$$
\boxed{\;n\lambda_T^3 = g_{3/2}(z), \qquad \frac{P}{k_BT} = \frac{1}{\lambda_T^3}g_{5/2}(z), \qquad U = \frac32PV .\;}
$$

The pressure comes from $PV/k_BT = \ln\mathcal Q = -\int g(\varepsilon)\ln(1 - ze^{-\beta\varepsilon})\,d\varepsilon$ by the same integration by parts as before. For small $z$, $g_\nu(z) \approx z$, and these reduce to the classical $n\lambda_T^3 = z$ and $P = nk_BT$. The next terms give the first quantum correction:

$$
P = nk_BT\left(1 - \frac{n\lambda_T^3}{2^{5/2}} + \cdots\right) .
$$

The pressure is lower than the classical value: the bosons behave as if they attracted each other, a purely statistical effect. (For fermions the sign is reversed.)

## Solving for the fugacity

At fixed density and temperature, the first equation determines $z$: find where the increasing function $g_{3/2}(z)$ equals $n\lambda_T^3$. Lowering the temperature at fixed density increases $\lambda_T \propto T^{-1/2}$, so $n\lambda_T^3$ rises and $z$ moves towards 1.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/bg-g-functions.svg' | relative_url }}" alt="Plots of g_1, g_3/2 and g_5/2 against z from 0 to 1. g_3/2 rises to a finite value 2.612 at z = 1, and g_1 diverges there. A horizontal line at n lambda cubed equal to 1 crosses g_3/2; a line at 3.4 does not">
  <figcaption>The Bose–Einstein functions. In 3D the fugacity is found where $g_{3/2}(z)$ equals $n\lambda_T^3$. But $g_{3/2}$ stays finite as $z \to 1$, reaching $\zeta(\tfrac32) = 2.612$, so when $n\lambda_T^3 > 2.612$ there is no solution. In 2D the corresponding function is $g_1(z) = -\ln(1 - z)$, which diverges, and a solution always exists.</figcaption>
</figure>

Here is the difficulty. As $z \to 1$, $g_{3/2}(z)$ does not grow without limit: it tends to

$$
g_{3/2}(1) = \sum_{k=1}^\infty\frac{1}{k^{3/2}} = \zeta(\tfrac32) = 2.612\ldots
$$

where $\zeta$ is the Riemann zeta function. The sum converges, because the terms fall faster than $1/k$. So the equation $n\lambda_T^3 = g_{3/2}(z)$ has a solution only if

$$
n\lambda_T^3 \le \zeta(\tfrac32) = 2.612 .
$$

At high temperature or low density this is satisfied. But at fixed density, $n\lambda_T^3$ reaches 2.612 at a finite temperature, and below it there seems to be no solution at all. The equations appear to say that the gas cannot hold its own particles.

## Where the particles go

The resolution lies in what the integral leaves out. In 3D, $g(\varepsilon) \propto \sqrt\varepsilon$ vanishes at $\varepsilon = 0$, so the integral gives no weight to the single lowest state. Normally one state out of $10^{23}$ does not matter. But its occupation is

$$
N_0 = \frac{1}{z^{-1} - 1} = \frac{z}{1 - z},
$$

which grows without limit as $z \to 1$. This state must be kept separately (as noted in the section on the density of states):

$$
N = N_0 + N_{\text{ex}}, \qquad N_{\text{ex}} = \frac{V}{\lambda_T^3}g_{3/2}(z) .
$$

Now there is always a solution. The integral counts only the particles in **excited** states, and their number has a maximum at each temperature:

$$
N_{\text{ex}} \le N_{\text{ex}}^{\max}(T) = \zeta(\tfrac32)\frac{V}{\lambda_T^3} \;\propto\; VT^{3/2} .
$$

The excited states are **saturated**. However many particles we add, the excited states at temperature $T$ will take no more than $N_{\text{ex}}^{\max}$; the rest go into the ground state. The situation is like a vapour in contact with its liquid. A vapour at a given temperature can hold only a certain density of molecules (the saturated vapour density); compress it further, and the extra molecules condense into the liquid. Here the "liquid" is the single lowest state, and the transition is called **Bose–Einstein condensation**.

How close must $z$ be to 1? If $N_0$ is a finite fraction of $N \sim 10^{23}$, then $1 - z \approx 1/N_0 \sim 10^{-23}$. For all thermodynamic purposes, $z = 1$ and $\mu = 0$ below the transition.

## The critical temperature

Condensation begins when the excited states can just hold all the particles, $N_{\text{ex}}^{\max} = N$:

$$
n\lambda_{T_c}^3 = \zeta(\tfrac32)
\qquad\Longrightarrow\qquad
\boxed{\;k_BT_c = \frac{2\pi\hbar^2}{m}\left(\frac{n}{\zeta(\tfrac32)}\right)^{2/3} .\;}
$$

Condensation happens when the thermal wavelength becomes comparable to the distance between particles, $\lambda_T \approx 1.38\,n^{-1/3}$: the same condition that marks the onset of quantum behaviour for any gas.

**Helium-4.** Liquid $^4$He has density 0.145 g/cm$^3$, so $n = 2.18 \times 10^{28}$ m$^{-3}$. The formula gives $T_c = 3.13$ K. Liquid helium does undergo a transition, to a superfluid, at 2.17 K (the lambda point). London suggested in 1938 that this is Bose–Einstein condensation, modified by the strong interactions between the atoms. Helium-3, whose atoms are fermions, shows no such transition near this temperature.

## Dimension matters

The argument rests on the integral for $N_{\text{ex}}$ converging at $z = 1$. Near $\varepsilon = 0$, $\bar n \approx k_BT/\varepsilon$, so the question is whether

$$
\int_0 g(\varepsilon)\frac{k_BT}{\varepsilon}\,d\varepsilon
$$

converges at its lower limit. For $g(\varepsilon) \propto \varepsilon^{\alpha - 1}$ this requires $\alpha > 1$.

- **3D box**: $g \propto \varepsilon^{1/2}$, $\alpha = \frac32$. Converges: condensation.
- **2D box**: $g$ constant, $\alpha = 1$. $N_{\text{ex}} = \frac{A}{\lambda_T^2}g_1(z) = -\frac{A}{\lambda_T^2}\ln(1 - z)$ grows without limit as $z \to 1$, so the excited states can hold any number of particles. **No condensation** at any $T > 0$.
- **1D box**: $g \propto \varepsilon^{-1/2}$. No condensation.
- **3D harmonic trap**: $g \propto \varepsilon^2$ (see the worked examples), $\alpha = 3$. Condensation, with $N_{\text{ex}}^{\max} \propto T^3$. A 2D harmonic trap has $g \propto \varepsilon$, and also condenses.

So condensation needs enough states at low energy to be "few": in low dimensions the low-energy states are relatively numerous (see the section on the density of states), and they can always absorb more particles.

## Explore

In the quantum-statistics demo in the section on [the Bose–Einstein and Fermi–Dirac distributions]({% include section-url.html slug="quantum-distributions" %}), choose bosons with $g_i = i + 1$ states in level $i$ (a 2D trap). At high temperature the particles spread over many levels. Lower the temperature, and a large fraction collects in the single lowest level, well before $k_BT$ falls below the level spacing: this is condensation in a system of a few dozen particles.

## Exercises

1. Show that $g_\nu(z) = \sum_kz^k/k^\nu$, and that $z\,dg_\nu/dz = g_{\nu - 1}$.
2. Show that $g_{1/2}(z)$ diverges as $z \to 1$. Which physical quantity does this make continuous at $T_c$? (You will need this in the next section.)
3. Derive the first quantum correction to the pressure, $P = nk_BT(1 - 2^{-5/2}n\lambda_T^3)$, by inverting $n\lambda_T^3 = z + z^2/2^{3/2}$.
4. Calculate $T_c$ for an ideal gas of $^{87}$Rb atoms at a density of $10^{20}$ m$^{-3}$.
5. Find the condition on $d$ and $s$ for Bose–Einstein condensation of particles with $\varepsilon \propto k^s$ in a $d$-dimensional box.

<details markdown="1">
<summary>Answers</summary>

1. Expand $1/(z^{-1}e^x - 1) = \sum_{k\ge1}z^ke^{-kx}$; then $\int_0^\infty x^{\nu-1}e^{-kx}dx = \Gamma(\nu)/k^\nu$. Differentiating the series term by term, $z\,dg_\nu/dz = \sum z^k/k^{\nu-1}$.
2. $g_{1/2}(1) = \sum k^{-1/2}$ diverges. Since $dz/dT \propto g_{3/2}/g_{1/2}$ at fixed density, $z$ approaches 1 with zero slope, and the heat capacity is continuous at $T_c$.
3. $z = n\lambda_T^3 - 2^{-3/2}(n\lambda_T^3)^2 + \cdots$. Then $P\lambda_T^3/k_BT = z + 2^{-5/2}z^2 = n\lambda_T^3 - (2^{-3/2} - 2^{-5/2})(n\lambda_T^3)^2 = n\lambda_T^3(1 - 2^{-5/2}n\lambda_T^3)$.
4. $m = 87 \times 1.66 \times 10^{-27}$ kg; $T_c = \frac{2\pi\hbar^2}{mk_B}(n/2.612)^{2/3} \approx 0.4\ \mu$K.
5. $g(\varepsilon) \propto \varepsilon^{d/s - 1}$, so condensation requires $d/s > 1$. For phonon-like or photon-like dispersion ($s = 1$) it needs $d > 1$, but these particles have $\mu = 0$ and no conserved number, so the question does not arise.

</details>
