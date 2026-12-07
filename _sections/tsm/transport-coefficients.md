---
title: Transport coefficients
layout: course-section
---

A gas that is not uniform tries to become so. If its density varies, molecules flow from the dense to the dilute region (**diffusion**). If neighbouring layers move at different speeds, the faster layer drags the slower one along and is slowed down by it (**viscosity**). If its temperature varies, energy flows from the hot to the cold region (**thermal conduction**). These three processes have the same origin and the same mathematical form, and kinetic theory explains all three with the idea of the previous section: molecules travel a mean free path, collide, and carry some property of the place where they last collided to the place where they next do.

## The three transport laws

Each process is described by an empirical law, in which a flux is proportional to the gradient that causes it, in the limit of small gradients. For gradients along $z$:

| Process | Gradient | Law | Coefficient |
|---|---|---|---|
| Diffusion | number density $n_1(z)$ of one species | $J = -D\,\dfrac{dn_1}{dz}$ (Fick) | diffusion constant $D$ |
| Viscosity | flow velocity $u_x(z)$ | $\tau_{xz} = -\eta\,\dfrac{du_x}{dz}$ (Newton) | viscosity $\eta$ |
| Heat conduction | temperature $T(z)$ | $J_q = -\kappa\,\dfrac{dT}{dz}$ (Fourier) | thermal conductivity $\kappa$ |

Here $J$ is the number of molecules crossing unit area per unit time, $\tau_{xz}$ is the flux of $x$-momentum in the $z$ direction (the shear force per unit area), and $J_q$ is the flux of energy. The coefficients $D$, $\eta$ and $\kappa$ are the **transport coefficients**. Fick's law was introduced in the section on [random walks and diffusion]({% include section-url.html slug="random-walks-and-diffusion" %}); the others are the same idea applied to momentum and energy.

## The molecular picture

Let $\varphi$ be the value, per molecule, of the quantity being transported: the fraction of molecules that are of the tagged kind (for diffusion), the $x$-momentum $mu_x$ (viscosity) or the average energy $c_VT$ (conduction, where $c_V$ is the heat capacity per molecule). We assume $\varphi$ varies slowly, with a gradient $d\varphi/dz$, and that a molecule carries with it the value of $\varphi$ that belongs to the place where it last collided: after a collision it has come into equilibrium with the molecules around it.

Take a plane at height $z$. The number of molecules crossing it per unit area and time from below is $\tfrac14n\bar v$, and the same number cross from above (the flux formula of the section on [wall collisions]({% include section-url.html slug="wall-collisions-effusion" %}), where the plane is imagined inside the gas). A molecule crossing the plane at an angle $\theta$ to the normal had its last collision a distance $\ell$ back along its path, and $\ell$ has the exponential distribution of the previous section, with mean $\lambda$ regardless of how far the molecule had gone already. The vertical distance from the plane to the last collision is therefore $\ell\cos\theta$, which averages $\lambda\cos\theta$.

Molecules reach the plane with different values of $\theta$, weighted by $\cos\theta\sin\theta\,d\theta$ (the cosine law), so the mean vertical distance is

$$
a = \lambda\,\frac{\int_0^{\pi/2}\cos^2\theta\sin\theta\,d\theta}{\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta} = \lambda\,\frac{1/3}{1/2} = \tfrac23\lambda .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/kt-transport-plane.svg' | relative_url }}" alt="A horizontal plane at height z. A molecule rising to the plane from a distance two thirds of a mean free path below carries the value of the transported quantity from there; one falling from two thirds of a mean free path above brings the value from there">
  <figcaption>Molecules crossing the plane upwards bring the value of the transported quantity from about $\frac23\lambda$ below it; those crossing downwards bring it from about $\frac23\lambda$ above.</figcaption>
</figure>

The molecules arriving from below carry $\varphi(z - a)$ and those from above carry $\varphi(z + a)$. The net upward flux of $\varphi$ is

$$
J_\varphi = \tfrac14n\bar v\left[\varphi(z - a) - \varphi(z + a)\right] \approx -\tfrac14n\bar v\cdot2a\,\frac{d\varphi}{dz} = -\tfrac13\,n\bar v\lambda\,\frac{d\varphi}{dz} .
$$

(The $\tfrac13$ comes from $\tfrac14\times2\times\tfrac23$.) This single result gives all three laws.

## The coefficients

**Diffusion.** Take $\varphi = n_1/n$, the fraction of tagged molecules, in a gas of uniform total density $n$. The flux of tagged molecules is $J_\varphi = -\tfrac13\bar v\lambda\,dn_1/dz$ (since $n$ is uniform, $n\,d\varphi/dz = dn_1/dz$), so

$$
D = \tfrac13\,\bar v\lambda .
$$

**Viscosity.** Take $\varphi = mu_x(z)$. The flux of $x$-momentum is $-\tfrac13n\bar v\lambda m\,du_x/dz$, so

$$
\eta = \tfrac13\,nm\bar v\lambda = \tfrac13\,\rho\bar v\lambda ,
$$

with $\rho = nm$ the mass density.

