---
title: Lattices, unit cells and symmetry
layout: course-section
---

Many properties of a solid, such as whether it conducts, how it carries heat and how it scatters X-rays, follow from one fact: in a crystal the atoms repeat in space. This section sets up the language for that repetition.

## Lattice and basis

A **crystal** is a periodic arrangement of atoms, ions or molecules in space. A useful way to describe it is to split it into two parts:

$$\text{crystal} = \text{lattice} + \text{basis}.$$

The **lattice** is a mathematical object: an infinite, periodic array of points. The **basis** is the physical part: the group of atoms attached to every lattice point. A basis can be one atom (monatomic), two atoms (diatomic) or more.

A **Bravais lattice** is the set of points

$$\vec R = n_1 \vec a_1 + n_2 \vec a_2 + n_3 \vec a_3, \qquad n_1, n_2, n_3 \in \mathbb{Z},$$

where $$\vec a_1, \vec a_2, \vec a_3$$ are the **primitive lattice vectors**. The defining property is that the lattice looks exactly the same from every lattice point.

Lattice vectors are not unique. For a 2D rectangular lattice with spacings $$a$$ and $$b$$, the pairs $$(a\hat x,\ b\hat y)$$ and $$(a\hat x,\ a\hat x + b\hat y)$$ both generate the whole lattice. The pair $$(2a\hat x,\ \vec b)$$ does not: it skips every second point.

## Unit cells

A **unit cell** is a region which, translated by lattice vectors, fills all space without overlap. A **primitive unit cell** (PUC) contains exactly one lattice point. Counting points shared at corners, a parallelogram with points only at its four corners has $$4 \times \tfrac14 = 1$$ point, so it is primitive.

Every primitive cell has the same volume (area in 2D), $$\vert \vec a_1 \cdot (\vec a_2 \times \vec a_3)\vert $$. A cell with more than one lattice point is a **conventional** cell; it is often chosen because it shows the symmetry more clearly, as with the cubic cells of BCC and FCC.

Graphene is a good warning. Its carbon atoms sit on a honeycomb, but the honeycomb is **not** a Bravais lattice: neighbouring atoms see their surroundings rotated by $$60^\circ$$. Graphene is a triangular lattice with a two-atom basis, so its primitive cell has one lattice point but two carbon atoms.

### The Wigner–Seitz cell

The **Wigner–Seitz cell** is a primitive cell with a natural shape. To build it, draw lines from one lattice point to its neighbours, then draw the perpendicular bisector of each line. The smallest region enclosed around the point is the Wigner–Seitz cell. For a square lattice it is a square; for a triangular lattice it is a hexagon.

Its advantage is that it has the full symmetry of the lattice. The same construction applied to the reciprocal lattice gives the first Brillouin zone (see the section on [the reciprocal lattice](../reciprocal-lattice/)).

**Demo:** *Wigner–Seitz cell builder for any 2D lattice, with adjustable lattice vectors* (in preparation)

## Symmetry operations

A symmetry operation maps the lattice onto itself.

1. **Translation**: $$\vec r \to \vec r + \vec T$$, with $$\vec T$$ a lattice vector.
2. **Rotation**: an $$n$$-fold rotation is a rotation by $$2\pi/n$$.
3. **Reflection** in a plane.
4. **Inversion**: $$\vec r \to -\vec r$$.

### Only 1, 2, 3, 4 and 6-fold rotations

Translation symmetry restricts which rotations are allowed. Take two lattice points $$A$$ and $$B$$ a distance $$a$$ apart. Rotate the lattice by $$\theta$$ about $$A$$ and by $$-\theta$$ about $$B$$. The images $$B'$$ and $$A'$$ must also be lattice points, and they lie on a line parallel to $$AB$$, so their separation must be an integer multiple of $$a$$:

$$a(1 + 2\cos\theta) = m a \quad\Rightarrow\quad \cos\theta = \frac{m-1}{2}, \qquad m \in \mathbb{Z}.$$

Since $$\vert \cos\theta\vert  \le 1$$, the only choices are $$m = -1, 0, 1, 2, 3$$:

| $$m$$ | $$\cos\theta$$ | $$\theta$$ | rotation |
|---|---|---|---|
| 3 | 1 | $$2\pi$$ | 1-fold |
| 2 | 1/2 | $$\pi/3$$ | 6-fold |
| 1 | 0 | $$\pi/2$$ | 4-fold |
| 0 | −1/2 | $$2\pi/3$$ | 3-fold |
| −1 | −1 | $$\pi$$ | 2-fold |

A 5-fold axis is impossible: you cannot tile a plane with regular pentagons. (Quasicrystals do show 5-fold diffraction patterns, but they are not periodic.)

## Crystal systems and Bravais lattices

Classifying lattices by their symmetry gives a short list.

**In 2D:** 4 crystal systems and 5 Bravais lattices.

| Crystal system | Bravais lattices | Cell | Rotations |
|---|---|---|---|
| Oblique | oblique | $$a \ne b,\ \gamma \ne 90^\circ$$ | 2 |
| Rectangular | primitive, centred | $$a \ne b,\ \gamma = 90^\circ$$ | 2 |
| Square | square | $$a = b,\ \gamma = 90^\circ$$ | 4 |
| Hexagonal | hexagonal | $$a = b,\ \gamma = 120^\circ$$ | 6 |

**In 3D:** 7 crystal systems and 14 Bravais lattices.

| Crystal system | Cell | Bravais lattices |
|---|---|---|
| Cubic | $$a=b=c$$, all angles $$90^\circ$$ | SC, BCC, FCC |
| Tetragonal | $$a=b\ne c$$, all $$90^\circ$$ | simple, body-centred |
| Orthorhombic | $$a\ne b\ne c$$, all $$90^\circ$$ | simple, body-, face-, base-centred |
| Hexagonal | $$a=b\ne c$$, $$\gamma=120^\circ$$ | simple |
| Trigonal (rhombohedral) | $$a=b=c$$, equal angles $$\ne 90^\circ$$ | simple |
| Monoclinic | $$a\ne b\ne c$$, one angle $$\ne 90^\circ$$ | simple, base-centred |
| Triclinic | all different | simple |

Why only 14? Some centrings give nothing new. A base-centred tetragonal lattice, for example, is just a smaller simple tetragonal lattice rotated by $$45^\circ$$.

## Going deeper

*To be written: point groups and the 32 crystal classes; space groups (230) and how glide planes and screw axes arise; why point-group symmetry, not lattice symmetry, decides properties such as piezoelectricity.*

## Exercises

1. For a square lattice, which of the following are primitive cells? (a) a square of side $$a$$ with points at its corners; (b) a parallelogram spanned by $$a\hat x$$ and $$a\hat x + a\hat y$$; (c) a square of side $$a$$ shifted so that a lattice point sits at its centre; (d) a rectangle $$2a \times a$$. *(GATE 2018, adapted)*
2. How many distinct Bravais lattices exist in two dimensions? *(JEST 2016)*
3. A 2D lattice has three kinds of atoms: two of type 1, one of type 2 and one of type 3 per repeating unit, arranged on a triangular net of spacing $$A$$ such that the smallest repeating parallelogram has sides $$2A$$ at $$120^\circ$$. Find the area of the primitive cell. *(JEST 2015, adapted)*
4. Show that a 2D lattice with a 4-fold axis must be square. Why can't a rectangular lattice have one?
5. Draw the Wigner–Seitz cell of a 2D rectangular lattice with $$b = 2a$$.

<details markdown="1"><summary>Answers</summary>

1. (a), (b) and (c) contain one lattice point each and are primitive. (d) contains two.
2. Five.
3. $$(2A)^2 \sin 120^\circ = 2\sqrt3\, A^2$$.
4. A $$90^\circ$$ rotation takes $$\vec a_1$$ to a lattice vector of the same length perpendicular to it, so the lattice has two equal, perpendicular primitive vectors. In a rectangular lattice with $$a \ne b$$, rotating $$a\hat x$$ by $$90^\circ$$ gives $$a\hat y$$, which is not a lattice vector.
5. A rectangle of size $$a \times 2a$$ centred on the lattice point: for a rectangular lattice the nearest-neighbour bisectors already enclose the cell.

</details>
