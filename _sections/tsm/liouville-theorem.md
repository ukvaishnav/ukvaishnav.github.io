---
title: Phase space and Liouville's theorem
layout: course-section
---

An ensemble is described by a probability density in phase space. This section asks how that density changes in time, and which densities do not change at all. The answer, Liouville's theorem, tells us what an equilibrium ensemble must look like, and leads directly to the microcanonical ensemble.

## Phase space

For $N$ particles in three dimensions, the state of the system is a point in a $6N$-dimensional space with coordinates $(q_1, \dots, q_{3N}, p_1, \dots, p_{3N})$. This is **phase space**, also called $\Gamma$-space. Each point is one microstate, and as the system evolves the point moves along a trajectory.

For a Hamiltonian system, the motion is given by Hamilton's equations,

$$
\dot q_i = \frac{\partial H}{\partial p_i}, \qquad \dot p_i = -\frac{\partial H}{\partial q_i} .
$$

Given the point $(q, p)$ now, these determine the velocity of the point in phase space, and so the whole trajectory. Since $H$ does not depend explicitly on time for an isolated system, the energy is conserved and the trajectory stays on a **constant-energy surface** $H(q, p) = E$.

For a single harmonic oscillator, $H = p^2/2m + \tfrac12 m\omega^2 q^2$, phase space is two-dimensional and the constant-energy "surfaces" are ellipses. All points with energy between $E$ and $E + \Delta E$ lie in a thin elliptical ring, an **energy shell**.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-phase-space.svg' | relative_url }}" alt="Left: two ellipses in the q-p plane, with the ring between them shaded and filled with scattered points. Right: an ellipse over a grid of small rectangular cells, one of which is highlighted">
  <figcaption>Phase space of a harmonic oscillator. Left: the energy shell between $E$ and $E + \Delta E$, filled uniformly by a microcanonical ensemble. Right: to count states, phase space is divided into cells of area $h$ (in general, volume $h^{3N}$); this is used in the next section.</figcaption>
</figure>

## The ensemble as a fluid

Picture an ensemble as a cloud of points in phase space, one for each member. Its density $\rho(q, p, t)$, normalised so that $\int \rho\, d\Gamma = 1$, gives the probability of finding a member near $(q, p)$ at time $t$. As every point moves according to Hamilton's equations, the cloud flows like a fluid.

Members of the ensemble are neither created nor destroyed, so $\rho$ obeys a continuity equation, just as the density of a fluid does:

$$
\frac{\partial \rho}{\partial t} + \sum_{i=1}^{3N}\left[\frac{\partial}{\partial q_i}(\rho\,\dot q_i) + \frac{\partial}{\partial p_i}(\rho\,\dot p_i)\right] = 0 .
$$

Expand the derivatives of the products. The terms in which the derivative falls on $\dot q_i$ and $\dot p_i$ add up to

$$
\rho \sum_i \left(\frac{\partial \dot q_i}{\partial q_i} + \frac{\partial \dot p_i}{\partial p_i}\right)
= \rho \sum_i \left(\frac{\partial^2 H}{\partial q_i\,\partial p_i} - \frac{\partial^2 H}{\partial p_i\,\partial q_i}\right) = 0 .
$$

The flow in phase space has zero divergence: it is **incompressible**. What remains is

$$
\frac{\partial \rho}{\partial t} + \sum_i \left(\frac{\partial \rho}{\partial q_i}\dot q_i + \frac{\partial \rho}{\partial p_i}\dot p_i\right) = \frac{d\rho}{dt} = 0 .
$$

This is **Liouville's theorem**: the density of the ensemble does not change as we move along with any of its points. Equivalently, a region of phase space carried along by the motion keeps its volume, although its shape can change enormously.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-liouville.svg' | relative_url }}" alt="Phase space of a pendulum with constant-energy curves; a small square of points is stretched into a long thin arc at later times but keeps its area">
  <figcaption>A square of initial states of a pendulum, followed in time. Points on outer curves take longer to go round, so the square is sheared into an ever longer, thinner arc. Its area stays the same, as Liouville's theorem requires.</figcaption>
</figure>

Using Hamilton's equations, the sum in $d\rho/dt$ can be written as a Poisson bracket, so Liouville's theorem takes the form

$$
\frac{\partial \rho}{\partial t} = -\{\rho, H\}, \qquad
\{\rho, H\} = \sum_i \left(\frac{\partial \rho}{\partial q_i}\frac{\partial H}{\partial p_i} - \frac{\partial \rho}{\partial p_i}\frac{\partial H}{\partial q_i}\right) .
$$

