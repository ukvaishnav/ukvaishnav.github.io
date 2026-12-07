---
title: Heat capacity of solids
layout: course-section
---

How much energy does it take to heat a solid? The answer was one of the first puzzles that classical physics could not solve, and the solution through quantum mechanics is a good illustration of the phonon idea.

## The Dulong–Petit law

In 1819, Dulong and Petit observed that the molar heat capacity of most solids at room temperature is close to $$3R \approx 25$$ J/mol·K. The classical explanation: treat each atom as three independent harmonic oscillators, one per direction. The Hamiltonian is

$$H = \sum_{j=1}^{N}\left[\frac{\vec p_j^2}{2m} + \tfrac12 C\,\vec r_j^{\,2}\right].$$

The classical partition function of one atom is a product of Gaussian integrals, $$Z_1 \propto \beta^{-3}$$, so $$Z = Z_1^N$$. The internal energy is

$$U = -\frac{\partial \ln Z}{\partial \beta} = \frac{3N}{\beta} = 3Nk_BT,$$

which is **equipartition**: $$\tfrac12 k_BT$$ for each of the 6 quadratic terms per atom. The molar heat capacity is

$$C = \frac1n\frac{dU}{dT} = 3N_Ak_B = 3R.$$

This is independent of temperature and of the material. Experimentally it holds at high temperature, but **fails at low temperature**, where $$C \to 0$$ as $$T \to 0$$. (Classical equipartition cannot explain this, and neither does the static lattice model.)

![Molar heat capacity versus temperature: Dulong–Petit, Einstein and Debye curves](/assets/images/cmp/heat-capacity.svg)

## The Einstein model

Einstein (1907) applied quantum mechanics: treat each atom as three independent quantum oscillators, all with the **same** frequency $$\omega_E$$. The energy levels of one oscillator are $$\left(n + \tfrac12\right)\hbar\omega_E$$, giving

$$Z_1 = \sum_{n=0}^{\infty}e^{-\beta\hbar\omega_E(n+1/2)} = \frac{e^{-\beta\hbar\omega_E/2}}{1 - e^{-\beta\hbar\omega_E}} = \frac{1}{2\sinh(\beta\hbar\omega_E/2)}.$$

The total energy of $$3N$$ oscillators is

$$U = 3N\left[\frac{\hbar\omega_E}{2} + \frac{\hbar\omega_E}{e^{\beta\hbar\omega_E} - 1}\right],$$

and the molar heat capacity, with the Einstein temperature $$\theta_E = \hbar\omega_E/k_B$$, is

$$\boxed{\;C = 3R\left(\frac{\theta_E}{T}\right)^2\frac{e^{\theta_E/T}}{\left(e^{\theta_E/T} - 1\right)^2} = 3R\left[\frac{\hbar\omega_E/2k_BT}{\sinh(\hbar\omega_E/2k_BT)}\right]^2\;}$$

**Limits.**

- *High temperature* ($$T \gg \theta_E$$): the sinh is $$\approx$$ its argument and $$C \to 3R$$. Dulong–Petit is recovered.
- *Low temperature* ($$T \ll \theta_E$$): $$C \approx 3R(\theta_E/T)^2e^{-\theta_E/T} \to 0$$, **exponentially**.

Einstein's model explains why $$C \to 0$$ and gets the qualitative shape right, but experiments show $$C \propto T^3$$ at low $$T$$, not an exponential. The problem: low-frequency (long-wavelength) acoustic modes are always available to be excited, and they have frequencies down to zero, not a single $$\omega_E$$.

## The Debye model

Debye (1912) kept the idea that the crystal's vibrations are normal modes, but used a realistic spectrum.

**Assumptions.**

1. The solid is a set of coupled harmonic oscillators; its vibrations are normal modes with frequencies $$\omega(\vec k)$$.
2. The dispersion is linear, $$\omega = v_sk$$, up to a cutoff $$\omega_D$$.
3. Each mode of frequency $$\omega$$ holds energy $$\left(n + \tfrac12\right)\hbar\omega$$, with $$n$$ given by the Bose–Einstein distribution (phonons are bosons with zero chemical potential):

$$\langle n\rangle = \frac{1}{e^{\beta\hbar\omega} - 1}.$$

The density of modes in 3D, with 3 polarizations sharing the same speed $$v_s$$, is $$g(\omega) = \dfrac{3V\omega^2}{2\pi^2v_s^3}$$. The cutoff $$\omega_D$$ is fixed by requiring the total number of modes to be $$3N$$:

$$\int_0^{\omega_D}g(\omega)\,d\omega = 3N \quad\Rightarrow\quad \omega_D = v_s\,(6\pi^2 n)^{1/3},$$

with $$n = N/V$$ the density of atoms. The **Debye temperature** is $$\theta_D = \hbar\omega_D/k_B$$, and $$g(\omega) = 9N\omega^2/\omega_D^3$$.

