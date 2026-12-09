---
title: The central limit theorem
layout: course-section
---

Throughout this chapter the Gaussian has kept appearing. The [random walk]({% include section-url.html slug="random-walk" %}) gave a Gaussian for large $N$; the [binomial and Poisson distributions]({% include section-url.html slug="common-distributions" %}) turn into Gaussians in the same limit; and the velocity components of a molecule are Gaussian. These are all instances of one theorem, which explains why the Gaussian is the most important distribution in physics:

> **Central limit theorem (CLT).** Let $x_1, x_2, \dots, x_N$ be independent random variables, all with the same distribution, with finite mean $\mu$ and finite variance $\sigma^2$. Then the distribution of the sum $S_N = x_1 + \dots + x_N$ approaches a Gaussian with mean $N\mu$ and variance $N\sigma^2$ as $N\to\infty$, whatever the distribution of a single $x_i$.

Equivalently, the standardised sum

$$
Z_N = \frac{S_N - N\mu}{\sigma\sqrt N}
$$

has a distribution that tends to the Gaussian with mean 0 and variance 1,

$$
P(Z_N)\ \longrightarrow\ \frac{1}{\sqrt{2\pi}}\,e^{-Z_N^2/2} .
$$

The result is remarkable: the details of the individual distribution disappear, and only $\mu$ and $\sigma^2$ survive. Two facts about the sum do not need the theorem. By linearity of averages, $\langle S_N\rangle = N\mu$. By independence, the variances add, $\operatorname{Var}(S_N) = N\sigma^2$, so that the typical size of the sum fluctuations is $\sigma\sqrt N$ and the **relative** fluctuation shrinks as

$$
\frac{\sqrt{\operatorname{Var}(S_N)}}{\langle S_N\rangle} = \frac{\sigma}{\mu}\,\frac{1}{\sqrt N} .
$$

What the CLT adds is the *shape*: it is Gaussian.

## Seeing it happen

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/clt-convergence.svg' | relative_url }}" alt="Three panels showing the distribution of the standardised sum of N=1, 2 and 10 uniform, exponential and plus-or-minus-one variables, converging to the dashed Gaussian curve">
  <figcaption>The distribution of the standardised sum $Z_N$ for $N = 1, 2$ and $10$ terms, for three different single-variable distributions. The dashed curve is the standard Gaussian. The uniform distribution is already close to Gaussian at $N = 2$; the lopsided exponential distribution needs more terms, and its asymmetry is still visible at $N = 10$.</figcaption>
</figure>

For the uniform distribution the sum of just two variables has a triangular distribution, and $N = 10$ is indistinguishable from a Gaussian by eye. The exponential distribution is skewed, so it takes longer, but it gets there. For coin flips, the sum takes discrete values, and the points lie on the Gaussian curve.

### Try it yourself

The simulation below draws many independent sums $S_N$, standardises each one to $Z_N$, and plots the histogram against the limiting curve. The numbers underneath compare the sample with what the CLT predicts. Things to try:

- Pick the **uniform** distribution and increase $N$ from 1 to 2 to 10. Watch the skewness and excess kurtosis go to zero.
- Pick the **exponential** or the **rare event** and compare how large $N$ must be before the skewness is small. This is the $1/\sqrt N$ correction from the section on convergence below.
- Pick the **coin** and look at the tails with 50,000 sums. The fraction with $\lvert Z\rvert<1.96$ is close to 0.95, but the far tails are poorly sampled, which is where the CLT fails.
- Pick the **Lorentzian** and increase $N$. Nothing happens: the average of $N$ values has the same distribution as one value, and the variance never settles.

<div class="clt-sim"></div>
<script src="{{ '/assets/js/clt-simulation.js' | relative_url }}" defer></script>

## Proof with the characteristic function

The simplest proof uses the **characteristic function**, the Fourier transform of the distribution:

$$
\phi(k) = \langle e^{ikx}\rangle = \int P(x)\,e^{ikx}\,dx .
$$

Two properties make it ideal for sums.

1. If $x$ and $y$ are **independent**, then $\langle e^{ik(x+y)}\rangle = \langle e^{ikx}\rangle\langle e^{iky}\rangle$: the characteristic function of a sum is the **product** of the characteristic functions. (In real space a sum of independent variables gives a convolution of the distributions, which is much harder to handle.)
2. Expanding $e^{ikx}$ in a series gives the moments: $\phi(k) = \sum_n\dfrac{(ik)^n}{n!}\langle x^n\rangle$.

Without loss of generality, shift and scale each variable so that $\mu = 0$ and $\sigma = 1$ (if not, work with $(x_i - \mu)/\sigma$). Then

$$
\phi_x(k) = 1 - \frac{k^2}{2} + O(k^3) .
$$

The standardised sum is $Z_N = (x_1 + \dots + x_N)/\sqrt N$, so its characteristic function is

$$
\phi_{Z}(k) = \left[\phi_x\!\left(\frac{k}{\sqrt N}\right)\right]^N = \left[1 - \frac{k^2}{2N} + O\!\left(N^{-3/2}\right)\right]^N \ \xrightarrow{N\to\infty}\ e^{-k^2/2} ,
$$

using $(1 + a/N)^N\to e^{a}$. The characteristic function of the Gaussian with unit variance is

$$
\int\frac{dz}{\sqrt{2\pi}}\,e^{-z^2/2}e^{ikz} = e^{-k^2/2} .
$$

Since a distribution is determined by its characteristic function, $Z_N$ is Gaussian in the limit. $\blacksquare$

Notice what the proof shows. The first moment is removed by the shift, the second moment survives, and all higher moments are suppressed by powers of $1/\sqrt N$ and disappear. This is why only $\mu$ and $\sigma^2$ matter.

### A check with the binomial

For the biased random walk the step has $\mu = p - q$ and $\sigma^2 = 4pq$, so after $N$ steps the position has mean $N(p-q)$ and variance $4Npq$, and the CLT says that the distribution of $x_N$ is

$$
P(x_N)\approx\frac{1}{\sqrt{2\pi\cdot4Npq}}\exp\left[-\frac{(x_N - N(p-q))^2}{8Npq}\right] .
$$

This agrees with the result found directly from the binomial distribution and Stirling's formula in the section on the random walk, but now we know that it applies to any step distribution.

## How fast is the convergence?

The theorem is about the limit $N\to\infty$, but for a physicist what matters is how large $N$ must be.

- **Near the centre**, convergence is fast. The leading correction to the Gaussian is proportional to the **skewness** $\gamma = \langle(x-\mu)^3\rangle/\sigma^3$ of a single variable and decreases as $1/\sqrt N$. If the distribution is symmetric ($\gamma = 0$), as for the coin flip, the correction is smaller and is $O(1/N)$.
- **In the tails**, convergence is slow. The CLT describes fluctuations of order $\sigma\sqrt N$, and it fails for the far tails, at distances of order $N\sigma$ (so-called large deviations). For example, the probability that all $N$ coins fall heads is $2^{-N}$, whereas the Gaussian approximation gives $e^{-N/2}$, which is quite different. Large deviations are the subject of the theory behind Boltzmann's formula $S = k_B\ln\Omega$: the distribution of a macroscopic variable is $e^{N s(x)}$, which is a Gaussian only near its maximum.
- The **Berry–Esseen theorem** gives a bound: if $\langle\lvert x - \mu\rvert^3\rangle = \rho$ is finite, the largest error in the cumulative distribution function is at most $C\rho/(\sigma^3\sqrt N)$, with a constant $C<0.5$.

## When the theorem fails

The conditions matter. The CLT can fail for three reasons.

