---
title: "Example: the classical ideal gas and the Gibbs paradox"
layout: course-section
---

The classical ideal gas is the standard test of the microcanonical recipe. Counting its microstates requires the volume of a sphere in a very large number of dimensions. The result, the Sackur–Tetrode entropy, reproduces everything we know about ideal gases from thermodynamics, and shows why the factor $1/N!$ is needed.

## The model

$N$ identical particles of mass $m$ move freely in a box of volume $V$. They do not interact, so the Hamiltonian is purely kinetic:

$$
H = \sum_{j=1}^{N} \frac{\lvert\mathbf p_j\rvert^2}{2m} = \sum_{i=1}^{3N}\frac{p_i^2}{2m} .
$$

In the second form, the $3N$ Cartesian momentum components have been labelled $p_1, \dots, p_{3N}$.

## Counting microstates

We count all states with energy up to $E$:

$$
\Sigma(E, V, N) = \frac{1}{N!\,h^{3N}}\int_{H\,\le\,E} d^{3N}q\; d^{3N}p .
$$

**Positions.** $H$ does not depend on the positions, so each particle's position can be anywhere in the box, and the position integral is $V^N$.

**Momenta.** The condition $H \le E$ reads

$$
p_1^2 + p_2^2 + \cdots + p_{3N}^2 \le 2mE .
$$

Just as $x^2 + y^2 + z^2 \le R^2$ describes a ball in three dimensions, this describes a ball in $3N$ dimensions (sometimes called a hypersphere), with radius $R = \sqrt{2mE}$. Its volume is given by a formula worth remembering: in $d$ dimensions,

$$
V_d(R) = \frac{\pi^{d/2}}{\Gamma\!\left(\frac d2 + 1\right)}\,R^d .
$$

Check: $d = 2$ gives $\pi R^2$; $d = 3$ gives $\pi^{3/2}R^3/\Gamma(5/2) = \tfrac43\pi R^3$, since $\Gamma(\tfrac52) = \tfrac34\sqrt\pi$. (The derivation, using a Gaussian integral, is in exercise 1.)

Putting the pieces together, with $d = 3N$,

$$
\Sigma(E, V, N) = \frac{V^N}{N!\,h^{3N}}\,\frac{\pi^{3N/2}}{\Gamma\!\left(\frac{3N}{2} + 1\right)}\,(2mE)^{3N/2} .
$$

## The Sackur–Tetrode entropy

Take the logarithm. For large $N$, $\ln\Omega \approx \ln\Sigma$ (see the previous section), and we can treat $\Gamma(\tfrac{3N}{2} + 1)$ as the factorial $(\tfrac{3N}{2})!$. With Stirling's approximation,

$$
\ln N! \approx N\ln N - N, \qquad \ln\left(\tfrac{3N}{2}\right)! \approx \tfrac{3N}{2}\ln\tfrac{3N}{2} - \tfrac{3N}{2},
$$

we get

$$
\frac{S}{k_B} = N\ln V - (N\ln N - N) + \frac{3N}{2}\ln\frac{2\pi mE}{h^2} - \left(\frac{3N}{2}\ln\frac{3N}{2} - \frac{3N}{2}\right) .
$$

Collecting the terms, every one is proportional to $N$, and the result can be written

$$
S = Nk_B\left[\ln\!\left(\frac{V}{N}\left(\frac{4\pi mE}{3Nh^2}\right)^{3/2}\right) + \frac{5}{2}\right] .
$$

This is the **Sackur–Tetrode equation**. Its structure shows that the entropy is extensive: $N$ appears in front, and inside the logarithm only the intensive ratios $V/N$ and $E/N$ appear. Scaling $E$, $V$ and $N$ by the same factor scales $S$ by that factor.

## Checking the thermodynamics

**Temperature.** Only one term depends on $E$: $S = \tfrac32Nk_B\ln E + (\text{terms independent of } E)$. So

$$
\frac{1}{T} = \left(\frac{\partial S}{\partial E}\right)_{V,N} = \frac{3Nk_B}{2E}
\quad\Longrightarrow\quad E = \frac32 Nk_BT,
$$

which is equipartition for three translational degrees of freedom per particle. The heat capacity follows: $C_V = \tfrac32Nk_B$.

**Pressure.** Only one term depends on $V$: $S = Nk_B\ln V + \cdots$. So

$$
\frac{P}{T} = \left(\frac{\partial S}{\partial V}\right)_{E,N} = \frac{Nk_B}{V}
\quad\Longrightarrow\quad PV = Nk_BT .
$$

The ideal-gas law follows from counting.

