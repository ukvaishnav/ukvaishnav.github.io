---
title: Sample spaces, events and probability
layout: course-section
---

Statistical mechanics describes systems far too large to follow molecule by molecule, so it describes them with probabilities. Before we can use probability with confidence we need its basic language. Most of it will look familiar, but it pays to be precise, because the later parts of the course, especially non-equilibrium statistical mechanics, rely on it heavily.

## Sample space

> The **sample space** $\Omega$ of an experiment is the collection of all its possible outcomes.

Some examples:

| Experiment | Sample space |
|---|---|
| Rolling an ordinary die | $\{1, 2, 3, 4, 5, 6\}$ |
| Tossing a coin twice | $\{HH, HT, TH, TT\}$ |
| Measuring $v_x$ for a molecule of a gas | $(-\infty, \infty)$ |
| Measuring the kinetic energy of a body | $[0, \infty)$ |
| Measuring the maximum height of a projectile | $[0, \infty)$ |

"All possible" outcomes means possible according to what we know and how we have defined our quantities. We take the kinetic energy $\tfrac{1}{2}mv^2$ to be non-negative because no free particle of negative mass has ever been found. If one were, we would have to enlarge the sample space. A sample space reflects our definitions and our experience, and it can be revised.

## Events

> An **event** is a subset of the sample space.

In physical terms, an event is a set of outcomes of a measurement that we are interested in. For a die, "an even number" is the event $\{2, 4, 6\}$. For a gas molecule, "moving in the positive $x$ direction" is the event $v_x \in (0, \infty)$, a subset of the sample space $(-\infty, \infty)$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-sample-space.svg' | relative_url }}" alt="Six die faces inside a box labelled Omega, with the even faces enclosed in an orange region labelled event E">
  <figcaption>The sample space of a die roll, and the event "an even number" as a subset of it.</figcaption>
</figure>

A quantity whose value is the outcome of an experiment, such as the number on a die or the velocity of a molecule, is called a **random variable**. It is **discrete** if it takes separate values (the die) and **continuous** if it takes values in a continuous range (the velocity).

## Probability

Each event $E$ is assigned a **probability** $P(E)$, a number obeying three rules:

1. **Non-negativity:** $P(E) \geq 0$.
2. **Normalisation:** $P(\Omega) = 1$. Something in the sample space is certain to happen.
3. **Additivity:** if two events $A$ and $B$ are **mutually exclusive** (they cannot happen together, so they share no outcomes), then
   $$
   P(A \cup B) = P(A) + P(B) .
   $$

It follows that $0 \leq P(E) \leq 1$ for every event.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-venn-events.svg' | relative_url }}" alt="Two Venn diagrams: two separate circles A and B, and two overlapping circles">
  <figcaption>Probabilities add simply only for mutually exclusive events. If the events overlap, adding $P(A)$ and $P(B)$ counts the overlap twice.</figcaption>
</figure>

### A working definition

How do we find the probabilities in the first place? When we have no reason to favour one outcome over another, we use the familiar definition:

$$
P(E) = \frac{\text{number of outcomes in } E}{\text{total number of outcomes}} .
$$

For a fair coin, $P(H) = P(T) = \tfrac{1}{2}$. For two tosses, each of $HH$, $HT$, $TH$, $TT$ has probability $\tfrac{1}{4}$.

This definition assumes all outcomes are **equally likely**. A biased coin or a loaded die breaks that assumption, and then the probabilities have to be found from measurement, or from more information about the system. Bayes' theorem, later in this chapter, is the tool for updating probabilities as information comes in. In statistical mechanics, the assumption that all accessible microstates of an isolated system are equally likely will be our central postulate.

### Discrete random variables

If a random variable $x$ takes discrete values $x_1, x_2, \dots$, the events "$x = x_i$" are mutually exclusive and together make up the whole sample space. So their probabilities add up to one:

$$
\sum_i P(x_i) = 1 .
$$

This is the **normalisation condition**. The function $P(x_i)$ is the **probability distribution** of $x$.

### Continuous random variables

For a continuous variable, the probability of any single exact value is zero: a velocity is never *exactly* 1.000… m/s. Instead we ask for the probability that $x$ lies in a small interval, between $x$ and $x + dx$:

$$
P(x < \text{value} < x + dx) = p(x)\,dx .
$$

The function $p(x)$ is the **probability density** (often abbreviated PDF, for probability density function). It is a probability *per unit* $x$, so it has the units of $1/x$ and can be larger than 1. The normalisation condition becomes an integral over the sample space:

$$
\int_\Omega p(x)\,dx = 1 .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-discrete-continuous.svg' | relative_url }}" alt="Left: bar chart of the probabilities of the sum of two dice. Right: a bell-shaped density with a thin orange strip under it">
  <figcaption>A discrete variable has a probability for each value; a continuous variable has a probability density, and probabilities are areas under it.</figcaption>
</figure>

## Independent events

Roll two fair dice. The probability of getting 3 on the first and 6 on the second is $\tfrac{1}{36}$: one outcome out of the $6 \times 6 = 36$ equally likely pairs. This is exactly

$$
P(x_1 = 3) \times P(x_2 = 6) = \frac{1}{6} \times \frac{1}{6} .
$$

This works because what one die shows has no influence on the other: the two outcomes are **independent**.

> If two random variables $x_1$ and $x_2$ are independent, their **joint probability** is the product of their individual probabilities:
>
> $$
> P(x_1, x_2) = P(x_1)\,P(x_2) .
> $$

We will return to joint probabilities, and to what happens when variables are *not* independent, in a later section.

## Worked problems

> **1.** A biased four-sided die shows 1, 2 and 3 with probabilities $\tfrac{1}{3}$, $\tfrac{1}{2}$ and $\tfrac{1}{8}$. What is the probability that it shows 4?

By normalisation, $P(4) = 1 - \tfrac{1}{3} - \tfrac{1}{2} - \tfrac{1}{8} = \dfrac{24 - 8 - 12 - 3}{24} = \dfrac{1}{24}$.

> **2.** Two fair dice are rolled. What is the probability that the numbers add up to 10?

Make a table of the 36 equally likely outcomes, with the first die along one side, the second along the other, and their sum in each cell. The sum is 10 in exactly three cells: (4, 6), (5, 5) and (6, 4). So

$$
P(\text{sum} = 10) = \frac{3}{36} = \frac{1}{12} .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-two-dice.svg' | relative_url }}" alt="A six by six grid of the sums of two dice, with the three cells containing 10 highlighted">
  <figcaption>All 36 outcomes of rolling two dice. Three of them give a sum of 10.</figcaption>
</figure>


## Exercises

1. Three fair coins are tossed. List the sample space and find the probability of getting exactly two heads.
2. Two fair dice are rolled. Which sum is most likely, and what is its probability?
3. A random variable has probability density $p(x) = Ce^{-x}$ for $x \geq 0$ (and zero for $x < 0$). Find $C$, and the probability that $x > 2$.
4. Can a probability density be larger than 1? Can a probability?

<details markdown="1">
<summary>Answers</summary>

1. $\{HHH, HHT, HTH, THH, HTT, THT, TTH, TTT\}$; three outcomes have exactly two heads, so the probability is $3/8$.
2. 7, with probability $6/36 = 1/6$.
3. $\int_0^\infty Ce^{-x}\,dx = C = 1$. $P(x > 2) = \int_2^\infty e^{-x}\,dx = e^{-2} \approx 0.135$.
4. A density can: for example $p(x) = 2$ on $[0, \tfrac{1}{2}]$ is normalised. A probability cannot exceed 1.

</details>
