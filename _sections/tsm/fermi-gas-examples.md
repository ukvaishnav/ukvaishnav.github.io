---
title: "Worked examples: the ideal Fermi gas"
layout: course-section
---

These examples apply the results of the chapter to electrons in metals, to compact stars and to cold atoms. Try each one before reading the solution.

## 1. Free electrons in sodium

*Sodium has density $0.97$ g/cm$^3$, atomic mass 23.0 and one conduction electron per atom. Find $n$, $k_F$, $\varepsilon_F$, $T_F$, $v_F$ and the Fermi wavelength.*

The number of atoms per unit volume is $n = \rho/m_{\text{atom}} = 970/(23.0 \times 1.66 \times 10^{-27}) = 2.54 \times 10^{28}$ m$^{-3}$, and this is also the electron density. Then

$$
k_F = (3\pi^2n)^{1/3} = 9.1 \times 10^9\ \text{m}^{-1}, \qquad
\varepsilon_F = \frac{\hbar^2k_F^2}{2m_e} = 5.0 \times 10^{-19}\ \text{J} = 3.15\ \text{eV},
$$

$$
T_F = 3.7 \times 10^4\ \text{K}, \qquad v_F = \frac{\hbar k_F}{m_e} = 1.05 \times 10^6\ \text{m/s}, \qquad \lambda_F = \frac{2\pi}{k_F} = 0.69\ \text{nm} .
$$

The Fermi wavelength is about twice the distance between atoms ($n^{-1/3} = 0.34$ nm), and the Fermi velocity is about 0.4% of the speed of light. Even at the melting point of sodium (371 K), $T/T_F = 0.01$.

## 2. How many electrons are excited?

*Estimate the fraction of conduction electrons in copper with energy above $\varepsilon_F$ at room temperature.*

The number above $\varepsilon_F$ is $\int_{\varepsilon_F}^\infty g\bar n\,d\varepsilon$. For $T \ll T_F$, take $g \approx g(\varepsilon_F)$ and $\mu \approx \varepsilon_F$; then with $x = \beta(\varepsilon - \varepsilon_F)$,

$$
N_{\text{above}} \approx g(\varepsilon_F)k_BT\int_0^\infty\frac{dx}{e^x + 1} = g(\varepsilon_F)k_BT\ln2 .
$$

With $g(\varepsilon_F) = 3N/2\varepsilon_F$, the fraction is $\frac32\ln2\cdot T/T_F \approx 1.04\,T/T_F$. For copper at 300 K ($T_F = 8.2 \times 10^4$ K), this is about **0.4%**.

## 3. Electrons and phonons in copper

*The measured low-temperature heat capacity of copper is $C = \gamma T + AT^3$ with $\gamma = 0.695$ mJ mol$^{-1}$ K$^{-2}$, and the Debye temperature is 343 K. Compare $\gamma$ with the free-electron value, and find the temperature below which the electrons dominate.*

The free-electron value is $\gamma = \frac{\pi^2}{2}R/T_F = \frac{\pi^2}{2}(8.314)/(8.2 \times 10^4) = 0.50$ mJ mol$^{-1}$ K$^{-2}$, so $m^{\ast}/m = 0.695/0.50 \approx 1.4$. The Debye law gives $A = 12\pi^4R/5\theta_D^3 = 0.048$ mJ mol$^{-1}$ K$^{-4}$. The two terms are equal at

$$
T^{\ast} = \sqrt{\gamma/A} \approx 3.8\ \text{K} .
$$

At room temperature the electrons add $\gamma T \approx 0.2$ J mol$^{-1}$ K$^{-1}$, under 1% of $3R = 24.9$ J mol$^{-1}$ K$^{-1}$.

## 4. The ultra-relativistic Fermi gas

*Find the Fermi energy, the ground-state energy and the pressure of a gas of fermions with $\varepsilon = c\hbar k$ (for example, electrons with $\varepsilon_F \gg m_ec^2$).*

The counting of states in $\mathbf k$-space is unchanged: $N = g_sVk_F^3/6\pi^2$. So

$$
\varepsilon_F = \hbar ck_F = \hbar c\left(\frac{6\pi^2n}{g_s}\right)^{1/3} .
$$

Now $g(\varepsilon) \propto \varepsilon^2$, normalised as $g = 3N\varepsilon^2/\varepsilon_F^3$, and

