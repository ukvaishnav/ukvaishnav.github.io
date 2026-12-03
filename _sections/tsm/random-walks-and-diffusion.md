---
title: Random walks in two dimensions, with memory, and diffusion
layout: course-section
---

The one-dimensional random walk of the previous section extends in several directions. The walker can move on a lattice in two or three dimensions. Its steps can have memory, so that the walk is no longer Markovian. And when steps become small and frequent, the walk turns into **diffusion**, described by a differential equation for the probability. This section takes these up in turn.

## Walks on two-dimensional lattices

On a **square lattice**, each site has four nearest neighbours. At each step the walker jumps to one of them: in the $+x$, $+y$, $-x$ or $-y$ direction with probabilities $p$, $q$, $r$, $s$, with $p + q + r + s = 1$. On a **triangular lattice** each site has six neighbours, with probabilities $p_1, \dots, p_6$ adding up to 1; for an unbiased walk each is $\tfrac16$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rw-lattices.svg' | relative_url }}" alt="A square lattice with four arrows from the walker labelled p, q, r, s, and a triangular lattice with six arrows">
  <figcaption>Random walks on a square lattice (four possible jumps) and a triangular lattice (six possible jumps).</figcaption>
</figure>

The method is the same as in one dimension. If the walk is Markovian and the jump probabilities do not depend on position, the probability of a trajectory depends only on how many steps of each kind it contains. To find the probability of reaching a given point, we count the trajectories and multiply by the probability of each.

To return to the starting point on a square lattice, the walker must take as many steps in $+x$ as in $-x$, and as many in $+y$ as in $-y$.

**Example.** On a square lattice, the probabilities of jumping in the $+x$, $+y$ and $-x$ directions are $\tfrac14$, $\tfrac12$ and $\tfrac15$, so the probability of a $-y$ jump is $s = 1 - \tfrac14 - \tfrac12 - \tfrac15 = \tfrac1{20}$. What is the probability of returning to the origin after 4 steps?

A 4-step walk returns to the origin if it uses one step in each direction, or two steps each way along one axis. Consider first the walks with one step in each direction, R, U, L and D (right, up, left, down). Each has probability

$$
pqrs = \frac14 \cdot \frac12 \cdot \frac15 \cdot \frac1{20} = \frac{1}{800} .
$$

The four steps can be ordered in $4! = 24$ ways, giving $24/800 = 3/100$. If the walker is not allowed to retrace its path (no R next to L, no U next to D), only the walks around a square remain: 4 choices for the first step, 2 for the second (it must turn), and then 1 and 1. That is $4 \times 2 = 8$ walks, with total probability $8/800 = 1/100$.

Without that restriction, we must also include walks such as R L R L. There are $\binom42 = 6$ orderings of two R and two L steps, each with probability $p^2r^2 = 1/400$, and likewise 6 orderings of two U and two D steps, each with probability $q^2s^2 = 1/1600$. In total,

$$
P(\text{back at the origin after 4 steps}) = \frac{24}{800} + \frac{6}{400} + \frac{6}{1600} \approx 0.049 .
$$

**Example (NET 2016).** An unbiased walker on a triangular lattice: what is the probability that it is back at the start after exactly three steps?

Each jump has probability $\tfrac16$, so every three-step trajectory has probability $(1/6)^3 = 1/216$. In three steps the walker cannot go out and straight back (that takes an even number of steps), so it must go around a triangle. The first step can go in any of 6 directions; the second must turn by $60°$ to one side or the other (2 choices); the third is then fixed. That gives $6 \times 2 \times 1 = 12$ trajectories, and

$$
P = \frac{12}{216} = \frac{1}{18} .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rw-triangles.svg' | relative_url }}" alt="Six triangles around a central lattice point; each can be traced in two directions">
  <figcaption>Returning to the start in three steps on a triangular lattice means going around one of the six triangles that touch the starting point, in either direction.</figcaption>
</figure>

## Walks with memory

