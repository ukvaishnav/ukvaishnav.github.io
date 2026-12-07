---
title: The monatomic chain
layout: course-section
---

Atoms in a solid are not frozen. They vibrate about their equilibrium positions, and because they are coupled, a disturbance at one atom travels through the crystal as a wave. The simplest model of this is a one-dimensional chain of identical atoms joined by springs.

## Setting up the chain

Take $$N$$ atoms of mass $$m$$ with equilibrium spacing $$a$$. The position of the $$n$$th atom is

$$x_n = na + u_n,$$

where $$na$$ is its equilibrium position and $$u_n$$ its displacement from it. Assume that only nearest neighbours interact through a potential $$V$$ that depends on their separation $$x_{n+1} - x_n$$. The Hamiltonian is

$$H = \sum_n \frac{p_n^2}{2m} + \sum_n V(x_{n+1} - x_n).$$

### The harmonic approximation

Expand the potential about its minimum at the equilibrium separation $$a$$:

$$V(x) = V(a) + V'(a)(x-a) + \tfrac12 V''(a)(x-a)^2 + \cdots$$

The constant is irrelevant, and $$V'(a) = 0$$ because $$a$$ is an equilibrium position. Calling $$C = V''(a)$$ the **spring constant**, the leading term is

$$V \approx V_0 + \tfrac12 C\,(x_{n+1} - x_n - a)^2 = V_0 + \tfrac12 C\,(u_{n+1} - u_n)^2.$$

Dropping the higher terms is the **harmonic approximation**. It is good when vibrations are small, which is true at low temperature, and it is where the section on [anharmonic effects](../anharmonic/) picks up the story.

### Equation of motion

Atom $$n$$ is pulled by both neighbours. Hamilton's equations give $$\dot x_n = p_n/m$$ and $$\dot p_n = -\partial H/\partial x_n = C\,(u_{n+1} + u_{n-1} - 2u_n)$$, so

$$m\,\ddot u_n = C\,(u_{n+1} + u_{n-1} - 2u_n).$$

Each atom feels a force proportional to how much it is displaced relative to the average of its neighbours.

## Travelling-wave solution

Try a plane wave

$$u_n = A\,e^{i(kna - \omega t)},$$

with wavenumber $$k$$ and angular frequency $$\omega$$. Then $$u_{n\pm1} = u_n e^{\pm ika}$$ and

$$-m\omega^2 = C\,(e^{ika} + e^{-ika} - 2) = 2C\,(\cos ka - 1) = -4C\sin^2\frac{ka}{2}.$$

The **dispersion relation** is

$$\boxed{\;\omega(k) = 2\sqrt{\frac{C}{m}}\,\left\lvert \sin\frac{ka}{2}\right\rvert\;}$$

![Dispersion curve of the monatomic chain, showing the first Brillouin zone and the maximum frequency](/assets/images/cmp/monatomic-dispersion.svg)

Three things stand out.

1. **Periodic in $$k$$.** $$\omega(k + 2\pi/a) = \omega(k)$$. A wavenumber $$k$$ and $$k + 2\pi/a$$ describe the same motion of the atoms, because atoms only exist at $$x = na$$. (The atoms sample the wave at points $$na$$, and $$e^{i(k + 2\pi/a)na} = e^{ikna}$$.)
2. **Maximum frequency.** $$\omega \le \omega_\text{max} = 2\sqrt{C/m}$$. A wave driven faster than this cannot propagate along the chain.
3. **Linear at small $$k$$.** For $$ka \ll 1$$, $$\omega \approx \sqrt{C/m}\;a\,k$$, a sound wave with speed $$v_s = a\sqrt{C/m}$$.

## The first Brillouin zone

Because $$k$$ and $$k + 2\pi/a$$ are equivalent, it is enough to consider one interval of length $$2\pi/a$$. The standard choice is

$$-\frac{\pi}{a} < k \le \frac{\pi}{a},$$

