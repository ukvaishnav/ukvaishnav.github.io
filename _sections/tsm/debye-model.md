---
title: "Phonons: the Debye model"
layout: course-section
---

The Einstein model of a solid explains why the heat capacity falls at low temperature, but it predicts an exponential fall, $C \propto x^2e^{-x}$ with $x = \hbar\omega_E/k_BT$, while every crystal shows $C \propto T^3$. The reason, as noted in the section on the Einstein solid, is that the atoms do not vibrate independently. The vibrations of a crystal are waves, and long waves have arbitrarily low frequencies, which are never frozen out. Debye showed in 1912 how to include them. The result is a photon-like gas of sound quanta: **phonons**.

## Normal modes and phonons

A crystal of $N$ atoms has $3N$ degrees of freedom of vibration. For small vibrations the potential energy is quadratic in the displacements, and the motion can be decomposed into $3N$ independent **normal modes**, each a harmonic oscillator with its own frequency $\omega_j$. Quantum mechanically, mode $j$ has energies $(n_j + \tfrac12)\hbar\omega_j$, and we say it contains $n_j$ phonons. Phonons are not conserved, so $\mu = 0$, and

$$
U = U_0 + \sum_{j=1}^{3N}\frac{\hbar\omega_j}{e^{\beta\hbar\omega_j} - 1},
$$

where $U_0$ includes the zero-point energy. This is the same as for photons, except that there are only $3N$ modes. All the physics is in how the frequencies are distributed: the density of modes $g(\omega)$, with $\int g\,d\omega = 3N$.

The Einstein model puts all $3N$ modes at one frequency, $g(\omega) = 3N\delta(\omega - \omega_E)$. Debye's model is built from the opposite end, the long waves.

## Sound waves and the Debye cutoff

For wavelengths much longer than the spacing between atoms, the crystal behaves as a continuous elastic medium, and the modes are sound waves with $\omega = c_sk$. For each $\mathbf k$ there are three polarisations: one longitudinal and two transverse. Counting modes in $\mathbf k$-space exactly as for photons, but with three polarisations instead of two,

$$
g(\omega) = \frac{3V\omega^2}{2\pi^2c_s^3} .
$$

(If the longitudinal and transverse speeds differ, $3/c_s^3$ means $1/c_L^3 + 2/c_T^3$.)

A crystal cannot carry waves shorter than about twice the atomic spacing: there are only $3N$ modes in all. Debye kept the sound-wave form for all frequencies, and simply cut it off at a maximum frequency $\omega_D$ chosen to give the right number of modes:

$$
\int_0^{\omega_D}\frac{3V\omega^2}{2\pi^2c_s^3}\,d\omega = \frac{V\omega_D^3}{2\pi^2c_s^3} = 3N
\qquad\Longrightarrow\qquad
\omega_D = c_s\left(6\pi^2n\right)^{1/3} .
$$

The **Debye temperature** is $\theta_D = \hbar\omega_D/k_B$. It sets the temperature scale of the vibrations, as $\theta_E = \hbar\omega_E/k_B$ does in the Einstein model.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/bg-debye-dos.svg' | relative_url }}" alt="Density of modes against frequency: the Debye model is a parabola rising from zero to a cutoff at omega_D; the Einstein model is a single spike at one frequency">
  <figcaption>Density of vibrational modes. Einstein: all $3N$ modes at one frequency. Debye: sound waves, $g \propto \omega^2$, cut off at $\omega_D$ so that the area is $3N$. Real crystals have a more complicated $g(\omega)$, but always start as $\omega^2$ at low frequency.</figcaption>
</figure>

## The heat capacity

With $x = \hbar\omega/k_BT$ and $x_D = \theta_D/T$,

$$
U - U_0 = \int_0^{\omega_D}\frac{\hbar\omega\,g(\omega)\,d\omega}{e^{\beta\hbar\omega} - 1} = 9Nk_BT\left(\frac{T}{\theta_D}\right)^3\int_0^{x_D}\frac{x^3\,dx}{e^x - 1},
$$

using $g(\omega) = 9N\omega^2/\omega_D^3$. Differentiating with respect to $T$ (or summing the Einstein heat capacity of each mode),

$$
\boxed{\;C_V = 9Nk_B\left(\frac{T}{\theta_D}\right)^3\int_0^{\theta_D/T}\frac{x^4e^x}{(e^x - 1)^2}\,dx .\;}
$$

**High temperature**, $T \gg \theta_D$: $x$ is small throughout the integral, the integrand is about $x^2$, and the integral is $\frac13(\theta_D/T)^3$. So $C_V = 3Nk_B$, the Dulong–Petit law. Every mode is classical.

**Low temperature**, $T \ll \theta_D$: the upper limit can be taken to infinity, and $\int_0^\infty x^3dx/(e^x - 1) = \pi^4/15$. Then

$$
U - U_0 = \frac{3\pi^4}{5}\frac{Nk_BT^4}{\theta_D^3}, \qquad
\boxed{\;C_V = \frac{12\pi^4}{5}Nk_B\left(\frac{T}{\theta_D}\right)^3 \approx 234\,Nk_B\left(\frac{T}{\theta_D}\right)^3 .\;}
$$

