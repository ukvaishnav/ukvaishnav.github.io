---
title: "Worked examples: kinetic theory"
layout: course-section
---

These problems apply the results of the kinetic theory chapter: the Maxwell distributions, wall collisions and effusion, the mean free path, transport and Doppler broadening. They are of the type set in NET, GATE and JEST papers, and in a first graduate course. Try each before you read the solution.

## 1. Molecules in a range of speeds

**Problem.** What fraction of the molecules of a gas has a speed between $\tfrac12v_p$ and $2v_p$, where $v_p$ is the most probable speed?

**Solution.** The fraction with speed below $x\,v_p$ is $\Phi(x) = \operatorname{erf}(x) - \frac{2}{\sqrt\pi}\,x\,e^{-x^2}$ (see the section on speed and energy distributions). So

$$
\Phi(2) = \operatorname{erf}2 - \frac{4}{\sqrt\pi}e^{-4} = 0.9953 - 0.0413 = 0.954, \qquad
\Phi(\tfrac12) = \operatorname{erf}\tfrac12 - \frac{1}{\sqrt\pi}e^{-1/4} = 0.5205 - 0.4394 = 0.081 .
$$

The fraction in the range is $0.954 - 0.081 = 0.873$. About 87% of the molecules have speeds between half and twice $v_p$: the distribution is broad, but the extremes are rare, and almost nobody is much slower than $\tfrac12 v_p$ because there are few slow molecules in three dimensions ($F\propto v^2$ near zero).

## 2. A two-dimensional gas

**Problem.** Molecules of mass $m$ move on a surface at temperature $T$, with the two-dimensional Maxwell distribution of velocity. Find the speed distribution, the three characteristic speeds, and the mean kinetic energy per molecule.

**Solution.** The distribution of velocity is $f(\mathbf v) = \dfrac{m}{2\pi k_BT}e^{-mv^2/2k_BT}$. The ring between $v$ and $v + dv$ has area $2\pi v\,dv$, so

$$
F(v)\,dv = \frac{mv}{k_BT}\,e^{-mv^2/2k_BT}\,dv .
$$

This is the Rayleigh distribution. Writing $s = \sqrt{k_BT/m}$:

- most probable speed: $F'(v) = 0$ gives $v_p = s$;
- mean speed: $\bar v = s\sqrt{\pi/2} = 1.253\,s$;
- rms speed: $\langle v^2\rangle = \langle v_x^2 + v_y^2\rangle = 2s^2$, so $v_{\text{rms}} = \sqrt2\,s$;
- mean kinetic energy: $\tfrac12m\langle v^2\rangle = k_BT$, that is $\tfrac12k_BT$ per degree of freedom, as equipartition requires.

The flux of molecules across a line is $\Phi = n\bar v/\pi$ and the pressure is $P = nk_BT$ (force per unit length).

## 3. How fast does a vessel leak, for different gases?

**Problem.** The same rigid vessel, of volume $V$, is filled to the same pressure and temperature with (a) hydrogen, (b) helium, (c) oxygen. It leaks through a small hole. Compare the times for the pressure to fall to half of its initial value.

**Solution.** For effusion, $dP/dt = -(A\bar v/4V)P$, so the pressure decays exponentially with a half-time $t_{1/2} = \dfrac{4V\ln2}{A\bar v}\propto\sqrt m$. Relative to hydrogen,

$$
\frac{t_{\text{He}}}{t_{\text{H}_2}} = \sqrt{\frac{4.003}{2.016}} = 1.41, \qquad \frac{t_{\text{O}_2}}{t_{\text{H}_2}} = \sqrt{\frac{31.998}{2.016}} = 3.98 .
$$

Light gases leak out of a vessel through a pinhole fastest, in proportion to $1/\sqrt m$. This is why leak testing of vacuum systems is done with helium, a light gas that is also chemically inert and rare in air: it finds the smallest holes.

## 4. Cooling by effusion

