---
title: Mean free path and collision rate
layout: course-section
---

Molecules in a gas move at hundreds of metres per second, yet a smell takes minutes to cross a room. The reason is that a molecule does not travel far before it collides with another and changes direction. The distance it covers between collisions is the **mean free path** $\lambda$, and the number of collisions per second is the **collision rate** $z$. Together they decide how fast a gas transports heat, momentum and matter, and how long it takes to reach equilibrium. This section calculates both from the Maxwell distribution.

## The collision cross-section

We model the molecules as hard spheres of diameter $d$. Two molecules collide when the distance between their centres falls below $d$. Look at one molecule, the "target", moving through the others, which we treat as at rest for the moment. The target collides with every molecule whose centre lies within a distance $d$ of the target's path. As it moves, it sweeps out a cylinder of radius $d$ around its path.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/kt-free-path.svg' | relative_url }}" alt="Left: a molecule moving through a cloud of others; the molecules whose centres lie in a cylinder around its path are hit. Right: curves of the fraction of molecules that travel a distance x without colliding, decaying exponentially, for two values of the mean free path">
  <figcaption>Left: a molecule collides with those whose centres lie within a distance $d$ of its path, a cylinder of cross-section $\sigma = \pi d^2$. Right: the fraction of molecules that have not collided after a distance $x$ falls off as $e^{-x/\lambda}$.</figcaption>
</figure>

The cross-section of this cylinder is the **collision cross-section**

$$
\sigma = \pi d^2 .
$$

In a distance $\ell$ the cylinder has volume $\sigma\ell$, so it contains $n\sigma\ell$ molecules, where $n$ is the number density. That is the number of collisions the target makes while moving a distance $\ell$. The distance per collision is therefore

$$
\lambda = \frac{1}{n\sigma} \qquad\text{(target moving through stationary molecules).}
$$

The collision rate is the number of collisions per unit distance times the speed, $z = n\sigma v$.

## The correction for moving molecules

The molecules are not at rest, and what matters for the number of collisions is the speed of the target *relative to the molecules it hits*. The mean relative speed of two molecules of the same kind is $\sqrt2$ times the mean speed (see the section on [speed and energy distributions]({% include section-url.html slug="speed-energy-distributions" %})). Counted in the frame of the target, the molecules it hits are swept up by a cylinder of cross-section $\sigma$ and length $\langle v_r\rangle t$ in a time $t$, so the collision rate is

$$
z = n\sigma\langle v_r\rangle = \sqrt2\,n\sigma\bar v ,
$$

and the mean free path, the distance $\bar v$ travelled in the time $1/z$ between collisions, is

$$
\boxed{\lambda = \frac{\bar v}{z} = \frac{1}{\sqrt2\,n\sigma} = \frac{k_BT}{\sqrt2\,\pi d^2P}}
$$

using $n = P/k_BT$. The mean time between collisions is $\tau = 1/z = \lambda/\bar v$.

The result depends on the gas in three ways.

- $\lambda$ is **inversely proportional to the density**: halve the density and the mean free path doubles.
- At fixed density, $\lambda$ is **independent of temperature**, because we divided by $\bar v$. At fixed pressure, $\lambda\propto T$, since heating the gas lowers its density.
- It is larger for smaller molecules.

### Numbers

For nitrogen, whose effective hard-sphere diameter is about $d = 0.37$ nm, at 300 K and 1 atm:

| Quantity | Value |
|---|---|
| Number density $n = P/k_BT$ | $2.45\times10^{25}\ \text{m}^{-3}$ |
| Mean spacing $n^{-1/3}$ | $3.4$ nm |
| Mean free path $\lambda$ | $6.7\times10^{-8}$ m $= 67$ nm |
| Mean speed $\bar v$ | $476$ m/s |
| Collision rate $z = \bar v/\lambda$ | $7.1\times10^9\ \text{s}^{-1}$ |
| Time between collisions $\tau$ | $0.14$ ns |

Each molecule suffers seven billion collisions per second. The mean free path, 67 nm, is about 180 molecular diameters and 20 times the spacing between molecules: a molecule goes a long way, on its own scale, before colliding, which is why the gas can be treated as a collection of free molecules interrupted by brief collisions, as kinetic theory assumes. A dilute gas has $\lambda\gg d$ and $\lambda\gg n^{-1/3}$.

Since $\lambda\propto1/P$, it grows rapidly as the gas is pumped out:

| Pressure | Mean free path of N$_2$ at 300 K |
|---|---|
| 1 atm ($10^5$ Pa) | 0.07 $\mu$m |
| 100 Pa (rough vacuum) | 0.07 mm |
| 1 Pa | 7 mm |
| $10^{-4}$ Pa (high vacuum) | 68 m |
| $10^{-7}$ Pa (ultra-high vacuum) | 68 km |

In a high-vacuum system, a molecule typically crosses the whole chamber without a collision, so it collides with the walls far more often than with other molecules. This is what makes a vacuum useful: electron beams, ion beams and molecular beams travel undisturbed.

## The distribution of free paths

The mean free path is an average. Individual molecules travel very different distances between collisions: a molecule can collide at once, or go many mean free paths. Suppose the probability of a collision in a short distance $dx$ is $dx/\lambda$, independent of what happened before. Let $S(x)$ be the probability that a molecule has travelled a distance $x$ without colliding. Then

$$
S(x + dx) = S(x)\left(1 - \frac{dx}{\lambda}\right)
\quad\Longrightarrow\quad
\frac{dS}{dx} = -\frac{S}{\lambda}
\quad\Longrightarrow\quad
S(x) = e^{-x/\lambda} .
$$

The probability that the first collision happens between $x$ and $x + dx$ is $\dfrac{dx}{\lambda}e^{-x/\lambda}$, an **exponential distribution**, the same as that of waiting times for a Poisson process (see the section on [common distributions]({% include section-url.html slug="common-distributions" %})). Its mean is $\lambda$, and its variance is $\lambda^2$. In particular:

- $\langle x\rangle = \lambda$ and $\langle x^2\rangle = 2\lambda^2$, so the free paths vary a great deal: a free path of more than $3\lambda$ has probability $e^{-3} = 5\%$, and a path shorter than $\lambda/10$ has probability $1 - e^{-0.1} = 10\%$.
- The fraction of molecules that cross a layer of thickness $x$ of gas without any collision is $e^{-x/\lambda}$. This is the attenuation of a molecular beam by the gas it passes through, in the same form as Beer's law for light absorbed in a medium, with $n\sigma$ the absorption coefficient.

The exponential law is the starting point for the transport theory in the next section, where it provides $\langle x^2\rangle = 2\lambda^2$ and an average over the *angle* of approach.

## Collision rate per unit volume

Each molecule collides $z$ times per second, and each collision involves two molecules. So the number of collisions per unit volume per unit time is

$$
Z_{11} = \tfrac12\,n\,z = \frac{1}{\sqrt2}\,n^2\sigma\bar v .
$$

The factor $\tfrac12$ avoids counting each collision twice. For nitrogen at 300 K and 1 atm, $Z_{11} = \tfrac12\times2.45\times10^{25}\times7.1\times10^9 = 8.7\times10^{34}\ \text{m}^{-3}\text{s}^{-1}$.

For two *different* species A and B with number densities $n_A$ and $n_B$ and a collision cross-section $\sigma_{AB} = \pi\left(\tfrac{d_A + d_B}{2}\right)^2$, the rate at which one A molecule collides with B molecules is $n_B\sigma_{AB}\langle v_r\rangle$, with

$$
\langle v_r\rangle = \sqrt{\frac{8k_BT}{\pi\mu}}, \qquad \mu = \frac{m_Am_B}{m_A + m_B},
$$

and the number of A–B collisions per unit volume and time is $Z_{AB} = n_An_B\sigma_{AB}\langle v_r\rangle$. This is the starting point of **collision theory** for gas-phase reactions. If only collisions with enough energy along the line of centres lead to reaction, the rate is $Z_{AB}$ multiplied by a Boltzmann factor $e^{-E_a/k_BT}$.

## Regimes: the Knudsen number

Whether the molecules collide mostly with each other or with the walls depends on the ratio of the mean free path to the size $L$ of the apparatus, the **Knudsen number**

$$
\text{Kn} = \frac{\lambda}{L} .
$$

- $\text{Kn}\ll1$: **continuum (hydrodynamic) regime.** Molecules collide many times before reaching a wall. The gas behaves as a fluid, with viscosity and thermal conductivity, and the Navier–Stokes equations apply.
- $\text{Kn}\sim0.01$–$0.1$: **slip flow.** The gas near a wall does not quite move with the wall.
- $\text{Kn}\sim0.1$–$10$: the **transition regime**, in which neither description works well and one must solve the Boltzmann equation (see the section on the [Boltzmann equation]({% include section-url.html slug="boltzmann-equation" %})).
- $\text{Kn}\gg1$: **free-molecular (Knudsen) regime.** Molecules rarely collide with each other. Effusion through a hole, and the flow of a gas through a very narrow pipe or a porous material, belong here.

