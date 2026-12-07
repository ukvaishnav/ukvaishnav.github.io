---
title: Cohesive energy and types of bonding
layout: course-section
---

Why do atoms stick together to form a solid? Because the bound state has lower energy than the separated atoms. The strength and character of that binding shape almost every property of the material.

## Types of bonding

Bonds are classified by what the electrons do.

**Sharing electrons**

- **Ionic** (NaCl): electrons transfer from one atom to another and the resulting ions attract by the Coulomb force. Strong, non-directional.
- **Covalent** (diamond, Si): neighbouring atoms share electron pairs. Strong and highly directional.
- **Metallic** (Cu, Na): valence electrons are delocalized over the whole crystal and glue the positive ion cores together.

**Interaction between dipoles**

- **van der Waals**: a fluctuating dipole on one atom induces a dipole on a neighbour, and the two attract. Weak. It binds solid argon and the layers of graphite.
- **Hydrogen bond**: an H atom between two electronegative atoms (as in H–Cl···H–Cl, or water). Intermediate in strength.

## The Lennard–Jones potential

For closed-shell atoms the energy of a pair at separation $$r$$ is well described by

$$U(r) = \frac{A}{r^{12}} - \frac{B}{r^6}.$$

The $$r^{-6}$$ term is the van der Waals attraction. The $$r^{-12}$$ term is a convenient model for the short-range repulsion that arises when electron clouds overlap (Pauli exclusion). The shape is a steep repulsive wall, a minimum and a slowly decaying attractive tail.

![The Lennard–Jones potential with equilibrium separation r0 and well depth](/assets/images/cmp/lj-potential.svg)

The equilibrium separation is where $$dU/dr = 0$$:

$$-\frac{12A}{r^{13}} + \frac{6B}{r^7} = 0 \quad\Rightarrow\quad r_0 = \left(\frac{2A}{B}\right)^{1/6}.$$

More generally, for $$U(r) = \dfrac{A}{r^m} - \dfrac{B}{r^n}$$ with $$m > n$$,

$$r_0 = \left(\frac{mA}{nB}\right)^{1/(m-n)}.$$

The binding energy is $$U(r_0)$$, the depth of the well. For the Lennard–Jones form it equals $$-B^2/4A$$.

**Demo:** *Drag the separation between two atoms and watch the force and energy; change the exponents $$m$$ and $$n$$* (in preparation)

## Cohesive energy and lattice energy

The **cohesive energy** is the energy needed to pull a crystal apart into neutral, isolated atoms at rest. It is the energy of the solid relative to the gas of free atoms.

The **lattice energy** of an ionic solid is the energy released when one mole of the solid forms from a gas of separated *ions*.

The two differ by the cost of making ions. Going from the solid to neutral atoms can be done in two ways, and both must give the same energy:

1. Solid $$\to$$ neutral atoms: $$E_c$$ (cohesive energy).
2. Solid $$\to$$ gaseous ions ($$E_L$$, lattice energy), then ions $$\to$$ neutral atoms by returning an electron from the anion to the cation (gain $$E_-$$, the electron affinity of the anion, then paying the ionization energy of the cation, $$E_+$$).

Putting these together:

$$E_c + E_+ - E_- = E_L \quad\Rightarrow\quad E_c = E_L - E_+ + E_-,$$

where $$E_+$$ is the ionization energy of the cation and $$E_-$$ is the electron affinity of the anion. For an ionic crystal, then,

$$\text{cohesive energy} = \text{lattice energy} - \text{total ionization energy}.$$

For a crystal that is not ionic, the cohesive energy is the lattice energy: there is no ion-formation step.

### Madelung energy

For an ionic crystal, the lattice energy comes mostly from the Coulomb attraction between ions. For NaCl-type crystals with nearest-neighbour separation $$r_0$$ the energy per ion pair is

$$U = -\frac{\alpha e^2}{4\pi\varepsilon_0 r_0}\left(1 - \frac1n\right),$$

where $$\alpha$$ is the **Madelung constant** (1.748 for NaCl, 1.763 for CsCl, 1.638 for ZnS) and $$n \sim 9$$ describes the repulsion, written as $$B/r^n$$. The geometrical sum behind $$\alpha$$ converges slowly because the Coulomb force is long-ranged, and it was done by Madelung and Ewald with clever tricks.

## What the static lattice model gets wrong

Treating atoms as sitting still at their equilibrium positions, with the energy $$U(r)$$, gets some things right and misses others.

**Equilibrium properties.**

