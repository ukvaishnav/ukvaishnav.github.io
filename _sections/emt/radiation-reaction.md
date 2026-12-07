---
title: "Radiation reaction"
layout: course-section
---

An accelerated charge radiates energy and momentum. Energy conservation then demands that the charge feel a force that takes this energy from it: the **radiation reaction** (or self-force). The problem is among the oldest unsolved ones in classical physics: the field of a point charge diverges at the charge, and the naive self-force gives an infinite mass and, once the infinity is absorbed, an equation of motion with unphysical solutions. This section derives the standard result, exposes the difficulties honestly, and shows what it implies for the line width of a radiating atom.

## Energy balance and the Abraham–Lorentz force

For non-relativistic motion the radiated power is Larmor's, $$P=\dfrac{q^2a^2}{6\pi\epsilon_0c^3}=m\tau\,a^2$$, where

$$
\tau\equiv\frac{q^2}{6\pi\epsilon_0mc^3}=\frac23\,\frac{r_e}{c}\quad(\text{electron: }\tau=6.3\times10^{-24}\ \text{s})
$$

is the time light takes to cross a distance of order the classical radius. Let the radiation reaction force $$\vec F_{\text{rad}}$$ be such that over a time interval $$t_1\to t_2$$ it removes the energy radiated. Demand

$$
\int_{t_1}^{t_2}\vec F_{\text{rad}}\cdot\vec v\,dt=-\int_{t_1}^{t_2}m\tau\,\vec a\cdot\vec a\,dt .
$$

Integrating the right side by parts, $$\int\vec a\cdot\vec a\,dt=[\vec a\cdot\vec v]-\int\dot{\vec a}\cdot\vec v\,dt$$, and requiring the boundary term to vanish (periodic motion, or $$\vec a=0$$ at both ends) gives

$$
\vec F_{\text{rad}}=m\tau\,\dot{\vec a}\ ,
$$

the **Abraham–Lorentz force**. The equation of motion with an external force is the **Abraham–Lorentz equation**,

$$
m\,\dot{\vec v}=\vec F_{\text{ext}}+m\tau\,\ddot{\vec v}.
$$

It is third order in time: the initial position and velocity are not enough, one also needs the initial acceleration. This is the source of all its pathologies, and the energy balance holds only on average: the charge may give back energy now, as the "acceleration energy" $$m\tau\,\vec a\cdot\vec v$$ stored in the near field, and radiate it later.

**Check: damped oscillator.** For a charge bound by a spring, $$m\ddot x=-m\omega_0^2x+m\tau\,\dddot x$$. For weak damping, $$\omega_0\tau\ll1$$, the third derivative is evaluated on the zeroth-order solution $$\dddot x\approx-\omega_0^2\dot x$$, giving $$\ddot x=-\omega_0^2x-\tau\omega_0^2\,\dot x$$: a damped oscillation with the decay rate of the **energy** $$\Gamma=\tau\omega_0^2$$ (so that $$x\propto e^{-\Gamma t/2}$$), in agreement with the Larmor loss $$\langle P\rangle=\Gamma\cdot E$$.

## Runaway solutions and pre-acceleration

With no external force, $$\dot{\vec a}=\vec a/\tau$$ has the solution $$\vec a(t)=\vec a_0\,e^{t/\tau}$$: a charge left alone accelerates itself exponentially, without bound, in a time $$\tau\sim10^{-23}$$ s. These **runaway solutions** are absurd, and are discarded by hand with the **asymptotic condition** $$\vec a(t)\to0$$ as $$t\to+\infty$$ for $$\vec F_{\text{ext}}\to0$$. Integrating the equation with this condition gives

$$
m\,\vec a(t)=\int_0^\infty e^{-s}\,\vec F_{\text{ext}}(t+\tau s)\,ds ,
$$

in which the acceleration at time $$t$$ depends on the **future** force: the particle begins to accelerate *before* the force is applied, over a time of order $$\tau$$. This is **pre-acceleration**. It is an acausal effect, but it occurs only at the time scale $$\tau\sim10^{-23}$$ s, where the classical theory has in any case ceased to apply, since the Compton time $$\hbar/mc^2\approx1.3\times10^{-21}$$ s is much longer, and a quantum treatment is required. For all time scales much longer than $$\tau$$, the effect is invisible.

