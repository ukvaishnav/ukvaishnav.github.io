---
title: Speed and energy distributions
layout: course-section
---

The Maxwell velocity distribution is a distribution in a three-dimensional space. Most questions about a gas are about a single number: how fast does a molecule move, how much energy does it carry, how many have enough energy to react or to escape. This section turns the velocity distribution into distributions of the speed and of the energy, and uses them to answer such questions.

## The speed distribution

The probability that a molecule has *speed* $v$, whatever its direction, is found by adding up $f(\mathbf v)\,d^3v$ over all velocities with magnitude between $v$ and $v + dv$. These velocities fill a spherical shell of volume $4\pi v^2\,dv$, on which $f$ is constant, so

$$
F(v)\,dv = 4\pi v^2 f(v)\,dv = 4\pi\left(\frac{m}{2\pi k_BT}\right)^{3/2}v^2\,e^{-mv^2/2k_BT}\,dv .
$$

This is the **Maxwell speed distribution**, which we met as a distribution in the section on [common distributions]({% include section-url.html slug="common-distributions" %}). It starts as $v^2$, because there are few velocities of small length, and ends as a Gaussian, because fast molecules are exponentially rare. Its peak is the compromise between the two.

It is convenient to measure speeds in units of the most probable speed $v_p$, defined below. With $x = v/v_p$,

$$
F(v)\,dv = \frac{4}{\sqrt\pi}\,x^2e^{-x^2}\,dx ,
$$

a form with no parameters, so that every gas at every temperature has the same curve in these units.

### Three characteristic speeds

There is no single "speed of a molecule", but there are three natural choices.

- **Most probable speed.** The maximum of $F(v)$, where $d(v^2e^{-mv^2/2k_BT})/dv = 0$:

$$
v_p = \sqrt{\frac{2k_BT}{m}} .
$$

- **Mean speed.** $\bar v = \langle v\rangle = \int_0^\infty vF(v)\,dv$:

$$
\bar v = \sqrt{\frac{8k_BT}{\pi m}} = \frac{2}{\sqrt\pi}\,v_p \approx 1.128\,v_p .
$$

- **Root-mean-square speed.** $v_{\text{rms}} = \sqrt{\langle v^2\rangle}$. From $\tfrac12m\langle v^2\rangle = \tfrac32k_BT$:

$$
v_{\text{rms}} = \sqrt{\frac{3k_BT}{m}} = \sqrt{\tfrac32}\,v_p \approx 1.225\,v_p .
$$

They are in the ratio $1 : 1.128 : 1.225$. The long tail towards high speeds pulls the mean above the peak, and the rms, which weights fast molecules by their square, above the mean. All three scale as $\sqrt{T/m}$.

All moments follow from one integral. With $x = v/v_p$,

$$
\langle v^n\rangle = v_p^n\,\frac{2}{\sqrt\pi}\,\Gamma\!\left(\frac{n+3}{2}\right),
$$

which gives $\Gamma(2) = 1$ for $n = 1$ and $\Gamma(5/2) = 3\sqrt\pi/4$ for $n = 2$, in agreement with the values above.

| Gas at 300 K | $v_p$ (m/s) | $\bar v$ (m/s) | $v_{\text{rms}}$ (m/s) |
|---|---|---|---|
| Hydrogen, H$_2$ | 1573 | 1775 | 1927 |
| Helium | 1116 | 1260 | 1367 |
| Nitrogen, N$_2$ | 422 | 476 | 517 |
| Oxygen, O$_2$ | 395 | 446 | 484 |
| Xenon | 195 | 220 | 239 |

The speed of sound in a gas, $\sqrt{\gamma k_BT/m}$, is of the same order as these speeds, about 350 m/s in nitrogen at 300 K. Sound is a disturbance carried by the molecules, so it cannot travel much faster than they do.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/kt-speed-energy.svg' | relative_url }}" alt="Left: speed distributions of helium, nitrogen and xenon at 300 K; helium is the widest and lowest curve, xenon the narrowest and tallest. Right: the energy distribution, with its peak at half of kT and its mean at one and a half kT">
  <figcaption>Left: speed distributions at 300 K. All three gases have the same average kinetic energy, so the lighter the molecule the faster it moves, and the wider its distribution. Right: the distribution of the kinetic energy, which is the same for every gas.</figcaption>
</figure>

### Fractions of molecules in a speed range

The fraction of molecules with speed below $x\,v_p$ is

$$
\int_0^{xv_p}F\,dv = \operatorname{erf}(x) - \frac{2}{\sqrt\pi}\,x\,e^{-x^2} .
$$

From this, 43% of molecules are slower than $v_p$ (and so 57% are faster); 39% are faster than $v_{\text{rms}}$; 4.6% are faster than $2v_p$; and only 0.044% are faster than $3v_p$.

## The energy distribution

The kinetic energy of a molecule is $E = \tfrac12mv^2$, so $dE = mv\,dv$. Writing $p(E)\,dE = F(v)\,dv$ and using $v^2dv = v\cdot v\,dv = \sqrt{2E/m}\;dE/m$,

