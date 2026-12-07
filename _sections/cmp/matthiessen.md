---
title: Scattering and Matthiessen's rule
layout: course-section
---

The Drude and Sommerfeld models hide everything about collisions inside one number, the relaxation time $$\tau$$. In a real metal the electrons are scattered by two main things: the vibrating lattice (phonons) and static imperfections (impurities and defects). Matthiessen's rule tells us how to combine them.

## Adding scattering rates

The rate at which an electron is scattered is $$1/\tau$$. If there are several independent scattering mechanisms, their rates add:

$$\boxed{\;\frac{1}{\tau} = \frac{1}{\tau_\text{ph}} + \frac{1}{\tau_i}\;}$$

Here $$\tau_\text{ph}$$ is the average time between collisions with phonons, and $$\tau_i$$ that between collisions with impurities.

The reasoning: an electron travelling through a gas of phonons, with mean free path $$\lambda_\text{ph}$$, covers on average a distance $$\lambda_\text{ph}$$ between two collisions with phonons. The same argument applies to the impurities. The probability per unit time of a collision is the sum of the two.

## Resistivity

Since $$\rho = m/(ne^2\tau)$$, the rates convert directly into **Matthiessen's rule** for resistivity:

$$\rho_\text{tot} = \rho_L + \rho_i,$$

where $$\rho_L = m/(ne^2\tau_\text{ph})$$ comes from the lattice vibrations and $$\rho_i = m/(ne^2\tau_i)$$ from the impurities. The sum holds because the two scattering processes are independent.

![Resistivity of a metal versus temperature for a pure and an impure sample, with the same temperature-dependent part and different residual resistivities](/assets/images/cmp/matthiessen.svg)

## Temperature dependence

**Impurity scattering.** The number of impurities does not change with temperature, so the mean free path between impurities, $$\lambda_i \propto 1/n_i$$, is temperature independent. In the Sommerfeld model the relevant speed is $$v_F$$, also independent of temperature, so $$\tau_i = \lambda_i/v_F$$ and $$\rho_i$$ are **independent of temperature**. This gives the **residual resistivity** $$\rho(T\to0)$$.

**Phonon scattering.** The more phonons, the shorter the mean free path: $$\lambda_\text{ph} \propto 1/n_\text{ph}$$. The phonon number density is

$$n_\text{ph} \propto \int\frac{D(\omega)\,d\omega}{e^{\beta\hbar\omega} - 1} \propto T^3\int_0^{\theta_D/T}\frac{x^2\,dx}{e^x - 1}.$$

- *High temperature* ($$T \gg \theta_D$$): $$n_\text{ph} \propto T$$, so $$\lambda_\text{ph} \propto 1/T$$ and $$\rho_L \propto T$$: **resistivity rises linearly with temperature**, as observed.
- *Low temperature* ($$T \ll \theta_D$$): the integral tends to a constant and $$n_\text{ph} \propto T^3$$. This simple counting suggests $$\rho_L \propto T^3$$. (Real metals show a steeper $$T^5$$, see below.)

The result is

$$\rho(T) = \rho_0 + \rho_L(T).$$

Two samples of the same metal with different impurity concentrations have curves shifted vertically by a constant: $$\rho_\text{impure} - \rho_\text{pure} = \Delta\rho_0$$ at all temperatures. The ratio $$\rho(300\text{ K})/\rho(4\text{ K})$$, the **residual resistivity ratio**, is used as a measure of purity.

## Mean free path and relaxation time

In the Sommerfeld model, only electrons at the Fermi surface carry current, so

$$\tau = \frac{\lambda}{v_F}.$$

At high temperature $$\tau_\text{ph} \propto 1/T$$ and at low temperature it follows the (steeply rising) phonon mean free path; $$\tau_i$$ is independent of $$T$$.

## Going deeper

*To be written: why the low-temperature phonon resistivity goes as $$T^5$$ (Bloch–Grüneisen), because low-energy phonons can scatter an electron only through small angles and so are inefficient at relaxing the current; the full Bloch–Grüneisen formula; electron–electron scattering and the $$T^2$$ term; deviations from Matthiessen's rule; Kondo effect and resistance minima.*

## Exercises

1. A pure sample of a metal has $$\rho = 1.0\times10^{-10}\ \Omega$$m at 4 K and $$1.7\times10^{-8}\ \Omega$$m at 300 K. An impure sample has $$\rho(4\text{ K}) = 5\times10^{-9}\ \Omega$$m. Estimate its resistivity at 300 K using Matthiessen's rule.
2. State Matthiessen's rule in terms of the relaxation times and in terms of resistivities, and explain why these are equivalent.
3. Why is the residual resistivity independent of temperature?
4. A metal's resistivity falls from $$\rho_{300}$$ at room temperature to a small residual value at 4 K. What does the ratio tell us?

<details markdown="1"><summary>Answers</summary>

1. The lattice part is the same for both samples: $$\rho_L(300) \approx 1.7\times10^{-8} - 1.0\times10^{-10} = 1.69\times10^{-8}$$. The impure sample has $$\rho(300) = 5\times10^{-9} + 1.69\times10^{-8} \approx 2.2\times10^{-8}\ \Omega$$m.
2. $$1/\tau = 1/\tau_\text{ph} + 1/\tau_i$$ and $$\rho = \rho_L + \rho_i$$. Since $$\rho = m/(ne^2\tau)$$, the resistivity is proportional to the scattering rate, and rates add.
3. It is set by static impurities and defects whose density and the Fermi velocity do not change with $$T$$.
4. The residual resistivity ratio measures the purity: a large ratio means few impurities and defects.

</details>
