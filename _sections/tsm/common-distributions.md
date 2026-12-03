---
title: Common distributions
layout: course-section
---

A handful of probability distributions appear again and again in physics. Each comes from a simple underlying picture: independent trials, rare events, sums of many small effects, waiting for something to happen, or the length of a random vector. If you know the picture, you know when to expect the distribution, and you can usually derive its formula in a few lines.

For each distribution below we give the formula, its mean and variance, where it comes from and where it appears.

## Uniform distribution

The simplest case: every value in an interval $a \le x \le b$ is equally likely.

$$
p(x) = \frac{1}{b-a}, \qquad \langle x \rangle = \frac{a+b}{2}, \qquad \sigma^2 = \frac{(b-a)^2}{12} .
$$

It describes complete ignorance within known limits: the phase of an oscillator observed at a random time, or the direction of a molecule's velocity in the plane. It is also what a computer's random number generator produces, and the other distributions on this page can be built from it.

## Binomial distribution

Perform $N$ independent trials, each of which succeeds with probability $p$ and fails with probability $q = 1-p$. The probability of exactly $n$ successes is

$$
P(n) = \binom{N}{n} p^n q^{N-n}, \qquad n = 0, 1, \dots, N .
$$

The factor $p^n q^{N-n}$ is the probability of one particular sequence with $n$ successes, and $\binom{N}{n}$ counts how many such sequences there are. The binomial theorem shows that the probabilities add up to $(p+q)^N = 1$.

$$
\langle n \rangle = Np, \qquad \sigma^2 = Npq .
$$

The quickest way to see this is to write $n = s_1 + s_2 + \cdots + s_N$, where $s_i$ is 1 if trial $i$ succeeds and 0 if it fails. Each $s_i$ has mean $p$ and variance $p - p^2 = pq$. Means always add, and for independent trials variances add too.

We met this distribution in the previous section, for particles in the two halves of a box ($p = \tfrac12$). Other examples: the number of spin-up magnetic moments among $N$ independent spins, or the number of steps to the right in a random walk of $N$ steps.

The relative width is

$$
\frac{\sigma}{\langle n \rangle} = \sqrt{\frac{q}{p}}\,\frac{1}{\sqrt N} ,
$$

which goes to zero for large $N$. This $1/\sqrt{N}$ is the reason thermodynamic quantities have sharp values.

The binomial distribution has two important limits, shown below. When successes are rare it becomes the Poisson distribution; when there are many trials it becomes the Gaussian.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/dist-binomial-limits.svg' | relative_url }}" alt="Left: binomial bars for N = 50, p = 0.1 matched by Poisson points with lambda = 5. Right: binomial bars for N = 50, p = 0.5 matched by a Gaussian curve">
  <figcaption>Two limits of the binomial distribution. Left: with small $p$ it is close to a Poisson distribution with the same mean. Right: with many trials it is close to a Gaussian with the same mean and variance.</figcaption>
</figure>

## Poisson distribution

Let $N \to \infty$ and $p \to 0$, keeping the mean $\lambda = Np$ fixed. For $n \ll N$,

$$
\frac{N!}{(N-n)!} = N(N-1)\cdots(N-n+1) \approx N^n, \qquad
(1-p)^{N-n} \approx \left(1 - \frac{\lambda}{N}\right)^N \to e^{-\lambda} .
$$

So the binomial probability becomes

$$
P(n) = \frac{\lambda^n}{n!}\, e^{-\lambda}, \qquad n = 0, 1, 2, \dots
$$

This is the **Poisson distribution**. It describes the number of independent, rare events in a fixed interval when we know only their average rate: radioactive decays registered by a counter in one second, photons arriving at a detector, or the number of molecules found in a small part of a gas.

It is normalised, since $\sum_n \lambda^n/n! = e^{\lambda}$. Its mean and variance are equal:

$$
\langle n \rangle = \lambda, \qquad \sigma^2 = \lambda .
$$

These also follow from the binomial results with $p \to 0$: $Np = \lambda$ and $Npq \to \lambda$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/dist-poisson.svg' | relative_url }}" alt="Poisson distributions for lambda = 1, 4 and 10, becoming broader, more symmetric and moving to the right as lambda grows">
  <figcaption>Poisson distributions. For small $\lambda$ the distribution is lopsided, with $P(0) = P(1)$ when $\lambda = 1$. As $\lambda$ grows it becomes broader and more symmetric, looking more and more like a Gaussian.</figcaption>