$$
p(E)\,dE = \frac{2}{\sqrt\pi}\,(k_BT)^{-3/2}\sqrt E\;e^{-E/k_BT}\,dE .
$$

This is independent of the mass: **all gases at the same temperature have the same distribution of kinetic energy**. In terms of $\varepsilon = E/k_BT$, it is a gamma distribution, $p\,d\varepsilon = \frac{2}{\sqrt\pi}\sqrt\varepsilon\,e^{-\varepsilon}d\varepsilon$, and its moments are $\langle\varepsilon^k\rangle = \Gamma(k + \tfrac32)/\Gamma(\tfrac32)$. In particular

$$
\langle E\rangle = \tfrac32k_BT, \qquad \langle E^2\rangle = \tfrac{15}{4}(k_BT)^2, \qquad \sqrt{\langle E^2\rangle - \langle E\rangle^2} = \sqrt{\tfrac32}\,k_BT .
$$

The standard deviation is 82% of the mean: the energy of a single molecule is far from sharp. (The *total* energy of $N$ molecules has relative width $\sqrt{2/3N}$, tiny for a macroscopic gas.)

### The most probable energy is not $\tfrac12mv_p^2$

The distribution $p(E)$ peaks at $E = \tfrac12k_BT$ (set $d(\sqrt E\,e^{-E/k_BT})/dE = 0$). But the kinetic energy of a molecule moving at the most probable speed is $\tfrac12mv_p^2 = k_BT$, twice as large. There is no contradiction. $F(v)\,dv$ and $p(E)\,dE$ describe the same probability, but because $E\propto v^2$ is a non-linear function of $v$, a unit interval of $E$ does not correspond to a unit interval of $v$, and the peaks of the two densities do not map onto each other. The same happens to any histogram: re-plot it against the logarithm of the variable and the peak moves. Whenever you speak of "the most probable value", you must say of which variable.

## Tails: the few molecules that matter

Many processes are controlled not by the typical molecule but by the rare one with a large energy: a chemical reaction needs a minimum energy $E_0$ to proceed, a light molecule can escape a planet's gravity only if it moves fast enough. The fraction of molecules with $E > E_0$ is

$$
Q(x) = \int_{E_0}^\infty p(E)\,dE = \operatorname{erfc}\sqrt x + \frac{2}{\sqrt\pi}\sqrt x\,e^{-x}, \qquad x = \frac{E_0}{k_BT} .
$$

For $x \gg 1$ this is dominated by the exponential,

$$
Q \approx \frac{2}{\sqrt\pi}\sqrt x\;e^{-E_0/k_BT} .
$$

| $x = E_0/k_BT$ | 1 | 3 | 5 | 10 | 20 |
|---|---|---|---|---|---|
| $Q(x)$ | 0.57 | 0.11 | 0.019 | $1.7\times10^{-4}$ | $1.1\times10^{-8}$ |

The fraction falls very steeply, and changes rapidly with temperature. This is the origin of the **Arrhenius law**: the rate of a process with activation energy $E_a$ is proportional to $e^{-E_a/k_BT}$. For $E_a/k_BT = 20$ (typical of many reactions at room temperature) the rate roughly doubles for a rise of 10 K, because $d\ln Q/dT \approx E_a/k_BT^2$.

### Example: why the Earth keeps its nitrogen but not its hydrogen

To escape from the Earth, a molecule at the top of the atmosphere must have a speed greater than the escape speed, $v_{\text{esc}} = 11.2$ km/s, and be moving outwards without colliding. The temperature at the top of the atmosphere is of order 1000 K. The fraction of molecules above the escape speed is $Q(x)$ with $x = \tfrac12mv_{\text{esc}}^2/k_BT = (v_{\text{esc}}/v_p)^2$:

| Gas (at 1000 K) | $v_p$ (km/s) | $x = (v_{\text{esc}}/v_p)^2$ | $Q(x)$ |
|---|---|---|---|
| H atoms | 4.06 | 7.6 | $1.6\times10^{-3}$ |
| H$_2$ | 2.87 | 15 | $1.1\times10^{-6}$ |
| He | 2.04 | 30 | $5\times10^{-13}$ |
| O atoms | 1.02 | 121 | $5\times10^{-52}$ |
| N$_2$ | 0.77 | 211 | $3\times10^{-91}$ |

A fraction of $10^{-3}$ of the hydrogen atoms moves faster than the escape speed, so hydrogen leaks away over a geological time. For helium the fraction is $10^{-13}$ and for nitrogen it is smaller than one part in $10^{90}$. This is why the atmosphere is made of nitrogen and oxygen, and why hydrogen and helium are rare in it. The same argument, with $v_{\text{esc}} = 2.4$ km/s for the Moon, explains why the Moon has no atmosphere at all. (The estimate is only qualitative: the loss rate also depends on how often the fast molecules collide on their way out, and on other escape mechanisms.)

## The relative speed of two molecules

