---
title: Work and heat
layout: course-section
---

Energy can be given to a system, or taken from it, in two ways: as **work** or as **heat**. In the first section we distinguished them by the *character* of the energy transfer:

> **Work** is an *ordered* transfer of energy to or from a system. **Heat** is a *random*, disordered transfer.

For the large systems of thermodynamics this distinction is sharp, and this section makes both ideas precise. For very small systems, a single molecule or a colloidal bead jiggling in water, it becomes much more subtle: work and heat themselves fluctuate from one repetition of an experiment to the next. That is the subject of *stochastic thermodynamics*; we take a first look at it at the end of this section.

In this section we meet one of the most important, and most misunderstood, ideas in thermodynamics: the **quasi-static process**.

## Work done by a gas

Take our standard example: an ideal gas in a cylinder, closed by a movable piston of area $A$. Suppose there is vacuum outside, and we hold the piston in place by pushing on it with a force $F_{\text{ext}}$. In equilibrium the piston does not move, so the force of the gas on the piston balances ours, and the pressure of the gas is

$$
P = \frac{F_{\text{ext}}}{A} .
$$

Now let the piston move outwards by a small distance $\Delta x$. The gas pushes on the piston with force $PA$, in the direction of the motion, so the work done **by the gas** on its surroundings is

$$
\Delta W = PA\,\Delta x = P\,\Delta V ,
$$

where $\Delta V = A\,\Delta x$ is the change in volume. Here we assumed that the pressure stays essentially constant during the small displacement, just as we do when setting up an integral in calculus.

For a finite change of volume we add up the small contributions:

$$
W = \int_{V_i}^{V_f} P\,dV .
$$

This is the **area under the curve** of the process on a $P$–$V$ diagram. Throughout this course, $W$ means the work done **by** the system on its surroundings. It is positive when the gas expands ($V_f > V_i$) and negative when it is compressed; a negative amount of work done by the gas is a positive amount of work done *on* it. To find the sign, you only need to compare the initial and final volumes.

### Work depends on the path

The work done in going from one state to another depends on **how** we go, not only on where we start and finish. On a $P$–$V$ diagram this is obvious: the work is the area under the curve, and different curves between the same two points enclose different areas.

For example, take a gas from state $(P_1, V_1)$ to $(P_2, V_1)$, with the same volume at both ends. Along the vertical (isochoric) line, no work is done at all. But we could instead expand the gas at pressure $P_1$ to a larger volume, then lower the pressure, and finally compress it back to $V_1$ at pressure $P_2$. The expansion and the compression do different amounts of work, so the net work is not zero, even though the initial and final states are the same as before.

Mathematically, this means that a small amount of work is **not** the small change of some function of the state. To signal this we write it with a bar, $\text{đ}W$:

$$
\text{đ}W = P\,dV .
$$

Compare an **exact differential**. If $z = xy^2$, then

$$
dz = y^2\,dx + 2xy\,dy ,
$$

and this combination of $dx$ and $dy$ is the change of the single function $z(x, y)$. Integrating $dz$ from one point to another gives $z_f - z_i$, whatever the path. No function $W(P, V)$ exists whose change is $P\,dV$, so $\int P\,dV$ depends on the path. Quantities like $U$, $P$, $V$ and $T$, which depend only on the state, are called **state functions**; work and heat are not.

### Work in the named processes

For a quasi-static process of an ideal gas, $W = \int P\,dV$ can be evaluated for each of the named processes.

| Process | Work done by the gas, $W$ |
|---|---|
| Isochoric ($V$ constant) | $0$ |
| Isobaric ($P$ constant) | $P(V_f - V_i) = nR(T_f - T_i)$ |
| Isothermal ($T$ constant) | $nRT\ln\dfrac{V_f}{V_i}$ |
| Adiabatic ($PV^\gamma$ constant) | $\dfrac{P_iV_i - P_fV_f}{\gamma - 1} = -\dfrac{nR(T_f - T_i)}{\gamma - 1}$ |
| Polytropic ($PV^x$ constant, $x \neq 1$) | $\dfrac{P_iV_i - P_fV_f}{x - 1} = -\dfrac{nR(T_f - T_i)}{x - 1}$ |

For the adiabatic case, write $P = K/V^\gamma$ with $K = PV^\gamma$ constant:

