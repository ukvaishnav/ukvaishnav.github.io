---
title: "Dispersion and causality"
layout: course-section
---

The permittivity of a real medium depends on frequency. This section derives that dependence from simple models of matter, and then shows that two very general facts, that the response of a medium cannot precede its cause and that it is real in time, fix relations between its absorption and its refractive index that hold whatever the model.

## The Lorentz oscillator model of a dielectric

Model each atom as a classical electron of mass $$m$$ and charge $$-e$$ bound to the nucleus by a spring of natural frequency $$\omega_0$$, with a damping rate $$\gamma$$ (radiation and collisions). In an applied field $$\vec E e^{-i\omega t}$$ (taken uniform over the atom),

$$
m\big(\ddot{\vec x}+\gamma\dot{\vec x}+\omega_0^2\vec x\big)=-e\vec E e^{-i\omega t},
\qquad
\vec x=-\frac{e}{m}\frac{\vec E}{\omega_0^2-\omega^2-i\gamma\omega}\,e^{-i\omega t} .
$$

The dipole moment per atom is $$\vec p=-e\vec x$$. With $$N$$ atoms per unit volume, $$\vec P=N\vec p=\epsilon_0\chi\vec E$$ and $$\epsilon=1+\chi$$:

$$
\epsilon(\omega)=1+\frac{\omega_p^2}{\omega_0^2-\omega^2-i\gamma\omega},\qquad \omega_p^2=\frac{Ne^2}{\epsilon_0m}.
$$

If an atom has several resonances with **oscillator strengths** $$f_j$$ ($$\sum f_j=Z$$, the number of electrons), the sum is $$\epsilon=1+\frac{Ne^2}{\epsilon_0m}\sum_j\frac{f_j}{\omega_j^2-\omega^2-i\gamma_j\omega}$$. The quantum-mechanical result has the same form, with $$f_j$$ computed from dipole matrix elements. (For dense media the local field differs from the average field and $$\epsilon$$ is related to $$N\alpha$$ through the Clausius–Mossotti formula, which shifts the resonances.)

Taking real and imaginary parts, $$\epsilon=\epsilon'+i\epsilon''$$:

$$
\epsilon'=1+\omega_p^2\frac{\omega_0^2-\omega^2}{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2},\qquad
\epsilon''=\omega_p^2\frac{\gamma\omega}{(\omega_0^2-\omega^2)^2+\gamma^2\omega^2}.
$$

The limits are worth knowing: $$\epsilon(0)=1+\omega_p^2/\omega_0^2$$ (the static dielectric constant), and $$\epsilon\to1-\omega_p^2/\omega^2$$ for $$\omega\gg\omega_0$$ (the electrons behave as free: the plasma formula of the section on conductors and plasmas).

## Normal and anomalous dispersion, absorption

The refractive index $$n=\sqrt\epsilon=n_r+i\kappa$$ has a real part, which sets the phase velocity $$c/n_r$$, and an imaginary part $$\kappa$$, which makes the wave decay: with $$k=n\omega/c$$ the wave is $$e^{i(n_r\omega z/c-\omega t)}e^{-\kappa\omega z/c}$$, so the intensity falls as $$e^{-\alpha z}$$ with the **absorption coefficient**

$$
\alpha=\frac{2\omega\kappa}{c}\approx\frac{\omega\,\epsilon''}{n_rc}\quad(\kappa\ll n_r).
$$

Three regions:

- **Normal dispersion.** Away from resonance the absorption is small and $$n_r$$ rises with frequency: blue light is refracted more than red, which is why prisms and raindrops split white light into a spectrum.
- **Absorption line.** Near $$\omega_0$$, within a width of order $$\gamma$$, $$\epsilon''$$ is a Lorentzian peak with height $$\omega_p^2/(\gamma\omega_0)$$ at $$\omega=\omega_0$$, and $$\epsilon'$$ falls steeply with $$\omega$$: **anomalous dispersion** ($$dn_r/d\omega<0$$).
- **Reflecting band.** For small $$\gamma$$, $$\epsilon'<0$$ between $$\omega_0$$ and $$\sqrt{\omega_0^2+\omega_p^2}$$, where $$n$$ is nearly imaginary and the wave is almost totally reflected (the same mechanism as the plasma slab of the section on conductors and plasmas, and the origin of the **reststrahlen** bands of ionic crystals).