</figure>

Since $\sigma = \sqrt{\lambda}$, the relative fluctuation is $1/\sqrt{\lambda}$. Counting 100 events gives a 10% uncertainty, counting 10 000 gives 1%. In optics and electronics this is called **shot noise**.

**Example: density fluctuations.** Air at room conditions has about $2.7 \times 10^{25}$ molecules per cubic metre. A small volume $v$ of a large container holds a Poisson number of molecules with mean $\lambda = nv$. For a cube of side $1\ \mu\text{m}$, $\lambda \approx 2.7 \times 10^7$ and the relative fluctuation is about $2 \times 10^{-4}$: the density is well defined. For a cube of side $10\ \text{nm}$, $\lambda \approx 27$ and the fluctuation is about 20%. At this scale, "the density of the gas" is no longer a sharp quantity.

## Gaussian (normal) distribution

$$
p(x) = \frac{1}{\sqrt{2\pi\sigma^2}}\, \exp\!\left[-\frac{(x-\mu)^2}{2\sigma^2}\right], \qquad -\infty < x < \infty .
$$

The two parameters are its mean and standard deviation: $\langle x \rangle = \mu$, $\langle (x-\mu)^2 \rangle = \sigma^2$.

Everything about the Gaussian follows from the one integral

$$
\int_{-\infty}^{\infty} e^{-ax^2}\, dx = \sqrt{\frac{\pi}{a}} ,
$$

and its derivatives with respect to $a$. The odd central moments vanish by symmetry, and the even ones are

$$
\langle (x-\mu)^{2k} \rangle = (2k-1)!!\,\sigma^{2k} ,
$$

so $\langle (x-\mu)^4 \rangle = 3\sigma^4$ and $\langle (x-\mu)^6 \rangle = 15\sigma^6$. These are the pairing counts from the section on moments. A Gaussian is completely determined by its mean and variance.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/dist-gaussian.svg' | relative_url }}" alt="A Gaussian curve with the regions within one, two and three standard deviations shaded, and the full width at half maximum marked">
  <figcaption>The Gaussian. 68.3% of the probability lies within $\pm\sigma$ of the mean, 95.4% within $\pm 2\sigma$ and 99.7% within $\pm 3\sigma$. The full width at half maximum is $2\sqrt{2\ln 2}\,\sigma \approx 2.355\,\sigma$.</figcaption>
</figure>

The probability of lying within $k\sigma$ of the mean is given by the **error function**,

$$
P(\lvert x-\mu\rvert < k\sigma) = \operatorname{erf}\!\left(\frac{k}{\sqrt 2}\right), \qquad
\operatorname{erf}(z) = \frac{2}{\sqrt\pi}\int_0^z e^{-t^2}\, dt .
$$

**From the binomial.** For large $N$, apply Stirling's approximation to $\ln P(n)$ and expand around its maximum at $n = Np$. The first derivative vanishes there, and keeping the second-order term gives

$$
P(n) \approx \frac{1}{\sqrt{2\pi Npq}}\, \exp\!\left[-\frac{(n - Np)^2}{2Npq}\right] ,
$$

a Gaussian with the binomial's mean and variance. The same happens to the Poisson distribution for large $\lambda$.

These are examples of a much more general result, the **central limit theorem**: a sum of many independent random quantities is Gaussian, whatever their individual distributions. We prove it in a later section. It is why the Gaussian appears everywhere: the velocity component of a molecule, the displacement of a Brownian particle, measurement errors, and the fluctuations of any extensive thermodynamic quantity.

## Exponential distribution

$$
p(t) = \frac{1}{\tau}\, e^{-t/\tau}, \qquad t \ge 0, \qquad \langle t \rangle = \tau, \qquad \sigma = \tau .
$$

