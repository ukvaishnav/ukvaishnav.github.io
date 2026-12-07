---
title: "Superconductivity: phenomenology"
layout: course-section
---

Below a critical temperature $$T_c$$, certain materials lose all electrical resistance and expel magnetic fields. This section collects the experimental facts and the thermodynamics that follow from them.

## Zero resistance

Kamerlingh Onnes found in 1911 that the resistance of mercury drops to zero at $$T_c = 4.2$$ K. Currents set up in a superconducting ring persist for years with no measurable decay (bounds on the resistivity are below $$10^{-23}\ \Omega\,\text{m}$$). This is not just very high conductivity: a perfect conductor and a superconductor differ in how they treat a magnetic field.

## The Meissner effect

A perfect conductor ($$\rho = 0$$) would freeze in whatever flux it had when it became perfect, since $$\vec E = 0$$ means $$\partial\vec B/\partial t = 0$$. A superconductor does more: whether the field is applied before or after cooling, once $$T < T_c$$ the interior has

$$\vec B = 0.$$

This **Meissner–Ochsenfeld effect** (1933) is a property of the superconducting *state*, independent of how the sample got there. With $$\vec B = \mu_0(\vec H + \vec M) = 0$$ we have $$\vec M = -\vec H$$ and

$$\chi = -1,$$

a **perfect diamagnet**. Surface screening currents flow within a thin layer (the penetration depth $$\lambda$$, see [London and Ginzburg–Landau theory](../london-gl/)) and cancel the applied field inside.

![The Meissner effect: field lines expelled from a superconducting sphere](/assets/images/cmp/meissner.svg)

## Critical field and critical current

Superconductivity is destroyed by a field above a critical value. For a **Type I** superconductor the critical field follows

$$\boxed{\;B_c(T) = B_c(0)\left[1 - \left(\frac{T}{T_c}\right)^2\right]\;}$$

A current is limited too. By Ampère's law, the field at the surface of a wire of radius $$R$$ carrying current $$I$$ is $$H = I/2\pi R$$. The current can reach at most the value for which this equals $$H_c$$ (**Silsbee's rule**):

$$I_c = 2\pi R\,H_c(T).$$

## Type I and Type II

**Type I** (pure metals: Hg, Pb, Sn, Al): a single critical field $$B_c$$. Below it, the Meissner state; above it, normal metal.

**Type II** (alloys, Nb, high-$$T_c$$ compounds): two critical fields, $$B_{c1} < B_{c2}$$.

- $$B < B_{c1}$$: complete Meissner state.
- $$B_{c1} < B < B_{c2}$$: the **mixed state**. Magnetic flux penetrates in quantised tubes called **vortices** (fluxoids); inside each is a normal core, surrounded by circulating supercurrent.
- $$B > B_{c2}$$: normal.

Each vortex carries one flux quantum

$$\Phi_0 = \frac{h}{2e} = 2.07\times10^{-15}\ \text{Wb} \quad(= 2\times10^{-7}\ \text{G cm}^2).$$

The factor $$2e$$ reflects that the charge carriers are electron **pairs**. Type II materials can carry large currents at high fields, so superconducting magnets (MRI, accelerators) use them. The two types are distinguished by the ratio of the penetration depth $$\lambda$$ to the coherence length $$\xi$$:

$$\kappa = \frac\lambda\xi < \frac1{\sqrt2}\ \text{(Type I)}, \qquad \kappa > \frac1{\sqrt2}\ \text{(Type II)}.$$

![Phase diagrams of Type I and Type II superconductors in the (T, B) plane](/assets/images/cmp/type-phase-diagram.svg)

At $$B_{c1}$$ the first vortex enters, so $$B_{c1}\,\pi\lambda^2 \approx \Phi_0$$. At $$B_{c2}$$ the cores overlap, and each vortex occupies an area $$2\pi\xi^2$$: $$B_{c2}\cdot2\pi\xi^2 = \Phi_0$$. This gives

$$\lambda = \sqrt{\frac{\Phi_0}{\pi B_{c1}}}, \qquad \xi = \sqrt{\frac{\Phi_0}{2\pi B_{c2}}}.$$

## Isotope effect

For different isotopes of one element, $$T_c$$ varies with the ion mass $$M$$:

$$T_c \propto \frac1{\sqrt M}.$$

This showed that lattice vibrations, not only electrons, take part: the pairing is mediated by phonons.

## Thermodynamics

The magnetic Gibbs free energy per unit volume for a superconductor with magnetisation $$m$$ in applied field $$B_a$$ satisfies

$$dG = -S\,dT + V\,dP - m\,dB_a.$$

At fixed $$T$$ and $$P$$, $$dG = -m\,dB_a$$. In the Meissner state $$B_\text{in} = 0 = B_a + B_\text{ind}$$ and $$B_\text{ind} = \mu_0m$$ (per volume), so $$m = -B_a/\mu_0$$ and

$$dG_s = \frac{B_a}{\mu_0}dB_a \;\Longrightarrow\; \boxed{\;G_s(B) = G_s(0) + \frac{B^2}{2\mu_0}\;}$$

The normal state is non-magnetic, so $$G_n(B) = G_n(0)$$. At the critical field the two phases coexist: $$G_s(B_c) = G_n(B_c)$$, hence

$$G_n(0) - G_s(0) = \frac{B_c^2}{2\mu_0}.$$

