---
title: The p–n junction
layout: course-section
---

A p–n junction is a single crystal doped p-type on one side and n-type on the other. It conducts easily in one direction and hardly at all in the other, and it is the building block of diodes, transistors, LEDs and solar cells.

## Formation and built-in potential

When the two sides are joined, electrons diffuse from the n side (high $$n$$) into the p side, and holes diffuse the other way. They leave behind fixed, ionised impurities: positive donors on the n side, negative acceptors on the p side. This region, almost empty of mobile carriers, is the **depletion region**. The charge produces an electric field pointing from n to p that opposes further diffusion.

![A p–n junction: charge density, electric field, potential and band bending](/assets/images/cmp/pn-junction.svg)

Equilibrium is reached when drift and diffusion currents cancel and the Fermi level is flat across the junction. The bands bend by the **built-in potential**

$$\boxed{\;V_{bi} = \frac{k_BT}{e}\ln\frac{N_aN_d}{n_i^2}\;}$$

For Si with $$N_a = N_d = 10^{16}\ \text{cm}^{-3}$$ this is about 0.7 V.

## Depletion width

Treat the depletion region as sharply bounded: it extends a distance $$x_n$$ into the n side and $$x_p$$ into the p side. Charge neutrality requires

$$N_dx_n = N_ax_p.$$

Solving Poisson's equation $$d^2V/dx^2 = -\rho/\varepsilon$$ with the potential difference $$V_{bi} - V$$ across the junction (where $$V$$ is the applied forward bias) gives the total width

$$W = x_n + x_p = \sqrt{\frac{2\varepsilon}{e}\left(\frac1{N_a} + \frac1{N_d}\right)(V_{bi} - V)}.$$

The depletion region extends mostly into the lightly doped side. Forward bias ($$V > 0$$) shrinks it; reverse bias ($$V < 0$$) widens it. The maximum field is $$E_\text{max} = eN_dx_n/\varepsilon$$.

The depletion layer acts as a capacitor, with capacitance per unit area $$C = \varepsilon/W$$, which falls as the reverse bias grows. This voltage-dependent capacitance is used in varactor diodes.

## The ideal diode equation

Under **forward bias** the barrier drops to $$V_{bi} - V$$, so diffusion of majority carriers across the junction increases exponentially: electrons injected into the p side become minority carriers there, and decay by recombination over the diffusion length $$L_n$$. The same happens for holes in the n side. Under **reverse bias** the barrier grows, and only the small flow of thermally generated minority carriers remains.

Solving the diffusion equation for the excess minority carriers gives the Shockley diode equation:

$$\boxed{\;I = I_0\left(e^{eV/k_BT} - 1\right)\;}$$

with the saturation current

$$I_0 = eA\,n_i^2\left(\frac{D_p}{L_pN_d} + \frac{D_n}{L_nN_a}\right).$$

For $$V \gg k_BT/e$$ the current grows as $$e^{eV/k_BT}$$; for large reverse bias it saturates at $$-I_0$$. Since $$I_0 \propto n_i^2 \propto e^{-E_g/k_BT}$$, wide-gap materials have much lower leakage.

**Breakdown.** At a large enough reverse voltage the current rises sharply. In heavily doped junctions this is **Zener breakdown** (tunnelling of valence electrons into the conduction band across the thin barrier). In lightly doped ones it is **avalanche breakdown** (carriers accelerated in the field create more electron–hole pairs by impact ionisation).

## Devices

**Rectifier.** A diode passes current in one direction only, converting ac to dc.

**Light-emitting diode (LED).** Under forward bias electrons and holes are injected into the junction region and recombine. In a direct-gap material each recombination emits a photon of energy $$\approx E_g$$. The colour is set by the gap.

**Solar cell and photodiode.** A photon with $$\hbar\omega > E_g$$ creates an electron–hole pair in or near the depletion region. The built-in field sweeps the electron to the n side and the hole to the p side, producing a photocurrent in the reverse direction. With a load, the cell delivers power. The open-circuit voltage is below $$V_{bi}$$, and the Shockley–Queisser analysis shows that the best single-junction efficiency is about 33%, for $$E_g \approx 1.3$$ eV.

**Bipolar junction transistor (BJT).** Two junctions back to back (n–p–n or p–n–p). A small current into the thin, lightly doped **base** controls a much larger current from **emitter** to **collector**. In the active mode the emitter–base junction is forward biased and the base–collector junction reverse biased. The current gain is $$\beta = I_C/I_B \gg 1$$, and the transistor works as an amplifier or switch.

**Field-effect transistor (FET/MOSFET).** A gate voltage across a thin insulator induces a conducting channel between source and drain by changing the carrier density at the surface. The current is controlled by an electric field, with almost no gate current.

**Demo:** *Band diagram, charge and field of a p–n junction for chosen doping and bias; the I–V curve of the diode* (in preparation)

## Going deeper

*To be written: the depletion approximation and its limits; generation–recombination current in the space-charge region and the ideality factor; high-injection effects; heterojunctions and quantum wells; the Schottky barrier and metal–semiconductor contacts.*

## Exercises

1. A p–n junction has $$N_a = 10^{17}$$ and $$N_d = 10^{15}\ \text{cm}^{-3}$$ in silicon with $$n_i = 1.5\times10^{10}\ \text{cm}^{-3}$$. Find the built-in potential at 300 K.
2. In the junction of Exercise 1, which side holds most of the depletion region?
3. A diode has $$I_0 = 10^{-12}$$ A. Find the current at forward bias 0.6 V at 300 K. *(GATE-type)*
4. Why does a silicon solar cell absorb light that a silicon LED cannot efficiently emit?
5. In a BJT, why must the base be thin and lightly doped?

<details markdown="1"><summary>Answers</summary>

1. $$V_{bi} = 0.0259\ln\!\big(10^{17}\times10^{15}/(1.5\times10^{10})^2\big) = 0.0259\ln(4.4\times10^{11}) = 0.0259\times26.8 = 0.69$$ V.
2. The lightly doped side, the n side ($$N_d = 10^{15}$$), since $$N_dx_n = N_ax_p$$ gives $$x_n = 100\,x_p$$.
3. $$I = 10^{-12}\,(e^{0.6/0.0259} - 1) = 10^{-12}\times1.2\times10^{10} = 1.2\times10^{-2}$$ A, about 12 mA.
4. Absorption can proceed with the help of a phonon, which only needs to happen once and which light intensity compensates for. Emission, however, competes with fast non-radiative recombination, so in an indirect-gap material most excited pairs lose their energy as heat.
5. So that most injected carriers reach the collector before recombining (a thin base, shorter than the diffusion length) and so that the emitter current is carried mostly by carriers injected into the base rather than the reverse (base doping much below emitter doping), giving a large gain.

</details>
