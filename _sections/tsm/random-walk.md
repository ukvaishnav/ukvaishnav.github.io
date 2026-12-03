---
title: The random walk
layout: course-section
---

A pollen grain suspended in water jiggles about in an erratic way: this is **Brownian motion**. A drop of ink placed gently in still water slowly spreads out and fades. In both cases, a large particle is being knocked about at random by the molecules of the water around it.

If we follow one pollen grain, we cannot predict where it will be a minute from now. But if we watch many grains, or the same grain many times, a clear pattern appears: the **mean square displacement** grows in proportion to time,

$$
\langle (\Delta x)^2 \rangle \propto t ,
$$

so the typical distance travelled, $\sqrt{\langle (\Delta x)^2 \rangle}$, grows only as $\sqrt{t}$. A particle moving steadily would travel a distance proportional to $t$. The **random walk** is the simplest model that explains this behaviour. It looks artificial at first, but it captures exactly the features that matter.

## Where does the randomness come from?

Newton's equations are deterministic. If we knew the positions and momenta of every water molecule at one instant, we could, in principle, calculate the motion of the pollen grain exactly. In practice we cannot: a mole of water contains about $6 \times 10^{23}$ molecules, while the largest computer simulations follow around $10^{9}$ to $10^{12}$ particles. We have to give up most of the information, and we describe the effect of the water by random forces instead. In classical physics, **randomness expresses what we do not know** (or cannot practically compute).

Two related ideas should be kept separate:

- **Chaos.** A double pendulum looks erratic, but it is deterministic: started twice from *exactly* the same state, it does exactly the same thing. What makes it unpredictable is that nearby starting states separate exponentially fast, so any small uncertainty in the initial angles soon grows to cover all possibilities.
- **Quantum randomness.** In quantum mechanics, the randomness is intrinsic. Even when the state is known completely, the outcome of a measurement is uncertain unless the state is an eigenstate of the quantity measured. A particle with spin along $+x$, sent through a Stern–Gerlach apparatus that measures $S_z$, goes up or down at random, with probability $\tfrac12$ each.

In this course, almost all the randomness is of the first, classical, kind.

## The model

A walker (traditionally, a drunkard leaving a bar) starts at $x = 0$ on a line. At each tick of a clock, the walker takes one step of unit length:

- to the right ($x \to x + 1$) with probability $p$,
- to the left ($x \to x - 1$) with probability $q = 1 - p$.

The walker cannot stay put. The walk is **unbiased** if $p = q = \tfrac12$ and **biased** otherwise (think of a bar on a sloping road).

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rw-walker.svg' | relative_url }}" alt="A walker on a line of lattice sites, with arrows showing a step right with probability p and a step left with probability q">
  <figcaption>The random walk on a one-dimensional lattice. At each time step the walker moves one site to the right with probability $p$ or one site to the left with probability $q = 1-p$.</figcaption>
</figure>

Let $\xi_n$ be the displacement in the $n$th step. It is a random variable with two possible values:

$$
P(\xi_n) = \begin{cases} p & \xi_n = +1, \\ q & \xi_n = -1, \end{cases}
\qquad \sum_{\xi_n} P(\xi_n) = p + q = 1 .
$$

Its mean, second moment and variance are

$$
\langle \xi_n \rangle = (+1)p + (-1)q = p - q, \qquad
\langle \xi_n^2 \rangle = p + q = 1,
$$

$$
\operatorname{Var}(\xi_n) = \langle \xi_n^2 \rangle - \langle \xi_n \rangle^2 = (p+q)^2 - (p-q)^2 = 4pq .
$$

(Writing $1 = (p+q)^2$ turns the variance into the identity $(a+b)^2 - (a-b)^2 = 4ab$.)

### Independent steps

We assume that the probabilities $p$ and $q$ are the same at every step, whatever the walker did before. The steps are then **independent**: the joint probability of two different steps factorises,

$$
P(\xi_n, \xi_m) = P(\xi_n)\,P(\xi_m) \qquad (n \ne m),
$$

and so does their correlation:

$$
\langle \xi_n \xi_m \rangle = \sum_{\xi_n}\sum_{\xi_m} \xi_n \xi_m P(\xi_n)P(\xi_m) = \langle \xi_n \rangle \langle \xi_m \rangle = (p-q)^2 \qquad (n \ne m) .
$$

For $n = m$ the same expression is the second moment, $\langle \xi_n^2 \rangle = 1$.

This kind of process, where the next move depends only on where the walker is now and not on how it got there, is called **Markovian**. We will state the Markov property more precisely below, in terms of positions.

## Mean and variance of the position

After $n$ steps the position is the sum of the displacements:

$$
x_1 = \xi_1, \quad x_2 = \xi_1 + \xi_2, \quad \dots, \quad x_n = \sum_{i=1}^{n} \xi_i .
$$