**Thermal conductivity.** Take $\varphi = c_VT$, where $c_V$ is the heat capacity per molecule ($\tfrac32k_B$ for a monatomic gas). The energy flux is $-\tfrac13n\bar v\lambda c_V\,dT/dz$, so

$$
\kappa = \tfrac13\,n\bar v\lambda\,c_V .
$$

Three relations follow immediately:

$$
\eta = \rho D, \qquad \kappa = \eta\,\frac{c_V}{m} = \eta\,c_v ,
$$

where $c_v = c_V/m$ is the specific heat capacity per unit mass.

### A check against the random walk

Diffusion here is a random walk in which a molecule takes a step of length $\ell$ every $\tau = \lambda/\bar v$ on average, with exponentially distributed $\ell$, so $\langle\ell^2\rangle = 2\lambda^2$. In three dimensions a random walk of $N = t/\tau$ steps has $\langle r^2\rangle = N\langle\ell^2\rangle = 6Dt$, so

$$
D = \frac{\langle\ell^2\rangle}{6\tau} = \frac{2\lambda^2}{6\lambda/\bar v} = \tfrac13\bar v\lambda ,
$$

the same answer. The factor $\tfrac13$ has two separate readings that agree: three directions, and a spread of free paths.

## What the formulas predict

Insert $\lambda = 1/\sqrt2n\sigma$ with $\sigma = \pi d^2$ and $\bar v = \sqrt{8k_BT/\pi m}$:

$$
\eta = \frac{m\bar v}{3\sqrt2\,\sigma} = \frac{2}{3\pi d^2}\sqrt{\frac{mk_BT}{\pi}}, \qquad
\kappa = \frac{c_V\bar v}{3\sqrt2\,\sigma}, \qquad
D = \frac{\bar v}{3\sqrt2\,n\sigma} .
$$

Three features stand out.

**Viscosity and conductivity do not depend on the density.** Doubling $n$ doubles the number of molecules that carry momentum or energy across a plane, but halves the distance over which each carries it, and the two effects cancel. Maxwell was surprised by this prediction of his own theory, which says that the viscosity of air is the same at atmospheric pressure as at a hundredth of it. He tested it in 1866 by measuring the damping of oscillating discs in air at different pressures, and found that it holds. By contrast, $D\propto1/n$: diffusion is slower in a denser gas, because collisions get in the way.

**They increase with temperature.** $\eta$ and $\kappa$ grow as $\sqrt T$, because $\bar v\propto\sqrt T$ and $\lambda$ does not depend on $T$ at fixed density. This is the opposite of a liquid, whose viscosity decreases as it is heated. (In real gases the increase is faster, roughly $T^{0.7}$, because the effective cross-section decreases as $T$ rises.) $D\propto T^{3/2}/P$ at fixed pressure.

**Heavy molecules are more viscous, light ones conduct heat better.** $\eta\propto\sqrt m$ and $\kappa\propto1/\sqrt m$ at fixed $d$ and $c_V$. Helium conducts heat about six times better than nitrogen. Argon, a heavier atom, conducts less well than air, which is why it is used to fill double-glazed windows.

### Numbers for nitrogen at 300 K and 1 atm

We use $d = 0.37$ nm, $\lambda = 67$ nm and $\bar v = 476$ m/s.

| | Simple theory | Measured |
|---|---|---|
| Viscosity $\eta$ | $1.2\times10^{-5}$ Pa s | $1.8\times10^{-5}$ Pa s |
| Self-diffusion constant $D$ | $1.1\times10^{-5}$ m$^2$/s | about $2\times10^{-5}$ m$^2$/s |
| Thermal conductivity $\kappa$ | $0.009$ W/(m K) | $0.026$ W/(m K) |

The theory has the right order of magnitude but is too low, by a factor of 1.5 for $\eta$ and about 3 for $\kappa$. That is a success for an argument as simple as this one, in which every molecule has the same speed and a fixed free path, and whose factor $\tfrac13$ we obtained by a rough average.

A more careful calculation (the Chapman–Enskog method of the section on the [Boltzmann equation]({% include section-url.html slug="boltzmann-equation" %})) for hard spheres gives

$$
\eta = \frac{5}{16d^2}\sqrt{\frac{mk_BT}{\pi}}, \qquad D = \frac{3}{8nd^2}\sqrt{\frac{k_BT}{\pi m}}, \qquad \kappa = \tfrac52\,\eta\,c_v \ \ (\text{monatomic}).
$$

For nitrogen with $d = 0.37$ nm the first gives $1.79\times10^{-5}$ Pa s, which is the measured viscosity (the usual value of $d$ is in fact chosen to fit it), and the second $1.9\times10^{-5}$ m$^2$/s. The exact $\eta$ is greater than our estimate by $15\pi/32 = 1.47$. The exact results differ from the simple ones in a way that matters:

