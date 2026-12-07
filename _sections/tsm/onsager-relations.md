---
title: Onsager reciprocal relations
layout: course-section
---

Near equilibrium, a temperature gradient drives a heat current, a voltage drives an electric current, and a concentration gradient drives a particle current. But the processes also couple: a temperature gradient in a conductor drives an electric current (the Seebeck effect), and an electric current carries heat (the Peltier effect). Lars Onsager's reciprocal relations (1931) say that these cross-effects are not independent: the coefficient that gives the response of flux $i$ to force $j$ equals the one that gives flux $j$ from force $i$. This is a general consequence of the time-reversal symmetry of microscopic dynamics, and one of the few exact results of non-equilibrium thermodynamics.

## Fluxes, forces and entropy production

Let the state of a system near equilibrium be described by variables $a_1,\dots,a_n$ (deviations from equilibrium values), and let $S(a)$ be the entropy. The **thermodynamic forces** are the derivatives of the entropy,

$$
X_i = \frac{\partial S}{\partial a_i} ,
$$

and the **fluxes** are the rates of change, $J_i = \dot a_i$. The rate of entropy production is

$$
\dot S = \sum_i\frac{\partial S}{\partial a_i}\,\dot a_i = \sum_iJ_iX_i\ \ge\ 0 .
$$

For continuous systems the same holds locally, with entropy production per unit volume $\sigma_S = \sum_i\mathbf J_i\cdot\mathbf X_i$. Some examples:

| Process | Flux $J$ | Force $X$ |
|---|---|---|
| Heat conduction | heat current $\mathbf j_q$ | $\nabla(1/T)$ |
| Electrical conduction | charge current $\mathbf j$ | $\mathbf E/T$ |
| Diffusion | particle current $\mathbf J$ | $-\nabla(\mu/T)$ |

For heat conduction with Fourier's law $\mathbf j_q = -\kappa\nabla T$, the entropy production is $\mathbf j_q\cdot\nabla(1/T) = \kappa(\nabla T)^2/T^2$, which is positive, as it should be.

Close to equilibrium the fluxes are linear in the forces:

$$
J_i = \sum_jL_{ij}X_j .
$$

The $L_{ij}$ are the **kinetic (phenomenological) coefficients**. The diagonal ones are familiar: electrical conductivity, thermal conductivity, diffusion coefficient. The second law requires $\sum L_{ij}X_iX_j\ge0$ for all forces, i.e. the matrix $L$ is positive semi-definite, so in particular

$$
L_{ii}\ge0, \qquad L_{11}L_{22}\ge L_{12}^2 .
$$

The off-diagonal coefficients describe cross-effects. In general, the $n^2$ coefficients are independent as far as thermodynamics goes. Onsager's theorem says that they are not.

## The reciprocal relations

$$
\boxed{L_{ij} = L_{ji}}
$$

The matrix of kinetic coefficients is symmetric. If a force $X_j$ produces a flux $J_i$, then $X_i$ produces $J_j$ with the same coefficient. (The choice of fluxes and forces has to be that for which $\dot S = \sum J_iX_i$, so that they are conjugate.)

### Derivation

The proof has three ingredients.

**1. Fluctuations.** In equilibrium the variables fluctuate. By Einstein's formula, the probability of a fluctuation is $P(a)\propto e^{S(a)/k_B}$. For small $a$, $S = S_0 - \tfrac12\sum g_{ij}a_ia_j$ with $g$ positive definite, so the correlations are

$$
\langle a_ia_j\rangle = k_B\,(g^{-1})_{ij}, \qquad X_i = -\sum_jg_{ij}a_j .
$$

**2. Regression hypothesis.** Onsager assumed that a spontaneous fluctuation decays on average in the same way as a deviation produced by an external perturbation, following the macroscopic linear law. Thus the average of $\dot a_i$, given the value of $a$ at time $t$, is

$$
\langle\dot a_i\rangle_{a} = \sum_jL_{ij}X_j = -\sum_{jk}L_{ij}\,g_{jk}\,a_k \equiv -\sum_kM_{ik}a_k ,
$$

with $M = Lg$. So for small $\tau>0$,

$$
\langle a_i(t+\tau)\,a_k(t)\rangle = \langle a_i(t)a_k(t)\rangle - \tau\sum_lM_{il}\langle a_la_k\rangle = k_B\left[(g^{-1})_{ik} - \tau\,(Mg^{-1})_{ik}\right] = k_B\left[(g^{-1})_{ik} - \tau L_{ik}\right] .
$$

(The last step uses $M g^{-1} = L$.) So the correlation function contains the matrix $L$ directly.

**3. Time reversal.** Microscopic equations are invariant under reversal of time (for variables even under reversal, such as the positions, densities and energies we have used). In equilibrium, the correlation function therefore satisfies

$$
\langle a_i(t+\tau)\,a_k(t)\rangle = \langle a_i(t-\tau)\,a_k(t)\rangle = \langle a_k(t)\,a_i(t+\tau)\rangle ,
$$

