---
title: Mean, variance and moments
layout: course-section
---

A probability distribution contains everything there is to know about a random variable. Often, though, we want a few numbers that summarise it: where it is centred and how widely it is spread. And often, especially with real data, we do not know the distribution at all, but can easily calculate these numbers from the data. They are the **moments** of the distribution.

## The mean

The **mean**, or **average**, or **expectation value** of a random variable $x$ is

$$
\langle x \rangle = \mu_1 =
\begin{cases}
\displaystyle\sum_i x_i\,P(x_i) & \text{(discrete)}, \\[2ex]
\displaystyle\int x\,p(x)\,dx & \text{(continuous)}.
\end{cases}
$$

The average of any function $f(x)$ is found the same way: $\langle f(x) \rangle = \sum_i f(x_i)P(x_i)$ or $\int f(x)p(x)\,dx$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-balance-point.svg' | relative_url }}" alt="A lopsided distribution balanced on a triangular fulcrum placed at its mean, with the peak marked separately">
  <figcaption>If the distribution were a metal plate cut to its shape, it would balance on a pivot at the mean, just as a body balances at its centre of mass. For a lopsided distribution the mean is not the most likely value.</figcaption>
</figure>

This is the same "expectation value" as in quantum mechanics, where the probability density is $\lvert\psi\rvert^2$. The rules of probability are the same; only the way the probabilities are calculated differs.

All the averages we have used so far in the course, such as $U = \langle H \rangle$, are averages of exactly this kind, taken with the probability distribution of the appropriate **ensemble**. Which distribution that is depends on how the systems are prepared: what is held fixed (energy, or temperature, or pressure, and so on). Finding these distributions is the central task of statistical mechanics, and it is where we are heading. Once the ensemble fixes the distribution, any average can be calculated.

## Higher moments

The **$n$-th moment** is the average of $x^n$:

$$
\mu_n = \langle x^n \rangle =
\begin{cases}
\displaystyle\sum_i x_i^n\,P(x_i) & \text{(discrete)}, \\[2ex]
\displaystyle\int x^n\,p(x)\,dx & \text{(continuous)}.
\end{cases}
$$

The name comes from mechanics, where a "moment" is formed by multiplying by a distance: moment of force (torque), moment of momentum (angular momentum). Here each moment weights the probability by a power of $x$.

## Variance and standard deviation

The spread of a distribution about its mean is measured by the **variance**,

$$
\sigma_x^2 = \text{Var}(x) = \left\langle (x - \langle x \rangle)^2 \right\rangle = \langle x^2 \rangle - \langle x \rangle^2 ,
$$

and its square root, the **standard deviation** $\sigma_x$. The two forms of the variance are equal: expand the square and use $\langle \text{constant} \rangle = \text{constant}$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-same-mean.svg' | relative_url }}" alt="Two bell curves with the same centre, one narrow and tall, one wide and low">
  <figcaption>Two distributions with the same mean but different variances. The variance measures the spread.</figcaption>
</figure>

## The Gaussian distribution

The most important distribution in physics is the **Gaussian** (or normal) distribution. A first example is the distribution of one velocity component of a molecule in a gas at temperature $T$, which we will derive in kinetic theory:

$$
p(v) = \left(\frac{m}{2\pi k_BT}\right)^{1/2}\exp\left(-\frac{mv^2}{2k_BT}\right),
\qquad -\infty < v < \infty .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-gaussian-sigma.svg' | relative_url }}" alt="A bell curve with the mean marked and the region within one standard deviation shaded">
  <figcaption>A Gaussian distribution. About 68% of the probability lies within one standard deviation of the mean, and about 95% within two.</figcaption>
</figure>

Its moments can all be found with the **gamma function**,

$$
\Gamma(z + 1) = \int_0^\infty t^z e^{-t}\,dt ,
$$

which has the properties

$$
\Gamma(z + 1) = z\,\Gamma(z), \qquad \Gamma(n + 1) = n! \ \text{for integer } n, \qquad \Gamma\left(\tfrac{1}{2}\right) = \sqrt{\pi} .
$$

### Odd moments vanish

$p(v) = p(-v)$: the distribution is symmetric. In $\langle v \rangle = \int v\,p(v)\,dv$ the integrand is odd, so the contributions from $v$ and $-v$ cancel: $\langle v \rangle = 0$. The same holds for every odd power, $\langle v^3 \rangle = \langle v^5 \rangle = \dots = 0$.

### The second moment

The integrand of $\langle v^2 \rangle$ is even, so we can integrate over $(0, \infty)$ and double the result. Substitute $x = mv^2/2k_BT$, so that $v = \sqrt{2k_BT/m}\,x^{1/2}$ and $dv = \sqrt{2k_BT/m}\,\dfrac{dx}{2\sqrt{x}}$:

