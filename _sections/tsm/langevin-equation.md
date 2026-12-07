---
title: The Langevin equation and fluctuation–dissipation
layout: course-section
---

Take a micrometre-sized bead in water and watch it under a microscope. It does not sit still or drift smoothly: it jitters, endlessly and irregularly. Robert Brown saw this in 1827 in pollen grains, and Einstein explained it in 1905 as the effect of the thermal motion of the water molecules, which hit the bead from all sides. The molecules are too many and too small to follow one by one. In 1908 Paul Langevin found a simpler way to describe the bead, by writing Newton's law for it with two forces that stand for the water: a friction and a random force. This section develops his equation, and shows that it forces a close relation between the friction and the random force, the first example of the **fluctuation–dissipation theorem**.

## The equation

A particle of mass $m$ moving in one dimension in a fluid experiences, on average, a viscous drag $-\zeta v$, with $\zeta$ the friction coefficient ($\zeta = 6\pi\eta a$ for a sphere of radius $a$). But the drag is only the *average* of the force from the molecules. The actual force fluctuates around it. Writing the difference as a random force $\xi(t)$,

$$
m\,\frac{dv}{dt} = -\zeta v + \xi(t) = -m\gamma v + \xi(t), \qquad \gamma = \frac{\zeta}{m} .
$$

This is the **Langevin equation**. The random force is modelled as a **Gaussian white noise**:

$$
\langle\xi(t)\rangle = 0, \qquad \langle\xi(t)\,\xi(t')\rangle = \Gamma\,\delta(t - t') .
$$

The delta function means that the force at one time is uncorrelated with the force at any other time. This is a good model when the force changes much faster than the particle's velocity does: the correlation time of the force from the water is of the order of a picosecond (the time of a molecular collision), whereas the velocity of the bead changes over $1/\gamma\sim10^{-8}$ s. In a time that the bead sees as an instant, it suffers an enormous number of kicks, and by the central limit theorem their total is Gaussian.

The two terms are two faces of one thing. The molecules of the fluid slow the bead when it moves through them, and kick it randomly even when it is at rest. They cannot be independent: both come from the same collisions.

## The solution

The equation is linear, and can be solved by multiplying by $e^{\gamma t}$:

$$
v(t) = v_0\,e^{-\gamma t} + \frac1m\int_0^te^{-\gamma(t - s)}\,\xi(s)\,ds .
$$

The first term is the velocity that remains from the initial condition, which decays as the friction removes it. The second is the accumulated effect of the noise. Averaging over the noise, $\langle v(t)\rangle = v_0e^{-\gamma t}$.

For the variance we need $\langle\xi(s)\xi(s')\rangle = \Gamma\delta(s - s')$, which collapses the double integral:

$$
\langle v^2(t)\rangle - \langle v\rangle^2 = \frac{1}{m^2}\int_0^t\!\!\int_0^te^{-\gamma(t - s)}e^{-\gamma(t - s')}\,\Gamma\delta(s - s')\,ds\,ds' = \frac{\Gamma}{m^2}\int_0^te^{-2\gamma(t - s)}ds = \frac{\Gamma}{2\gamma m^2}\left(1 - e^{-2\gamma t}\right) .
$$

At long times, $t\gg1/\gamma$, the memory of $v_0$ disappears and the variance reaches the constant value

$$
\langle v^2\rangle = \frac{\Gamma}{2\gamma m^2} .
$$

The kicks add energy at a rate $\propto\Gamma$, the friction removes it at a rate $\propto\gamma\langle v^2\rangle$, and the balance fixes $\langle v^2\rangle$. But we know what the equilibrium value must be: **the particle is in equilibrium with a fluid at temperature $T$, so the equipartition theorem requires $\tfrac12m\langle v^2\rangle = \tfrac12k_BT$**. Comparing the two,

$$
\boxed{\Gamma = 2m\gamma\,k_BT = 2\zeta\,k_BT}
$$

> **Fluctuation–dissipation relation (second kind).** The strength of the random force is fixed by the friction and the temperature,
>
> $$
> \langle\xi(t)\,\xi(t')\rangle = 2\zeta\,k_BT\,\delta(t - t') .
> $$

There is no free parameter. Once the friction is known, the noise follows. If the noise were stronger, the particle would heat up; if weaker, it would cool down towards zero temperature. The noise and the friction are the "fluctuation" and the "dissipation", and they are tied to each other by the temperature of the bath.

### Velocity correlations

For a later time $t + s$ the velocity is $v(t + s) = v(t)e^{-\gamma s} + (\text{noise after }t)$, and the noise after $t$ is uncorrelated with $v(t)$. So in the stationary state

$$
C(s) = \langle v(t)\,v(t + s)\rangle = \frac{k_BT}{m}\,e^{-\gamma\lvert s\rvert} ,
$$

an exponential decay in time $1/\gamma$, and the Fourier transform of $C$ is the **power spectrum** of the velocity fluctuations (the signal one would see on a spectrum analyser):

$$
S_v(\omega) = \int_{-\infty}^\infty C(s)\,e^{i\omega s}\,ds = \frac{k_BT}{m}\,\frac{2\gamma}{\gamma^2 + \omega^2} ,
$$

a Lorentzian.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ne-langevin.svg' | relative_url }}" alt="Left: a jagged velocity trace of a Brownian particle fluctuating around zero within a band of one thermal velocity. Right: the power spectrum, a Lorentzian peaked at zero frequency">
  <figcaption>Left: a simulated velocity of a Brownian particle in units of $\sqrt{k_BT/m}$, with time in units of $1/\gamma$. Right: its power spectrum, a Lorentzian of width $\gamma$.</figcaption>
</figure>

## Position: diffusion

The position is the integral of the velocity, so everything about the diffusion of the section on [diffusion and the Einstein relation]({% include section-url.html slug="diffusion-and-einstein-relation" %}) follows from this $C(s)$. Taylor's formula gives

$$
D = \int_0^\infty C(s)\,ds = \frac{k_BT}{m\gamma} = \frac{k_BT}{\zeta} ,
$$

which is the Einstein relation $D = \mu k_BT$ with $\mu = 1/\zeta$, now derived without a gravitational field. And the mean-square displacement, for all times, is

$$
\langle x^2\rangle = \frac{2k_BT}{m\gamma^2}\left(\gamma t - 1 + e^{-\gamma t}\right) ,
$$

ballistic ($\langle v^2\rangle t^2$) for $t\ll1/\gamma$ and diffusive ($2Dt$) for $t\gg1/\gamma$.

### The scales of a Brownian bead

Take a polystyrene bead of radius 0.5 $\mu$m in water at 300 K. Its mass is $5.5\times10^{-16}$ kg, and its friction coefficient is $\zeta = 6\pi\eta a = 9.4\times10^{-9}$ kg/s, so that

- $\gamma = \zeta/m = 1.7\times10^7\ \text{s}^{-1}$, a relaxation time $1/\gamma = 58$ ns;
- the thermal velocity is $\sqrt{k_BT/m} = 2.7$ mm/s;
- in a time $1/\gamma$ the bead moves only $2.7\ \text{mm/s}\times58\ \text{ns} = 0.16$ nm;
- $D = k_BT/\zeta = 4.4\times10^{-13}\ \text{m}^2/\text{s}$.

The ballistic regime lasts a fraction of a microsecond, and covers distances smaller than an atom. Einstein remarked in 1905 that the velocity of a Brownian particle cannot be observed: whatever is observed over a longer time interval is an average over very many different velocities, in which only the diffusive displacement survives. This is why the early observers measured $\langle x^2\rangle$ and not $v$. (The instantaneous velocity of a bead was observed in 2010, in air instead of water, where the relaxation time is thousands of times longer, using an optical trap and a very fast detector.)

## The overdamped limit

On time scales much longer than $1/\gamma$, the inertia term $m\,dv/dt$ is negligible compared with the others, and the Langevin equation reduces to a first-order equation for the position,

$$
\zeta\,\frac{dx}{dt} = F(x) + \xi(t)\qquad\Longleftrightarrow\qquad \frac{dx}{dt} = \mu F(x) + \sqrt{2D}\;\eta(t) ,
$$

where $\eta(t) = \xi/\sqrt{2\zeta k_BT}$ is a white noise with unit strength, $\langle\eta(t)\eta(t')\rangle = \delta(t - t')$, and $\mu = 1/\zeta$. Without a force, the displacement over a time $\Delta t$ is Gaussian with variance $2D\Delta t$: this is **Brownian motion** (a Wiener process), the continuum limit of the random walk. The equation is the one simulated numerically as

$$
x_{n+1} = x_n + \mu F(x_n)\,\Delta t + \sqrt{2D\,\Delta t}\;N_n , \qquad N_n\sim\text{Gaussian with mean 0 and variance 1} .
$$

Note the $\sqrt{\Delta t}$: the displacement due to the noise in a time $\Delta t$ is of order $\sqrt{\Delta t}$, which is much larger than $\Delta t$ for small $\Delta t$. That is why a Brownian path is continuous but nowhere differentiable, and why it fills a region of space instead of following a line.

The simulation in the demo of the section on the equipartition theorem uses the full (underdamped) Langevin equation in a potential well. Its noise strength is set by exactly the relation above, which is what makes the particles reach the temperature $T$ of the bath, as explained on the page [Demo: particles in a well with a heat bath]({% include section-url.html slug="demo-langevin-well" %}).

## Langevin equation with a potential

With a force $F = -U'(x)$,

$$
m\,\frac{dv}{dt} = -U'(x) - m\gamma v + \xi(t),\qquad \frac{dx}{dt} = v .
$$

The stationary distribution of this process is the Boltzmann distribution $e^{-(p^2/2m + U)/k_BT}$, provided the noise obeys the fluctuation–dissipation relation; we prove it in the next sections (see the section on the [Fokker–Planck equation]({% include section-url.html slug="fokker-planck-equation" %})). For this reason the Langevin equation is the standard way to simulate a system in contact with a heat bath at temperature $T$.

## The fluctuation–dissipation theorem

The relation $\Gamma = 2\zeta k_BT$ is a special case of a general theorem that links two apparently unrelated properties of a system in equilibrium:

1. its **spontaneous fluctuations**, the random jiggling it shows when left alone;
2. its **response** to a small external force, which is how fast it moves under a push and how much energy it dissipates.

For the Brownian particle, apply a force $F(t) = F_\omega e^{-i\omega t}$. The Langevin equation, averaged over the noise, gives $v = \mu(\omega)F$ with the **frequency-dependent mobility**

$$
\mu(\omega) = \frac{1}{m(\gamma - i\omega)}, \qquad \operatorname{Re}\mu(\omega) = \frac{\gamma}{m(\gamma^2 + \omega^2)} .
$$

Compare it with the spectrum of the spontaneous velocity fluctuations, found above:

$$
\boxed{S_v(\omega) = 2k_BT\,\operatorname{Re}\mu(\omega)}
$$

The spectrum of the fluctuations in equilibrium is $2k_BT$ times the dissipative part of the response. The real part of $\mu$ is what determines the power absorbed from the force, so it measures dissipation. At $\omega = 0$ the relation reads $S_v(0) = 2k_BT\mu$; since $S_v(0) = 2\int_0^\infty C\,ds = 2D$, it is the Einstein relation $D = \mu k_BT$.

In general, for any variable $A$ in classical equilibrium, with a linear response $\chi(\omega)$ to a force conjugate to $A$ (such that its energy changes by $-AF$), the **fluctuation–dissipation theorem** states

$$
S_A(\omega) = \frac{2k_BT}{\omega}\,\operatorname{Im}\chi(\omega) .
$$

(For the Brownian particle, the position responds as $\chi_{xx} = i\mu/\omega$ and $S_x = S_v/\omega^2$, and the formula reduces to the one above.) In quantum mechanics, $2k_BT/\omega$ is replaced by $\hbar\coth(\hbar\omega/2k_BT)$. The theorem was proved in general by Callen and Welton in 1951 (and its special case for electrical noise by Nyquist in 1928, the subject of the next section).

If the bath has a memory, the friction becomes a kernel $\zeta(t)$ and the noise is no longer white,

$$
m\frac{dv}{dt} = -\int_0^t\zeta(t - s)\,v(s)\,ds + \xi(t), \qquad \langle\xi(t)\xi(s)\rangle = k_BT\,\zeta(t - s) ,
$$

and the memory of the friction and the correlation of the noise are tied together in the same way. (White noise is the case $\zeta(t) = 2\zeta\,\delta(t)$.)

The theorem has practical uses. It says that equilibrium fluctuations determine the response of a material: the thermal jiggling of a bead embedded in a cell or a gel reveals its viscosity and elasticity (this is the basis of *microrheology*), and the thermal noise in a measuring instrument sets a limit to its sensitivity, as the next section shows for electrical circuits.

## Exercises

1. Verify that $\langle v^2\rangle\to\Gamma/2\gamma m^2$ and show that requiring equipartition leads to $\Gamma = 2\zeta k_BT$.
2. Solve the overdamped equation $\zeta\,\dot x = \xi$ with $\langle\xi\xi\rangle = \Gamma\delta$, and show that $D = \Gamma/2\zeta^2$. What value of $\Gamma$ makes this the Einstein relation?
3. Calculate the mass, $\gamma$, thermal velocity and $D$ for a bead of radius 1 $\mu$m and density 1050 kg/m$^3$ in water at 300 K. How far does it move in the time $1/\gamma$?
4. A torsion balance with a mirror hangs on a fibre of torsion constant $\kappa = 10^{-9}\ \text{N m/rad}$. What is the root-mean-square thermal angle $\sqrt{\langle\theta^2\rangle}$ at 300 K? (This is the limit on the sensitivity of such balances, as measured by Kappler in 1931 to find $k_B$.)
5. Show that the Lorentzian $S_v(\omega)$ integrates to $\langle v^2\rangle$: $\int_{-\infty}^\infty S_v\,d\omega/2\pi = k_BT/m$.
6. Why can't the Langevin equation with white noise be correct at times shorter than the correlation time of the fluid's force? What happens to $S_v(\omega)$ at very high frequencies in the model, and in reality?

<details markdown="1">
<summary>Answers</summary>

1. $\Gamma/2\gamma m^2 = k_BT/m$ gives $\Gamma = 2\gamma mk_BT = 2\zeta k_BT$, using $\zeta = m\gamma$.
2. $x = \zeta^{-1}\int\xi\,dt$, so $\langle x^2\rangle = \Gamma t/\zeta^2 = 2Dt$ gives $D = \Gamma/2\zeta^2$. With $\Gamma = 2\zeta k_BT$ this is $D = k_BT/\zeta$.
3. $m = \tfrac43\pi(10^{-6})^3\times1050 = 4.4\times10^{-15}$ kg; $\zeta = 6\pi\times10^{-3}\times10^{-6} = 1.9\times10^{-8}$ kg/s; $\gamma = 4.3\times10^6\ \text{s}^{-1}$ ($1/\gamma = 0.23\ \mu$s); $\sqrt{k_BT/m} = 0.97$ mm/s; $D = 2.2\times10^{-13}\ \text{m}^2/\text{s}$. Distance in $1/\gamma$: $0.97\ \text{mm/s}\times0.23\ \mu\text{s} = 0.22$ nm.
4. Equipartition, $\tfrac12\kappa\langle\theta^2\rangle = \tfrac12k_BT$, gives $\sqrt{\langle\theta^2\rangle} = \sqrt{4.14\times10^{-21}/10^{-9}} = 2.0\times10^{-6}$ rad: two microradians, which shows up as a jitter of the spot of a light beam reflected on the mirror.
5. $\int\frac{2\gamma}{\gamma^2 + \omega^2}\frac{d\omega}{2\pi} = \frac{2\gamma}{2\pi}\cdot\frac\pi\gamma = 1$. So the integral is $k_BT/m$.
6. The force from a real fluid has a finite correlation time $\tau_c\sim$ ps, so its spectrum is flat only for $\omega\ll1/\tau_c$. The Lorentzian $S_v\propto\omega^{-2}$ at high frequencies is therefore correct up to about $1/\tau_c$. Beyond it, the bead's velocity responds to the individual molecular collisions, and the white-noise model with a constant friction fails (the friction must be replaced by a frequency-dependent kernel).

</details>
