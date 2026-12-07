---
title: Phonons
layout: course-section
---

The vibrations of a crystal can be broken into independent waves, the normal modes. When we quantize them, each normal mode becomes a harmonic oscillator whose energy comes in steps of $$\hbar\omega$$. A quantum of vibration is a **phonon**.

## Normal modes

In the harmonic approximation, the equations of motion of $$N$$ coupled atoms can be rewritten in terms of $$N$$ combinations of the displacements (the normal modes) that do not interact. In the monatomic and diatomic chains, the plane waves $$e^{i(kna - \omega t)}$$ are exactly these modes. Any vibration of the crystal is a superposition of normal modes.

The number of normal modes always equals the number of degrees of freedom. For $$N$$ unit cells with $$p$$ atoms each in $$d$$ dimensions, that is $$Npd$$.

## Quantization

The classical Hamiltonian splits into a sum of independent oscillators, one for each mode $$(\vec k, s)$$ with $$s$$ labelling the branch. After quantization (second quantization),

$$\hat H = \sum_{\vec k,s}\hbar\omega_s(\vec k)\left(\hat a^\dagger_{\vec k s}\hat a_{\vec k s} + \tfrac12\right),$$

where $$\hat a^\dagger$$ and $$\hat a$$ create and destroy a quantum. Each mode has energy levels $$\left(n + \tfrac12\right)\hbar\omega$$: the $$\tfrac12\hbar\omega$$ is the zero-point energy, and $$n$$ counts the phonons in the mode.

A **phonon** is therefore a quantum of lattice vibration with

- energy $$E = \hbar\omega(\vec k)$$,
- crystal momentum $$\hbar\vec k$$, with $$\vec k$$ in the first Brillouin zone.

### Phonons versus photons

| | Phonon | Photon |
|---|---|---|
| Dispersion | $$\omega(\vec k)$$ bends over; bounded | $$\omega = ck$$, linear |
| Energy | $$\hbar\omega$$ | $$\hbar\omega$$ |
| Momentum | $$\hbar\vec k$$ only defined for $$\vec k$$ in the first Brillouin zone | $$\hbar\vec k$$, any $$\vec k$$ |
| Existence | Cannot exist in vacuum; needs a medium | Fundamental particle |

Phonons are **quasi-particles**: they describe collective motion of many atoms and exist only inside the crystal.

## Crystal momentum

A phonon does not carry true momentum: a uniform shift of every atom does not correspond to any physical momentum along the chain. What it carries is **crystal momentum** $$\hbar\vec k$$, which is only defined up to a reciprocal lattice vector $$\hbar\vec G$$. The rule for collisions is

$$\vec k_\text{in} + \vec q = \vec k_\text{out} + \vec G,$$

where $$\vec q$$ is the wavevector of an absorbed phonon (or $$-\vec q$$ for an emitted one).

**Example.** In a 1D crystal let the smallest reciprocal lattice vector be $$G = 10$$ (arbitrary units), so the Brillouin zone is $$(-5, 5]$$. An incoming electron has $$k_\text{in} = 5$$ and leaves with $$k_\text{out} = -6$$. Then $$q = k_\text{out} - k_\text{in} = -11$$, which is outside the zone. Adding $$G = 10$$ brings it back: $$q' = -1$$. So a phonon with wavevector 1 was emitted.

When a process has $$G = 0$$ it is a **normal process**; when it needs $$G \ne 0$$ it is an **Umklapp process** (see the section on [anharmonic effects](../anharmonic/)).

**Demo:** *Scattering an electron with phonon emission: choose the electron wavevector and see which phonon is emitted, with the folding into the zone* (in preparation)

## Density of states

The number of phonon modes per unit frequency, $$g(\omega)$$, is needed to compute any thermal property. Count modes by counting allowed $$k$$ values. In $$d$$ dimensions the $$k$$ points are spaced $$2\pi/L$$ in each direction, so each point occupies a $$k$$-space volume $$(2\pi/L)^d$$. For a low-frequency acoustic mode with $$\omega = v_s k$$ and sample volume $$V = L^d$$:

- **1D:** $$g(\omega) = \dfrac{L}{\pi v_s}$$ (the factor 2 comes from $$\pm k$$), constant.
- **2D:** $$g(\omega) = \dfrac{A\omega}{2\pi v_s^2}$$.
- **3D:** $$g(\omega) = \dfrac{V\omega^2}{2\pi^2 v_s^3}$$ per polarization.

At higher frequencies, where the dispersion bends over, $$g(\omega)$$ has sharp peaks (van Hove singularities) where $$d\omega/dk = 0$$. In the monatomic chain, $$g(\omega)$$ diverges at $$\omega_\text{max}$$, where the group velocity vanishes.

## Going deeper

*To be written: second quantization of the harmonic chain in full; phonon number statistics, $$\langle n\rangle = 1/(e^{\hbar\omega/k_BT}-1)$$; van Hove singularities; how inelastic neutron and X-ray scattering measure $$\omega(\vec k)$$ and $$g(\omega)$$; Raman and infrared selection rules.*

## Exercises

1. Explain why the wavelength of a phonon in a chain with spacing $$a$$ cannot be shorter than $$2a$$.
2. In a 1D crystal with smallest reciprocal lattice vector $$G = 10$$, an electron scatters from $$k_\text{in} = 5$$ to $$k_\text{out} = -6$$. Find the wavevector of the phonon emitted, folded into the first Brillouin zone.
3. A crystal has $$N = 10^{22}$$ unit cells, each with 3 atoms. How many normal modes does it have? How many are acoustic, and how many optical?
4. How many phonons are in a mode of frequency $$\omega$$ at temperature $$T$$ if the mean occupation is $$\langle n\rangle = 1/(e^{\hbar\omega/k_BT} - 1)$$? What is the high-temperature limit?

<details markdown="1"><summary>Answers</summary>

1. A shorter wavelength means $$\lvert k\rvert > \pi/a$$, which is equivalent to some $$k'$$ inside the first zone with a longer wavelength. The atoms cannot tell the difference.
2. $$q' = -1$$, i.e. a phonon of wavevector 1 (momentum $$\hbar$$) was emitted (see the worked example).
3. $$Npd = 10^{22}\times3\times3 = 9\times10^{22}$$ modes: $$3\times10^{22}$$ acoustic and $$6\times10^{22}$$ optical.
4. $$\langle n\rangle = (e^{x}-1)^{-1}$$ with $$x = \hbar\omega/k_BT$$. For $$k_BT \gg \hbar\omega$$, $$\langle n\rangle \approx k_BT/\hbar\omega$$, which grows linearly with $$T$$.

</details>
