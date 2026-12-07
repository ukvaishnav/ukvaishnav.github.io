---
title: Doped semiconductors
layout: course-section
---

Adding a tiny fraction of impurity atoms (parts per million) changes a semiconductor's conductivity by orders of magnitude. This controlled **doping** is the basis of all semiconductor devices.

## Donors and acceptors

**n-type.** Replace a few silicon atoms (valence 4) by phosphorus or arsenic (valence 5). Four electrons bond with the neighbours; the fifth is loosely bound to the impurity ion. It orbits the ion like an electron in a hydrogen atom, but inside a dielectric with relative permittivity $$\varepsilon_r$$ and with effective mass $$m_e^*$$:

$$E_d = \frac{13.6\ \text{eV}}{\varepsilon_r^2}\,\frac{m_e^*}{m}.$$

For Si ($$\varepsilon_r \approx 12$$, $$m_e^*/m\approx 0.3$$) this gives about 0.03 eV, much less than $$E_g$$. The donor level sits just below the conduction band, $$E_c - E_d$$, and at room temperature almost every donor is ionised, giving one conduction electron each. The impurity is a **donor**.

**p-type.** Replace Si by boron or aluminium (valence 3). One bond is missing, and an electron from the valence band can fill it at small cost. The acceptor level lies just above the valence band, and the result is a mobile hole. The impurity is an **acceptor**.

![Band diagrams of n-type and p-type semiconductors with donor and acceptor levels](/assets/images/cmp/donor-acceptor.svg)

## Carrier concentrations

Let $$N_d$$ and $$N_a$$ be the donor and acceptor densities. Charge neutrality requires

$$n + N_a^- = p + N_d^+.$$

Combined with the mass-action law $$np = n_i^2$$ (see [intrinsic semiconductors](../intrinsic/)), and with full ionisation, for $$N_d \gg N_a$$:

$$n = \frac{N_d - N_a}{2} + \sqrt{\left(\frac{N_d - N_a}{2}\right)^2 + n_i^2}.$$

Two limits:

- **Extrinsic**, $$N_d - N_a \gg n_i$$: $$n \approx N_d - N_a$$, and $$p = n_i^2/n$$. Electrons are the **majority** carriers and holes the **minority**.
- **Intrinsic**, $$N_d - N_a \ll n_i$$ (very high $$T$$): $$n \approx p \approx n_i$$.

### The Fermi level moves

In the non-degenerate regime $$n = N_ce^{-(E_c-\mu)/k_BT}$$, so

$$\mu = E_c - k_BT\ln\frac{N_c}{n}.$$

For n-type material, $$\mu$$ lies above the intrinsic level and rises toward $$E_c$$ with $$N_d$$. For p-type it lies below and moves toward $$E_v$$.

### Temperature dependence

Carrier density in an n-type sample passes through three regions as $$T$$ rises:

1. **Freeze-out** (low $$T$$): donors not yet ionised; $$n \propto e^{-E_d/2k_BT}$$.
2. **Extrinsic / saturation** (intermediate $$T$$): all donors ionised, $$n \approx N_d$$, constant. This is where devices work.
3. **Intrinsic** (high $$T$$): $$n_i$$ exceeds $$N_d$$, and $$n \approx n_i \propto e^{-E_g/2k_BT}$$.

The mobility also depends on $$T$$: ionised-impurity scattering dominates at low $$T$$ (mobility rises as $$T^{3/2}$$) and phonon scattering at high $$T$$ (mobility falls as $$T^{-3/2}$$).

## Mobility and conductivity

In a field $$E$$ the drift velocity is $$v_d = \mu E$$, where the **mobility** is

$$\mu_e = \frac{e\tau_e}{m_e^*}, \qquad \mu_h = \frac{e\tau_h}{m_h^*}.$$

The conductivity is the sum of both carriers:

$$\sigma = e\,(n\mu_e + p\mu_h).$$

For an n-type sample $$\sigma \approx eN_d\mu_e$$.

## Hall effect in semiconductors

With both carriers present, the [Hall coefficient](../hall-effect/) becomes

$$R_H = \frac{p\mu_h^2 - n\mu_e^2}{e\,(p\mu_h + n\mu_e)^2}.$$

For a single carrier it reduces to $$R_H = \mp 1/ne$$, and the sign tells whether the material is n-type (negative) or p-type (positive). Combining $$R_H$$ with the conductivity gives both the density and the mobility: $$\mu = \sigma\vert R_H\vert $$.

## Diffusion and the Einstein relation

Where carrier density varies in space, particles also diffuse. The current densities are

$$J_n = en\mu_eE + eD_n\frac{dn}{dx}, \qquad J_p = ep\mu_hE - eD_p\frac{dp}{dx}.$$

In equilibrium the net current vanishes. Using the Boltzmann distribution to relate $$n(x)$$ to the potential gives the **Einstein relation**:

$$\boxed{\;\frac{D}{\mu} = \frac{k_BT}{e}\;}$$

At room temperature $$k_BT/e = 0.026$$ V. The diffusion lengths are $$L = \sqrt{D\tau}$$, with $$\tau$$ the carrier lifetime. Minority carriers injected into a region die out after a distance $$L$$ by recombination.

**Demo:** *Carrier density versus temperature for a doped sample: freeze-out, saturation and intrinsic regions, with the Fermi level shown in the gap* (in preparation)

## Going deeper

*To be written: compensation; the impurity band and metal–insulator transition at high doping (Mott criterion); degenerate semiconductors; generation, recombination and the continuity equation; Shockley–Read–Hall and Auger processes.*

## Exercises

1. A silicon sample is doped with $$10^{16}\ \text{cm}^{-3}$$ donors. With $$n_i = 1.5\times10^{10}\ \text{cm}^{-3}$$, find $$n$$ and $$p$$ at room temperature.
2. Estimate the donor binding energy in germanium with $$\varepsilon_r = 16$$ and $$m_e^* = 0.12\,m$$. *(NET-type)*
3. In a p-type semiconductor the Hall coefficient is $$+2\times10^{-3}\ \text{m}^3/\text{C}$$. Find the hole density.
4. A semiconductor has electron mobility $$0.14\ \text{m}^2/\text{Vs}$$. Find the diffusion constant at 300 K. *(GATE-type)*

<details markdown="1"><summary>Answers</summary>

1. $$n \approx N_d = 10^{16}\ \text{cm}^{-3}$$ and $$p = n_i^2/n = (1.5\times10^{10})^2/10^{16} = 2.25\times10^{4}\ \text{cm}^{-3}$$.
2. $$E_d = 13.6\times 0.12/16^2 = 6.4\times10^{-3}$$ eV, about 6 meV.
3. $$p = 1/(eR_H) = 1/(1.6\times10^{-19}\times2\times10^{-3}) = 3.1\times10^{21}\ \text{m}^{-3}$$.
4. $$D = \mu k_BT/e = 0.14\times0.0259 = 3.6\times10^{-3}\ \text{m}^2/\text{s}$$.

</details>