Above all the resonances the medium becomes transparent again and $$n_r<1$$; this is the situation for X-rays in matter. The phase velocity $$c/n_r$$ then exceeds $$c$$, with no inconsistency, since signals do not travel at the phase velocity (see the last part of this section).

## The Drude model of metals

For free electrons there is no restoring force, $$\omega_0=0$$, and $$\gamma=1/\tau$$ is the collision rate. The result is

$$
\epsilon(\omega)=1-\frac{\omega_p^2}{\omega(\omega+i\gamma)},\qquad
\sigma(\omega)=\frac{\sigma_0}{1-i\omega\tau},\quad\sigma_0=\frac{Ne^2\tau}{m},
$$

related by $$\epsilon=1+i\sigma/\epsilon_0\omega$$. Three regimes:

- $$\omega\tau\ll1$$: the conductor of the section on waves in conductors, $$\epsilon\approx i\sigma_0/\epsilon_0\omega$$, the wave is damped within a skin depth, and the reflectivity is close to $$1$$ (the Hagen–Rubens relation connects reflectivity and dc resistivity).
- $$\gamma\ll\omega<\omega_p$$: $$\epsilon\approx1-\omega_p^2/\omega^2<0$$, total reflection. This is why metals are shiny.
- $$\omega>\omega_p$$: $$\epsilon>0$$, the metal becomes transparent. For the alkali metals $$\hbar\omega_p\approx$$ 3–6 eV, in the ultraviolet (sodium $$\approx5.9$$ eV, $$\lambda\approx210$$ nm). Copper and gold appear coloured because bound electrons (interband transitions, which the Lorentz term describes) absorb blue light.

The collision time at room temperature is $$\tau\sim10^{-14}$$ s in good metals, so Drude behaviour holds up to the infrared and the low-frequency conductivity is real to a very good approximation.

## Causality and the Kramers–Kronig relations

Linear response, in the time domain, is $$\vec D(t)=\epsilon_0\big[\vec E(t)+\int_0^\infty G(\tau)\vec E(t-\tau)\,d\tau\big]$$. The integral runs over $$\tau\ge0$$ only: **the displacement now depends on the field at earlier times**, never later, which is causality. Fourier transforming,

$$
\epsilon(\omega)=1+\int_0^\infty G(\tau)\,e^{i\omega\tau}\,d\tau .
$$

Two consequences:

1. Since $$G(\tau)$$ is real, $$\epsilon(-\omega)=\epsilon^*(\omega)$$ for real $$\omega$$: $$\epsilon'$$ is even and $$\epsilon''$$ is odd in $$\omega$$.
2. Because the integral runs over positive $$\tau$$ and $$e^{i\omega\tau}$$ decays when $$\operatorname{Im}\omega>0$$, $$\epsilon(\omega)$$ is **analytic in the upper half of the complex $$\omega$$-plane**, and $$\epsilon\to1$$ as $$\vert\omega\vert\to\infty$$ (at high frequency the medium cannot respond).