where the first equality is time-reversal invariance and the second uses stationarity and commutes the variables. The correlation of $a_i$ at a later time with $a_k$ equals that of $a_k$ at a later time with $a_i$. Comparing with step 2, $L_{ik} = L_{ki}$. $\blacksquare$

The result is much more general than the proof suggests: it holds for all systems with microscopically reversible dynamics, and is independent of the details of the mechanism that produces the fluxes.

### Magnetic fields and rotation

If a magnetic field $\mathbf B$ is present (or the system rotates), the equations of motion are only invariant under time reversal if $\mathbf B$ is also reversed. The theorem becomes the **Onsager–Casimir relation**

$$
L_{ij}(\mathbf B) = L_{ji}(-\mathbf B) .
$$

For example, the resistivity tensor of a conductor in a magnetic field satisfies $\rho_{xy}(\mathbf B) = \rho_{yx}(-\mathbf B)$, which is consistent with the Hall resistivity being odd in $\mathbf B$.

## Example: thermoelectric effects

In a conductor, both the electric current density $\mathbf j$ and the heat current density $\mathbf j_q$ may flow. The two forces are $\mathbf E/T$ and $\nabla(1/T)$ (in a uniform chemical potential), so that

$$
\begin{aligned}
\mathbf j &= L_{11}\,\frac{\mathbf E}{T} + L_{12}\,\nabla\frac1T ,\\
\mathbf j_q &= L_{21}\,\frac{\mathbf E}{T} + L_{22}\,\nabla\frac1T ,
\end{aligned}
\qquad L_{12} = L_{21}\ \ (\text{Onsager}).
$$

Three measurable coefficients can be extracted:

- **Conductivity** at zero temperature gradient: $\mathbf j = L_{11}\mathbf E/T$, so $\sigma = L_{11}/T$.
- **Seebeck coefficient** $S$: the electric field in an open circuit ($\mathbf j = 0$) per unit temperature gradient, $\mathbf E = S\nabla T$. Setting $\mathbf j = 0$ in the first equation, $L_{11}\mathbf E/T = -L_{12}\nabla(1/T) = L_{12}\nabla T/T^2$, so

$$
S = \frac{L_{12}}{T\,L_{11}} .
$$

- **Peltier coefficient** $\Pi$: the heat carried per unit charge, at uniform temperature ($\nabla T = 0$): $\mathbf j_q = \Pi\mathbf j$. From the equations, with $\nabla(1/T) = 0$, $\mathbf j_q/\mathbf j = L_{21}/L_{11}$, so

$$
\Pi = \frac{L_{21}}{L_{11}} .
$$

Since $L_{12} = L_{21}$, the two are related:

$$
\boxed{\Pi = T\,S}
$$

This is the **Kelvin relation** (Thomson, 1854, who derived it using a thermodynamic argument that is not rigorous). It is an exact consequence of microscopic reversibility. Therefore one measurement of Seebeck coefficient, which is easy (a voltage against a temperature difference) gives the Peltier coefficient, which is hard (it requires calorimetry). It is the basis of thermoelectric cooling and power generation.

The thermal conductivity, measured at zero current ($\mathbf j = 0$), is lower than the value $L_{22}/T^2$ for $\mathbf E = 0$, because the electric field that builds up opposes the flow of heat-carrying charges:

$$
\kappa = \frac{1}{T^2}\left(L_{22} - \frac{L_{12}^2}{L_{11}}\right) .
$$

Positivity of $L$ ensures $\kappa\ge0$.

| Quantity | Expression |
|---|---|
| Electrical conductivity $\sigma$ | $L_{11}/T$ |
| Seebeck coefficient $S$ | $L_{12}/(TL_{11})$ |
| Peltier coefficient $\Pi$ | $L_{21}/L_{11} = TS$ |
| Thermal conductivity (at $\mathbf j = 0$) | $(L_{22} - L_{12}^2/L_{11})/T^2$ |

## Other cross-effects

The same argument relates many pairs of phenomena:

- **Soret and Dufour effects.** A temperature gradient drives a diffusion current (thermal diffusion, the Soret effect), and a concentration gradient drives a heat current (the Dufour effect), with the same coefficient.
- **Thermo-osmosis and the mechanocaloric effect.** A temperature gradient drives a flow of fluid through a membrane; a pressure-driven flow through the membrane carries heat.
- **Electro-osmosis and streaming potential.** An electric field drives a fluid flow through a porous plug; a pressure difference produces an electric voltage.
- **Thermal transpiration** in a gas (see the section on [wall collisions and effusion]({% include section-url.html slug="wall-collisions-effusion" %})) is the gas analogue of thermo-osmosis.

## Connection to fluctuations: Green–Kubo

The derivation links the kinetic coefficients to equilibrium fluctuations. The same logic gives the **Green–Kubo formulae**: the transport coefficients are time integrals of equilibrium correlation functions of the fluxes. For electrical conductivity in a volume $V$,

$$
\sigma = \frac{V}{k_BT}\int_0^\infty\langle j_x(0)\,j_x(t)\rangle\,dt .
$$

