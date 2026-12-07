---
title: "Lagrangian formulation of electrodynamics"
layout: course-section
---

Maxwell's equations and the Lorentz force follow from a single **action principle**. This is not just an elegant repackaging: it makes the connection between symmetries and conservation laws precise (Noether's theorem), it is the starting point for quantization, and it shows what happens if the photon is given a mass. The notation is that of the section on the covariant formulation: metric $$(+,-,-,-)$$, $$A^\mu=(\phi/c,\vec A)$$, $$J^\mu=(c\rho,\vec J)$$, $$F^{\mu\nu}=\partial^\mu A^\nu-\partial^\nu A^\mu$$.

## Lagrangian and Hamiltonian of a charged particle

A free particle has the action $$S=-mc^2\int d\tau=-mc^2\int\sqrt{1-v^2/c^2}\,dt$$, so $$L_0=-mc^2/\gamma$$. A charge in the potentials $$(\phi,\vec A)$$ has the interaction $$-q\int A_\mu dx^\mu$$, so

$$
L=-\frac{mc^2}{\gamma}-q\phi+q\,\vec v\cdot\vec A .
$$

**Check.** The canonical momentum is $$\vec p_{\text{can}}=\partial L/\partial\vec v=\gamma m\vec v+q\vec A$$. The Euler–Lagrange equation $$\dfrac{d}{dt}\dfrac{\partial L}{\partial\vec v}=\dfrac{\partial L}{\partial\vec x}$$ is

$$
\frac{d}{dt}(\gamma m\vec v)+q\frac{\partial\vec A}{\partial t}+q(\vec v\cdot\nabla)\vec A=-q\nabla\phi+q\nabla(\vec v\cdot\vec A),
$$

and using $$\nabla(\vec v\cdot\vec A)-(\vec v\cdot\nabla)\vec A=\vec v\times(\nabla\times\vec A)$$ this becomes $$\dfrac{d(\gamma m\vec v)}{dt}=q(\vec E+\vec v\times\vec B)$$, the Lorentz force law, with $$\vec E=-\nabla\phi-\partial_t\vec A$$.

The **Hamiltonian** $$H=\vec p_{\text{can}}\cdot\vec v-L$$ is, in terms of the canonical momentum,

$$
H=\sqrt{c^2\big(\vec p_{\text{can}}-q\vec A\big)^2+m^2c^4}+q\phi\ \ \xrightarrow{\ v\ll c\ }\ \ mc^2+\frac{(\vec p_{\text{can}}-q\vec A)^2}{2m}+q\phi,
$$

the **minimal coupling** $$\vec p\to\vec p-q\vec A$$, $$H\to H-q\phi$$, which is what is used in quantum mechanics (Landau levels, the Aharonov–Bohm effect and the Zeeman effect all follow from it). Under a gauge transformation $$\vec A\to\vec A+\nabla\chi$$, $$\phi\to\phi-\partial_t\chi$$, the Lagrangian changes by a total derivative, $$L\to L+q\,d\chi/dt$$, so the equations of motion are unchanged. In covariant notation the particle's action is $$S=-mc\int ds-q\int A_\mu dx^\mu$$, with the invariance manifest.

## The Lagrangian density of the field

For the field, the dynamical variables are the four functions $$A^\mu(x)$$, and the action is the integral over spacetime of a **Lagrangian density** $$\mathcal L$$, a Lorentz scalar built from $$A^\mu$$ and $$\partial_\mu A^\nu$$ that is gauge-invariant. The simplest choice (up to a total divergence), quadratic in the fields so that Maxwell's equations are linear, is

$$
\mathcal L=-\frac{1}{4\mu_0}F_{\mu\nu}F^{\mu\nu}-J_\mu A^\mu .
$$

Since $$F_{\mu\nu}F^{\mu\nu}=2(B^2-E^2/c^2)$$ (the invariant of the section on the covariant formulation), the density is

$$
\mathcal L=\frac{\epsilon_0}{2}\big(E^2-c^2B^2\big)-\rho\phi+\vec J\cdot\vec A\ ,
$$

the energy density of the electric field minus that of the magnetic field, plus the interaction, with $$S=\int\mathcal L\,d^3x\,dt$$. The field-only part involves $$\vec E$$ and $$\vec B$$ and is a function of $$\partial_\mu A_\nu$$ only; it contains no time derivative of $$\phi$$ (see **canonical structure** below).

**Why this form.** Any local, Lorentz-invariant, gauge-invariant, parity-even scalar quadratic in the fields and containing at most first derivatives is a combination of $$F_{\mu\nu}F^{\mu\nu}$$ and (the parity-odd, total derivative) $$F_{\mu\nu}\tilde F^{\mu\nu}$$; the second does not affect the equations of motion, so the first is unique.

