---
title: The Drude model
layout: course-section
---

Within a few years of the discovery of the electron (1897), Drude proposed that metals conduct because their electrons behave like the molecules of a gas. The model is crude, but it gets Ohm's law right, and its failures point directly to the need for quantum mechanics.

## Assumptions

1. A metal is made of ions, each of which gives up a few loosely bound valence electrons.
2. These **conduction electrons** are free to roam over the metal. Between collisions they feel no force from the ions or from each other, unless an external field acts.
3. The electrons form a classical ideal gas, so kinetic theory applies.
4. Electrons suffer collisions that change their velocity abruptly. The probability that an electron collides in a short interval $$dt$$ is $$dt/\tau$$, where $$\tau$$ is the **relaxation time**.
5. After a collision the velocity is random, as set by the local temperature, and has no memory of the velocity before.

## The Drude equation

Let $$\vec p(t)$$ be the momentum of an electron. After a short time $$dt$$, it is unchanged with probability $$1 - dt/\tau$$ (no collision) and randomized, so that on average it contributes zero, otherwise. Averaged over electrons,

$$\vec p(t + dt) = \left(1 - \frac{dt}{\tau}\right)\vec p(t) \quad\Rightarrow\quad \frac{d\vec p}{dt} = -\frac{\vec p}{\tau}.$$

Without a field, momentum decays as $$p(t) = p(0)e^{-t/\tau}$$. With an external force, we have the **Drude equation** (also called Drude–Lorentz):

$$\boxed{\;\frac{d\vec p}{dt} = -\frac{\vec p}{\tau} + \vec f_\text{ext}\;}$$

