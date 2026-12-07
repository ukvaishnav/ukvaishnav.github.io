---
title: The Boltzmann transport equation
layout: course-section
---

The Langevin and Fokker–Planck equations describe a particle in a bath that is taken as given. In a gas the bath is the gas itself, and the molecules are all alike. Ludwig Boltzmann's equation of 1872 describes such a gas by following how the distribution of molecular positions and velocities changes in time, with collisions as the only interaction. It is the foundation of the kinetic theory of gases and of the theory of transport in solids and plasmas. It also contains one of the deepest results of statistical mechanics: the first derivation of the second law from the dynamics of molecules.

## The distribution function

The state of one molecule is a point $(\mathbf r, \mathbf v)$ in the six-dimensional $\mu$-space. Let $f(\mathbf r, \mathbf v, t)$ be the **distribution function**: the number of molecules in the small volume $d^3r\,d^3v$ around $(\mathbf r, \mathbf v)$ is $f\,d^3r\,d^3v$. (This $f$ is normalised to the total number of molecules, $\int f\,d^3r\,d^3v = N$; the $f(\mathbf v)$ of the section on the [Maxwell velocity distribution]({% include section-url.html slug="maxwell-velocity-distribution" %}) was normalised to 1 at each point, so it equals $f/n$.) The macroscopic fields are its moments:

$$
n(\mathbf r, t) = \int f\,d^3v, \qquad \mathbf u(\mathbf r, t) = \frac1n\int\mathbf v\,f\,d^3v, \qquad \tfrac32k_BT = \left\langle\tfrac12m(\mathbf v - \mathbf u)^2\right\rangle .
$$

At equilibrium, $f$ is the Maxwell distribution times $n$. Out of equilibrium, it is the unknown that we want to find.

## Streaming

First ignore collisions. Each molecule moves along a trajectory, $d\mathbf r/dt = \mathbf v$ and $d\mathbf v/dt = \mathbf F/m$, where $\mathbf F$ is the external force (such as gravity or an electric field). Molecules in a small cell of phase space at time $t$ are found together in a displaced cell at time $t + dt$, with the same volume (Liouville's theorem, see the section on [phase space and Liouville's theorem]({% include section-url.html slug="liouville-theorem" %})), so $f$ is constant along the trajectories:

$$
f\left(\mathbf r + \mathbf v\,dt,\ \mathbf v + \frac{\mathbf F}{m}dt,\ t + dt\right) = f(\mathbf r, \mathbf v, t) .
$$

Expanding to first order in $dt$,

$$
\frac{\partial f}{\partial t} + \mathbf v\cdot\nabla_{\mathbf r}f + \frac{\mathbf F}{m}\cdot\nabla_{\mathbf v}f = 0 .
$$

Collisions break this conservation. Molecules suddenly change their velocities, so they leave one cell and enter another, and the right-hand side becomes a **collision term**:

$$
\boxed{\frac{\partial f}{\partial t} + \mathbf v\cdot\nabla_{\mathbf r}f + \frac{\mathbf F}{m}\cdot\nabla_{\mathbf v}f = \left(\frac{\partial f}{\partial t}\right)_{\text{coll}}}
$$

The left side is the rate of change of $f$ along a trajectory. The right side is the rate at which collisions put molecules into and take them out of that cell.

## The collision term

Consider elastic collisions between two molecules of velocities $\mathbf v_1$ and $\mathbf v_2$, which become $\mathbf v_1'$ and $\mathbf v_2'$. Momentum and kinetic energy are conserved,

$$
\mathbf v_1 + \mathbf v_2 = \mathbf v_1' + \mathbf v_2', \qquad v_1^2 + v_2^2 = v_1'^2 + v_2'^2 .
$$

**Loss.** A molecule with velocity $\mathbf v_1$ is lost from its cell when it collides with a molecule of velocity $\mathbf v_2$. The rate at which this happens, per unit volume of space, is the product of the number of molecules at $\mathbf v_1$, the number at $\mathbf v_2$, the relative speed $\lvert\mathbf v_1 - \mathbf v_2\rvert$, and the cross-section, summed over $\mathbf v_2$ and over the scattering angles $\Omega$:

$$
\text{loss} = f(\mathbf v_1)\int d^3v_2\int d\Omega\ \lvert\mathbf v_1 - \mathbf v_2\rvert\,\frac{d\sigma}{d\Omega}\,f(\mathbf v_2) .
$$

**Gain.** Molecules enter the cell at $\mathbf v_1$ when a collision of two molecules with the velocities $\mathbf v_1'$ and $\mathbf v_2'$ produces $\mathbf v_1$ and $\mathbf v_2$. For every collision there is an inverse collision with the same cross-section (microscopic reversibility), so

