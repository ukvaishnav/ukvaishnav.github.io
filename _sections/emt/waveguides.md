---
title: "Waveguides and cavities"
layout: course-section
---

A transmission line with two conductors carries a TEM wave at any frequency. A hollow metal pipe, or a pipe filled with dielectric, carries waves too, but only above a **cutoff frequency**, and the waves are no longer TEM. This section finds the modes of such guides and of closed cavities, and ends with the dielectric guide that underlies optical fibres.

## Boundary conditions at a perfect conductor

Inside a perfect conductor the fields vanish. The boundary conditions of the section on dielectrics then give, at the surface with outward normal $$\hat n$$ (pointing from the conductor into the guide),

$$
\hat n\times\vec E=0,\qquad \hat n\cdot\vec B=0,\qquad \hat n\cdot\vec E=\frac{\sigma}{\epsilon_0},\qquad \hat n\times\vec B=\mu_0\vec K .
$$

So the electric field is purely normal and the magnetic field purely tangential at the wall. The charge and current on the wall are whatever is needed to support the fields. Real walls have a skin depth $$\delta$$ (the section on waves in conductors and plasmas); the perfect-conductor modes are an excellent approximation if $$\delta$$ is much smaller than the guide, and the small losses can then be found by perturbation.

## TE, TM and TEM modes

Take a guide with a uniform cross-section and axis along $$z$$, and look for solutions

$$
\vec E(x,y,z,t)=\vec E(x,y)\,e^{i(kz-\omega t)},\qquad \vec B(x,y,z,t)=\vec B(x,y)\,e^{i(kz-\omega t)} .
$$

Maxwell's equations in the empty guide give the wave equation for each Cartesian component, and with $$\nabla^2=\nabla_t^2+\partial_z^2$$ this becomes

$$
\Big[\nabla_t^2+\gamma^2\Big]\begin{Bmatrix}E_z\\B_z\end{Bmatrix}=0,\qquad \gamma^2=\frac{\omega^2}{c^2}-k^2 .
$$

The transverse fields follow from the longitudinal ones:

$$
\vec E_t=\frac{i}{\gamma^2}\Big[k\,\nabla_tE_z-\omega\,\hat z\times\nabla_tB_z\Big],\qquad
\vec B_t=\frac{i}{\gamma^2}\Big[k\,\nabla_tB_z+\frac{\omega}{c^2}\,\hat z\times\nabla_tE_z\Big].
$$

So all the fields are known once $$E_z$$ and $$B_z$$ are. The two scalar problems decouple, and the modes divide into classes:

- **TM modes** ($$B_z=0$$): $$E_z$$ solves $$(\nabla_t^2+\gamma^2)E_z=0$$ with $$E_z=0$$ on the wall (Dirichlet condition).
- **TE modes** ($$E_z=0$$): $$B_z$$ solves the same equation with $$\partial B_z/\partial n=0$$ on the wall (Neumann condition).
- **TEM modes** ($$E_z=B_z=0$$): then $$\gamma=0$$, $$k=\omega/c$$, and $$\vec E_t$$ is the static field of the cross-section, which needs two separate conductors (the section on transmission lines).

Each condition gives a set of eigenvalues $$\gamma_\lambda^2$$ for the cross-section, and the dispersion relation of the mode is

$$
k=\frac1c\sqrt{\omega^2-\omega_\lambda^2},\qquad \omega_\lambda=c\,\gamma_\lambda .
$$

For $$\omega<\omega_\lambda$$ the wavenumber is imaginary and the field decays along the guide: the mode is **evanescent**, and no power is carried. The **cutoff frequency** $$\omega_\lambda$$ is the lowest frequency at which the mode propagates.

## Rectangular waveguide: modes and cutoff frequencies

For a rectangular guide $$0<x<a$$, $$0<y<b$$ the eigenfunctions are products of sines and cosines.

**TE$$_{mn}$$ modes.** With the Neumann condition,

