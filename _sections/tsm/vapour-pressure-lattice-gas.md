---
title: "Examples: vapour pressure and the lattice gas"
layout: course-section
---

Two more applications of the grand canonical ensemble. The first uses equality of chemical potentials to find the vapour pressure above a solid. The second is a simple model of a gas with repulsive interactions, which leads to the virial expansion.

## Vapour pressure of a solid

A solid in a closed container is always surrounded by some of its own vapour. Atoms escape from the surface into the gas, and gas atoms land on the surface and stick, until the two rates balance. In equilibrium the solid and the vapour can exchange atoms, so (as for any two phases in equilibrium) their **chemical potentials are equal**:

$$
\mu_{\text{solid}}(T) = \mu_{\text{vapour}}(T, P) .
$$

This determines the vapour pressure $P$ at each temperature.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/gc-vapour-pressure.svg' | relative_url }}" alt="Left: a container with a solid at the bottom and vapour atoms above. Right: log of vapour pressure against epsilon_0 over kT, a nearly straight falling line">
  <figcaption>Left: a solid in equilibrium with its vapour. Right: the vapour pressure of the model below. On a plot of $\ln P$ against $1/T$ it is very nearly a straight line, with slope set by the binding energy.</figcaption>
</figure>

**A model of the solid.** Each atom is bound to the solid with energy $-\varepsilon_0$ and vibrates about its site. Treat it as three independent classical harmonic oscillators of frequency $\omega$ (valid when $k_BT \gg \hbar\omega$). For one classical oscillator,

$$
z_{\text{osc}} = \frac1h\int dx\,dp\;e^{-\beta(p^2/2m + m\omega^2x^2/2)} = \frac{1}{h}\sqrt{\frac{2\pi m}{\beta}}\sqrt{\frac{2\pi}{\beta m\omega^2}} = \frac{k_BT}{\hbar\omega} .
$$

The atoms sit at distinguishable sites, so for $N$ atoms

$$
Z_{\text{solid}} = \left[e^{\beta\varepsilon_0}\left(\frac{k_BT}{\hbar\omega}\right)^3\right]^N ,
$$

and

$$
\mu_{\text{solid}} = \frac{\partial F}{\partial N} = -k_BT\ln\left[e^{\beta\varepsilon_0}\left(\frac{k_BT}{\hbar\omega}\right)^3\right] = -\varepsilon_0 - 3k_BT\ln\frac{k_BT}{\hbar\omega} .
$$

**The vapour** is a classical ideal gas, with $\mu_{\text{vapour}} = k_BT\ln(P\lambda_T^3/k_BT)$.

**Equilibrium.** Setting the two equal,

$$
\frac{P\lambda_T^3}{k_BT} = e^{-\beta\varepsilon_0}\left(\frac{\hbar\omega}{k_BT}\right)^3
\quad\Longrightarrow\quad
P = \frac{k_BT}{\lambda_T^3}\left(\frac{\hbar\omega}{k_BT}\right)^3e^{-\varepsilon_0/k_BT} .
$$

Since $\lambda_T^{-3} \propto T^{3/2}$, this is $P \propto T^{-1/2}e^{-\varepsilon_0/k_BT}$. The exponential dominates: the vapour pressure rises steeply with temperature, and is tiny for strongly bound solids. Tungsten or titanium have almost no vapour at room temperature; solid camphor or iodine, whose molecules are weakly bound, slowly evaporate (sublime) and can be smelled. Compare the Clausius–Clapeyron equation, which predicts $P \propto e^{-L/RT}$ for a constant latent heat: here the binding energy per atom plays the role of the latent heat.

## The lattice gas

A real gas differs from an ideal one because its molecules interact. The simplest interaction is a hard core: two molecules cannot be in the same place. The **lattice gas** captures this in the simplest possible way.

Divide the volume $V$ into $M$ cells of volume $v_0 = V/M$. Each cell can hold **at most one** particle, which moves freely within its cell as a classical particle. There are no other interactions.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/gc-lattice-gas.svg' | relative_url }}" alt="Left: a grid of cells, some containing one particle each. Right: pressure against filling for the lattice gas, the ideal gas and the first virial correction; the lattice gas pressure diverges as the cells fill">
  <figcaption>Left: the lattice gas. Right: its equation of state. At low density it is an ideal gas; as the cells fill, the pressure rises far above the ideal-gas value and diverges when every cell is occupied.</figcaption>
</figure>

**One cell.** A cell is either empty, or contains one particle moving in volume $v_0$, with canonical partition function $v_0/\lambda_T^3$. So

