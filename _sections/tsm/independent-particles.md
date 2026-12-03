---
title: Independent particles and the classical ideal gas
layout: course-section
---

The canonical ensemble is most useful when the system is made of parts that do not interact. Then the partition function of the whole system is a product of partition functions of the parts, and a problem with $10^{23}$ particles reduces to a problem with one. This section develops that idea and applies it to the classical ideal gas.

## Factorisation of the partition function

Suppose the Hamiltonian is a sum of terms, each depending only on the coordinates of one particle (or one degree of freedom):

$$
H = h_1 + h_2 + \cdots + h_N .
$$

A microstate of the system is a choice of microstate for each particle, and its Boltzmann factor is a product: $e^{-\beta H} = e^{-\beta h_1}e^{-\beta h_2}\cdots e^{-\beta h_N}$. Summing over all microstates means summing independently over the microstate of each particle, so the sum of products becomes a product of sums:

$$
Z = \left(\sum e^{-\beta h_1}\right)\left(\sum e^{-\beta h_2}\right)\cdots\left(\sum e^{-\beta h_N}\right) = z_1z_2\cdots z_N .
$$

Each $z_i$ is a **single-particle partition function**. If the particles are all the same, $Z = z_1^N$, and

$$
\ln Z = N\ln z_1, \qquad F = -Nk_BT\ln z_1, \qquad U = -N\frac{\partial\ln z_1}{\partial\beta} .
$$

Every extensive quantity is $N$ times the value for one particle. This factorisation works only if there are no interactions: a term in $H$ coupling particles $i$ and $j$ would prevent the sum from splitting.

The same argument applies to independent **degrees of freedom** of a single particle. If $h = h_{\text{trans}} + h_{\text{rot}} + h_{\text{vib}}$, then $z_1 = z_{\text{trans}}\,z_{\text{rot}}\,z_{\text{vib}}$. We use this for diatomic molecules later in the chapter.

### Distinguishable and identical particles

The product $z_1^N$ counts configurations in which the particles are **labelled**: "particle 1 in state $a$, particle 2 in state $b$" is different from "particle 1 in state $b$, particle 2 in state $a$". This is correct when the particles are distinguishable, for example atoms at fixed sites in a crystal, which can be told apart by their positions.

For identical particles free to move, as in a gas, exchanging particles does not produce a new state. As in the microcanonical ensemble, we correct for this by dividing by $N!$:

$$
Z = \begin{cases}
z_1^N & \text{distinguishable (localised) particles,} \\[1ex]
\dfrac{z_1^N}{N!} & \text{identical particles in a gas.}
\end{cases}
$$

Dividing by $N!$ is exact only when no two particles are in the same single-particle state, since then each physical state appears exactly $N!$ times in $z_1^N$. For a classical gas this is an excellent approximation: the number of available single-particle states is vastly larger than $N$. When it fails, at low temperature or high density, we need quantum statistics (see the worked examples at the end of this chapter, and the chapter on quantum statistics).

## Classical particles

For a classical particle, the sum over states is an integral over its phase space:

$$
z_1 = \frac{1}{h^3}\int d^3r\,d^3p\;e^{-\beta h(\mathbf r, \mathbf p)} .
$$

For the common case $h = p^2/2m + V(\mathbf r)$, the integrand factorises again into a momentum part and a position part:

$$
z_1 = \underbrace{\frac{1}{h^3}\int d^3p\,e^{-\beta p^2/2m}}_{z_p}\;\times\;\underbrace{\int d^3r\,e^{-\beta V(\mathbf r)}}_{z_r} .
$$

The momentum integral is a product of three Gaussian integrals, $\int_{-\infty}^{\infty} e^{-\beta p_x^2/2m}\,dp_x = \sqrt{2\pi m/\beta}$, so

$$
z_p = \frac{(2\pi mk_BT)^{3/2}}{h^3} = \frac{1}{\lambda_T^3}, \qquad \lambda_T = \frac{h}{\sqrt{2\pi mk_BT}} ,
$$

where $\lambda_T$ is the thermal de Broglie wavelength. So for any potential,

$$
z_1 = \frac{1}{\lambda_T^3}\int d^3r\,e^{-\beta V(\mathbf r)} .
$$

### Separate distributions for position and momentum

Because the Boltzmann factor is a product, the joint probability density of position and momentum is a product too:

$$
\rho(\mathbf r, \mathbf p) = \frac{e^{-\beta p^2/2m}}{h^3 z_p}\cdot\frac{e^{-\beta V(\mathbf r)}}{z_r} .
$$

