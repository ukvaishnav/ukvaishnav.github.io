---
title: The Maxwell velocity distribution
layout: course-section
---

Kinetic theory explains the properties of a gas (its pressure, its viscosity, how fast heat and matter spread through it) from the motion of its molecules. Its starting point is the question this section answers: **how are the velocities of the molecules distributed?** In a gas at rest at temperature $T$, some molecules are slow and some fast, and they move in all directions. Maxwell found the distribution in 1860, before the Boltzmann distribution or the canonical ensemble existed, and the argument he used is still worth knowing.

## What kinetic theory assumes

The theory describes a **dilute gas**:

- The molecules are small compared with their spacing, so that most of the time a molecule is far from all the others.
- Between collisions the molecules move freely, in straight lines at constant velocity (any external force, such as gravity, is negligible over the distances involved).
- Collisions are brief and elastic, and they involve two molecules at a time.
- The motion is classical.

We write $f(\mathbf v)\,d^3v$ for the **fraction of molecules whose velocity lies in the small box $d^3v = dv_x\,dv_y\,dv_z$ around $\mathbf v$**. It is a probability density in velocity space, normalised by $\int f\,d^3v = 1$. For $N$ molecules in a volume $V$, the number density of molecules with velocities in that box is $n\,f(\mathbf v)\,d^3v$, with $n = N/V$.

## Maxwell's argument

Maxwell made two assumptions that seem almost too modest to determine anything.

1. **Isotropy.** There is no preferred direction in a gas at rest, so $f$ depends only on the *length* of $\mathbf v$: $f(\mathbf v) = \phi(v_x^2 + v_y^2 + v_z^2)$.
2. **Independence.** The probability of finding a given $v_x$ does not depend on the values of $v_y$ and $v_z$, so $f$ factorises: $f(\mathbf v) = g(v_x)\,g(v_y)\,g(v_z)$.

Together,

$$
g(v_x)\,g(v_y)\,g(v_z) = \phi\!\left(v_x^2 + v_y^2 + v_z^2\right) .
$$

Take the logarithm, with $h = \ln g$ and $s = v_x^2 + v_y^2 + v_z^2$:

$$
h(v_x) + h(v_y) + h(v_z) = \ln\phi(s) .
$$

Differentiate with respect to $v_x$ alone. The right-hand side depends on $v_x$ only through $s$, and $\partial s/\partial v_x = 2v_x$, so

