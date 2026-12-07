---
title: Boltzmann transport
layout: course-section
---

The Drude and Sommerfeld pictures give conductivity from a single relaxation time. The Boltzmann equation puts the same idea on firm ground, with a distribution function that depends on position, momentum and time, and it lets us treat electric fields, temperature gradients and magnetic fields together.

## The distribution function

Let $$f(\vec r, \vec p, t)$$ be the occupation of the state with momentum $$\vec p$$ near position $$\vec r$$. In equilibrium it is the Fermi–Dirac function $$f_0(\varepsilon)$$. When a field or gradient is applied, $$f$$ changes in three ways: by **drift** (particles move into or out of a region), by **acceleration** (forces change momenta) and by **collisions**.

$$\boxed{\;\frac{\partial f}{\partial t} + \vec v\cdot\nabla_{\vec r}f + \vec F\cdot\nabla_{\vec p}f = \left(\frac{\partial f}{\partial t}\right)_\text{coll}\;}$$

with $$\vec F = -e(\vec E + \vec v\times\vec B)$$ the force on an electron. Written as in the lecture, $$df/dt = -\vec v\cdot\nabla f - \vec F\cdot\nabla_pf + (\partial f/\partial t)_\text{coll}$$.

## The relaxation-time approximation

The collision term is complicated. Replace it by a single time $$\tau$$ over which the distribution returns to equilibrium:

$$\left(\frac{\partial f}{\partial t}\right)_\text{coll} = -\frac{f - f_0}{\tau}.$$

For a steady, uniform situation, to first order in the applied electric field the equation becomes

$$\vec F\cdot\nabla_{\vec p}f_0 = -\frac{f - f_0}{\tau} \;\Longrightarrow\; f = f_0 + e\tau\,\vec E\cdot\vec v\,\frac{\partial f_0}{\partial\varepsilon}.$$

The shift in $$f$$ is concentrated at the Fermi surface, where $$\partial f_0/\partial\varepsilon$$ is large. Only electrons near $$E_F$$ change their state.

## DC conductivity

The current density is $$\vec J = -e\int\vec v\,f\,\frac{2\,d^3p}{(2\pi\hbar)^3}$$. Substituting the first-order $$f$$ and using $$-\partial f_0/\partial\varepsilon \approx\delta(\varepsilon - E_F)$$:

$$\sigma = e^2\tau\int D(\varepsilon)\,\frac{v^2}{3}\left(-\frac{\partial f_0}{\partial\varepsilon}\right)d\varepsilon = \frac{e^2\tau}{3}\,v_F^2\,\frac{D(E_F)}{V}.$$

For free electrons, $$D(E_F)/V = 3n/2E_F$$ and $$E_F = mv_F^2/2$$, which gives the Drude result

$$\sigma = \frac{ne^2\tau}{m}$$

but now with $$\tau$$ understood as the relaxation time of electrons at the **Fermi surface** (the Drude model assumed all electrons contributed).

## Thermal conductivity and the Wiedemann–Franz law

A temperature gradient produces a heat current $$\vec J_Q = -\kappa\nabla T$$, with the same kind of calculation:

$$\kappa = \frac{\pi^2}{3}\frac{nk_B^2T\tau}{m}.$$

Dividing by $$\sigma$$ gives the **Wiedemann–Franz law**,

$$\boxed{\;\frac\kappa{\sigma T} = L = \frac{\pi^2}3\left(\frac{k_B}{e}\right)^2 = 2.44\times10^{-8}\ \text{W}\,\Omega\,\text{K}^{-2}\;}$$

The Lorenz number $$L$$ is universal, independent of material and $$\tau$$, because the same electrons carry charge and heat with the same relaxation time. Drude's classical calculation obtained a value of the right order only by two cancelling errors (see [the Sommerfeld model](../sommerfeld/)).

## Magnetoresistance and the Hall effect

For a field $$\vec B$$ the Lorentz force enters the equation. With one carrier type and constant $$\tau$$, the result reproduces the Drude–Hall values: a Hall coefficient $$R_H = -1/ne$$ and no magnetoresistance. For several bands or an anisotropic Fermi surface, $$\tau$$ varies over the surface, and the magnetoresistance becomes nonzero, a way to probe the Fermi surface.

![Shift of the Fermi sphere by an electric field in the Boltzmann picture](/assets/images/cmp/fermi-shift.svg)

**Demo:** *The displaced Fermi sphere: the distribution $$f(\vec p)$$ with and without an applied field, relaxation back to equilibrium after the field is switched off* (in preparation)

## Going deeper

*To be written: the full collision integral and detailed balance; energy-dependent relaxation times and thermoelectric effects (Seebeck, Peltier, Mott formula); the Onsager reciprocal relations; the H-theorem; the Boltzmann equation beyond relaxation time; hydrodynamic regimes of electron flow.*

## Exercises

1. In the relaxation-time approximation, how does the distribution evolve after the field is switched off? *(NET-type)*
2. A metal has $$\sigma = 6\times10^7\ \Omega^{-1}\text{m}^{-1}$$ at 300 K. Estimate its thermal conductivity from the Wiedemann–Franz law.
3. Why can the Wiedemann–Franz law fail at low temperatures?
4. Why does the shift of $$f$$ only involve electrons near the Fermi surface?

<details markdown="1"><summary>Answers</summary>

1. $$\partial(f - f_0)/\partial t = -(f - f_0)/\tau$$, so the deviation decays as $$e^{-t/\tau}$$.
2. $$\kappa = L\sigma T = 2.44\times10^{-8}\times6\times10^7\times300 = 440$$ W/mK.
3. Heat is also carried by phonons, and the electrons' relaxation times for charge and for heat differ at low $$T$$: heat current is relaxed by any collision, while charge current is not relaxed by small-angle scattering, so $$\tau_\kappa \ne \tau_\sigma$$ and $$L$$ changes.
4. The Pauli principle blocks deeper electrons: there are no empty states to scatter into, and the shift is proportional to $$-\partial f_0/\partial\varepsilon$$, which is sharply peaked at $$E_F$$.

</details>