## Euler–Lagrange equations give Maxwell's equations

Vary the action with respect to $$A_\nu$$. The Euler–Lagrange equation for a field,

$$
\partial_\mu\frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)}-\frac{\partial\mathcal L}{\partial A_\nu}=0,
$$

needs the derivative of $$F_{\alpha\beta}F^{\alpha\beta}$$ with respect to $$\partial_\mu A_\nu$$. Since $$\delta(F_{\alpha\beta}F^{\alpha\beta})=2F^{\alpha\beta}\delta F_{\alpha\beta}=4F^{\mu\nu}\partial_\mu\delta A_\nu$$ (the antisymmetry of $$F$$ gives the factor $$2$$ again),

$$
\frac{\partial\mathcal L}{\partial(\partial_\mu A_\nu)}=-\frac1{\mu_0}F^{\mu\nu},\qquad\frac{\partial\mathcal L}{\partial A_\nu}=-J^\nu .
$$

Therefore

$$
\partial_\mu F^{\mu\nu}=\mu_0J^\nu ,
$$

which contains Gauss's law ($$\nu=0$$) and the Ampère–Maxwell law ($$\nu=i$$). The two other Maxwell equations (no monopoles, Faraday) are not the result of the variation: they are the **Bianchi identity** $$\partial_\mu\tilde F^{\mu\nu}=0$$, which is automatic because $$F=dA$$ is built from a potential. This is the sense in which the potentials are the fundamental variables.

The same variation also **requires** that the source be conserved: acting with $$\partial_\nu$$ on $$\partial_\mu F^{\mu\nu}=\mu_0J^\nu$$ gives $$\partial_\nu J^\nu=0$$ because $$F$$ is antisymmetric.

**Canonical structure.** The momentum conjugate to $$A_i$$ is $$\Pi^i=\partial\mathcal L/\partial\dot A_i=-\epsilon_0E^i$$ (up to sign convention for the index position), but the momentum conjugate to $$A_0$$ vanishes: $$\phi$$ is not a dynamical variable but a **Lagrange multiplier** that enforces Gauss's law, $$\nabla\cdot\vec E=\rho/\epsilon_0$$, as a constraint. This is why quantizing the electromagnetic field requires fixing the gauge (Coulomb gauge, which leaves the two transverse polarizations as the real degrees of freedom, or the Gupta–Bleuler method for covariant quantization).

## Noether's theorem and conserved quantities

**Noether's theorem**: to every continuous symmetry of the action there is a conserved current. Consider the translation $$x^\mu\to x^\mu+a^\mu$$. The canonical energy–momentum tensor is

$$
\Theta^{\mu\nu}=\frac{\partial\mathcal L}{\partial(\partial_\mu A_\lambda)}\,\partial^\nu A_\lambda-g^{\mu\nu}\mathcal L ,\qquad\partial_\mu\Theta^{\mu\nu}=0\ \ (\text{free field}).
$$

The component $$\Theta^{00}$$ is the energy density and $$\Theta^{0i}/c$$ is the momentum density, so that **conservation of energy and momentum follows from the invariance of the action under translations in time and space**. In the free field, this tensor is not symmetric and not gauge-invariant, but one may add a total divergence $$\partial_\lambda\big(F^{\mu\lambda}A^\nu/\mu_0\big)$$, which does not change the conserved charges, and obtain the symmetric, gauge-invariant **Maxwell stress tensor** $$T^{\mu\nu}$$ of the section on covariant formulation, with $$T^{00}=\tfrac12(\epsilon_0E^2+B^2/\mu_0)$$ and $$T^{0i}=S^i/c$$. The symmetrization is not merely cosmetic: the symmetric tensor is the one that couples to gravity, and it is the one for which angular momentum conservation takes the simple form.

Similarly, **Lorentz invariance** (rotations and boosts) gives the conserved angular momentum and the "centre of energy" theorem, and the invariance under the **global phase rotation** of a charged matter field (not present in pure electrodynamics, but in the coupled theory with a Schrödinger or Dirac field) gives the conserved electric charge.

**Example: Poynting's theorem.** With sources included the translation invariance in time gives $$\partial_\mu T^{\mu0}=-\vec J\cdot\vec E/c$$, i.e. $$\partial_tu+\nabla\cdot\vec S=-\vec J\cdot\vec E$$: the sources exchange energy with the field.

## Gauge invariance and charge conservation

Under $$A_\mu\to A_\mu+\partial_\mu\chi$$ the field strength is unchanged, and the interaction term changes by $$-J^\mu\partial_\mu\chi=-\partial_\mu(J^\mu\chi)+\chi\,\partial_\mu J^\mu$$. The first term is a surface term and does not affect the equations of motion; the action is therefore invariant under gauge transformations that vanish at infinity **if and only if** $$\partial_\mu J^\mu=0$$. Charge conservation and gauge invariance are two sides of the same fact.