$$
h'(v_x) = 2v_x\,\frac{d\ln\phi}{ds}
\quad\Longrightarrow\quad
\frac{h'(v_x)}{v_x} = 2\,\frac{d\ln\phi}{ds} .
$$

The left side depends only on $v_x$. The right side depends only on $s$, which can be changed freely by varying $v_y$ and $v_z$ while $v_x$ is held fixed. So both sides must be a constant, which we call $-2\alpha$:

$$
h'(v_x) = -2\alpha v_x \quad\Longrightarrow\quad g(v_x) \propto e^{-\alpha v_x^2} .
$$

The constant must be positive, $\alpha > 0$, or $g$ could not be normalised. Normalising,

$$
g(v_x) = \sqrt{\frac{\alpha}{\pi}}\;e^{-\alpha v_x^2}, \qquad \langle v_x^2\rangle = \frac{1}{2\alpha} .
$$

**Each velocity component is Gaussian.** The argument gives the *shape* but not $\alpha$: that is where temperature enters. By the equipartition theorem, $\tfrac12m\langle v_x^2\rangle = \tfrac12k_BT$, so $\langle v_x^2\rangle = k_BT/m$ and $\alpha = m/2k_BT$. (We will also see in the section on [collisions with a wall]({% include section-url.html slug="wall-collisions-effusion" %}) that the same value follows from the pressure and the ideal-gas law, without reference to equipartition.)

## The result

> **The Maxwell velocity distribution.** In a gas at rest at temperature $T$, the fraction of molecules of mass $m$ with velocity in $d^3v$ around $\mathbf v$ is $f(\mathbf v)\,d^3v$, with
>
> $$
> f(\mathbf v) = \left(\frac{m}{2\pi k_BT}\right)^{3/2}\exp\!\left(-\frac{m(v_x^2 + v_y^2 + v_z^2)}{2k_BT}\right) .
> $$

Each component has the Gaussian distribution of mean zero and variance $k_BT/m$,

$$
g(v_x) = \left(\frac{m}{2\pi k_BT}\right)^{1/2}e^{-mv_x^2/2k_BT},
$$

and the three components are independent. The width of the Gaussian is $\sqrt{k_BT/m}$: for nitrogen at 300 K, about 300 m/s.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/kt-vx-distribution.svg' | relative_url }}" alt="Three bell curves for one velocity component of nitrogen at 100, 300 and 1000 K; the hotter the gas, the wider and lower the curve">
  <figcaption>The distribution of one velocity component of a nitrogen molecule. All curves have mean zero. Heating the gas widens the distribution in proportion to $\sqrt T$.</figcaption>
</figure>

The first moments follow at once from the Gaussian:

| Quantity | Value |
|---|---|
| $\langle v_x\rangle$ | $0$ (no net motion in any direction) |
| $\langle v_x^2\rangle$ | $k_BT/m$ |
| $\langle \lvert v_x\rvert\rangle$ | $\sqrt{2k_BT/\pi m}$ |
| $\langle v^2\rangle = \langle v_x^2 + v_y^2 + v_z^2\rangle$ | $3k_BT/m$ |
| $\langle\tfrac12mv^2\rangle$ | $\tfrac32k_BT$ |

The last line is the equipartition result for the translational energy, now seen to follow from the distribution. The next section works out the distribution of the speed $v = \lvert\mathbf v\rvert$ itself, which is not Gaussian.

## Where the distribution comes from

Maxwell's two assumptions are not obviously true: why should the components be independent? Boltzmann's route avoids that question. In the [canonical ensemble]({% include section-url.html slug="canonical-ensemble" %}) the probability of a microstate is proportional to $e^{-H/k_BT}$. For a gas the Hamiltonian is a sum $H = \sum_i p_i^2/2m + U(\mathbf r_1, \dots, \mathbf r_N)$ of a kinetic part and a part that depends on positions. The Boltzmann factor therefore *factorises*, as the section on [independent particles]({% include section-url.html slug="independent-particles" %}) showed: the momenta are independent of the positions and of each other, each with the distribution $e^{-p^2/2mk_BT}$. Setting $\mathbf p = m\mathbf v$ gives the Maxwell distribution.

This has two consequences that Maxwell's argument does not make obvious.

- The velocity distribution does **not depend on the interactions**. It is the same for an ideal gas, a dense real gas, a liquid, and even the atoms of a solid. What changes with interactions is the spatial arrangement of the molecules, not their velocities.
- It does not depend on the **density or on any external potential**. In a gas in a gravitational field, the density falls off with height but the velocity distribution at each height is the same Maxwellian.

## Moving and non-uniform gases

If the gas as a whole flows with velocity $\mathbf u$, the distribution is the Maxwell distribution *in the rest frame of the gas*:

$$
f(\mathbf v) = \left(\frac{m}{2\pi k_BT}\right)^{3/2}\exp\!\left(-\frac{m(\mathbf v - \mathbf u)^2}{2k_BT}\right) .
$$

The temperature measures the random motion relative to the flow. A gas in a jet engine or in a wind has a large mean velocity but is not necessarily hot.

Real gases are rarely uniform. Even so, if $n$, $T$ and $\mathbf u$ change slowly in space and time compared with the distances and times between collisions, each small region of the gas is close to equilibrium, and

$$
f(\mathbf r, \mathbf v, t) \approx n(\mathbf r, t)\left(\frac{m}{2\pi k_BT(\mathbf r, t)}\right)^{3/2}\exp\!\left(-\frac{m[\mathbf v - \mathbf u(\mathbf r, t)]^2}{2k_BT(\mathbf r, t)}\right) .
$$

This is a **local Maxwellian**, and it is the starting point for the transport theory in the later sections. The small departures from it are what carry heat, momentum and matter.

## Why do gases reach it?

Real gases are never prepared with a Maxwell distribution. They get there through collisions. A collision between two molecules conserves their total momentum and kinetic energy but changes how that energy is split between them, so repeated collisions shuffle the energy among all the molecules. For nitrogen at atmospheric pressure each molecule collides about $7 \times 10^9$ times per second, as we will see in the section on the [mean free path]({% include section-url.html slug="mean-free-path" %}), so a few nanoseconds are enough for any starting distribution to relax to the Maxwellian. Boltzmann proved in 1872 that collisions drive any initial distribution towards the Maxwell distribution and never away from it. We return to his argument in the section on the [Boltzmann equation]({% include section-url.html slug="boltzmann-equation" %}).

The distribution has also been measured directly. In molecular-beam experiments a velocity selector (for example, a set of slotted discs on a rotating axle) transmits only molecules of one speed, and the intensity of the transmitted beam is measured as a function of the rotation rate. Beams that leave an oven are not Maxwellian, because faster molecules are over-represented (we will see why in the section on effusion), but after allowing for that, measurements such as those of Miller and Kusch on potassium and thallium beams in 1955 agree with the Maxwell distribution over the range of speeds measured.

## Exercises

1. Show that $\int f(\mathbf v)\,d^3v = 1$ for the Maxwell distribution, using $\int_{-\infty}^{\infty}e^{-ax^2}dx = \sqrt{\pi/a}$.
2. Find $\langle\lvert v_x\rvert\rangle$ for the Maxwell distribution, and evaluate it for helium at 300 K.
3. What fraction of the molecules of a gas has $v_x > 0$? What fraction has $v_x > \sqrt{k_BT/m}$? (You will need the error function; $\operatorname{erf}(1/\sqrt2) = 0.683$.)
4. Two gases, hydrogen ($m = 2$ u) and nitrogen ($m = 28$ u), are at the same temperature. What is the ratio of the widths of their velocity-component distributions? What is the ratio of the mean kinetic energies?
5. Show that the correlation $\langle v_xv_y\rangle$ vanishes for the Maxwell distribution. Is this true for a gas that is flowing with velocity $\mathbf u = u\hat{\mathbf x}$?
6. Suppose that velocity components were independent, as Maxwell assumed, but that $f$ were *not* isotropic. Give an example of a distribution that satisfies the independence assumption but not isotropy, and say what physical situation it might describe.

<details markdown="1">
<summary>Answers</summary>

1. $\int f\,d^3v = \left(\int g\,dv_x\right)^3$ and $\int g\,dv_x = \sqrt{m/2\pi k_BT}\sqrt{2\pi k_BT/m} = 1$.
2. $\langle\lvert v_x\rvert\rangle = 2\int_0^\infty v_x\,g\,dv_x = 2\sqrt{\dfrac{m}{2\pi k_BT}}\dfrac{k_BT}{m} = \sqrt{\dfrac{2k_BT}{\pi m}}$. For helium ($m = 4.00$ u $= 6.65\times10^{-27}$ kg) at 300 K this is $\sqrt{2 \times 4.14\times10^{-21}/(\pi \times 6.65\times10^{-27})} \approx 630$ m/s.
3. Half. For $v_x > \sigma$, where $\sigma = \sqrt{k_BT/m}$: $\tfrac12\left[1 - \operatorname{erf}(1/\sqrt2)\right] = \tfrac12(1 - 0.683) = 0.159$.
4. The width is $\propto m^{-1/2}$, so hydrogen's is $\sqrt{14} \approx 3.7$ times larger. The mean kinetic energies are equal, $\tfrac32k_BT$.
5. $\langle v_xv_y\rangle = \langle v_x\rangle\langle v_y\rangle = 0$ because the components are independent with zero means. In the flowing gas, $\langle v_x\rangle = u$ and $\langle v_y\rangle = 0$, so the product average is still zero, but $\langle v_x^2\rangle = k_BT/m + u^2$ is larger than $\langle v_y^2\rangle$.
6. A gas in which the temperature differs along different axes, $f \propto \exp[-(m_1v_x^2/T_x + \dots)/2k_B]$ with $T_x \ne T_y$. A gas with different temperatures in different directions can be produced briefly, for example by a sudden compression along one axis, or in a plasma in a strong magnetic field. Collisions then restore isotropy.

</details>
