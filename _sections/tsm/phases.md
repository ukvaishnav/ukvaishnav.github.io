---
title: Phases and phase diagrams
layout: course-section
---

## What is a phase?

Ice, liquid water and steam are three **phases** of the same substance, H$_2$O. A phase is a form of a substance that is uniform (homogeneous) throughout and is distinguished from other forms by its thermodynamic properties, such as density, entropy or magnetisation. A precise general definition is surprisingly elusive, and the word is used somewhat differently in different fields, but the examples make the idea clear:

- **Solid, liquid and gas** (and plasma) are the familiar phases of matter.
- Even the solid can have several phases. Ice exists in more than a dozen crystalline forms (ice I, II, III, …), stable at different temperatures and pressures, which differ in how the H$_2$O molecules are arranged. Ordinary ice, with its six-fold symmetric snowflakes, is just one of them.
- **Magnetic phases**: a piece of iron is *ferromagnetic* below about 770 °C and *paramagnetic* above it. Antiferromagnets have yet another ordered phase.
- **Superconductivity**: below a critical temperature, many metals enter a *superconducting* phase with zero electrical resistance.
- **Bose–Einstein condensation**: a gas of bosons cooled until most of the particles occupy the ground state forms a new phase, the Bose–Einstein condensate.

Note the difference between a *phase* and a *property*. Compressibility is a property; liquid water is a phase, and we can ask for the compressibility of water in its liquid phase or in its solid phase. People do say that a material "has superconducting properties" below its critical temperature, but superconductivity is a thermodynamic phase of the material, just as ferromagnetism is. Thermodynamics describes phases and the transitions between them very generally; *which* materials can become superconducting, for example, is a question for condensed matter physics.

## Coexistence of two phases

Heat water to 100 °C at atmospheric pressure, keep adding heat, and it turns into steam. Stop adding heat halfway, and the liquid and the vapour **coexist** in equilibrium. Molecules keep passing back and forth between the two phases, but on average the amount in each stays fixed.

What does equilibrium between two phases require? Consider first a simpler situation: a box divided by a movable, thermally insulating piston, with gas on both sides. The piston moves until the total energy is a minimum with respect to shifting volume from one side to the other. Since $dV_1 = -dV_2$, this requires

$$
\frac{\partial U_1}{\partial V_1} = \frac{\partial U_2}{\partial V_2}
\quad\Longrightarrow\quad
P_1 = P_2 .
$$

The pressures balance. In the same way, if heat can flow between the two parts, the temperatures must be equal, $T_1 = T_2$. And if **particles** can move between them, as molecules move between liquid and vapour, the same argument with $dN_1 = -dN_2$ gives

$$
\frac{\partial U_1}{\partial N_1} = \frac{\partial U_2}{\partial N_2}
\quad\Longrightarrow\quad
\mu_1 = \mu_2 .
$$

> **Phase coexistence.** Two phases in equilibrium have the same temperature, the same pressure and the same chemical potential:
>
> $$
> T_1 = T_2, \qquad P_1 = P_2, \qquad \mu_1(T, P) = \mu_2(T, P) .
> $$

Just as a pressure difference drives the piston, a difference in chemical potential drives particles from one phase to the other, from the phase of higher $\mu$ to the phase of lower $\mu$. Since $\mu = G/N$, the condition says that the **Gibbs free energy per particle** is the same in both phases.

Each chemical potential is a function of $T$ and $P$, so $\mu_1(T, P) = \mu_2(T, P)$ is one equation relating $T$ and $P$. Its solution is a curve in the $P$–$T$ plane, $P = P_{\text{coex}}(T)$: the **coexistence curve**.

## The phase diagram

A **phase diagram** shows which phase is stable at each temperature and pressure. For a typical substance it looks like this:

- Three regions, where the solid, the liquid and the gas are stable.
- Three coexistence curves separating them: the melting curve (solid–liquid), the boiling or vaporisation curve (liquid–gas) and the sublimation curve (solid–gas).
- The **triple point**, where the three curves meet and all three phases coexist. For water it is at 0.01 °C and 611 Pa.
- The **critical point**, where the liquid–gas curve simply *ends*. For water it is at 374 °C and 218 atm; for carbon dioxide, at 31 °C and 73 atm.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/phase-diagram.svg' | relative_url }}" alt="A pressure-temperature phase diagram with solid, liquid and gas regions, the triple point, the critical point and a supercritical region">
  <figcaption>A typical phase diagram. Crossing the liquid–gas curve (orange arrow) causes abrupt condensation; going round the critical point (dashed blue path) changes gas into liquid with no transition at all. (Water is an exception in that its melting curve slopes slightly backwards.)</figcaption>
</figure>

### Beyond the critical point

Follow a path in the $P$–$T$ plane that crosses the liquid–gas coexistence curve. At the crossing the substance changes abruptly: a gas that filled its container condenses into a much denser liquid, which settles at the bottom under gravity with a sharp surface (the meniscus) separating it from the vapour above. The density jumps.

Now take a path that goes *around* the end of the curve, through temperatures and pressures above the critical point. Nothing abrupt happens anywhere along it, yet it connects the same gas to the same liquid. Above the critical point there is no distinction between liquid and gas at all: the substance is a **supercritical fluid**. It fills its container like a gas, but it can be as dense as a liquid, and it mixes the properties of both (it is viscous like a liquid but diffuses like a gas).

This can be watched directly. In a sealed tube of liquid carbon dioxide, a clear meniscus separates the liquid from its vapour. As the tube is heated towards 31 °C, the meniscus fades and vanishes, and the contents become a single uniform fluid. On cooling again, the fluid turns cloudy and the meniscus reappears as the liquid condenses out.

Note that even a "sealed" liquid always has vapour above it. Some molecules in the liquid always have enough energy to escape through the surface, which is why you can smell a liquid as soon as you open its bottle. The pressure of this vapour, in equilibrium with the liquid, is the **vapour pressure**, and it lies exactly on the coexistence curve.

In the next sections we see how the slope of a coexistence curve is related to measurable quantities (the Clausius–Clapeyron equation), and how phase transitions are classified.

## Exercises

1. Explain why a pot of water on a stove stays at 100 °C while it boils, however strongly it is heated.
2. Use the coexistence condition $\mu_1 = \mu_2$ to argue that, at a triple point, the temperature and pressure are completely fixed.
3. At the triple point of water, can you change the temperature slightly while keeping all three phases present? Can you on the boiling curve?

<details markdown="1">
<summary>Answers</summary>

1. Coexisting liquid and vapour at atmospheric pressure must have $T = T_{\text{coex}}(1\text{ atm}) = 100$ °C. The extra heat turns more liquid into vapour (latent heat) instead of raising the temperature.
2. Three coexisting phases require $\mu_1 = \mu_2 = \mu_3$: two equations for the two unknowns $T$ and $P$, which fix both.
3. At the triple point, no: $T$ and $P$ are fixed. On the boiling curve, yes, but only by changing the pressure along with it: one equation, two variables, leaves one free.

</details>