$$
B_z=B_0\cos\frac{m\pi x}{a}\cos\frac{n\pi y}{b}\,e^{i(kz-\omega t)},\qquad
\gamma_{mn}^2=\Big(\frac{m\pi}{a}\Big)^2+\Big(\frac{n\pi}{b}\Big)^2,
$$

with $$m,n=0,1,2,\dots$$, not both zero.

**TM$$_{mn}$$ modes.** With the Dirichlet condition,

$$
E_z=E_0\sin\frac{m\pi x}{a}\sin\frac{n\pi y}{b}\,e^{i(kz-\omega t)},
$$

with the same $$\gamma_{mn}$$, but now $$m,n\ge1$$ (otherwise $$E_z\equiv0$$).

Take $$a>b$$. The lowest cutoff is that of TE$$_{10}$$, the **dominant mode**,

$$
f_{c,10}=\frac{c}{2a},
$$

and TE$$_{10}$$ is the only mode between $$c/2a$$ and the next cutoff, $$c/a$$ (TE$$_{20}$$) or $$c/2b$$ (TE$$_{01}$$), whichever is lower. Standard rectangular guides have $$b\approx a/2$$ so that this single-mode band covers an octave. Within it the field is simple. From the formulas for $$\vec E_t$$ and $$\vec B_t$$ with $$\gamma=\pi/a$$,

$$
B_z=B_0\cos\frac{\pi x}{a},\qquad
B_x=-\,\frac{ika}{\pi}B_0\sin\frac{\pi x}{a},\qquad
E_y=\frac{i\omega a}{\pi}B_0\sin\frac{\pi x}{a},
$$

all multiplied by $$e^{i(kz-\omega t)}$$, and no other components. The electric field is vertical, vanishes on the side walls and is largest in the middle. The time-averaged Poynting vector is along $$z$$,

$$
\langle S_z\rangle=\frac{\omega k\,a^2B_0^2}{2\mu_0\pi^2}\sin^2\frac{\pi x}{a},
\qquad
P=\int\langle S_z\rangle\,dx\,dy=\frac{\omega k\,a^3b\,B_0^2}{4\mu_0\pi^2}.
$$

The ratio of the transverse fields, $$E_y/H_x=-\mu_0\omega/k$$ (with $$H=B/\mu_0$$), defines the **wave impedance** of the mode, $$Z_{\text{TE}}=\mu_0\omega/k$$, which tends to $$\infty$$ at cutoff and to $$\sqrt{\mu_0/\epsilon_0}=377\ \Omega$$ far above it. For TM modes $$Z_{\text{TM}}=k/\omega\epsilon_0$$, which goes to zero at cutoff.

## Phase and group velocity in a guide

From $$\omega^2=\omega_\lambda^2+c^2k^2$$:

$$
v_p=\frac{\omega}{k}=\frac{c}{\sqrt{1-\omega_\lambda^2/\omega^2}}>c,\qquad
v_g=\frac{d\omega}{dk}=c\sqrt{1-\frac{\omega_\lambda^2}{\omega^2}}<c,\qquad
v_pv_g=c^2 .
$$

The phase velocity exceeds $$c$$, which is harmless: no signal travels at the phase velocity, and the energy and information travel at $$v_g$$. The wavelength along the guide is $$\lambda_g=2\pi/k=\lambda/\sqrt{1-\omega_\lambda^2/\omega^2}$$, longer than the free-space wavelength $$\lambda$$. Near cutoff $$v_g\to0$$: the wave is two plane waves bouncing back and forth across the guide almost at normal incidence, with very little progress along it. This picture gives the same result: a plane wave at angle $$\theta$$ to the axis has $$k=(\omega/c)\cos\theta$$, and the transverse standing wave requires $$(\omega/c)\sin\theta=\gamma_\lambda$$.

## Circular waveguides and Bessel functions

In a circular guide of radius $$R$$, the separation of $$(\nabla_t^2+\gamma^2)\psi=0$$ in polar coordinates gives