the **first Brillouin zone** (the Wigner–Seitz cell of the reciprocal lattice; see the section on [the reciprocal lattice](../reciprocal-lattice/)). Waves outside this zone repeat those inside it.

The shortest wavelength in the zone is at the boundary: $$k = \pi/a$$ gives $$\lambda = 2\pi/k = 2a$$. A shorter wavelength is not physical: it would just be one of the waves in the zone sampled at lattice points. Two neighbouring atoms moving in opposite directions is already the shortest wave there is.

### Counting the modes

Apply **periodic boundary conditions**: the chain is a ring of $$N$$ atoms, so $$u_{N+1} = u_1$$. Then $$e^{ikNa} = 1$$, which gives

$$k = \frac{2\pi}{Na}\,p, \qquad p \in \mathbb{Z}.$$

The spacing between allowed values is $$2\pi/(Na) = 2\pi/L$$. The zone has width $$2\pi/a$$, so it contains $$(2\pi/a)/(2\pi/Na) = N$$ values of $$k$$. The number of normal modes equals the number of degrees of freedom, $$N$$, as it must.

## Velocities

The **phase velocity** is $$v_p = \omega/k$$, the speed at which crests move; the **group velocity** is $$v_g = d\omega/dk$$, the speed at which energy and wave packets travel:

$$v_g = a\sqrt{\frac{C}{m}}\cos\frac{ka}{2}.$$

At small $$k$$ both equal $$v_s = a\sqrt{C/m}$$, so the ratio $$v_p/v_g \to 1$$ for long wavelengths. At the zone boundary, $$v_g = 0$$: the wave becomes a standing wave and carries no energy along the chain.

**Demo:** *An animated chain of atoms; choose $$k$$ with a slider and see the wave, the dispersion curve and the group velocity* (in preparation)

## Going deeper

*To be written: long-range springs (second neighbours) and how they change the dispersion; the continuum limit and the wave equation; the chain with a defect and localized modes; why the dispersion curve of a real crystal has the same periodicity as the reciprocal lattice.*

## Exercises

1. For a 1D monatomic lattice with lattice spacing $$a$$ and atoms of mass $$m$$, the dispersion is $$\omega = \sqrt{\tfrac{4C}{m}\,(1 - \cos ka)}$$. For long-wavelength modes ($$\lambda \gg a$$), what is the ratio of the phase velocity to the group velocity? *(GATE)*
2. A monatomic chain has $$m = 5\times10^{-26}$$ kg, $$a = 3$$ Å and $$C = 10$$ N/m. Find the speed of sound and the maximum frequency.
3. Show that the dispersion relation is unchanged under $$k \to k + 2\pi/a$$.
4. A chain of $$N$$ atoms has periodic boundary conditions. How many distinct values of $$k$$ lie in the first Brillouin zone, and what is the spacing between them?

<details markdown="1"><summary>Answers</summary>

1. $$\omega = 2\sqrt{C/m}\,\lvert\sin(ka/2)\rvert \to a\sqrt{C/m}\,k$$ as $$k \to 0$$, so $$v_p = \omega/k = a\sqrt{C/m}$$ and $$v_g = d\omega/dk = a\sqrt{C/m}$$. The ratio is **1**.
2. $$v_s = a\sqrt{C/m} = 3\times10^{-10}\sqrt{10/(5\times10^{-26})} = 3\times10^{-10}\times1.41\times10^{13} \approx 4.2\times10^3$$ m/s. $$\omega_\text{max} = 2\sqrt{C/m} = 2.8\times10^{13}$$ rad/s, i.e. $$\nu_\text{max} \approx 4.5$$ THz.
3. $$\sin\!\big[(k + 2\pi/a)a/2\big] = \sin(ka/2 + \pi) = -\sin(ka/2)$$, and the absolute value restores the sign.
4. $$N$$ values, spaced $$2\pi/(Na)$$ apart.

</details>