- *Density and cohesive energy:* good, to a few percent (density about 5% accurate, cohesive energy to about 20–30%).
- *Bulk modulus:* the order of magnitude is right.
- *Heat capacity:* the model predicts $$C = 0$$, since the energy $$U$$ does not depend on temperature. In reality $$C$$ rises from zero and saturates at $$3R$$ (the Dulong–Petit value), as the sections on [lattice vibrations](../monatomic-chain/) and the [heat capacity](../heat-capacity/) explain.

**Transport properties.** A static lattice has no phonons to scatter the electrons, so it would conduct perfectly, with infinite electrical conductivity. Real resistivity comes from the vibrating lattice and from imperfections.

**Superconductivity.** In the BCS picture, an electron distorts the lattice as it passes, and a second electron is attracted to that distortion. This phonon exchange needs a lattice that can move.

## Bulk modulus from the pair potential

The **bulk modulus** measures how hard a material resists compression. Under a pressure change $$dP$$, a volume $$V$$ shrinks by $$dV$$. Hooke's law for volume gives $$dP = -B\,dV/V$$, so

$$B = -V\frac{dP}{dV}.$$

Thermodynamically, $$P = -dU/dV$$ at zero temperature, so

$$B = V\frac{d^2U}{dV^2},$$

where $$U$$ is the internal energy of the whole sample. If the solid has $$N$$ atoms, $$U = N u(r)$$ where $$u(r)$$ is the interaction energy per atom, and the volume is $$V = N v$$ with $$v$$ the volume per atom. The chain rule then depends on how $$v$$ varies with $$r$$, so it is done for each model. For atoms of volume $$v = \tfrac{4\pi}{3}r^3$$ (the model used in the lecture), $$dv = 4\pi r^2 dr$$ and

$$B = \frac{1}{12\pi r}\left.\frac{d^2u}{dr^2}\right\vert _{r_0}.$$

For the Lennard–Jones potential at $$r_0 = (2A/B_{LJ})^{1/6}$$ the second derivative is $$u''(r_0) = \dfrac{156A}{r_0^{14}} - \dfrac{42B_{LJ}}{r_0^8}$$, which with $$r_0^6 = 2A/B_{LJ}$$ becomes $$u''(r_0) = \dfrac{72A}{r_0^{14}}$$.

## Going deeper

*To be written: the Born–Mayer repulsive potential and the full Born–Haber cycle; the Ewald summation for the Madelung constant; why Lennard–Jones fits noble-gas crystals (Ar, Kr, Xe) but not metals; many-body forces; the quantum correction to the cohesive energy in solid helium.*

## Exercises

1. For the Lennard–Jones potential $$U = A/r^{12} - B/r^6$$, find the equilibrium separation. *(NET)*
2. A pair potential is $$U(r) = -\dfrac{\alpha}{r} + \dfrac{\beta}{r^8}$$. What is the ratio of the energy of attraction to the energy of repulsion at equilibrium? (A) 6 (B) 2 (C) 8 (D) 4
3. For $$U(r) = -\dfrac{\alpha}{r^2} + \dfrac{\beta}{r^{10}}$$, find the cohesive energy (the interaction energy at equilibrium). (A) $$-\tfrac25\alpha/r_0^2$$ (B) $$-\tfrac45\alpha/r_0^2$$ (C) $$-\tfrac15\alpha/r_0^2$$ (D) $$\tfrac15\alpha/r_0^2$$
4. Show that for the Lennard–Jones potential the equilibrium depth is $$-B^2/4A$$.
5. Why is the cohesive energy of an ionic crystal not equal to its lattice energy?

<details markdown="1"><summary>Answers</summary>

1. $$r_0 = (2A/B)^{1/6}$$.
2. At equilibrium the attractive energy has magnitude $$\alpha/r_0$$ and the repulsive energy is $$\beta/r_0^8$$. Setting $$U'(r_0) = 0$$ gives $$\alpha/r_0^2 = 8\beta/r_0^9$$, so $$\beta/r_0^8 = \alpha/(8r_0)$$. The ratio is **8**, answer (C).
3. $$U' = 0$$ gives $$2\alpha/r_0^3 = 10\beta/r_0^{11}$$, so $$\beta/r_0^{10} = \alpha/(5r_0^2)$$. Then $$U(r_0) = -\alpha/r_0^2 + \alpha/(5r_0^2) = -\tfrac45\,\alpha/r_0^2$$, answer (B).
4. Substitute $$r_0^6 = 2A/B$$: $$U(r_0) = \dfrac{A}{r_0^{12}} - \dfrac{B}{r_0^6} = \dfrac{B^2}{4A} - \dfrac{B^2}{2A} = -\dfrac{B^2}{4A}$$.
5. Lattice energy is measured relative to separated *ions*, cohesive energy relative to separated *neutral atoms*. They differ by the ionization energy of the cation minus the electron affinity of the anion: $$E_c = E_L - E_+ + E_-$$.

</details>
