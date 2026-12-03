---
title: "How the hard-disk demo works"
layout: course-section
parent: equipartition
---

This page explains the simulation of a gas of hard disks used in the section on the equipartition theorem: the model, the equations of motion, how collisions are handled, and what exactly the charts show. The demo is repeated here so you can experiment while you read.

<div class="eq-demo" data-demo="hard-disks"></div>

## The model

The system is a two-dimensional box, the unit square $0 \le x, y \le 1$, containing $N$ disks of radius $r$. Half of the disks are *light*, with mass $m_L = 1$; the other half are *heavy*, with mass $m_H = \mu$, where $\mu$ is the mass ratio set by the slider.

The disks are **hard**: they do not interact at all until they touch, and they cannot overlap. In terms of the potential energy between two disks a distance $d$ apart,

$$
U(d) =
\begin{cases}
\infty, & d < 2r,\\
0, & d \ge 2r.
\end{cases}
$$

The walls of the box act the same way on each disk. The Hamiltonian is therefore purely kinetic whenever the disks are not touching:

$$
H = \sum_{i=1}^{N} \frac{p_{x,i}^2 + p_{y,i}^2}{2m_i} .
$$

Each disk has two quadratic degrees of freedom, $p_x$ and $p_y$. The positions do not appear in $H$; they only restrict where the disks may be.

## Units and temperature

The simulation uses units in which the light mass is $m_L = 1$ and the side of the box is 1. The disks are isolated (no heat bath), so the total energy $E$ is conserved exactly. With two quadratic degrees of freedom per disk, equipartition predicts

$$
E = N \cdot 2 \cdot \tfrac{1}{2}k_BT = Nk_BT .
$$

The initial velocities are chosen so that $E = N$, which fixes $k_BT = 1$ in these units. The predictions shown as dashed lines in the charts are then

$$
\langle \text{KE} \rangle_{\text{light}} = \langle \text{KE} \rangle_{\text{heavy}} = k_BT = 1,
\qquad
\langle \tfrac{1}{2}mv_x^2 \rangle = \langle \tfrac{1}{2}mv_y^2 \rangle = \tfrac{1}{2}k_BT = 0.5 .
$$

## Motion between collisions

Between collisions each disk moves in a straight line at constant velocity. The simulation advances time in small steps $\Delta t$:

$$
x_i \to x_i + v_{x,i}\,\Delta t, \qquad y_i \to y_i + v_{y,i}\,\Delta t .
$$

The step is chosen afresh at every step so that even the fastest disk moves only a small fraction of its radius:

$$
\Delta t = \frac{0.3\, r}{v_{\max}} ,
$$

where $v_{\max}$ is the largest speed in the system at that moment. This guarantees that no collision is missed: two disks cannot pass through each other within one step.

## Collisions with the walls

If, after a step, a disk has crossed into a wall (for example $x_i < r$), it is reflected: its position is mirrored back inside the box, $x_i \to 2r - x_i$, and the corresponding velocity component is reversed, $v_{x,i} \to \lvert v_{x,i} \rvert$. The other component is unchanged. Wall collisions conserve energy but not momentum, since the walls are fixed.

## Collisions between disks

After every step the simulation checks every pair of disks $(i, j)$. A collision is processed when two conditions hold:

1. the disks overlap, $d_{ij} < 2r$, where $\mathbf{d} = \mathbf{r}_j - \mathbf{r}_i$; and
2. they are approaching each other, $(\mathbf{v}_j - \mathbf{v}_i) \cdot \mathbf{d} < 0$.

The second condition prevents a pair that has just collided, and is already separating, from being "collided" again on the next step.

### The collision rule

Smooth hard disks push on each other only along the line joining their centres. Let $\hat{\mathbf{n}} = \mathbf{d}/d$ be the unit vector along that line. The collision gives disk $i$ an impulse $\mathbf{J} = J\hat{\mathbf{n}}$ and disk $j$ the opposite impulse $-\mathbf{J}$, so momentum is conserved automatically:

$$
\mathbf{v}_i' = \mathbf{v}_i + \frac{J}{m_i}\hat{\mathbf{n}},
\qquad
\mathbf{v}_j' = \mathbf{v}_j - \frac{J}{m_j}\hat{\mathbf{n}} .
$$

The size of the impulse is fixed by energy conservation. Write $w = (\mathbf{v}_j - \mathbf{v}_i)\cdot\hat{\mathbf{n}}$ for the relative velocity along the line of centres. Only this component changes; the tangential components of both velocities are untouched. Requiring the kinetic energy to be the same before and after gives, apart from the trivial solution $J = 0$,

$$
J = \frac{2\,m_i m_j}{m_i + m_j}\, w .
$$

Since $w < 0$ for approaching disks, $J < 0$: disk $i$ is pushed backwards along $\hat{\mathbf{n}}$, away from disk $j$, and disk $j$ is pushed forwards, as it should be. The effect is that the normal component of the relative velocity is reversed, $w' = -w$, while the tangential component is unchanged.

<details>
<summary>Derivation of the impulse</summary>

Only the normal components change. Let $u_i = \mathbf{v}_i\cdot\hat{\mathbf{n}}$ and $u_j = \mathbf{v}_j\cdot\hat{\mathbf{n}}$, so $w = u_j - u_i$. After the collision, $u_i' = u_i + J/m_i$ and $u_j' = u_j - J/m_j$. Energy conservation requires

$$
m_i u_i^2 + m_j u_j^2 = m_i\left(u_i + \frac{J}{m_i}\right)^2 + m_j\left(u_j - \frac{J}{m_j}\right)^2 ,
$$