$$
W = K\int_{V_i}^{V_f} V^{-\gamma}\,dV = K\,\frac{V_f^{1-\gamma} - V_i^{1-\gamma}}{1 - \gamma} = \frac{P_fV_f - P_iV_i}{1 - \gamma} = \frac{P_iV_i - P_fV_f}{\gamma - 1},
$$

using $KV^{1-\gamma} = PV$. The polytropic result is identical with $\gamma$ replaced by $x$. It covers every case except the isothermal one ($x = 1$), where it becomes $0/0$, and the isothermal result has to be found separately.

## The fine print: quasi-static processes

The formula $dW = P\,dV$ hides an assumption.

> $dW = P\,dV$ holds **only if the process is quasi-static.**

Why? In deriving it we used the pressure $P$ *of the gas*, and we assumed that the force of the gas on the piston balances the external force. But these two statements describe equilibrium, and a system in equilibrium does not change. If the forces on the piston were exactly balanced, the piston would never move.

A **quasi-static process** resolves this tension. It is a process that passes through a continuous sequence of **equilibrium states**. At every stage the forces are unbalanced only by an infinitesimal amount, so the system is always infinitesimally close to equilibrium. Only then does the gas have a well-defined pressure throughout, and only then can the process be drawn as a curve on a $P$–$V$ diagram, every point of which is an equilibrium state.

### Quasi-static does not mean slow

It is very common, and natural, to think that "quasi-static" just means "slow". Most quasi-static processes you meet *are* slow, but slowness is neither the definition nor enough. A process can be made as slow as you like and still not be quasi-static. To see why, look at how one actually carries a system from one equilibrium state to another.

### Example: a piston loaded with sand

A gas is held in a vertical cylinder by a piston, on which a heap of sand rests. The weight of the sand fixes the pressure of the gas. To compress the gas we add sand.

Suppose we place a small amount of sand $\delta m$ on the piston, as gently as we like. At that instant the downward force increases by $\delta m\,g$, and the forces on the piston are no longer balanced. The piston and the gas beneath it behave like a block on a spring: the piston moves down, overshoots its new equilibrium position, and **oscillates** about it. Only after the oscillations have died away, their energy dissipated, does the gas settle into a new equilibrium state with a slightly smaller volume.

Notice two things:

- Making $\delta m$ smaller does **not** remove the oscillations; it only makes their amplitude smaller.
- Strictly, reaching the new equilibrium takes infinite time.

So the honest recipe for a quasi-static compression is: add a tiny amount of sand, wait for the system to settle, add another tiny amount, wait again, and so on. On a $P$–$V$ diagram this traces a fine staircase of equilibrium states. In the limit $\delta m \to 0$, with infinitely many steps, the staircase becomes the smooth curve of a quasi-static process. The essential feature is not the slowness but that **the driving imbalance at each step is infinitesimal**.

### Example: charging a capacitor

This example makes the point sharply. A capacitor $C$, initially uncharged, is connected at $t = 0$ through a resistor $R$ to a battery of emf $V_0$.

Treat the capacitor as our system. Its macroscopic variable is the charge $Q$, and its internal energy is the energy stored in it,

$$
U = \frac{Q^2}{2C} = \tfrac{1}{2}QV .
$$

Before the switch is closed, the uncharged capacitor is in equilibrium. Once it is closed a current flows, and **a system carrying a current is not in equilibrium**, whether the current is of charge, energy or anything else. Only when the current has died away, after many time constants $\tau = RC$, is the capacitor in equilibrium again, now charged to $Q = CV_0$.

**Energy balance.** Who does work on the capacitor? Nobody pushes a piston here; the work is done by the battery, the *source*. Moving a total charge $Q = CV_0$ through the emf $V_0$, the battery does work

$$
W_{\text{battery}} = QV_0 = CV_0^2 .
$$

The capacitor's internal energy increases by $\Delta U = \tfrac{1}{2}CV_0^2$. The work done on the system goes partly into raising its internal energy and the rest leaves as heat (this energy balance is the first law, which we state properly in the next section):

$$
W_{\text{battery}} = Q_{\text{heat}} + \Delta U
\quad\Longrightarrow\quad
Q_{\text{heat}} = CV_0^2 - \tfrac{1}{2}CV_0^2 = \tfrac{1}{2}CV_0^2 .
$$

Exactly half the work done by the battery is dissipated as heat in the resistor.

