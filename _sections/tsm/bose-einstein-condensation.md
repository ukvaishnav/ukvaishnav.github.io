---
title: Bose–Einstein condensation
layout: course-section
---

In the previous section we found that below a critical temperature $T_c$ the excited states of an ideal Bose gas are saturated, and the remaining particles occupy the single lowest state. Einstein predicted this in 1925, extending Bose's counting of photon states to atoms. In this section we work out the thermodynamics of the condensed gas: how many particles are in the condensate, and what happens to the energy, pressure and heat capacity.

## The condensate fraction

Below $T_c$, $z = 1$ and the excited states hold $N_{\text{ex}} = \zeta(\tfrac32)V/\lambda_T^3$ particles. Since $N = \zeta(\tfrac32)V/\lambda_{T_c}^3$ and $\lambda_T \propto T^{-1/2}$,

$$
\frac{N_{\text{ex}}}{N} = \left(\frac{T}{T_c}\right)^{3/2}, \qquad
\boxed{\;\frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^{3/2}\qquad (T < T_c) .\;}
$$

At $T = 0$ every particle is in the ground state. Above $T_c$, $N_0$ is of order 1, negligible, and $z < 1$ is found from $n\lambda_T^3 = g_{3/2}(z)$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/bg-condensate.svg' | relative_url }}" alt="Left: fraction of particles in the condensate falling from 1 at T = 0 to zero at T_c, and the excited fraction rising from 0 to 1. Right: chemical potential, zero up to T_c and then falling below zero, staying below the classical curve">
  <figcaption>Left: the condensate fraction $N_0/N$ and the excited fraction $N_{\text{ex}}/N$. Right: the chemical potential is pinned at zero below $T_c$. Above $T_c$ it becomes negative, approaching the classical value $k_BT\ln(n\lambda_T^3)$ at high temperature.</figcaption>
</figure>

**Condensation in momentum space.** The lowest state of a box is the $\mathbf k = 0$ plane wave, spread uniformly over the whole volume. So the condensate is not a droplet in one part of the container: it is a macroscopic number of particles with exactly zero momentum, while the rest have a thermal spread of momenta. In a harmonic trap, the lowest state is a narrow Gaussian at the centre, and the condensate does appear as a dense peak in real space, sitting in the middle of a broad thermal cloud. Releasing the trap and imaging the expanding cloud shows the same thing in momentum space. This was how condensation was first seen in dilute atomic gases of rubidium and sodium in 1995.

## Thermodynamics below $T_c$

The condensed particles have zero energy and zero momentum, so they contribute nothing to $U$ or $P$. Everything comes from the excited particles, with $z = 1$:

$$
P = \frac{k_BT}{\lambda_T^3}\zeta(\tfrac52) \;\propto\; T^{5/2}, \qquad
U = \frac32PV = \frac32k_BT\frac{V}{\lambda_T^3}\zeta(\tfrac52),
$$

with $\zeta(\tfrac52) = 1.341$. Per particle,

$$
\frac{U}{N} = \frac32\frac{\zeta(\tfrac52)}{\zeta(\tfrac32)}k_BT\left(\frac{T}{T_c}\right)^{3/2} = 0.770\,k_BT\left(\frac{T}{T_c}\right)^{3/2} .
$$

**The pressure does not depend on the density.** Squeezing the gas below $T_c$ pushes more particles into the condensate, but leaves the number of excited particles per unit volume, and hence the pressure, unchanged. This is exactly the behaviour of a vapour in equilibrium with its liquid, whose pressure depends only on temperature.

**Heat capacity.** Differentiating $U \propto T^{5/2}$ at fixed volume,

$$
C_V = \frac{15}{4}\frac{\zeta(\tfrac52)}{\zeta(\tfrac32)}Nk_B\left(\frac{T}{T_c}\right)^{3/2} = 1.926\,Nk_B\left(\frac{T}{T_c}\right)^{3/2} .
$$

At $T_c$ this is $1.926\,Nk_B$, **larger** than the classical value $\frac32Nk_B$.