The relation goes both ways (Noether's second theorem and its converse). If one starts from a charged field, for example a complex Schrödinger or Klein–Gordon field $$\psi$$, the global symmetry $$\psi\to e^{i\alpha}\psi$$ gives, via Noether's theorem, a conserved current $$J^\mu$$. Demanding that the symmetry hold **locally**, with $$\alpha=\alpha(x)$$, forces the introduction of a field $$A_\mu$$ with the covariant derivative $$D_\mu=\partial_\mu+iqA_\mu/\hbar$$ and transformation $$A_\mu\to A_\mu-(\hbar/q)\,\partial_\mu\alpha$$: electromagnetism is the **gauge field** of the local $$U(1)$$ symmetry. This is the paradigm generalized to the weak and strong interactions in the standard model.

## The Proca Lagrangian and a massive photon

What if the photon had a mass $$m_\gamma$$? The **Proca Lagrangian** adds a mass term,

$$
\mathcal L_{\text{Proca}}=-\frac1{4\mu_0}F_{\mu\nu}F^{\mu\nu}+\frac{1}{2\mu_0}\mu^2A_\mu A^\mu-J_\mu A^\mu,\qquad\mu=\frac{m_\gamma c}{\hbar}.
$$

The mass term breaks gauge invariance. The Euler–Lagrange equation is

$$
\partial_\mu F^{\mu\nu}+\mu^2A^\nu=\mu_0J^\nu .
$$

Acting with $$\partial_\nu$$ gives $$\mu^2\partial_\nu A^\nu=\mu_0\partial_\nu J^\nu=0$$ for conserved sources: the **Lorenz condition** $$\partial_\nu A^\nu=0$$ is now a consequence of the field equations, not a choice of gauge. Then

$$
\big(\Box+\mu^2\big)A^\nu=\mu_0J^\nu .
$$

**Consequences:**

- **Yukawa potential.** For a static point charge, $$(\nabla^2-\mu^2)\phi=-\rho/\epsilon_0$$ and $$\phi=\dfrac{q}{4\pi\epsilon_0}\dfrac{e^{-\mu r}}{r}$$: the Coulomb force is screened at the Compton wavelength $$1/\mu=\hbar/(m_\gamma c)$$. Experimental tests of Coulomb's law (Cavendish, Plimpton–Lawton) and of the Earth's magnetic field and Jupiter's magnetosphere give $$m_\gamma<10^{-18}$$ eV$$/c^2$$ or better.
- **Dispersion.** Plane waves obey $$\omega^2=c^2k^2+\mu^2c^2$$, with the group velocity $$v_g=c\sqrt{1-\mu^2c^2/\omega^2}<c$$, exactly like the plasma and waveguide cases (the "cutoff" is now the photon's rest energy). A **longitudinal** polarization also appears: there are three, not two, polarization states.
- **Magnetic fields.** The static magnetic field of a dipole falls exponentially, and the field of a long solenoid cannot extend over distances $$\gg1/\mu$$, which provides limits from planetary magnetic fields.
- **Meissner effect.** In a superconductor the photon acquires an effective mass through the Higgs mechanism: with $$\mu=1/\lambda_L$$ the Proca equation $$\nabla^2\vec B=\vec B/\lambda_L^2$$ is the London equation, and magnetic fields penetrate only a distance $$\lambda_L$$. This gives the simplest example of gauge symmetry breaking and mass generation, with the Lagrangian a model for the Anderson–Higgs mechanism of the electroweak theory.

## Going deeper

- **Hamiltonian field theory** and quantization: in the Coulomb gauge, with the radiation field $$\vec A_\perp$$ expanded into plane-wave modes $$\vec A=\sum_{\vec k,\lambda}(\ldots)$$, the Hamiltonian is a sum of harmonic oscillators, one for each mode and polarization, whose quantization yields photons (Jackson Ch. 12; Cohen-Tannoudji et al., *Photons and Atoms*).
- **Non-abelian generalization:** replacing $$U(1)$$ by $$SU(N)$$ gives the Yang–Mills Lagrangian $$-\tfrac14F^a_{\mu\nu}F^{a\mu\nu}$$ with $$F^a_{\mu\nu}=\partial_\mu A^a_\nu-\partial_\nu A^a_\mu+gf^{abc}A^b_\mu A^c_\nu$$; the self-interaction of the gauge field is new relative to electrodynamics.
- The **Chern–Simons** and $$\theta$$ terms $$\propto\vec E\cdot\vec B$$ are total derivatives that do not affect the classical equations but have topological effects, such as the response of topological insulators (the axion electrodynamics).
- **Dirac monopoles** and the quantization of charge $$qg=2\pi\hbar n$$ require a Lagrangian with a string, or patching of $$A_\mu$$ on a sphere (Jackson §6.12).

## Exercises

1. Derive the Hamiltonian $$H=\sqrt{c^2(\vec p-q\vec A)^2+m^2c^4}+q\phi$$ from $$L=-mc^2/\gamma-q\phi+q\vec v\cdot\vec A$$.
2. Show that $$-\tfrac1{4\mu_0}F_{\mu\nu}F^{\mu\nu}=\tfrac{\epsilon_0}2(E^2-c^2B^2)$$ and that the Euler–Lagrange equations of $$\mathcal L$$ with respect to $$\phi$$ give Gauss's law.
3. Under $$\vec A\to\vec A+\nabla\chi$$, $$\phi\to\phi-\partial_t\chi$$, by how much does $$L$$ of the particle change? Why does the equation of motion not change?
4. Solve $$(\nabla^2-\mu^2)\phi=-\rho/\epsilon_0$$ for a point charge, and find the force between two charges $$q_1,q_2$$ at distance $$r$$.
5. If the photon had mass $$m_\gamma=10^{-18}$$ eV$$/c^2$$, what is the range $$1/\mu$$? Compare with the Earth–Sun distance ($$1.5\times10^{11}$$ m).
6. Show that for the Proca equation with a conserved source, $$\partial_\nu A^\nu=0$$ follows without gauge fixing. How many polarization states does a massive photon have?

<details markdown="1">
<summary>Answers</summary>

1. $$\vec p=\gamma m\vec v+q\vec A$$, so $$\gamma m\vec v=\vec p-q\vec A$$ and $$\gamma mv=\vert\vec p-q\vec A\vert$$. Then $$H=\vec p\cdot\vec v-L=\gamma mv^2+q\vec A\cdot\vec v+mc^2/\gamma+q\phi-q\vec v\cdot\vec A=\gamma mc^2+q\phi$$ (using $$\gamma mv^2+mc^2/\gamma=\gamma mc^2$$). Finally $$\gamma^2m^2c^4=c^2(\gamma mv)^2+m^2c^4$$ gives the result.
2. $$F_{0i}F^{0i}$$ terms contribute $$-2E^2/c^2$$ and the spatial components $$F_{ij}F^{ij}=2B^2$$, so $$F_{\mu\nu}F^{\mu\nu}=2(B^2-E^2/c^2)$$ and $$-\tfrac1{4\mu_0}F_{\mu\nu}F^{\mu\nu}=\tfrac{1}{2\mu_0}(E^2/c^2-B^2)=\tfrac{\epsilon_0}{2}(E^2-c^2B^2)$$. Since $$\vec E=-\nabla\phi-\dot{\vec A}$$ and $$\phi$$ appears without time derivative, $$\partial_i(\partial\mathcal L/\partial\partial_i\phi)=\partial\mathcal L/\partial\phi$$ gives $$-\epsilon_0\nabla\cdot\vec E=-\rho$$, i.e. Gauss's law.
3. $$\Delta L=-q(\partial_t\chi)+q\vec v\cdot\nabla\chi=q\,d\chi/dt$$ (with the signs as defined: the $$-q\phi$$ term gives $$+q\partial_t\chi$$ and the $$\vec v\cdot\vec A$$ term gives $$q\vec v\cdot\nabla\chi$$), a total time derivative; it adds a boundary term to the action, which does not change the variational equations.
4. $$\phi=\dfrac{q}{4\pi\epsilon_0}\dfrac{e^{-\mu r}}{r}$$. The force is $$F=\dfrac{q_1q_2}{4\pi\epsilon_0}\,\dfrac{(1+\mu r)\,e^{-\mu r}}{r^2}$$ (repulsive for like charges), screened beyond $$1/\mu$$.
5. $$1/\mu=\hbar c/(m_\gamma c^2)=1.97\times10^{-7}\ \text{eV m}/10^{-18}\ \text{eV}=2\times10^{11}$$ m, about $$1.3$$ astronomical units, comparable to the Earth–Sun distance. Thus Coulomb-type fields over planetary scales constrain masses at this level.
6. Take $$\partial_\nu$$ of $$\partial_\mu F^{\mu\nu}+\mu^2A^\nu=\mu_0J^\nu$$: $$\partial_\nu\partial_\mu F^{\mu\nu}=0$$ by antisymmetry, so $$\mu^2\partial_\nu A^\nu=\mu_0\partial_\nu J^\nu=0$$. A massive photon has three polarization states (the three spatial components in its rest frame), versus two for the massless photon.

</details>