$$
\langle v^2 \rangle
= 2\left(\frac{m}{2\pi k_BT}\right)^{1/2}\left(\frac{2k_BT}{m}\right)^{3/2}\frac{1}{2}\int_0^\infty x^{1/2}e^{-x}\,dx
= \frac{1}{\sqrt{\pi}}\,\frac{2k_BT}{m}\,\Gamma\left(\tfrac{3}{2}\right) .
$$

With $\Gamma(\tfrac{3}{2}) = \tfrac{1}{2}\Gamma(\tfrac{1}{2}) = \tfrac{\sqrt{\pi}}{2}$,

$$
\langle v^2 \rangle = \frac{k_BT}{m} .
$$

This is the equipartition theorem: $\langle \tfrac{1}{2}mv^2 \rangle = \tfrac{1}{2}k_BT$.

### The fourth moment

The same substitution gives

$$
\langle v^4 \rangle = \frac{1}{\sqrt{\pi}}\left(\frac{2k_BT}{m}\right)^2\Gamma\left(\tfrac{5}{2}\right),
\qquad \Gamma\left(\tfrac{5}{2}\right) = \tfrac{3}{2}\cdot\tfrac{1}{2}\sqrt{\pi} = \tfrac{3}{4}\sqrt{\pi},
$$

so

$$
\langle v^4 \rangle = 3\left(\frac{k_BT}{m}\right)^2 = 3\,\langle v^2 \rangle^2 .
$$

### All moments from the second

This is not a coincidence. For any Gaussian random variable with zero mean, every even moment is fixed by the second one:

$$
\langle x^{2n} \rangle = (2n - 1)!!\;\langle x^2 \rangle^n ,
\qquad (2n - 1)!! = 1 \cdot 3 \cdot 5 \cdots (2n - 1) .
$$

So $\langle x^4 \rangle = 3\langle x^2 \rangle^2$, $\langle x^6 \rangle = 15\langle x^2 \rangle^3$, and so on.

The numbers have a simple meaning. Write $x^4 = x\,x\,x\,x$ and count the ways of splitting the four factors into pairs: $(12)(34)$, $(13)(24)$, $(14)(23)$, which is 3 ways. Each pair contributes a factor $\langle x^2 \rangle$. For six factors there are $5 \times 3 \times 1 = 15$ pairings. This rule, that Gaussian averages are sums over all pairings, is known as **Wick's theorem** (or Isserlis' theorem). It reappears throughout statistical and quantum field theory.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-wick-pairings.svg' | relative_url }}" alt="Three diagrams of four dots in a row, connected in pairs by arcs in the three possible ways">
  <figcaption>The three ways of pairing the four factors in $x^4$. Each pairing contributes $\langle x^2\rangle^2$, so $\langle x^4\rangle = 3\langle x^2\rangle^2$.</figcaption>
</figure>

A Gaussian is therefore completely specified by just its mean and its variance. That is one reason it is so important. Another is the **central limit theorem**, which we meet later: the sum of many independent random variables tends to a Gaussian, whatever their individual distributions.

## Exercises

1. For a fair die, find $\langle x \rangle$, $\langle x^2 \rangle$ and $\sigma_x$.
2. Show that $\langle (x - \langle x \rangle)^2 \rangle = \langle x^2 \rangle - \langle x \rangle^2$.
3. For the exponential distribution $p(x) = e^{-x}$, $x \ge 0$, show that $\langle x^n \rangle = n!$, and find the variance.
4. For the Gaussian velocity distribution, find $\langle \lvert v\rvert \rangle$.
5. Check the value 15 for the sixth moment by computing $\langle v^6 \rangle$ with the gamma function.

<details markdown="1">
<summary>Answers</summary>

1. $\langle x \rangle = 21/6 = 3.5$; $\langle x^2 \rangle = 91/6 \approx 15.17$; $\sigma_x^2 = 91/6 - 49/4 = 35/12$, $\sigma_x \approx 1.71$.
2. $\langle x^2 - 2x\langle x \rangle + \langle x \rangle^2 \rangle = \langle x^2 \rangle - 2\langle x \rangle^2 + \langle x \rangle^2$.
3. $\int_0^\infty x^ne^{-x}\,dx = \Gamma(n+1) = n!$. Variance $= 2 - 1 = 1$.
4. $\langle \lvert v\rvert \rangle = 2\int_0^\infty v\,p(v)\,dv = \sqrt{2k_BT/\pi m}$.
5. $\langle v^6 \rangle = \dfrac{1}{\sqrt\pi}\left(\dfrac{2k_BT}{m}\right)^3\Gamma\left(\tfrac{7}{2}\right)$ with $\Gamma(\tfrac{7}{2}) = \tfrac{15}{8}\sqrt\pi$, giving $15(k_BT/m)^3$.

</details>
