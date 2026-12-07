---
title: Landau theory of phase transitions
layout: course-section
---

Phase transitions in very different systems (magnets, superconductors, liquid crystals) share common features. Landau's theory (1937) captures them with a free-energy expansion in an **order parameter**.

## Order parameter and symmetry

The **order parameter** $$\eta$$ is a quantity that is zero in the disordered (high-temperature) phase and nonzero in the ordered phase. Examples:

| System | Order parameter |
|---|---|
| Ferromagnet | magnetisation $$\vec M$$ |
| Antiferromagnet | staggered magnetisation |
| Liquid–gas | density difference |
| Ferroelectric | polarization $$\vec P$$ |
| Superconductor | complex $$\psi$$ (the gap) |

A transition is usually accompanied by a **broken symmetry**: the high-temperature phase has more symmetry (spins point in all directions equally) than the ordered one (spins pick a direction).

## The free-energy expansion

Close to the transition $$\eta$$ is small, and the free energy can be expanded:

$$F(\eta) = F_0 + a\,\eta^2 + b\,\eta^4 + \dots - h\eta, \qquad a = a_0(T - T_c),\quad b > 0.$$

Only even powers appear for a system with $$\eta \to -\eta$$ symmetry (the Ising ferromagnet, for example) in zero field $$h$$. The coefficient $$a$$ changes sign at $$T_c$$, the only assumption about the temperature dependence.

![The Landau free energy as a function of the order parameter for T above, at and below Tc](/assets/images/cmp/landau-free-energy.svg)

**Above $$T_c$$** ($$a > 0$$), $$F$$ has a single minimum at $$\eta = 0$$: disordered.

**Below $$T_c$$** ($$a < 0$$), $$\eta = 0$$ becomes a maximum, and two degenerate minima appear at

$$\frac{\partial F}{\partial\eta} = 2a\eta + 4b\eta^3 = 0 \;\Longrightarrow\; \boxed{\;\eta_0 = \pm\sqrt{\frac{-a}{2b}} = \pm\sqrt{\frac{a_0}{2b}}\,(T_c - T)^{1/2}\;}$$

The system picks one of the two (**spontaneous symmetry breaking**). The order parameter grows continuously from zero, with critical exponent $$\beta = 1/2$$.

## Thermodynamic consequences

**Free energy and entropy.** At the minimum, $$F = F_0 - a^2/4b$$ for $$T < T_c$$. The entropy $$S = -\partial F/\partial T$$ is continuous at $$T_c$$, but its slope is not, so the specific heat has a **jump**

$$\Delta C = \frac{a_0^2T_c}{2b}.$$

This is a second-order (continuous) transition: no latent heat. The jump in the superconducting specific heat has this origin (see [phenomenology](../sc-phenomenology/)).

**Susceptibility.** With a conjugate field $$h$$ (a magnetic field acting on $$M$$), minimising $$F$$ gives $$2a\eta + 4b\eta^3 = h$$. For small $$\eta$$,

$$\chi = \left.\frac{\partial\eta}{\partial h}\right\vert _{h=0} = \begin{cases}\dfrac1{2a_0(T - T_c)} & T > T_c\\[2mm] \dfrac1{4a_0(T_c - T)} & T < T_c\end{cases}$$

The susceptibility diverges as $$\vert T - T_c\vert ^{-1}$$ (exponent $$\gamma = 1$$), which is the Curie–Weiss law of the [ferromagnet](../ferro/), with the factor 2 between the two sides. At $$T = T_c$$, $$h \propto \eta^3$$ (exponent $$\delta = 3$$).

## First-order transitions

If the cubic term is allowed by symmetry, $$F = a\eta^2 - c\eta^3 + b\eta^4$$, the minimum at $$\eta \neq 0$$ appears *before* $$a$$ reaches zero, and jumps discontinuously: a **first-order** transition with a latent heat and a coexistence of phases (liquid–gas, melting). A negative $$b$$ also gives a first-order transition, needing a sixth-order term for stability.

## Limits of the theory

Landau theory is a **mean-field** theory: it neglects fluctuations of $$\eta$$ around its average. Its exponents ($$\beta = \tfrac12$$, $$\gamma = 1$$, $$\delta = 3$$, $$\alpha = 0$$ with a jump) are exact only above an **upper critical dimension** ($$d = 4$$). In three dimensions, fluctuations change the exponents: for the Ising model $$\beta\approx0.33$$, $$\gamma\approx1.24$$. Superconductors are an exception since the coherence length is very large, so fluctuations are negligible except extremely close to $$T_c$$: Landau (Ginzburg–Landau) theory works very well for them (see [London and GL](../london-gl/)).

**Demo:** *Landau free energy $$F(\eta)$$ for different temperatures: the minima, the equilibrium order parameter and the specific heat jump* (in preparation)

## Going deeper

*To be written: Ginzburg criterion for the validity of mean-field theory; scaling and universality; renormalisation group and the epsilon expansion; spatially varying $$\eta$$ and the correlation length; the Ising and Heisenberg models; Kosterlitz–Thouless transition.*

## Exercises

1. For $$F = a_0(T - T_c)\eta^2 + b\eta^4$$, find the equilibrium order parameter below $$T_c$$. *(NET)*
2. What is the critical exponent of the order parameter in Landau theory?
3. Show that the entropy is continuous but the specific heat jumps at $$T_c$$.
4. A free energy has a cubic term. What kind of transition results?

<details markdown="1"><summary>Answers</summary>

1. $$\eta_0^2 = a_0(T_c - T)/2b$$, so $$\eta_0 \propto (T_c - T)^{1/2}$$.
2. $$\beta = 1/2$$.
3. $$F_\text{min} = F_0 - a_0^2(T_c - T)^2/4b$$, so $$S = -\partial F/\partial T = S_0 - a_0^2(T_c - T)/2b$$ is continuous at $$T_c$$, with $$C = T\,\partial S/\partial T = C_0 + a_0^2T/2b$$, which is $$C_0$$ above $$T_c$$ and larger below: a jump of $$a_0^2T_c/2b$$.
4. First order: the minimum at nonzero $$\eta$$ appears discontinuously, with latent heat.

</details>