**Waiting times.** Suppose events happen at random at an average rate $1/\tau$, as in the Poisson picture. The probability that no event happens in a time $t$ is the Poisson $P(0)$ with $\lambda = t/\tau$, which is $e^{-t/\tau}$. So the waiting time until the next event has the exponential distribution. The lifetime of a radioactive nucleus, the time between collisions of a gas molecule (with $\tau$ the mean free time) and the time until an excited atom emits a photon are all exponentially distributed.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/dist-exponential.svg' | relative_url }}" alt="A decaying exponential curve with the area beyond t = tau shaded">
  <figcaption>The exponential distribution. The shaded area is the probability of waiting longer than the mean time $\tau$: $e^{-1} \approx 37\%$.</figcaption>
</figure>

The exponential distribution has no memory:

$$
P(t > s + u \mid t > s) = \frac{e^{-(s+u)/\tau}}{e^{-s/\tau}} = e^{-u/\tau} = P(t > u) .
$$

A nucleus that has survived for an hour is exactly as likely to decay in the next minute as a freshly made one. It does not age.

**Boltzmann factors.** The same shape appears for energies. A molecule of mass $m$ in an isothermal atmosphere is found at height $z$ with probability density proportional to $e^{-mgz/k_BT}$. This is an exponential distribution with mean height $k_BT/mg$, which is about 9 km for nitrogen at 300 K. We will see in the canonical ensemble that $e^{-E/k_BT}$ is the general rule.

## Rayleigh distribution

Let $v_x$ and $v_y$ be independent Gaussian variables with mean zero and the same variance $\sigma^2$. What is the distribution of the length $v = \sqrt{v_x^2 + v_y^2}$ of the vector?

The joint density depends only on $v$:

$$
p(v_x, v_y)\, dv_x\, dv_y = \frac{1}{2\pi\sigma^2}\, e^{-v^2/2\sigma^2}\, dv_x\, dv_y .
$$

All points at distance between $v$ and $v + dv$ from the origin lie in a ring of area $2\pi v\, dv$. Multiplying the density by this area gives

$$
p(v) = \frac{v}{\sigma^2}\, e^{-v^2/2\sigma^2}, \qquad v \ge 0 .
$$

This is the **Rayleigh distribution**.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/dist-rayleigh.svg' | relative_url }}" alt="Left: a cloud of points drawn from a two-dimensional Gaussian with a ring highlighted. Right: a histogram of their distances from the origin, matched by the Rayleigh curve">
  <figcaption>Left: 4000 velocity vectors with independent Gaussian components. The density is largest at the origin, but the ring at radius $v$ has area $2\pi v\,dv$, which vanishes at the origin. Right: the distribution of their lengths, which is the Rayleigh distribution.</figcaption>
</figure>

The density of points is highest at the centre, yet the most likely length is not zero. Very few points lie in the tiny area near the origin. The factor $v$ from the ring area pushes the peak out to $v = \sigma$.

$$
\text{mode} = \sigma, \qquad \langle v \rangle = \sigma\sqrt{\frac{\pi}{2}} \approx 1.25\,\sigma, \qquad \langle v^2 \rangle = 2\sigma^2, \qquad \sigma_v^2 = \left(2 - \frac{\pi}{2}\right)\sigma^2 .
$$

Where it appears:

- **Speeds in two dimensions.** For a gas confined to a surface, each velocity component is Gaussian with $\sigma^2 = k_BT/m$, so the speed has the Rayleigh distribution.
- **Amplitude of a random sum of waves.** Adding many waves with random phases is a random walk in the plane. The real and imaginary parts of the total are Gaussian, so the amplitude is Rayleigh distributed. This describes the intensity pattern of laser speckle and the heights of ocean waves.

## Maxwell speed distribution

In three dimensions each velocity component is Gaussian with $\sigma^2 = k_BT/m$. The same argument as for the Rayleigh distribution, with the spherical shell of volume $4\pi v^2\, dv$ in place of the ring, gives

$$
p(v) = 4\pi \left(\frac{m}{2\pi k_BT}\right)^{3/2} v^2\, e^{-mv^2/2k_BT} .
$$

The extra power of $v$ makes small speeds even less likely than in two dimensions. Three characteristic speeds are used:

$$
v_p = \sqrt{\frac{2k_BT}{m}}, \qquad
\langle v \rangle = \sqrt{\frac{8k_BT}{\pi m}}, \qquad
v_{\rm rms} = \sqrt{\langle v^2 \rangle} = \sqrt{\frac{3k_BT}{m}} .
$$