This is the **Debye $T^3$ law**. At low temperature only modes with $\hbar\omega \lesssim k_BT$ are excited, all of them long-wavelength sound waves, so the cutoff and the details of the lattice do not matter. The phonons then behave exactly like photons in a cavity, with $c_s$ in place of $c$ and three polarisations in place of two, and the $T^3$ law is the analogue of the Stefan–Boltzmann law $C_V = 4aVT^3$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/bg-debye-heat-capacity.svg' | relative_url }}" alt="Left: heat capacity against T over theta_D for the Debye and Einstein models, both approaching 3 at high temperature. Right: the same on logarithmic axes, where the Debye curve follows a straight T cubed line at low temperature and the Einstein curve falls far more steeply">
  <figcaption>Debye and Einstein heat capacities. On linear axes (left) they look much alike. On logarithmic axes (right) the difference at low temperature is dramatic: the Debye curve follows the $T^3$ law (dotted), while the Einstein curve falls exponentially.</figcaption>
</figure>

## Debye temperatures

The Debye temperature is usually found by fitting the measured heat capacity. Some values:

| | Pb | Na | Ag | Cu | Al | Fe | Si | C (diamond) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\theta_D$ (K) | 105 | 158 | 225 | 343 | 428 | 470 | 645 | 2230 |

Soft materials made of heavy atoms (lead) have low $\theta_D$, and reach the Dulong–Petit value below room temperature. Hard materials made of light atoms (diamond) have high $\theta_D$; at room temperature the heat capacity of diamond is only about a quarter of $3R$, which was one of the anomalies that Einstein set out to explain.

The Debye temperature can also be estimated from the speed of sound. For copper, $\theta_D = 343$ K corresponds to $\omega_D = 4.5 \times 10^{13}$ s$^{-1}$, and with $n = 8.5 \times 10^{28}$ m$^{-3}$, $k_D = (6\pi^2n)^{1/3} = 1.7 \times 10^{10}$ m$^{-1}$. So the average sound speed is $\omega_D/k_D \approx 2.6$ km/s, close to the measured speeds in copper (about 4.7 km/s longitudinal and 2.3 km/s transverse, which give an average of about 2.6 km/s in $3/c_s^3 = 1/c_L^3 + 2/c_T^3$).

## Metals at low temperature

In a metal, the conduction electrons add a heat capacity linear in $T$ (see the section on the Sommerfeld expansion), so

$$
C = \gamma T + \frac{12\pi^4}{5}Nk_B\frac{T^3}{\theta_D^3} .
$$

The two contributions come from the two kinds of quantum gas in this course: the degenerate Fermi gas of electrons, whose excitations are restricted to a shell of width $k_BT$ at the Fermi surface, and the Bose gas of phonons, with $\mu = 0$ and a density of states $\propto\omega^2$.

## Exercises

1. Show that the Debye heat capacity is the sum of Einstein heat capacities, $k_B\,x^2e^x/(e^x - 1)^2$ for each mode, weighted by $g(\omega)$.
2. Expand the Debye heat capacity at high temperature to show that $C_V \approx 3Nk_B\left[1 - \frac{1}{20}(\theta_D/T)^2\right]$.
3. Estimate the heat capacity of 1 mol of aluminium at 10 K and at 300 K.
4. Find the low-temperature heat capacity of a two-dimensional crystal (a layer such as graphene, treating each mode as a sound wave) and of a one-dimensional chain.
5. How many phonons are there in a crystal at low temperature, as a function of $T$? Compare with the number of photons in a cavity.

<details markdown="1">
<summary>Answers</summary>

1. $C_V = \int_0^{\omega_D}g(\omega)k_B\frac{x^2e^x}{(e^x-1)^2}d\omega$ with $x = \hbar\omega/k_BT$. With $g = 9N\omega^2/\omega_D^3$ and $\omega = xk_BT/\hbar$, this is the formula above.
2. For small $x$, $x^2e^x/(e^x-1)^2 \approx 1 - x^2/12$. So $C_V = 9Nk_Bt^3\int_0^{1/t}(x^2 - x^4/12)dx = 3Nk_B[1 - \frac{3}{60}t^{-2}]$ with $t = T/\theta_D$.
3. At 10 K: $234 \times 8.314 \times (10/428)^3 = 0.025$ J/K (the electronic part, about 0.014 J/K, is comparable). At 300 K, $T/\theta_D = 0.70$, and $C_V \approx 0.91 \times 3R \approx 23$ J/K.
4. In $d$ dimensions $g(\omega) \propto \omega^{d-1}$, so $U - U_0 \propto T^{d+1}$ and $C \propto T^d$: $C \propto T^2$ in 2D and $C \propto T$ in 1D.
5. $N_{\text{ph}} = \int g(\omega)\bar n\,d\omega \propto T^3$ at low $T$: $N_{\text{ph}} = 9N(T/\theta_D)^3\cdot2\zeta(3) \approx 21.6\,N(T/\theta_D)^3$. Like photons, the number grows as $T^3$.

</details>
