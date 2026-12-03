---
title: Degrees of freedom
layout: course-section
---

The term *degree of freedom* is used in both classical mechanics and statistical mechanics, and **it does not mean the same thing in the two subjects.** This is a frequent source of confusion, so let us state both definitions side by side and compare them on examples.

Strictly speaking, degrees of freedom belong to statistical mechanics rather than to thermodynamics. We need them now because they determine the internal energy of a system, through the equipartition theorem, which we will meet shortly.

## In classical mechanics

> **Degrees of freedom (classical mechanics):** the number of generalised coordinates required to specify the configuration of the system.

**Example: a block on a movable incline.** A wedge of mass $M$ rests on a smooth horizontal floor, and a small block of mass $m$ slides on its inclined face. At first it may seem that we need three coordinates: the horizontal position of the wedge, and the $x$ and $y$ positions of the block. But the block is constrained to stay on the incline. It is enough to use

- $q_1$: the position of the wedge, measured from a fixed origin on the ground, and
- $q_2$: the distance of the block along the incline, measured from an origin attached to the wedge (which moves with it).

With these two coordinates we can write the Lagrangian and obtain the equations of motion. The system has **two** degrees of freedom in the sense of classical mechanics.

## In statistical mechanics

> **Degrees of freedom (statistical mechanics):** the number of independent phase-space variables appearing in the Hamiltonian.

To count them, write down the Hamiltonian of the system and ask: on how many independent position and momentum variables (or independent combinations of them) does it actually depend? This is not the standard textbook wording, but it is the simplest working definition and it gives the right count for everything we will do.

### Example 1: free particle in one dimension

$$
H = \frac{p^2}{2m} .
$$

Only the momentum $p$ appears; the position $x$ does not. The particle has **one** degree of freedom, the momentum.

### Example 2: block on a spring in one dimension

$$
H = \frac{p^2}{2m} + \frac{1}{2}kx^2 .
$$

Both $p$ and $x$ appear: **two** degrees of freedom.

Compare with classical mechanics, where both of these systems have *one* degree of freedom, since a single coordinate $x$ fixes the configuration. In statistical mechanics the momentum and the position each count separately, and a coordinate counts only if the energy depends on it.

### Example 3: two particles coupled by a spring

Two masses $m_1$ and $m_2$ on a line, joined by a spring of stiffness $k$:

$$
H = \frac{p_1^2}{2m_1} + \frac{p_2^2}{2m_2} + \frac{1}{2}k\,(x_1 - x_2)^2 .
$$

Four variables appear: $p_1$, $p_2$, $x_1$, $x_2$. But the positions appear only in the combination $x_1 - x_2$, so they do not contribute independently. (Expanding the square gives a cross term $-2x_1x_2$, and if you write the equations of motion you will see that $x_1$ and $x_2$ are coupled.) Removing one variable for this constraint leaves **three** degrees of freedom.

This becomes transparent with a change of variables. Define the centre-of-mass and relative coordinates

$$
x_c = \frac{m_1 x_1 + m_2 x_2}{m_1 + m_2}, \qquad x_r = x_1 - x_2 ,
$$

with conjugate momenta $p_c$ and $p_r$. The Hamiltonian separates:

$$
H = \frac{p_c^2}{2(m_1 + m_2)} + \frac{p_r^2}{2\mu} + \frac{1}{2}k\,x_r^2 ,
\qquad \mu = \frac{m_1 m_2}{m_1 + m_2} .
$$

The first term is the kinetic energy of the centre of mass; the remaining terms describe the relative motion, with $\mu$ the reduced mass (the same reduction that turns a two-body central-force problem into a one-body problem). Now we can simply count: two momenta ($p_c$, $p_r$) and one position ($x_r$). Three degrees of freedom.

In classical mechanics this system has **two** degrees of freedom: to specify its configuration we must still give both $x_c$ and $x_r$ (or both $x_1$ and $x_2$) at every instant, even though the energy does not depend on $x_c$.

### Summary

| System | Classical mechanics | Statistical mechanics |
|---|---|---|
| Free particle, 1D | 1 | 1 |
| Block on a spring, 1D | 1 | 2 |
| Two particles coupled by a spring, 1D | 2 | 3 |
| Block on a movable incline | 2 | — |

## A worked problem

> Three particles move in one dimension with the Hamiltonian
>
> $$
> H = \frac{p_1^2}{2m_1} + \frac{p_2^2}{2m_2} + \frac{p_3^2}{2m_3} + \frac{1}{2}k\,(q_1 + q_3 - 2q_2)^2 .
> $$
>
> What is the number of degrees of freedom according to statistical mechanics? (a) 3 (b) 6 (c) 5 (d) 4

Six phase-space variables appear. The three momenta $p_1$, $p_2$, $p_3$ appear independently. The three positions, however, appear only through the single combination

$$
\kappa = q_1 + q_3 - 2q_2 ,
$$

so together they contribute just one independent variable. (If the particles sit one after another on a line, $\kappa$ is a discrete second derivative.) The count is $3 + 1 = 4$, answer **(d)**.

Had there been an extra term such as $\tfrac{1}{2}k' q_4^2$ for a fourth coordinate, it would have added one more degree of freedom, since $q_4$ would appear on its own.

## Degrees of freedom of molecules

