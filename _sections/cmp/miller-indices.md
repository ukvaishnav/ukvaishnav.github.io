---
title: Miller indices and atomic densities
layout: course-section
---

To talk about diffraction, cleavage or surfaces we need a way to name planes and directions in a crystal. Miller indices do this with three integers.

## Finding the Miller indices of a plane

Take axes along the conventional cell edges $$a, b, c$$. For a plane:

1. Find where it cuts the axes, $$OA,\ OB,\ OC$$, in units of $$a, b, c$$.
2. Take reciprocals of these numbers.
3. Reduce them to the smallest integers with the same ratio.

$$h : k : l = \frac{a}{OA} : \frac{b}{OB} : \frac{c}{OC}.$$

The result is written $$(hkl)$$. A plane parallel to an axis cuts it at infinity, so that index is zero. A negative intercept gives a bar: $$(1\bar{1}0)$$.

**Examples** (cubic cell):

| Intercepts | Reciprocals | Plane |
|---|---|---|
| $$a,\ \infty,\ \infty$$ | 1, 0, 0 | $$(100)$$ |
| $$\infty,\ b,\ \infty$$ | 0, 1, 0 | $$(010)$$ |
| $$a,\ b,\ \infty$$ | 1, 1, 0 | $$(110)$$ |
| $$a,\ b,\ c$$ | 1, 1, 1 | $$(111)$$ |
| $$a,\ b,\ 2c$$ | 1, 1, ½ | $$(221)$$ |
| $$2a,\ 3b,\ -c$$ (example) | ½, ⅓, −1 | $$(32\bar6)$$ |

A plane at $$a/2$$ on the $$x$$-axis has reciprocal 2. Strictly this is the $$(200)$$ plane, which is parallel to $$(100)$$ with half the spacing. In crystallography the distinction matters (see the section on [diffraction](../diffraction/)), so we keep $$(200)$$ rather than reducing it.

**Notation.** $$(hkl)$$ is one plane (family of parallel planes); $$\{hkl\}$$ is all planes equivalent to it by symmetry, e.g. $$\{100\}$$ for the six cube faces. A direction $$h\hat x + k\hat y + l\hat z$$ is written $$[hkl]$$; the set of equivalent directions is $$\langle hkl \rangle$$. In a cubic crystal, $$[hkl]$$ is perpendicular to $$(hkl)$$.

## Spacing between planes

Write the plane as $$\hat n \cdot \vec r = d$$, where $$\hat n = (n_x, n_y, n_z)$$ is the unit normal and $$d$$ is its distance from the origin. Dividing by $$d$$:

$$n_x \frac{x}{d} + n_y \frac{y}{d} + n_z \frac{z}{d} = 1.$$

In intercept form the same plane is

$$h\frac{x}{a} + k\frac{y}{b} + l\frac{z}{c} = 1.$$

Comparing, $$n_x/d = h/a$$ and so on. Since $$n_x^2 + n_y^2 + n_z^2 = 1$$,

$$\frac{1}{d_{hkl}^2} = \frac{h^2}{a^2} + \frac{k^2}{b^2} + \frac{l^2}{c^2}.$$

This holds whenever the axes are orthogonal. Special cases:

$$\text{cubic: } d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}, \qquad \text{tetragonal: } \frac{1}{d^2} = \frac{h^2+k^2}{a^2} + \frac{l^2}{c^2}.$$

For hexagonal lattices, where the axes are not orthogonal,

$$\frac{1}{d_{hkl}^2} = \frac{4}{3}\,\frac{h^2 + hk + k^2}{a^2} + \frac{l^2}{c^2}.$$

The cleanest derivation of all of these uses the reciprocal lattice, where $$d_{hkl} = 2\pi/\vert \vec G_{hkl}\vert $$.

## Density of atoms

For atoms of mass $$m$$ sitting only on lattice sites (monatomic basis), count the effective number of atoms per cell,

