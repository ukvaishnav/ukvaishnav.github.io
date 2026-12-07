---
title: Common crystal structures
layout: course-section
---

A handful of structures cover most elements and simple compounds. For each one we want the same few numbers: atoms per cell, nearest-neighbour distance, coordination number and packing fraction.

Treat atoms as hard spheres of radius $$r$$ that touch their nearest neighbours. The **atomic packing fraction** is

$$\text{APF} = \frac{\text{volume occupied by atoms}}{\text{volume of cell}} = \frac{N_\text{eff}\cdot \tfrac43 \pi r^3}{a^3}.$$

The **coordination number** is the number of nearest neighbours.

## Simple cubic (SC)

Atoms at the cube corners touch along the edge, so $$a = 2r$$.

- $$N_\text{eff} = 8 \times \tfrac18 = 1$$ (primitive)
- Neighbours: 6 at $$a$$, 12 at $$\sqrt2 a$$, 8 at $$\sqrt3 a$$
- $$\text{APF} = \pi/6 \approx 0.52$$

Only polonium crystallizes in this structure: it wastes almost half the space.

## Body-centred cubic (BCC)

Atoms touch along the body diagonal, so $$4r = \sqrt3 a$$.

- $$N_\text{eff} = 8 \times \tfrac18 + 1 = 2$$ (conventional cell is not primitive)
- Neighbours: 8 at $$\sqrt3 a/2$$, 6 at $$a$$, 12 at $$\sqrt2 a$$
- $$\text{APF} = \sqrt3\pi/8 \approx 0.68$$

Examples: Fe (at room temperature), Na, K, Cr, W.

## Face-centred cubic (FCC)

Atoms touch along the face diagonal, so $$4r = \sqrt2 a$$.

- $$N_\text{eff} = 6 \times \tfrac12 + 8 \times \tfrac18 = 4$$
- Neighbours: 12 at $$a/\sqrt2$$, 6 at $$a$$, 24 at $$\sqrt{3/2}\,a$$
- $$\text{APF} = \pi/(3\sqrt2) \approx 0.74$$

Examples: Cu, Al, Ag, Au, Ni.

## Hexagonal close-packed (HCP)

Close-packed layers of spheres stack as ABAB… . In each layer an atom has 6 neighbours at $$a = 2r$$, plus 3 above and 3 below, so the coordination number is 12.

For ideal stacking, an atom of layer B sits above the centroid of a triangle of layer A, at height $$c/2$$. The distance to the triangle's corners is $$a$$:

$$\left(\frac{c}{2}\right)^2 + \left(\frac{a}{\sqrt3}\right)^2 = a^2 \quad\Rightarrow\quad \frac{c}{a} = \sqrt{\frac{8}{3}} \approx 1.633.$$

The hexagonal prism contains $$N_\text{eff} = 3 + 12 \times \tfrac16 + 2 \times \tfrac12 = 6$$ atoms. Its volume is $$\tfrac{3\sqrt3}{2} a^2 c$$, which gives $$\text{APF} = \pi/(3\sqrt2) \approx 0.74$$, the same as FCC.

FCC and HCP are the two **close-packed** structures (APF 0.74, coordination 12). FCC is the stacking ABCABC… seen along a body diagonal. SC and BCC are loosely packed. Examples of HCP: Zn, Mg, Cd, Ti.

**Demo:** *Stacking close-packed layers as ABAB or ABCABC, with the FCC cube highlighted* (in preparation)

## Diamond

Carbon in diamond is $$sp^3$$ bonded, with 4 neighbours at the corners of a tetrahedron. The structure is FCC with a two-atom basis at $$(0,0,0)$$ and $$(\tfrac14, \tfrac14, \tfrac14)a$$; equivalently, an FCC lattice with 4 extra atoms in half of the tetrahedral voids.

- $$N_\text{eff} = 4 + 4 = 8$$
- Nearest-neighbour distance $$\sqrt3 a/4 = 2r$$
- $$\text{APF} = \sqrt3\pi/16 \approx 0.34$$

Si and Ge have the same structure. Seen from the top of the cube, the atoms sit at heights $$0, \tfrac14, \tfrac12, \tfrac34$$ of the cell.

## Zinc blende (ZnS)

The diamond structure with the two basis sites occupied by different atoms: Zn on the FCC sites, S in four tetrahedral voids. Four ZnS units per cell; each atom has 4 neighbours of the other kind at $$\sqrt3 a/4 = r_\text{Zn} + r_\text{S}$$. GaAs has this structure.

## Sodium chloride (NaCl)