$$
U_0 = \int_0^{\varepsilon_F}\varepsilon g\,d\varepsilon = \frac34N\varepsilon_F, \qquad P_0 = \frac13\frac{U_0}{V} = \frac14n\varepsilon_F \propto n^{4/3},
$$

using $PV = \frac13U$ for $\varepsilon \propto k$. Compared with the non-relativistic $P_0 \propto n^{5/3}$, the pressure rises more slowly with density. This softening is the key to the next example.

## 5. White dwarfs and the Chandrasekhar mass

*A white dwarf is a star of mass $M \sim M_\odot$ that has exhausted its nuclear fuel. It is supported by the degeneracy pressure of its electrons, with about one electron for every two nucleons. Treat it as a uniform sphere of radius $R$ and estimate $R$.*

The star contains $N_e = M/2m_p$ electrons. Their kinetic energy, if non-relativistic, is $\frac35N_e\varepsilon_F$ with $\varepsilon_F = \frac{\hbar^2}{2m_e}(3\pi^2N_e/V)^{2/3}$ and $V = \frac43\pi R^3$. The gravitational energy of a uniform sphere is $-\frac35GM^2/R$. So

$$
E(R) = \frac{a}{R^2} - \frac bR, \qquad a = \frac35N_e\frac{\hbar^2}{2m_e}\left(\frac{9\pi N_e}{4}\right)^{2/3}, \qquad b = \frac35GM^2 .
$$

The minimum is at $R = 2a/b$. Since $a \propto N_e^{5/3} \propto M^{5/3}$ and $b \propto M^2$,

$$
R \propto M^{-1/3} :
$$

**a heavier white dwarf is smaller**. For $M = M_\odot$ the numbers give $R \approx 7000$ km, about the size of the Earth, and a mean density of about $10^9$ kg/m$^3$. Sirius B, with $M \approx M_\odot$ and $R \approx 6000$ km, fits this estimate well.

Check the assumptions. At this density, $\varepsilon_F \approx 0.2$ MeV, so $T_F \approx 2 \times 10^9$ K, far above the interior temperature of about $10^7$ K: the electrons are indeed degenerate. But $\varepsilon_F$ is not small compared with $m_ec^2 = 0.51$ MeV, and it grows with $M$.

For a heavier star the electrons become ultra-relativistic. Then (example 4) $\varepsilon_F = \hbar ck_F$, and the kinetic energy is $\frac34N_e\hbar c(9\pi N_e/4)^{1/3}/R$: it now scales as $1/R$, **the same as gravity**. The energy is $E = (A - B)/R$ with $A \propto N_e^{4/3} \propto M^{4/3}$ and $B \propto M^2$. If $A > B$ the star expands until the electrons are no longer ultra-relativistic, and finds an equilibrium. If $B > A$, shrinking always lowers the energy, and nothing stops the collapse. The two balance at a critical mass

$$
M_{\text{crit}} \approx 3.7\,\frac{1}{(2m_p)^2}\left(\frac{\hbar c}{G}\right)^{3/2} \approx 1.7\,M_\odot
$$

in this uniform-density model. Chandrasekhar's calculation, with the true density profile, gives $1.44\,M_\odot$: the **Chandrasekhar limit**. No white dwarf heavier than this is found. Note the combination of constants: $\hbar$ (quantum mechanics), $c$ (relativity) and $G$ (gravity), with the proton mass setting the scale.

## 6. Neutron stars

*A neutron star has roughly nuclear density, $n \approx 0.16$ fm$^{-3}$. Estimate the Fermi energy of its neutrons and decide whether they are degenerate.*

With $g_s = 2$, $k_F = (3\pi^2n)^{1/3} = 1.7$ fm$^{-1}$, so $p_Fc = \hbar ck_F \approx 197\text{ MeV fm} \times 1.7\text{ fm}^{-1} \approx 330$ MeV. This is about a third of $m_nc^2 = 940$ MeV, so the neutrons are only mildly relativistic, and

$$
\varepsilon_F \approx \frac{(p_Fc)^2}{2m_nc^2} \approx 60\ \text{MeV}, \qquad T_F \approx 7 \times 10^{11}\ \text{K} .
$$