Position and momentum are **independent random variables**. Integrating over position (marginalising) leaves the momentum distribution, which is a Gaussian in each component: the **Maxwell distribution**, whatever the potential. Integrating over momentum leaves the position distribution $e^{-\beta V(\mathbf r)}/z_r$. So to find the average of anything that depends only on position, we need only $z_r$; for example,

$$
\langle V\rangle = -\frac{\partial\ln z_r}{\partial\beta} .
$$

**Example.** A particle moves in three dimensions in the potential $V(r) = ar^3$. Then

$$
z_r = \int_0^\infty 4\pi r^2e^{-\beta ar^3}\,dr = \frac{4\pi}{3\beta a} ,
$$

(substitute $t = \beta ar^3$), so $\ln z_r = -\ln\beta + \text{const}$ and $\langle V\rangle = k_BT$. More generally, for $V = ar^n$ in three dimensions, $z_r \propto \beta^{-3/n}$ and $\langle V\rangle = \tfrac{3}{n}k_BT$, in agreement with the generalised equipartition theorem.

## The classical ideal gas

With no potential (other than the walls), $z_r = V$ and

$$
z_1 = \frac{V}{\lambda_T^3} .
$$

This is the ratio of the volume of the container to the "thermal volume" $\lambda_T^3$, roughly the number of single-particle states available at temperature $T$. It is worth remembering.

For $N$ identical particles, with Stirling's approximation $\ln N! \approx N\ln N - N$,

$$
Z = \frac{1}{N!}\left(\frac{V}{\lambda_T^3}\right)^N, \qquad
F = -k_BT\ln Z = -Nk_BT\left[\ln\frac{V}{N\lambda_T^3} + 1\right] .
$$

$F$ is extensive: $N$ outside, and only the intensive ratio $V/N$ inside. The thermodynamics follows.

**Energy.** $Z \propto \lambda_T^{-3N} \propto \beta^{-3N/2}$, so $\ln Z = -\tfrac{3N}{2}\ln\beta + \cdots$ and

$$
U = -\frac{\partial\ln Z}{\partial\beta} = \frac32Nk_BT, \qquad C_V = \frac32Nk_B .
$$

**Pressure.** Only $\ln V$ depends on $V$:

$$
P = -\frac{\partial F}{\partial V} = \frac{Nk_BT}{V} .
$$

**Chemical potential.** Differentiating with respect to $N$, the $+1$ cancels against the derivative of the $-N\ln N$ term:

$$
\mu = \frac{\partial F}{\partial N} = -k_BT\ln\frac{V}{N\lambda_T^3} = k_BT\ln\left(n\lambda_T^3\right), \qquad n = \frac NV .
$$

**Entropy.** $\lambda_T^{-3} \propto T^{3/2}$, so

$$
S = -\frac{\partial F}{\partial T} = Nk_B\left[\ln\frac{V}{N\lambda_T^3} + 1\right] + \frac32Nk_B = Nk_B\left[\ln\frac{V}{N\lambda_T^3} + \frac52\right] .
$$

This is the **Sackur–Tetrode equation**, found in the microcanonical ensemble with considerably more effort. Every result agrees with the microcanonical calculation, as the equivalence of ensembles requires.

The classical treatment is valid when $n\lambda_T^3 \ll 1$: the average distance between particles is much larger than their thermal wavelength, so their wave packets rarely overlap. Then $\mu$ is large and negative.

Without the $1/N!$, we would get $F = -Nk_BT\ln(V/\lambda_T^3)$, which is not extensive; this is the Gibbs paradox again.

## A gas in a gravitational field

Consider an ideal gas in a tall vertical column of cross-sectional area $A$, in a uniform gravitational field. Each molecule has

$$
h = \frac{p^2}{2m} + mgz, \qquad z \ge 0 .
$$

The position integral is

$$
z_r = A\int_0^\infty e^{-\beta mgz}\,dz = \frac{A}{\beta mg} = \frac{Ak_BT}{mg},
\qquad\text{so}\qquad z_1 = \frac{A}{\lambda_T^3}\,\frac{k_BT}{mg} .
$$

**Density profile.** The probability density of height is $e^{-\beta mgz}/z_r$, so the number density falls exponentially:

$$
n(z) = n(0)\,e^{-mgz/k_BT} .
$$