The internal energy (dropping the temperature-independent zero-point term) is

$$U = \int_0^{\omega_D}\frac{\hbar\omega\,g(\omega)}{e^{\beta\hbar\omega} - 1}\,d\omega = 9Nk_BT\left(\frac{T}{\theta_D}\right)^3\int_0^{\theta_D/T}\frac{x^3}{e^x - 1}\,dx,$$

where $$x = \hbar\omega/k_BT$$. Differentiating gives the heat capacity:

$$\boxed{\;C_V = 9R\left(\frac{T}{\theta_D}\right)^3\int_0^{\theta_D/T}\frac{x^4e^x}{(e^x - 1)^2}\,dx\;}$$

**Limits.**

- *High temperature* ($$T \gg \theta_D$$): $$x$$ is small throughout, $$\dfrac{x^4e^x}{(e^x-1)^2} \approx x^2$$, the integral is $$\tfrac13(\theta_D/T)^3$$ and $$C \to 3R$$.
- *Low temperature* ($$T \ll \theta_D$$): the upper limit goes to infinity and the integral becomes $$4\pi^4/15$$, so

$$C_V = \frac{12\pi^4}{5}\,R\left(\frac{T}{\theta_D}\right)^3 \approx 234\,R\left(\frac{T}{\theta_D}\right)^3.$$

This is the **Debye $$T^3$$ law**, which agrees with experiment on insulators below about $$\theta_D/50$$. The physical reason is that at low $$T$$ only modes with $$\hbar\omega \lesssim k_BT$$ are excited. In 3D their number is proportional to the volume of a sphere in $$k$$-space, $$\propto T^3$$, and each carries energy $$k_BT$$, so $$U \propto T^4$$ and $$C \propto T^3$$.

**Demo:** *Heat capacity curves: choose $$\theta_E$$ and $$\theta_D$$, compare with the Dulong–Petit limit and the low-temperature $$T^3$$ law* (in preparation)

### Which model for which phonon?

For a crystal with several atoms per unit cell, use Debye for the **acoustic** branches (linear at low $$k$$, many low-frequency modes) and Einstein for the **optical** branches (nearly flat, nearly one frequency).

## Going deeper

*To be written: the Debye model with different longitudinal and transverse speeds, $$\dfrac{3}{v_D^3} = \dfrac{1}{v_L^3} + \dfrac{2}{v_T^3}$$; deviations of $$\theta_D$$ with $$T$$; electronic heat capacity $$\gamma T$$ and the plot of $$C/T$$ against $$T^2$$ for metals; the Schottky anomaly; heat capacity in 1D and 2D (graphene).*

## Exercises

1. The Debye temperatures of two crystals A and B are 300 K and 250 K. At 5 K the lattice heat capacity of A is 50 J/kmol·K. What is the heat capacity of B at 2 K? (A) 2.2 (B) 4.4 (C) 5.5 (D) none *(NET)*
2. A solid has the phonon dispersion $$\omega = Ak^2$$ in 3D. At low temperature its heat capacity goes as $$T^a$$. Find $$a$$. (A) 1/2 (B) 1 (C) 3/2 (D) 3 *(NET)*
3. Show that the Einstein heat capacity tends to $$3R$$ as $$T \to \infty$$.
4. Estimate the Debye temperature of a crystal with sound speed 5000 m/s and atomic density $$6\times10^{28}\ \text{m}^{-3}$$.
5. Why is the electronic contribution to the heat capacity of a metal negligible at room temperature but dominant at very low temperature?

<details markdown="1"><summary>Answers</summary>

1. $$C \propto (T/\theta_D)^3$$, so $$C_B = 50\times\dfrac{(2/250)^3}{(5/300)^3} = 50\times(0.48)^3 \approx 5.5$$ J/kmol·K. **(C)**
2. $$\omega = Ak^2$$ gives $$k \propto \omega^{1/2}$$, so $$g(\omega) \propto k^2\,dk/d\omega \propto \omega^{1/2}$$. Then $$U \propto \int\omega\cdot\omega^{1/2}\,d\omega/(e^{\hbar\omega/k_BT}-1) \propto T^{5/2}$$ and $$C \propto T^{3/2}$$. **(C)**
3. For small $$y = \theta_E/T$$, $$e^y - 1 \approx y$$ and $$e^y \approx 1$$, so $$C \to 3R\,y^2/y^2 = 3R$$.
4. $$\omega_D = v_s(6\pi^2n)^{1/3} = 5000\times(6\pi^2\times6\times10^{28})^{1/3} = 5000\times1.53\times10^{10} = 7.7\times10^{13}$$ rad/s, and $$\theta_D = \hbar\omega_D/k_B \approx 580$$ K.
5. At room temperature the lattice contributes $$\approx 3R$$, vastly more than the electronic term $$\gamma T$$. At low temperature the lattice term drops as $$T^3$$ while the electronic one drops only as $$T$$, so below a few kelvin electrons dominate.

</details>