Example: a force pulse at $$t=0$$, $$\vec F=\vec F_0\,\delta(t)\,$$ (impulse $$\vec p_0$$). The solution gives $$\vec a=\dfrac{\vec p_0}{m\tau}e^{t/\tau}$$ for $$t<0$$ (the pre-acceleration) and $$\vec a=0$$ for $$t>0$$; the total velocity change is $$\vec p_0/m$$, as it should be.

## The electromagnetic self-energy and mass

The force on a charge from its own field can be computed for an extended model, a uniformly charged shell of radius $$R$$. For slow motion the self-force is a series,

$$
\vec F_{\text{self}}=-\frac{4}{3}\,\frac{U_{\text{es}}}{c^2}\,\dot{\vec v}+\frac{q^2}{6\pi\epsilon_0c^3}\,\ddot{\vec v}+O(R)\ ,\qquad U_{\text{es}}=\frac{q^2}{8\pi\epsilon_0R} .
$$

The first term is proportional to the acceleration and is an **electromagnetic mass**: $$\delta m=\dfrac43\dfrac{U_{\text{es}}}{c^2}$$, which diverges as $$R\to0$$. The second is the Abraham–Lorentz term, independent of $$R$$. The quantity $$\delta m$$ must be added to the bare (mechanical) mass to give the observed mass, $$m=m_0+\delta m$$, which is the first example of **mass renormalization**.

The factor $$4/3$$ is the famous "$$4/3$$ problem": the momentum of the Coulomb field of a moving charge is $$\tfrac43U/(c^2)\,v$$, while the energy is $$U$$, so the field does not transform as a four-vector. The reason is that the static charge is not in equilibrium on its own: the Coulomb repulsion of its parts would blow it apart, and the **Poincaré stresses** holding it together contribute a $$-\tfrac13U/c^2$$ correction, which restores $$m=U/c^2$$ in the full theory (Jackson §16.3–16.4). The classical electron radius $$r_e$$ is the radius at which $$U_{\text{es}}\sim mc^2$$, i.e. where the electromagnetic mass would be the entire mass: below it the classical model cannot make sense, and quantum electrodynamics gives the finite renormalization only logarithmically divergent.

## Line width of a radiating oscillator

A classical atom (a charge on a spring of frequency $$\omega_0$$) is damped by radiation reaction with the energy decay rate $$\Gamma=\tau\omega_0^2=\dfrac{q^2\omega_0^2}{6\pi\epsilon_0mc^3}$$. The amplitude falls as $$e^{-\Gamma t/2}\cos\omega_0t$$, and its Fourier transform is a **Lorentzian**,

$$
\vert\tilde x(\omega)\vert^2\propto\frac{1}{(\omega-\omega_0)^2+(\Gamma/2)^2}\ ,
$$

with full width at half maximum $$\Delta\omega=\Gamma$$: the **natural line width**. For visible light, $$\lambda=500$$ nm ($$\omega_0=3.8\times10^{15}$$ s$$^{-1}$$), $$\Gamma=\tau\omega_0^2=6.3\times10^{-24}\times1.4\times10^{31}\approx9\times10^{7}$$ s$$^{-1}$$, i.e. a lifetime $$1/\Gamma\approx11$$ ns, remarkably close to the measured lifetimes of strong atomic transitions ($$\sim10$$ ns). The relative width $$\Gamma/\omega_0=\tau\omega_0=2.4\times10^{-8}$$ is very small, which justifies the perturbative treatment.

**Scattering near resonance.** When a wave drives the damped oscillator, the radiation reaction regularizes the resonance of the Thomson scattering cross-section. The total cross-section is

$$
\sigma(\omega)=\sigma_T\,\frac{\omega^4}{(\omega_0^2-\omega^2)^2+(\tau\omega^3)^2},
$$