The right side is the **condensation energy** per unit volume: the superconducting state is lower in free energy at zero field by $$B_c^2/2\mu_0$$.

### Entropy and specific heat

From $$S = -\partial G/\partial T$$ and $$B_c = B_c(0)(1 - T^2/T_c^2)$$:

$$S_n - S_s = -\frac{B_c}{\mu_0}\frac{dB_c}{dT} = \frac{2B_c(0)^2}{\mu_0T_c}\,\frac{T}{T_c}\left(1 - \frac{T^2}{T_c^2}\right) > 0.$$

The superconducting state has *lower* entropy, so it is more ordered. The difference vanishes at $$T = 0$$ (third law) and at $$T_c$$ (continuous transition, no latent heat in zero field: a second-order transition).

Differentiating, with $$C = T\,dS/dT$$,

$$C_n - C_s = \frac{2B_c(0)^2}{\mu_0T_c}\left(\frac T{T_c}\right)\left(1 - \frac{3T^2}{T_c^2}\right).$$

At $$T = T_c$$ the specific heat jumps by

$$\boxed{\;C_s - C_n\Big\vert _{T_c} = \frac{4B_c(0)^2}{\mu_0T_c}\;}$$

The jump is characteristic of a second-order phase transition, and it measures the energy gap, discussed in the section on [BCS theory](../bcs-josephson/).

![Entropy difference and specific heat difference between normal and superconducting states](/assets/images/cmp/sc-thermo.svg)

**Demo:** *Phase boundary $$B_c(T)$$ and the free energy of the two phases; the specific-heat jump at $$T_c$$* (in preparation)

## Going deeper

*To be written: the thermodynamic critical field and the intermediate state; the surface energy and the sign of the interface between normal and superconducting regions; flux pinning and critical currents in Type II; high-temperature superconductors.*

## Exercises

1. Tin has $$T_c = 3.7$$ K and $$B_c(0) = 0.0306$$ T. Find $$B_c$$ at 2 K. *(NET)* (A) 0.0126 T (B) 0.0612 T (C) 0.0216 T (D) 0.0012 T
2. Find the critical current that can flow through an aluminium wire of diameter 1 mm at low temperature, given $$H_c = 7.9\times10^3$$ A/m. *(NET)* (A) 14.9 A (B) 12.4 A (C) 24.9 A (D) 31.2 A
3. $$T_c = 4.185$$ K for $${}^{199.5}$$Hg. Find $$T_c$$ for $${}^{203.4}$$Hg. *(NET)* (A) 3.145 K (B) 5.145 K (C) 6.145 K (D) 4.145 K
4. A flux quantum is $$2\times10^{-7}\ \text{G cm}^2$$. A Type II superconductor first admits flux at $$B_{c1} = (2/\pi)\times10^5$$ G. Find $$\lambda$$. If $$B_{c2} = (8/\pi)\times10^5$$ G, find $$\xi$$. *(NET)*
5. Compute $$C_s - C_n$$ at $$T_c$$ for aluminium: $$B_c(0) = 0.0105$$ T, $$T_c = 1.18$$ K. *(NET)*
6. Find the wavelength of a photon that can break a Cooper pair in a superconductor with $$T_c = 1.2$$ K, using $$2\Delta(0) = 3.5\,k_BT_c$$. *(NET)*
7. Lead has $$T_c = 7.18$$ K and $$H_c(0) = 6.5\times10^4$$ A/m. Find the critical current density in a wire of diameter 1 mm at 4.2 K. *(NET)*

<details markdown="1"><summary>Answers</summary>

1. $$B_c = 0.0306\left[1 - (2/3.7)^2\right] = 0.0306\times0.708 = 0.0217$$ T. **(C)**
2. $$I_c = 2\pi RH_c = 2\pi(0.5\times10^{-3})(7.9\times10^3) = 24.8$$ A. **(C)**
3. $$T_c \propto M^{-1/2}$$, so $$T_c' = 4.185\sqrt{199.5/203.4} = 4.185\times0.990 = 4.145$$ K. **(D)**
4. $$\lambda = \sqrt{\Phi_0/\pi B_{c1}} = \sqrt{2\times10^{-7}/(2\times10^5)} = 10^{-6}$$ cm $$= 100$$ Å. $$\xi = \sqrt{\Phi_0/2\pi B_{c2}} = \sqrt{2\times10^{-7}/(1.6\times10^6)} = 3.5\times10^{-7}$$ cm $$\approx 35$$ Å. This is closest to the 20 Å option among the usual choices (20, 200, 628, 2000 Å).
5. $$C_s - C_n = \dfrac{4B_c(0)^2}{\mu_0T_c} = \dfrac{4(0.0105)^2}{4\pi\times10^{-7}\times1.18} = 297\ \text{J/m}^3\text{K}$$.
6. $$\lambda = \dfrac{hc}{2\Delta} = \dfrac{(6.62\times10^{-34})(3\times10^8)}{3.5(1.38\times10^{-23})(1.2)} = 3.4\times10^{-3}$$ m.
7. $$H_c(4.2) = 6.5\times10^4[1 - (4.2/7.18)^2] = 4.28\times10^4$$ A/m. $$J_c = I_c/\pi R^2 = 2H_c/R = 2(4.28\times10^4)/(5\times10^{-4}) = 1.71\times10^8$$ A/m².

</details>
