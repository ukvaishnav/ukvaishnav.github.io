---
title: Bloch's theorem
layout: course-section
---

In the free-electron model the ions are smeared into a uniform background. Real electrons move in the potential of a periodic array of ions, and this periodicity changes everything: it produces energy bands and gaps, and it explains why some solids are metals and others insulators.

## The problem

An electron in a crystal obeys

$$H = \frac{p^2}{2m} + V(\vec r), \qquad V(\vec r + \vec R) = V(\vec r),$$

where $$\vec R = n_1\vec a_1 + n_2\vec a_2 + n_3\vec a_3$$ is any lattice vector. (This ignores electron–electron interaction, so we are really solving for one electron in the average field of the ions and of the other electrons.) The potential has the symmetry of the lattice: **discrete translation symmetry**.

Because $$V$$ is periodic, it can be expanded in a Fourier series over reciprocal lattice vectors (see the section on [the reciprocal lattice](../reciprocal-lattice/)):

$$V(\vec r) = \sum_{\vec G}V_{\vec G}\,e^{i\vec G\cdot\vec r}, \qquad V_{\vec G} = \frac1{V_\text{cell}}\int_\text{cell}d^3r\,V(\vec r)\,e^{-i\vec G\cdot\vec r}.$$

A few properties of these coefficients:

- $$V$$ is real, so $$V_{-\vec G} = V_{\vec G}^*$$.
- For a potential symmetric under inversion, $$V(\vec r) = V(-\vec r)$$, the $$V_{\vec G}$$ are real, and $$V_{\vec G} = V_{-\vec G}$$.
- $$V_{\vec G}$$ decreases as $$\lvert\vec G\rvert$$ grows: the potential is smooth.
- $$V_{\vec G}$$ determines the size of the energy gaps (see the section on [nearly free electrons](../nearly-free/)).

## Bloch's theorem

> The eigenstates of $$H$$ can be chosen to have the form of a plane wave times a function with the periodicity of the lattice:
> $$\psi_{\vec k}(\vec r) = u_{\vec k}(\vec r)\,e^{i\vec k\cdot\vec r}, \qquad u_{\vec k}(\vec r + \vec R) = u_{\vec k}(\vec r).$$

Equivalently,

$$\psi_{\vec k}(\vec r + \vec R) = e^{i\vec k\cdot\vec R}\,\psi_{\vec k}(\vec r).$$

Translating the wavefunction by a lattice vector only multiplies it by a phase, so $$\lvert\psi\rvert^2$$ has the periodicity of the crystal, as it must. The function $$e^{i\vec k\cdot\vec r}$$ is the free-electron part and $$u_{\vec k}$$ is the periodic modulation due to the ions.

**Why it holds.** Let $$T_{\vec R}$$ be the operator that translates by $$\vec R$$. Because the potential is periodic, $$T_{\vec R}$$ commutes with $$H$$ and the translations commute with each other, so the eigenstates can be chosen to be simultaneous eigenstates of all of them. Eigenvalues of $$T_{\vec R}$$ must have unit modulus (probability is conserved) and obey $$T_{\vec R}T_{\vec R'} = T_{\vec R+\vec R'}$$, so they must be of the form $$e^{i\vec k\cdot\vec R}$$. This is Bloch's theorem.

## Consequences

**Crystal momentum.** The label $$\vec k$$ is the **crystal momentum** (times $$\hbar$$). It is *not* the true momentum of the electron: acting with $$\hat{\vec p} = -i\hbar\nabla$$ on $$\psi_{\vec k}$$ gives

$$\hat{\vec p}\,\psi_{\vec k} = \hbar\vec k\,\psi_{\vec k} + (-i\hbar\nabla u_{\vec k})\,e^{i\vec k\cdot\vec r},$$

and the second term is non-zero. The true momentum changes as the electron moves through the crystal, due to interaction with the ions. What *is* conserved, in collisions, is crystal momentum modulo $$\hbar\vec G$$ (see the section on [phonons](../phonons/)).

**Ambiguity of $$\vec k$$.** $$\vec k$$ and $$\vec k + \vec G$$ describe the same state, since $$e^{i\vec G\cdot\vec R} = 1$$. So we restrict $$\vec k$$ to the first Brillouin zone.

**Band index.** For each $$\vec k$$ there are many solutions with different energies. Label them $$\psi_{n\vec k}$$, with energies $$E_n(\vec k)$$ and band index $$n = 1, 2, 3, \dots$$. The result is a set of **energy bands**.