In the Markovian walk, the next step depends only on where the walker is, not on how it got there. Many real processes remember something of their past. A molecule in a gas keeps moving in the same direction until its next collision. A bacterium swims in a straight run before tumbling to a new direction.

The simplest walk with memory is the **persistent random walk**. After the first step (taken left or right with probability $\tfrac12$), the walker **repeats its previous step with probability $a$** and reverses it with probability $1 - a$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rw-persistent.svg' | relative_url }}" alt="Six sample paths each for repeat probabilities a = 0.2, 0.5 and 0.9; for a = 0.2 the paths zigzag and spread little, for a = 0.9 they have long straight runs and spread widely">
  <figcaption>Persistent random walks. For $a = 0.5$ there is no memory and we recover the ordinary unbiased walk. For $a < 0.5$ the walker tends to reverse and spreads slowly; for $a > 0.5$ it makes long runs in one direction and spreads quickly.</figcaption>
</figure>

The walker's position alone no longer determines what it does next: we need to know the direction of its last step too. In terms of positions, the walk is **non-Markovian**:

$$
P(x_n \mid x_0, x_1, \dots, x_{n-1}) = P(x_n \mid x_{n-2}, x_{n-1}) \ne P(x_n \mid x_{n-1}) .
$$

Its memory is short, though: it reaches back only one step. (A walk in which the walker remembers its *entire* history and repeats a randomly chosen earlier step is called the **elephant random walk**, after the proverbial memory of elephants.)

**Example (NET 2024).** A walker starts at $x=0$ and its first step takes it to $x = 1$. After that it repeats the previous direction with probability $a$. What is the probability that it is at $x = 1$ again at $t = 3$?

From $x_1 = 1$ there are two trajectories that return to $x = 1$ in two steps:

- right, then left: $(x_1, x_2, x_3) = (1, 2, 1)$. The second step repeats the first (probability $a$); the third reverses it ($1 - a$). Probability $a(1-a)$.
- left, then right: $(1, 0, 1)$. The second step reverses the first ($1 - a$), and the third reverses again ($1 - a$). Probability $(1-a)^2$.

Adding them,

$$
P(x_3 = 1 \mid x_0 = 0, x_1 = 1) = a(1-a) + (1-a)^2 = 1 - a .
$$

Unlike in a Markovian walk, the two trajectories have different probabilities even though they start and end at the same points.

### Correlations and spreading

The memory shows up in the correlation between steps. Each step equals the previous one with probability $a$ and its negative with probability $1-a$, so

$$
\langle \xi_{k+1}\xi_k \rangle = a - (1-a) = 2a - 1 \equiv r ,
$$

and repeating the argument, $\langle \xi_{k+j}\xi_k \rangle = r^{\,j}$. The correlation decays geometrically with the separation $j$ between steps. For $a = \tfrac12$, $r = 0$ and the steps are independent.

The steps still average to zero, so $\langle x_n \rangle = 0$. But now the cross terms in $\langle x_n^2 \rangle = \sum_{i,j}\langle \xi_i\xi_j \rangle$ no longer vanish:

$$
\operatorname{Var}(x_n) = \sum_{i,j} r^{\lvert i-j\rvert} = n + 2\sum_{j=1}^{n-1}(n - j)\,r^{\,j} .
$$

Summing the series,

$$
\operatorname{Var}(x_n) = n\,\frac{1+r}{1-r} - \frac{2r(1 - r^n)}{(1-r)^2} \;\approx\; \frac{a}{1-a}\, n \quad \text{for large } n .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rw-persistent-variance.svg' | relative_url }}" alt="Variance against number of steps for a = 0.2, 0.5 and 0.8; all three are straight lines with slopes 0.25, 1 and 4">
  <figcaption>The variance of a persistent walk still grows linearly with $n$; only the rate changes. A walker that tends to keep going ($a = 0.8$) spreads four times faster than a memoryless one; a walker that tends to reverse ($a = 0.2$) four times slower.</figcaption>
