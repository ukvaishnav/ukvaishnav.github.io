---
title: The Sommerfeld model
layout: course-section
---

The Drude model treats electrons classically and fails in several places. Sommerfeld (1928) kept the picture of free electrons but applied quantum mechanics and the Pauli exclusion principle. Most of the failures disappear.

## Free electrons in a box

Consider electrons in a cube of side $$L$$, confined by the boundaries of the metal and feeling no potential inside. The allowed energy levels, from the Schrödinger equation, are

$$E = \frac{\hbar^2k^2}{2m}, \qquad \vec k = \frac{\pi}{L}(n_x, n_y, n_z).$$

(Using periodic boundary conditions instead gives $$\vec k = \tfrac{2\pi}{L}(n_x,n_y,n_z)$$ with $$n_i \in \mathbb Z$$, and the same results.) In $$k$$-space, each allowed state occupies a volume $$(2\pi/L)^3 = (2\pi)^3/V$$.

## Density of states

The number of states with wavevector smaller than $$k$$, counting the spin degeneracy $$g_s = 2$$, is

$$N(k) = g_s\,\frac{\tfrac43\pi k^3}{(2\pi)^3/V} = g_s\frac{Vk^3}{6\pi^2}.$$

Using $$E = \hbar^2k^2/2m$$, the **density of states** $$D(E) = dN/dE$$ is

$$\boxed{\;D(E) = g_s\frac{V}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}E^{1/2}\;}$$

proportional to $$\sqrt E$$ in three dimensions. (In 2D, $$D$$ is constant; in 1D it goes as $$E^{-1/2}$$.)

![The free-electron density of states in 3D and the Fermi–Dirac distribution at zero and finite temperature](/assets/images/cmp/free-electron-dos.svg)

## Fermi–Dirac statistics and the Fermi energy

Electrons are fermions: each state holds at most one. At temperature $$T$$ the occupation probability of a state of energy $$E$$ is

$$f(E) = \frac{1}{e^{(E-\mu)/k_BT} + 1},$$

where $$\mu$$ is the chemical potential. At $$T = 0$$ it is a step function: all states below $$\mu$$ are filled and all above are empty. The energy of the highest filled state at $$T = 0$$ is the **Fermi energy** $$E_F$$. It is fixed by the number of electrons:

$$N = \int_0^{E_F}D(E)\,dE = g_s\frac{V}{6\pi^2}\left(\frac{2mE_F}{\hbar^2}\right)^{3/2}.$$

Solving, with $$n = N/V$$ and $$g_s = 2$$,

$$E_F = \frac{\hbar^2k_F^2}{2m}, \qquad k_F = (3\pi^2n)^{1/3}.$$

Other quantities follow:

- **Fermi momentum** $$p_F = \hbar k_F$$.
- **Fermi velocity** $$v_F = \hbar k_F/m = \dfrac\hbar m(3\pi^2n)^{1/3}$$.
- **Fermi temperature** $$T_F = E_F/k_B$$.

For copper, $$E_F = 7.05$$ eV, $$T_F = 8.2\times10^4$$ K and $$v_F \approx 1.6\times10^6$$ m/s. The Fermi velocity does not depend on temperature, and it is much larger than the Drude thermal speed. Even at absolute zero the electron gas has large kinetic energy because of the exclusion principle:

$$U(0) = \int_0^{E_F}E\,D(E)\,dE = \tfrac35NE_F.$$

## Electronic heat capacity

At temperature $$T \ll T_F$$, the step in $$f(E)$$ is smeared over a width of order $$k_BT$$ around $$E_F$$. Only the electrons within about $$k_BT$$ of the Fermi surface can absorb energy: a fraction $$\sim T/T_F$$ of all electrons, each gaining about $$k_BT$$. So $$U - U(0) \sim N(T/T_F)k_BT$$ and $$C \propto T$$.

A careful evaluation (the **Sommerfeld expansion**) gives

$$U(T) \approx \tfrac35NE_F\left[1 + \frac{5\pi^2}{12}\left(\frac{k_BT}{E_F}\right)^2\right],$$

and the heat capacity

$$\boxed{\;C_V^\text{el} = \frac{\pi^2}{2}\,Nk_B\,\frac{T}{T_F} = \gamma T\;}$$