**Properties of $$E_n(\vec k)$$:**

1. periodic in the reciprocal lattice: $$E_n(\vec k + \vec G) = E_n(\vec k)$$;
2. inversion symmetry: $$E_n(-\vec k) = E_n(\vec k)$$ (if the crystal has time-reversal symmetry);
3. the symmetry of the band structure is that of the crystal.

## Counting states in a band

Take a 1D crystal of length $$L$$ made of $$N$$ unit cells, $$L = Na$$. With periodic boundary conditions $$k = 2\pi m/L$$, and the Brillouin zone has width $$2\pi/a$$, so it contains

$$\frac{2\pi/a}{2\pi/Na} = N$$

allowed values of $$k$$. Each can hold two electrons (spin up and down). **One band therefore holds $$2N$$ electrons**, two per unit cell. For a crystal with $$N$$ primitive cells in 3D, a band holds $$2N$$ electrons too.

![One band of N states formed by N atoms, and the filling of bands in a metal, a semiconductor and an insulator](/assets/images/cmp/band-filling.svg)

## Metals, insulators and semiconductors

When $$N$$ atoms with discrete energy levels are brought together, each level broadens into a band of $$N$$ closely spaced states. Whether the solid conducts depends on how the bands are filled.

- **Metal:** the highest occupied band is only partly filled, or bands overlap. Electrons near the Fermi level have empty states just above them, so an electric field can accelerate them. For example, an atom with one valence electron per unit cell (Na, K) has a half-filled band ($$N$$ electrons for $$2N$$ states).
- **Insulator:** the highest occupied band (the valence band) is completely full and separated from the next, empty, band (the conduction band) by a large gap, $$E_g \gtrsim 3$$ eV. No electron can change its state, so there is no current.
- **Semiconductor:** like an insulator, but with a small gap, $$E_g \lesssim 3$$ eV, so that at finite temperature some electrons are excited across the gap.

A solid with *two* valence electrons per unit cell fills a band entirely and would naively be an insulator at $$T = 0$$. In reality divalent crystals like Mg, Ca tend to behave as metals because their bands overlap in energy, which can only be seen in a full band structure calculation.

## Going deeper

*To be written: a full proof of Bloch's theorem and of the reduction of the Schrödinger equation to a set of equations in $$\vec k$$-space (the central equation); symmetry and degeneracies at high-symmetry points; Wannier functions; band structures of real materials (Si, GaAs, Cu).*

## Exercises

1. The crystal momentum of a Bloch electron with wavevector $$k = 3\pi/2a$$ is: (A) $$h/4a$$ (B) $$-h/4a$$ (C) $$3h/4a$$ (D) $$-3h/4a$$. *(GATE)*
2. A 1D crystal has lattice constant $$a$$ and $$N$$ unit cells. How many electrons fill one band? How many allowed values of $$k$$ does it have?
3. Show that if $$\psi_k(x)$$ is a Bloch function then $$\psi_k(x + a) = e^{ika}\psi_k(x)$$ and $$\lvert\psi_k\rvert^2$$ is periodic.
4. A 1D crystal has 2 valence electrons per atom, and the atoms form a simple lattice (one atom per cell). Does it conduct?
5. Explain why a solid with one electron per primitive cell is expected to be a metal.

<details markdown="1"><summary>Answers</summary>

1. Crystal momentum is $$\hbar k$$ modulo $$2\pi\hbar/a = h/a$$, so it lies in $$[-h/2a,\,h/2a]$$. $$\hbar k = h\cdot\dfrac{3\pi/2a}{2\pi} = \dfrac{3h}{4a}$$, which is outside the zone. Subtract $$h/a$$: $$\dfrac{3h}{4a} - \dfrac ha = -\dfrac h{4a}$$. The answer is **(B)**, $$-h/4a$$.
2. $$2N$$ electrons; $$N$$ allowed $$k$$ values.
3. $$\psi_k(x+a) = u_k(x+a)e^{ik(x+a)} = e^{ika}\psi_k(x)$$, so $$\lvert\psi_k(x+a)\rvert^2 = \lvert\psi_k(x)\rvert^2$$.
4. With 2 electrons per cell, the lowest band is exactly full. A simple 1D crystal with a gap at the zone boundary is therefore an insulator; if there is no gap (or bands overlap in 2D/3D), it conducts.
5. $$N$$ cells supply $$N$$ electrons, filling half of the $$2N$$ states of the band. There are empty states immediately above the Fermi level.

</details>