**Is this charging quasi-static?** A natural idea is to make it so by charging slowly, with a very large resistance. The current,

$$
I(t) = \frac{V_0}{R}\,e^{-t/RC} ,
$$

does become small, and the charging does become slow. But the heat dissipated is

$$
Q_{\text{heat}} = \int_0^{\infty} I^2 R\,dt = \frac{V_0^2}{R}\int_0^{\infty} e^{-2t/RC}\,dt = \frac{V_0^2}{R}\cdot\frac{RC}{2} = \tfrac{1}{2}CV_0^2 ,
$$

**independent of $R$**. No matter how slowly we charge, half the energy is lost. The process is irreversible: a charged capacitor never spontaneously returns its energy to the battery. Slowing it down does not change that, so slowness cannot be what makes a process quasi-static.

The reason is that the driving imbalance is not small. At the moment the switch closes, the full voltage $V_0$ appears across the resistor, just as dumping a large heap of sand on a piston creates a large unbalanced force. The emf plays the role of the force on the piston.

**Charging in steps.** Following the sand example, charge the capacitor in $n$ small steps instead. First connect a battery of emf $V_0/n$ and wait until the capacitor is charged to $V_0/n$. Then replace it by a battery of emf $2V_0/n$ and wait again, and so on, until the last battery, of emf $V_0$. At every step the voltage across the resistor starts at only $V_0/n$.

In the $k$-th step the capacitor goes from voltage $(k-1)V_0/n$ to $kV_0/n$, so a charge $CV_0/n$ flows through the battery of emf $kV_0/n$. The heat produced in that step is

$$
Q_k = \underbrace{\frac{CV_0}{n}\cdot\frac{kV_0}{n}}_{\text{work by battery}} - \underbrace{\tfrac{1}{2}C\left(\frac{V_0}{n}\right)^2\left[k^2 - (k-1)^2\right]}_{\Delta U}
= \tfrac{1}{2}C\left(\frac{V_0}{n}\right)^2 ,
$$

the same for every step. Adding the $n$ steps,

$$
Q_{\text{heat}} = n \cdot \tfrac{1}{2}C\frac{V_0^2}{n^2} = \frac{1}{n}\cdot\tfrac{1}{2}CV_0^2 .
$$

With three steps, a third of the heat of one-step charging is produced. As $n \to \infty$ the heat goes to zero: the capacitor passes through a continuous sequence of equilibrium states, with the battery's emf always only infinitesimally above the capacitor's voltage. This is **quasi-static charging**, and in the limit the work done by the batteries, $\tfrac{1}{2}CV_0^2$, equals the increase of internal energy.

### Summary

| | One step through a large $R$ | Many small steps |
|---|---|---|
| Speed | slow | can be fast within each step |
| Driving imbalance | large ($V_0$ across $R$ at the start) | infinitesimal ($V_0/n \to 0$) |
| Heat dissipated | $\tfrac{1}{2}CV_0^2$, whatever $R$ | $\tfrac{1}{2}CV_0^2/n \to 0$ |
| Quasi-static? | no | yes, as $n \to \infty$ |

**What about processes that are not quasi-static?** The gas then has no single well-defined pressure during the process (it may be swirling, with different pressures in different places), so $\int P\,dV$ cannot even be evaluated along the process. The work done against the surroundings must instead be calculated from the external force, for example $W = \int P_{\text{ext}}\,dV$ for a gas pushing a piston against an external pressure.

A note on terminology: a quasi-static process with no dissipation at all, like the quasi-static charging above as $n \to \infty$, is also **reversible**: it can be run backwards through the same equilibrium states. Not every quasi-static process is reversible, though. A piston that is moved quasi-statically but rubs against the cylinder wall still dissipates energy through friction. We make the distinction between quasi-static and reversible processes precise in the section on reversible and irreversible processes.

## Heat

Heat is the energy exchanged between a system and its surroundings in a disordered way. Giving heat to a system does one of two things:

- it **changes the temperature** of the system, or
- it **changes the phase** of the system.

By phase we mean any thermodynamic phase: solid, liquid or gas, but also, for example, the paramagnetic and ferromagnetic phases of a magnet, or the normal and superconducting phases of a metal. Heat that changes the phase at constant temperature is *latent heat*; we will study phase changes later in the course. Here we deal with heat that changes the temperature.

### Heat capacity