**Chemical potential.** $N$ appears in several places. Differentiating at fixed $E$ and $V$, the $\tfrac52$ is cancelled by the derivatives of the $N$'s inside the logarithm, and

$$
-\frac{\mu}{T} = \left(\frac{\partial S}{\partial N}\right)_{E,V} = k_B\ln\!\left(\frac{V}{N}\left(\frac{4\pi mE}{3Nh^2}\right)^{3/2}\right) .
$$

With $E = \tfrac32Nk_BT$, the bracket becomes $2\pi mk_BT/h^2$. Define the **thermal de Broglie wavelength**

$$
\lambda_T = \frac{h}{\sqrt{2\pi mk_BT}} ,
$$

which is roughly the de Broglie wavelength $h/p$ of a particle with thermal momentum $p \sim \sqrt{mk_BT}$. With the number density $n = N/V$,

$$
\mu = k_BT\ln\left(n\lambda_T^3\right), \qquad S = Nk_B\left[\ln\frac{1}{n\lambda_T^3} + \frac52\right] .
$$

The quantity $n\lambda_T^3$ is the number of particles in a cube whose side is the thermal wavelength. The classical treatment is valid when it is small, so that the particles' wave packets rarely overlap. For nitrogen at room temperature and atmospheric pressure, $\lambda_T \approx 0.019$ nm and $n\lambda_T^3 \approx 2 \times 10^{-7}$, so $\mu \approx -15.6\,k_BT \approx -0.40$ eV. When $n\lambda_T^3$ approaches 1, at low temperature or high density, quantum statistics takes over; that is the subject of later chapters.

As a test against experiment: for argon at 298 K and 1 bar, the Sackur–Tetrode equation gives a molar entropy of 154.8 J/(mol K), in agreement with the value measured calorimetrically, by integrating $C_P/T$ up from near absolute zero. The agreement confirms both the $h^{3N}$ and the $1/N!$.

## The Gibbs paradox

Suppose we had left out the $1/N!$. Then the entropy would be larger by $k_B\ln N! \approx k_B(N\ln N - N)$:

$$
S' = Nk_B\left[\ln\!\left(V\left(\frac{4\pi mE}{3Nh^2}\right)^{3/2}\right) + \frac32\right] .
$$

Now $V$ appears inside the logarithm on its own, not as $V/N$, so $S'$ is not extensive. Doubling $E$, $V$ and $N$ gives

$$
S'(2E, 2V, 2N) = 2S'(E, V, N) + 2Nk_B\ln 2 .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/mc-gibbs-paradox.svg' | relative_url }}" alt="Two boxes divided by a partition. In the first, the same gas is on both sides. In the second, different gases are on the two sides">
  <figcaption>Removing a partition between two samples of the same gas should change nothing. Removing it between two different gases lets them mix irreversibly, and the entropy rises by $2Nk_B\ln 2$.</figcaption>
</figure>

Here is why this is a problem. Take a box divided by a partition, with the same gas, at the same temperature and density, on both sides: $E$, $V$, $N$ on each side. Remove the partition. Nothing happens, macroscopically; we could put the partition back and recover the original state. So the entropy should not change. But according to $S'$, the entropy before is $2S'(E, V, N)$, and after it is $S'(2E, 2V, 2N)$, larger by $2Nk_B\ln 2$.

If the two gases were *different*, say oxygen on one side and nitrogen on the other, an increase of exactly this amount would be correct. Each gas expands into twice its volume, an irreversible mixing, with $\Delta S = 2 \times Nk_B\ln 2$. But for identical gases there is no mixing to speak of. The prediction of an entropy increase is the **Gibbs paradox**.

The resolution is that identical particles are **indistinguishable**. Exchanging two of them gives the same physical state, so counting points in phase space overcounts each state $N!$ times, once for each permutation of the particles. Dividing by $N!$ corrects this, and the Sackur–Tetrode entropy, which is extensive, gives $\Delta S = 0$ for identical gases. Classical mechanics gives no justification for this factor, since classical particles can in principle be followed and labelled; it has to be put in by hand. Quantum mechanics explains it: identical particles have no identity at all.

## A variation: the ultra-relativistic gas

**Question.** An ideal gas of ultra-relativistic particles in three dimensions is in equilibrium at temperature $T$. What is the average energy per particle?

For a relativistic particle, $\varepsilon = \sqrt{p^2c^2 + m^2c^4}$. "Ultra-relativistic" means $pc \gg mc^2$, so $\varepsilon \approx pc$, and

$$
H = c\sum_{j=1}^{N}\lvert\mathbf p_j\rvert .
$$

