---
title: From random walks to diffusion
layout: course-section
---

In the chapter on probability we derived the diffusion equation from a random walk: take many small steps, and the probability of finding the walker spreads as $\langle x^2\rangle = 2Dt$. The constant $D$ entered there as a parameter, $D = \ell^2/2\tau$ in terms of the step length and the time per step. This section asks where $D$ comes from for a real particle: how does it follow from the way the particle's *velocity* behaves, and why is it tied to the friction that the particle feels? We will find that diffusion and friction are the same phenomenon, which is the first example of the fluctuation–dissipation relation of the next section.

## Recap: the diffusion equation

If $n(x, t)$ is the density of particles (or the probability density of one particle), conservation of particles gives the **continuity equation** $\partial_tn = -\partial_xJ$, and Fick's law gives the current $J = -D\,\partial_xn$ (see the section on [random walks and diffusion]({% include section-url.html slug="random-walks-and-diffusion" %})). Together,

$$
\frac{\partial n}{\partial t} = D\,\frac{\partial^2n}{\partial x^2} .
$$

A particle released at $x = 0$ at $t = 0$ is found at time $t$ with the Gaussian distribution

$$
P(x, t) = \frac{1}{\sqrt{4\pi Dt}}\,e^{-x^2/4Dt}, \qquad \langle x^2\rangle = 2Dt ,
$$

and in $d$ dimensions $\langle r^2\rangle = 2dDt$.

## Diffusion from velocities: Taylor's formula

A particle's position is the integral of its velocity, $x(t) = \int_0^tv(t')\,dt'$. Suppose the motion is in equilibrium, so that the correlation of the velocity at two times depends only on their separation,

$$
C(s) = \langle v(t)\,v(t + s)\rangle , \qquad C(-s) = C(s) .
$$

Then

$$
\langle x^2\rangle = \int_0^t\!\!\int_0^t\langle v(t_1)v(t_2)\rangle\,dt_1\,dt_2 = \int_0^t\!\!\int_0^tC(t_1 - t_2)\,dt_1\,dt_2 = 2\int_0^t(t - s)\,C(s)\,ds .
$$

(In the last step, the double integral over the square has been replaced by an integral over the difference $s = t_1 - t_2$; the number of pairs with separation $s$ is proportional to $t - \lvert s\rvert$.) Two regimes follow.

**Short times** ($t$ much smaller than the time over which $C$ decays). $C(s)\approx C(0) = \langle v^2\rangle$, so

$$
\langle x^2\rangle\approx\langle v^2\rangle\,t^2 .
$$

The particle moves in a straight line at its typical speed. This is **ballistic** motion.

**Long times.** If $C(s)$ decays fast enough that $\int_0^\infty C\,ds$ and $\int_0^\infty sC\,ds$ are finite, then for $t$ much larger than the decay time

$$
\langle x^2\rangle\approx2t\int_0^\infty C(s)\,ds - 2\int_0^\infty sC(s)\,ds \;\to\; 2Dt ,
$$

with

$$
\boxed{D = \int_0^\infty\langle v(0)\,v(s)\rangle\,ds}
$$

(in $d$ dimensions, $D = \frac1d\int_0^\infty\langle\mathbf v(0)\cdot\mathbf v(s)\rangle\,ds$). This is **Taylor's formula**, from G. I. Taylor's work on turbulent dispersion in 1921, and a first example of a **Green–Kubo relation**: a transport coefficient as the time integral of an equilibrium correlation function. A particle diffuses because its velocity forgets its past, and $D$ is large if the memory is long and the speeds are high.

### An example

Suppose the velocity correlation decays exponentially with a rate $\gamma$, $C(s) = (k_BT/m)\,e^{-\gamma\lvert s\rvert}$, where the prefactor is $\langle v^2\rangle = k_BT/m$ by equipartition. Then

$$
D = \frac{k_BT}{m\gamma} ,
$$

and the integral for $\langle x^2\rangle$ can be done at all times:

$$
\langle x^2\rangle = \frac{2k_BT}{m\gamma^2}\left(\gamma t - 1 + e^{-\gamma t}\right) .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ne-msd.svg' | relative_url }}" alt="Log-log plot of the mean-square displacement against time, following a slope-2 line at short times and a slope-1 line at long times, with the crossover near gamma t equal to one">
  <figcaption>Mean-square displacement for exponentially decaying velocity correlations. For $t\ll1/\gamma$ the motion is ballistic, $\langle x^2\rangle\propto t^2$; for $t\gg1/\gamma$ it is diffusive, $\langle x^2\rangle\propto t$.</figcaption>
