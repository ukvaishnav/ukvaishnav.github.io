---
title: The Fermi gas at zero temperature
layout: course-section
---

The conduction electrons in a metal, the neutrons in a neutron star, the electrons in a white dwarf and the atoms of liquid helium-3 are all dense gases of fermions. In the previous chapter we saw that such a gas is quantum when $n\lambda_T^3 \gtrsim g_s$, and for electrons in a metal $n\lambda_T^3 \approx 7000$ at room temperature. So the natural place to start is the opposite extreme from the classical gas: the ideal Fermi gas at $T = 0$.

## Filling the states

At $T = 0$ the Fermi–Dirac distribution is a step:

$$
\bar n(\varepsilon) = \begin{cases} 1, & \varepsilon < \mu, \\ 0, & \varepsilon > \mu. \end{cases}
$$

The ground state of $N$ non-interacting fermions is found by putting them one at a time into the lowest single-particle state that is still empty, as electrons fill the shells of an atom. The energy of the last state filled is the **Fermi energy** $\varepsilon_F$, and it is the chemical potential at $T = 0$: adding one more particle costs exactly $\varepsilon_F$.

For free particles in a box the states are points in $\mathbf k$-space (see the section on the density of states). The filled states are those with $\hbar^2k^2/2m < \varepsilon_F$: all the points inside a sphere of radius $k_F$, the **Fermi sphere**. Its surface is the **Fermi surface**.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/fg-fermi-sphere.svg' | relative_url }}" alt="Two grids of points in k-space. Left: every point inside a circle of radius k_F is filled and every point outside is empty. Right: the same, except that a few points just inside the circle are empty and a few just outside are filled">
  <figcaption>A slice through the Fermi sphere. At $T = 0$ (left) every state with $k < k_F$ is filled. At a small temperature (right) the only change is near the surface: a few particles are promoted from just inside to just outside. The deep interior is untouched, because the states that a particle there could move to are already full.</figcaption>
</figure>

## The Fermi energy

The number of states inside the sphere must equal the number of particles. From the density of states,

$$
N = \Sigma(k_F) = g_s\frac{V}{(2\pi)^3}\cdot\frac{4\pi}{3}k_F^3 = \frac{g_sVk_F^3}{6\pi^2} .
$$

So the Fermi wave vector depends only on the density $n = N/V$:

$$
\boxed{\;k_F = \left(\frac{6\pi^2n}{g_s}\right)^{1/3}, \qquad
\varepsilon_F = \frac{\hbar^2k_F^2}{2m} = \frac{\hbar^2}{2m}\left(\frac{6\pi^2n}{g_s}\right)^{2/3} .\;}
$$

For electrons, $g_s = 2$ and $k_F = (3\pi^2n)^{1/3}$. It is useful to define the **Fermi momentum** $p_F = \hbar k_F$, the **Fermi velocity** $v_F = \hbar k_F/m$ and the **Fermi temperature** $T_F = \varepsilon_F/k_B$.

Two features are worth noticing.

- $k_F \sim n^{1/3}$: the Fermi wavelength $2\pi/k_F$ is of the order of the distance between particles. Squeezing fermions closer together forces them into states of shorter wavelength, and so higher momentum. This is the uncertainty principle combined with the exclusion principle.
- The mass enters only through $1/m$. Light particles have a much higher Fermi energy than heavy ones at the same density, which is why electrons are degenerate at densities where atoms are not.

**Numbers.** With one conduction electron per atom (two or three for some metals):

| | $n$ (m$^{-3}$) | $\varepsilon_F$ (eV) | $T_F$ (K) | $v_F$ (m/s) |
| --- | --- | --- | --- | --- |
| Na | $2.5 \times 10^{28}$ | 3.2 | $3.7 \times 10^4$ | $1.1 \times 10^6$ |
| Cu | $8.5 \times 10^{28}$ | 7.0 | $8.2 \times 10^4$ | $1.6 \times 10^6$ |
| Al (3 electrons per atom) | $1.8 \times 10^{29}$ | 11.7 | $1.4 \times 10^5$ | $2.0 \times 10^6$ |
| Liquid $^3$He (atoms) | $1.6 \times 10^{28}$ | $4 \times 10^{-4}$ | 5 | 160 |
| Nuclear matter (neutrons) | $1.6 \times 10^{44}$ | $6 \times 10^7$ | $7 \times 10^{11}$ | $1 \times 10^8$ |

The Fermi temperature of a metal is tens of thousands of kelvin, far above its melting point. At room temperature, $T/T_F \approx 0.004$ for copper. For the electrons, a metal at room temperature is very cold, and the $T = 0$ picture is an excellent first approximation. (The helium-3 and nuclear numbers ignore the strong interactions, and are only rough estimates.)

## Energy

With the density of states $g(\varepsilon) \propto \sqrt\varepsilon$, normalised so that $\int_0^{\varepsilon_F}g\,d\varepsilon = N$,

$$
g(\varepsilon) = \frac{3N}{2}\frac{\varepsilon^{1/2}}{\varepsilon_F^{3/2}} .
$$

The total energy of the ground state is