$$
\text{gain} = \int d^3v_2\int d\Omega\ \lvert\mathbf v_1 - \mathbf v_2\rvert\,\frac{d\sigma}{d\Omega}\,f(\mathbf v_1')\,f(\mathbf v_2') .
$$

Together,

$$
\left(\frac{\partial f}{\partial t}\right)_{\text{coll}} = \int d^3v_2\int d\Omega\ \lvert\mathbf v_1 - \mathbf v_2\rvert\,\frac{d\sigma}{d\Omega}\left[f(\mathbf v_1')f(\mathbf v_2') - f(\mathbf v_1)f(\mathbf v_2)\right] ,
$$

all the $f$ being evaluated at the same point $\mathbf r$.

### The assumption of molecular chaos

In writing the loss as "(number at $\mathbf v_1$) times (number at $\mathbf v_2$)" we assumed that the two molecules that are about to collide are **uncorrelated**: the probability of finding $\mathbf v_1$ and $\mathbf v_2$ together at a point is the product $f(\mathbf v_1)f(\mathbf v_2)$. This is Boltzmann's *Stosszahlansatz*, the hypothesis of **molecular chaos**. Two molecules that have just collided are correlated (their velocities are related by the collision), but in a dilute gas each molecule meets a different partner at each collision, and the partners it meets have been collecting independent histories. The assumption is good if the range of the forces is small compared with the spacing of molecules, and the collisions are brief compared with the time between them. It is where the irreversibility of the Boltzmann equation comes from, as we shall see.

## Conservation laws and hydrodynamics

The collision term has important properties. For any function $\psi(\mathbf v)$,

$$
\int\psi(\mathbf v)\left(\frac{\partial f}{\partial t}\right)_{\text{coll}}d^3v = 0 \qquad\text{if}\qquad \psi = 1,\ m\mathbf v,\ \tfrac12mv^2 ,
$$

because these quantities (number, momentum, energy) are the same before and after each collision. They are the **collision invariants**. Multiplying the Boltzmann equation by $\psi$ and integrating over $\mathbf v$ therefore removes the right-hand side and gives conservation laws. With $\psi = 1$, the streaming terms give

$$
\frac{\partial n}{\partial t} + \nabla\cdot(n\mathbf u) = 0 ,
$$

the continuity equation (the force term integrates to zero, because $f\to0$ at large speed). With $\psi = m\mathbf v$ and $\psi = \tfrac12mv^2$ one obtains the equations for the momentum and energy densities, which involve the pressure tensor and the heat flux: higher moments of $f$.

The moment equations do not close, since each involves a higher moment. To close them one must solve the Boltzmann equation. If the gas is nearly in local equilibrium, with $f\approx$ the local Maxwellian, then the pressure tensor is $P\,\delta_{ij}$ and the heat flux vanishes, and the equations become the **Euler equations** of an ideal fluid. The small deviation of $f$ from the local Maxwellian, to first order in the Knudsen number $\lambda/L$, gives viscosity and heat conduction and leads to the **Navier–Stokes equations**. This systematic expansion is the **Chapman–Enskog method**. For hard spheres it gives the transport coefficients quoted in the section on [transport coefficients]({% include section-url.html slug="transport-coefficients" %}): $\eta = \frac{5}{16d^2}\sqrt{mk_BT/\pi}$ and $\kappa = \tfrac52\eta c_v$.

## The H-theorem

Boltzmann defined the quantity

$$
H(t) = \int f\ln f\,d^3r\,d^3v ,
$$

which is, up to a constant, minus the entropy of the gas divided by $k_B$. We show that it cannot increase. For a uniform gas with no force, $\partial f/\partial t$ is just the collision term, and

$$
\frac{dH}{dt} = \int d^3v_1\,(1 + \ln f_1)\left(\frac{\partial f_1}{\partial t}\right)_{\text{coll}} = \int d^3v_1\,d^3v_2\,d\Omega\ g\,\sigma\,\left[f_1'f_2' - f_1f_2\right]\ln f_1 ,
$$

where $f_1 = f(\mathbf v_1)$, $g = \lvert\mathbf v_1 - \mathbf v_2\rvert$, $\sigma = d\sigma/d\Omega$, and we used $\int(\partial f/\partial t)_{\text{coll}}d^3v = 0$ to drop the term in $1$. Two symmetries of the integral can be used. Interchanging the labels $1\leftrightarrow2$ shows that we can replace $\ln f_1$ by $\tfrac12\ln(f_1f_2)$. Interchanging the primed and unprimed velocities (the inverse collision, which has the same $g\sigma$ and the same phase-space measure, and flips the sign of the bracket) shows that we can replace it by $-\tfrac12\ln(f_1'f_2')$. Averaging the two forms,