</figure>

So even with memory, the variance grows in proportion to $n$ at long times. The memory changes only the rate. This is general: as long as correlations die away quickly, the long-time motion is diffusive. You can check this formula with the "persistent steps" option in the simulation in the previous section.

## The master equation

So far we have found the probability distribution by counting paths. A more powerful method, which works for much more complicated processes, is to follow how the distribution changes from one step to the next.

Let $P(m, n)$ be the probability that the walker is at site $m$ after $n$ steps. To be at $m$ after $n+1$ steps, the walker must have been at $m - 1$ and stepped right, or at $m + 1$ and stepped left:

$$
P(m, n+1) = p\,P(m-1, n) + q\,P(m+1, n) .
$$

This is the **master equation** for the random walk. It is easiest to read in terms of a large number of walkers, with $P(m,n)$ the fraction of them at site $m$. All the walkers at $m$ leave in the next step. They are replaced by a fraction $p$ of those at $m - 1$ and a fraction $q$ of those at $m + 1$.

Since $p + q = 1$, we can subtract $P(m, n)$ from both sides and write it as

$$
P(m, n+1) - P(m, n) = p\left[P(m-1, n) - P(m, n)\right] + q\left[P(m+1, n) - P(m, n)\right] ,
$$

the change in the probability at $m$ = flow in from the neighbours minus flow out. The master equation applies to Markov processes in general: only the current distribution and the jump probabilities enter.

You can check that the binomial distribution satisfies the master equation (exercise 4). Starting from $P(m, 0) = 1$ at $m = 0$ and zero elsewhere, the master equation generates Pascal's triangle row by row.

## From random walk to diffusion

Now let each step have length $\ell$ and take time $\tau$, and look at the walk on scales much larger than $\ell$ and $\tau$. Write $x = m\ell$, $t = n\tau$, and treat $P(x, t)$ as a smooth function. Expanding the master equation in Taylor series,

$$
P(x, t + \tau) \approx P + \tau\,\frac{\partial P}{\partial t}, \qquad
P(x \pm \ell, t) \approx P \pm \ell\,\frac{\partial P}{\partial x} + \frac{\ell^2}{2}\,\frac{\partial^2 P}{\partial x^2} ,
$$

and substituting,

$$
\tau\,\frac{\partial P}{\partial t} = -(p - q)\,\ell\,\frac{\partial P}{\partial x} + \frac{\ell^2}{2}\,\frac{\partial^2 P}{\partial x^2} .
$$

For the unbiased walk ($p = q$) the first term on the right vanishes, and we get the **diffusion equation**

$$
\frac{\partial P}{\partial t} = D\,\frac{\partial^2 P}{\partial x^2}, \qquad D = \frac{\ell^2}{2\tau} .
$$

$D$ is the **diffusion constant**, with units of length²/time. (With a bias, there is also a drift term $-v\,\partial P/\partial x$ with $v = (p - q)\ell/\tau$. For both terms to survive in the continuum limit, $p - q$ must be small, of order $\ell$.)

The solution for a walker starting at $x = 0$ is a Gaussian that spreads with time,

$$
P(x, t) = \frac{1}{\sqrt{4\pi D t}}\, e^{-x^2/4Dt} ,
$$

which you can check by substituting it into the equation. Its variance is

$$
\langle x^2 \rangle = 2Dt ,
$$

in agreement with the discrete result: $\operatorname{Var}(x_n) = n\ell^2 = (t/\tau)\ell^2 = 2Dt$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rw-diffusion.svg' | relative_url }}" alt="Left: Gaussian curves that become lower and wider as Dt increases from 0.25 to 4. Right: a tangled two-dimensional random path">
  <figcaption>Left: the solution of the diffusion equation spreads out as time goes on, keeping the total probability fixed. Right: a random walk in two dimensions with many small steps, which looks like the path of a Brownian particle.</figcaption>
</figure>

### Fick's law