$$
\psi=J_m(\gamma\rho)\,e^{\pm im\phi},
$$

and the boundary conditions fix $$\gamma R$$:

- TM$$_{mn}$$: $$J_m(\gamma R)=0$$, so $$\gamma R=x_{mn}$$, the $$n$$th zero of $$J_m$$ (the first zeros are $$2.405,\ 3.832,\ 5.136$$ for $$m=0,1,2$$).
- TE$$_{mn}$$: $$J_m'(\gamma R)=0$$, so $$\gamma R=x'_{mn}$$, the $$n$$th zero of $$J_m'$$ (the first are $$3.832,\ 1.841,\ 3.054$$ for $$m=0,1,2$$).

The dominant mode is TE$$_{11}$$, with $$f_c=1.841\,c/2\pi R$$, followed by TM$$_{01}$$ at $$2.405\,c/2\pi R$$. The TE$$_{01}$$ mode, whose wall current is purely azimuthal, was once studied for long-distance communication because its loss falls with frequency; it is degenerate with TM$$_{11}$$ ($$x_{11}=x'_{01}=3.832$$), a complication.

## Resonant cavities and their Q

Close both ends of a rectangular guide with conducting plates at $$z=0$$ and $$z=d$$. The wave must be a standing wave in $$z$$, and the boundary conditions at the plates require $$k=p\pi/d$$ with $$p=0,1,2,\dots$$ The resonant frequencies are

$$
\omega_{mnp}=c\pi\sqrt{\Big(\frac ma\Big)^2+\Big(\frac nb\Big)^2+\Big(\frac pd\Big)^2}.
$$

For the TE$$_{mnp}$$ modes $$p\ge1$$, and for the TM$$_{mnp}$$ modes $$m,n\ge1$$. A cube of side $$L$$ has lowest frequency $$\omega=\sqrt2\,\pi c/L$$ (TE$$_{101}$$, or equivalently TM$$_{110}$$).

Real cavities lose energy in the walls. The **quality factor** is

$$
Q=\omega_0\,\frac{U}{P_{\text{loss}}},
$$

the stored energy divided by the energy lost per radian. The stored energy then decays as $$U(t)=U_0e^{-\omega_0t/Q}$$, so the resonance has a Lorentzian line shape of full width at half maximum $$\Delta\omega=\omega_0/Q$$ (compare the resonance curves of the section on AC circuits). The loss is the Joule heating in the skin depth: the surface current is $$\vec K=\hat n\times\vec H$$ and the power per unit area is $$\tfrac12R_s\vert K\vert^2$$ with $$R_s=1/\sigma\delta=\mu_c\omega\delta/2$$. Averaging over the surface, for a cavity of volume $$V$$ and surface $$S$$,

$$
Q\sim\frac{V}{S\,\delta}\times(\text{a number of order unity depending on the mode}) .
$$

For a copper cavity at $$10$$ GHz, $$\delta\approx0.66\ \mu$$m and $$V/S\sim$$ a few millimetres, so $$Q\sim10^4$$. Superconducting cavities, for particle accelerators, reach $$Q\sim10^{10}$$ or higher.

## Dielectric waveguides and optical fibres

Without metal walls a wave can be guided by **total internal reflection**. In the simplest example, a slab of index $$n_1$$ and thickness $$2a$$ between regions of index $$n_2<n_1$$, a ray at angle $$\theta$$ to the axis is trapped if $$\cos\theta>n_2/n_1$$. The transverse field is oscillating inside the slab and decaying exponentially outside (the evanescent wave of the section on waves in dielectrics), and the continuity of $$E_t$$ and $$H_t$$ at the faces gives a discrete set of modes. For each mode

$$
\frac{n_2\omega}{c}<k<\frac{n_1\omega}{c},
$$

and the number of modes grows with the frequency through the **V-number**

$$
V=\frac{\omega a}{c}\sqrt{n_1^2-n_2^2}=\frac{2\pi a}{\lambda}\,\text{NA},\qquad \text{NA}=\sqrt{n_1^2-n_2^2}.
$$

NA, the numerical aperture, is the sine of the largest angle (in air) at which light can enter and be trapped. A symmetric slab always has one mode, and a second mode appears when $$V=\pi/2$$. A circular step-index fibre of core radius $$a$$ is single-mode when $$V<2.405$$, the first zero of $$J_0$$. Single-mode fibres, with cores a few micrometres across, avoid the pulse broadening caused by the different group velocities of different modes (**modal dispersion**) and carry the world's data traffic; their remaining limits are material dispersion and absorption (the section on dispersion and causality).

## Going deeper

- The completeness and orthogonality of the TE and TM mode sets make it possible to expand any field in a guide, and to solve for excitation by a current source (an antenna probe in the guide) as a sum over modes (Jackson §8.12).
- Attenuation of a guided mode by wall losses follows from the power loss per unit length divided by the transmitted power, using the perfect-conductor fields (Jackson §8.5). The loss rises sharply near cutoff.
- Modes of a cavity with arbitrary shape come from the eigenvalue problem $$\nabla^2\vec E+(\omega/c)^2\vec E=0$$ with $$\hat n\times\vec E=0$$, and the small perturbation of the frequency by a small change of shape or a small dielectric sample is a standard measurement technique.
- In graded-index and photonic-crystal fibres the guiding is not by a sharp index step; the field equation resembles a Schrödinger equation with the index as a potential (Jackson §8.11).

## Exercises

1. A standard X-band guide has $$a=22.86$$ mm and $$b=10.16$$ mm. Find the cutoff frequency of TE$$_{10}$$, the single-mode band, and for a $$10$$ GHz wave the group velocity and the guide wavelength.
2. Show that $$v_pv_g=c^2$$ for any mode of any hollow guide, and that the cutoff wave is not a travelling wave but a standing wave across the guide.
3. Find the lowest resonant frequency of a cubical copper cavity of side $$3$$ cm.
4. A circular guide of radius $$1$$ cm. Find the cutoff frequency of the dominant mode and the next one.
5. A fibre has $$n_1=1.48$$ and $$n_2=1.46$$. Find the numerical aperture, and the largest core radius for single-mode operation at $$\lambda=1.55\ \mu$$m.
6. A cavity with $$Q=10^4$$ resonates at $$10$$ GHz. Find the width of the resonance and the time in which the stored energy falls by a factor of $$e$$.

<details markdown="1">
<summary>Answers</summary>

1. $$f_c=c/2a=6.56$$ GHz; TE$$_{20}$$ is at $$13.1$$ GHz and TE$$_{01}$$ at $$14.8$$ GHz, so the single-mode band is $$6.56$$–$$13.1$$ GHz. At $$10$$ GHz, $$\sqrt{1-(6.56/10)^2}=0.755$$, so $$v_g=0.755c$$, and $$\lambda_g=3.00\ \text{cm}/0.755=3.97$$ cm.
2. $$v_pv_g=\dfrac{\omega}{k}\cdot\dfrac{c^2k}{\omega}=c^2$$ from $$\omega^2=\omega_\lambda^2+c^2k^2$$. At cutoff $$k=0$$: the pattern does not move along $$z$$ and the transverse pattern is that of the standing wave.
3. $$f=\sqrt2\,c/2L=7.07$$ GHz.
4. $$f_c=1.841\,c/2\pi R=8.79$$ GHz (TE$$_{11}$$), then TM$$_{01}$$ at $$11.5$$ GHz ($$2.405c/2\pi R$$).
5. $$\text{NA}=\sqrt{1.48^2-1.46^2}=0.243$$. $$V<2.405$$ gives $$a<2.405\lambda/2\pi\,\text{NA}=2.45\ \mu$$m.
6. $$\Delta f=f_0/Q=1$$ MHz. The energy decays as $$e^{-\omega_0t/Q}$$, so $$t=Q/\omega_0=Q/2\pi f_0=0.16\ \mu$$s.

</details>
