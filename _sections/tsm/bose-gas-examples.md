---
title: "Worked examples: the ideal Bose gas"
layout: course-section
---

These examples apply the chapter to trapped atoms, radiation and solids. Try each one before reading the solution.

## 1. Bose–Einstein condensation in a harmonic trap

*$N$ spinless bosons are held in an isotropic harmonic trap of frequency $\omega$. Find $T_c$ and the condensate fraction below it. Evaluate $T_c$ for $N = 10^6$ and $\omega = 2\pi \times 100$ Hz.*

Measure energies from the ground state: $\varepsilon = \hbar\omega(n_x + n_y + n_z)$. As found for fermions in a trap, the number of states below $\varepsilon$ is $\frac16(\varepsilon/\hbar\omega)^3$, so

$$
g(\varepsilon) = \frac{\varepsilon^2}{2(\hbar\omega)^3} .
$$

This vanishes at $\varepsilon = 0$ fast enough for condensation ($\alpha = 3 > 1$). The number of excited particles is

$$
N_{\text{ex}} = \int_0^\infty\frac{g(\varepsilon)\,d\varepsilon}{z^{-1}e^{\beta\varepsilon} - 1} = \left(\frac{k_BT}{\hbar\omega}\right)^3\frac{1}{2}\Gamma(3)g_3(z) = \left(\frac{k_BT}{\hbar\omega}\right)^3g_3(z),
$$

which is largest at $z = 1$, where $g_3(1) = \zeta(3) = 1.202$. Condensation begins when this equals $N$:

$$
k_BT_c = \hbar\omega\left(\frac{N}{\zeta(3)}\right)^{1/3} = 0.94\,\hbar\omega N^{1/3}, \qquad
\frac{N_0}{N} = 1 - \left(\frac{T}{T_c}\right)^3 .
$$

The condensate grows faster below $T_c$ than in a box ($T^3$ instead of $T^{3/2}$), because the trap's density of states rises faster. With $\hbar\omega/k_B = 4.8$ nK and $N^{1/3} = 100$, $T_c \approx 450$ nK. In an anisotropic trap, $\omega$ is replaced by the geometric mean $(\omega_x\omega_y\omega_z)^{1/3}$.

Note that $T_c$ is about 100 times the level spacing $\hbar\omega/k_B$. Condensation is not the trivial freezing of particles into the ground state when $k_BT$ falls below the spacing; it happens when there are still very many thermally accessible states, because those states are saturated.

## 2. A trap rescues condensation in 2D

*Repeat for a two-dimensional isotropic harmonic trap.*

Now the states below $\varepsilon$ number $\frac12(\varepsilon/\hbar\omega)^2$, so $g(\varepsilon) = \varepsilon/(\hbar\omega)^2$ and

$$
N_{\text{ex}} = \left(\frac{k_BT}{\hbar\omega}\right)^2g_2(z) \le \left(\frac{k_BT}{\hbar\omega}\right)^2\zeta(2), \qquad \zeta(2) = \frac{\pi^2}{6} .
$$

This is finite, so there is condensation, at

$$
k_BT_c = \hbar\omega\sqrt{\frac{6N}{\pi^2}} \approx 0.78\,\hbar\omega\sqrt N .
$$

In a 2D **box**, $g$ is constant, $N_{\text{ex}} \propto g_1(z) = -\ln(1 - z)$ is unbounded, and there is no condensation. The trap changes the density of states from $\varepsilon^0$ to $\varepsilon^1$, and that is enough.

## 3. Why helium gas does not condense

*At what temperature would helium-4 gas at a pressure of 1 atm undergo Bose–Einstein condensation, if it stayed an ideal gas?*

Condensation needs $n\lambda_T^3 = 2.612$, with $n = P/k_BT$ for the gas. So

$$
\frac{P}{k_BT}\left(\frac{h^2}{2\pi mk_BT}\right)^{3/2} = 2.612
\qquad\Longrightarrow\qquad
T^{5/2} = \frac{P}{2.612\,k_B}\left(\frac{h^2}{2\pi mk_B}\right)^{3/2} .
$$

For $^4$He at $P = 1.01 \times 10^5$ Pa this gives $T \approx 1.3$ K. But helium liquefies at 4.2 K at this pressure: the attraction between atoms takes over long before the gas is dense enough to condense. This is the general situation. Every real gas becomes a liquid or solid at temperatures far above its ideal-gas $T_c$, which is why condensation in dilute gases needed the special tricks (magnetic traps, laser and evaporative cooling) that keep atoms as a metastable gas at densities around $10^{20}$ m$^{-3}$, a hundred thousand times less than air.

## 4. Radiation from a furnace

*A furnace at 1500 K has a small window of area 1 cm$^2$. How much power escapes as radiation, and at what wavelength is its spectrum brightest?*

The window radiates like a black body:

