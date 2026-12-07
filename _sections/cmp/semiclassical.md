---
title: Semiclassical dynamics of Bloch electrons
layout: course-section
---

How does an electron in a crystal respond to an electric or magnetic field? Solving the Schrödinger equation with both the periodic potential and a field is hard. The **semiclassical model** is a shortcut: treat the electron as a classical particle that carries the band structure $$E_n(\vec k)$$ along with it.

## The rules

For an electron in band $$n$$ with wavevector $$\vec k$$, localized in a wave packet much larger than a lattice spacing but much smaller than the variation of the applied field:

1. **Velocity.**
$$\vec v = \frac1\hbar\nabla_{\vec k}E_n(\vec k)$$
This is the group velocity of the wave packet. In 1D, $$v = \hbar^{-1}dE/dk$$.

2. **Equation of motion.**
$$\hbar\frac{d\vec k}{dt} = \vec F_\text{ext}$$
where $$\vec F_\text{ext} = -e\,(\vec E + \vec v\times\vec B)$$ is the external force only. The force from the crystal's own potential is already included in $$E_n(\vec k)$$.

3. **No interband transitions** for weak fields.

**Why the second rule holds.** Suppose a force $$\vec F$$ acts for a time $$dt$$. The work it does on an electron moving at velocity $$\vec v$$ is $$dW = \vec F\cdot\vec v\,dt$$, and this increases the energy of the electron: $$dE = \nabla_kE\cdot d\vec k = \hbar\vec v\cdot d\vec k$$. Comparing the two gives $$\hbar\,d\vec k/dt = \vec F$$.

## Effective mass

Acceleration is $$d\vec v/dt$$, and by the chain rule for $$v = \hbar^{-1}dE/dk$$ in 1D,

$$\frac{dv}{dt} = \frac1\hbar\frac{d^2E}{dk^2}\frac{dk}{dt} = \frac1{\hbar^2}\frac{d^2E}{dk^2}\,F.$$

Matching this to Newton's law $$F = m^*\,dv/dt$$ defines the **effective mass**

$$\boxed{\;m^* = \hbar^2\left(\frac{d^2E}{dk^2}\right)^{-1}\;}$$

In 3D it becomes a tensor, $$\left(m^{*-1}\right)_{ij} = \hbar^{-2}\,\partial^2E/\partial k_i\partial k_j$$. The effective mass absorbs all effects of the lattice: the electron responds to an external force as if it were a free particle of mass $$m^*$$. It can be larger or smaller than the free electron mass, and negative.

- **Bottom of a band** (energy minimum): $$d^2E/dk^2 > 0$$, $$m^* > 0$$.
- **Top of a band** (maximum): $$m^* < 0$$. The electron accelerates *opposite* to the force. It is as if the lattice hands back more momentum than the field supplies.
- **Free electron**, $$E = \hbar^2k^2/2m$$: $$m^* = m$$.

## Current and filled bands

The current density is the sum over all occupied states,

$$\vec J = -\frac{2e}{V}\sum_{\vec k\ \text{occupied}}\vec v(\vec k),$$

where the factor 2 counts spin.

A **completely filled band carries no current**. The states $$\vec k$$ and $$-\vec k$$ have opposite velocities, $$E(-\vec k) = E(\vec k)$$, so $$\sum\vec v(\vec k) = 0$$. An electric field moves every $$\vec k$$ along together; since the zone is periodic, states leaving through one side re-enter at the other, and the filled band is unchanged. This is why a filled valence band is inert, and why insulators insulate.

## Holes

Take a band that is nearly full, with just one empty state at wavevector $$\vec k_e$$. Since the full band carries zero current, the current of the nearly full band equals minus the current of the missing electron, i.e. $$+e\vec v(\vec k_e)$$. The sea of electrons then behaves as a single particle, a **hole**, with

- charge $$+e$$,
- wavevector $$\vec k_h = -\vec k_e$$,
- energy $$E_h = -E_e$$ (measured downward from the top of the band),
- a *positive* effective mass near the top of the valence band, where the electron's mass is negative.