Diffusion was first described not for probabilities but for concentrations. **Fick's law** states that particles flow from regions of high density to regions of low density, with a current proportional to the density gradient:

$$
\mathbf{J} = -D\,\nabla\rho .
$$

Particles are conserved, so the density obeys the continuity equation $\partial\rho/\partial t + \nabla\cdot\mathbf{J} = 0$. Combining the two gives

$$
\frac{\partial \rho}{\partial t} = D\,\nabla^2\rho ,
$$

the same equation as for the probability of a single walker. This is no coincidence. A dilute dye contains many particles, each performing its own independent random walk, so the density of dye is just the number of particles times the probability distribution of one of them. Fick's law is the macroscopic face of the random walk.

### More dimensions

In $d$ dimensions, each Cartesian component performs an independent one-dimensional walk, contributing $2Dt$ to the mean square displacement. So

$$
\langle r^2 \rangle = \langle (\Delta x)^2 \rangle + \langle (\Delta y)^2 \rangle + \cdots = 2d\,D\,t ,
$$

that is, $2Dt$ in one dimension, $4Dt$ in two and $6Dt$ in three. The linear growth with time is the same in every dimension.

## Brownian motion

In 1905 Einstein showed that the diffusion constant of a sphere of radius $a$ in a fluid of viscosity $\eta$ at temperature $T$ is

$$
D = \frac{k_BT}{6\pi\eta a} .
$$

This is the **Stokes–Einstein relation**. The numerator measures the strength of the thermal kicks; the denominator, the Stokes drag on the sphere, measures how quickly the fluid damps its motion. Perrin's measurements of $\langle r^2 \rangle$ for small particles, a few years later, used this relation to find Boltzmann's constant and hence Avogadro's number. They were among the most convincing early evidence that atoms exist.

Some numbers. For a particle of radius $1\ \mu\text{m}$ in water at room temperature ($\eta \approx 10^{-3}$ Pa s),

$$
D = \frac{4.1 \times 10^{-21}\ \text{J}}{6\pi \times 10^{-3}\ \text{Pa s} \times 10^{-6}\ \text{m}} \approx 2 \times 10^{-13}\ \text{m}^2/\text{s} ,
$$

so in one second it moves about $\sqrt{6Dt} \approx 1\ \mu\text{m}$, about its own size, which is easily visible in a microscope.

A small dye molecule in water has $D \sim 10^{-9}\ \text{m}^2/\text{s}$. To spread over 1 cm by diffusion alone takes $t \sim L^2/2D \approx 5 \times 10^4$ s, more than half a day. Because the spread grows only as $\sqrt t$, diffusion is fast over short distances and very slow over long ones. In a real cup of water, the ink spreads much faster than this, because small convection currents stir it.

### Does the walker come back?

An unbiased walker in one or two dimensions is certain to return to its starting point eventually (although the average time it takes is infinite). In three dimensions, it returns with a probability of only about 34% and otherwise wanders off for good. This result is due to Pólya (1921). A saying attributed to Kakutani puts it this way: a drunk man will find his way home, but a drunk bird may get lost forever.

## Summary

- On a lattice in any dimension, a Markovian walk's return and arrival probabilities follow from counting trajectories, each with probability equal to the product of its jump probabilities.
- A persistent walk remembers its last step. It is non-Markovian, its step correlations decay as $(2a-1)^j$, and its variance still grows linearly: $\operatorname{Var}(x_n) \approx \dfrac{a}{1-a}\,n$.
- The master equation $P(m, n+1) = p\,P(m-1, n) + q\,P(m+1, n)$ tracks the whole distribution from step to step.
- In the continuum limit it becomes the diffusion equation $\partial_t P = D\,\partial_x^2 P$ with $D = \ell^2/2\tau$, whose solution is a spreading Gaussian with $\langle x^2 \rangle = 2Dt$ (and $\langle r^2 \rangle = 2dDt$ in $d$ dimensions).
- For Brownian particles, $D = k_BT/6\pi\eta a$.