The most probable speed $v_p$ is where $p(v)$ is largest. The rms speed gives the average kinetic energy, $\tfrac12 m v_{\rm rms}^2 = \tfrac32 k_BT$, as equipartition requires. They are in the ratio $1 : 1.128 : 1.225$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/dist-maxwell.svg' | relative_url }}" alt="The Maxwell speed distribution with the most probable, mean and rms speeds marked by dashed lines">
  <figcaption>The Maxwell speed distribution. The long tail at high speeds pulls the mean above the most probable speed, and the rms speed is larger still.</figcaption>
</figure>

For nitrogen at 300 K these are 422, 476 and 517 m/s, a little faster than the speed of sound in air (about 350 m/s). That is no coincidence: sound is carried by the molecules' motion.

## Lorentzian (Cauchy) distribution

$$
p(x) = \frac{1}{\pi}\, \frac{\gamma}{(x - x_0)^2 + \gamma^2} .
$$

It is peaked at $x_0$, with full width at half maximum $2\gamma$. It is the line shape of a damped oscillator near resonance, and the natural shape of a spectral line from atoms whose excited states decay exponentially.

It looks harmless, but its tails fall off only as $1/x^2$. As a result, $\langle x^2 \rangle$ is infinite, and even $\langle x \rangle$ is undefined, because $\int x\,p(x)\,dx$ does not converge.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/dist-cauchy.svg' | relative_url }}" alt="A Gaussian and a Lorentzian with the same half-width, on linear and logarithmic scales; on the log scale the Lorentzian tails stay high while the Gaussian falls steeply">
  <figcaption>A Gaussian and a Lorentzian of the same width. On a linear scale they look similar. On a log scale the difference is dramatic: five half-widths from the centre the Gaussian has fallen to $2^{-25} \approx 3\times10^{-8}$ of its peak value, the Lorentzian only to $1/26$.</figcaption>
</figure>

Large values are not rare enough for the variance to exist. One consequence: the average of $N$ independent Lorentzian variables has exactly the same Lorentzian distribution as a single one. Averaging does not help at all. This is the standard counterexample to the central limit theorem, which requires a finite variance.

A simple way to produce it: a lamp at height $\gamma$ above a long wall spins and flashes at a random angle $\theta$, uniform in $(-\pi/2, \pi/2)$. The spot on the wall is at $x = \gamma\tan\theta$, which is Lorentzian distributed (see the exercises).

## Summary

| Distribution | $p(x)$ or $P(n)$ | Mean | Variance | Picture |
| --- | --- | --- | --- | --- |
| Uniform | $\dfrac{1}{b-a}$ | $\dfrac{a+b}{2}$ | $\dfrac{(b-a)^2}{12}$ | complete ignorance in an interval |
| Binomial | $\binom{N}{n}p^nq^{N-n}$ | $Np$ | $Npq$ | $N$ independent yes/no trials |
| Poisson | $\dfrac{\lambda^n e^{-\lambda}}{n!}$ | $\lambda$ | $\lambda$ | rare independent events |
| Gaussian | $\dfrac{e^{-(x-\mu)^2/2\sigma^2}}{\sqrt{2\pi\sigma^2}}$ | $\mu$ | $\sigma^2$ | sum of many small effects |
| Exponential | $\dfrac{e^{-t/\tau}}{\tau}$ | $\tau$ | $\tau^2$ | waiting time; Boltzmann factor |
| Rayleigh | $\dfrac{v}{\sigma^2}e^{-v^2/2\sigma^2}$ | $\sigma\sqrt{\pi/2}$ | $(2-\pi/2)\sigma^2$ | length of a 2D Gaussian vector |
| Maxwell | $\propto v^2 e^{-mv^2/2k_BT}$ | $\sqrt{8k_BT/\pi m}$ | $(3 - 8/\pi)\,k_BT/m$ | speed in 3D |
| Lorentzian | $\dfrac{\gamma/\pi}{(x-x_0)^2+\gamma^2}$ | undefined | infinite | resonance line shape |

## Exercises

