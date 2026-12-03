---
title: "The photon gas: black-body radiation"
layout: course-section
---

A cavity whose walls are held at temperature $T$ fills with electromagnetic radiation, which the walls continually emit and absorb. In equilibrium the radiation has a spectrum that depends only on $T$, not on the material of the walls. Explaining this spectrum is where quantum theory began: Planck found the formula in 1900, and Bose derived it in 1924 by treating the radiation as a gas of identical particles. With what we now know, the derivation takes a few lines.

## Photons as bosons with $\mu = 0$

Each mode of the electromagnetic field in the cavity, with wave vector $\mathbf k$ and one of two polarisations, is a harmonic oscillator of angular frequency $\omega = ck$. Its energy levels, apart from the zero-point energy, are $n\hbar\omega$: the mode contains $n$ **photons**. Photons are bosons, and any number can occupy a mode.

Unlike atoms, photons are not conserved: the walls create and destroy them freely. So the number of photons is not fixed by anything; it settles at whatever value minimises the free energy at the given $T$ and $V$:

$$
\left(\frac{\partial F}{\partial N}\right)_{T,V} = \mu = 0 .
$$

The same holds for any quanta whose number is not conserved, such as the phonons of the next section and the quanta of the Einstein solid. The average number of photons in a mode is therefore the Bose–Einstein distribution with $\mu = 0$, also called the **Planck distribution**:

$$
\bar n(\omega) = \frac{1}{e^{\beta\hbar\omega} - 1} .
$$

## Planck's law

The density of states for photons, with $g_s = 2$ polarisations and $\varepsilon = \hbar\omega$, was found in the section on the density of states. In terms of frequency,

$$
g(\omega)\,d\omega = \frac{V\omega^2}{\pi^2c^3}\,d\omega .
$$

The energy per unit volume in the frequency range $d\omega$ is the number of modes, times the photons per mode, times $\hbar\omega$:

$$
\boxed{\;u(\omega)\,d\omega = \frac{\hbar}{\pi^2c^3}\frac{\omega^3\,d\omega}{e^{\beta\hbar\omega} - 1} .\;}
$$

This is **Planck's law**. In terms of wavelength, using $\omega = 2\pi c/\lambda$ and $\lvert d\omega\rvert = 2\pi c\,d\lambda/\lambda^2$,

$$
u_\lambda\,d\lambda = \frac{8\pi hc}{\lambda^5}\frac{d\lambda}{e^{hc/\lambda k_BT} - 1} .
$$

**Two limits.**

- **Low frequency**, $\hbar\omega \ll k_BT$: $\bar n \approx k_BT/\hbar\omega$, and $u(\omega) \approx \dfrac{\omega^2}{\pi^2c^3}k_BT$. This is the **Rayleigh–Jeans law**: each mode has energy $k_BT$, as equipartition predicts. Classically it would hold at all frequencies, and since the number of modes grows as $\omega^2$ the total energy would be infinite: the "ultraviolet catastrophe".
- **High frequency**, $\hbar\omega \gg k_BT$: $\bar n \approx e^{-\beta\hbar\omega}$, and $u(\omega) \approx \dfrac{\hbar\omega^3}{\pi^2c^3}e^{-\beta\hbar\omega}$, **Wien's law**. Quantisation freezes out the high-frequency modes, just as it freezes out the vibrations of a molecule, and removes the catastrophe.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/bg-planck.svg' | relative_url }}" alt="Spectral energy density against wavelength for 3000, 4500 and 5800 K, with the visible band shaded. The curves peak at shorter wavelength and grow much taller as temperature rises. A dashed Rayleigh-Jeans curve for 5800 K rises without limit at short wavelength">
  <figcaption>Planck's law at three temperatures (on a common scale), with the peaks marked. The peak moves to shorter wavelength as $1/T$ and the area grows as $T^4$. The Rayleigh–Jeans law (dashed) agrees at long wavelength, but diverges at short wavelength.</figcaption>
</figure>

## Wien's displacement law

The peak of $u_\lambda$ is found by setting $d u_\lambda/d\lambda = 0$. With $x = hc/\lambda k_BT$, this gives $x = 5(1 - e^{-x})$, whose root is $x = 4.965$. So

$$
\lambda_{\max}T = \frac{hc}{4.965\,k_B} = 2.898 \times 10^{-3}\ \text{m K} .
$$

The Sun's spectrum peaks near 500 nm, which gives a surface temperature of about 5800 K.

The peak of $u(\omega)$ is at $\hbar\omega = 2.821\,k_BT$, which does **not** correspond to $\lambda_{\max}$: $2\pi c/\omega_{\max}$ is 1.76 times larger than $\lambda_{\max}$. There is no contradiction. A probability density depends on the variable it is written in, and so does the position of its maximum.

## Total energy: the Stefan–Boltzmann law

Integrating over all frequencies, with $x = \beta\hbar\omega$,

$$
\frac UV = \frac{(k_BT)^4}{\pi^2\hbar^3c^3}\int_0^\infty\frac{x^3\,dx}{e^x - 1} = \frac{(k_BT)^4}{\pi^2\hbar^3c^3}\cdot\frac{\pi^4}{15},
$$

using $\int_0^\infty x^{\nu-1}dx/(e^x - 1) = \Gamma(\nu)\zeta(\nu)$ and $\zeta(4) = \pi^4/90$. So

$$
\boxed{\;\frac UV = aT^4, \qquad a = \frac{\pi^2k_B^4}{15\hbar^3c^3} = 7.566 \times 10^{-16}\ \text{J m}^{-3}\text{ K}^{-4} .\;}
$$

