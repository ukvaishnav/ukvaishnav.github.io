---
title: Density of states
layout: course-section
---

The sums over single-particle states in the previous section, such as

$$
\langle N\rangle = \sum_k\frac{1}{e^{\beta(\varepsilon_k - \mu)} \pm 1},
$$

are over an enormous number of states. In a macroscopic box the energy levels are so close together that the sum can be replaced by an integral. To do that we need the **density of states** $g(\varepsilon)$: the number of single-particle states per unit energy, so that $g(\varepsilon)\,d\varepsilon$ is the number of states with energy between $\varepsilon$ and $\varepsilon + d\varepsilon$.

## States of a particle in a box

Put a particle in a cubic box of side $L$ and volume $V = L^3$. It is simplest to use **periodic boundary conditions**, $\psi(x + L, y, z) = \psi(x, y, z)$ and likewise for $y$ and $z$. The eigenstates are plane waves

$$
\psi_{\mathbf k}(\mathbf r) = \frac{1}{\sqrt V}e^{i\mathbf k\cdot\mathbf r}, \qquad
\mathbf k = \frac{2\pi}{L}(n_x, n_y, n_z), \quad n_x, n_y, n_z = 0, \pm1, \pm2, \dots
$$

So the allowed wave vectors form a cubic lattice in $\mathbf k$-space with spacing $2\pi/L$. Each point occupies a volume $(2\pi/L)^3 = (2\pi)^3/V$ of $\mathbf k$-space. (Hard-wall boundary conditions give standing waves with spacing $\pi/L$ but only positive $n$'s; the count comes out the same.)

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/qs-k-lattice.svg' | relative_url }}" alt="A square grid of points in the kx-ky plane with spacing 2 pi over L; a thin shell between radius k and k plus dk is shaded">
  <figcaption>Allowed wave vectors form a lattice with spacing $2\pi/L$ (a 2D slice is shown). Counting the states with energy between $\varepsilon$ and $\varepsilon + d\varepsilon$ means counting the points in a thin shell between $k$ and $k + dk$.</figcaption>
</figure>

For a large box the spacing is tiny, so the number of states in a region of $\mathbf k$-space is its volume divided by $(2\pi)^3/V$. Including $g_s$ spin states per $\mathbf k$ ($g_s = 2s + 1$, e.g. $g_s = 2$ for electrons),

$$
\boxed{\;\sum_{\text{states}} \;\longrightarrow\; g_s\frac{V}{(2\pi)^3}\int d^3k = g_s\frac{V}{h^3}\int d^3p .\;}
$$

The second form, with $\mathbf p = \hbar\mathbf k$, says that each state occupies a phase-space volume $h^3$: the same rule as in classical statistical mechanics with the $h^3$ fixed by quantum mechanics.

## Counting states up to energy $\varepsilon$

For a free non-relativistic particle, $\varepsilon = \hbar^2k^2/2m$ depends only on $\lvert\mathbf k\rvert$. The number of states with wave vector less than $k$ is the volume of a sphere:

$$
\Sigma(k) = g_s\frac{V}{(2\pi)^3}\cdot\frac{4\pi}{3}k^3 = \frac{g_sVk^3}{6\pi^2} .
$$

Substituting $k = \sqrt{2m\varepsilon}/\hbar$,

$$
\Sigma(\varepsilon) = \frac{g_sV}{6\pi^2}\left(\frac{2m\varepsilon}{\hbar^2}\right)^{3/2},
$$

and the density of states is the derivative:

$$
\boxed{\;g(\varepsilon) = \frac{d\Sigma}{d\varepsilon} = \frac{g_sV}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\sqrt\varepsilon\;}
\qquad\text{(3D)}.
$$

It is often convenient to write this as $g(\varepsilon) = g_sV\,\dfrac{2}{\sqrt\pi}\,\dfrac{\sqrt{\varepsilon}}{\lambda_T^3(k_BT)^{3/2}}$, using $\lambda_T = h/\sqrt{2\pi mk_BT}$.

## Other dimensions and dispersions

The same reasoning in $d$ dimensions uses the "volume" of a $d$-dimensional ball: $2k$ in 1D, $\pi k^2$ in 2D, $\frac43\pi k^3$ in 3D. With $\varepsilon = \hbar^2k^2/2m$:

| Dimension | $\Sigma(\varepsilon)$ | $g(\varepsilon)$ | Dependence on $\varepsilon$ |
| --- | --- | --- | --- |
| 1D (length $L$) | $\dfrac{g_sL}{\pi\hbar}\sqrt{2m\varepsilon}$ | $\dfrac{g_sL}{\pi\hbar}\sqrt{\dfrac{m}{2\varepsilon}}$ | $\varepsilon^{-1/2}$ |
| 2D (area $A$) | $\dfrac{g_sAm\varepsilon}{2\pi\hbar^2}$ | $\dfrac{g_sAm}{2\pi\hbar^2}$ | constant |
| 3D (volume $V$) | $\dfrac{g_sV}{6\pi^2}\left(\dfrac{2m\varepsilon}{\hbar^2}\right)^{3/2}$ | $\dfrac{g_sV}{4\pi^2}\left(\dfrac{2m}{\hbar^2}\right)^{3/2}\sqrt\varepsilon$ | $\varepsilon^{1/2}$ |

In general $g(\varepsilon) \propto \varepsilon^{d/2 - 1}$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/qs-dos.svg' | relative_url }}" alt="Density of states against energy: in 1D it diverges at zero energy and falls as one over root epsilon, in 2D it is flat, in 3D it rises as root epsilon">
  <figcaption>Density of states of a free particle in one, two and three dimensions (arbitrary units). Low dimensions have relatively more states at low energy. Whether Bose–Einstein condensation can happen depends on this.</figcaption>
</figure>

**Ultra-relativistic particles.** For photons, or any particle with $\varepsilon = c\hbar k$, the 3D count is $\Sigma = g_sVk^3/6\pi^2$ with $k = \varepsilon/\hbar c$, so

$$
g(\varepsilon) = \frac{g_sV\varepsilon^2}{2\pi^2\hbar^3c^3} \qquad (g_s = 2 \text{ for photons: two polarisations}) .
$$

The density of states depends on the **dispersion relation**: the same lattice of $\mathbf k$ points gives $g \propto \sqrt\varepsilon$ for $\varepsilon \propto k^2$, and $g \propto \varepsilon^2$ for $\varepsilon \propto k$.

## The ideal quantum gas as integrals

With the density of states, the sums for the ideal gas become

$$
\langle N\rangle = \int_0^\infty\frac{g(\varepsilon)\,d\varepsilon}{z^{-1}e^{\beta\varepsilon} \pm 1}, \qquad
U = \int_0^\infty\frac{\varepsilon\,g(\varepsilon)\,d\varepsilon}{z^{-1}e^{\beta\varepsilon} \pm 1}, \qquad
\ln\mathcal Q = \pm\int_0^\infty g(\varepsilon)\ln\left(1 \pm ze^{-\beta\varepsilon}\right)d\varepsilon .
$$

**Pressure and energy.** For the 3D non-relativistic gas, $g \propto \sqrt\varepsilon$, and integrating $\ln\mathcal Q$ by parts (using $\Sigma = \frac23\varepsilon g$) gives

$$
PV = k_BT\ln\mathcal Q = \frac23U ,
$$

for bosons and fermions alike. This holds for any quantum or classical ideal gas with $\varepsilon \propto k^2$ in 3D. For an ultra-relativistic gas ($g \propto \varepsilon^2$), the same calculation gives $PV = \frac13U$, the radiation-pressure result.

**Bosons need care.** Replacing the sum by an integral weights each energy by $g(\varepsilon)$, and in 3D $g(0) = 0$. So the integral gives zero weight to the single lowest state, $\varepsilon = 0$. Normally that does not matter, since one state out of $10^{23}$ is negligible. But for bosons near $\mu = 0$ the occupation $1/(z^{-1} - 1)$ of that single state can become macroscopic. Then it must be kept as a separate term:

$$
\langle N\rangle = \frac{z}{1 - z} + \int_0^\infty\frac{g(\varepsilon)\,d\varepsilon}{z^{-1}e^{\beta\varepsilon} - 1} .
$$

This is the starting point for Bose–Einstein condensation.

## Check: the classical limit

When $z \ll 1$, the occupation is $ze^{-\beta\varepsilon}$, and

$$
\langle N\rangle = z\int_0^\infty g(\varepsilon)e^{-\beta\varepsilon}d\varepsilon
= z\frac{g_sV}{4\pi^2}\left(\frac{2m}{\hbar^2}\right)^{3/2}\int_0^\infty\sqrt\varepsilon\,e^{-\beta\varepsilon}d\varepsilon .
$$

The integral is $\Gamma(3/2)(k_BT)^{3/2} = \frac{\sqrt\pi}{2}(k_BT)^{3/2}$, and the result simplifies to

$$
\langle N\rangle = z\frac{g_sV}{\lambda_T^3} \qquad\Longrightarrow\qquad z = \frac{n\lambda_T^3}{g_s} ,
$$

which is the classical ideal-gas fugacity found in the grand canonical ensemble (with $g_s$ for spin). So the classical limit $z \ll 1$ is the condition $n\lambda_T^3 \ll g_s$ used in the previous section.

## Exercises

1. Derive the 2D density of states $g(\varepsilon) = g_sAm/2\pi\hbar^2$ by counting points in a ring of $\mathbf k$-space.
2. Using hard-wall boundary conditions ($k_i = \pi n_i/L$, $n_i = 1, 2, \dots$), show that the number of states below $k$ in 3D is the same as with periodic boundary conditions.
3. Find the density of states for a particle with dispersion $\varepsilon = a\lvert\mathbf k\rvert^s$ in $d$ dimensions. Check your answer against the table and the photon result.
4. Show that $PV = \frac23U$ for any ideal gas in 3D with $\varepsilon = p^2/2m$, by integrating $\ln\mathcal Q$ by parts.
5. Estimate how many single-particle states of a helium atom in a 1 cm$^3$ box lie below $k_BT$ at $T = 1$ K, and compare with the number of atoms in a gas at 1 atm.

<details markdown="1">
<summary>Answers</summary>

1. The number of states with $\lvert\mathbf k\rvert < k$ is $g_s\frac{A}{(2\pi)^2}\pi k^2 = g_sAk^2/4\pi$. With $k^2 = 2m\varepsilon/\hbar^2$ this is $g_sAm\varepsilon/2\pi\hbar^2$; differentiate.
2. Hard walls give twice the density of points per axis ($\pi/L$ instead of $2\pi/L$, so $2^3 = 8$ times more per unit volume) but only the positive octant ($1/8$ of the sphere). The two factors cancel.
3. $\Sigma \propto k^d \propto \varepsilon^{d/s}$, so $g(\varepsilon) \propto \varepsilon^{d/s - 1}$. With $s = 2$: $\varepsilon^{d/2 - 1}$ (the table). With $s = 1$, $d = 3$: $\varepsilon^2$ (photons).
4. $\ln\mathcal Q = \pm\int g\ln(1 \pm ze^{-\beta\varepsilon})d\varepsilon$. Write $g = d\Sigma/d\varepsilon$ and integrate by parts; the boundary terms vanish, giving $\ln\mathcal Q = \beta\int\Sigma(\varepsilon)\bar n(\varepsilon)d\varepsilon$. Since $\Sigma = \frac23\varepsilon g$, this is $\frac23\beta U$.
5. $\Sigma(k_BT) = \frac{4}{3\sqrt\pi}V/\lambda_T^3$ (for $g_s = 1$). For He at 1 K, $\lambda_T \approx 0.87$ nm, so $\Sigma \approx 1.1 \times 10^{21}$ states in 1 cm$^3$. A gas at 1 atm and room temperature has about $2.5 \times 10^{19}$ atoms per cm$^3$: there are many more states than atoms at this density (if it were a gas at 1 K and the same density, $n\lambda_T^3 \approx 0.02$, still classical).

</details>