The same gas can be in different regimes in different devices. Air at atmospheric pressure ($\lambda = 0.07\ \mu$m) is a continuum in a room, but in a nanometre-scale pore or a micro-electromechanical device it is free-molecular.

## What the model leaves out

The hard-sphere cross-section is a model. Real molecules attract each other, and slow ones are deflected by the attraction more than fast ones, so the effective cross-section *decreases* as the temperature rises. Sutherland's formula, $\sigma(T) = \sigma_\infty(1 + C/T)$, describes this with a single constant $C$. Because the effective $d$ depends on how it is measured (from the viscosity, from the second virial coefficient, or from scattering), the number $0.37$ nm for nitrogen is a convenient value, not a fundamental one. Light atoms, for which quantum effects matter, and molecules with strong electric dipoles, which interact at long range, need more care.

## Exercises

1. For helium ($d \approx 0.22$ nm) at 300 K and 1 atm, calculate $\lambda$, $\bar v$ and the collision rate $z$.
2. At what pressure does the mean free path of nitrogen at 300 K equal the diameter of a laboratory vacuum chamber, 0.5 m? Is the flow through a small hole in its wall then effusive?
3. An electron beam travels 1 m through nitrogen at $10^{-3}$ Pa and 300 K. Treating the electrons as fast projectiles hitting stationary molecules, so that $\lambda = 1/n\sigma$ with $\sigma = \pi d^2$, find the fraction of the beam that is not scattered.
4. Show that the mean free path is independent of temperature at fixed volume, and that at fixed pressure it is proportional to $T$.
5. By how much does the collision rate $z$ change if the temperature of a gas in a rigid container is doubled?
6. Verify that the mean of $x$ for the distribution $(1/\lambda)e^{-x/\lambda}$ is $\lambda$, and that $\langle x^2\rangle = 2\lambda^2$.
7. In a mixture of equal parts helium and xenon, which molecule has the shorter mean time between collisions? Assume equal diameters.

<details markdown="1">
<summary>Answers</summary>

1. $n = 2.45\times10^{25}\ \text{m}^{-3}$ and $\sigma = \pi(0.22\ \text{nm})^2 = 1.52\times10^{-19}\ \text{m}^2$, so $\lambda = 1/\sqrt2n\sigma = 1.9\times10^{-7}$ m. $\bar v = 1260$ m/s, so $z = \bar v/\lambda = 6.6\times10^9\ \text{s}^{-1}$. The mean free path is nearly three times that of nitrogen, because helium atoms are smaller.
2. $\lambda = 6.8\times10^{-3}\ \text{m}/(P/\text{Pa})$ (from the table), so $\lambda = 0.5$ m at $P = 0.014$ Pa. Yes: at this pressure and below, the mean free path is much larger than a small hole, and the flow through it is effusive.
3. $n = P/k_BT = 10^{-3}/(4.14\times10^{-21}) = 2.4\times10^{17}\ \text{m}^{-3}$ and $\sigma = 4.3\times10^{-19}\ \text{m}^2$. Then $n\sigma = 0.10\ \text{m}^{-1}$, and the fraction unscattered is $e^{-0.10} = 0.90$.
4. $\lambda = 1/\sqrt2n\sigma$ contains no temperature, so $\lambda$ is constant when $n$ is fixed; with $n = P/k_BT$ at fixed $P$, $\lambda\propto T$.
5. $z = \sqrt2n\sigma\bar v\propto\sqrt T$ at fixed $n$, so the rate increases by $\sqrt2 = 1.41$.
6. $\int_0^\infty x\,\frac1\lambda e^{-x/\lambda}dx = \lambda$ and $\int_0^\infty x^2\,\frac1\lambda e^{-x/\lambda}dx = 2\lambda^2$ (integrate by parts, or use $\int_0^\infty x^ne^{-x}dx = n!$).
7. In a 50:50 mixture with total density $n$, a helium atom collides with He at the mean relative speed $\sqrt2\times1260 = 1780$ m/s and with Xe at $1279$ m/s. Its collision rate is $\tfrac12n\sigma(1780 + 1279) = \tfrac12n\sigma\times3060$ m/s. A xenon atom collides with Xe at $\sqrt2\times220 = 311$ m/s and with He at 1279 m/s, so its rate is $\tfrac12n\sigma\times1590$ m/s. Helium collides almost twice as often, so it has the shorter time between collisions.

</details>