1. **Infinite variance.** For the [Lorentzian distribution]({% include section-url.html slug="common-distributions" %}) the variance does not exist, and the average of $N$ Lorentzian variables has exactly the same Lorentzian distribution as one of them: its characteristic function is $e^{-\Gamma\lvert k\rvert}$, and $[e^{-\Gamma\lvert k\rvert/N}]^N = e^{-\Gamma\lvert k\rvert}$. Averaging does not narrow it. Sums of variables with heavy power-law tails $P(x)\sim\lvert x\rvert^{-1-\alpha}$ with $0<\alpha<2$ converge instead to **Lévy stable distributions**, which are also found for anomalous diffusion (see the section on [diffusion and the Einstein relation]({% include section-url.html slug="diffusion-and-einstein-relation" %})).
2. **Strong correlations.** If the variables are not independent, the variance of the sum is not $N\sigma^2$. If the correlations are short-ranged, the CLT survives with a modified variance (the random walk with memory in the section on [random walks and diffusion]({% include section-url.html slug="random-walks-and-diffusion" %}) is an example). Near a critical point, correlations extend over the entire system and the fluctuations become non-Gaussian.
3. **A few variables dominate.** If a single term is much larger than the others, the sum is not a sum of many small contributions. (The theorem has versions, due to Lindeberg and Lyapunov, in which the variables need not be identically distributed, provided no single one dominates.)

## Why the CLT matters in statistical mechanics

1. **Gaussian fluctuations of macroscopic quantities.** Almost every thermodynamic quantity is a sum over the molecules: the energy $E = \sum_i\epsilon_i$, the magnetisation $M = \sum_i s_i$, the number of molecules in a sub-volume. The CLT says that its distribution is Gaussian with a width that grows as $\sqrt N$, so that relative fluctuations are $\propto1/\sqrt N$. For the kinetic energy of $N$ molecules of a monatomic gas, $\langle E\rangle = \tfrac32Nk_BT$ and $\operatorname{Var}(E) = \tfrac32N(k_BT)^2$, so $\Delta E/\langle E\rangle = \sqrt{2/3N}$. For $N = 10^{22}$ this is $10^{-11}$. This is why thermodynamics, which treats $E$ as a definite number, works.
2. **Equivalence of ensembles.** The energy in the canonical ensemble fluctuates by a relative amount of order $1/\sqrt N$, so the canonical and microcanonical ensembles give the same thermodynamics for large $N$.
3. **Brownian motion and noise.** The force on a pollen grain is a sum of an enormous number of independent molecular kicks, so it is a Gaussian random process, which is the assumption of the [Langevin equation]({% include section-url.html slug="langevin-equation" %}). The same applies to thermal noise in resistors (see the section on [Johnson–Nyquist noise]({% include section-url.html slug="johnson-nyquist-noise" %})).
4. **Experimental errors.** The mean of $N$ independent measurements of a quantity with scatter $\sigma$ has an uncertainty $\sigma/\sqrt N$, and a Gaussian distribution. This is the reason for the standard error of the mean, and why a 95% confidence interval is about $\pm2$ standard errors.

## Summary

- The sum of $N$ independent, identically distributed variables with finite mean $\mu$ and variance $\sigma^2$ is Gaussian for large $N$, with mean $N\mu$ and variance $N\sigma^2$.
- The proof multiplies characteristic functions: $\phi_Z(k) = [1 - k^2/2N + \dots]^N\to e^{-k^2/2}$.
- Typical fluctuations grow as $\sqrt N$ but the mean grows as $N$, so relative fluctuations scale as $1/\sqrt N$.
- The approximation is good near the peak and poor in the far tails. It fails for infinite variance or strong correlations.

## Exercises