and in the neighbourhood of the resonance this becomes the Breit–Wigner (Lorentzian) form with the peak value $$\sigma_{\max}=\dfrac{6\pi}{k^2}=\dfrac{3\lambda^2}{2\pi}$$ (this is the largest scattering cross-section a dipole oscillator can have, of the order of $$\lambda^2$$ and enormously larger than the geometric size of an atom; Exercise 4). The sum rule for the oscillator strengths of the section on dispersion applies with the same $$\Gamma$$.

## The Landau–Lifshitz form

The Abraham–Lorentz equation can be generalized to relativistic motion. The covariant form is the **Abraham–Lorentz–Dirac equation**,

$$
m\frac{du^\mu}{d\tau_p}=qF^{\mu\nu}_{\text{ext}}u_\nu+m\tau\Big(\frac{d^2u^\mu}{d\tau_p^2}+\frac{u^\mu}{c^2}\,\frac{du^\nu}{d\tau_p}\frac{du_\nu}{d\tau_p}\Big),
$$

where $$\tau_p$$ is the proper time. The last term, proportional to $$u^\mu$$, is added so that $$u_\mu\,du^\mu/d\tau_p=0$$ is preserved (it is the **Larmor emission of four-momentum**, $$\propto P\,u^\mu/c^2$$). It still has the runaway and pre-acceleration problems.

**Landau and Lifshitz** observed that the radiation reaction is always small compared to the external force, so one may substitute the zeroth-order equation of motion $$m\,du^\mu/d\tau_p=qF^{\mu\nu}u_\nu$$ into the radiation terms. The result is a **second-order** equation (no runaways, no pre-acceleration) whose reaction terms involve only the external field and its first derivative; it agrees with the Abraham–Lorentz–Dirac equation for all solutions that are not runaways, to the accuracy at which the classical theory is valid.

In a pure magnetic field $$B$$ the leading reaction is simply the loss of the synchrotron power of the previous section, $$P=\dfrac{e^4B^2\gamma^2\beta^2}{6\pi\epsilon_0m^2c}$$, so the orbit **spirals inwards**. With $$E=\gamma mc^2$$ this is $$d\gamma/dt=-\gamma^2/t_0$$, whose solution is

$$
\gamma(t)=\frac{\gamma_0}{1+\gamma_0t/t_0},\qquad t_0=\frac{6\pi\epsilon_0m^3c^3}{e^4B^2}=5.2\ \text{s}\ \ (B=1\ \text{T}),
$$

so the energy halves in the time $$t_0/\gamma_0$$: $$2.6$$ ms for a $$1$$ GeV electron in $$1$$ T. The radiation damping of the transverse oscillations of an electron beam in a storage ring is the same effect, and it is how the beam is cooled.

In a **laser field** at extreme intensities ($$10^{22}$$ W cm$$^{-2}$$ and beyond), the radiation reaction becomes comparable to the Lorentz force for electrons, and the Landau–Lifshitz equation is used for modelling the next generation of laser–plasma experiments.

## Going deeper

- The **Dirac** derivation (1938) obtains the Abraham–Lorentz–Dirac equation from the conservation of energy and momentum through a small tube around the world line of the point charge, with mass renormalization absorbing the divergence; Rohrlich's book and Jackson Ch. 16 present the details.
- The **Wheeler–Feynman absorber theory** removes the self-field altogether: charges interact through half-retarded plus half-advanced fields, and the reaction force arises from the response of the absorbing universe. It accounts for the pre-acceleration as a feature of a time-symmetric theory.
- The quantum theory resolves the issue at the length of the Compton wavelength; the classical radiation reaction is the leading correction in $$\hbar$$, with the Lamb shift and spontaneous emission as the quantum analogues of the electromagnetic mass and the radiative damping.
- A nonlinear **Hertz vector** and **Green's function** treatment of the radiation reaction in dispersive media, and the self-force in curved spacetime (the **Mino–Sasaki–Quinn–Wald** equation for gravitational radiation from a small mass), have the same structure.

## Exercises

