---
title: "Collisions with a wall: flux, pressure and effusion"
layout: course-section
---

A gas is mostly invisible, and what we notice about it is what it does at surfaces: it pushes on the walls of its container, it leaks through small holes, it condenses on cold surfaces. All three are consequences of one fact, the rate at which molecules strike a surface. This section calculates that rate from the Maxwell distribution, obtains the pressure and the ideal-gas law from it, and uses it to explain **effusion**, the escape of a gas through a very small hole.

## The flux of molecules

Consider a small area $dA$ of a wall, with the $z$ axis along the normal pointing into the wall. A molecule with velocity $\mathbf v$ and $v_z > 0$ will hit $dA$ within a time $dt$ if it is inside a slanted cylinder of base $dA$ and slant length $v\,dt$, whose volume is $v_z\,dt\,dA$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/kt-wall-flux.svg' | relative_url }}" alt="Left: a slanted cylinder of molecules with velocity v reaching a patch of wall of area dA. Right: a polar plot of the cosine law, a circle tangent to the wall">
  <figcaption>Left: molecules with a given velocity that reach the wall within $dt$ lie in a slanted cylinder of volume $v\cos\theta\,dt\,dA$. Right: the angular distribution of molecules striking the wall, or leaving through a small hole, is proportional to $\cos\theta$.</figcaption>
</figure>

The number of such molecules is the number density of molecules with that velocity, $n f(\mathbf v)\,d^3v$, times the volume. Adding over all velocities with $v_z > 0$, the **flux** $\Phi$ (the number of molecules striking unit area per unit time) is

$$
\Phi = n\int_{v_z > 0}v_z\,f(\mathbf v)\,d^3v = n\int_0^\infty v_z\,g(v_z)\,dv_z ,
$$

where we integrated over $v_x$ and $v_y$, which leaves the one-dimensional Gaussian $g(v_z)$. With $\int_0^\infty v_ze^{-mv_z^2/2k_BT}dv_z = k_BT/m$,

$$
\Phi = n\sqrt{\frac{m}{2\pi k_BT}}\,\frac{k_BT}{m} = n\sqrt{\frac{k_BT}{2\pi m}} = \tfrac14\,n\bar v .
$$

> **Flux on a wall.** The number of molecules striking unit area of a surface per unit time is
>
> $$
> \Phi = \tfrac14\,n\,\bar v = \frac{P}{\sqrt{2\pi mk_BT}} ,
> $$
>
> where $\bar v = \sqrt{8k_BT/\pi m}$ is the mean speed.

(The second form uses $P = nk_BT$, which we derive below.) It is a very large number. For nitrogen at 300 K and atmospheric pressure, $\Phi = 2.9\times10^{27}\ \text{m}^{-2}\text{s}^{-1}$: every square centimetre of wall is hit by $3\times10^{23}$ molecules each second.

The factor $\tfrac14$ is worth understanding. Of the $n\bar v$ that would cross a surface if every molecule moved at the mean speed perpendicular to it, a factor $\tfrac12$ is lost because only half the molecules move towards the surface, and another $\tfrac12$ because they strike at all angles, with a mean $\langle\cos\theta\rangle = \tfrac12$ over the hemisphere.

## Pressure

Pressure is the force on a wall per unit area, which is the rate at which the molecules striking it transfer momentum. For an elastic collision with a flat wall the normal component of a molecule's momentum changes from $+mv_z$ to $-mv_z$, so it delivers $2mv_z$. Adding over all molecules that arrive,

$$
P = n\int_{v_z > 0}(2mv_z)\,v_z\,f\,d^3v = 2mn\cdot\tfrac12\langle v_z^2\rangle = nm\langle v_z^2\rangle .
$$

With $\langle v_z^2\rangle = \tfrac13\langle v^2\rangle$ for an isotropic gas,

$$
P = \tfrac13\,nm\langle v^2\rangle = \tfrac23\,n\,\langle\tfrac12mv^2\rangle .
$$