$$
\mathcal Q_1 = 1 + z\frac{v_0}{\lambda_T^3} .
$$

The cells are independent and at fixed positions, so $\mathcal Q = \mathcal Q_1^M$, without a factor $M!$. (The $1/N!$ for identical particles is already accounted for: a particle in a cell is not labelled.)

**Density.** The average occupancy of a cell is

$$
nv_0 = \frac{\langle N\rangle}{M} = \frac{zv_0/\lambda_T^3}{1 + zv_0/\lambda_T^3} ,
$$

where $n = \langle N\rangle/V$. Solving for the fugacity, $1 + zv_0/\lambda_T^3 = 1/(1 - nv_0)$.

**Pressure.** From $PV = k_BT\ln\mathcal Q = Mk_BT\ln\mathcal Q_1$,

$$
\frac{Pv_0}{k_BT} = \ln\mathcal Q_1 = -\ln\left(1 - nv_0\right) .
$$

This is the equation of state. As every cell fills ($nv_0 \to 1$), the pressure diverges: the gas cannot be compressed beyond close packing.

### The virial expansion

At low density, expand the logarithm: $-\ln(1 - x) = x + \tfrac{x^2}{2} + \tfrac{x^3}{3} + \cdots$. Dividing by $nv_0$,

$$
\frac{P}{nk_BT} = 1 + \frac{v_0}{2}\,n + \frac{v_0^2}{3}\,n^2 + \cdots
$$

An expansion of $P/nk_BT$ in powers of the density,

$$
\frac{P}{nk_BT} = 1 + B_2(T)\,n + B_3(T)\,n^2 + \cdots ,
$$

is called a **virial expansion**, and the coefficients $B_2, B_3, \dots$ are the **virial coefficients**. The first term is the ideal gas; the corrections describe the interactions. For the lattice gas, $B_2 = v_0/2$ and $B_3 = v_0^2/3$.

**Interpretation of $B_2$.** Each particle excludes a volume $v_0$ from all the others. The second virial coefficient is half of this excluded volume. (The half arises because each pair of particles should be counted once.) The same is true for real hard spheres of diameter $\sigma$: two spheres cannot have their centres closer than $\sigma$, so each excludes a volume $\tfrac{4\pi}{3}\sigma^3$, and $B_2 = \tfrac{2\pi}{3}\sigma^3$, four times the volume of one sphere. In the van der Waals equation, $B_2 = b - a/RT$ per mole: the $b$ term is this excluded volume, and the $-a/RT$ term comes from the attraction.

## Exercises

1. Show that the classical-oscillator partition function is $k_BT/\hbar\omega$ by doing the two Gaussian integrals.
2. Estimate the ratio of the vapour pressures of a solid at 300 K and 310 K if $\varepsilon_0 = 0.5$ eV.
3. For the lattice gas, express the chemical potential in terms of the density and show that $\mu \to +\infty$ as $nv_0 \to 1$.
4. Show that the entropy of the lattice gas per cell includes the mixing term $-k_B[x\ln x + (1-x)\ln(1-x)]$ with $x = nv_0$. Where else have we seen this expression?
5. Expand the van der Waals equation $\left(P + \dfrac{aN^2}{V^2}\right)(V - Nb) = Nk_BT$ to find $B_2$ (per particle).

<details markdown="1">
<summary>Answers</summary>

1. $\sqrt{2\pi m/\beta}\cdot\sqrt{2\pi/\beta m\omega^2} = 2\pi/\beta\omega$; dividing by $h = 2\pi\hbar$ gives $k_BT/\hbar\omega$.
2. The exponential dominates: $P(310)/P(300) \approx e^{(0.5/k_B)(1/300 - 1/310)}\,(300/310)^{1/2} \approx e^{0.62} \times 0.98 \approx 1.8$.
3. $zv_0/\lambda_T^3 = x/(1 - x)$, so $\mu = k_BT\ln\left[\dfrac{\lambda_T^3}{v_0}\,\dfrac{x}{1-x}\right]$, which diverges as $x \to 1$.
4. $S = k_B\ln\mathcal Q + (U - \mu\langle N\rangle)/T$; per cell the configurational part is the entropy of choosing which cells are filled, exactly the two-level system entropy (and the entropy of mixing).
5. $P = \dfrac{nk_BT}{1 - nb} - an^2 \approx nk_BT(1 + nb) - an^2$, so $B_2 = b - a/k_BT$.

</details>
