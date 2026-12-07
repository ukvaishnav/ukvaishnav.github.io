---
title: Fermi liquid theory
layout: course-section
---

Electrons in a metal repel each other strongly, yet the free-electron model works surprisingly well. Landau's Fermi liquid theory (1956) explains why, and what replaces the free electron.

## The puzzle

The Coulomb energy between electrons in a metal is comparable to their kinetic energy, so one might expect free-electron results to fail badly. Instead, measured specific heat is linear in $$T$$, susceptibility is constant and resistivity of pure metals at low $$T$$ is small. The theory must explain why interactions modify numbers but not the structure.

## Quasiparticles

Switch on the interaction slowly (adiabatically) from the free Fermi gas. Each free-electron state evolves continuously into an excitation of the interacting system. These excitations are **quasiparticles**: an electron "dressed" by a cloud of correlated electrons and holes around it. They have

- the same charge, spin ($$\tfrac12$$) and Fermi statistics as electrons;
- the same Fermi surface volume, fixed by the electron density (**Luttinger's theorem**);
- a modified effective mass $$m^*$$, and a velocity $$v_F^* = \hbar k_F/m^*$$.

The quasiparticle energy, relative to the Fermi level, near $$k_F$$ is

$$\xi_k \approx \hbar v_F^*(k - k_F).$$

## Lifetime

Two quasiparticles can scatter each other only if the final states are empty. For a quasiparticle at energy $$\xi$$ above the Fermi surface at temperature $$T$$, the Pauli principle limits both the energy of the partner (which must lie in a shell of width $$\sim\xi$$) and the final states (two shells again), giving the rate

$$\boxed{\;\frac1\tau \propto \xi^2 + (\pi k_BT)^2\;}$$

Close to the Fermi surface, $$\tau \to \infty$$ faster than the quasiparticle energy $$\xi$$ itself goes to zero ($$1/\tau \propto \xi^2 \ll \xi$$). The quasiparticle is therefore a well-defined excitation at low energy, and the theory is self-consistent. The same argument gives the electron–electron contribution to the resistivity of a metal at low temperature,

$$\rho(T) = \rho_0 + AT^2.$$

## Measurable consequences

The thermodynamic properties keep the free-electron form with renormalised parameters.

**Specific heat:** $$C = \gamma T$$, with

$$\gamma = \frac{\pi^2}3k_B^2D^*(E_F) \propto m^*,$$

so the ratio $$\gamma/\gamma_\text{free} = m^*/m$$ measures the effective mass. Typical values are 1–2 in simple metals but up to $$10^2$$–$$10^3$$ in **heavy-fermion** compounds (CeCu₆, UPt₃).

**Spin susceptibility** (Pauli): $$\chi = \mu_0\mu_B^2D^*(E_F)/(1 + F_0^a)$$. The **Landau parameters** $$F_l^{s,a}$$ describe the interaction between quasiparticles. The compressibility, spin susceptibility, effective mass and zero sound are all expressed through them, relating different measurements.

![Quasiparticle: the occupation n(k) of interacting electrons has a jump Z at the Fermi surface](/assets/images/cmp/quasiparticle.svg)

**The discontinuity.** In the interacting system the occupation $$n(\vec k)$$ is no longer a step function, but it still has a jump of size $$Z < 1$$ at $$k_F$$ (the **quasiparticle weight**). The remainder of the spectral weight lies in an incoherent background.

## Breakdown

In one dimension the Fermi liquid description fails, and the low-energy excitations are collective density waves (**Luttinger liquid**). Near a quantum critical point, or in strongly correlated materials, the quasiparticle weight $$Z$$ may vanish and give "non-Fermi liquid" behaviour. High-$$T_c$$ cuprates in the normal state are the best-known example.

## Going deeper

*To be written: Landau's kinetic equation and the Landau interaction function; zero sound; the Pomeranchuk instabilities; the Green's-function derivation of quasiparticles and the self-energy; $$^3$$He as the paradigm Fermi liquid; Luttinger liquids.*

## Exercises

1. The specific heat coefficient of a metal is $$\gamma = 3\gamma_\text{free}$$. What is the effective mass ratio?
2. How should the low-temperature resistivity of a clean metal with electron–electron scattering vary with $$T$$?
3. Why do quasiparticles near the Fermi surface live long?
4. Does interaction change the number of states inside the Fermi surface?

<details markdown="1"><summary>Answers</summary>

1. $$m^*/m = 3$$.
2. As $$\rho = \rho_0 + AT^2$$.
3. Pauli blocking leaves few empty states for them to scatter into, so $$1/\tau \propto \xi^2 + (\pi k_BT)^2$$ vanishes faster than the quasiparticle energy $$\xi$$.
4. No. The Fermi surface volume is fixed by the particle density (Luttinger's theorem).

</details>
