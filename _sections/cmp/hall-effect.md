---
title: The Hall effect
layout: course-section
---

Put a current-carrying conductor in a magnetic field and a voltage appears across it, perpendicular to both. This is the Hall effect, and it is the most direct way of finding out the sign and density of the charge carriers in a material.

## The setup

Take a rectangular slab of width $$w$$ (along $$y$$) and thickness $$t$$ (along $$z$$). A current $$I$$ flows along $$x$$, and a magnetic field $$B$$ is applied along $$z$$. The carriers have charge $$q$$ and drift with velocity $$\vec v_d$$ along $$x$$ (for $$q > 0$$, $$v_d$$ is along $$+x$$; for $$q < 0$$, along $$-x$$).

![Hall effect geometry: current along x, field along z, Hall field along y, with charge accumulating on the sides](/assets/images/cmp/hall-geometry.svg)

The magnetic force on a carrier is $$\vec F = q\vec v_d\times\vec B$$, along $$\pm y$$. Carriers pile up on one side of the slab until the electric field they produce, the **Hall field** $$E_H$$, balances the magnetic force:

$$qE_H = qv_dB \quad\Rightarrow\quad E_H = v_dB.$$

The magnetic force deflects positive and negative carriers toward the same side (the sign of $$q$$ and of $$v_d$$ both flip), but the charge that builds up there is opposite, so the sign of the **Hall voltage** reveals the sign of the carriers. The Hall voltage across the width is

$$V_H = E_Hw = v_dBw.$$

## The Hall coefficient

Define the **Hall coefficient** as

$$R_H = \frac{E_y}{J_xB_z},$$

the Hall field per unit current density and field. With $$J_x = nqv_d$$ and $$E_y = v_dB$$,

$$\boxed{\;R_H = \frac{1}{nq}\;}$$

In terms of measured quantities, $$J_x = I/(wt)$$ and $$E_y = V_H/w$$, so

$$R_H = \frac{V_Ht}{IB}.$$

A measurement of $$V_H$$, $$I$$, $$B$$ and $$t$$ gives $$n$$ directly. For electrons, $$q = -e$$ and $$R_H = -1/(ne)$$ is negative; for holes it is positive. This was a strong clue in the 1900s that some metals (Be, Zn, Al) conduct by holes, something Drude's model cannot explain; the explanation lies in band theory (see the section on [semiclassical dynamics](../semiclassical/)).

The Drude model also predicts no magnetoresistance: the Hall field exactly cancels the magnetic force, so the current flows straight, and the resistance does not change with $$B$$.

## Mobility and the Hall angle

The mobility $$\mu = v_d/E_x$$ and the conductivity $$\sigma = J_x/E_x = nq\mu$$ are related by

$$\mu = \sigma R_H \quad\text{(in magnitude)}.$$

The **Hall angle** $$\varphi$$, the angle between the total electric field and the current direction, satisfies $$\tan\varphi = E_H/E_x = \mu B$$.

## The conductivity and resistivity tensors

The Hall effect is one component of a more general statement. In a magnetic field the current is no longer parallel to $$\vec E$$, so Ohm's law becomes a matrix equation. We derive it from the Drude equation of motion and then see what each component means.

### Equation of motion

Take a uniform field $$\vec B = B\hat z$$ and an electric field $$\vec E = (E_x, E_y, E_z)$$ acting on electrons of charge $$-e$$ and mass $$m$$, with the Drude friction term $$-m\vec v/\tau$$ for collisions:

$$m\frac{d\vec v}{dt} = -e\left(\vec E + \vec v\times\vec B\right) - \frac{m\vec v}{\tau}.$$

In the steady state the left side is zero. With $$\vec v\times\vec B = (v_yB,\,-v_xB,\,0)$$ the components are

$$v_x = -\frac{e\tau}{m}E_x - \omega_c\tau\,v_y, \qquad v_y = -\frac{e\tau}{m}E_y + \omega_c\tau\,v_x, \qquad v_z = -\frac{e\tau}{m}E_z,$$

where

$$\omega_c = \frac{eB}{m}$$

