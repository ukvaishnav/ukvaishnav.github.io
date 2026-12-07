---
title: The Ising model
layout: course-section
---

The Ising model is the simplest model of interacting particles that has a phase transition. It was proposed by Wilhelm Lenz in 1920 as a model of a ferromagnet, and solved in one dimension by his student Ernst Ising in 1925, who found no transition and concluded (wrongly) that there is none in any dimension. Peierls showed in 1936 that the 2D model does order, and Onsager solved it exactly in 1944. Through the lattice-gas mapping of the [previous section]({% include section-url.html slug="van-der-waals-statistical" %}) it also describes the liquid–gas critical point and binary alloys.

## The model

Place a "spin" $\sigma_i = \pm1$ on each site $i$ of a lattice. The energy is

$$
\boxed{\;H = -J\sum_{\langle ij\rangle}\sigma_i\sigma_j - h\sum_i\sigma_i\;}
$$

where $\langle ij\rangle$ runs over pairs of nearest neighbours, each pair counted once.

- The **coupling** $J$ sets the energy of a bond. For $J > 0$ (**ferromagnetic**) a pair of parallel spins has energy $-J$ and an antiparallel pair $+J$, so neighbours prefer to align. For $J < 0$ (**antiferromagnetic**) they prefer to be opposite.
- The **field** $h$ (a magnetic field times the moment, in energy units) favours $\sigma = +1$.

The spins have no dynamics of their own: there is no kinetic energy, and $\sigma_i$ is a classical variable. The model is defined entirely by $H$, and its thermodynamics by

$$
Z = \sum_{\sigma_1 = \pm1}\cdots\sum_{\sigma_N = \pm1}e^{-\beta H}, \qquad
F = -k_BT\ln Z, \qquad
m = \frac1N\left\langle\sum_i\sigma_i\right\rangle = -\frac1N\frac{\partial F}{\partial h} .
$$

Without the coupling ($J = 0$) each spin is independent, and we recover the paramagnet of the canonical ensemble chapter, $m = \tanh\beta h$. All the interesting physics comes from $J$.

**Competing tendencies.** At $T = 0$ a ferromagnet is in its ground state, all spins up (or all down), with energy $-J$ per bond. At high temperature, entropy wins and the spins are random. The question is whether the change from order to disorder happens gradually or at a sharp temperature $T_c$. The answer depends on the dimension.

## One dimension: the transfer matrix

Take a ring of $N$ spins (periodic boundary conditions, $\sigma_{N+1} = \sigma_1$):

$$
H = -J\sum_{i=1}^N\sigma_i\sigma_{i+1} - h\sum_{i=1}^N\sigma_i .
$$

Write the Boltzmann factor as a product of factors, one for each bond, splitting the field term equally between the two spins of the bond:

$$
e^{-\beta H} = \prod_{i=1}^NT_{\sigma_i\sigma_{i+1}}, \qquad
T_{\sigma\sigma'} = \exp\left[\beta J\sigma\sigma' + \tfrac12\beta h(\sigma + \sigma')\right] .
$$

$T$ is a $2 \times 2$ matrix, the **transfer matrix**, with rows and columns labelled by $\sigma = +1, -1$:

$$
T = \begin{pmatrix} e^{\beta(J + h)} & e^{-\beta J} \\ e^{-\beta J} & e^{\beta(J - h)} \end{pmatrix} .
$$

The sum over $\sigma_2, \ldots, \sigma_N$ of the product $T_{\sigma_1\sigma_2}T_{\sigma_2\sigma_3}\cdots T_{\sigma_N\sigma_1}$ is just matrix multiplication, and the final sum over $\sigma_1$ is a trace:

$$
Z = \sum_{\sigma_1}(T^N)_{\sigma_1\sigma_1} = \operatorname{Tr}T^N = \lambda_+^N + \lambda_-^N,
$$

where $\lambda_\pm$ are the eigenvalues of $T$. Solving the quadratic $\lambda^2 - \lambda\operatorname{Tr}T + \det T = 0$, with $\operatorname{Tr}T = 2e^{\beta J}\cosh\beta h$ and $\det T = 2\sinh2\beta J$:

$$
\boxed{\;\lambda_\pm = e^{\beta J}\left[\cosh\beta h \pm \sqrt{\sinh^2\beta h + e^{-4\beta J}}\right] .\;}
$$

Since $\lambda_+ > \lambda_-$, for large $N$ the first term dominates completely, $(\lambda_-/\lambda_+)^N \to 0$, and

$$
F = -Nk_BT\ln\lambda_+ .
$$

Everything follows from this one function.

**Zero field.** $\lambda_+ = 2\cosh\beta J$ and $\lambda_- = 2\sinh\beta J$, so $Z \approx (2\cosh\beta J)^N$, and

$$
U = -NJ\tanh\beta J, \qquad C = Nk_B\frac{(\beta J)^2}{\cosh^2\beta J} .
$$

The heat capacity is a smooth bump, like the Schottky peak of a two-level system, with no singularity at any temperature. (For an open chain of $N$ spins, $Z = 2(2\cosh\beta J)^{N-1}$ exactly.)

**Magnetisation.** Differentiating $\ln\lambda_+$ with respect to $\beta h$:

$$
\boxed{\;m = \frac{\sinh\beta h}{\sqrt{\sinh^2\beta h + e^{-4\beta J}}}\;}
$$

For $J = 0$ this reduces to $\tanh\beta h$. For $J > 0$ the curve is much steeper: neighbouring spins help each other to align. But for any $T > 0$, $m \to 0$ as $h \to 0$: **there is no spontaneous magnetisation in one dimension.** The zero-field susceptibility per spin, $\chi = \partial m/\partial h$ at $h = 0$, is

$$
\chi = \beta e^{2\beta J},
$$

compared with $\beta$ (Curie's law) for independent spins. It becomes enormous at low temperature, but it is finite for every $T > 0$: the "transition" happens only at $T = 0$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/pt-1d-results.svg' | relative_url }}" alt="Left: magnetisation of the Ising chain against field for three temperatures, steeper than tanh, passing through zero at zero field. Right: on a log scale, the susceptibility and correlation length growing exponentially as T falls, and the Curie susceptibility for comparison">
  <figcaption>The 1D Ising chain. Left: $m(h)$ passes smoothly through zero at every temperature, but becomes very steep at low $T$. Right: the susceptibility and the correlation length grow exponentially, as $e^{2J/k_BT}$, as $T \to 0$, but diverge only at $T = 0$.</figcaption>
</figure>

## Correlations in the chain

How strongly is a spin correlated with one $r$ sites away? For an open chain in zero field there is a neat trick. Replace the spins by bond variables $\tau_i = \sigma_i\sigma_{i+1} = \pm1$. Then $H = -J\sum_i\tau_i$, and the $\tau_i$ are **independent**, each a two-level system with $\langle\tau_i\rangle = \tanh\beta J$. Since $\sigma_i\sigma_{i+r} = \tau_i\tau_{i+1}\cdots\tau_{i+r-1}$ (each intermediate $\sigma^2 = 1$),

$$
\langle\sigma_i\sigma_{i+r}\rangle = (\tanh\beta J)^r = e^{-r/\xi}, \qquad
\boxed{\;\xi = -\frac{1}{\ln\tanh\beta J}\;}
$$

in units of the lattice spacing. (In a field, the transfer matrix gives the general result: the connected correlation falls as $(\lambda_-/\lambda_+)^r$, so $\xi = 1/\ln(\lambda_+/\lambda_-)$.) At low temperature, $\tanh\beta J \approx 1 - 2e^{-2\beta J}$ and

$$
\xi \approx \tfrac12e^{2\beta J} .
$$

Spins are aligned over a distance $\xi$, but not beyond. At $k_BT = 0.5J$, $\xi \approx 27$ spacings; at $k_BT = 0.25J$, about 1500. The chain consists of long aligned **domains** separated by **domain walls**, and since $\xi$ is finite there is no long-range order.

### Explore: the Ising chain

The demo runs a ring of 240 spins and draws its history, one row per sweep, so that domains appear as vertical stripes and domain walls as their edges. The plots compare the simulation with the exact transfer-matrix results.

- At $k_BT = 0.7J$ the domains are about $\xi \approx 9$ spins long. Lower the temperature: the domains grow, but walls keep wandering through, and the average magnetisation stays near zero.
- Switch on a small field. The magnetisation follows the steep exact curve, much steeper than for independent spins (dashed).
- Raise the temperature to $3J$: the stripes break up into a fine speckle, and the correlation falls off within one or two spacings.

<div class="eq-demo" data-demo="ising-1d"></div>

## Why there is no transition in 1D

The exact result has a simple explanation. Start from the ordered state at low temperature and create one domain wall: spins up to the left of some bond, down to the right.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/pt-domain-wall.svg' | relative_url }}" alt="A row of up arrows (the ground state) and below it a row of up arrows followed by down arrows, with a dashed line marking the domain wall between them">
  <figcaption>A single domain wall in an Ising chain costs energy $2J$, but it can be placed on any of the $N$ bonds.</figcaption>
</figure>

The wall costs energy $\Delta E = 2J$ (one bond changes from $-J$ to $+J$). But it can be placed on any of about $N$ bonds, so it brings entropy $\Delta S = k_B\ln N$. The change in free energy is

$$
\Delta F = 2J - k_BT\ln N .
$$

For any $T > 0$, this is negative once $N > e^{2J/k_BT}$. In a long enough chain, walls always appear, destroy the long-range order, and keep appearing until their density is about $1/\xi$. The ordered state is unstable at every non-zero temperature. (The criterion $N \sim e^{2\beta J}$ is, up to a factor, the correlation length.)

## Two dimensions: Peierls' argument

In 2D the same argument gives a different answer. A domain of reversed spins inside the ordered state is bounded by a closed wall. If the wall has length $\ell$ (in lattice spacings), it breaks $\ell$ bonds, costing $\Delta E = 2J\ell$: **the energy grows with the size of the domain**. The number of different closed walls of length $\ell$ grows roughly as $\mu^\ell$, with $\mu < 3$ (at each step a wall that does not double back has at most three choices), so $\Delta S \lesssim k_B\ell\ln3$. Then

$$
\Delta F \gtrsim \ell\left(2J - k_BT\ln3\right),
$$

which is positive for all $\ell$ when $k_BT < 2J/\ln3 \approx 1.8J$. Large reversed domains then cost free energy, and the ordered state survives: there must be a transition at a finite $T_c$. Peierls turned this into a proof in 1936.

## Onsager's solution

In 1944 Lars Onsager found the exact free energy of the 2D Ising model on a square lattice in zero field, by a much harder transfer-matrix calculation (now the matrices are $2^L \times 2^L$ for a strip of width $L$). The critical temperature is

$$
\boxed{\;\sinh\frac{2J}{k_BT_c} = 1, \qquad k_BT_c = \frac{2J}{\ln(1 + \sqrt2)} = 2.269\,J .\;}
$$

The spontaneous magnetisation (announced by Onsager in 1949 and derived by C. N. Yang in 1952) is

$$
m_0 = \left[1 - \sinh^{-4}\!\left(\frac{2J}{k_BT}\right)\right]^{1/8} \qquad (T < T_c),
$$

so near $T_c$, $m_0 \propto (T_c - T)^{1/8}$: the exponent is $\beta = \frac18$. The heat capacity diverges logarithmically, $C \propto -\ln\lvert T - T_c\rvert$, so $\alpha = 0$ but not as a jump. The correlation length diverges as $\xi \propto \lvert T - T_c\rvert^{-1}$, so $\nu = 1$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/pt-onsager.svg' | relative_url }}" alt="Left: spontaneous magnetisation against temperature, the exact curve falling vertically to zero at 2.269 and a mean-field curve falling more gently to zero at 4. Right: heat capacity, the exact curve with a sharp spike at 2.269 and the mean-field curve rising to a finite jump at 4">
  <figcaption>The 2D Ising model on a square lattice. Left: Onsager's spontaneous magnetisation drops to zero very steeply, as $(T_c - T)^{1/8}$, at $k_BT_c = 2.269J$. Right: the heat capacity has a logarithmic spike. Mean-field theory (dashed, next section) puts $T_c$ at $4J$ and predicts a square-root magnetisation and a finite jump in $C$.</figcaption>
</figure>

No exact solution is known in 3D. Numerical work gives $k_BT_c = 4.511J$ for the simple cubic lattice and $\beta = 0.326$.

## Simulating the Ising model

Summing $2^N$ terms is impossible for a large lattice, but we can generate configurations with the right probabilities, $P \propto e^{-\beta H}$, and average over them. The simplest method is the **Metropolis algorithm**:

1. Pick a spin at random and compute the energy change $\Delta E$ if it were flipped. For a spin $\sigma_i$ with neighbours summing to $S_i$, $\Delta E = 2\sigma_i(JS_i + h)$.
2. If $\Delta E \le 0$, flip it. If $\Delta E > 0$, flip it with probability $e^{-\beta\Delta E}$.
3. Repeat. $N$ attempts make one **sweep**.

The rule satisfies **detailed balance**: the rates of a move and its reverse are in the ratio $e^{-\beta\Delta E}$, the ratio of the Boltzmann weights. So the long-run frequency of each configuration is its Boltzmann probability. (This is the same idea as the Ehrenfest urn and the quantum-statistics simulation earlier in the course.) Near $T_c$ single flips are slow, because large clusters must be turned over; the **Wolff algorithm** flips whole clusters at once, built by adding aligned neighbours with probability $1 - e^{-2\beta J}$, and is much faster there.

### Explore: the 2D Ising model

- **Quench.** Start from random spins at $k_BT = 1.5J$. Domains form and slowly coarsen; the magnetisation may take a long time to pick a sign.
- **Order and disorder.** At $k_BT = 2.0J$ (below $T_c$) one sign wins, and $\langle\lvert m\rvert\rangle$ agrees with Onsager's 0.911. At $3J$ only small clusters remain.
- **Criticality.** Click "Set T = T_c" and switch to Wolff clusters. You will see clusters of every size, from single spins to the whole lattice, and $m$ fluctuating wildly.
- **The $m(T)$ curve.** Visit several temperatures, letting each run for a few hundred sweeps; each visit leaves a point on the plot. Near $T_c$ your points lie above Onsager's curve, because a finite lattice cannot have a sharp transition.
- **A field.** Below $T_c$, apply a field of about $0.3J$ opposite to the magnetisation. After a delay, a droplet of the favoured sign appears and grows until the whole lattice has flipped. Crossing $h = 0$ below $T_c$ is a first-order transition: $m$ jumps from $+m_0$ to $-m_0$.

<div class="eq-demo" data-demo="ising-2d"></div>

## Exercises

1. Find $\lambda_\pm$ by diagonalising $T$, and check that $\lambda_+\lambda_- = 2\sinh2\beta J$.
2. Derive the formula for $m$ in the 1D chain, and show that $\chi = \beta e^{2\beta J}$ at $h = 0$.
3. For an open chain of $N$ spins in zero field, show that $Z = 2(2\cosh\beta J)^{N-1}$ using the bond variables $\tau_i$.
4. Find $U$ and $C$ for the 1D chain at $h = 0$, and the temperature at which $C$ is largest.
5. Show from Onsager's formula that $m_0 \approx [4\sqrt2\,\ln(1 + \sqrt2)]^{1/8}(1 - T/T_c)^{1/8} \approx 1.22\,(1 - T/T_c)^{1/8}$ near $T_c$.
6. Explain why $\Delta F = 2J - k_BT\ln N$ for a domain wall in 1D, and estimate the typical length of a domain at $k_BT = J/2$.

<details>
<summary>Answers</summary>

1. The characteristic equation is $\lambda^2 - 2e^{\beta J}\cosh\beta h\,\lambda + (e^{2\beta J} - e^{-2\beta J}) = 0$. The product of the roots is $\det T = 2\sinh2\beta J$, and the roots are as given, using $\cosh^2 - 1 = \sinh^2$.
2. $\partial\lambda_+/\partial(\beta h) = e^{\beta J}[\sinh\beta h + \sinh\beta h\cosh\beta h/\sqrt{\cdots}] = \lambda_+\sinh\beta h/\sqrt{\cdots}$, so $m = \partial\ln\lambda_+/\partial(\beta h) = \sinh\beta h/\sqrt{\sinh^2\beta h + e^{-4\beta J}}$. For small $h$, $m \approx \beta h\,e^{2\beta J}$.
3. $\sigma_1$ can be $\pm1$ (factor 2), and the $N-1$ bond variables are independent: $\sum_{\tau = \pm1}e^{\beta J\tau} = 2\cosh\beta J$ each.
4. $U = -\partial\ln Z/\partial\beta = -NJ\tanh\beta J$; $C = Nk_B(\beta J)^2\operatorname{sech}^2\beta J$. Maximising $x^2\operatorname{sech}^2x$ gives $x\tanh x = 1$, $x = 1.20$, so $k_BT = 0.83J$.
5. Let $s = \sinh(2\beta J)$; at $T_c$, $s = 1$, $\cosh(2\beta_cJ) = \sqrt2$ and $2\beta_cJ = \ln(1 + \sqrt2)$. Near $T_c$, $1 - s^{-4} \approx 4(s - 1)$, and $s - 1 \approx \cosh(2\beta_cJ)\cdot2\beta_cJ\,(1 - T/T_c) = \sqrt2\ln(1 + \sqrt2)(1 - T/T_c)$. So $1 - s^{-4} \approx 4\sqrt2\ln(1 + \sqrt2)(1 - T/T_c) \approx 4.99(1 - T/T_c)$, and $4.99^{1/8} = 1.22$.
6. Energy $2J$; entropy $k_B\ln(N-1)$ from the choice of position. Domains are about $2\xi \approx e^{2\beta J} = e^4 \approx 55$ spins long.

</details>

<script src="{{ '/assets/js/demos-ising.js' | relative_url }}" defer></script>