## Exercises

1. An unbiased walker on a square lattice takes 4 steps. Show that the probability of being back at the origin is $\dfrac{36}{256} = \dfrac{9}{64}$.
2. An unbiased walker on a triangular lattice takes 2 steps. What is the probability that it is back at the start? That it is two lattice spacings from the start?
3. For the persistent walk, find $\operatorname{Var}(x_2)$ and $\operatorname{Var}(x_3)$ directly by listing trajectories, and check them against the formula with $r = 2a - 1$.
4. Show that $P(m,n) = \binom{n}{(n+m)/2}p^{(n+m)/2}q^{(n-m)/2}$ satisfies the master equation. (Hint: use $\binom{n+1}{k} = \binom{n}{k-1} + \binom{n}{k}$.)
5. Verify by substitution that $P(x,t) = e^{-x^2/4Dt}/\sqrt{4\pi Dt}$ satisfies the diffusion equation, and that $\int x^2 P\,dx = 2Dt$.
6. Show that for the biased walk, the solution of $\partial_t P = -v\,\partial_x P + D\,\partial_x^2 P$ is a Gaussian whose centre moves at speed $v$ and whose variance is $2Dt$.
7. A sugar molecule in water has $D \approx 5 \times 10^{-10}\ \text{m}^2/\text{s}$. Estimate the time it takes to diffuse across a cell of size $10\ \mu\text{m}$, and across a 10 cm glass of water.
8. Using the Stokes–Einstein relation, find how the diffusion constant of a sphere changes if (a) its radius is doubled, (b) the temperature rises from 300 K to 330 K (ignore the change in viscosity).

<details markdown="1">
<summary>Answers</summary>

1. Each 4-step path has probability $(1/4)^4 = 1/256$. Returning paths: one step in each direction, $4! = 24$; two in $\pm x$ only, $\binom42 = 6$; two in $\pm y$ only, 6. Total $36$, so $P = 36/256 = 9/64$.
2. Whatever the first step, the second step reverses it (back at the start) with probability $\tfrac16$ and repeats it (two spacings away, in a straight line) with probability $\tfrac16$. Otherwise it turns by $120^\circ$ (ending one spacing from the start, probability $\tfrac26$) or by $60^\circ$ (ending $\sqrt3$ spacings away, probability $\tfrac26$).
3. $\operatorname{Var}(x_2) = 2 + 2r = 4a$: the walker is at $\pm2$ with probability $a$ and at 0 otherwise. $\operatorname{Var}(x_3) = 3 + 4r + 2r^2$. The formula gives $3\frac{1+r}{1-r} - \frac{2r(1-r^3)}{(1-r)^2}$, which simplifies to the same expression.
4. With $k = (n+1+m)/2$: $pP(m-1,n) + qP(m+1,n) = \left[\binom{n}{k-1} + \binom{n}{k}\right]p^{k}q^{n+1-k} = \binom{n+1}{k}p^kq^{n+1-k} = P(m, n+1)$.
5. $\partial_t P = P\left(-\frac{1}{2t} + \frac{x^2}{4Dt^2}\right)$ and $\partial_x^2 P = P\left(-\frac{1}{2Dt} + \frac{x^2}{4D^2t^2}\right)$, so $\partial_t P = D\,\partial_x^2 P$. The variance of a Gaussian $e^{-x^2/2\sigma^2}$ is $\sigma^2$; here $2\sigma^2 = 4Dt$.
6. Substitute $P = e^{-(x-vt)^2/4Dt}/\sqrt{4\pi Dt}$; in the frame $y = x - vt$ the drift term cancels the extra time dependence, leaving the ordinary diffusion equation in $y$.
7. $t \sim L^2/2D$: for $10\ \mu\text{m}$, $10^{-10}/10^{-9} = 0.1$ s; for 10 cm, $10^{-2}/10^{-9} = 10^7$ s, about four months.
8. (a) $D$ halves. (b) $D$ increases by 10%.

</details>