is the **cyclotron frequency**. The dimensionless product $$\omega_c\tau$$ is the angle by which an electron's velocity turns, in radians, between two collisions. It is the parameter that controls everything below. Note that $$\omega_c\tau = \mu B$$, the same combination as in the Hall angle.

Multiplying by $$-ne$$ turns velocities into current densities $$\vec J = -ne\vec v$$. Let $$\sigma_0 = ne^2\tau/m$$ be the Drude conductivity at $$B = 0$$. Then

$$J_x = \sigma_0E_x - \omega_c\tau\,J_y, \qquad J_y = \sigma_0E_y + \omega_c\tau\,J_x, \qquad J_z = \sigma_0E_z.$$

The motion along $$\vec B$$ is unaffected: the Lorentz force has no $$z$$ component.

### The resistivity tensor

The equations above are already easy to solve for $$\vec E$$ in terms of $$\vec J$$:

$$E_x = \frac{1}{\sigma_0}J_x + \frac{\omega_c\tau}{\sigma_0}J_y, \qquad E_y = -\frac{\omega_c\tau}{\sigma_0}J_x + \frac{1}{\sigma_0}J_y.$$

In matrix form, $$\vec E = \hat\rho\,\vec J$$ with

$$\boxed{\;\hat\rho = \begin{pmatrix}\rho_{xx} & \rho_{xy} & 0\\ -\rho_{xy} & \rho_{xx} & 0\\ 0 & 0 & \rho_{xx}\end{pmatrix}, \qquad \rho_{xx} = \frac{m}{ne^2\tau}, \quad \rho_{xy} = \frac{B}{ne}\;}$$

This is the compact result of the Drude model:

- The diagonal element $$\rho_{xx}$$ is the same as without the field. A single-carrier Drude metal has **no magnetoresistance**: the longitudinal resistivity does not depend on $$B$$. (The Hall field exactly cancels the Lorentz force on the average electron, so the current flows straight.)
- The off-diagonal element $$\rho_{yx} = -\rho_{xy} = -B/ne$$ is the Hall resistivity. It does not contain $$\tau$$ at all, which is why the Hall effect measures the density $$n$$ and the sign of the carriers only. Comparing with the section above, $$\rho_{yx} = R_HB$$ with $$R_H = -1/ne$$.
- The tensor is **antisymmetric** in its off-diagonal part, $$\rho_{xy} = -\rho_{yx}$$, and it is odd in $$B$$: reversing the field flips the Hall term. This is a special case of the Onsager relation $$\rho_{ij}(B) = \rho_{ji}(-B)$$.

### The conductivity tensor

The conductivity tensor is the inverse, $$\vec J = \hat\sigma\vec E$$, $$\hat\sigma = \hat\rho^{-1}$$. For the $$2\times2$$ block $$\begin{pmatrix}a & b\\ -b & a\end{pmatrix}$$ the inverse is $$\frac1{a^2+b^2}\begin{pmatrix}a & -b\\ b & a\end{pmatrix}$$, so

$$\boxed{\;\sigma_{xx} = \sigma_{yy} = \frac{\sigma_0}{1 + (\omega_c\tau)^2}, \qquad \sigma_{xy} = -\sigma_{yx} = -\frac{\sigma_0\,\omega_c\tau}{1 + (\omega_c\tau)^2}, \qquad \sigma_{zz} = \sigma_0\;}$$

(the sign of $$\sigma_{xy}$$ is for electrons). The two tensors are different ways of describing the same physics, and one must be careful about which boundary conditions apply:

- Applying $$\vec E$$ and measuring $$\vec J$$ (as in a Corbino disc, where no Hall field can build up) measures $$\hat\sigma$$.
- Passing a fixed current along a bar and measuring voltages (the Hall bar, where $$J_y = 0$$) measures $$\hat\rho$$: $$\rho_{xx} = E_x/J_x$$ and $$\rho_{xy}$$ from $$E_y/J_x$$.