A neutron star cools below $10^9$ K within about a year of its formation, so its neutrons are deeply degenerate. (The strong interactions between neutrons are important for the details, but not for this conclusion.)

## 7. Fermions in a harmonic trap

*Experiments on cold atoms hold $N \approx 10^6$ fermionic atoms (say $^{40}$K, in a single spin state) in an isotropic harmonic trap of frequency $\omega = 2\pi \times 100$ Hz. Find the Fermi energy.*

The single-particle energies are $\hbar\omega(n_x + n_y + n_z)$, ignoring the zero-point energy. The number of states with energy below $\varepsilon$ is the number of non-negative integer triples with $n_x + n_y + n_z < \varepsilon/\hbar\omega$: for large $\varepsilon$, the volume of the corner of a cube, $\frac16(\varepsilon/\hbar\omega)^3$. So

$$
g(\varepsilon) = \frac{\varepsilon^2}{2(\hbar\omega)^3}, \qquad N = \frac16\left(\frac{\varepsilon_F}{\hbar\omega}\right)^3, \qquad \varepsilon_F = \hbar\omega(6N)^{1/3} .
$$

With $\hbar\omega/k_B = 4.8$ nK and $(6 \times 10^6)^{1/3} = 182$, $T_F \approx 0.9\ \mu$K. The cloud has a radius of about $\sqrt{2\varepsilon_F/m\omega^2} \approx 30\ \mu$m. Such gases were first cooled below $T_F$ in 1999, and today they reach $T \approx 0.1\,T_F$.

## Exercises

1. Calculate $\varepsilon_F$ and $T_F$ for the electrons in aluminium (three conduction electrons per atom, $n_{\text{atoms}} = 6.0 \times 10^{28}$ m$^{-3}$).
2. Show that for a 3D Fermi gas at $T = 0$, $\langle\varepsilon^2\rangle = \frac37\varepsilon_F^2$, and find the standard deviation of the single-particle energy.
3. In example 5, find how the Fermi energy of a non-relativistic white dwarf depends on its mass, and estimate the mass at which $\varepsilon_F \approx m_ec^2$.
4. Show that for the harmonic trap of example 7, $U_0 = \frac34N\varepsilon_F$.
5. A gas of $^3$He atoms at $T = 0$ has the density of the liquid, $1.6 \times 10^{28}$ m$^{-3}$. Find its degeneracy pressure, treating it as an ideal gas.

<details markdown="1">
<summary>Answers</summary>

1. $n = 1.8 \times 10^{29}$ m$^{-3}$, $\varepsilon_F = 11.7$ eV, $T_F = 1.36 \times 10^5$ K.
2. $\langle\varepsilon^2\rangle = \int_0^{\varepsilon_F}\varepsilon^{5/2}d\varepsilon\big/\int_0^{\varepsilon_F}\varepsilon^{1/2}d\varepsilon = \frac37\varepsilon_F^2$. With $\langle\varepsilon\rangle = \frac35\varepsilon_F$, $\sigma^2 = (\frac37 - \frac{9}{25})\varepsilon_F^2 = \frac{12}{175}\varepsilon_F^2$, so $\sigma \approx 0.26\,\varepsilon_F$.
3. $\varepsilon_F \propto (N_e/R^3)^{2/3} \propto (M \cdot M)^{2/3} = M^{4/3}$, using $R \propto M^{-1/3}$. From 0.19 MeV at $M_\odot$, $\varepsilon_F = 0.51$ MeV at $M \approx (0.51/0.19)^{3/4}M_\odot \approx 2M_\odot$; relativistic effects are already important well below this, consistent with a limit near $1.4\,M_\odot$.
4. $U_0 = \int_0^{\varepsilon_F}\varepsilon\cdot\frac{\varepsilon^2}{2(\hbar\omega)^3}d\varepsilon = \frac{\varepsilon_F^4}{8(\hbar\omega)^3} = \frac34N\varepsilon_F$.
5. $\varepsilon_F = k_B \times 4.9$ K $= 6.8 \times 10^{-23}$ J; $P_0 = \frac25n\varepsilon_F \approx 4 \times 10^5$ Pa, about 4 atmospheres. (Liquid helium-3 at low temperature is held together by attractive forces at a pressure near zero; the zero-point pressure is balanced by them.)

</details>