$$
U_0 = \int_0^{\varepsilon_F}\varepsilon\,g(\varepsilon)\,d\varepsilon = \frac{3N}{2\varepsilon_F^{3/2}}\cdot\frac{2}{5}\varepsilon_F^{5/2}
\qquad\Longrightarrow\qquad
\boxed{\;U_0 = \frac35N\varepsilon_F .\;}
$$

The average energy per particle is $\frac35\varepsilon_F$, not zero. Classically, a gas at $T = 0$ would have every particle at rest. For electrons in copper, $\frac35\varepsilon_F \approx 4$ eV, the kinetic energy a classical gas would have at about $3 \times 10^4$ K. This is the **zero-point energy** of the Fermi gas.

## Degeneracy pressure

For any ideal gas with $\varepsilon \propto k^2$ in three dimensions, $PV = \frac23U$ (shown in the section on the density of states). So at $T = 0$,

$$
\boxed{\;P_0 = \frac23\frac{U_0}{V} = \frac25n\varepsilon_F \;\propto\; \frac{n^{5/3}}{m} .\;}
$$

This is the **degeneracy pressure**. It has nothing to do with collisions or with temperature: it is the momentum carried by particles that the exclusion principle forces into states of high momentum. For the electrons in copper it is about $4 \times 10^{10}$ Pa, some $4 \times 10^5$ atmospheres. In a metal it is balanced mainly by the attraction between the electrons and the positive ions. In a white dwarf star it is what holds the star up against gravity (see the worked examples).

The pressure rises steeply with density, as $n^{5/3}$, so the gas is very stiff. Its **bulk modulus** is

$$
B = -V\left(\frac{\partial P}{\partial V}\right)_{T=0} = \frac53P_0 = \frac23n\varepsilon_F .
$$

For the alkali metals, whose ions are small and whose electrons are nearly free, this simple estimate is within a factor of about two of the measured bulk modulus.

## Why $T = 0$ is a good approximation

At a temperature $T \ll T_F$, a particle can gain energy of order $k_BT$ from the surroundings. For a particle deep inside the Fermi sphere, all the states within $k_BT$ of its energy are already occupied, and the exclusion principle forbids the move. Only particles within about $k_BT$ of the Fermi surface can be excited, and they are a fraction of about $T/T_F$ of the whole. Almost all the thermal properties of a metal come from this thin shell. The next section makes this quantitative.

## Exercises

1. Show that the number of states with energy below $\varepsilon$ is $N(\varepsilon/\varepsilon_F)^{3/2}$, and hence derive $g(\varepsilon) = \frac{3N}{2}\varepsilon^{1/2}\varepsilon_F^{-3/2}$.
2. Show that the average speed of the particles in the ground state is $\frac34v_F$.
3. Calculate $\varepsilon_F$, $T_F$ and $v_F$ for the conduction electrons in potassium, whose density is $1.40 \times 10^{28}$ m$^{-3}$.
4. Find the Fermi energy of $N$ spin-$\tfrac12$ fermions of mass $m$ confined to a line of length $L$, and to a plane of area $A$. In each case express the ground-state energy in terms of $N\varepsilon_F$.
5. Compare the degeneracy pressure of the electrons in sodium with the pressure of a classical gas of the same density at 300 K.
6. Show that $\mu = (\partial U_0/\partial N)_V = \varepsilon_F$.

<details markdown="1">
<summary>Answers</summary>

1. $\Sigma \propto k^3 \propto \varepsilon^{3/2}$, and $\Sigma(\varepsilon_F) = N$. Differentiate.
2. The states are uniform inside the sphere, so $\langle k\rangle = \int_0^{k_F}k\cdot4\pi k^2\,dk\big/\int_0^{k_F}4\pi k^2\,dk = \frac34k_F$.
3. $k_F = 7.46 \times 10^9$ m$^{-1}$, $\varepsilon_F = 2.1$ eV, $T_F = 2.5 \times 10^4$ K, $v_F = 8.6 \times 10^5$ m/s.
4. 1D: $N = 2\cdot\frac{L}{2\pi}\cdot2k_F$, so $k_F = \pi N/2L$ and $\varepsilon_F = \hbar^2\pi^2n^2/8m$ with $n = N/L$; $U_0 = \frac13N\varepsilon_F$. 2D: $N = 2\cdot\frac{A}{(2\pi)^2}\pi k_F^2$, so $k_F^2 = 2\pi n$ and $\varepsilon_F = \pi\hbar^2n/m$; $U_0 = \frac12N\varepsilon_F$. In $d$ dimensions, $U_0 = \frac{d}{d+2}N\varepsilon_F$.
5. $P_0 = \frac25n\varepsilon_F \approx 5 \times 10^9$ Pa; $nk_BT \approx 1 \times 10^8$ Pa. The degeneracy pressure is about 50 times larger, the ratio $\frac25T_F/T$.
6. $U_0 = \frac35N\varepsilon_F$ with $\varepsilon_F \propto N^{2/3}$ at fixed $V$, so $U_0 \propto N^{5/3}$ and $\partial U_0/\partial N = \frac53U_0/N = \varepsilon_F$.

</details>