Note that $$\sigma_{xx} \neq 1/\rho_{xx}$$ once $$B \neq 0$$. This is a consequence of the matrix inversion, not a contradiction: $$\sigma_{xx} = \rho_{xx}/(\rho_{xx}^2 + \rho_{xy}^2)$$.

![Components of the conductivity and resistivity tensors versus the dimensionless field omega_c tau](/assets/images/cmp/tensor-components.svg)

### Limits

**Weak field**, $$\omega_c\tau \ll 1$$. The electron barely turns between collisions. $$\sigma_{xx}\approx\sigma_0\,[1 - (\omega_c\tau)^2]$$ and $$\sigma_{xy}\approx-\sigma_0\omega_c\tau$$. The Hall angle is small, $$\tan\varphi = \sigma_{yx}/\sigma_{xx} = \omega_c\tau$$.

**Strong field**, $$\omega_c\tau \gg 1$$. The electron completes many cyclotron orbits before it scatters. Then

$$\sigma_{xx}\to\frac{\sigma_0}{(\omega_c\tau)^2}\to0, \qquad \sigma_{xy}\to-\frac{\sigma_0}{\omega_c\tau} = -\frac{ne}{B}.$$

The current is almost perpendicular to $$\vec E$$, and $$\sigma_{xy}$$ is independent of the scattering time. This is the regime where the semiclassical picture of orbits works best and where quantum effects appear: in a two-dimensional gas with Landau levels, $$\sigma_{xx}$$ and $$\rho_{xx}$$ both vanish while $$\sigma_{xy}$$ is quantised (see the section on the [quantum Hall effect](../quantum-hall/)). The classical value $$\sigma_{xy} = -ne/B$$ is what the quantised plateaux $$\nu e^2/h$$ reduce to when $$\nu = nh/eB$$.

### A neat way to write it: circular components

Define $$J_\pm = J_x \pm iJ_y$$ and $$E_\pm = E_x \pm iE_y$$. The matrix equations decouple:

$$J_\pm = \frac{\sigma_0}{1 \mp i\,\omega_c\tau}\,E_\pm.$$

Each circular polarization has its own conductivity. The factor $$1/(1 - i\omega_c\tau)$$ is exactly the form of the AC Drude conductivity with $$\omega\to\omega\pm\omega_c$$: a static field in the presence of $$B$$ behaves like an oscillating one in the frame rotating with the electrons. With an AC field of frequency $$\omega$$, $$\sigma_\pm(\omega) = \sigma_0/[1 - i(\omega\mp\omega_c)\tau]$$ shows a resonance at $$\omega = \omega_c$$, which is **cyclotron resonance**, used to measure the effective mass.

### Several carrier types and magnetoresistance

If more than one type of carrier is present (electrons and holes, or several bands), the conductivity tensors **add**, $$\hat\sigma = \sum_i\hat\sigma_i$$, because the currents add at fixed $$\vec E$$. One then inverts the total tensor to get $$\hat\rho$$. The result for $$\rho_{xx}$$ then depends on $$B$$: **a positive transverse magnetoresistance** appears, which is zero only when all carriers have the same mobility. This is the origin of $$R_H$$ in the formula for two types of carriers given next, and the reason why magnetoresistance is a sensitive probe of Fermi-surface structure and carrier compensation. In a compensated semimetal ($$n = p$$) the resistivity can grow as $$B^2$$ without saturating.

## Two types of carriers

A semiconductor has both electrons (density $$n$$, mobility $$\mu_e$$) and holes (density $$p$$, mobility $$\mu_h$$, both taken positive). In steady state the Hall field must make the *net* transverse current vanish ($$J_y = 0$$), which now means the two carrier types are deflected by different amounts. Working this out gives

$$R_H = \frac{p\mu_h^2 - n\mu_e^2}{e\,(p\mu_h + n\mu_e)^2}.$$

For an intrinsic semiconductor, $$n = p$$, and

$$R_H = \frac{1}{ne}\,\frac{\mu_h - \mu_e}{\mu_h + \mu_e}.$$

The sign of $$R_H$$ tells you which carrier is more mobile. Since $$\mu_e > \mu_h$$ in most semiconductors, $$R_H$$ is negative even when the sample is intrinsic. (See the sections on [semiconductors](../intrinsic/).)

