---
title: "Types of processes: Reversible, quasi-static and irreversible processes"
layout: course-section
---

A **thermodynamic process** takes a system from one equilibrium state to another. We have already seen that the *way* this is done matters: it decides how much work is done and how much heat flows. In this section we classify processes into three kinds and study the cleanest example of an irreversible process, the free expansion of a gas.

## Three kinds of process

### Reversible processes

> A process is **reversible** if the system is in equilibrium at every moment during it, and if reversing the driving forces by an infinitesimal amount takes the system back along the same path, *and* returns the surroundings to their original state as well.

The "driving forces" are the generalised thermodynamic forces that cause the change. To change the volume, the force is the pressure difference; to transfer heat, it is a temperature difference. Each thermodynamic variable has a conjugate force of this kind, and we will meet more such pairs later.

A truly reversible process is an idealisation. Any real process involves *change*, which requires the system to be at least slightly out of equilibrium. Reversible processes are a conceptual limit, never found exactly in nature.

### Quasi-static processes

The closest we can get in practice is a **quasi-static** process. To take a system from state $A$ to state $B$ quasi-statically, we break the change into many small steps, say $n$ of them. Each step is itself abrupt and irreversible: the driving force changes suddenly, by a small amount, and the system then settles into a new equilibrium state (this is the sand-on-the-piston picture from the section on work and heat). The sequence of these small steps makes up the quasi-static process.

As $n \to \infty$, with the initial and final states fixed, the process approaches a reversible one, provided there is no friction or other dissipation along the way. The limit can never be reached in practice, but quasi-static processes can approximate reversible ones as closely as we like.

### Irreversible processes

> An **irreversible** process is one that cannot be undone without leaving a change in the surroundings.

For example, let a gas expand rapidly from $V_0$ to $V_1$, then compress it back to $V_0$ by raising the outside pressure. The gas returns to its original state, but because of the energy exchanged with the surroundings during the two rapid steps, the surroundings do not. Irreversible processes are also called **spontaneous**: they simply happen, in one direction only. Every real process is, to some degree, irreversible.

### A first look at entropy

These three kinds of process can be distinguished by a thermodynamic quantity called **entropy**, $S$, which we will define properly later. Divide the universe into the system and its surroundings (or environment), and let

$$
S_{\text{total}} = S_{\text{system}} + S_{\text{surroundings}} .
$$

Then, as we will show:

| Process | Change in total entropy |
|---|---|
| Reversible | $\Delta S_{\text{total}} = 0$ |
| Irreversible | $\Delta S_{\text{total}} > 0$ |
| Quasi-static, $n$ steps | $\Delta S_{\text{total}} \propto 1/n$, which tends to zero as $n \to \infty$ |

Compare the heat dissipated when a capacitor is charged in $n$ steps, which also fell as $1/n$. Since every process is either reversible or irreversible, $\Delta S_{\text{total}} \geq 0$ always. That is one form of the **second law of thermodynamics**, which we will derive from the Clausius theorem.

## Free expansion

There is no cleaner example of an irreversible process than a gas expanding into a vacuum.

A rigid, thermally insulated box is divided by a partition into two equal compartments. One holds a gas; the other is empty. Now we puncture the partition. The gas rushes into the empty half, and after a while it fills the whole box uniformly and settles into a new equilibrium state.

### Energy accounting

- **Work.** As the gas rushes into the vacuum, it pushes on nothing. The box is rigid, so no work is done on or by the surroundings: $W = 0$. (Even if a light, movable piston separated the gas from the vacuum, the piston would have nothing to push against, and the gas would still do no work on the surroundings.)
- **Heat.** The walls are insulating (*adiabatic*), so $Q = 0$.
- **Internal energy.** By the first law, $\Delta U = Q - W = 0$.

For an ideal gas $U = \tfrac{f}{2}nRT$ depends only on $T$, so

$$
T_f = T_i .
$$

The temperature of the gas is the same at the end as at the beginning. Since $PV = nRT$, doubling the volume halves the pressure: $P_f = P_i/2$.

### The gas does not follow the isotherm

