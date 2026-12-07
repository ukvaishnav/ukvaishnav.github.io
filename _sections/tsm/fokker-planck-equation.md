---
title: Fokker–Planck and master equations
layout: course-section
---

The Langevin equation follows one noisy trajectory. Run the experiment again and you get a different trajectory, so what is predictable is not the path but the **probability** $P(x, t)$ of finding the particle at $x$ at time $t$. This section derives equations for that probability. There are two, and they are two views of the same idea. The **master equation** describes processes that proceed by jumps, such as a molecule that changes shape or a walker on a lattice. The **Fokker–Planck equation** describes processes that proceed by many small steps, such as a Brownian particle, and is what the master equation becomes when the jumps are small. From it we will derive the equilibrium Boltzmann distribution, the relaxation of a particle in a trap, and Kramers' formula for the rate of crossing an energy barrier.

## The master equation

Consider a system that can be in discrete states $n = 1, 2, \dots$ and that jumps at random between them. Let $W_{n\leftarrow m}$ be the **rate** of jumping from state $m$ to state $n$: the probability per unit time. The probability $P_n(t)$ to be in state $n$ changes because probability flows in from other states and flows out into them:

$$
\frac{dP_n}{dt} = \sum_{m}\left[W_{n\leftarrow m}\,P_m - W_{m\leftarrow n}\,P_n\right] .
$$

This is the **master equation**: a gain term minus a loss term, a bookkeeping of probability. It applies when the system has no memory, so that the rates depend only on the present state (a *Markov* process). It is the continuous-time version of the equation for the random walk in the section on [random walks and diffusion]({% include section-url.html slug="random-walks-and-diffusion" %}), where the walker jumped at fixed times.

For a continuous variable, the sum becomes an integral over the jump:

$$
\frac{\partial P(x, t)}{\partial t} = \int dx'\left[W(x\leftarrow x')\,P(x', t) - W(x'\leftarrow x)\,P(x, t)\right] .
$$

### Stationary states and detailed balance

A stationary state has $dP_n/dt = 0$, and there the gain balances the loss. There is a stronger condition. A system in thermal equilibrium has **detailed balance**: the probability flow from $m$ to $n$ equals the flow from $n$ to $m$, for every pair separately,

$$
W_{n\leftarrow m}\,P_m^{\text{eq}} = W_{m\leftarrow n}\,P_n^{\text{eq}} .
$$

With $P_n^{\text{eq}}\propto e^{-E_n/k_BT}$ this requires $W_{n\leftarrow m}/W_{m\leftarrow n} = e^{-(E_n - E_m)/k_BT}$: the rates are *not* free, their ratio is fixed by the energy difference. Uphill jumps are slower than downhill ones by the Boltzmann factor. This is the microscopic reason why a system that obeys the master equation goes to the Boltzmann distribution, and it is the discrete counterpart of the fluctuation–dissipation relation.

### Example: a two-state system

A molecule flips between two states 1 and 2, with rates $k_{21}$ for $1\to2$ and $k_{12}$ for $2\to1$:

$$
\frac{dP_1}{dt} = -k_{21}P_1 + k_{12}P_2, \qquad P_1 + P_2 = 1 .
$$

Eliminating $P_2$, the solution is

$$
P_1(t) = P_1^{\text{eq}} + \left[P_1(0) - P_1^{\text{eq}}\right]e^{-(k_{12} + k_{21})t}, \qquad P_1^{\text{eq}} = \frac{k_{12}}{k_{12} + k_{21}} .
$$

The system relaxes exponentially, at a rate equal to the *sum* of the two rates, to an equilibrium whose populations are in the ratio of the rates (detailed balance). The same equation describes a spin in a magnetic field coupled to a lattice, or a single-molecule fluorescence blinking between "on" and "off".

### Example: production and decay

Molecules of a chemical (or radioactive nuclei, or photons in a cavity) are produced at a constant rate $a$, and each decays with a rate $b$. The number $n$ in a small volume then obeys

$$
\frac{dP_n}{dt} = a\,P_{n-1} + b\,(n + 1)\,P_{n+1} - (a + bn)\,P_n .
$$