**The pressure of a gas is two-thirds of its kinetic energy density.** Using the Maxwell distribution, $\langle v_z^2\rangle = k_BT/m$, and

$$
\boxed{P = nk_BT} \qquad\text{or}\qquad PV = Nk_BT .
$$

This is the ideal-gas law, derived from the motion of molecules. It also shows that $\langle v_z^2\rangle = k_BT/m$ and so $\alpha = m/2k_BT$ in Maxwell's argument, *without* using equipartition: given the empirical gas law, the temperature scale is what makes $\tfrac12m\langle v_x^2\rangle = \tfrac12k_BT$.

The assumption that the wall reflects molecules elastically and specularly can be dropped. Imagine a plane *inside* the gas. In equilibrium, molecules cross it from both sides at rate $\Phi$ per unit area, each carrying its momentum with it, and the momentum transferred across the plane per unit time per unit area is the same as above. The wall is just a plane that happens to have something solid behind it. For a wall in equilibrium with the gas, the result cannot depend on the details of how molecules bounce off it.

## Who strikes the wall: angles and speeds

The molecules that reach a wall are not a typical sample of the gas.

**Angles.** Molecules arriving from the direction $\theta$ from the normal, in a cone $d\Omega$, are counted with weight $v\cos\theta$ (the slanted cylinder). So the flux per unit solid angle is proportional to $\cos\theta$: more molecules arrive head-on than at grazing angles. This is the **Knudsen cosine law**. The same law describes the angles at which molecules leave a surface from which they are evaporating or being re-emitted.

**Speeds.** A fast molecule is more likely to reach the wall in any given time, because it covers more distance, by a factor $v$. The speed distribution of the molecules striking the wall is therefore $vF(v)$, so

$$
\text{flux distribution} \propto v^3\,e^{-mv^2/2k_BT} .
$$

It is shifted to higher speeds than $F(v)\propto v^2e^{-mv^2/2k_BT}$. The mean speed of molecules striking the wall is

$$
\frac{\int v\cdot v^3e^{-mv^2/2k_BT}dv}{\int v^3e^{-mv^2/2k_BT}dv} = \frac34\sqrt{\frac{2\pi k_BT}{m}} = \frac{3\pi}{8}\,\bar v \approx 1.18\,\bar v ,
$$

and their mean kinetic energy is not $\tfrac32k_BT$ but

$$
\langle E\rangle_{\text{wall}} = \frac{\int\frac12mv^2\cdot v^3e^{-mv^2/2k_BT}dv}{\int v^3e^{-mv^2/2k_BT}dv} = 2k_BT .
$$

(The integrals are $\int_0^\infty v^3e^{-av^2}dv = 1/2a^2$, $\int_0^\infty v^4e^{-av^2}dv = \tfrac38\sqrt\pi\,a^{-5/2}$ and $\int_0^\infty v^5e^{-av^2}dv = 1/a^3$ with $a = m/2k_BT$.) Each molecule that strikes a wall, or escapes through a hole in it, carries on average $2k_BT$ of energy, which is more than the average energy $\tfrac32k_BT$ in the gas.

## Effusion

Suppose the wall has a small hole of area $A$. If the hole is small compared with the mean free path $\lambda$ of the molecules, a molecule that reaches the hole passes through without colliding with any other molecule on the way, and the hole does not disturb the gas near it. The gas **effuses**: molecules leave at the rate at which they would have struck that area of wall,

$$
\frac{dN}{dt} = -\Phi A = -\frac{PA}{\sqrt{2\pi mk_BT}} .
$$

(If the hole is large compared with $\lambda$, the gas instead streams out collectively, as a hydrodynamic jet, and this formula does not apply. The condition $\lambda \gg \sqrt A$ is usually written as a large **Knudsen number**, discussed in the section on the [mean free path]({% include section-url.html slug="mean-free-path" %}).)