with $$\gamma = \pi^2k_B^2D(E_F)/3$$ proportional to the density of states at the Fermi level, i.e. to $$1/E_F$$ for free electrons. This is about 100 times smaller than the classical $$\tfrac32Nk_B$$ at room temperature, resolving the Drude problem.

The total heat capacity of a metal at low temperature is the sum of the electronic and lattice terms:

$$C_V = \gamma T + AT^3 \quad\Rightarrow\quad \frac{C_V}{T} = \gamma + AT^2.$$

Plotted as $$C_V/T$$ against $$T^2$$, the data fall on a straight line with intercept $$\gamma$$ and slope $$A$$.

**Demo:** *Fermi–Dirac distribution and the Fermi sea in $$k$$-space: slide the temperature and see electrons excited near the surface only* (in preparation)

## Conductivity in the Sommerfeld model

The formula $$\sigma = ne^2\tau/m$$ survives, but $$\tau$$ now refers to electrons at the Fermi surface, since only they can be scattered into empty states. Their speed is $$v_F$$, which does not depend on temperature, so

$$\tau = \frac{\lambda}{v_F}.$$

Any temperature dependence of $$\rho$$ comes from $$\lambda$$, determined by the scatterers. This is discussed in the section on [Matthiessen's rule](../matthiessen/).

## Thermal conductivity

With the quantum $$C_V \propto T$$, a temperature-independent $$v_F$$ and $$\lambda$$ from the scatterers, $$\kappa = \tfrac13C_Vv_F^2\tau$$ now has the right form. The Wiedemann–Franz ratio becomes

$$\frac{\kappa}{\sigma T} = \frac{\pi^2}{3}\left(\frac{k_B}{e}\right)^2 = 2.44\times10^{-8}\ \text{W}\,\Omega/\text{K}^2,$$

in excellent agreement with experiment for most metals at room temperature.

## Pauli paramagnetism

Only the electrons near the Fermi level can flip their spin in a magnetic field, giving a small temperature-independent paramagnetic susceptibility, $$\chi_P \propto D(E_F)$$ (see the chapter on magnetism).

## Going deeper

*To be written: the Sommerfeld expansion in full, with the Fermi integrals; the chemical potential's temperature dependence; thermionic emission and the Richardson–Dushman equation; free electrons in 2D and 1D; where the free-electron model fails (band structure) and why it is surprisingly good for alkali metals.*

## Exercises

1. The Fermi energy of copper is 7.05 eV. (a) Find its Fermi temperature. (b) Estimate the electronic molar heat capacity at 4 K. (A) 1 (B) 2 (C) 3 (D) 4 J/kmol·K. *(NET)*
2. Given $$C_V = \gamma T + AT^3$$ and two metals, X with $$E_F = 5$$ eV, $$\theta_D = 170$$ K, and Y with $$E_F = 7$$ eV, $$\theta_D = 340$$ K, find $$\gamma_X/\gamma_Y$$ and $$A_X/A_Y$$. *(NET)*
3. Derive $$E_F = (\hbar^2/2m)(3\pi^2n)^{2/3}$$ and evaluate it for sodium, $$n = 2.5\times10^{28}\ \text{m}^{-3}$$.
4. Why do only electrons near the Fermi surface contribute to the heat capacity and the conductivity?

<details markdown="1"><summary>Answers</summary>

1. (a) $$T_F = 7.05\times1.16\times10^4\ \text{K} \approx 8.2\times10^4$$ K. (b) $$C = \tfrac{\pi^2}{2}R\,T/T_F = 4.93\times8314\times(4/8.17\times10^4) \approx 2.0$$ J/kmol·K. **(B)**
2. $$\gamma \propto 1/E_F$$ so $$\gamma_X/\gamma_Y = 7/5$$. $$A \propto \theta_D^{-3}$$ so $$A_X/A_Y = (340/170)^3 = 8$$.
3. Set $$N = \dfrac{V}{3\pi^2}k_F^3$$ with $$g_s = 2$$ and use $$E_F = \hbar^2k_F^2/2m$$. For sodium: $$k_F = (3\pi^2\times2.5\times10^{28})^{1/3} = 9.05\times10^9\ \text{m}^{-1}$$ and $$E_F = \hbar^2k_F^2/2m \approx 3.1$$ eV.
4. Deep states have all neighbouring states filled, so they cannot change energy or momentum by a small amount (Pauli exclusion). Only electrons within about $$k_BT$$ of $$E_F$$ have empty states nearby.

</details>
