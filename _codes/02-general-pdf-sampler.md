---
title: General PDF Sampler
order: 2
language: Python
description: Samples one-dimensional probability densities supplied numerically or analytically.
hero_image: /assets/images/sections/codes.svg
hero_alt: Probability density and sampled numerical points
---
# The Problem

In research often one is required to numerically generate random numbers with a given
probability distribution function $P(x)$. If the probability distribution function (PDF)
happens to be either Uniform or Normal, then there exists numerical packages which one
can use to generate the sample. However, it is not always the case. As an example,
consider that we have a particle moving in an anharmonic potential $V(x)$ in contact
with thermal bath described by $\beta=1/k_BT$. The probability distribution for the
particle’s position and momenta is given by,

$$
P(x) =\frac{1}{Z} \exp\left[-\beta\left(\frac{p^2}{2m}+ V(x)\right)\right],
$$

where $Z$ is normalisation constant often referred to as Partition function. In fact,
we would test our code against this PDF.

# Variable transformation

Let us not reinvent the wheel but rather use already well defined method in programming
languages like python. So lets assume we have access to Pseudo Random Number Generator
(PRNG) which can generate uniformly distributed random number $u\in(0,1)$. The reason
for choosing the uniform distribution would soon become clear.

Suppose we know how to generate random number $x$ with PDF $P(x)$ and we wish to know
how to generate another random number $y$ which has a different PDF $\widetilde{P}(y)$.
We can think of a bijective transformation $y=F(x)$ which completes this task. Since
the mapping $F:x\to y$ is bijective, this transformation preserves the area under the
curve is invariant.

![variable_transformation.png](/assets/images/code_related/variable_transformation.png)

Mathematically, we can relate these PDFs by writing that infinitesimal probability in
the intervals $(x,x+\text{d}x)$ and $(y, y+\text{d}y)$ are same.

$$
\begin{equation}
P(x)\text{d}x = \widetilde{P}(y)\text{d}y
\end{equation}
$$

Integrating both sides we get,

$$
\begin{equation}
\int_{x_o}^x P(x')\text{d}x'
= \int_{y_o}^y \widetilde{P}(y')\text{d}y',
\end{equation}
$$

where $x_o$ and $y_o$ are the lowest value of random variable in their respective domain.
At this point we simply need to use the above equation and create a list containing
corresponding samples of random variables $x$ and $y$,
$\{(x_1, y_1), (x_2, y_2), \cdots, (x_N, y_N)\}$. We then use interpolation to reconstruct
the function $y=F(x)$. As it happens almost always we never know the exact formula
for the integrals in preceding equation. It is practically impossible to compute this
list of $(x, y)$ tuples for arbitrary $P(x)$. This is exactly the reason, I mentioned
that we need to use random variable with uniform distribution.

If we choose $x\in(0,1)$ to be random variable with uniform distribution $P(x)$=1.
The equation then becomes,

$$
\begin{equation}
x = \int_{y_o}^y\text{d}y' P(y').
\end{equation}
$$

Now it’s easy to generate the required list of $(x,y)$ tuples which can pass through
the interpolation function to reconstruct out required map, $y=F(x)$.

# The pseudo-code for numerical implementation

Let’s say we want to generate a random variable $x$ with PDF $P(x)$.

1. First decide on the $x_{min}$ and $x_{max}$ because as it happens often domain of $x$
    is either too large or infinite.
2. Now get an array $x = (x_1, x_2, \cdots, x_i, \cdots, x_N)$ of evenly spaced numbers
    over $(x_{min}, x_{max})$ interval.
3. Use this array to numerically compute the integral
    $u_i = \int_{x_{min}}^{x_i} P(x') \text{d}x'$ for each value in the $x$ array.
4. At the end of this step, we would obtain the arrays
    $x = (x_1, x_2, \cdots, x_i, \cdots, x_N)$ and
    $u = (u_1, u_2, \cdots, u_i, \cdots, u_N)$ which are required for interpolation
    in the next step.
5. Using $x$ and $u$ arrays we now interpolate and get estimate the function $x = F(u)$
    which maps our random number $u$ to random number $x$.
6. Generate uniformly distributed random number $\tilde{u}$ and use the mapping estimated
    in the previous step to obtain random number $\tilde{x}$ which would, by definition,
    have PDF $P(\tilde{x})$.

# Python code

## Code for generating $u$ and $x$ arrays.

```python
import numpy as np
import matplotlib.pyplot as plt

def P(x, a=1):
		'''This is the PDF of the random
		variable which we want to generate.'''
		return np.exp(-a*x**2)

# x_min, x_max are found by hit and trial.
# sufficiency number of points in the x_array
# is decided based on the u(x) plot.
x = np.linspace(-5,5,1000)
Px = P(x)
Px /= np.trapz(Px, x) # normalization

u = np.empty(x.size)

for i in range(1, x.size):
    u[i] = np.trapz(Px[:i], x[:i])

plt.figure(figsize=(8,6))
plt.plot(x, u, '.-')
plt.xlabel(r'$x$')
plt.ylabel(r'$u$')
plt.show()
```

<div style="display: flex; flex-wrap: wrap; gap: 10px;">

{% assign numbers = "100,1000,10000" | split: "," %}

{% for num in numbers %}
    <div style="flex: 1 1 32%;">
        <img src="/assets/images/code_related/u_vs_x_{{ num }}.png" alt="$u(x)$ vs $x$ plot for ${{ num }}$ points in $x-$array" style="width: 100%; height: auto;">
        <p style="padding-left:10%">$u(x)$ vs $x$ plot for ${{10 | times: result}}$ points in $x-$array</p>
    </div>
{% endfor %}

</div>

Even though $u$ vs $x$ plot when $x-$array has $100$ points looks good enough the when
compared with case of $x-$array having $1000$ points, in reality $1000$ points are better
as seen in the plot of actual PDF of $x$ and estimated PDF in the two cases. There is
hardly any difference between $1000$ and $10000$ point case. It can also seen by plotting
estimated and true PDFs of random variable $x$.

## Interpolation and generation of random variable with PDF $P(x)$

```python
def F(u, x_arr, Px_arr):

    u_arr = np.empty(x_arr.size)

    for i in range(1, x_arr.size):
        u_arr[i] = np.trapz(Px_arr[:i], x_arr[:i])

    return np.interp(u, u_arr, x_arr)

u = np.random.uniform(size=100000)
y = F(u, x, Px)
```

## Estimated vs True PDF

```python
plt.hist(y, 100, density=True, facecolor='g', alpha=0.75, label=r'Estimated PDF')
plt.plot(x, Px, '-', label=r'True PDF')
```

<div style="display: flex; flex-wrap: wrap; gap: 10px;">

{% for num in numbers %}
  <div style="flex: 1 1 32%;">
    <img src="/assets/images/code_related/P_vs_x_{{ num }}.png" alt="$P(x)$ vs $x$ for $x-$array having ${{ num }}$ elements" style="width: 100%; height: auto;">
    <p style="padding-left:10%">$P(x)$ vs $x$ for $x-$array having ${{ num }}$ elements</p>
  </div>
{% endfor %}

</div>

The moral of the above three plots, comparing the estimated and actual PDFs, is that we
need not increase the number of points in our $x-$array to absurdly large value but we
need to make sure that $u(x)$ vs $x$ plot is well populated.