The escaping molecules have properties that follow from those of the molecules striking a wall:

- their angular distribution is $\cos\theta$, and the beam is strongly forward-peaked compared with an isotropic one;
- their speed distribution is $v^3e^{-mv^2/2k_BT}$, not Maxwellian, which is why an oven beam is not a sample of the gas inside the oven;
- their mean energy is $2k_BT$.

### Graham's law

At the same pressure and temperature, the effusion rate is proportional to $1/\sqrt m$. This is **Graham's law of effusion**: lighter gases effuse faster, in the inverse ratio of the square roots of their masses. Hydrogen effuses $\sqrt{32/2} = 4$ times faster than oxygen.

**Isotope separation.** The two uranium hexafluoride molecules $^{235}\text{UF}_6$ (349.03 u) and $^{238}\text{UF}_6$ (352.04 u) effuse at rates in the ratio

$$
\alpha = \sqrt{\frac{352.04}{349.03}} = 1.0043 .
$$

The gas that passes through a porous barrier is enriched in the lighter isotope by a factor of at most 1.0043, which is tiny. To raise the abundance of $^{235}\text{U}$ from the natural 0.72% to 3%, which is a factor $4.26$ in the ratio of the two isotopes, one needs at least $\ln4.26/\ln1.0043 \approx 340$ stages, if each stage gave the full factor $\alpha$. In practice, a stage gives less than $\alpha$ and a large part of the gas must be recycled, so the gaseous-diffusion plants of the 1940s used thousands of stages in series.

### Emptying a vessel

A vessel of volume $V$ has a small hole of area $A$. The number density falls as molecules leave:

$$
V\frac{dn}{dt} = -\tfrac14n\bar vA \quad\Longrightarrow\quad n(t) = n_0\,e^{-t/\tau}, \qquad \tau = \frac{4V}{A\bar v} .
$$

For a litre of nitrogen at 300 K, effusing through a hole 0.1 mm in diameter ($A = 7.9\times10^{-9}\ \text{m}^2$), $\tau = 4\times10^{-3}/(7.9\times10^{-9}\times476)\ \text{s}\approx 18$ minutes. The formula applies only if $\lambda$ is larger than the hole, which for nitrogen at 300 K needs the pressure to be well below about 70 Pa (the mean free path is then more than 0.1 mm).

### The Knudsen cell

The effusion formula can be turned round to measure the **vapour pressure** of a substance with a very low one. A sample is placed in a closed cell with a tiny hole, and heated to $T$. The vapour inside is in equilibrium with the sample, at its vapour pressure $P$. Weighing the cell before and after, the mass lost per unit time is $\dot m = m\Phi A$, so

$$
P = \frac{\dot m}{A}\sqrt{\frac{2\pi k_BT}{m}} .
$$

This is the method of Knudsen, and the **Hertz–Knudsen** formula for the rate of evaporation into a vacuum.

### Thermal transpiration

Two vessels at different temperatures $T_1$ and $T_2$ are connected by a small hole or a narrow tube (narrower than the mean free path). In a steady state there is no net flow of molecules: the flux from 1 to 2 equals the flux from 2 to 1,

$$
\tfrac14n_1\bar v_1 = \tfrac14n_2\bar v_2 \quad\Longrightarrow\quad \frac{P_1}{\sqrt{T_1}} = \frac{P_2}{\sqrt{T_2}} ,
$$

using $n = P/k_BT$ and $\bar v\propto\sqrt T$. The pressures are *not* equal: the hot side has the higher pressure. With one side at 300 K and the other at 77 K (liquid nitrogen), $P_1/P_2 = \sqrt{300/77} = 1.97$. This **Knudsen effect** (thermal transpiration) must be accounted for when a pressure gauge at room temperature is connected to a cold, low-pressure apparatus. If the connecting tube is wide compared with $\lambda$, the pressures equalise instead, as they do in an ordinary gas.