$$N_\text{eff} = n_\text{body} + \tfrac12 n_\text{face} + \tfrac14 n_\text{edge} + \tfrac18 n_\text{corner},$$

since a face atom is shared by 2 cells, an edge atom by 4 and a corner atom by 8. Then three densities follow.

**Volume density:** $$\rho_V = N_\text{eff}\, m / a^3$$. For SC, BCC and FCC, $$N_\text{eff} = 1, 2, 4$$.

**Planar density:** mass of atoms in a plane per unit area. Count each atom by the fraction of it inside the chosen area (a corner of a square takes $$90^\circ/360^\circ = \tfrac14$$, a corner of an equilateral triangle $$60^\circ/360^\circ = \tfrac16$$).

| | $$(100)$$ | $$(110)$$ | $$(111)$$ |
|---|---|---|---|
| SC | $$m/a^2$$ | $$m/(\sqrt2 a^2)$$ | $$m/(\sqrt3 a^2)$$ |
| BCC | $$m/a^2$$ | $$\sqrt2\, m/a^2$$ | $$m/(\sqrt3 a^2)$$ |
| FCC | $$2m/a^2$$ | $$\sqrt2\, m/a^2$$ | $$4m/(\sqrt3 a^2)$$ |

Two useful checks: the body-centre atom of BCC is not on the $$(111)$$ plane through the three face-diagonal corners, since $$\tfrac12 + \tfrac12 + \tfrac12 \ne 1$$; and $$(111)$$ is the densest plane in FCC, which is why FCC metals slip on it.

**Linear density:** mass per unit length along a direction. For SC, $$\rho_{[100]} = m/a$$, $$\rho_{[110]} = m/(\sqrt2 a)$$, $$\rho_{[111]} = m/(\sqrt3 a)$$. In BCC the body diagonal picks up the centre atom, so $$\rho_{[111]} = 2m/(\sqrt3 a)$$, the densest direction.

## Going deeper

*To be written: Miller–Bravais four-index notation $$(hkil)$$ for hexagonal crystals; zone axes and the Weiss zone law; stereographic projection.*

## Exercises

1. Find the Miller indices of planes with intercepts (a) $$(a, 0, 0), (0, 2b, 0), (0, 0, 3c)$$; (b) $$(a/2, 0, 0), (0, b, 0)$$, parallel to $$z$$; (c) $$(a/3, 0, 0), (0, b/3, 0), (0, 0, c/2)$$.
2. Find the Miller indices of the plane through $$(0,0,1)$$, $$(1,0,0)$$ and $$(\tfrac12, \tfrac14, \tfrac12)$$ in units of the cubic lattice constant. *(GATE 2014)*
3. A simple cubic crystal with lattice constant $$a_c$$ transforms below a critical temperature into a tetragonal structure with $$a_t = b_t = \sqrt2\, a_c$$ and $$c_t = 2a_c$$. Find the ratio of the $$(101)$$ spacings, $$d^c_{101}/d^t_{101}$$. *(GATE 2012)*
4. Find the planar density of the $$(110)$$ plane in an FCC crystal.

<details markdown="1"><summary>Answers</summary>

1. (a) $$1 : \tfrac12 : \tfrac13 = (632)$$; (b) $$(210)$$; (c) $$(332)$$.
2. With $$x/OA + y/OB + z/OC = 1$$: $$OC = 1$$, $$OA = 1$$, and the third point gives $$OB = 2$$. So $$h:k:l = 1 : \tfrac12 : 1$$, i.e. $$(212)$$.
3. $$d^c_{101} = a_c/\sqrt2$$, $$d^t_{101} = \big(1/a_t^2 + 1/c_t^2\big)^{-1/2} = 2a_c/\sqrt3$$. Ratio $$= \sqrt{3/8}$$.
4. The $$(110)$$ rectangle is $$a \times \sqrt2 a$$; it contains $$4 \times \tfrac14$$ corner atoms and $$2 \times \tfrac12$$ face-centre atoms, so 2 atoms and $$\rho = \sqrt2\, m/a^2$$.

</details>