Collisions depend on how fast molecules move *relative* to each other, not relative to the walls. Take two molecules of masses $m_1$ and $m_2$ in a gas at temperature $T$, with independent Maxwell velocities $\mathbf v_1$ and $\mathbf v_2$. The components of the relative velocity $\mathbf v_r = \mathbf v_1 - \mathbf v_2$ are differences of independent Gaussians, so they are Gaussian too, with mean zero and variance

$$
\frac{k_BT}{m_1} + \frac{k_BT}{m_2} = \frac{k_BT}{\mu}, \qquad \mu = \frac{m_1m_2}{m_1 + m_2} .
$$

So **the relative velocity has the Maxwell distribution with the reduced mass $\mu$ in place of $m$.** In particular

$$
\langle v_r\rangle = \sqrt{\frac{8k_BT}{\pi\mu}} .
$$

For identical molecules $\mu = m/2$, and

$$
\langle v_r\rangle = \sqrt2\,\bar v .
$$

The mean relative speed is $\sqrt2$ times the mean speed. This factor of $\sqrt2$ appears in the collision rate and the mean free path of the next section.

The total kinetic energy splits into the motion of the centre of mass and the relative motion, $\tfrac12m_1v_1^2 + \tfrac12m_2v_2^2 = \tfrac12MV^2 + \tfrac12\mu v_r^2$, with $M = m_1 + m_2$ and $\mathbf V = (m_1\mathbf v_1 + m_2\mathbf v_2)/M$. The covariance of $\mathbf V$ and $\mathbf v_r$ vanishes, and since both are Gaussian they are independent. A chemical reaction between two molecules can use only the energy of the relative motion, $\tfrac12\mu v_r^2$, because the centre-of-mass energy must be conserved in the collision.

## Exercises

1. Calculate $v_p$, $\bar v$ and $v_{\text{rms}}$ for oxygen at 300 K, and check the ratios $1 : 1.128 : 1.225$.
2. At what temperature does hydrogen (H$_2$) have the same rms speed as nitrogen at 300 K?
3. What fraction of molecules is faster than the mean speed $\bar v$? (Use $\operatorname{erf}(1.128) = 0.8873$.)
4. Show that $p(E)$ is normalised, and that $\langle E\rangle = \tfrac32k_BT$, using the gamma function: $\int_0^\infty\varepsilon^{k}e^{-\varepsilon}d\varepsilon = \Gamma(k + 1)$ and $\Gamma(\tfrac12) = \sqrt\pi$.
5. What fraction of molecules has a kinetic energy greater than $5k_BT$? Compare this with the fraction having a speed greater than $\sqrt5\,v_p$, and explain.
6. Find the mean relative speed of a helium atom and a xenon atom in a mixture at 300 K. Compare it with the mean relative speed of two nitrogen molecules.
7. Show that the mean of $1/v$ is $\langle 1/v\rangle = \sqrt{2m/\pi k_BT}$. (This average appears in the rate of absorption of molecules by a surface moving at their speed.)

<details markdown="1">
<summary>Answers</summary>

1. $m = 32.0$ u. $v_p = \sqrt{2k_BT/m} = 395$ m/s, $\bar v = 446$ m/s, $v_{\text{rms}} = 484$ m/s. The ratios are $446/395 = 1.128$ and $484/395 = 1.225$.
2. $v_{\text{rms}}\propto\sqrt{T/m}$, so $T_{\text{H}_2} = 300\ \text{K}\times 2.016/28.01 = 21.6$ K.
3. The fraction slower than $x\,v_p$ with $x = 2/\sqrt\pi = 1.128$ is $\operatorname{erf}(1.128) - \frac{2}{\sqrt\pi}(1.128)e^{-1.273} \approx 0.53$. So 47% are faster than $\bar v$.
4. $\int_0^\infty p\,d\varepsilon = \frac{2}{\sqrt\pi}\Gamma(\tfrac32) = \frac{2}{\sqrt\pi}\cdot\frac{\sqrt\pi}{2} = 1$, and $\langle\varepsilon\rangle = \frac{2}{\sqrt\pi}\Gamma(\tfrac52) = \frac{2}{\sqrt\pi}\cdot\frac{3\sqrt\pi}{4} = \frac32$.
5. $Q(5) = 0.0186$. A speed above $\sqrt5\,v_p$ means $\tfrac12mv^2 > 5k_BT$, which is the same condition, so the two fractions are equal: they describe the same set of molecules. (Different variables, same event.)
6. $\mu = 4.003 \times 131.29/135.30\ \text{u} = 3.884$ u, so $\langle v_r\rangle = \sqrt{8k_BT/\pi\mu} = 1279$ m/s. For two N$_2$ molecules, $\sqrt2\times476 = 673$ m/s. The helium atoms dominate the relative motion.
7. $\langle 1/v\rangle = \int_0^\infty\frac1vF\,dv = 4\pi\left(\frac{m}{2\pi k_BT}\right)^{3/2}\int_0^\infty v\,e^{-mv^2/2k_BT}dv = 4\pi\left(\frac{m}{2\pi k_BT}\right)^{3/2}\frac{k_BT}{m} = \sqrt{\frac{2m}{\pi k_BT}}$.

</details>