Two interpenetrating FCC lattices, one of Na$$^+$$ and one of Cl$$^-$$, shifted by $$a/2$$ along a cube edge. Equivalently, an FCC lattice with a basis of Cl at $$0$$ and Na at $$(\tfrac12, 0, 0)a$$.

- 4 NaCl units per cell
- Each ion has 6 neighbours of the other kind; $$a = 2(r_\text{Na} + r_\text{Cl})$$
- $$\text{APF} = \dfrac{4 \cdot \tfrac43\pi(r_\text{Na}^3 + r_\text{Cl}^3)}{a^3}$$

## Cesium chloride (CsCl)

Two interpenetrating simple cubic lattices: Cl$$^-$$ at the corners, Cs$$^+$$ at the body centre. It looks like BCC, but since the two sites hold different ions the lattice is **simple cubic with a two-ion basis**.

- 1 CsCl unit per cell
- 8 neighbours of the other kind; $$\sqrt3 a/2 = r_\text{Cs} + r_\text{Cl}$$
- 6 second neighbours (same kind) at $$a$$

## Graphene

A single sheet of $$sp^2$$-bonded carbon on a honeycomb. As discussed in the section on [lattices](../lattices/), the honeycomb is a triangular lattice with a two-atom basis (A and B sites). With carbon–carbon distance $$a_\text{cc}$$, the lattice constant is $$\vert \vec a_1\vert  = \sqrt3\, a_\text{cc}$$.

Treating atoms as discs with $$a_\text{cc} = 2r$$, a hexagon of area $$\tfrac{3\sqrt3}{2} a_\text{cc}^2$$ holds 2 atoms, and the area fraction is $$\pi/(3\sqrt3) \approx 0.60$$.

## Summary

| Structure | $$N_\text{eff}$$ | Coordination | n.n. distance | APF |
|---|---|---|---|---|
| SC | 1 | 6 | $$a$$ | 0.52 |
| BCC | 2 | 8 | $$\sqrt3 a/2$$ | 0.68 |
| FCC | 4 | 12 | $$a/\sqrt2$$ | 0.74 |
| HCP | 6 | 12 | $$a$$ | 0.74 |
| Diamond | 8 | 4 | $$\sqrt3 a/4$$ | 0.34 |

## Going deeper

*To be written: radius-ratio rules for ionic crystals (why NaCl has coordination 6 and CsCl has 8); the wurtzite structure; the Kepler conjecture and why 0.74 is the densest packing; stacking faults and polytypes.*

## Exercises

1. Hard discs of radius $$R$$ are packed on a 2D triangular lattice. What fraction of the area do they cover? *(NET 2018)*
2. Atoms of radius $$R$$ form an FCC lattice in which each atom touches its nearest neighbours. A smaller atom of radius $$r$$ is placed at the midpoint of a cube edge so that it just touches the two large atoms at the ends of that edge. Find $$r/R$$. *(GATE 2016)*
3. A metal changes from FCC to SC with no change in volume. Find the ratio of nearest-neighbour distances $$d_\text{fcc}/d_\text{sc}$$. (Use $$2^{1/3} = 1.26$$.) *(JEST 2013)*
4. A metal with atomic mass 100 has a BCC structure with $$a = 4$$ Å. Find its density and the number of atoms in 10 g.
5. NaCl has 4 formula units per cell and $$a = 5.64$$ Å. Find its density (molar mass 58.5 g/mol).

<details markdown="1"><summary>Answers</summary>

1. The triangle of side $$2R$$ contains $$3 \times \tfrac16 = \tfrac12$$ disc, so the fraction is $$\tfrac12\pi R^2 / (\sqrt3 R^2) = \pi/(2\sqrt3) \approx 0.91$$.
2. From $$4R = \sqrt2 a$$ and $$a = 2R + 2r$$: $$r/R = \sqrt2 - 1 \approx 0.414$$.
3. Same mass and volume means the same density, so $$4/a_\text{fcc}^3 = 1/a_\text{sc}^3$$ and $$a_\text{fcc} = 2^{2/3} a_\text{sc}$$. Then $$d_\text{fcc}/d_\text{sc} = 2^{2/3}/\sqrt2 = 2^{1/6} \approx 1.122$$.
4. $$\rho = 2M/(N_A a^3) \approx 5.19 \times 10^3$$ kg/m$$^3$$; 10 g holds $$10 \times 6.02\times10^{23}/100 \approx 6.0 \times 10^{22}$$ atoms.
5. $$\rho = 4 \times 58.5 / (6.02\times10^{23} \times (5.64\times10^{-8})^3)\ \text{g/cm}^3 \approx 2.17$$ g/cm$$^3$$.

</details>