$$
P = \sigma T^4A = (5.67 \times 10^{-8})(1500)^4(10^{-4}) \approx 29\ \text{W} .
$$

The peak is at $\lambda_{\max} = 2.898 \times 10^{-3}/1500 \approx 1.9\ \mu$m, in the infrared. Only a small fraction of the power is visible, which is why the furnace glows a dull orange-red.

## 5. Photons in the universe

*The cosmic microwave background has $T = 2.725$ K, and the average density of ordinary matter (protons and neutrons) in the universe is about 0.25 per m$^3$. Find the number of photons per nucleon, and compare the energy densities of the radiation and of the matter.*

The photon density is $2.03 \times 10^7\,T^3$ m$^{-3}$ $= 4.1 \times 10^8$ m$^{-3}$, so there are about $1.6 \times 10^9$ photons for every nucleon. The radiation energy density is $aT^4 = 4.2 \times 10^{-14}$ J/m$^3$. The rest energy of the matter is $0.25 \times m_pc^2 = 3.8 \times 10^{-11}$ J/m$^3$, about a thousand times more. Since the radiation energy density falls as $T^4 \propto a^{-4}$ while that of matter falls as $a^{-3}$, with $a$ the size of the universe, radiation dominated when the universe was more than about a thousand times smaller (about 3000 times, once dark matter is included).

## 6. Three heat capacities at 1 K

*Compare the heat capacities of 1 cm$^3$ of copper at 1 K from (a) the lattice, (b) the conduction electrons, and (c) the black-body radiation that would fill the same volume.*

1 cm$^3$ of copper is 0.141 mol.

- (a) Phonons, Debye law with $\theta_D = 343$ K: $C = 234 \times 8.314 \times 0.141 \times (1/343)^3 \approx 7 \times 10^{-6}$ J/K.
- (b) Electrons, $\gamma T$ with $\gamma = 0.695$ mJ mol$^{-1}$ K$^{-2}$: $C \approx 1.0 \times 10^{-4}$ J/K, about 14 times the lattice.
- (c) Radiation, $C = 4aVT^3 = 4 \times 7.57 \times 10^{-16} \times 10^{-6} \approx 3 \times 10^{-21}$ J/K.

Phonons and photons both follow a $T^3$ law, but the photon heat capacity is smaller by about $10^{15}$. The difference comes mainly from the speeds: the density of modes is $\propto 1/c^3$, and $(c/c_s)^3 \approx (10^5)^3$. Light is so fast that very few photon modes have frequencies below $k_BT/\hbar$.

## Exercises

1. In example 1, find the energy and heat capacity of the trapped gas below $T_c$, and show that $C$ jumps discontinuously at $T_c$ (unlike in a box). The jump is about $6.6\,Nk_B$.
2. Show that in a 3D box the condensate fraction at $T = T_c/2$ is about 65%, and in a 3D harmonic trap it is about 88%.
3. Find $T_c$ for a gas of bosons with dispersion $\varepsilon = c\hbar k$ (but conserved number) in a 3D box, in terms of $n$ and $c$.
4. Estimate the number of thermal photons in your room, and compare it with the number of air molecules.

<details markdown="1">
<summary>Answers</summary>

1. $U = \int\varepsilon g\bar n\,d\varepsilon = 3k_BT(k_BT/\hbar\omega)^3g_4(z)$. Below $T_c$, $z = 1$: $U = 3\zeta(4)/\zeta(3)\,Nk_BT(T/T_c)^3$ and $C = 12\frac{\zeta(4)}{\zeta(3)}Nk_B(T/T_c)^3 = 10.8\,Nk_B$ at $T_c$. Just above $T_c$, $C = Nk_B[12g_4/g_3 - 9g_3/g_2]$, which at $z = 1$ is $Nk_B[10.8 - 9\zeta(3)/\zeta(2)] = 4.2\,Nk_B$. In a trap $g_2(1) = \zeta(2)$ is finite, so the second term does not vanish and $C$ jumps by $6.6\,Nk_B$.
2. Box: $1 - 0.5^{3/2} = 0.65$. Trap: $1 - 0.5^3 = 0.875$.
3. $g(\varepsilon) = V\varepsilon^2/2\pi^2\hbar^3c^3$, so $N_{\text{ex}} \le \frac{V}{\pi^2}\left(\frac{k_BT}{\hbar c}\right)^3\zeta(3)$. Then $k_BT_c = \hbar c\left(\pi^2n/\zeta(3)\right)^{1/3}$.
4. For a room of 50 m$^3$ at 300 K, $N_{\text{photons}} \approx 2.03 \times 10^7 \times 2.7 \times 10^7 \times 50 \approx 3 \times 10^{16}$. Air has about $2.5 \times 10^{25}$ molecules/m$^3$, so about $10^{27}$ molecules: a billion times more.

</details>