</figure>

The motion crosses from ballistic to diffusive in a time of order $1/\gamma$. For a gas molecule, $1/\gamma$ is the time between collisions: with $\gamma\approx z$, for nitrogen at 1 atm, $\tau = 0.14$ ns, $D\approx(k_BT/m)\tau = 8.9\times10^4\ \text{m}^2\text{s}^{-2}\times1.4\times10^{-10}\ \text{s} = 1.3\times10^{-5}\ \text{m}^2/\text{s}$, the right order of magnitude (the measured self-diffusion constant is about twice this). The next section shows how a Brownian particle's velocity correlation arises from a bath, and why $\gamma$ is the friction.

(The assumption that $C$ decays fast can fail. In dense fluids, $C(s)$ has a slow power-law tail, $s^{-d/2}$, caused by the hydrodynamic flow that a moving particle sets up around itself. In three dimensions the integral still converges, but in two it diverges, and the diffusion constant of a two-dimensional fluid is not well defined.)

## The Einstein relation

Why should the diffusion constant be related to friction? Einstein's argument of 1905 is a model of how to use equilibrium to relate two non-equilibrium quantities.

Suppose the particles (say, small spheres in water) are acted on by a force $F(x) = -dU/dx$, such as gravity less buoyancy. Under a constant force, the particles reach a steady **drift velocity** proportional to it:

$$
v_d = \mu F ,
$$