1. Show that the Poisson distribution has $\langle n \rangle = \lambda$ and $\sigma^2 = \lambda$. (Hint: first find $\langle n(n-1) \rangle$.)
2. A Geiger counter records on average 3 counts per second. What is the probability of (a) no counts in a given second, (b) at least 2 counts?
3. Show that the exponential distribution has mean $\tau$ and standard deviation $\tau$. What fraction of nuclei survive beyond the half-life $t_{1/2} = \tau\ln 2$?
4. Using $\int_{-\infty}^\infty e^{-ax^2}dx = \sqrt{\pi/a}$, show that $\langle x^4 \rangle = 3\sigma^4$ for a Gaussian with zero mean.
5. For the Rayleigh distribution, find $\langle v \rangle$ and $\langle v^2 \rangle$. Show that for a two-dimensional gas the kinetic energy $E = \tfrac12 mv^2$ has an exponential distribution with mean $k_BT$.
6. Find the most probable, mean and rms speeds of nitrogen molecules ($m = 28$ u) at 300 K.
7. Starting from the Maxwell distribution, show that the kinetic energy of a molecule in three dimensions has the distribution $p(E) = \dfrac{2}{\sqrt\pi}\,(k_BT)^{-3/2}\sqrt{E}\,e^{-E/k_BT}$, and check that $\langle E \rangle = \tfrac32 k_BT$.
8. If $\theta$ is uniform on $(-\pi/2, \pi/2)$, show that $x = \tan\theta$ has the Lorentzian distribution $p(x) = \dfrac{1}{\pi(1+x^2)}$.
9. A measurement has Gaussian errors. How often should a result lie more than $3\sigma$ from the true value? In a set of 1000 measurements, about how many would you expect to?

<details markdown="1">
<summary>Answers</summary>

1. $\langle n \rangle = \sum_{n\ge1} \dfrac{\lambda^n e^{-\lambda}}{(n-1)!} = \lambda$. Similarly $\langle n(n-1) \rangle = \lambda^2$, so $\langle n^2 \rangle = \lambda^2 + \lambda$ and $\sigma^2 = \lambda$.
2. (a) $e^{-3} \approx 0.050$. (b) $1 - P(0) - P(1) = 1 - 4e^{-3} \approx 0.80$.
3. $\int_0^\infty t\,e^{-t/\tau}dt/\tau = \tau$, $\langle t^2 \rangle = 2\tau^2$, so $\sigma^2 = \tau^2$. Survival beyond $t_{1/2}$ is $e^{-\ln 2} = 1/2$, as the name says.
4. $\int x^2 e^{-ax^2}dx = -\dfrac{d}{da}\sqrt{\pi/a} = \tfrac12\sqrt\pi\,a^{-3/2}$ and $\int x^4 e^{-ax^2}dx = \tfrac34\sqrt\pi\,a^{-5/2}$. With $a = 1/2\sigma^2$, the ratio gives $\langle x^4 \rangle = \tfrac{3}{4a^2} = 3\sigma^4$.
5. $\langle v \rangle = \sigma\sqrt{\pi/2}$, $\langle v^2 \rangle = 2\sigma^2$. With $E = \tfrac12 mv^2$, $dE = mv\,dv$, so $p(E) = p(v)/mv = \dfrac{1}{m\sigma^2}e^{-E/m\sigma^2} = \dfrac{1}{k_BT}e^{-E/k_BT}$, with mean $k_BT$ (two quadratic degrees of freedom).
6. $m = 4.65\times10^{-26}$ kg, $\sqrt{k_BT/m} = 298$ m/s. $v_p = 422$ m/s, $\langle v \rangle = 476$ m/s, $v_{\rm rms} = 517$ m/s.
7. $v = \sqrt{2E/m}$, $dv = dE/\sqrt{2mE}$. Substituting, $4\pi v^2 dv \propto \sqrt E\,dE$, and the constants combine to $2/\sqrt\pi\,(k_BT)^{-3/2}$. Then $\langle E \rangle = \dfrac{2}{\sqrt\pi}(k_BT)^{-3/2}\,\Gamma(\tfrac52)(k_BT)^{5/2} = \tfrac32 k_BT$, using $\Gamma(\tfrac52) = \tfrac34\sqrt\pi$.
8. $p(x) = p(\theta)\left\lvert\dfrac{d\theta}{dx}\right\rvert = \dfrac{1}{\pi}\cdot\dfrac{1}{1+x^2}$.
9. $1 - 0.9973 = 0.27\%$, so about 3 in 1000.

</details>