Heat a substance and its temperature rises. For a small temperature change, the heat needed is found to be proportional to the change in temperature, and to the amount of substance: it takes ten times as much heat to warm 10 kg of water by one degree as to warm 1 kg. Everything else is collected into a property of the substance, its **heat capacity**, defined either per unit mass or per mole:

$$
\text{đ}Q = m\,s\,dT \qquad\text{or}\qquad \text{đ}Q = n\,C\,dT .
$$

- $s = \dfrac{1}{m}\dfrac{\text{đ}Q}{dT}$ is the **specific heat capacity**: the heat needed to raise the temperature of unit mass of the substance by one kelvin (units J kg$^{-1}$ K$^{-1}$).
- $C = \dfrac{1}{n}\dfrac{\text{đ}Q}{dT}$ is the **molar heat capacity**: the heat needed to raise the temperature of one mole by one kelvin (units J mol$^{-1}$ K$^{-1}$).

Since $m = nM$, where $M$ is the molar mass, the two are related by

$$
C = M\,s .
$$

These definitions use small changes, because the heat capacity can itself depend on the temperature. For a larger change, $Q = \int n\,C\,dT$.

### Heat depends on the path

Like work, heat is **not** a state function, and a small amount of heat is written $\text{đ}Q$. Taking a system between the same two states along different paths in general requires different amounts of heat.

It follows that **heat capacities depend on the process**. "The heat needed to raise the temperature by one kelvin" has no single answer until we say how the temperature is raised: at constant volume, at constant pressure, or some other way. The two most important are the heat capacities at constant volume and at constant pressure, $C_V$ and $C_P$. In the next section we use the first law to calculate the heat capacity of an ideal gas for each of the named processes, and find, for example, that it is zero for an adiabatic process and infinite for an isothermal one.

## A prelude to stochastic thermodynamics: Work and heat for a single particle

For the large systems of thermodynamics, the work done in a given process has a definite value: compress a litre of gas in the same way twice and you do the same work both times. What happens if the system is a *single* particle?

This is not just a thought experiment. A glass bead about a micrometre across, suspended in water, can be held in place by a tightly focused laser beam, an *optical trap* (or "optical tweezers"). Near its centre the trap acts like a spring, with potential energy

$$
V(x) = \tfrac{1}{2}k\,x^2 ,
$$

and the stiffness $k$ is set by the laser power. The bead is constantly kicked by the water molecules around it, which act as a heat bath at temperature $T$. Making the trap stiffer, from $k_1$ to $k_2$, squeezes the bead into a smaller region: it is the single-particle version of compressing a gas, with the laser playing the role of the piston.

In each run we can account for the energy exactly as before:

- **Work** is the energy we put in by changing the trap. Raising the stiffness by ${\rm d}k$ while the bead is at position $x$ raises its energy by $\text{đ}W = \tfrac{1}{2}x^2\,dk$. It is ordered: it is caused by us, through the one variable $k$ we control.
- **Heat** is the energy exchanged with the water through friction and random kicks. It is random.
- **The first law** holds in every single run: ${\rm d}U = {\rm d}W + {\rm d}Q$, where here ${\rm d}W$ is the work done *on* the bead and ${\rm d}Q$ is the heat *into* it.

The new feature is that **$W$ and $Q$ are now different in every run**, because the bead is at a different, random position each time the trap is changed. Work and heat become *random variables*. The demo below repeats the stiffening many times and builds up a histogram of the work.

<div class="eq-demo" data-demo="trap-work"></div>

{% include find-page.html slug="demo-trap-work" %}
*Curious how this simulation works? See [{{ found_page.title }}]({{ found_page.url | relative_url }}): the model, how work and heat are measured in each run, and where the "slow value" comes from.*

The dashed line marks the work done in a very slow (quasi-static) stiffening, $\tfrac{1}{2}k_BT\ln(k_2/k_1)$. Things to try:

- **Watch one run.** The lower-left chart shows the work, the heat and the change in energy during the last completed run. $W$ rises steadily as the trap stiffens, $Q$ jumps about randomly, and $\Delta U = W + Q$ at every instant.
- **Make it slow.** Drag the duration $\tau$ to its largest value. The average work approaches the slow value and the histogram narrows around it: a slow process is a quasi-static one, as for a gas.
- **Make it fast.** Drag $\tau$ to its smallest value. The trap is stiffened before the bead has time to move, the average work rises towards $\tfrac{1}{2}(k_2 - k_1)\,k_BT/k_1$, and the extra work is eventually dissipated into the water as heat.
- **Look at single runs.** With one bead, the work in an individual run is often *less* than the slow value, even when the stiffening is fast. For a single particle the fluctuations are of the same size as the work itself, of order $k_BT$.
- **Go from one particle to many.** Set "Beads per run" to 100, so that each run stiffens the trap on 100 beads at once and the histogram shows the work per bead. The distribution becomes narrow, and in a fast stiffening no run does less than the slow value any more. As the system grows, the fluctuations shrink in proportion to $1/\sqrt{N}$, and the sharp, definite statements of thermodynamics are recovered.

The study of work, heat and their fluctuations in small systems is called **stochastic thermodynamics**. The fluctuations obey some remarkable exact relations, which we will meet in the part of the course on non-equilibrium statistical mechanics.

## Exercises

1. One mole of ideal gas expands quasi-statically and isothermally at temperature $T$ from $V_1$ to $V_2$. Show that the work done by the gas is $W = RT\ln(V_2/V_1)$.
2. Verify the polytropic formula for the work, and check that it reproduces the isobaric result for $x = 0$.
3. The same gas as in exercise 1 instead expands *suddenly* from $V_1$ to $V_2 = 2V_1$ against a constant external pressure equal to its final pressure, starting and ending at temperature $T$. Find the work done against the surroundings, and compare it with the quasi-static result.
4. A $10\ \mu$F capacitor is charged to 100 V from an ideal 100 V battery through a resistor. How much heat is produced if the resistance is $1\ \Omega$? If it is $1\ \text{M}\Omega$? How long does the charging take in each case? How much heat is produced if it is charged in 10 equal steps instead?
5. A capacitor charged to $V_0$ is connected through a resistor to an identical uncharged capacitor. Find the final charges and the heat produced. Does the answer depend on the resistance?
6. Is $\text{đ}F = y\,dx + 2x\,dy$ an exact differential? What about $y\,dx + x\,dy$? (A combination $A\,dx + B\,dy$ is exact when $\partial A/\partial y = \partial B/\partial x$.)
7. The specific heat capacity of water is about $4186\ \text{J kg}^{-1}\text{K}^{-1}$. Find its molar heat capacity, and the heat needed to warm 2 litres of water from 20 °C to 100 °C.

<details markdown="1">
<summary>Answers</summary>

1. $P = RT/V$, so $W = \int_{V_1}^{V_2} RT\,dV/V = RT\ln(V_2/V_1)$.
2. With $P = P_1V_1^x/V^x$, $W = P_1V_1^x\left[\dfrac{V^{1-x}}{1-x}\right]_{V_1}^{V_2} = \dfrac{P_1V_1 - P_2V_2}{x - 1}$, using $P_1V_1^x = P_2V_2^x$. For $x = 0$, $P_1 = P_2 = P$ and $W = P(V_2 - V_1)$.
3. $P_{\text{ext}} = P_2 = RT/2V_1$, so $W = P_{\text{ext}}(V_2 - V_1) = RT/2 \approx 0.50\,RT$. The quasi-static expansion gives $RT\ln 2 \approx 0.69\,RT$. The sudden expansion does less work.
4. $\tfrac{1}{2}CV_0^2 = 0.05$ J for either resistance. The time constant is $RC = 10\ \mu$s for $1\ \Omega$ and 10 s for $1\ \text{M}\Omega$; charging takes a few time constants. In 10 steps, $0.005$ J.
5. Each capacitor ends with $CV_0/2$. The energy falls from $\tfrac{1}{2}CV_0^2$ to $\tfrac{1}{4}CV_0^2$, so $\tfrac{1}{4}CV_0^2$ is dissipated, whatever the resistance.
6. $y\,dx + 2x\,dy$: $\partial y/\partial y = 1 \neq \partial(2x)/\partial x = 2$, so it is not exact. $y\,dx + x\,dy = d(xy)$ is exact.
7. $C = Ms = (0.018)(4186) \approx 75\ \text{J mol}^{-1}\text{K}^{-1}$. $Q = ms\,\Delta T = (2)(4186)(80) \approx 6.7 \times 10^5$ J.

</details>

<script src="{{ '/assets/js/demos.js' | relative_url }}" defer></script>