where $\mu$ is the **mobility**. It is the inverse of the friction coefficient $\zeta$ that appears in the drag force $-\zeta v$, so $\mu = 1/\zeta$ (for a sphere in a viscous fluid, Stokes' law gives $\zeta = 6\pi\eta a$). The drift produces a current $J_{\text{drift}} = n\mu F$. At the same time, if $n$ is not uniform, diffusion produces a current $J_{\text{diff}} = -D\,dn/dx$. The total current is

$$
J = n\mu F - D\,\frac{dn}{dx} .
$$

Now wait for equilibrium. There is no net current, $J = 0$, and the density has the Boltzmann form, $n\propto e^{-U/k_BT}$, so $dn/dx = (F/k_BT)\,n$. Substituting,

$$
n\mu F = D\,\frac{F}{k_BT}\,n \quad\Longrightarrow\quad \boxed{D = \mu\,k_BT} .
$$

> **Einstein relation.** The diffusion constant is the mobility times $k_BT$. For a sphere of radius $a$ in a fluid of viscosity $\eta$, $\mu = 1/6\pi\eta a$ and $D = k_BT/6\pi\eta a$ (the Stokes–Einstein relation).

The relation is independent of the details of the medium. The same atomic collisions that impede the particle's drift (friction) also make it jiggle (diffusion), so a medium that gives a lot of friction gives a small $D$, and at a higher temperature the jiggling is stronger at the same friction. For charged particles, $\mu_{\text{el}} = q\mu$ is the electrical mobility, and the Einstein relation becomes the **Nernst–Einstein relation** between the conductivity $\sigma = nq\mu_{\text{el}} = nq^2D/k_BT$ and the diffusion constant of the charge carriers.

### Example: sedimentation of a bead

A polystyrene sphere of radius $a = 0.5\ \mu$m (density 1050 kg/m$^3$) is in water (1000 kg/m$^3$, $\eta = 10^{-3}$ Pa s) at 300 K. The net weight, less buoyancy, is $F = \tfrac43\pi a^3\Delta\rho\,g = 2.6\times10^{-16}$ N. The Stokes drag gives a drift velocity $v_d = F/6\pi\eta a = 27$ nm/s (sinking by 1 mm takes ten hours). The Einstein relation gives $D = k_BT/6\pi\eta a = 4.4\times10^{-13}\ \text{m}^2/\text{s}$.

In equilibrium the beads form an exponential atmosphere, $n(h)\propto e^{-h/h_0}$ with $h_0 = k_BT/F = 16\ \mu$m. This is exactly $D/v_d$, the height at which the downward drift is balanced by diffusion. In 1908–1909 Perrin measured exactly this layering for suspensions of tiny resin spheres, used it to measure $k_B$ and hence Avogadro's number, and made the case for the molecular reality of matter.

## Drift and diffusion together

If a steady force acts, so that particles both drift and diffuse, the continuity equation with $J = nv_d - D\,\partial_xn$ gives

$$
\frac{\partial n}{\partial t} = D\,\frac{\partial^2n}{\partial x^2} - v_d\,\frac{\partial n}{\partial x} .
$$

The solution is the diffusing Gaussian of the previous section, centred on $x = v_dt$:

$$
P(x, t) = \frac{1}{\sqrt{4\pi Dt}}\exp\left[-\frac{(x - v_dt)^2}{4Dt}\right] .
$$

Drift carries the packet a distance $v_dt$, while diffusion widens it to $\sqrt{2Dt}$. Over a length $L$, drift takes a time $L/v_d$ and diffusion $L^2/2D$. Their ratio is the **Péclet number**

$$
\text{Pe} = \frac{v_dL}{D} .
$$

For $\text{Pe}\gg1$ transport over the distance $L$ is dominated by drift, and for $\text{Pe}\ll1$ by diffusion. For the bead above, $\text{Pe} = 1$ at $L = h_0 = 16\ \mu$m.

## Boundaries and first passage

Many problems ask how long a diffusing particle takes to reach a place: a molecule reaching a receptor, an ion reaching an electrode, a neurotransmitter crossing a synapse. For these, the diffusion equation is solved with boundary conditions: $\partial_xn = 0$ at a **reflecting** wall (no flux) and $n = 0$ at an **absorbing** wall (particles that arrive are removed).

### Method of images, absorbing wall

Release a particle at $x_0>0$ in front of an absorbing wall at $x = 0$. The solution of the diffusion equation on $x>0$ that vanishes at $x = 0$ is the free Gaussian $G(x - x_0)$ minus an "image" Gaussian of opposite sign at $-x_0$, with $G(x) = e^{-x^2/4Dt}/\sqrt{4\pi Dt}$:

$$
P(x, t) = G(x - x_0) - G(x + x_0) .
$$

For a reflecting wall the image has the same sign. The probability that the particle has *not yet been absorbed* by time $t$ is

$$
S(t) = \int_0^\infty P\,dx = \operatorname{erf}\left(\frac{x_0}{\sqrt{4Dt}}\right),
$$

and the density of the **first-passage time** (the probability per unit time that the particle is absorbed at $t$) is $f(t) = -dS/dt$:

$$
f(t) = \frac{x_0}{\sqrt{4\pi Dt^3}}\,e^{-x_0^2/4Dt} .
$$

At long times $f\propto t^{-3/2}$, so the mean first-passage time is infinite: $\int tf\,dt$ diverges. The particle is certain to reach the wall eventually, since $S\to0$ as $t\to\infty$, but sometimes it takes extremely long, because it wanders far away and has to come back. This is the recurrence of a random walk in one dimension: the walker returns to the origin with certainty, but the mean time to return is infinite.

### A bounded region

In a finite region the mean first-passage time is finite. For a particle that starts at $x_0$ in the interval $[0, L]$, with a reflecting wall at 0 and an absorbing wall at $L$, the mean time to absorption, $T(x_0)$, satisfies

$$
D\,\frac{d^2T}{dx_0^2} = -1, \qquad T'(0) = 0, \quad T(L) = 0 ,
$$

whose solution is

$$
T(x_0) = \frac{L^2 - x_0^2}{2D} .
$$

The time to cross a distance $L$ by diffusion is of order $L^2/2D$: it grows as the *square* of the distance. This is the basic fact about diffusion, and it is the reason why diffusion cannot be the transport mechanism over long distances.

| Distance | Small molecule in water ($D = 10^{-9}\ \text{m}^2/\text{s}$) | Protein in a cell ($D = 10^{-10}\ \text{m}^2/\text{s}$) |
|---|---|---|
| 1 $\mu$m (bacterium) | 0.5 ms | 5 ms |
| 10 $\mu$m (animal cell) | 0.05 s | 0.5 s |
| 1 cm | 14 hours | 6 days |

Diffusion is fast enough to supply a cell, but not an animal. Beyond a millimetre or so, living things use circulation: blood vessels, tracheae, cytoplasmic streaming and active transport along filaments.

## Anomalous diffusion

Normal diffusion has $\langle x^2\rangle\propto t$. It results from the central limit theorem: a displacement made of many independent steps with a finite variance and a finite mean waiting time. When these conditions fail, the exponent changes: $\langle x^2\rangle\propto t^{\alpha}$.

- **Subdiffusion** ($\alpha<1$). A particle is occasionally trapped, with a broad distribution of trapping times (without a finite mean). This describes tracers in crowded or gel-like environments, such as proteins in the cytoplasm or in the membrane of a cell.
- **Superdiffusion** ($\alpha>1$). Steps with a heavy-tailed length distribution (Lévy flights) or persistent motion, as in foraging animals, active transport along filaments or a pair of tracers in a turbulent flow, where Richardson's law gives $\langle r^2\rangle\propto t^3$. The ballistic regime above is the extreme case, $\alpha = 2$.

The exponent $\alpha$ is measured from the slope of the mean-square displacement on a log-log plot, as in the figure above.

## Exercises

1. Starting from $\langle x^2\rangle = \int_0^t\!\int_0^tC(t_1 - t_2)\,dt_1dt_2$, show that $\langle x^2\rangle = 2\int_0^t(t - s)C(s)\,ds$.
2. For $C(s) = (k_BT/m)e^{-\gamma s}$ verify that $\langle x^2\rangle = \frac{2k_BT}{m\gamma^2}(\gamma t - 1 + e^{-\gamma t})$, and expand it for $\gamma t\ll1$ to confirm that the motion is ballistic.
3. A silica sphere of radius 1 $\mu$m in water at 300 K ($\eta = 10^{-3}$ Pa s). Find its diffusion constant and the time it takes to move a root-mean-square distance of 10 $\mu$m in a plane (2D).
4. Derive the sedimentation length $h_0 = k_BT/(m_{\text{eff}}g)$ of a Brownian particle, where $m_{\text{eff}}$ is the mass less the mass of fluid displaced, using the Boltzmann distribution, and show that $h_0 = D/v_d$.
5. Using $S(t) = \operatorname{erf}(x_0/\sqrt{4Dt})$ show that for $t\gg x_0^2/D$ the survival probability decreases as $x_0/\sqrt{\pi Dt}$.
6. A protein with $D = 10^{-10}\ \text{m}^2/\text{s}$ is released at the centre of a spherical bacterium of radius 1 $\mu$m and must reach the membrane. Estimate the time with $L^2/2D$, using $L$ equal to the radius.

<details markdown="1">
<summary>Answers</summary>

1. Change variables to $s = t_1 - t_2$ and $t_2$. For $s>0$, $t_2$ runs from 0 to $t - s$, giving a factor $t - s$; the region $s<0$ gives the same by symmetry, $C(-s) = C(s)$. So the double integral is $2\int_0^t(t - s)C(s)\,ds$.
2. $\int_0^t(t - s)e^{-\gamma s}ds = \dfrac{t}{\gamma} - \dfrac{1}{\gamma^2} + \dfrac{e^{-\gamma t}}{\gamma^2}$; multiply by $2k_BT/m$. For $\gamma t\ll1$, $e^{-\gamma t}\approx1 - \gamma t + \tfrac12\gamma^2t^2$ and the bracket becomes $\tfrac12\gamma^2t^2$, so $\langle x^2\rangle\approx(k_BT/m)t^2 = \langle v^2\rangle t^2$.
3. $D = k_BT/6\pi\eta a = 4.14\times10^{-21}/(6\pi\times10^{-3}\times10^{-6}) = 2.2\times10^{-13}\ \text{m}^2/\text{s}$. In 2D, $\langle r^2\rangle = 4Dt$, so $t = (10^{-5})^2/(4\times2.2\times10^{-13}) = 114$ s.
4. In the potential $U = m_{\text{eff}}gh$ the Boltzmann factor gives $n\propto e^{-m_{\text{eff}}gh/k_BT}$, so $h_0 = k_BT/m_{\text{eff}}g$. The drift speed is $v_d = \mu F = \mu m_{\text{eff}}g$, and $D = \mu k_BT$, so $D/v_d = k_BT/m_{\text{eff}}g = h_0$.
5. For small argument, $\operatorname{erf}z\approx2z/\sqrt\pi$, so $S\approx\dfrac{2}{\sqrt\pi}\dfrac{x_0}{\sqrt{4Dt}} = \dfrac{x_0}{\sqrt{\pi Dt}}$.
6. $t\approx(10^{-6})^2/(2\times10^{-10}) = 5\times10^{-3}$ s, about 5 ms. (A careful calculation in three dimensions gives a factor of 3 in the denominator, $R^2/6D$, for a start at the centre, but the order of magnitude is the same.) Diffusion across a bacterium is fast.

</details>