with $$\vec f_\text{ext} = -e\vec E$$ for an electric field, or $$-e\vec v\times\vec B$$ for a magnetic field. The collision term acts like friction. Collisions with the vibrating lattice and its imperfections are what give rise to $$\tau$$ (see the section on [scattering and Matthiessen's rule](../matthiessen/)).

## Electrical conductivity

Apply a steady field $$\vec E$$. In steady state $$d\langle\vec p\rangle/dt = 0$$, so the average momentum satisfies $$\langle\vec p\rangle = -e\tau\vec E$$. The average velocity, the **drift velocity**, is

$$\vec v_d = -\frac{e\tau}{m}\vec E = -\mu\vec E, \qquad \mu = \frac{e\tau}{m},$$

with $$\mu$$ the **mobility**. Electrons drift opposite to $$\vec E$$, at a speed typically of a millimetre per second, far below the thermal speed.

To get the current, count the charge crossing an area $$A$$ in time $$t$$. The electrons within $$v_dt$$ of the area cross it, so the charge is $$n(Av_dt)(-e)$$, and

$$\vec J = -ne\,\vec v_d = \frac{ne^2\tau}{m}\vec E = \sigma\vec E.$$

This is **Ohm's law**, with the DC conductivity and resistivity

$$\boxed{\;\sigma = \frac{ne^2\tau}{m}, \qquad \rho = \frac1\sigma = \frac{m}{ne^2\tau}\;}$$

Since $$\sigma = ne\mu$$, mobility and conductivity are directly related.

## Relaxation time and mean free path

The relaxation time is the average time between collisions: the mean free path divided by the mean speed,

$$\tau = \frac{\lambda}{\bar v}.$$

For classical particles, $$\lambda = 1/(\sqrt2\,n\pi d^2)$$ for particles of diameter $$d$$ and density $$n$$, and $$\bar v \propto\sqrt T$$. So in the Drude model $$\tau \propto 1/\sqrt T$$ and $$\rho \propto \sqrt T$$.

## Thermal conductivity and the Wiedemann–Franz law

Kinetic theory for the heat carried by the electron gas gives $$\kappa = \tfrac13 C_V\bar v\lambda = \tfrac13 C_V\bar v^2\tau$$, where $$C_V$$ is the heat capacity per unit volume. For a classical gas, $$C_V = \tfrac32nk_B$$ and $$\bar v^2 = 3k_BT/m$$, so

$$\kappa = \frac{3nk_B^2T\tau}{2m}.$$

Dividing by $$\sigma = ne^2\tau/m$$, the unknown $$\tau$$ cancels:

$$\frac{\kappa}{\sigma T} = \frac32\left(\frac{k_B}{e}\right)^2 = 1.11\times10^{-8}\ \text{W}\,\Omega/\text{K}^2.$$

This is the **Lorenz number** and the **Wiedemann–Franz law**: $$\kappa/\sigma T$$ is the same for all metals. Experiment agrees with the constancy but gives about $$2.4\times10^{-8}$$. The Drude value is only half right, and it was right for the wrong reasons: Drude's heat capacity is too large by a factor of about 100, and its $$\bar v^2$$ too small by about the same factor (see below).

## Where the model fails

- **Heat capacity.** Classical equipartition gives $$\tfrac32k_B$$ per electron, an electronic heat capacity of $$\tfrac32R$$ added to the lattice $$3R$$. Measured values show no such contribution. The conduction electrons seem to be there but do not store heat.
- **Temperature dependence of resistivity.** $$\rho \propto \sqrt T$$ is predicted; the measured dependence is $$\rho \propto T$$ at room temperature.
- **Thermal conductivity.** $$\kappa \propto C_V\bar v\lambda \propto \sqrt T$$ is predicted for fixed $$\lambda$$; the observed $$\kappa/T$$ is nearly constant.
- **Hall effect.** Some metals (Be, Zn) show positive Hall coefficients, as if the carriers were positive (see the section on [the Hall effect](../hall-effect/)).
- **Mean free path.** Measured mean free paths at low temperature are hundreds of lattice spacings, not about one.

All these problems have the same root: electrons are fermions, and their quantum statistics, not Maxwell–Boltzmann statistics, determine how they respond. That is the content of the [Sommerfeld model](../sommerfeld/).

## Going deeper

*To be written: AC conductivity in the Drude model, $$\sigma(\omega) = \sigma_0/(1 - i\omega\tau)$$, and the plasma frequency (the section on dielectric response); microwave and optical properties of metals; the Drude weight and sum rule; Drude model for a gas with a magnetic field and cyclotron resonance.*

## Exercises

1. Write down the Drude equation of motion and solve it for an electron in a constant electric field starting from rest. How long until the momentum reaches 90% of its steady-state value?
2. Copper has $$n = 8.5\times10^{28}\ \text{m}^{-3}$$ and resistivity $$1.7\times10^{-8}\ \Omega\,$$m at room temperature. Find $$\tau$$ and the mobility.
3. A copper wire of radius 0.15 mm and length 0.5 m has a resistance of 0.12 $$\Omega$$ at 20 °C. If the thermal conductivity of copper at this temperature is 390 W/m·K, calculate the Lorenz number. (A) $$2.16\times10^{-8}$$ (B) $$2.26\times10^{-8}$$ (C) $$2.36\times10^{-8}$$ (D) $$2.56\times10^{-8}$$ W$$\Omega$$/K$$^2$$
4. Show that in the Drude model $$\kappa/\sigma T$$ does not depend on $$\tau$$.

<details markdown="1"><summary>Answers</summary>

1. $$\dot p = -p/\tau - eE$$ gives $$p(t) = -eE\tau\,(1 - e^{-t/\tau})$$. The momentum reaches 90% when $$e^{-t/\tau} = 0.1$$, i.e. $$t = \tau\ln10 \approx 2.3\tau$$.
2. $$\tau = m/(ne^2\rho) = 9.11\times10^{-31}/(8.5\times10^{28}\times(1.6\times10^{-19})^2\times1.7\times10^{-8}) \approx 2.5\times10^{-14}$$ s. $$\mu = e\tau/m \approx 4.4\times10^{-3}\ \text{m}^2/\text{V·s}$$.
3. $$A = \pi(0.15\times10^{-3})^2 = 7.07\times10^{-8}$$ m$$^2$$, $$\sigma = L/(RA) = 0.5/(0.12\times7.07\times10^{-8}) = 5.89\times10^7\ \Omega^{-1}\text{m}^{-1}$$, and $$\kappa/(\sigma T) = 390/(5.89\times10^7\times293) = 2.26\times10^{-8}$$. **(B)**
4. $$\kappa = \tfrac13C_V\bar v^2\tau$$ and $$\sigma = ne^2\tau/m$$: both are proportional to $$\tau$$, which cancels in the ratio.

</details>