Apply Cauchy's theorem to $$[\epsilon(\omega')-1]/(\omega'-\omega)$$ on a contour running along the real axis with a small semicircle above the pole at $$\omega'=\omega$$, closed in the upper half plane. The contribution of the arc at infinity vanishes, and the principal value and the half residue give

$$
\epsilon(\omega)-1=\frac1{i\pi}\,\mathcal P\!\!\int_{-\infty}^{\infty}\frac{\epsilon(\omega')-1}{\omega'-\omega}\,d\omega' .
$$

Take real and imaginary parts and use the symmetry of point 1 to restrict to positive frequencies:

$$
\epsilon'(\omega)-1=\frac2\pi\,\mathcal P\!\!\int_0^\infty\frac{\omega'\epsilon''(\omega')}{\omega'^2-\omega^2}\,d\omega',\qquad
\epsilon''(\omega)=-\frac{2\omega}{\pi}\,\mathcal P\!\!\int_0^\infty\frac{\epsilon'(\omega')-1}{\omega'^2-\omega^2}\,d\omega' .
$$

These are the **Kramers–Kronig relations**. They say that the real and imaginary parts of $$\epsilon$$ are not independent: if you know the absorption at all frequencies, you know the refractive index at all frequencies, and conversely. In particular a medium that has dispersion must have absorption somewhere, and a medium with absorption must have dispersion. Optical constants of materials are routinely measured as a reflectivity over a wide range and converted using these relations.

The same relations hold for any causal linear response function: susceptibilities in condensed matter, scattering amplitudes in particle physics, impedances in circuits.

## Sum rules

Apply the first Kramers–Kronig relation at $$\omega=0$$:

$$
\epsilon(0)-1=\frac2\pi\int_0^\infty\frac{\epsilon''(\omega')}{\omega'}\,d\omega' ,
$$

so the static dielectric constant is a weighted integral of the absorption. At large $$\omega$$ the first relation gives $$\epsilon'-1\to-\frac{2}{\pi\omega^2}\int_0^\infty\omega'\epsilon''(\omega')\,d\omega'$$, which must agree with the high-frequency behaviour $$-\omega_p^2/\omega^2$$ with $$\omega_p^2=Ne^2/\epsilon_0m$$ the plasma frequency of *all* the electrons. Equating them:

$$
\int_0^\infty\omega\,\epsilon''(\omega)\,d\omega=\frac{\pi}{2}\,\omega_p^2=\frac{\pi Ne^2}{2\epsilon_0m}.
$$

This is the **f-sum rule**: the total absorption strength, weighted by $$\omega$$, is fixed by the electron density alone, whatever the detailed structure of the resonances. It is exact (and survives quantum mechanics, where it is the Thomas–Reiche–Kuhn rule $$\sum f_j=Z$$), and it provides a check on measurements and models.

## Wave packets: group, signal and front velocities

A pulse $$\int a(\omega)e^{i(k(\omega)z-\omega t)}d\omega$$ centred at $$\omega_0$$ moves at the **group velocity**

$$
v_g=\frac{d\omega}{dk}=\frac{c}{n_r+\omega\,dn_r/d\omega},
$$

provided the dispersion is weak enough for the envelope not to change shape; the next correction makes the pulse spread by the second derivative $$d^2k/d\omega^2$$ (the group-velocity dispersion that limits optical fibres). In normal dispersion $$v_g<v_p$$. In the region of anomalous dispersion the denominator can become small or even negative, so $$v_g$$ can exceed $$c$$ or be negative. This does not violate relativity, because there the absorption is strong and the pulse is distorted so much that $$v_g$$ no longer describes the motion of anything that carries information: the peak of the output pulse is determined by the part of the input that precedes it.

What matters is the **front velocity**, the velocity of the discontinuity of a signal that switches on abruptly. A step has frequency components at arbitrarily high frequency, where $$\epsilon\to1$$ and the medium cannot respond, so the front moves at exactly $$c$$. Sommerfeld and Brillouin showed that the front is followed by a small **precursor** that is ahead of the main signal, and that the main signal travels at a **signal velocity** that is below $$c$$, and equal to the group velocity where this is well defined. Measurements of "superluminal" or "slow" light in media with narrow absorption or amplification lines, in which pulses are advanced or delayed by large amounts, are all consistent with this.

## Going deeper

- The Kramers–Kronig relations are consistent with relativistic causality in a precise sense: the analyticity in the upper half-plane is equivalent to $$G(\tau)=0$$ for $$\tau<0$$. Spatial dispersion ($$\epsilon$$ depending on $$\vec k$$ as well as $$\omega$$) gives the full causality constraint, that $$G(\tau,\vec x)=0$$ outside the light cone (Jackson §7.10).
- The relation between the refractive index of a dilute medium and the forward scattering amplitude of one atom, $$n=1+2\pi N f(0)/k^2$$, ties dispersion to the optical theorem (section on scattering and diffraction): $$\operatorname{Im}f(0)\propto\sigma_{\text{tot}}$$ is absorption plus scattering.
- Plasmon and polariton modes appear as zeros and poles of $$\epsilon(\omega,\vec k)$$: $$\epsilon=0$$ for longitudinal oscillations of the electron gas (the plasmon) and $$k^2c^2=\omega^2\epsilon$$ for transverse waves coupled to a resonance (the polariton).
- Negative-index media require $$\epsilon<0$$ and $$\mu<0$$ simultaneously, and then $$\vec k$$ and $$\vec S$$ are antiparallel. Both are resonant responses, with the frequency dependence just described.

## Exercises

1. For the Lorentz model, show that $$\epsilon''$$ has half width at half maximum $$\gamma/2$$ and height $$\omega_p^2/\gamma\omega_0$$ at $$\omega=\omega_0$$ if $$\gamma\ll\omega_0$$.
2. A weakly damped medium has $$\omega_p=0.5\,\omega_0$$. Find the frequency range of the reflecting band.
3. Estimate the plasma frequency and the cut-off wavelength of sodium, with $$N=2.5\times10^{28}\ \text{m}^{-3}$$, treating the conduction electrons as free.
4. Show that the sum rule $$\int_0^\infty\omega\epsilon''\,d\omega=\pi\omega_p^2/2$$ holds exactly for the single-oscillator Lorentz model by evaluating the large-$$\omega$$ limit of $$\epsilon'$$.
5. In a glass, $$n_r=1.52$$ at $$\lambda=600$$ nm, and $$dn_r/d\lambda=-0.040\ \mu\text{m}^{-1}$$. Find the group velocity.
6. A medium absorbs only in a narrow line at $$\omega_0$$. Describe the shape of $$\epsilon'(\omega)$$ near the line, and explain why $$\epsilon'>1$$ at frequencies far below it.

<details markdown="1">
<summary>Answers</summary>

1. $$\epsilon''=\omega_p^2\gamma\omega/[(\omega_0^2-\omega^2)^2+\gamma^2\omega^2]$$. At $$\omega_0$$ this is $$\omega_p^2/(\gamma\omega_0)$$. Near $$\omega_0$$, $$\omega_0^2-\omega^2\approx2\omega_0(\omega_0-\omega)$$, so $$\epsilon''\approx\dfrac{\omega_p^2}{4\omega_0}\dfrac{\gamma}{(\omega-\omega_0)^2+\gamma^2/4}$$, a Lorentzian whose half maximum is at $$\vert\omega-\omega_0\vert=\gamma/2$$.
2. $$\epsilon'<0$$ for $$\omega_0<\omega<\sqrt{\omega_0^2+\omega_p^2}=1.118\,\omega_0$$.
3. $$\omega_p=\sqrt{Ne^2/\epsilon_0m}=8.9\times10^{15}\ \text{s}^{-1}$$, so $$\hbar\omega_p=5.9$$ eV and $$\lambda=2\pi c/\omega_p=210$$ nm: the metal becomes transparent in the ultraviolet.
4. For $$\omega\gg\omega_0,\gamma$$ the model gives $$\epsilon'\to1-\omega_p^2/\omega^2$$. Comparing with the large-$$\omega$$ form $$\epsilon'-1\to-\frac{2}{\pi\omega^2}\int\omega'\epsilon''d\omega'$$ (from the first Kramers–Kronig relation) gives $$\int_0^\infty\omega\epsilon''d\omega=\pi\omega_p^2/2$$, independent of $$\omega_0$$ and $$\gamma$$.
5. $$\omega\,dn_r/d\omega=-\lambda\,dn_r/d\lambda=0.6\times0.040=0.024$$. So $$n_g=1.52+0.024=1.544$$ and $$v_g=c/1.544=0.648c$$.
6. Near the line $$\epsilon'$$ rises above its background as $$\omega\to\omega_0$$ from below, falls steeply through the line (anomalous dispersion) and returns to $$1$$ from below at high frequency. Far below the line, the first Kramers–Kronig relation gives $$\epsilon'(\omega)-1=\frac2\pi\int\frac{\omega'\epsilon''}{\omega'^2-\omega^2}d\omega'$$, whose integrand is positive when $$\epsilon''>0$$ and every contributing $$\omega'$$ exceeds $$\omega$$. So $$\epsilon'>1$$ below an absorption band: a transparent medium has $$n>1$$ at low frequencies.

</details>