**Entropy.** $S = \int_0^T(C_V/T')\,dT' = \frac53U/T$, or

$$
S = \frac52\frac{\zeta(\tfrac52)}{\zeta(\tfrac32)}k_BN_{\text{ex}} = 1.28\,k_BN_{\text{ex}} .
$$

The entropy is proportional to the number of excited particles. The condensate, a single quantum state, has no entropy.

## Above $T_c$ and the cusp

Above $T_c$, $z$ is found from $n\lambda_T^3 = g_{3/2}(z)$. Differentiating $U = \frac32Nk_BT\,g_{5/2}(z)/g_{3/2}(z)$ at fixed $N$ and $V$, and using $z\,dg_\nu/dz = g_{\nu-1}$ to find $dz/dT$, gives

$$
\frac{C_V}{Nk_B} = \frac{15}{4}\frac{g_{5/2}(z)}{g_{3/2}(z)} - \frac94\frac{g_{3/2}(z)}{g_{1/2}(z)} \qquad (T > T_c) .
$$

As $T \to T_c$ from above, $z \to 1$ and $g_{1/2}(z) \to \infty$, so the second term vanishes and $C_V \to 1.926\,Nk_B$: the heat capacity is **continuous** at $T_c$. But its slope jumps. Below $T_c$ it rises as $T^{3/2}$; above, it falls back towards $\frac32Nk_B$. The result is a sharp cusp.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/bg-heat-capacity.svg' | relative_url }}" alt="Heat capacity per particle against T over T_c, rising as T to the 3/2 to a sharp cusp of 1.926 at T_c, then falling towards 1.5">
  <figcaption>Heat capacity of the ideal Bose gas. It rises as $T^{3/2}$ to a cusp of $1.926\,Nk_B$ at $T_c$, then decreases towards the classical $\frac32Nk_B$. The heat capacity is continuous, but its derivative jumps.</figcaption>
</figure>

The specific heat of liquid helium-4 near 2.17 K also has a sharp peak, shaped like the Greek letter lambda, which gives the transition its name. But the helium peak is a logarithmic divergence, not a finite cusp, and below the transition $C \propto T^3$ (from sound waves), not $T^{3/2}$. Helium is a liquid with strong interactions, and the ideal gas is only a caricature of it. Even at $T = 0$, only about 10% of the atoms in superfluid helium are in the zero-momentum state.

## Explore

The demo calculates $z$, $N_0$ and $C_V$ for an ideal Bose gas. Things to try:

- In the 3D box, lower the temperature through $T_c$: the condensate appears at $T_c$ and grows as $1 - (T/T_c)^{3/2}$, and the heat capacity shows its cusp.
- Switch to a harmonic trap. The condensate fraction now grows as $1 - (T/T_c)^3$, faster than in the box, and the peak in the heat capacity is much higher, about $10.8\,Nk_B$ (the classical value in a trap is $3Nk_B$).
- Switch to a 2D box. However low the temperature, no condensate forms: the excited states can always absorb more particles.

<div class="eq-demo" data-demo="bose-gas"></div>

## The transition in the $P$–$v$ plane

At fixed temperature, consider compressing the gas, so that the volume per particle $v = V/N$ decreases. Condensation begins when $n\lambda_T^3 = \zeta(\frac32)$, that is at

$$
v_c = \frac{\lambda_T^3}{\zeta(\tfrac32)} .
$$

For $v > v_c$ the pressure rises as the gas is compressed. For $v < v_c$ it stays fixed at $k_BT\zeta(\frac52)/\lambda_T^3$, however much we compress. The isotherms are flat below $v_c$, like the coexistence region of a liquid and its vapour.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/bg-isotherms.svg' | relative_url }}" alt="Pressure against volume per particle for three temperatures. Each isotherm falls with increasing v at large v, but is flat for v below a critical value; the critical points lie on a dashed curve P proportional to v to the minus 5/3">
  <figcaption>Isotherms of the ideal Bose gas. For $v < v_c(T)$ the pressure is constant: compressing the gas only moves particles into the condensate. The boundary of the flat region (dashed) is $P \propto v^{-5/3}$, found by eliminating $T$ between $v_c \propto T^{-3/2}$ and $P \propto T^{5/2}$.</figcaption>
</figure>

In this picture, Bose–Einstein condensation looks like a first-order transition between a "gas" (the excited particles) and a "condensed phase" (the condensate) of zero volume per particle. The analogy can be made quantitative with the Clausius–Clapeyron equation. Along the transition line,

$$
\frac{dP}{dT} = \frac52\frac{k_B\zeta(\tfrac52)}{\lambda_T^3} = \frac{\ell}{T\,\Delta v},
$$

with $\Delta v = v_c$ (the condensate occupies no volume). This gives a latent heat per particle

$$
\ell = \frac52\frac{\zeta(\tfrac52)}{\zeta(\tfrac32)}k_BT = 1.28\,k_BT,
$$

which is $T$ times the entropy per excited particle found above: a particle that condenses gives up its entropy. Whether to call the transition first order or continuous depends on the variables held fixed: at fixed density it is continuous in temperature, with no latent heat absorbed as $T$ crosses $T_c$.

## Exercises

1. Show that below $T_c$, $U = \frac32\frac{\zeta(5/2)}{\zeta(3/2)}Nk_BT(T/T_c)^{3/2}$, and find $C_V$ and $S$.
2. Show that the entropy per excited particle is $\frac52\frac{\zeta(5/2)}{\zeta(3/2)}k_B$ below $T_c$. Compare it with the entropy per particle of the classical gas at $T_c$.
3. Derive the formula for $C_V$ above $T_c$, and check that it tends to $\frac32Nk_B$ at high temperature.
4. For $^{87}$Rb atoms at $n = 10^{20}$ m$^{-3}$, find the fraction of atoms in the condensate at $T = 200$ nK.
5. Show that along the boundary of the condensed region, $Pv^{5/3}$ is a constant, and find it.

<details markdown="1">
<summary>Answers</summary>

1. $U = \frac32k_BTV\zeta(\frac52)/\lambda_T^3$ and $V/\lambda_T^3 = (N/\zeta(\frac32))(T/T_c)^{3/2}$. Then $C_V = \frac52U/T = \frac{15}{4}\frac{\zeta(5/2)}{\zeta(3/2)}Nk_B(T/T_c)^{3/2}$, and $S = \frac53U/T$.
2. $S/N_{\text{ex}} = \frac53\frac{U}{TN_{\text{ex}}} = \frac52\frac{\zeta(5/2)}{\zeta(3/2)}k_B = 1.28\,k_B$. The classical Sackur–Tetrode entropy at $n\lambda^3 = 2.612$ is $k_B[\frac52 - \ln2.612] = 1.54\,k_B$ per particle; the quantum gas has lower entropy.
3. With $n\lambda_T^3 = g_{3/2}(z)$ fixed in form, $\frac{g_{1/2}}{z}\frac{dz}{dT} = -\frac{3}{2T}g_{3/2}$. Differentiate $U = \frac32Nk_BTg_{5/2}/g_{3/2}$ using this. At high $T$, $g_\nu(z) \approx z$, and $C_V \to (\frac{15}{4} - \frac94)Nk_B = \frac32Nk_B$.
4. $T_c \approx 0.40\ \mu$K (previous section). $N_0/N = 1 - (0.2/0.4)^{3/2} \approx 0.65$.
5. $P = k_BT\zeta(\frac52)/\lambda_T^3$ and $v_c = \lambda_T^3/\zeta(\frac32)$. Eliminating $T$ using $\lambda_T^2 = 2\pi\hbar^2/mk_BT$: $Pv_c^{5/3} = \frac{2\pi\hbar^2}{m}\frac{\zeta(5/2)}{\zeta(3/2)^{5/3}}$.

</details>

<script src="{{ '/assets/js/demos-ensembles.js' | relative_url }}" defer></script>