In the stationary state, detailed balance between $n$ and $n + 1$ gives $a\,P_n = b\,(n + 1)\,P_{n+1}$, so $P_{n+1} = \dfrac{a/b}{n + 1}P_n$, and

$$
P_n = e^{-\bar n}\,\frac{\bar n^{\,n}}{n!}, \qquad \bar n = \frac ab .
$$

This is a **Poisson distribution** (see the section on [common distributions]({% include section-url.html slug="common-distributions" %})), whose variance equals its mean: the number of molecules fluctuates by $\sqrt{\bar n}$. Summing the master equation with weight $n$ gives the rate equation for the mean, $d\langle n\rangle/dt = a - b\langle n\rangle$: the deterministic law for the average, with fluctuations on top.

## From the master equation to the Fokker–Planck equation

Now suppose that each jump is small, so that the distance moved in one jump, $r = x - x'$, is small compared with the distance over which $P$ changes. Write the rate of a jump of size $r$ starting from $x'$ as $w(x'; r)$. Then $W(x\leftarrow x') = w(x - r; r)$ and, changing the integration variable from $x'$ to $r$,

$$
\frac{\partial P(x, t)}{\partial t} = \int dr\left[w(x - r; r)\,P(x - r, t)\right] - P(x, t)\int dr\,w(x; r) .
$$

Expand $w(x - r; r)P(x - r)$ in a Taylor series in $r$:

$$
w(x - r; r)\,P(x - r) = \sum_{k=0}^\infty\frac{(-r)^k}{k!}\,\frac{\partial^k}{\partial x^k}\left[w(x; r)\,P(x)\right] .
$$

The $k = 0$ term cancels the loss term. Define the moments of the jump rate, $a_k(x) = \int r^k\,w(x; r)\,dr$:

$$
\frac{\partial P}{\partial t} = \sum_{k=1}^\infty\frac{(-1)^k}{k!}\,\frac{\partial^k}{\partial x^k}\left[a_k(x)\,P\right] .
$$

This is the **Kramers–Moyal expansion**. If the jumps are small, the higher moments are negligible and the series can be stopped at $k = 2$. The result is the Fokker–Planck equation.

> **Fokker–Planck equation.**
>
> $$
> \frac{\partial P}{\partial t} = -\frac{\partial}{\partial x}\left[A(x)\,P\right] + \frac12\,\frac{\partial^2}{\partial x^2}\left[B(x)\,P\right],
> $$
>
> where $A = a_1$ is the **drift**, the mean displacement per unit time, and $B = a_2 = 2D(x)$ is the **diffusion** coefficient, the mean squared displacement per unit time.

It is a continuity equation, $\partial_tP = -\partial_xJ$, with a current $J = A\,P - \tfrac12\partial_x(BP)$ that has a drift part and a diffusive part. (A theorem of Pawula says that truncating at second order is consistent, but a truncation at third or fourth order is not: either the series stops at $k = 2$ or it does not stop at all. Processes with occasional large jumps, which have to be treated with the master equation, fall in the second class.)

**Check: the random walk.** A walker steps $\pm\ell$ every $\tau$, with probabilities $p$ and $q$. The mean displacement per unit time is $A = (p - q)\ell/\tau = v$ and the mean-square displacement per unit time is $B = \ell^2/\tau = 2D$. The Fokker–Planck equation is $\partial_tP = -v\,\partial_xP + D\,\partial_x^2P$, the drift–diffusion equation of the section on diffusion.

**Connection with the Langevin equation.** The stochastic equation $dx/dt = A(x) + \sqrt{B(x)}\,\eta(t)$ (with unit white noise $\eta$) leads to the Fokker–Planck equation above: the Langevin equation describes the trajectory, the Fokker–Planck equation the probability. (For noise whose strength $B$ depends on $x$ there is a subtlety in how the product $\sqrt{B(x)}\,\eta$ is interpreted, the Itô–Stratonovich issue; for constant $B$, the case we treat here, there is none.)

### Moments

Multiplying the Fokker–Planck equation by $x$ or $x^2$ and integrating by parts gives equations for the moments:

$$
\frac{d\langle x\rangle}{dt} = \langle A\rangle, \qquad \frac{d\langle x^2\rangle}{dt} = 2\langle xA\rangle + \langle B\rangle .
$$

For constant $A$ and $B$ these give $\langle x\rangle = At$ and $\langle x^2\rangle - \langle x\rangle^2 = Bt = 2Dt$, drift and diffusion.

## A particle in a potential: the Smoluchowski equation

For an overdamped Brownian particle in a potential $U(x)$, the Langevin equation of the previous section is $\dot x = -\mu U'(x) + \sqrt{2D}\,\eta$, so $A = -\mu U'$ and $B = 2D$:

$$
\frac{\partial P}{\partial t} = \frac{\partial}{\partial x}\left[\mu U'(x)\,P\right] + D\,\frac{\partial^2P}{\partial x^2} .
$$

This is the **Smoluchowski equation**. Using $D = \mu k_BT$ it can be written as

$$
\frac{\partial P}{\partial t} = D\,\frac{\partial}{\partial x}\left[e^{-U/k_BT}\,\frac{\partial}{\partial x}\left(e^{U/k_BT}P\right)\right] .
$$

In a stationary state with no current, $\partial_x(e^{U/k_BT}P) = 0$, so

$$
P_{\text{eq}}(x)\propto e^{-U(x)/k_BT} .
$$

**The Boltzmann distribution is the stationary solution.** This is the promised proof that the Langevin equation with the noise strength $2\zeta k_BT$ describes a system at temperature $T$. If $D$ and $\mu$ were not related by the Einstein relation, the stationary distribution would still be of the Boltzmann form but with an effective temperature $D/\mu k_B$ different from that of the bath: the noise and the friction must conspire to produce the correct temperature.

### Example: a harmonic trap

The simplest case is $U = \tfrac12kx^2$, the potential of an optical trap or a spring. Then $A = -\mu kx = -x/\tau$ with the relaxation time $\tau = \zeta/k$, and $B = 2D$. The moment equations give

$$
\frac{d\langle x\rangle}{dt} = -\frac{\langle x\rangle}{\tau}, \qquad
\frac{d\sigma^2}{dt} = -\frac{2\sigma^2}{\tau} + 2D ,
$$

where $\sigma^2 = \langle x^2\rangle - \langle x\rangle^2$. A particle released at $x_0$ has a Gaussian distribution with

$$
\langle x\rangle = x_0\,e^{-t/\tau}, \qquad \sigma^2(t) = D\tau\left(1 - e^{-2t/\tau}\right) \xrightarrow{\,t\to\infty\,} D\tau = \frac{k_BT}{k} .
$$

(The limiting variance is what the Boltzmann distribution, and equipartition, require: $\tfrac12k\langle x^2\rangle = \tfrac12k_BT$.) This is the **Ornstein–Uhlenbeck process**. The mean decays to the minimum of the potential and the distribution widens to its equilibrium width.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ne-fokker-planck.svg' | relative_url }}" alt="Left: Gaussian probability distributions at successive times, centred successively nearer zero and widening, starting from a point at x equal to 2.5. Right: a double-well potential with minima a and c, a barrier top b, and the barrier height Delta U marked">
  <figcaption>Left: a particle released at $x_0 = 2.5$ in a harmonic trap. The distribution slides towards the minimum and widens until it has the Boltzmann form. Right: a double well, whose barrier of height $\Delta U$ is crossed only by rare thermal fluctuations.</figcaption>
</figure>

For an optical-tweezer bead of radius 0.5 $\mu$m ($\zeta = 9.4\times10^{-9}$ kg/s) in a trap of stiffness $k = 5\times10^{-5}$ N/m, $\tau = \zeta/k = 0.19$ ms and the equilibrium rms displacement is $\sqrt{k_BT/k} = 9$ nm. Measuring either the variance or the relaxation of a displaced bead gives the stiffness of the trap, and the same technique, applied to the bead attached to a biomolecule, measures its elasticity.

## Crossing a barrier: Kramers' formula

Many processes are barrier crossings: a chemical reaction, a molecule changing its shape, a particle escaping a trap, a magnetic domain flipping. In each, the system sits for a long time in a potential well near a minimum $a$ and occasionally, driven by thermal fluctuations, passes over a barrier at $b$ to a minimum $c$. Kramers derived the rate in 1940 from the Fokker–Planck equation.

Take the Smoluchowski equation with the current $J = -D\,e^{-U/k_BT}\,\partial_x\!\left(e^{U/k_BT}P\right)$. When the barrier is high, $\Delta U = U(b) - U(a)\gg k_BT$, the probability that leaks over it is very small, and the system is almost in equilibrium in the well $a$, with a small, constant current $J$ from $a$ to $c$ (a quasi-stationary state). Multiply the current by $e^{U/k_BT}$ and integrate from $a$ to $c$:

$$
J\int_a^ce^{U/k_BT}dx = D\left[e^{U/k_BT}P\right]_a - D\left[e^{U/k_BT}P\right]_c \approx D\,e^{U(a)/k_BT}P(a) ,
$$

assuming that the probability at $c$ is negligible because the particle that has reached $c$ goes on to the next well. The integral on the left is dominated by the barrier top, where $U\approx U(b) - \tfrac12|U''(b)|(x - b)^2$ (a Gaussian integral): $\int e^{U/k_BT}dx\approx e^{U(b)/k_BT}\sqrt{2\pi k_BT/|U''(b)|}$. The number of particles in the well is $n_a = \int P\,dx\approx P(a)\sqrt{2\pi k_BT/U''(a)}$, from the same Gaussian approximation around the minimum. The escape **rate** is the current divided by the population, $r = J/n_a$:

$$
\boxed{r = \frac{D}{k_BT}\,\frac{\sqrt{U''(a)\,\lvert U''(b)\rvert}}{2\pi}\;e^{-\Delta U/k_BT} = \frac{\omega_a\,\omega_b}{2\pi\gamma}\;e^{-\Delta U/k_BT}}
$$

where $\omega_a^2 = U''(a)/m$ and $\omega_b^2 = \lvert U''(b)\rvert/m$ are the frequencies of small oscillations at the well and at the (inverted) barrier top, and $\gamma = \zeta/m$.

The rate has the **Arrhenius** form: it is dominated by the Boltzmann factor $e^{-\Delta U/k_BT}$, the probability to reach the top of the barrier, and increases extremely rapidly with temperature. The prefactor is also physical. It depends on the curvatures of the potential at the minimum and at the top, and it is **inversely proportional to the friction**: in a viscous medium the particle diffuses slowly over the top of the barrier and the rate is lower. (For very low friction, the particle crosses the barrier ballistically, the prefactor becomes $\omega_a/2\pi$ and the rate is limited instead by the supply of energy from the bath. Kramers' formula holds in the overdamped regime, $\gamma\gg\omega_b$.)

For example, with $\omega_a = \omega_b = 10^{11}\ \text{s}^{-1}$, $\gamma = 10^{12}\ \text{s}^{-1}$ and $\Delta U = 10\,k_BT$,

$$
r = \frac{10^{22}}{2\pi\times10^{12}}\,e^{-10} = 1.6\times10^{9}\times4.5\times10^{-5}\ \text{s}^{-1} = 7\times10^4\ \text{s}^{-1} ,
$$

so the system waits on average $1/r = 14\ \mu$s before crossing. Raising the barrier to $15\,k_BT$ reduces the rate by a factor $e^{5}\approx150$.

## The full phase-space version

The Smoluchowski equation applies when the velocity relaxes quickly. For the full description with position and velocity, the Langevin equations $\dot x = v$, $m\dot v = -U'(x) - \zeta v + \xi$ lead to the **Kramers equation** for $P(x, v, t)$:

$$
\frac{\partial P}{\partial t} = -v\,\frac{\partial P}{\partial x} + \frac{U'(x)}{m}\frac{\partial P}{\partial v} + \gamma\,\frac{\partial}{\partial v}\left[vP + \frac{k_BT}{m}\frac{\partial P}{\partial v}\right] .
$$

The first two terms are the free streaming and the force (Liouville's equation, see the section on [Liouville's theorem]({% include section-url.html slug="liouville-theorem" %})); the last is the friction and the diffusion in velocity. Its stationary solution is the Maxwell–Boltzmann distribution $P\propto e^{-(mv^2/2 + U)/k_BT}$, and for large $\gamma$ it reduces to the Smoluchowski equation.

## Exercises

1. For the two-state system, find the relaxation rate and $P_1^{\text{eq}}$ if state 1 has energy 0, state 2 has energy $\varepsilon = 2k_BT$, and the rate $1\to2$ is $k_{21} = k_0e^{-\varepsilon/k_BT}$ while $2\to1$ has rate $k_{12} = k_0$.
2. Check that the Poisson distribution $P_n = e^{-\bar n}\bar n^n/n!$ with $\bar n = a/b$ satisfies the master equation for production and decay in the stationary state. What is the variance of $n$?
3. For the Fokker–Planck equation with $A = -x/\tau$ and $B = 2D$, derive the moment equations and solve them. Show that $\sigma^2\to D\tau$.
4. An optical trap of stiffness $k = 20$ pN/$\mu$m holds a bead of radius 1 $\mu$m in water at 300 K. Find the relaxation time of the bead, the equilibrium rms displacement, and the corner frequency $f_c = 1/2\pi\tau$ of the spectrum of its motion.
5. In the Smoluchowski equation, suppose that $D$ and $\mu$ are related by $D = \mu k_BT'$ with $T'\ne T$. What is the stationary distribution?
6. A particle in a double well must cross a barrier of $20\,k_BT$ with the Kramers prefactor $10^9\ \text{s}^{-1}$. How long does it wait on average? What if the temperature is raised by 10% at the same barrier height?
7. Show that the Fokker–Planck equation conserves the total probability, $\int P\,dx = 1$, provided $J\to0$ at the boundaries.

<details markdown="1">
<summary>Answers</summary>

1. $P_1^{\text{eq}} = k_{12}/(k_{12} + k_{21}) = 1/(1 + e^{-2}) = 0.88$ (equal to the Boltzmann value $1/(1 + e^{-\varepsilon/k_BT})$), and the relaxation rate is $k_{12} + k_{21} = k_0(1 + e^{-2}) = 1.14\,k_0$.
2. Detailed balance $aP_n = b(n + 1)P_{n+1}$ holds for each $n$ since $P_{n+1}/P_n = \bar n/(n + 1)$ with $\bar n = a/b$, so each of the terms in the stationary master equation cancels pairwise. Variance equals mean, $\operatorname{Var}n = \bar n$.
3. $d\langle x\rangle/dt = -\langle x\rangle/\tau$ and $d\langle x^2\rangle/dt = -2\langle x^2\rangle/\tau + 2D$, so $\sigma^2$ obeys $d\sigma^2/dt = -2\sigma^2/\tau + 2D$, with solution $D\tau(1 - e^{-2t/\tau})$.
4. $\zeta = 6\pi\eta a = 1.9\times10^{-8}$ kg/s and $k = 2\times10^{-5}$ N/m, so $\tau = 0.94$ ms. $\sqrt{k_BT/k} = \sqrt{4.14\times10^{-21}/(2\times10^{-5})} = 14$ nm. $f_c = 1/(2\pi\times0.94\ \text{ms}) = 170$ Hz.
5. Setting the current to zero, $\mu U'P + DP' = 0$, so $P\propto e^{-\mu U/D} = e^{-U/k_BT'}$: a Boltzmann distribution at the temperature $T'$ of the noise, not of the friction.
6. $r = 10^9e^{-20} = 2.1\ \text{s}^{-1}$, a waiting time of 0.48 s. A 10% rise in $T$ makes the barrier $20/1.1 = 18.2\,k_BT$ and $r = 10^9e^{-18.2} = 12.7\ \text{s}^{-1}$: six times faster.
7. $\frac{d}{dt}\int P\,dx = -\int\partial_xJ\,dx = -[J]_{-\infty}^{\infty} = 0$.

</details>