This is the generalisation of the formula $D = \int_0^\infty\langle v_x(0)v_x(t)\rangle dt$ of the section on [diffusion and the Einstein relation]({% include section-url.html slug="diffusion-and-einstein-relation" %}), and of the fluctuation–dissipation relation for the Langevin equation (see [the Langevin equation]({% include section-url.html slug="langevin-equation" %})). The cross-coefficient $L_{12}$ is the integral of the cross-correlation of $j$ and $j_q$ and is symmetric because $\langle j(0)j_q(t)\rangle = \langle j_q(0)j(t)\rangle$ by the argument above.

## Limits of the theory

- It is a **linear** theory. For forces large enough that the response is nonlinear, there are no reciprocal relations in general. For some systems, one can obtain relations between nonlinear response coefficients, and the **fluctuation theorems** of Evans–Searles and Crooks, and the Jarzynski equality, generalise the fluctuation–dissipation relation to systems far from equilibrium.
- It needs the fluxes and forces to be conjugate, so that $\dot S = \sum J_iX_i$. Using the wrong pair (for instance the heat current $\mathbf j_q$ with the gradient $\nabla T$ instead of $\nabla(1/T)$ for the entropy production) gives coefficients that are not symmetric.
- The symmetry is for the **time-reversal invariant** case. Dissipative processes, with magnetic fields or a Coriolis force, only satisfy the Onsager–Casimir form.
- Onsager's theorem gives no value for $L_{ij}$. They must be measured, or computed with the Boltzmann equation (see the [Boltzmann equation]({% include section-url.html slug="boltzmann-equation" %})) or the Green–Kubo formulae.

## Exercises

1. For a conductor with $\sigma = 6.0\times10^7$ S/m, heat conductivity $\kappa$ and Seebeck coefficient $S$, write the entropy production per unit volume in terms of $\mathbf j$, $\mathbf E$ and $\nabla T$ when $S = 0$, and show that it is positive.
2. A thermocouple material has Seebeck coefficient $S = 200\ \mu\text{V/K}$ at $T = 300$ K. Find the Peltier coefficient $\Pi$, and the heat absorbed per second at a junction when a current of 2 A passes through it.
3. Show that, for the thermoelectric equations with $L_{12} = L_{21}$, the requirement that the entropy production is positive implies $L_{11}L_{22}\ge L_{12}^2$.
4. In terms of the coefficients $L_{ij}$, find the thermal conductivity at zero electric field ($\mathbf E = 0$), and show that it exceeds the thermal conductivity at zero current.
5. In a binary mixture, a temperature gradient can drive a diffusion current (the Soret effect). Explain, using Onsager's relation, why a concentration gradient must then also produce a heat flux.
6. Explain why an Onsager relation $L_{12} = L_{21}$ cannot be expected to hold for a thermoelectric material in a magnetic field, and write the corresponding relation.

<details markdown="1">
<summary>Answers</summary>

1. With $S = 0$, the cross-coefficients vanish, and $\sigma_S = \mathbf j\cdot\mathbf E/T + \mathbf j_q\cdot\nabla(1/T) = \dfrac{j^2}{\sigma T} + \dfrac{\kappa(\nabla T)^2}{T^2}$, using $\mathbf j = \sigma\mathbf E$ and $\mathbf j_q = -\kappa\nabla T$. Both terms are non-negative.
2. $\Pi = TS = 300\times200\times10^{-6} = 0.06$ V. The heat absorbed (or released, depending on the direction of the current) per second is $\Pi I = 0.06\times2 = 0.12$ W.
3. The entropy production is $\sum L_{ij}X_iX_j = L_{11}X_1^2 + 2L_{12}X_1X_2 + L_{22}X_2^2\ge0$ for all $X_1, X_2$. This quadratic form is non-negative only if its discriminant is non-positive: $L_{12}^2\le L_{11}L_{22}$ (and $L_{11}, L_{22}\ge0$).
4. At $\mathbf E = 0$, $\mathbf j_q = L_{22}\nabla(1/T) = -L_{22}\nabla T/T^2$, so $\kappa_{E=0} = L_{22}/T^2$. Since $\kappa_{j=0} = (L_{22} - L_{12}^2/L_{11})/T^2$ and $L_{12}^2/L_{11}\ge0$, we have $\kappa_{E=0}\ge\kappa_{j=0}$.
5. The Soret effect is a cross-coefficient linking a diffusion flux to the temperature gradient: $L_{12}\neq0$. By Onsager, $L_{21} = L_{12}\neq0$, which links the heat flux to the gradient of the chemical potential, the Dufour effect. Thus the Dufour effect must exist whenever the Soret effect does.
6. A magnetic field breaks time-reversal invariance unless $\mathbf B$ is reversed. The relation is the Onsager–Casimir relation $L_{12}(\mathbf B) = L_{21}(-\mathbf B)$. In general $L_{12}(\mathbf B)\ne L_{21}(\mathbf B)$. Relations of this kind connect, for example, the Nernst and Ettingshausen effects.

</details>