The most important application is to the molecules of a gas. The degrees of freedom of a molecule are of three kinds.

### Translational

Every molecule has a centre of mass, and its motion contributes

$$
H_{\text{trans}} = \frac{p_x^2 + p_y^2 + p_z^2}{2M} ,
$$

so $f_T = 3$ for **every** molecule. For a monatomic gas (helium, neon and the other noble gases) this is all there is.

### Rotational

Take a diatomic molecule and put its two atoms on the $z$ axis of a body-fixed frame. The rotational kinetic energy is

$$
H_{\text{rot}} = \tfrac{1}{2} I_x \omega_x^2 + \tfrac{1}{2} I_y \omega_y^2 + \tfrac{1}{2} I_z \omega_z^2 .
$$

The atoms are essentially points, so the moment of inertia about the axis through them is negligible, $I_z \approx 0$, and rotation about that axis costs no energy. Only two rotational terms survive: $f_R = 2$. The same holds for any **linear** molecule (CO$_2$, HCN). A **non-linear** molecule (H$_2$O) has a non-zero moment of inertia about all three body axes, so $f_R = 3$.

### Vibrational

A chemical bond can be modelled as a spring joining two masses. Each independent vibration is then a harmonic oscillator,

$$
H_{\text{vib}} = \frac{p^2}{2\mu} + \frac{1}{2}\mu\,\omega^2 x^2 ,
$$

which contributes **two** degrees of freedom: one momentum and one position. For a diatomic molecule there is one such vibration, so $f_V = 2$.

For larger molecules the vibrations to count are the independent *normal modes*, not the bonds. A molecule of $n$ atoms has $3n$ coordinates in all. Subtracting 3 for translation and 2 (linear) or 3 (non-linear) for rotation leaves

$$
\text{number of vibrational modes} =
\begin{cases}
3n - 5 & \text{linear},\\
3n - 6 & \text{non-linear}.
\end{cases}
$$

A linear triatomic molecule such as CO$_2$ therefore has 4 modes (symmetric stretch, antisymmetric stretch, and a bending mode in each of two perpendicular planes), giving $f_V = 8$. A non-linear triatomic molecule such as H$_2$O has 3 modes, giving $f_V = 6$. Counting two degrees of freedom per bond gives the right answer for a diatomic molecule but undercounts for larger molecules, because it misses the bending modes.

### Rigid and vibrating molecules

At ordinary temperatures vibrations are usually not excited (a quantum effect we will understand later), and the molecule behaves as if its bonds were rigid. At high temperatures the vibrations become active and must be counted as well.

| Molecule | Examples | $f_T$ | $f_R$ | $f_V$ | $f$ (rigid) | $f$ (with vibration) |
|---|---|---|---|---|---|---|
| Monatomic | He, Ne, Ar | 3 | 0 | 0 | 3 | 3 |
| Diatomic | H$_2$, O$_2$, N$_2$, CO | 3 | 2 | 2 | 5 | 7 |
| Linear triatomic | CO$_2$, HCN | 3 | 2 | 8 | 5 | 13 |
| Non-linear triatomic | H$_2$O, O$_3$ | 3 | 3 | 6 | 6 | 12 |

Every term in these Hamiltonians is *quadratic* in its variable (a square of a momentum, an angular velocity or a displacement). This will matter in the next two sections, where these numbers determine the internal energy.

## Exercises

Find the number of degrees of freedom in the sense of classical mechanics and in the sense of statistical mechanics.

1. A free particle in three dimensions.
2. A particle in a three-dimensional isotropic harmonic potential, $V = \tfrac{1}{2}k(x^2 + y^2 + z^2)$.
3. $N$ non-interacting free particles in a three-dimensional box.
4. Three equal masses on a line, joined by two identical springs (mass 1 to mass 2, and mass 2 to mass 3).
5. Two masses on a line, each attached to a fixed wall by its own spring, and joined to each other by a third spring.
6. Write the Hamiltonian of the block on the movable incline in terms of $q_1$, $q_2$ and their conjugate momenta, and count its degrees of freedom in the sense of statistical mechanics.
7. Ammonia, NH$_3$, is a non-linear molecule of four atoms. Find $f_T$, $f_R$ and $f_V$, and the total $f$ with and without vibrations.
8. In the worked problem above, how many degrees of freedom would there be if the potential were $\tfrac{1}{2}k(q_1 - q_2)^2 + \tfrac{1}{2}k(q_2 - q_3)^2$ instead?

<details markdown="1">
<summary>Answers</summary>

1. Classical 3; statistical 3 (the three momenta).
2. Classical 3; statistical 6.
3. Classical $3N$; statistical $3N$.
4. Classical 3; statistical 5 (three momenta, plus $x_1 - x_2$ and $x_2 - x_3$).
5. Classical 2; statistical 4 (the wall springs make $x_1$ and $x_2$ appear independently).
6. The energy depends on both momenta and on $q_2$ (through the gravitational potential energy of the block), but not on $q_1$, so there are 3.
7. $f_T = 3$, $f_R = 3$, and $3 \times 4 - 6 = 6$ vibrational modes, so $f_V = 12$. Rigid: $f = 6$; with vibrations: $f = 18$.
8. Five: three momenta and the two independent combinations $q_1 - q_2$ and $q_2 - q_3$.

</details>