(For any quantity $A(q, p, t)$, $dA/dt = \partial A/\partial t + \{A, H\}$. Liouville's theorem is the statement that this total derivative vanishes for $\rho$.)

### Watching the theorem at work

The demo follows a cloud of 1500 pendulums, all started in a small disc of phase space, and tracks the boundary of the cloud. Its area is computed as it goes.

- With **no friction**, the cloud is sheared and stretched into a long filament, but its area stays equal to the initial area: the flow is incompressible. Start the cloud near the separatrix and watch it split: some members swing, others go over the top.
- Turn on **friction**, $\dot p = -\sin\theta - \gamma p$. The equations are no longer Hamiltonian, the divergence of the flow is $\partial\dot p/\partial p = -\gamma$, and the area shrinks as $e^{-\gamma t}$. The cloud collapses onto the stable equilibrium. Liouville's theorem is a property of Hamiltonian dynamics, not of every motion.
- After a long time the filament winds round many times and fills a ring between two energy curves. Coarse-grained (looking at the plane with blurred vision), the cloud now seems spread uniformly over the ring, although its true area has not changed. This is how an ensemble can approach an equilibrium distribution that depends only on the energy, the idea taken up in the next part of this section.

<div class="eq-demo" data-demo="liouville"></div>

## Equilibrium ensembles

In equilibrium, the individual members of the ensemble keep moving, but the macroscopic properties do not change. So the distribution must be **stationary**: $\partial\rho/\partial t = 0$ at every point of phase space. By Liouville's theorem, this requires

$$
\{\rho, H\} = 0 .
$$

This is satisfied if $\rho$ depends on $(q, p)$ only through the Hamiltonian,

$$
\rho(q, p) = f\big(H(q, p)\big),
$$

since then $\partial\rho/\partial q_i = f'\,\partial H/\partial q_i$ and $\partial\rho/\partial p_i = f'\,\partial H/\partial p_i$, and the two terms of the bracket cancel. (More generally, $\rho$ could depend on any quantity conserved by the motion. For an ordinary system in a box, the energy is the only relevant one, and we assume $\rho = f(H)$.)

Different choices of the function $f$ give the different ensembles. The canonical ensemble, for example, will turn out to have $f(H) \propto e^{-H/k_BT}$.

## The microcanonical ensemble

For an isolated system the energy is fixed, so the ensemble can contain only microstates with energy $E$ (in practice, in a narrow range $E$ to $E + \Delta E$). The simplest function of $H$ with this property is a constant inside the energy shell and zero outside:

$$
\rho(q, p) =
\begin{cases}
\text{constant} & E \le H(q, p) \le E + \Delta E, \\
0 & \text{otherwise.}
\end{cases}
$$

This is the **microcanonical ensemble**. The constant is fixed by normalisation: it is one over the volume of the shell. In terms of the number of microstates $\Omega$ in the shell (defined precisely in the next section), every accessible microstate has the same probability,

$$
P(\text{microstate}) = \frac{1}{\Omega(E, V, N)} .
$$

For a quantum system the same statement reads: every energy eigenstate with energy in the range $E$ to $E + \Delta E$ has probability $1/\Omega$, where $\Omega$ is the number of such eigenstates.

This is the **postulate of equal a priori probabilities**. Liouville's theorem does not prove it; it shows only that this distribution is consistent with the dynamics, since it does not change in time. The postulate is the simplest assumption compatible with what we know (the energy and nothing else), and its consequences agree with experiment. All of equilibrium statistical mechanics rests on it.

## Exercises

1. Show that the area of the phase-space ellipse of a harmonic oscillator with energy $E$ is $2\pi E/\omega$. Hence find the area of the shell between $E$ and $E + \Delta E$.
2. Show directly that $\rho = e^{-\beta H}$ satisfies $\{\rho, H\} = 0$ for any Hamiltonian $H(q, p)$.
3. A free particle moves in one dimension, $H = p^2/2m$. An ensemble starts uniformly distributed in the square $0 \le q \le a$, $0 \le p \le b$. Describe its shape at time $t$ and check that its area is unchanged.
4. For a damped oscillator, $\dot q = p/m$, $\dot p = -m\omega^2 q - \gamma p$. Calculate the divergence of the phase-space flow, and explain why Liouville's theorem does not apply.

<details markdown="1">
<summary>Answers</summary>

1. The ellipse $p^2/2mE + q^2/(2E/m\omega^2) = 1$ has semi-axes $\sqrt{2mE}$ and $\sqrt{2E/m\omega^2}$, so its area is $\pi\cdot 2E/\omega$. The shell has area $2\pi\Delta E/\omega = h\,\Delta E/\hbar\omega$. (So, counting one state per area $h$, a shell of width $\hbar\omega$ holds exactly one state, as in quantum mechanics.)
2. $\partial\rho/\partial q_i = -\beta\rho\,\partial H/\partial q_i$ and $\partial\rho/\partial p_i = -\beta\rho\,\partial H/\partial p_i$. Substituting, the two terms of the bracket are equal and opposite.
3. Each point moves as $q(t) = q_0 + p_0t/m$, $p = p_0$. The square becomes a parallelogram with the same base $a$ and height $b$, so the area $ab$ is unchanged.
4. $\partial\dot q/\partial q + \partial\dot p/\partial p = -\gamma$. The flow is compressive: phase-space volumes shrink as $e^{-\gamma t}$ and the ensemble collapses onto the origin. The system is not Hamiltonian, because the friction represents energy lost to an environment that is not included.

</details>

<script src="{{ '/assets/js/demos-ensembles.js' | relative_url }}" defer></script>