**Problem.** A thermally isolated vessel containing $N$ molecules of a monatomic ideal gas leaks through a small hole into a vacuum. Show that the temperature of the gas in the vessel falls and find $T$ as a function of $N$.

**Solution.** Each molecule that leaves carries away an energy $2k_BT$ (the mean kinetic energy of molecules that strike a wall), while the average energy per molecule in the gas is only $\tfrac32k_BT$. The internal energy is $U = \tfrac32Nk_BT$ and the rates of change are

$$
\frac{dU}{dt} = -2k_BT\,\Phi A = 2k_BT\,\frac{dN}{dt} \qquad\text{with}\qquad \frac{dN}{dt} = -\Phi A .
$$

Also $dU = \tfrac32k_B\,(T\,dN + N\,dT)$. Equating,

$$
\tfrac32\left(T\,dN + N\,dT\right) = 2T\,dN
\quad\Longrightarrow\quad
\tfrac32N\,dT = \tfrac12T\,dN
\quad\Longrightarrow\quad
\frac{dT}{T} = \frac13\,\frac{dN}{N} .
$$

Therefore

$$
T\propto N^{1/3} .
$$

When half the molecules have left, $T/T_0 = 2^{-1/3} = 0.79$: a gas initially at 300 K is at 238 K, and the pressure, which is proportional to $NT\propto N^{4/3}$, has fallen to $2^{-4/3} = 0.40$ of its initial value, not to 0.5. The cooling is the same effect as the cooling of a liquid by evaporation: the fastest molecules leave.

## 5. Vapour pressure from the Knudsen cell

**Problem.** A Knudsen cell with a circular hole 1 mm in diameter, at 300 K, loses 1.0 mg of an unknown substance in an hour. The molecules have a mass of 200 u. Find the vapour pressure.

**Solution.** The effusion rate is $\dot m = m\Phi A = PA\sqrt{m/2\pi k_BT}$, so

$$
P = \frac{\dot m}{A}\sqrt{\frac{2\pi k_BT}{m}} .
$$

With $\dot m = 10^{-6}\ \text{kg}/3600\ \text{s} = 2.78\times10^{-10}$ kg/s, $A = \pi(0.5\times10^{-3})^2 = 7.85\times10^{-7}\ \text{m}^2$ and $m = 200\ \text{u} = 3.32\times10^{-25}$ kg:

$$
P = \frac{2.78\times10^{-10}}{7.85\times10^{-7}}\sqrt{\frac{2\pi\times4.14\times10^{-21}}{3.32\times10^{-25}}} = 3.5\times10^{-4}\times280 = 0.10\ \text{Pa} .
$$

The result is only valid if the effusion condition holds: at 0.1 Pa the mean free path is of the order of centimetres, much more than the 1 mm hole.

## 6. Wall collisions or molecular collisions?

**Problem.** A cubic chamber of side $L = 10$ cm contains nitrogen at $10^{-3}$ Pa and 300 K. Does a molecule collide more often with other molecules or with the walls?

**Solution.** The mean free path is $\lambda = 6.8\times10^{-3}\ \text{m}/(10^{-3}) = 6.8$ m (from $\lambda = k_BT/\sqrt2\pi d^2P$ with $d = 0.37$ nm), so the collision rate with other molecules is $z = \bar v/\lambda = 476/6.8 = 70\ \text{s}^{-1}$.

For wall collisions, the mean distance between successive wall hits of a molecule bouncing around a convex container of volume $V$ and surface area $S$ is the **mean chord length** $4V/S$. For a cube, $4L^3/6L^2 = \tfrac23L = 6.7$ cm. The wall-collision rate is $\bar v/(4V/S) = 476/0.067 = 7100\ \text{s}^{-1}$.

A molecule hits the walls about a hundred times more often than it hits another molecule. The gas is in the free-molecular regime, with $\text{Kn} = \lambda/L = 68$. It is also why the gas takes a long time to reach a Maxwell distribution on its own: the molecules relax by exchanging energy with the walls, not with each other.

## 7. Scaling of the transport coefficients