## Surfaces and vacuum

The flux formula also tells us how long a surface stays clean. A surface has about $10^{19}$ adsorption sites per square metre. If every molecule that strikes sticks, a monolayer forms in a time $10^{19}/\Phi$. For nitrogen at 300 K, $\Phi = 2.9\times10^{22}\,P$ with $P$ in pascals (per m$^2$ per second), so

$$
t_{\text{monolayer}} \approx \frac{3.5\times10^{-4}}{P/\text{Pa}}\ \text{s} .
$$

At the pressure of a good laboratory vacuum, $10^{-4}$ Pa, it takes a few seconds. At the ultra-high vacuum of $10^{-8}$ Pa used in surface science it takes about ten hours, long enough to do an experiment on a surface that is still clean.

## Exercises

1. Calculate the number of nitrogen molecules striking 1 cm$^2$ of a wall each second at 300 K and 1 atm ($P = 1.013\times10^5$ Pa).
2. A box contains hydrogen and oxygen at equal partial pressures. Through a tiny hole, which gas leaves faster, and by what factor? What is the composition of the escaping gas, by number?
3. Show that the mean kinetic energy of molecules passing through a small hole is $2k_BT$, and explain why a vessel that is thermally isolated and leaking by effusion cools down.
4. Derive the flux $\Phi$ for a two-dimensional gas (molecules moving on a surface, striking a line of unit length): show that $\Phi = n\bar v/\pi$ and $P = nk_BT$, where $n$ is the number per unit area and $P$ is the force per unit length.
5. A one-litre flask of helium at 300 K and 0.1 Pa has a hole of area $10^{-8}\ \text{m}^2$. How long until the pressure falls by a factor of $e$? By a factor of two?
6. Two vessels, one at 300 K and one at 600 K, are connected by a small aperture. If the pressure in the hotter vessel is 2.0 Pa, what is it in the colder one when the system is in a steady state?

<details markdown="1">
<summary>Answers</summary>

1. $\Phi = P/\sqrt{2\pi mk_BT}$ with $m = 4.65\times10^{-26}$ kg gives $\Phi = 2.9\times10^{27}\ \text{m}^{-2}\text{s}^{-1}$, which is $2.9\times10^{23}$ per cm$^2$ per second.
2. At equal partial pressures and temperature, $\Phi\propto1/\sqrt m$: hydrogen leaves $\sqrt{32/2} = 4$ times faster. The escaping gas is 80% hydrogen and 20% oxygen by number, though the box was half and half.
3. Weighting the energy $\tfrac12mv^2$ by the flux distribution $\propto v^3e^{-mv^2/2k_BT}$ gives $2k_BT$ (see the integrals in the text). The gas that stays behind loses $2k_BT$ per molecule that leaves, but each molecule only carried $\tfrac32k_BT$ of the internal energy, so the remainder is cooler. (Worked examples show that $T\propto N^{1/3}$.)
4. For $n\int_{v_x>0}v_x\,g\,dv_x$ with the 2D Gaussian, $\Phi = n\sqrt{k_BT/2\pi m}$, while the 2D mean speed is $\bar v = \sqrt{\pi k_BT/2m}$ (the Rayleigh distribution). Dividing, $\Phi = n\bar v/\pi$. The pressure is $2mn\cdot\tfrac12\langle v_x^2\rangle = nm\langle v_x^2\rangle = nk_BT$.
5. $\tau = 4V/A\bar v$ with $\bar v = 1260$ m/s: $\tau = 4\times10^{-3}/(10^{-8}\times1260) = 317$ s, about 5 minutes. A factor of two takes $\tau\ln2 = 220$ s, about 3.7 minutes.
6. $P_1/\sqrt{T_1} = P_2/\sqrt{T_2}$ gives $P_{300} = 2.0\times\sqrt{300/600} = 1.41$ Pa.

</details>
