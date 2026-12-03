---
title: The second law of thermodynamics
layout: course-section
---

The first law says that energy is conserved. It says nothing about which processes actually happen. Turning all of a quantity of heat into work would conserve energy perfectly well, yet no engine has ever done it. The **second law of thermodynamics** captures what the first law leaves out.

## What the second law explains

The second law grew out of the study of engines, but it explains much more.

**Why no engine is 100% efficient.** However engines were designed, some heat always had to be rejected to a cold reservoir. This turned out not to be a failure of engineering but a law of nature.

**Why some processes happen only one way.** Iron rusts; milk mixes into coffee; heat flows from a hot cup into a cold room. These are **spontaneous** processes: they happen by themselves, in one direction only. Reversing them is not forbidden outright, but it always costs something. Salt can be removed from sea water, for example by reverse osmosis, but only by doing work on it, supplied as electrical energy.

**Why time has a direction.** The microscopic laws of motion, classical or quantum, are *time-reversal symmetric*: replace $t$ by $-t$ and the equations look the same, so a film of colliding molecules makes equal sense run forwards or backwards. A film of a glass shattering does not. Seen run backwards, with the pieces leaping together and the milk flowing back up into the glass, it is obviously a film run in reverse. For large systems the forward and backward directions of time are not equivalent, and it is the second law that distinguishes them.

## Two statements of the second law

The second law has been stated in several equivalent ways. The two classic statements are due to Clausius and to Kelvin and Planck.

> **Clausius statement.** No cyclic process is possible whose sole result is the transfer of heat from a colder body to a hotter body.

In other words, heat does not flow from cold to hot by itself: a refrigerator needs work to run. The corollary is that **heat flows spontaneously only from hot to cold**.

> **Kelvin–Planck statement.** No cyclic process is possible whose sole result is the absorption of heat from a reservoir and its complete conversion into work.

In other words, **no engine can be 100% efficient**: some heat must always be rejected to a colder reservoir.

(Kelvin is the same Lord Kelvin who is said to have declared, around 1900, that physics was essentially complete, shortly before relativity and quantum mechanics arrived.)

## The two statements are equivalent

The statements look quite different: one is about heat flow, the other about turning heat into work. But each implies the other. To show this, we show that a device violating either statement could be combined with an ordinary device to violate the other.

### A violation of Clausius implies a violation of Kelvin–Planck

Suppose some device, call it $X$, violates the Clausius statement: in each cycle it takes heat $Q$ from the cold reservoir and delivers it to the hot reservoir, with no work done on it.

Now run an ordinary engine between the same two reservoirs, arranged so that in each cycle it takes heat $Q_H$ from the hot reservoir, does work $W = Q_H - Q$, and rejects exactly $Q$ to the cold reservoir.

Look at the two together. The cold reservoir receives $Q$ from the engine and loses $Q$ to device $X$: no net change. The hot reservoir loses $Q_H$ and gains $Q$: a net loss of $Q_H - Q$. And work $W = Q_H - Q$ is done. The combination takes heat from a single reservoir and turns all of it into work, violating the Kelvin–Planck statement.

### A violation of Kelvin–Planck implies a violation of Clausius

Suppose some engine, call it $Y$, violates the Kelvin–Planck statement: in each cycle it takes heat $Q$ from the hot reservoir and turns all of it into work $W = Q$.

Use this work to drive an ordinary refrigerator, which takes heat $Q_C$ from the cold reservoir and, with the work $W$ done on it, delivers $Q_C + W$ to the hot reservoir.

Together, the hot reservoir loses $Q$ to engine $Y$ and gains $Q_C + Q$ from the refrigerator: a net gain of $Q_C$. The cold reservoir loses $Q_C$. No net work is done from outside. The combination moves heat $Q_C$ from cold to hot with no other effect, violating the Clausius statement.

So the two statements stand or fall together: they are two faces of a single law.

In the next section we turn the second law into a quantitative statement, through Clausius's theorem and a new state function, the **entropy**.

## Exercises

1. A refrigerator removes 300 J of heat from its interior for every 100 J of electrical work it uses. How much heat does it deliver to the kitchen? Does it violate either statement of the second law?
2. An inventor claims an engine that takes 1000 J from a reservoir at 400 K, rejects 500 J at 300 K and does 500 J of work per cycle. Is this possible? (Use Carnot's theorem from the previous section.)
3. Give two everyday examples of spontaneous processes, and say what would be needed to reverse each one.

<details markdown="1">
<summary>Answers</summary>

1. $300 + 100 = 400$ J. It violates neither statement: heat flows from cold to hot, but only because work is done.
2. Its efficiency would be 50%, but the Carnot limit is $1 - 300/400 = 25\%$. The claim is impossible.
3. For example: a hot drink cooling (reversed only with a heat pump, which needs work); sugar dissolving in tea (reversed only by, for example, evaporating the water, which needs heat and leaves the sugar crystallised elsewhere).

</details>