which simplifies to

$$
0 = 2J(u_i - u_j) + J^2\left(\frac{1}{m_i} + \frac{1}{m_j}\right).
$$

Dividing by $J \neq 0$ gives $J = 2(u_j - u_i)\big/\left(\tfrac{1}{m_i} + \tfrac{1}{m_j}\right) = \dfrac{2m_im_j}{m_i+m_j}\,w$.

</details>

### How energy is shared in a collision

This rule is what drives the system to equipartition, in two ways.

**Between directions.** Because the impulse acts along the line of centres, which points in a random direction in an oblique collision, a collision transfers momentum between the $x$ and $y$ components. Starting with all motion along $x$, the very first oblique collisions begin to feed energy into $y$.

**Between the two species.** In a head-on collision of a moving disk of mass $m_1$ with a disk of mass $m_2$ at rest, the fraction of the kinetic energy transferred is

$$
\frac{4 m_1 m_2}{(m_1 + m_2)^2} .
$$

This equals 1 for equal masses and is small when the masses are very different (about $0.15$ for a mass ratio of 25). That is why a large mass ratio makes the approach to equilibrium slow, even though the final state is the same.

## What the charts show

At every animation frame the simulation computes, over all disks of each kind,

$$
\overline{\text{KE}}_{\text{light}} = \frac{1}{N_L}\sum_{i \in \text{light}} \tfrac{1}{2}m_i v_i^2,
\qquad
\overline{\text{KE}}_{\text{heavy}} = \frac{1}{N_H}\sum_{i \in \text{heavy}} \tfrac{1}{2}m_i v_i^2,
$$

and, over all disks, the average energies in $x$ and $y$ motion,

$$
\frac{1}{N}\sum_i \tfrac{1}{2}m_i v_{x,i}^2, \qquad \frac{1}{N}\sum_i \tfrac{1}{2}m_i v_{y,i}^2 .
$$

These are averages over the particles at one instant, so they fluctuate. To make the trend easier to see, each curve is smoothed over time with an exponential moving average,

$$
s \to s + 0.04\,(\text{new value} - s),
$$

applied once per frame. This averages over roughly the last 25 frames.

The horizontal axis is simulation time. To keep the whole run visible, the chart stores one point per frame until it holds 400 points; it then discards every other point and from then on records every second frame, and so on. The curve therefore always spans the run from the start.

## Starting states

The disks start on a square grid, with a little random displacement so that they are not perfectly aligned, and which disks are heavy is chosen at random. The velocities depend on the starting state, but the total energy is always $E = N$:

| Starting state | Light disks | Heavy disks |
|---|---|---|
| Only light disks, moving along x | kinetic energy 2, moving in $\pm x$ | at rest |
| All disks moving along x | kinetic energy 1, moving in $\pm x$ | kinetic energy 1, moving in $\pm x$ |
| Only light disks moving | kinetic energy 2, random direction | at rest |
| Random directions, equal energies | kinetic energy 1, random direction | kinetic energy 1, random direction |

None of these is an equilibrium state. Every disk starts with the same speed (for its species), whereas in equilibrium the speeds are spread out according to the Maxwell distribution.

## Limitations

- **Time-stepping.** A more exact method is *event-driven* simulation, which calculates the exact time of the next collision and jumps straight to it. The time-stepped method used here is simpler and accurate enough for this purpose: collisions are detected within a fraction of a radius of where they should occur, and energy is still conserved exactly in each collision.
- **Not quite an ideal gas.** The disks have a finite size, so the gas is not ideal: its pressure differs from $Nk_BT/V$. The kinetic energy per degree of freedom, however, is not affected, because the hard-disk interaction does not appear in the Hamiltonian outside collisions. Equipartition holds for the momenta of any classical system.
- **Finite size.** With $N = 200$ disks, the instantaneous averages fluctuate by a few per cent about their equilibrium values. Fewer disks give larger fluctuations; the fluctuations decrease roughly as $1/\sqrt{N}$.

## Exercises

1. Show that the collision rule conserves the total momentum and the total kinetic energy of the two disks.
2. Show that, in a collision between equal masses, the two disks simply exchange their normal velocity components.
3. Derive the energy-transfer fraction $4m_1m_2/(m_1+m_2)^2$ for a head-on collision with a disk at rest.
4. In equilibrium, what is the ratio of the root-mean-square speeds of the heavy and light disks for a mass ratio of 25? Check it against the simulation by eye.
5. Why must the time step shrink when the disks are made smaller?

<details>
<summary>Answers</summary>

1. Momentum: the impulses on the two disks are equal and opposite. Energy: this is how $J$ was chosen (see the derivation).
2. With $m_i = m_j = m$, $J = mw$, so $u_i' = u_i + w = u_j$ and $u_j' = u_j - w = u_i$.
3. A head-on collision is one-dimensional, with $u_2 = 0$, so $w = -u_1$ and $u_2' = -J/m_2 = 2m_1u_1/(m_1+m_2)$. The fraction transferred is $\tfrac{1}{2}m_2u_2'^2 \big/ \tfrac{1}{2}m_1u_1^2 = 4m_1m_2/(m_1+m_2)^2$.
4. Both species have $\langle \tfrac{1}{2}mv^2 \rangle = k_BT$, so $v_{\text{rms}} \propto 1/\sqrt{m}$ and the ratio is $1/\sqrt{25} = 1/5$.
5. The step is set so that no disk moves more than $0.3\,r$ in one step; otherwise two small, fast disks could pass through each other without the overlap ever being detected.

</details>

<script src="{{ '/assets/js/equipartition-demos.js' | relative_url }}" defer></script>