1. Show that the Abraham–Lorentz force $$m\tau\dot{\vec a}$$ is consistent with the power $$-m\tau a^2$$ for sinusoidal motion, and find the average power removed from a charge moving as $$x=x_0\cos\omega t$$.
2. A free charge is given an impulse $$p_0$$ at $$t=0$$. Using the asymptotic condition, find $$v(t)$$ for all $$t$$.
3. Compute $$\Gamma$$ and the lifetime of an electron oscillator at $$\lambda=100$$ nm and at $$\lambda=1$$ cm.
4. Show that the peak cross-section of a lossless dipole resonance (radiative damping only) is $$6\pi/k^2$$.
5. Estimate the radius of an electron for which the electromagnetic energy equals $$mc^2$$, and compare with the radius at which the Abraham–Lorentz time $$\tau$$ equals the light travel time.
6. A $$1$$ GeV electron moves perpendicularly to a field $$B=1$$ T. Estimate its energy loss time from the formula for $$dE/dt$$ above and compare with the orbital period.

<details markdown="1">
<summary>Answers</summary>

1. For $$x=x_0\cos\omega t$$, $$\vec a=-\omega^2x_0\cos\omega t$$, $$\dot a=\omega^3x_0\sin\omega t$$, $$F_{\text{rad}}=m\tau\omega^3x_0\sin\omega t$$; the velocity is $$v=-\omega x_0\sin\omega t$$, so $$F_{\text{rad}}v=-m\tau\omega^4x_0^2\sin^2\omega t$$ with average $$-\tfrac12m\tau\omega^4x_0^2$$. The Larmor power is $$m\tau\langle a^2\rangle=\tfrac12m\tau\omega^4x_0^2$$. They agree.
2. Writing $$\ddot v=\dot v/\tau-F/(m\tau)$$, the solution with no runaway is $$v(t)=\dfrac{p_0}{m}\,e^{t/\tau}$$ for $$t<0$$ and $$v=p_0/m$$ for $$t>0$$ (starting from rest in the remote past; pre-acceleration over a time $$\tau$$).
3. $$\Gamma=\tau\omega_0^2$$ with $$\tau=6.3\times10^{-24}$$ s. At $$100$$ nm, $$\omega_0=1.9\times10^{16}$$: $$\Gamma=2.2\times10^{9}$$ s$$^{-1}$$, lifetime $$0.45$$ ns. At $$1$$ cm, $$\omega_0=1.9\times10^{11}$$: $$\Gamma=2.2\times10^{-1}$$ s$$^{-1}$$, lifetime about $$4.5$$ s. The decay rate rises as $$\omega_0^2$$ (the quantum dipole rate rises as $$\omega^3$$ for a fixed matrix element).
4. At resonance with only radiative damping $$\Gamma=\tau\omega_0^2$$ the dipole amplitude is $$p_0=e^2E_0/(m\Gamma\omega_0)$$, and with $$e^2/m=6\pi\epsilon_0c^3\tau$$ this is $$p_0=6\pi\epsilon_0E_0/k^3$$. The mean scattered power is $$ck^4p_0^2/(12\pi\epsilon_0)=3\pi\epsilon_0cE_0^2/k^2$$, and dividing by $$I=\tfrac12\epsilon_0cE_0^2$$ gives $$\sigma=6\pi/k^2$$.
5. $$U_{\text{es}}=q^2/(8\pi\epsilon_0R)=mc^2$$ gives $$R=r_e/2=1.4\times10^{-15}$$ m. $$c\tau=\tfrac23r_e=1.9\times10^{-15}$$ m is the same order: both mark the scale at which the classical point-charge model fails (the Compton wavelength is $$137$$ times larger).
6. $$\gamma=1957$$ and $$t_0=5.2$$ s, so the energy halves in $$t_0/\gamma=2.6$$ ms. Check: the orbit radius is $$\rho=p/(eB)=3.3$$ m, the loss per turn is $$88.5\ \text{keV}/3.3=27$$ keV ($$2.7\times10^{-5}$$ of the energy), and the period is $$2\pi\rho/c=69$$ ns, giving a loss time of $$69\ \text{ns}/2.7\times10^{-5}\approx2.6$$ ms (about $$4\times10^4$$ turns).

</details>