A hole is a more economical way to describe a nearly full band. Holes explain the positive Hall coefficients seen in some metals (see the section on [the Hall effect](../hall-effect/)) and play a central role in semiconductors.

## Bloch oscillations

Apply a constant force $$F$$ (say from a field $$E$$, $$F = -eE$$) to an electron in a band. The wavevector grows linearly: $$k(t) = k_0 + Ft/\hbar$$. When $$k$$ reaches the zone boundary it re-enters from the other side (Bragg reflection), so $$k$$ sweeps through the zone repeatedly.

![Bloch oscillations: the wavevector increases linearly and wraps around; the velocity oscillates in time](/assets/images/cmp/bloch-oscillations.svg)

The velocity $$v(k) = \hbar^{-1}dE/dk$$ follows $$E(k)$$: it goes up, reaches zero at the zone boundary, turns negative, and so on. The electron *oscillates* in real space rather than accelerating without limit, with period

$$T_B = \frac{2\pi\hbar}{Fa}, \qquad \omega_B = \frac{Fa}{\hbar}.$$

In a bulk crystal, the electron is scattered by phonons and impurities long before completing one cycle ($$\tau \ll T_B$$), so this is not observed. It can be seen in very clean semiconductor superlattices, where $$a$$ is large.

## An electron in a magnetic field

With only a magnetic field, $$\hbar\,\dot{\vec k} = -e\,\vec v\times\vec B$$ is perpendicular to $$\vec v$$. Dotting with $$\vec v$$ shows $$dE/dt = 0$$: the **energy is constant**, so the electron moves along a curve of constant energy in $$k$$-space. The component of $$\vec k$$ along $$\vec B$$ is constant, so the electron circles on the intersection of a constant-energy surface with a plane perpendicular to $$\vec B$$.

Near a band minimum, where $$E = \hbar^2k^2/2m^*$$, this gives a circular orbit at the **cyclotron frequency**

$$\omega_c = \frac{eB}{m^*}.$$

Measuring $$\omega_c$$ in resonance experiments gives $$m^*$$ directly.

**Demo:** *A Bloch electron in an applied field: drag $$F$$ and watch $$k$$ move across the Brillouin zone while the real-space position oscillates* (in preparation)

## Going deeper

*To be written: the proof of the semiclassical equations from wave packets, including the anomalous velocity from the Berry curvature; semiclassical quantization (Onsager) and de Haas–van Alphen oscillations; cyclotron resonance in semiconductors with anisotropic masses; the limits of validity (Zener tunnelling between bands).*

## Exercises

1. An electron in a 1D band has $$E(k) = E_0 - 2t\cos ka$$. Find $$v(k)$$ and $$m^*(k)$$, and the period of Bloch oscillations in a force $$F$$.
2. Show that a completely filled band carries no current.
3. A band has $$E = \hbar^2k^2/2m^*$$ with $$m^* = 0.1\,m_e$$ near its minimum. Find the cyclotron frequency in a field of 1 T.
4. Why is the effective mass of an electron near the top of a band negative, and what is the corresponding hole's mass?

<details markdown="1"><summary>Answers</summary>

1. $$v = (2ta/\hbar)\sin ka$$; $$m^* = \hbar^2/(2ta^2\cos ka)$$; $$T_B = 2\pi\hbar/(Fa)$$.
2. In a filled band, $$E(-\vec k) = E(\vec k)$$ implies $$\vec v(-\vec k) = -\vec v(\vec k)$$, so the velocities cancel in pairs.
3. $$\omega_c = eB/m^* = (1.6\times10^{-19})(1)/(0.1\times9.11\times10^{-31}) = 1.76\times10^{12}$$ rad/s.
4. Near a maximum $$d^2E/dk^2 < 0$$, so $$m^* < 0$$. The hole has charge $$+e$$ and mass $$+\lvert m^*\rvert$$.

</details>