**Mean.** Averaging is linear, so the average of a sum is the sum of the averages:

$$
\langle x_n \rangle = \sum_{i=1}^{n} \langle \xi_i \rangle = (p - q)\,n .
$$

An unbiased walker goes nowhere on average. A biased one drifts steadily.

**Variance.** Square the sum, using a different name for the second summation index:

$$
\langle x_n^2 \rangle = \Big\langle \sum_{i=1}^{n}\xi_i \sum_{j=1}^{n}\xi_j \Big\rangle = \sum_{i=1}^{n}\sum_{j=1}^{n} \langle \xi_i \xi_j \rangle .
$$

There are $n^2$ terms. The $n$ diagonal terms ($i = j$) each equal $\langle \xi_i^2 \rangle = 1$; the remaining $n^2 - n$ terms each equal $(p-q)^2$. So

$$
\langle x_n^2 \rangle = n + (n^2 - n)(p-q)^2 = n\left[(p+q)^2 - (p-q)^2\right] + n^2(p-q)^2 = 4pq\,n + \langle x_n \rangle^2 ,
$$

and therefore

$$
\operatorname{Var}(x_n) = \langle x_n^2 \rangle - \langle x_n \rangle^2 = 4pq\,n, \qquad \sigma_n = \sqrt{4pq\,n} .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rw-paths.svg' | relative_url }}" alt="Twelve random-walk paths for an unbiased and a biased walk, with the mean and a band of plus or minus two standard deviations">
  <figcaption>Twelve walks of 400 steps each. Individual paths are unpredictable, but they stay mostly within two standard deviations of the mean. The band widens as $\sqrt{n}$; in the biased walk the mean grows as $n$, so the drift eventually dominates the spread.</figcaption>
</figure>

Two remarks:

1. **Variances of independent variables add.** It is no surprise that the means add, since averaging is linear. That the variances also add, $\operatorname{Var}(x_n) = \sum_i \operatorname{Var}(\xi_i) = n \cdot 4pq$, is less obvious, since the variance is not linear. It works because the cross terms vanish for independent steps: $\langle \xi_i\xi_j \rangle - \langle \xi_i \rangle\langle \xi_j \rangle = 0$. The same holds for any sum of independent random variables, $\operatorname{Var}(X+Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$.
2. **Diffusive spreading.** If steps are taken at a fixed rate, $n$ is proportional to time. The spread is then $\sigma \propto \sqrt{t}$ and $\langle (\Delta x)^2 \rangle \propto t$, which is the behaviour of Brownian motion. This is the signature of **diffusion**, which we take up in the next section.

## Try it: many walkers at once

The simulation below runs thousands of independent walkers together. The left panels show some of the paths and the variance of the position; the right panel shows where all the walkers are at the current step, compared with the exact result derived below. Try a biased walk, and compare a few hundred walkers with twenty thousand.

<div class="eq-demo" data-demo="random-walk"></div>

*How it works:* the algorithm and the theory curves are explained on the page [Demo: random walkers]({% include section-url.html slug="demo-random-walk" %}). The "persistent steps" option is a walk with memory, discussed in the next section.

## Trajectories

To find the probability that the walker is at a given position, we need the idea of a **trajectory**: the sequence of positions $(x_0, x_1, x_2, \dots, x_n)$ at successive times.

For example, there are four ways to go from $x = 0$ to $x = 2$ in four steps. Each has three forward steps (F) and one backward step (B); they differ only in when the backward step is taken: FFFB, BFFF, FBFF, FFBF.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rw-trajectories.svg' | relative_url }}" alt="Left: four lattice paths from x = 0 to x = 2 in four steps. Right: a triangular lattice of points labelled with the number of paths reaching each one, which reproduces Pascal's triangle">
  <figcaption>Left: the four trajectories from $x=0$ to $x=2$ in four steps. Right: the number of trajectories reaching each point. Every point is reached from the two points before it, so the numbers form Pascal's triangle; the highlighted 4 counts the paths on the left. Only points with $x$ and $n$ both even or both odd can be reached.</figcaption>
</figure>

### Forward and backward steps

If $n_F$ steps are forward and $n_B$ backward, then $n_F + n_B = n$ and $n_F - n_B = x_n$. So the number of each kind is fixed by the end point:

$$
n_F = \frac{n + x_n}{2}, \qquad n_B = \frac{n - x_n}{2} .
$$

These must be whole numbers. Each step changes $x$ by $\pm 1$ and so changes whether $x$ is odd or even. Starting from $x = 0$, after an even number of steps the walker is at an even site, and after an odd number at an odd site. For instance, $x_{10} = 5$ is impossible: it would need $n_F = 7.5$.

### Probability of a trajectory

The probability of a whole trajectory is a joint probability. By the product rule from the section on joint and conditional probability, applied repeatedly,

$$
P(x_0, x_1, \dots, x_n) = P(x_0)\,P(x_1 \mid x_0)\,P(x_2 \mid x_0, x_1)\cdots P(x_n \mid x_0, x_1, \dots, x_{n-1}) .
$$

Each factor asks for the probability of the next position, given the whole history so far.

**The Markov property** is the statement that the next position depends only on the present position, not on the earlier history:

$$
P(x_n \mid x_0, x_1, \dots, x_{n-1}) = P(x_n \mid x_{n-1}) .
$$

The conditional probability $P(x_n \mid x_{n-1})$ is called a **jump probability** or **transition probability**. For our walk,

$$
P(x_n \mid x_{n-1}) = \begin{cases} p & x_n = x_{n-1} + 1, \\ q & x_n = x_{n-1} - 1 . \end{cases}
$$

(A Markov process may still have jump probabilities that depend on the current position, for example a walker that is more likely to step towards the origin. Our walk is the special case in which they do not.)

With the walker starting at $x_0 = 0$ for certain, the probability of a trajectory becomes a product of $n$ jump probabilities, one factor $p$ for each forward step and one factor $q$ for each backward step:

$$
P(x_1, \dots, x_n) = P(x_1 \mid x_0)P(x_2 \mid x_1)\cdots P(x_n \mid x_{n-1}) = p^{n_F}\, q^{n_B} .
$$

This depends only on the number of forward and backward steps, not on their order. **All trajectories with the same end point are equally likely.** For example, the trajectory $(x_1, x_2, x_3, x_4) = (1, 2, 1, 0)$ has $n_F = n_B = 2$ and probability $p^2q^2$; the trajectory $(-1, 0, 1, 2)$ has $n_F = 3$, $n_B = 1$ and probability $p^3q$.

## The probability distribution of the position

The probability of arriving at $x_n = m$ is the sum of the probabilities of all trajectories that end there. Since they are all equally likely, this is their number times the probability of each. The number of trajectories is the number of ways to choose which $n_F$ of the $n$ steps are forward, $\binom{n}{n_F}$. So

$$
P(x_n = m) =
\begin{cases}
\dbinom{n}{\frac{n+m}{2}}\, p^{(n+m)/2}\, q^{(n-m)/2} & \text{if } n \text{ and } m \text{ are both even or both odd}, \\[2ex]
0 & \text{otherwise}.
\end{cases}
$$

This is the **binomial distribution** of the number of forward steps (see the section on common distributions), written in terms of the position. The condition on $n$ and $m$ is often written $m \equiv n \pmod 2$: $m$ and $n$ leave the same remainder when divided by 2.

**Example.** An unbiased walker is at $x = 4$ after 10 steps. Then $n_F = 7$, $n_B = 3$, the number of trajectories is $\binom{10}{7} = 120$, and each has probability $(1/2)^{10}$. So

$$
P(x_{10} = 4) = \frac{120}{1024} \approx 0.117 .
$$

**Example.** For an unbiased walk after 5 steps, $P(x_5 = 0) = P(x_5 = 2) = 0$ because the parities differ, while $P(x_5 = 3) = \binom{5}{4}/2^5 = 5/32$.

**Example (TIFR 2015).** A random number generator gives $+1$ or $-1$ with equal probability. What is the probability that the sum of 6 outputs is zero? This is an unbiased walk returning to the origin after 6 steps: $n_F = n_B = 3$, so the probability is $\binom{6}{3}/2^6 = 20/64 = 5/16$.

### For many steps: a Gaussian

For large $n$, the binomial distribution becomes a Gaussian with the same mean and variance (see the section on common distributions):

$$
P(x_n = m) \approx \frac{2}{\sqrt{2\pi\sigma_n^2}}\,\exp\!\left[-\frac{(m - \langle x_n \rangle)^2}{2\sigma_n^2}\right], \qquad \langle x_n\rangle = (p-q)n, \quad \sigma_n^2 = 4pq\,n,
$$

for $m$ of the right parity. The extra factor 2 is there because only every other site can be occupied: the probability of a whole interval of length 2 is concentrated on one site.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/rw-distribution.svg' | relative_url }}" alt="Exact probabilities for an unbiased walk after 10, 40 and 160 steps, shown as points, with Gaussian curves through them">
  <figcaption>The exact probabilities $P(x_n = m)$ for an unbiased walk (points) and the Gaussian approximation (lines). The distribution keeps its shape but spreads out as $\sqrt{n}$, and its peak falls as $1/\sqrt{n}$.</figcaption>
</figure>

This is a first example of the central limit theorem: $x_n$ is a sum of many independent random variables, and its distribution is Gaussian whatever the distribution of a single step.

## A walker that can also stay put

The same method works for other step distributions. Suppose that at each second the walker steps left with probability $\tfrac12$, stays where it is with probability $\tfrac13$, and therefore steps right with probability $\tfrac16$. For a single step,

$$
\langle \xi \rangle = \tfrac16(+1) + \tfrac13(0) + \tfrac12(-1) = -\tfrac13,
\qquad
\langle \xi^2 \rangle = \tfrac16 + \tfrac12 = \tfrac23,
\qquad
\operatorname{Var}(\xi) = \tfrac23 - \tfrac19 = \tfrac59 .
$$

The steps are independent, so the means and the variances add:

$$
\langle x_n \rangle = -\frac{n}{3}, \qquad \operatorname{Var}(x_n) = \frac{5n}{9} .
$$

## Summary

| Quantity | Result |
| --- | --- |
| Single step | $\langle \xi \rangle = p - q$, $\operatorname{Var}(\xi) = 4pq$ |
| Mean position | $\langle x_n \rangle = (p-q)n$ |
| Variance | $\operatorname{Var}(x_n) = 4pq\,n$, so the spread grows as $\sqrt n$ |
| Forward and backward steps | $n_F = (n+x_n)/2$, $n_B = (n - x_n)/2$ |
| One trajectory | $p^{n_F}q^{n_B}$ (Markov property) |
| Number of trajectories | $\binom{n}{n_F}$ |
| Position distribution | $\binom{n}{n_F}p^{n_F}q^{n_B}$, zero for the wrong parity |

## Exercises

1. A biased walker has $p = 0.7$. Find the mean and standard deviation of its position after 100 steps. After how many steps does the mean first exceed three standard deviations?
2. For an unbiased walk, find $P(x_4 = 0)$, $P(x_4 = 2)$ and $P(x_4 = 4)$, and check that the probabilities of all possible positions after 4 steps add up to 1.
3. Show directly from the binomial distribution that $\sum_m m\,P(x_n = m) = (p-q)n$. (Hint: write $m = 2n_F - n$ and use the mean of the binomial distribution.)
4. An unbiased walker takes 20 steps. What is the probability that it ends at least 10 sites from the origin (on either side)?
5. A walker steps right with probability $\tfrac14$, left with probability $\tfrac14$ and stays put with probability $\tfrac12$. Find $\langle x_n \rangle$ and $\operatorname{Var}(x_n)$. Compare with an unbiased walker that always moves.
6. Use the Gaussian approximation to estimate $P(x_{100} = 0)$ for an unbiased walk, and compare with the exact value $\binom{100}{50}/2^{100} \approx 0.0796$.
7. Two unbiased walkers start at the same point and move independently. Show that their separation changes by $-2$, $0$ or $+2$ at each step, and find the variance of the separation after $n$ steps.

<details markdown="1">
<summary>Answers</summary>

1. $\langle x \rangle = 0.4 \times 100 = 40$, $\sigma = \sqrt{4 \times 0.7 \times 0.3 \times 100} = \sqrt{84} \approx 9.2$. The mean exceeds $3\sigma$ when $0.4n > 3\sqrt{0.84n}$, i.e. $n > 9 \times 0.84/0.16 = 47.25$, so from $n = 48$.
2. $P(x_4 = 0) = \binom42/16 = 6/16$, $P(x_4 = \pm2) = 4/16$ each, $P(x_4 = \pm4) = 1/16$ each. Total $(1 + 4 + 6 + 4 + 1)/16 = 1$.
3. $\langle m \rangle = 2\langle n_F \rangle - n = 2np - n = n(2p - 1) = n(p - q)$.
4. $\lvert x_{20}\rvert \ge 10$ means $n_F \ge 15$ or $n_F \le 5$. $P = 2\left[\binom{20}{15} + \binom{20}{16} + \cdots + \binom{20}{20}\right]/2^{20} = 2(15504 + 4845 + 1140 + 190 + 20 + 1)/1048576 = 43400/1048576 \approx 0.041$.
5. $\langle \xi \rangle = 0$, $\langle \xi^2 \rangle = \tfrac12$, so $\langle x_n \rangle = 0$ and $\operatorname{Var}(x_n) = n/2$: half the spread (in variance) of a walker that always moves, because it moves only half the time on average.
6. $2/\sqrt{2\pi \times 100} = 0.0798$, very close to the exact $0.0796$.
7. The separation changes by $\xi - \xi'$, which is $\pm 2$ with probability $\tfrac14$ each and $0$ with probability $\tfrac12$. Its variance per step is $2$ (the sum of the two variances), so after $n$ steps the variance of the separation is $2n$.

</details>

<script src="{{ '/assets/js/demos.js' | relative_url }}" defer></script>