- $\rho D/\eta = \tfrac65$, not 1.
- $\kappa/\eta c_v = \tfrac52$ for a monatomic gas, not 1. Faster molecules carry more energy and also travel farther between collisions, which the simple theory ignores. For molecules with internal degrees of freedom **Eucken's correction** gives $\kappa = \tfrac14(9\gamma - 5)\,\eta c_v$, with $\gamma = c_p/c_v$ the ratio of heat capacities. For nitrogen, $\gamma = 1.4$, and $\kappa = 1.9\,\eta c_v = 0.025$ W/(m K), close to the measured value.
- The Prandtl number $\text{Pr} = \eta c_p/\kappa$, which the simple theory predicts to be $\gamma$ (about 1.67 for monatomic gases), is $4\gamma/(9\gamma - 5) = \tfrac23$ for the monatomic gases, which is what experiments on helium and argon find.

## When the picture fails

The argument needs the mean free path to be much smaller than the distance over which the gradient changes, $\lambda\ll L$, so that the layer a molecule comes from has a well-defined $\varphi$. When $\text{Kn} = \lambda/L$ approaches 1 the transport laws change.

- At **low pressure**, when $\lambda$ becomes larger than the gap between two surfaces, molecules go from one surface to the other without colliding, and the heat flux is proportional to the number of molecules, $\kappa_{\text{eff}}\propto P$. This is why a vacuum flask is a good insulator: the space between its walls is pumped out until $\lambda$ exceeds the gap, and the gas then conducts almost no heat. A **Pirani gauge** measures low pressures by the heat lost from a hot wire, which is proportional to $P$ in this regime.
- Near **walls**, the gas does not quite stick to the surface: it **slips**, and the layer of gas next to a wall moves relative to it (viscous slip) or has a different temperature (temperature jump). These effects scale as $\lambda/L$.
- In **dense gases**, molecules are close enough that momentum and energy can be transferred during a collision, over the distance $d$ and not only by carrying them; this adds a contribution that the simple theory omits.

## Exercises

1. Use the simple formula $\eta = \tfrac{2}{3\pi d^2}\sqrt{mk_BT/\pi}$ to estimate the viscosity of helium at 300 K, with $d = 0.22$ nm, and compare with the measured $2.0\times10^{-5}$ Pa s.
2. Estimate how long a molecule of a gas takes to diffuse 10 cm in still nitrogen at 1 atm, using $\langle x^2\rangle = 2Dt$ and $D = 1.9\times10^{-5}\ \text{m}^2/\text{s}$. How does this compare with the speed at which a smell spreads across a room? What takes its place in practice?
3. The pressure of a gas is halved at constant temperature. How do $\eta$, $\kappa$ and $D$ change?
4. Show that for a gas of molecules with $f$ quadratic degrees of freedom the Eucken formula gives $\text{Pr} = 4\gamma/(9\gamma - 5)$ and evaluate it for helium ($\gamma = 5/3$), nitrogen ($\gamma = 7/5$) and carbon dioxide ($\gamma\approx1.3$).
5. Two parallel plates 1 cm apart are held at different temperatures in nitrogen. At what pressure does the thermal conductivity of the gas start to fall below its ordinary, pressure-independent value? At 300 K, take $\lambda = 6.8\times10^{-3}\ \text{m}/(P/\text{Pa})$.
6. Explain why the viscosity of a gas increases with temperature while that of a liquid decreases.

<details markdown="1">
<summary>Answers</summary>

1. $m = 6.65\times10^{-27}$ kg, so $\sqrt{mk_BT/\pi} = 2.96\times10^{-24}$ kg m/s, and $\eta = \frac{2}{3\pi(0.22\times10^{-9})^2}\times2.96\times10^{-24} = 1.3\times10^{-5}$ Pa s. The measured value is higher by a factor 1.5, as for nitrogen; the Chapman–Enskog hard-sphere formula gives $1.9\times10^{-5}$ Pa s.
2. $t = L^2/2D = 0.01/(2\times1.9\times10^{-5}) = 260$ s, over four minutes. A smell crosses a room in seconds to minutes, because of draughts and convection. Diffusion is slow over long distances, since the distance grows only as $\sqrt t$.
3. $\eta$ and $\kappa$ do not change (as long as $\lambda$ is still much smaller than the apparatus); $D$ doubles, because $D\propto1/n$.
4. $\kappa = \tfrac14(9\gamma - 5)\eta c_v$ and $c_p = \gamma c_v$ give $\text{Pr} = \eta\gamma c_v\big/\left[\tfrac14(9\gamma - 5)\eta c_v\right] = 4\gamma/(9\gamma - 5)$. For helium: $\tfrac{20/3}{10} = 0.67$. For nitrogen: $5.6/7.6 = 0.74$. For CO$_2$: $5.2/6.7 = 0.78$.
5. When $\lambda$ becomes comparable to 1 cm: $P\approx6.8\times10^{-3}/10^{-2} = 0.7$ Pa. Below about 1 Pa the conduction falls in proportion to the pressure.
6. In a gas, momentum is transported by molecules that travel between collisions; faster molecules at higher $T$ carry momentum farther and more often, so $\eta$ increases. In a liquid, molecules are in constant contact and momentum is transferred by the intermolecular forces: a molecule must escape from the cage of its neighbours, which is a thermally activated process, so the fluidity increases and $\eta$ falls as $T$ rises.

</details>