The positions still give $V^N$. The momentum region is no longer a ball, since the condition $\sum_j\lvert\mathbf p_j\rvert \le E/c$ involves magnitudes rather than squares. Its volume can be calculated exactly (exercise 4):

$$
\Sigma = \frac{V^N}{N!\,h^{3N}}\,\frac{(8\pi)^N}{(3N)!}\left(\frac{E}{c}\right)^{3N} .
$$

But for the temperature, we only need **how $\Sigma$ depends on $E$**. Scaling every momentum by a factor $\lambda$ scales the energy by $\lambda$ and the $3N$-dimensional momentum volume by $\lambda^{3N}$, so $\Sigma \propto E^{3N}$. Then

$$
S = 3Nk_B\ln E + \cdots, \qquad \frac{1}{T} = \frac{3Nk_B}{E}, \qquad \frac{E}{N} = 3k_BT .
$$

This is twice the non-relativistic value. The same scaling argument gives a general rule: if the energy of each particle is proportional to $\lvert\mathbf p\rvert^s$ in $d$ dimensions, then $\Sigma \propto E^{dN/s}$ and

$$
\frac{E}{N} = \frac{d}{s}\,k_BT .
$$

For $s = 2$ this is equipartition, $\tfrac12k_BT$ per momentum component; for $s = 1$ each component gets $k_BT$.

## Exercises

1. **Volume of a $d$-dimensional ball.** Evaluate $I = \int e^{-(x_1^2 + \cdots + x_d^2)}\,d^dx$ in two ways: as a product of $d$ one-dimensional Gaussian integrals ($I = \pi^{d/2}$), and in spherical shells, writing the volume as $V_d(R) = C_dR^d$ so that a shell has volume $dC_dR^{d-1}dR$. Show that $C_d = \pi^{d/2}/\Gamma(d/2 + 1)$.
2. Show that the Sackur–Tetrode entropy can be written $S = Nk_B\left[\ln\dfrac{V}{N\lambda_T^3} + \dfrac52\right]$, and use it to find the entropy change when $N$ particles expand isothermally from $V$ to $2V$.
3. Derive $S'(2E, 2V, 2N) = 2S'(E, V, N) + 2Nk_B\ln 2$ for the entropy without the $1/N!$.
4. Show that the momentum-space volume $\{\sum_j\lvert\mathbf p_j\rvert \le R\}$ is $(8\pi)^NR^{3N}/(3N)!$. (Hint: use $d^3p_j = 4\pi p_j^2\,dp_j$ and the integral $\int_{x_j\ge0,\ \sum x_j \le R}\prod_j x_j^{a-1}\,dx_j = \Gamma(a)^N R^{Na}/\Gamma(Na + 1)$.)
5. $N$ ultra-relativistic particles move in one dimension, $H = c\sum_j\lvert p_j\rvert$. Show that the momentum region is a cross-polytope (in two dimensions, a square standing on a corner) of volume $2^N(E/c)^N/N!$, and find $E/N$.
6. A gas of particles with $\varepsilon = a\lvert\mathbf p\rvert^4$ is confined to two dimensions. What is its heat capacity per particle?

<details markdown="1">
<summary>Answers</summary>

1. In shells, $I = \int_0^\infty e^{-R^2}\,dC_dR^{d-1}\,dR = \tfrac{d}{2}C_d\,\Gamma(d/2) = C_d\,\Gamma(d/2 + 1)$. Setting this equal to $\pi^{d/2}$ gives the result.
2. Using $(4\pi mE/3Nh^2)^{3/2} = (2\pi mk_BT/h^2)^{3/2} = \lambda_T^{-3}$. At constant $T$, $\Delta S = Nk_B\ln 2$.
3. $S'(2E, 2V, 2N) = 2Nk_B[\ln(2V(\ldots)^{3/2}) + \tfrac32]$, with the bracket $(\ldots)$ unchanged because $E/N$ is unchanged. The extra $\ln 2$ gives $2Nk_B\ln 2$.
4. $\int\prod_j 4\pi p_j^2\,dp_j$ over $\sum p_j \le R$ is $(4\pi)^N\,\Gamma(3)^NR^{3N}/\Gamma(3N + 1) = (8\pi)^NR^{3N}/(3N)!$.
5. Each of the $2^N$ sign choices gives a simplex of volume $R^N/N!$. $\Sigma \propto E^N$, so $E/N = k_BT$.
6. $d = 2$, $s = 4$: $E/N = \tfrac12k_BT$, so $C/N = \tfrac12k_B$.

</details>