**Demo:** *Carriers in a Hall bar: a particle simulation with a slider for $$B$$ and a toggle for electron or hole carriers; watch the charge pile up and the Hall voltage saturate* (in preparation)

## Going deeper

*To be written: the derivation of the two-carrier Hall coefficient from the Drude equation with a magnetic field; cyclotron resonance and the cyclotron frequency $$\omega_c = eB/m$$; magnetoresistance in real metals and the role of open orbits; the quantum Hall effect (see the chapter on advanced topics).*

## Exercises

1. A copper strip of thickness 0.1 mm and width 1 mm, carrying 1 A, is placed in a field of 1 T perpendicular to the strip. Given $$R_H = -0.55\times10^{-10}\ \text{m}^3/\text{C}$$, find the Hall field and the Hall voltage.
2. On a sample of an n-type semiconductor, an electric field of 100 V/m is applied. The Hall coefficient is $$-0.0125\ \text{m}^3/\text{C}$$ and the mobility of the majority charge carriers is $$0.36\ \text{m}^2/\text{V·s}$$. Find the current density. (A) 188 (B) 1880 (C) 288 (D) 2880 A/m$$^2$$ *(NET)*
3. From the Hall coefficient in question 1, find the density of charge carriers in copper and the sign of the carriers.
4. In an intrinsic semiconductor, what must be true of the mobilities for the Hall voltage to vanish?
5. A metal has $$\omega_c\tau = 2$$. Find $$\sigma_{xx}$$, $$\sigma_{xy}$$ and the Hall angle in units of $$\sigma_0$$ (and $$\varphi$$).
6. Show that $$\rho_{xx}$$ is independent of $$B$$ for one carrier type, but $$\sigma_{xx}$$ is not. Why is there no contradiction?
7. Copper has $$\tau = 2.5\times10^{-14}$$ s. At what field is $$\omega_c\tau = 1$$? (Use $$e/m = 1.76\times10^{11}$$ C/kg.)

<details markdown="1"><summary>Answers</summary>

1. $$E_H = IR_HB/(wt) = (1)(0.55\times10^{-10})(1)/(10^{-3}\times10^{-4}) = 5.5\times10^{-4}$$ V/m. $$V_H = E_Hw = 5.5\times10^{-7}$$ V.
2. $$v_d = \mu E = 0.36\times100 = 36$$ m/s. $$J = nev_d = v_d/\lvert R_H\rvert = 36/0.0125 = 2880\ \text{A/m}^2$$. **(D)**
3. $$n = 1/(e\lvert R_H\rvert) = 1/(1.6\times10^{-19}\times0.55\times10^{-10}) \approx 1.1\times10^{29}\ \text{m}^{-3}$$. $$R_H < 0$$, so the carriers are electrons.
4. $$\mu_h = \mu_e$$, from the formula for the intrinsic case.
5. $$\sigma_{xx} = \sigma_0/(1+4) = 0.2\,\sigma_0$$, $$\lvert\sigma_{xy}\rvert = 2\sigma_0/5 = 0.4\,\sigma_0$$, and $$\tan\varphi = \sigma_{xy}/\sigma_{xx} = \omega_c\tau = 2$$, so $$\varphi = 63^\circ$$.
6. From the Drude solution $$\rho_{xx} = m/ne^2\tau$$ has no $$B$$. But $$\sigma_{xx} = \rho_{xx}/(\rho_{xx}^2+\rho_{xy}^2)$$ contains $$\rho_{xy}\propto B$$, so it falls with $$B$$. The two are components of inverse matrices: for $$B\ne0$$, $$\sigma_{xx}\ne1/\rho_{xx}$$.
7. $$B = 1/(\tau\,e/m) = 1/(2.5\times10^{-14}\times1.76\times10^{11}) = 227$$ T. In ordinary metals $$\omega_c\tau\ll1$$ at laboratory fields; clean samples at low temperature (long $$\tau$$) are needed to reach $$\omega_c\tau\gtrsim1$$.

</details>