$$
\boxed{\frac{dH}{dt} = -\frac14\int d^3v_1\,d^3v_2\,d\Omega\ g\,\sigma\,\left(f_1'f_2' - f_1f_2\right)\ln\frac{f_1'f_2'}{f_1f_2}\ \le\ 0}
$$

since $(x - y)\ln(x/y)\ge0$ for any positive $x$ and $y$: both factors have the same sign. **$H$ never increases.**

Moreover $dH/dt = 0$ only if $f_1'f_2' = f_1f_2$ for all collisions, i.e. $\ln f$ is itself a collision invariant: $\ln f = a + \mathbf b\cdot\mathbf v + c\,v^2$, a combination of 1, $\mathbf v$ and $v^2$. This is the **Maxwell distribution**, whose parameters $a$, $\mathbf b$ and $c$ are fixed by $n$, $\mathbf u$ and $T$. The Maxwell distribution is the only stationary state; every other distribution evolves towards it, and $H$ decreases monotonically. For the equilibrium distribution $-k_BH$ is the entropy of a classical ideal gas, so $S = -k_BH$ increases to its maximum: this is the second law, derived from the Boltzmann equation. (The section on [Boltzmann's entropy]({% include section-url.html slug="boltzmann-entropy" %}) approached the same result from counting microstates.)

### The paradoxes

Newton's equations are reversible in time, and yet the Boltzmann equation is not. Two objections were raised at once.

- **Loschmidt's reversibility objection** (1876). Take the state of the gas at some time and reverse all the velocities. By reversibility of mechanics, the gas retraces its history, and $H$, which had been decreasing, now increases. So $H$ cannot always decrease.
- **Zermelo's recurrence objection** (1896). By Poincaré's recurrence theorem, a finite isolated system returns arbitrarily near to its initial state after a long enough time, so $H$ cannot decrease forever.

Boltzmann's reply (which took him some time to formulate) was that the H-theorem is not a theorem about all states but about *typical* ones. The assumption of molecular chaos is true for the overwhelming majority of initial states, and fails only for atypical, finely correlated ones, like the state with all velocities reversed, which arises with a vanishing probability. A system that starts with molecular chaos will, with overwhelming probability, move towards states with a lower $H$. Likewise, the recurrence time for a gas of $N$ molecules is of order $e^{N}$, larger than the age of the universe by an astronomical factor for any $N$ of interest. The second law is a statement about probabilities, and the arrow of time comes from the special, low-entropy, state in which the gas was prepared.

## The relaxation-time approximation

The collision integral is a daunting object. A drastic simplification that is surprisingly useful replaces it by a term that makes $f$ relax to the local Maxwell distribution $f_0$ in a time $\tau$:

$$
\left(\frac{\partial f}{\partial t}\right)_{\text{coll}}\approx-\frac{f - f_0}{\tau} .
$$

This is the **relaxation-time** (or BGK) approximation. If the gas is only slightly out of equilibrium, write $f = f_0 + f_1$ with small $f_1$. To lowest order the streaming terms are evaluated with $f_0$, and in a steady state

$$
\mathbf v\cdot\nabla_{\mathbf r}f_0 + \frac{\mathbf F}{m}\cdot\nabla_{\mathbf v}f_0 = -\frac{f_1}{\tau}
\quad\Longrightarrow\quad
f_1 = -\tau\left[\mathbf v\cdot\nabla_{\mathbf r}f_0 + \frac{\mathbf F}{m}\cdot\nabla_{\mathbf v}f_0\right] .
$$

Each transport coefficient follows by calculating the current from $f_1$.

**Electrical conductivity.** Charges $q$ in a uniform field $\mathbf E$ have $\mathbf F = q\mathbf E$ and, since $\nabla_{\mathbf v}f_0 = -(m\mathbf v/k_BT)f_0$,

$$
f_1 = \frac{\tau q}{k_BT}\,(\mathbf E\cdot\mathbf v)\,f_0 .
$$

The current density is $\mathbf j = q\int\mathbf v\,f_1\,d^3v = \dfrac{nq^2\tau}{k_BT}\langle\mathbf v(\mathbf E\cdot\mathbf v)\rangle = \dfrac{nq^2\tau}{m}\mathbf E$, using $\langle v_iv_j\rangle = (k_BT/m)\delta_{ij}$:

$$
\sigma = \frac{nq^2\tau}{m} ,
$$

which is **Drude's formula** for conductivity. The mobility is $\mu = q\tau/m$.

**Diffusion.** With a density gradient at uniform temperature, $f_1 = -\tau\,\mathbf v\cdot\nabla n\,(f_0/n)$, and the particle current is $\mathbf J = \int\mathbf v f_1 = -\tau\langle v_iv_j\rangle\nabla n = -(\tau k_BT/m)\nabla n$:

$$
D = \frac{k_BT\,\tau}{m} .
$$

Comparing with $\mu = q\tau/m$, we see that $D = \mu k_BT/q$: the Einstein relation (for the mobility with respect to force $q$).

**Viscosity.** In a shear flow $u_x(z)$, in the frame in which $u = 0$ at the point of interest, $\partial f_0/\partial z = (m v_x/k_BT)(du_x/dz)f_0$, so $f_1 = -\tau(m/k_BT)\,v_xv_z\,f_0\,du_x/dz$. The flux of $x$-momentum in the $z$ direction is

$$
\Pi_{xz} = \int mv_xv_z\,f_1\,d^3v = -\tau\,\frac{m^2}{k_BT}\,n\,\langle v_x^2v_z^2\rangle\,\frac{du_x}{dz} = -\tau\,nk_BT\,\frac{du_x}{dz} ,
$$

using $\langle v_x^2v_z^2\rangle = (k_BT/m)^2$. Therefore

$$
\eta = nk_BT\,\tau = P\,\tau .
$$

**Thermal conductivity.** In a gas with a temperature gradient at uniform pressure, $n = P/k_BT$ varies and $\partial\ln f_0/\partial z = \dfrac{1}{T}\dfrac{dT}{dz}\left(\dfrac{mv^2}{2k_BT} - \dfrac52\right)$, which gives $f_1 = -\tau\,v_z\,(\ldots)f_0$. The heat flux $q_z = \int\tfrac12mv^2\,v_z\,f_1\,d^3v$ requires the moment $\langle v_z^2\cdot\tfrac12mv^2\,(\tfrac{mv^2}{2k_BT} - \tfrac52)\rangle = \tfrac52(k_BT)^2/m$, and

$$
\kappa = \frac52\,\frac{nk_B^2T\,\tau}{m} .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ne-boltzmann-rta.svg' | relative_url }}" alt="Left: the Gaussian distribution of one velocity component is shifted slightly to the right by an electric field. Right: for a temperature gradient the distribution of one velocity component gains fast molecules moving one way and loses them in the other direction, while slow molecules do the opposite, so there is no net particle flux but a net energy flux">
  <figcaption>Left: an electric field tilts the Maxwell distribution along the field, so that there is a net drift. Right: in a temperature gradient the change in the distribution is odd in $v_z$ but has no net particle flux: fast molecules (which carry more energy) move down the gradient and slow ones move up it, and the net result is a flow of heat.</figcaption>
</figure>

### What the approximation gets right and wrong

With a single relaxation time for all processes and all velocities, the relaxation-time approximation gives

$$
D = \frac{k_BT\,\tau}{m},\qquad \eta = nk_BT\,\tau,\qquad \kappa = \frac52\,\frac{nk_B^2T\,\tau}{m},\qquad \sigma = \frac{nq^2\tau}{m} .
$$

- All the coefficients are proportional to $\tau$, which depends on the density as $1/n$ (from the collision rate), so $\eta$ and $\kappa$ are independent of density, as found by the mean-free-path argument.
- The results are consistent with the simple estimates of the previous section. With $\tau = \lambda/\bar v$, the relaxation-time viscosity is $\eta = \frac\pi8\rho\bar v\lambda = 0.39\,\rho\bar v\lambda$, against the estimate $\frac13\rho\bar v\lambda$.
- The thermal conductivity comes out as $\kappa = \tfrac52\,\eta k_B/m = \tfrac53\,\eta c_v$, and the Prandtl number as $\text{Pr} = \eta c_p/\kappa = 1$. The exact value for a monatomic gas is $\tfrac23$, and $\rho D/\eta$ is $\tfrac65$ instead of 1. These discrepancies show the limitation of using one $\tau$: the true collision rate depends on the speed of the molecule, and different transport processes weight the velocities differently. The exact solution of the Boltzmann equation by Chapman and Enskog corrects them.

For nitrogen at 300 K and 1 atm, matching the measured viscosity $1.78\times10^{-5}$ Pa s requires $\tau = \eta/P = 1.8\times10^{-10}$ s, close to the collision time of 0.14 ns found from the mean free path.

### Metals

The same equation, with Fermi–Dirac statistics for $f_0$, describes conduction electrons in a metal. Drude's formula $\sigma = ne^2\tau/m$ holds, with $\tau$ of order $10^{-14}$ s (for copper at room temperature, $\tau\approx2.5\times10^{-14}$ s gives $\sigma = 6\times10^7$ S/m, the measured value). For electrons the result for the heat conductivity is $\kappa = \frac{\pi^2}{3}\frac{k_B^2}{e^2}\sigma T$, the **Wiedemann–Franz law**: the ratio $\kappa/\sigma T$ has the universal value $2.44\times10^{-8}\ \text{W}\,\Omega\,\text{K}^{-2}$, the Lorenz number. (For a classical gas, $\kappa/\sigma T = \tfrac52(k_B/q)^2$ instead, a different number: the law reflects that only electrons near the Fermi energy take part.) The Boltzmann equation is also used for phonons, photons, neutrons in a reactor and plasmas.

## Exercises

1. Using the symmetry between direct and inverse collisions, show that $\int\left(\partial f/\partial t\right)_{\text{coll}}d^3v = 0$: collisions do not change the number of molecules.
2. Integrate the Boltzmann equation over $\mathbf v$ to derive the continuity equation $\partial_tn + \nabla\cdot(n\mathbf u) = 0$.
3. Show that if $f_0\propto e^{-m(\mathbf v - \mathbf u)^2/2k_BT}$ then $f_0(\mathbf v_1')f_0(\mathbf v_2') = f_0(\mathbf v_1)f_0(\mathbf v_2)$ for every elastic collision, so that the Maxwellian makes the collision term vanish.
4. Show that $(x - y)\ln(x/y)\ge0$ for $x, y>0$.
5. Use the relaxation-time approximation to find the conductivity of copper, with $n = 8.5\times10^{28}\ \text{m}^{-3}$ and $\tau = 2.5\times10^{-14}$ s.
6. In the relaxation-time approximation, show that $\mu/D = q/k_BT$.
7. A gas has $\eta = 1.8\times10^{-5}$ Pa s at atmospheric pressure ($1.01\times10^5$ Pa). Estimate the relaxation time $\tau$, and the same quantity if the pressure is halved at the same temperature.

<details markdown="1">
<summary>Answers</summary>

1. $\int d^3v_1\,(\partial f_1/\partial t)_{\text{coll}} = \int d^3v_1d^3v_2d\Omega\,g\sigma\,(f_1'f_2' - f_1f_2)$. Interchanging primed and unprimed variables (the inverse collision, with the same $g\sigma\,d^3v_1d^3v_2$) changes the sign of the integrand, so the integral equals minus itself and vanishes.
2. $\int\partial_tf\,d^3v = \partial_tn$. $\int\mathbf v\cdot\nabla f\,d^3v = \nabla\cdot(n\mathbf u)$. $\int\mathbf F\cdot\nabla_{\mathbf v}f\,d^3v = 0$ by integration by parts. The right side vanishes by exercise 1.
3. $\ln f_0 = \text{const} - m(\mathbf v - \mathbf u)^2/2k_BT$, so $\ln f_1' + \ln f_2' = 2\,\text{const} - \frac{m}{2k_BT}\left[v_1'^2 + v_2'^2 - 2\mathbf u\cdot(\mathbf v_1' + \mathbf v_2') + 2u^2\right]$. Momentum and energy are conserved, so $v_1'^2 + v_2'^2 = v_1^2 + v_2^2$ and $\mathbf v_1' + \mathbf v_2' = \mathbf v_1 + \mathbf v_2$, and the right-hand side is the same as for the unprimed velocities.
4. If $x>y$, then $\ln(x/y)>0$ and $x - y>0$; if $x<y$ both are negative. If $x = y$ both vanish.
5. $\sigma = \dfrac{8.5\times10^{28}\times(1.602\times10^{-19})^2\times2.5\times10^{-14}}{9.109\times10^{-31}} = 6.0\times10^7\ \text{S/m}$.
6. $\mu = q\tau/m$ and $D = k_BT\tau/m$, so $\mu/D = q/k_BT$.
7. $\tau = \eta/P = 1.8\times10^{-5}/1.01\times10^5 = 1.8\times10^{-10}$ s. Halving the pressure (at the same temperature, $\eta$ unchanged) halves $P$ and so doubles $\tau$, to $3.6\times10^{-10}$ s, as expected for a collision time proportional to $1/n$.

</details>
