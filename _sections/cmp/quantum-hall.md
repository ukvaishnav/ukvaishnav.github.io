---
title: Berry phase and the quantum Hall effect
layout: course-section
---

The last section brings together band theory and a magnetic field. Two ideas, Landau levels and the Berry phase, explain why the Hall conductance of a two-dimensional electron gas is quantised with extraordinary precision.

## Landau levels

An electron of mass $$m$$ in a magnetic field $$B$$ along $$z$$ moves on a circle at the cyclotron frequency $$\omega_c = eB/m$$. Quantum mechanically its energy in the plane is quantised into **Landau levels**,

$$E_n = \hbar\omega_c\left(n + \tfrac12\right), \qquad n = 0, 1, 2, \dots$$

The continuous density of states of the 2D gas collapses into a set of sharp, equally spaced levels, each highly degenerate. The degeneracy per unit area is

$$\frac{N_\phi}{A} = \frac{eB}{h} = \frac B{\Phi_0'}, \qquad \Phi_0' = \frac he,$$

one state per flux quantum $$h/e$$ through the sample. Let $$\nu$$ be the **filling factor**, the number of filled levels:

$$\nu = \frac{n_e}{eB/h} = \frac{n_eh}{eB}.$$

The classical Hall resistance is $$R_H = B/n_ee$$. Then $$\rho_{xy} = h/(\nu e^2)$$.

## The integer quantum Hall effect

von Klitzing (1980) measured the Hall resistance of a two-dimensional electron gas (a silicon MOSFET or GaAs heterostructure) at low temperature and high field. Instead of rising linearly with $$B$$, the Hall resistance shows **plateaux**, at

$$\boxed{\;\rho_{xy} = \frac{h}{ie^2}, \qquad i = 1, 2, 3, \dots\;}$$

$$h/e^2 = 25\,812.807\ \Omega$$, with a relative precision of $$10^{-9}$$, independent of the sample's size, shape and impurity content. On each plateau the longitudinal resistance $$\rho_{xx}$$ vanishes, with sharp peaks between plateaux, when the Fermi level lies in a Landau level.

![Hall resistance plateaux and the vanishing longitudinal resistance versus magnetic field](/assets/images/cmp/quantum-hall.svg)

**Why plateaux.** In a real sample, impurities broaden each Landau level and make some states **localised** (they trap electrons and carry no current) while states near the level centre are **extended**. When the Fermi level lies among localised states, adding or removing electrons (or changing $$B$$) changes only the localised population, so the transport does not change: a plateau. The Hall conductance is then determined only by the number of filled Landau levels.

**Edge states.** At the sample edge the confining potential bends the Landau levels upward, so each filled level crosses the Fermi energy at the edge. There are one-way channels that carry current along the boundary, with each channel contributing $$e^2/h$$. Electrons in them cannot back-scatter (that would need a state propagating in the opposite direction, on the other edge), so the conduction is dissipationless: $$\rho_{xx} = 0$$.

## The fractional quantum Hall effect

At very low temperature in cleaner samples, Tsui, Störmer and Gossard found plateaux at **fractional** filling, for example $$\nu = 1/3, 2/5, 2/3$$:

$$\sigma_{xy} = \nu\frac{e^2}h.$$

These are not explained by independent electrons; they arise from strong interactions (Laughlin's wavefunction). The excitations carry a fractional charge, $$e/3$$ at $$\nu = 1/3$$, and obey anyonic statistics.

## The Berry phase

When the parameters of a Hamiltonian change slowly and return to their original value, a quantum state acquires, in addition to the dynamical phase, a **geometric phase**. For a Bloch state $$\vert u_{\vec k}\rangle$$ moving around a closed path $$C$$ in the Brillouin zone,

$$\gamma = \oint_C\vec{\mathcal A}(\vec k)\cdot d\vec k, \qquad \vec{\mathcal A} = i\langle u_{\vec k}\vert \nabla_{\vec k}\vert u_{\vec k}\rangle,$$

with $$\vec{\mathcal A}$$ the **Berry connection**. The gauge-invariant quantity is the **Berry curvature** $$\Omega = \nabla_{\vec k}\times\vec{\mathcal A}$$, so $$\gamma = \int_S\Omega\,d^2k$$ over the enclosed surface.

**Effect on electron dynamics.** The Berry curvature modifies the semiclassical equation of motion (see [semiclassical dynamics](../semiclassical/)): an anomalous velocity term appears,

$$\dot{\vec r} = \frac1\hbar\frac{\partial E}{\partial\vec k} - \dot{\vec k}\times\vec\Omega(\vec k),$$

which produces a transverse current in an electric field, even without a magnetic field: the **anomalous Hall effect**.

**Chern number and quantisation.** For a filled band in two dimensions, integration over the whole Brillouin zone gives

$$C = \frac1{2\pi}\int_\text{BZ}\Omega\,d^2k \in \mathbb Z.$$

This is a topological invariant, an integer that cannot change under smooth deformations of the Hamiltonian. The **TKNN** result (Thouless, Kohmoto, Nightingale, den Nijs, 1982) is that the Hall conductance of a filled band is

$$\boxed{\;\sigma_{xy} = C\,\frac{e^2}h\;}$$

This explains why the quantisation is so robust: it depends only on the topology of the occupied states, and is insensitive to disorder and detail. A Landau level in a magnetic field has $$C = 1$$.

## Topological insulators

The same ideas apply with no external magnetic field. In a **topological insulator** spin–orbit coupling inverts the band order, creating a bulk gap but conducting states at the surface (3D) or edge (2D), protected by time-reversal symmetry. They carry a locked spin and momentum, with no back-scattering from non-magnetic impurities. The insulating bulk with metallic boundary is the same pattern as in the quantum Hall effect.

**Demo:** *Landau levels and the density of states for a 2D electron gas; plateaux in $$\rho_{xy}$$ and zeros of $$\rho_{xx}$$ as the field is swept* (in preparation)

## Going deeper

*To be written: Landau level wavefunctions in the Landau and symmetric gauges; Laughlin's gauge argument for the quantisation; Kubo formula derivation of the TKNN invariant; the quantum spin Hall effect and $$Z_2$$ invariants; graphene and Dirac fermions; Berry phase $$\pi$$ and Shubnikov–de Haas oscillations.*

## Exercises

1. Find the Landau-level degeneracy per unit area at $$B = 5$$ T. *(Use $$e = 1.6\times10^{-19}$$ C, $$h = 6.62\times10^{-34}$$ J s.)*
2. A 2D electron gas of density $$n_e = 3\times10^{15}\ \text{m}^{-2}$$ is in a field of 5 T. What is the filling factor?
3. What is the Hall resistance on the $$\nu = 2$$ plateau?
4. Why is the quantum Hall resistance independent of the sample's impurities?
5. A band has Berry curvature that integrates to $$4\pi$$ over the Brillouin zone. What is its Chern number and Hall conductance?

<details markdown="1"><summary>Answers</summary>

1. $$eB/h = (1.6\times10^{-19})(5)/(6.62\times10^{-34}) = 1.2\times10^{15}\ \text{m}^{-2}$$.
2. $$\nu = n_e/(eB/h) = 3\times10^{15}/1.2\times10^{15} = 2.5$$, between the $$\nu = 2$$ and $$\nu = 3$$ plateaux.
3. $$\rho_{xy} = h/2e^2 = 12\,906\ \Omega$$.
4. It is set by the topology of the filled states and carried by edge states that cannot back-scatter. Localised impurity states do not change the Hall conductance.
5. $$C = 4\pi/2\pi = 2$$, so $$\sigma_{xy} = 2e^2/h$$.

</details>
