---
title: London theory and Ginzburg–Landau theory
layout: course-section
---

Two phenomenological theories explain the Meissner effect and fix the two length scales, $$\lambda$$ and $$\xi$$, that decide between Type I and Type II.

## The London equations

Take a fraction of the electrons, with density $$n_s$$, to be superconducting and to move without scattering. In an electric field $$\vec E$$,

$$m\frac{d\vec v_s}{dt} = -e\vec E.$$

The supercurrent is $$\vec J_s = -en_s\vec v_s$$, so

$$\frac{\partial\vec J_s}{\partial t} = \frac{n_se^2}{m}\vec E. \qquad\text{(first London equation)}$$

This describes perfect conduction: a steady current flows with $$\vec E = 0$$. Taking the curl and using Faraday's law $$\nabla\times\vec E = -\partial\vec B/\partial t$$:

$$\frac{\partial}{\partial t}\left(\nabla\times\vec J_s + \frac{n_se^2}{m}\vec B\right) = 0.$$

A perfect conductor would only say that the bracket is constant in time. The London brothers **imposed** that it is zero, which is what gives the Meissner effect:

$$\boxed{\;\nabla\times\vec J_s = -\frac{n_se^2}{m}\vec B\;} \qquad\text{(second London equation)}$$

## The penetration depth

Use Ampère's law $$\nabla\times\vec B = \mu_0\vec J_s$$ and take the curl of it:

$$\nabla\times(\nabla\times\vec B) = -\nabla^2\vec B = \mu_0\nabla\times\vec J_s = -\frac{\mu_0n_se^2}{m}\vec B,$$

so

$$\nabla^2\vec B = \frac1{\lambda_L^2}\vec B, \qquad \boxed{\;\lambda_L = \sqrt{\frac{m}{\mu_0n_se^2}}\;}$$

For a superconductor filling $$x > 0$$ with the field applied along $$z$$, the solution is

$$B(x) = B_0\,e^{-x/\lambda_L}.$$

The field decays exponentially inside, over a distance $$\lambda_L \sim 10^{-8}$$ m = 10–100 nm. Surface currents flow within this layer. Deep inside the sample $$B = 0$$.

The penetration depth depends on temperature, diverging at $$T_c$$ as $$n_s \to 0$$. The empirical form is $$\lambda(T) = \lambda(0)\,\big[1 - (T/T_c)^4\big]^{-1/2}$$.

## The Ginzburg–Landau theory

Ginzburg and Landau (1950) described superconductivity with a complex **order parameter**

$$\psi(\vec r) = \vert \psi\vert \,e^{i\phi}, \qquad \vert \psi\vert ^2 \propto n_s,$$

that is zero above $$T_c$$ and nonzero below. The free-energy density near $$T_c$$ is expanded in powers of $$\psi$$ (see [Landau theory](../landau-theory/)) and in its gradient, with the coupling to the vector potential $$\vec A$$ required by gauge invariance:

$$f = f_n + \alpha\vert \psi\vert ^2 + \frac\beta2\vert \psi\vert ^4 + \frac1{2m^*}\left\vert (-i\hbar\nabla - e^*\vec A)\psi\right\vert ^2 + \frac{B^2}{2\mu_0}.$$

Here $$\alpha = \alpha_0(T - T_c)$$ changes sign at $$T_c$$, $$\beta > 0$$, and $$e^* = 2e$$, $$m^* = 2m$$ are the charge and mass of a pair. Minimising $$f$$ with respect to $$\psi^*$$ and $$\vec A$$ gives the two GL equations.

**Uniform case.** For $$T < T_c$$ the minimum is at

$$\vert \psi_0\vert ^2 = -\frac\alpha\beta = \frac{\alpha_0(T_c - T)}\beta,$$

so the order parameter grows as $$(T_c - T)^{1/2}$$, the mean-field exponent.

### The two length scales

1. **Penetration depth.** Inserting $$\psi_0$$ into the current equation reproduces the London equation, with $$\lambda^2 = m^*/(\mu_0e^{*2}\vert \psi_0\vert ^2)$$.
2. **Coherence length.** A small spatial variation of $$\psi$$ around $$\psi_0$$ relaxes over

$$\xi(T) = \sqrt{\frac{\hbar^2}{2m^*\vert \alpha\vert }}.$$

This is the distance over which $$\vert \psi\vert $$ can change appreciably, and it sets the size of a vortex core. Both $$\lambda$$ and $$\xi$$ diverge as $$(T_c - T)^{-1/2}$$, but their ratio

$$\kappa = \frac\lambda\xi$$

is nearly independent of temperature. 

![Order parameter and magnetic field near a normal–superconducting boundary, for kappa small and large](/assets/images/cmp/lambda-xi.svg)

If $$\xi > \lambda$$ ($$\kappa$$ small), the boundary between normal and superconducting regions costs energy because the field is excluded over $$\lambda$$ but the condensate is suppressed over the larger distance $$\xi$$: **positive** surface energy, and the material is Type I. If $$\lambda > \xi$$ ($$\kappa$$ large), the surface energy is **negative**, so the system forms as many boundaries as possible (vortices). The critical value is

$$\kappa_c = \frac1{\sqrt2},$$

which gives the Type I/Type II criterion of the previous section.

### Flux quantisation

In a ring, the order parameter must be single-valued, so the phase $$\phi$$ changes by $$2\pi n$$ on going round. Deep inside the superconductor the supercurrent vanishes, which gives

$$\oint(\hbar\nabla\phi - e^*\vec A)\cdot d\vec l = 0 \;\Longrightarrow\; \Phi = n\frac{h}{e^*} = n\frac h{2e}.$$

The measured flux quantum $$\Phi_0 = h/2e$$, rather than $$h/e$$, was the first direct evidence for pairing.

**Demo:** *Penetration of the magnetic field into the surface for different $$\lambda$$; the profile of $$\psi$$ and $$B$$ across a vortex core* (in preparation)

## Going deeper

*To be written: the full GL equations and the surface energy calculation; the upper critical field from the linearised equation; the Abrikosov vortex lattice; the vortex interaction and the critical current; the derivation of GL from BCS (Gor'kov).*

## Exercises

1. A superconductor has $$n_s = 10^{28}\ \text{m}^{-3}$$. Estimate $$\lambda_L$$. *(Use $$m = 9.1\times10^{-31}$$ kg, $$e = 1.6\times10^{-19}$$ C.)*
2. A magnetic field of 0.1 T is applied at the surface of a superconductor with $$\lambda = 50$$ nm. At what depth has the field fallen to $$0.1/e$$ T?
3. A superconducting ring encloses a flux. What values can it take? *(NET)* (A) any value (B) integer multiples of $$h/e$$ (C) integer multiples of $$h/2e$$ (D) multiples of $$h/4e$$
4. Explain why the GL coherence length diverges as $$T \to T_c$$.

<details markdown="1"><summary>Answers</summary>

1. $$\lambda_L = \sqrt{m/\mu_0n_se^2} = \sqrt{\dfrac{9.1\times10^{-31}}{(4\pi\times10^{-7})(10^{28})(2.56\times10^{-38})}} = \sqrt{2.83\times10^{-15}} = 5.3\times10^{-8}$$ m, about 53 nm.
2. At $$x = \lambda = 50$$ nm.
3. **(C)**.
4. $$\xi^2 = \hbar^2/2m^*\vert \alpha\vert $$ and $$\vert \alpha\vert  = \alpha_0(T_c - T) \to 0$$. As the free-energy cost of $$\vert \psi\vert ^2$$ vanishes, the order parameter changes more and more easily, so fluctuations extend over a longer distance.

</details>