1. A fair die is thrown 100 times. Use the CLT to estimate the probability that the total lies between 320 and 380 (inclusive).
2. A fair coin is tossed 1000 times. Estimate the probability of 525 or more heads. Compare with the exact binomial probability, 0.0606.
3. A poll asks $N = 1000$ people whether they support a proposal, and finds a fraction $\hat p$ in favour. If the true fraction is $p = 0.5$, what is the standard deviation of $\hat p$? Within what range does $\hat p$ lie with 95% probability?
4. Show that the characteristic function of the Gaussian with mean $\mu$ and variance $\sigma^2$ is $e^{ik\mu - \sigma^2k^2/2}$, and use it to show directly that the sum of two independent Gaussians is Gaussian.
5. A random variable takes the values $+1$ and $-1$ with equal probability. Find its characteristic function, and use it to find the characteristic function of the sum of $N$ such variables. Show that $\phi_{Z_N}(k)\to e^{-k^2/2}$.
6. Estimate the relative fluctuation of the kinetic energy of $N = 10^{22}$ molecules of a monatomic ideal gas.
7. Show that the average of $N$ independent Lorentzian variables with the characteristic function $e^{-\Gamma\lvert k\rvert}$ has the same distribution as a single variable. Why does this not contradict the CLT?

<details markdown="1">
<summary>Answers</summary>

1. For one throw, $\mu = 3.5$ and $\sigma^2 = 35/12 = 2.917$. For 100 throws, the mean is 350 and $\sigma_S = \sqrt{291.7} = 17.08$. The total is an integer, so use the continuity correction: $P(319.5\le S\le380.5) = \Phi\!\left(\tfrac{30.5}{17.08}\right) - \Phi\!\left(-\tfrac{30.5}{17.08}\right) = \Phi(1.786) - \Phi(-1.786)\approx0.926$.
2. Mean 500, variance $1000\times\tfrac14 = 250$, $\sigma = 15.81$. $P(\ge525)\approx1 - \Phi\!\left(\tfrac{524.5 - 500}{15.81}\right) = 1 - \Phi(1.55)\approx0.0606$, which agrees with the exact value. (Without the continuity correction one gets $1 - \Phi(1.58) = 0.057$.)
3. $\sigma_{\hat p} = \sqrt{p(1-p)/N} = \sqrt{0.25/1000} = 0.0158$. The 95% range is $\pm1.96\sigma_{\hat p} = \pm0.031$, i.e. 0.469 to 0.531 (the usual "margin of error of about 3%").
4. $\phi(k) = \int\frac{dx}{\sqrt{2\pi\sigma^2}}e^{-(x-\mu)^2/2\sigma^2}e^{ikx}$. Put $x = \mu + y$ and complete the square: $\phi = e^{ik\mu}e^{-\sigma^2k^2/2}$. For two independent Gaussians the characteristic functions multiply: $e^{ik(\mu_1+\mu_2) - (\sigma_1^2+\sigma_2^2)k^2/2}$, the characteristic function of a Gaussian with mean $\mu_1 + \mu_2$ and variance $\sigma_1^2 + \sigma_2^2$.
5. $\phi(k) = \tfrac12e^{ik} + \tfrac12e^{-ik} = \cos k$. For the sum, $\cos^Nk$. For the standardised sum ($\mu = 0$, $\sigma = 1$), $\phi_{Z_N}(k) = \cos^N(k/\sqrt N) = \left(1 - \frac{k^2}{2N} + O(N^{-2})\right)^N\to e^{-k^2/2}$.
6. $\Delta E/\langle E\rangle = \sqrt{2/(3N)} = \sqrt{6.7\times10^{-23}} = 8\times10^{-12}$.
7. The characteristic function of the average $\bar x = \frac1N\sum x_i$ is $[\phi(k/N)]^N = [e^{-\Gamma\lvert k\rvert/N}]^N = e^{-\Gamma\lvert k\rvert}$, the same as for a single variable. The CLT requires a finite variance, and the Lorentzian distribution decays as $1/x^2$, so $\langle x^2\rangle$ diverges: the theorem does not apply.

</details>