It is tempting to draw this process on a $P$–$V$ diagram as the isotherm from $(P_i, V_i)$ to $(P_i/2, 2V_i)$. That is wrong. Only the **end points** lie on that isotherm. In between, the gas is not in equilibrium at all, so it has no single pressure or temperature and cannot be represented by any point on the diagram.

To see that the gas is out of equilibrium, imagine pressure gauges placed throughout the box just after the partition is punctured. In equilibrium every intensive variable, pressure included, has the same value everywhere. Here it does not: molecules rushing into the empty half meet almost nothing, and register nearly zero pressure, while molecules at the far end of the full half have not yet "noticed" the puncture and still exert the original pressure.

Nor can free expansion be broken into a sequence of small quasi-static steps. If we moved the partition slowly, a little at a time, letting the gas settle after each step, the gas would push on the moving partition and do work: that would be a different process altogether (a quasi-static adiabatic expansion, in which the gas cools).

### $\int P\,dV$ is not the work

Suppose someone insists on calculating $\int P\,dV$ along the isotherm joining the end points. They would get

$$
\int_{V_i}^{2V_i} P\,dV = nRT\ln 2 \neq 0 ,
$$

whereas the actual work done in free expansion is zero. This shows clearly that

> $W = \int P\,dV$ only for quasi-static (reversible) processes.

There is a similar relation for heat, $Q = \int T\,dS$, which also holds only for reversible processes. In free expansion the temperature is the same at both ends while the entropy increases, so $\int T\,dS$ along the isotherm is non-zero, yet the heat is zero. We will come back to this when we study entropy.

### Comparison

Take the same initial and final states and compare free expansion with a quasi-static isothermal expansion (the gas pushing a piston slowly while in contact with a heat bath at $T$):

| | Free expansion | Quasi-static isothermal expansion |
|---|---|---|
| Work done by the gas | $0$ | $nRT\ln 2$ |
| Heat absorbed | $0$ | $nRT\ln 2$ |
| $\Delta U$ | $0$ | $0$ |
| Intermediate states | not equilibrium | equilibrium (on the isotherm) |
| Reversible? | no | yes, in the limit |

Both processes have $\Delta U = 0$, because $U$ is a state function. The work and the heat are completely different.

For a real gas, whose molecules attract one another, the temperature drops slightly in a free expansion: some kinetic energy is used to pull the molecules apart. This is the *Joule effect*, and measuring it is one way to detect deviations from ideal-gas behaviour.

## Exercises

1. Which of the following processes are (approximately) reversible: (a) a gas compressed very slowly by a frictionless piston, (b) heat flowing from a hot body to a cold one, (c) a pendulum swinging in air, (d) a capacitor charged directly from a battery through a large resistor, (e) ice melting in a room at 0 °C?
2. Two moles of ideal gas undergo free expansion from 10 L to 30 L at an initial temperature of 300 K. Find $W$, $Q$, $\Delta U$, and the final temperature and pressure.
3. After a free expansion from $V$ to $2V$, the gas is compressed quasi-statically and isothermally back to $V$. Find the work done on the gas and the heat that flows to the surroundings in the compression. Has everything returned to its original state?
4. Why can't the gas in a free expansion be described by a point on a $P$–$V$ diagram while it is expanding?

<details markdown="1">
<summary>Answers</summary>

1. (a) Yes, in the limit of slowness with no friction. (b) No: heat flows spontaneously only from hot to cold. (c) No: air resistance dissipates energy. (d) No: half the energy is dissipated, whatever the resistance. (e) Yes, approximately: the temperature difference driving the heat flow is infinitesimal.
2. $W = 0$, $Q = 0$, $\Delta U = 0$. $T_f = 300$ K. $P_f = nRT/V_f = (2)(8.314)(300)/(0.03) \approx 1.66 \times 10^5$ Pa.
3. The work done on the gas is $nRT\ln 2$, and the same amount of heat $nRT\ln 2$ flows to the surroundings (since $\Delta U = 0$). The gas is back in its original state, but the surroundings have received heat $nRT\ln 2$ and have done work $nRT\ln 2$ on the gas: they have changed. The cycle as a whole is irreversible, because of the free expansion.
4. A point on the diagram represents an equilibrium state, with a single, uniform pressure and volume. During the expansion the pressure differs from place to place, so no single value of $P$ describes the gas.

</details>