The energy per unit time leaving a small hole in the cavity, per unit area, is $\frac14c\,U/V$ (the same geometric factor as for molecules effusing from a gas):

$$
J = \sigma T^4, \qquad \sigma = \frac{ac}{4} = \frac{\pi^2k_B^4}{60\hbar^3c^2} = 5.670 \times 10^{-8}\ \text{W m}^{-2}\text{ K}^{-4} .
$$

This is the **Stefan–Boltzmann law**. Stefan found the $T^4$ law from measurements in 1879, and Boltzmann derived it from thermodynamics in 1884, without knowing the constant.

## Thermodynamics of radiation

With $\mu = 0$, the grand potential is the free energy, $F = \Phi = -PV = -k_BT\ln\mathcal Q$, and

$$
\ln\mathcal Q = -\int_0^\infty g(\varepsilon)\ln\left(1 - e^{-\beta\varepsilon}\right)d\varepsilon .
$$

For $g \propto \varepsilon^2$, integration by parts gives $PV = \frac13U$ (shown in the section on the density of states). Then

$$
P = \frac13aT^4, \qquad F = -\frac13aVT^4, \qquad S = -\left(\frac{\partial F}{\partial T}\right)_V = \frac43aVT^3, \qquad C_V = 4aVT^3 .
$$

- **The pressure depends only on $T$**, not on $V$: compressing radiation at constant temperature creates more photons, with the same density. (Compare the condensed Bose gas.)
- In a **reversible adiabatic** change, $S \propto VT^3$ is constant, so $T \propto V^{-1/3}$. As the universe expands, the radiation filling it cools in inverse proportion to its linear size.
- The **number of photons** is
  $$
  \frac NV = \frac{1}{\pi^2c^3}\int_0^\infty\frac{\omega^2\,d\omega}{e^{\beta\hbar\omega} - 1} = \frac{2\zeta(3)}{\pi^2}\left(\frac{k_BT}{\hbar c}\right)^3 \approx 2.03 \times 10^7\ T^3\ \text{m}^{-3}\text{K}^{-3},
  $$
  and the average photon energy is $U/N = \frac{\pi^4}{30\zeta(3)}k_BT = 2.70\,k_BT$. The entropy per photon is $3.60\,k_B$.

**The cosmic microwave background** is black-body radiation at $T = 2.725$ K, left over from the early universe. It has about 411 photons per cm$^3$, with an energy density of 0.26 eV/cm$^3$, and its spectrum peaks at a wavelength of about 1 mm. Its measured spectrum is the most precise black-body curve known.

## Explore

The demo plots Planck's law at any temperature from 300 K to 30 000 K, with the Rayleigh–Jeans and Wien approximations.

- At 300 K (room temperature) the radiation peaks near 10 µm, in the infrared: this is the thermal radiation that a thermal camera sees.
- A filament lamp runs at about 2800 K: most of its radiation is infrared, and only the short-wavelength tail falls in the visible band. Compare it with the Sun's curve.
- Find where the Rayleigh–Jeans law is good to 10%, and where the Wien law is.

<div class="eq-demo" data-demo="planck"></div>

## Exercises

1. Derive Wien's displacement law, and the peak of $u(\omega)$ at $\hbar\omega = 2.821\,k_BT$.
2. Show that the photon number density is $\frac{2\zeta(3)}{\pi^2}(k_BT/\hbar c)^3$, and that the mean energy per photon is $2.70\,k_BT$.
3. The Sun has radius $7.0 \times 10^8$ m and surface temperature 5800 K, and the Earth is $1.5 \times 10^{11}$ m away. Find the power per unit area reaching the Earth (the solar constant), and the temperature of a black sphere at the Earth's distance in equilibrium with sunlight.
4. Show that in a reversible adiabatic expansion of black-body radiation, $PV^{4/3}$ is constant.
5. Compare the radiation pressure with the gas pressure at the centre of the Sun, where $T = 1.5 \times 10^7$ K, $\rho = 1.5 \times 10^5$ kg/m$^3$ and the mean mass per particle is about $0.6\,m_p$.

<details markdown="1">
<summary>Answers</summary>

1. For $u_\lambda \propto x^5/(e^x - 1)$ with $x = hc/\lambda k_BT$: $d/dx$ gives $5(e^x - 1) = xe^x$, i.e. $x = 5(1 - e^{-x})$, $x = 4.965$. For $u(\omega) \propto x^3/(e^x - 1)$: $x = 3(1 - e^{-x})$, $x = 2.821$.
2. $\int_0^\infty x^2dx/(e^x - 1) = \Gamma(3)\zeta(3) = 2\zeta(3)$. The mean energy is $\frac{\pi^4/15}{2\zeta(3)}k_BT = 2.70\,k_BT$.
3. Power radiated $4\pi R_\odot^2\sigma T^4$, spread over $4\pi d^2$: $\sigma T^4(R_\odot/d)^2 \approx 1.4$ kW/m$^2$. A black sphere absorbs over $\pi r^2$ and emits over $4\pi r^2$: $T_{\text{eq}} = T_\odot\sqrt{R_\odot/2d} \approx 280$ K.
4. $S \propto VT^3$ constant gives $T \propto V^{-1/3}$, and $P \propto T^4 \propto V^{-4/3}$.
5. $P_{\text{rad}} = \frac13aT^4 \approx 1.3 \times 10^{13}$ Pa; $P_{\text{gas}} = \rho k_BT/0.6m_p \approx 3 \times 10^{16}$ Pa. Radiation pressure is less than 0.1% of the total; it matters only in much more massive stars.

</details>

<script src="{{ '/assets/js/demos-ensembles.js' | relative_url }}" defer></script>