This is the **barometric formula**. The density falls by a factor $e$ over the scale height $k_BT/mg$, about 9 km for nitrogen at 300 K. Each kind of molecule has its own scale height: lighter molecules extend higher.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/ce-barometric.svg' | relative_url }}" alt="Left: dots representing molecules in a column, crowded at the bottom and sparse at the top. Right: density against height for three temperatures, falling exponentially with a scale that grows with temperature">
  <figcaption>An ideal gas in a uniform gravitational field. The density decreases exponentially with height, with scale height $k_BT/mg$; at higher temperature the gas extends higher.</figcaption>
</figure>

**Energy and heat capacity.** $\ln z_1 = -\tfrac32\ln\beta - \ln\beta + \cdots$, so

$$
U = N\left(\frac32k_BT + k_BT\right) = \frac52Nk_BT, \qquad C_V = \frac52Nk_B .
$$

The potential energy contributes $\langle mgz\rangle = k_BT$ per molecule, more than the $\tfrac12k_BT$ of a quadratic degree of freedom, because the potential is linear.

**Pressure.** In this column there is no single pressure: the pressure varies with height. The local pressure is $P(z) = n(z)k_BT$, the ideal-gas law applied at each height, and the pressure on the bottom is $P(0) = n(0)k_BT = Nmg/A$, simply the weight of the gas divided by the area. (Check: $N = A\int_0^\infty n(z)\,dz = An(0)k_BT/mg$.)

## Exercises

1. Show that the probability density of the $x$-component of momentum for a classical particle in any potential $V(\mathbf r)$ is $\dfrac{1}{\sqrt{2\pi mk_BT}}e^{-p_x^2/2mk_BT}$.
2. An ideal gas in three dimensions is subject to a harmonic force along $x$ only, $V = \tfrac12kx^2$, and is free along $y$ and $z$. Show that $Z_N \propto \beta^{-2N}$, and find $U$ and $C_V$.
3. $N$ non-interacting particles move in two dimensions in the potential $V = \alpha(x^2 + y^2)$. Show that $z_1 = \dfrac{2\pi^2m}{\alpha\beta^2h^2}$ and find the average energy per particle.
4. For a particle in $V = ar^n$ in three dimensions, show that $\langle V\rangle = \tfrac{3}{n}k_BT$.
5. Calculate the thermal wavelength of a helium atom at 300 K and at 4 K. For liquid helium ($n \approx 2 \times 10^{28}$ m$^{-3}$) at 4 K, is the classical description valid?
6. The atmosphere contains N$_2$ (mass 28 u) and O$_2$ (32 u). Assuming an isothermal atmosphere at 280 K, by what factor does the ratio $n_{\text{O}_2}/n_{\text{N}_2}$ change between sea level and 10 km?

<details markdown="1">
<summary>Answers</summary>

1. The joint density factorises; integrate over $\mathbf r$, $p_y$ and $p_z$.
2. $z_1 = \dfrac{1}{\lambda_T^3}\cdot A\cdot\sqrt{2\pi/\beta k}$ (with $A$ the area in $y$–$z$), so $z_1 \propto \beta^{-3/2}\beta^{-1/2} = \beta^{-2}$ and $Z_N \propto \beta^{-2N}$. $U = 2Nk_BT$, $C_V = 2Nk_B$.
3. $z_p = 2\pi m/\beta h^2$ in two dimensions, and $z_r = \int 2\pi r\,e^{-\beta\alpha r^2}dr = \pi/\beta\alpha$. So $z_1 \propto \beta^{-2}$ and $U/N = 2k_BT$ (four quadratic terms).
4. $z_r = \int_0^\infty 4\pi r^2 e^{-\beta ar^n}dr \propto \beta^{-3/n}$, so $\langle V\rangle = -\partial\ln z_r/\partial\beta = 3/n\beta$.
5. $m = 6.65 \times 10^{-27}$ kg. $\lambda_T = 0.050$ nm at 300 K and $0.44$ nm at 4 K. At 4 K, $n\lambda_T^3 \approx 2 \times 10^{28} \times 8.4 \times 10^{-29} \approx 1.7$: not small. Liquid helium is a quantum fluid.
6. The ratio changes by $e^{-(m_{\text{O}_2} - m_{\text{N}_2})gz/k_BT} = e^{-4 \times 1.66 \times 10^{-27} \times 9.8 \times 10^4/(1.38 \times 10^{-23} \times 280)} = e^{-0.168} \approx 0.85$. (In reality, turbulent mixing keeps the lower atmosphere well mixed up to about 100 km.)

</details>