**Problem.** A gas is heated from 300 K to 600 K, and its pressure is at the same time doubled. By what factors do the viscosity, thermal conductivity and diffusion constant change, if we use the hard-sphere results with a fixed diameter?

**Solution.** From $\eta\propto\sqrt{T}$ (independent of density), $\kappa\propto\sqrt T$ and $D\propto T^{3/2}/P$:

- $\eta$ and $\kappa$ increase by $\sqrt2 = 1.41$ (the doubling of pressure makes no difference).
- $D$ changes by $2^{3/2}/2 = \sqrt2 = 1.41$ as well, a coincidence of these numbers.

In a real gas the diameter decreases a little with temperature, and $\eta$ increases by somewhat more (about $2^{0.7} = 1.6$ for nitrogen).

## 8. Heat flow through a layer of gas

**Problem.** Two large parallel plates 1 cm apart, at 300 K and 320 K, enclose nitrogen at atmospheric pressure. Estimate the conductive heat flux between them, and say how it changes if the gas is pumped out.

**Solution.** In the continuum regime ($\lambda = 0.07\ \mu\text{m}\ll1$ cm), Fourier's law gives $q = \kappa\,\Delta T/L$ with $\kappa = 0.026$ W/(m K):

$$
q = 0.026\times\frac{20}{0.01} = 52\ \text{W/m}^2 .
$$

(In practice convection and radiation add to this.) The thermal conductivity does not depend on the pressure as long as $\lambda\ll L$, so pumping the gas out to 100 Pa changes nothing. But when the pressure reaches about 1 Pa the mean free path ($7$ mm) becomes comparable to the gap, and below this the heat flux falls in proportion to the pressure, because molecules travel from one plate to the other without collisions and the heat carried is proportional to their number. At $10^{-2}$ Pa the conduction through the gas is a fraction of a watt per square metre, which is usually smaller than the radiative flux between the plates, and the insulation is then limited by radiation, which is reduced with reflecting surfaces.

## 9. Temperature from a Doppler width

**Problem.** A line of singly ionised calcium ($M = 40$ u) at 400 nm is observed with a FWHM of 2.0 pm. If the broadening is purely thermal, what is the temperature?

**Solution.** The relative width is $\Delta\lambda/\lambda_0 = 2.0\times10^{-12}/4.00\times10^{-7} = 5.0\times10^{-6}$. Using $\Delta\lambda/\lambda_0 = 7.16\times10^{-7}\sqrt{T/M}$,

$$
T = M\left(\frac{5.0\times10^{-6}}{7.16\times10^{-7}}\right)^2 = 40\times48.8 = 1.95\times10^3\ \text{K} .
$$

If part of the width is due to something else, such as turbulence, the true temperature is lower than this: the thermal width is an upper bound.

## 10. The pressure of a gas of any particles

**Problem.** Show that for a gas of non-interacting particles of any kind, with momentum $p$ and speed $v$, the pressure is $P = \tfrac13n\langle pv\rangle$. Deduce $P = \tfrac23u$ for a non-relativistic gas and $P = \tfrac13u$ for a photon gas, where $u$ is the energy density.

**Solution.** A particle with velocity component $v_z>0$ delivers momentum $2p_z$ on reflection. As in the section on wall collisions, the pressure is the rate of momentum transfer,

$$
P = n\int_{v_z>0}2p_zv_z\,f\,d^3v = n\langle p_zv_z\rangle = \tfrac13n\langle pv\rangle ,
$$

for an isotropic distribution. For a non-relativistic particle $pv = mv^2 = 2\varepsilon$, with $\varepsilon$ the kinetic energy, so $P = \tfrac23n\langle\varepsilon\rangle = \tfrac23u$. For a photon, $p = \varepsilon/c$ and $v = c$, so $pv = \varepsilon$ and $P = \tfrac13u$. Radiation pressure is half as effective, for a given energy density, as the pressure of a gas of slow molecules. The same applies to any ultra-relativistic gas.
