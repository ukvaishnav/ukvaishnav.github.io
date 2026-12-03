---
title: Joint, marginal and conditional probabilities
layout: course-section
---

Often we care about two or more random variables at once: the numbers on two dice, the position and the velocity of a molecule, whether a patient has a disease and whether a test comes out positive. This section introduces the tools for handling several random variables together.

## Joint probability

The **joint probability** $P(x, y)$ is the probability that the random variable $x$ takes a particular value *and* $y$ takes a particular value. (For continuous variables it is a joint density, $p(x, y)\,dx\,dy$.) It is normalised over both variables:

$$
\sum_{x}\sum_{y} P(x, y) = 1 .
$$

When $x$ and $y$ are **independent**, the joint probability factorises, $P(x, y) = P(x)\,P(y)$, as we saw for two dice. In general it does not.

## Marginal probability

From the joint probability we can recover the probability of $x$ alone by adding up over all possible values of $y$:

$$
P(x) = \sum_y P(x, y)
\qquad\text{or}\qquad
p(x) = \int p(x, y)\,dy .
$$

This is called **marginalisation**, and $P(x)$ is the **marginal probability**. (The name comes from writing the joint probabilities in a table and the row sums in its margin.)

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-joint-marginals.svg' | relative_url }}" alt="A five by five grid of joint probabilities shaded by size, with bar charts of the column sums above and row sums to the right">
  <figcaption>A joint distribution $P(x, y)$ and its two marginals. Adding up each column gives $P(x)$ (top); adding up each row gives $P(y)$ (right). Here $x$ and $y$ are correlated: large $x$ tends to go with large $y$.</figcaption>
</figure>

## Conditional probability

The **conditional probability** $P(y \mid x)$, read "the probability of $y$ given $x$", is the probability that $y$ takes a particular value, *given* that we already know the value of $x$. Knowing $x$ restricts us to the part of the sample space where $x$ has that value, and within it we ask how often $y$ occurs. So the joint probability splits as

$$
P(x, y) = P(x)\,P(y \mid x) = P(y)\,P(x \mid y) .
$$

This is the **product rule**: the probability that both happen is the probability of the first, times the probability of the second given the first.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-conditional.svg' | relative_url }}" alt="Left: overlapping regions A and B inside the sample space. Right: region B alone, with the part overlapping A shaded">
  <figcaption>Conditioning on $B$ throws away every outcome outside $B$: $B$ becomes the new sample space, and the probability of $A$ is the fraction of it that $A$ occupies.</figcaption>
</figure>

If $x$ and $y$ are independent, knowing $x$ tells us nothing about $y$, so $P(y \mid x) = P(y)$ and the product rule reduces to $P(x, y) = P(x)P(y)$.

## Example: a coin and its mirror image

> A fair coin is tossed in front of a mirror. Let $c$ describe the coin and $c'$ its mirror image, with heads $= 0$ and tails $= 1$. Find $\langle c\,c' \rangle$.

An average of a product of two random variables, like $\langle c\,c' \rangle$, is called a **correlation**. To calculate it we need the joint distribution:

$$
\langle c\,c' \rangle = \sum_{c,\,c'} c\,c'\,P(c, c') .
$$

Find the joint probabilities with the product rule:

- $P(0, 0) = P(c = 0)\,P(c' = 0 \mid c = 0) = \tfrac{1}{2} \times 1 = \tfrac{1}{2}$: if the coin shows heads, the image certainly does too.
- $P(0, 1) = P(c = 0)\,P(c' = 1 \mid c = 0) = \tfrac{1}{2} \times 0 = 0$.
- Similarly $P(1, 1) = \tfrac{1}{2}$ and $P(1, 0) = 0$.

The probabilities add up to 1, as they must. Then

$$
\langle c\,c' \rangle = 0 \times 0 \times \tfrac{1}{2} + 1 \times 1 \times \tfrac{1}{2} = \tfrac{1}{2} .
$$

Compare two *independent* fair coins, for which $P(c, c') = \tfrac{1}{4}$ in every cell and $\langle c\,c' \rangle = \tfrac{1}{4} = \langle c \rangle\langle c' \rangle$. The coin and its image are perfectly correlated, and the correlation shows up as $\langle c\,c' \rangle \neq \langle c \rangle\langle c' \rangle$. The difference,

$$
\langle c\,c' \rangle - \langle c \rangle\langle c' \rangle ,
$$

is the **covariance**: zero for independent variables, here $\tfrac{1}{2} - \tfrac{1}{4} = \tfrac{1}{4}$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-coin-mirror.svg' | relative_url }}" alt="Two 2 by 2 tables of joint probabilities: the coin and its mirror image have 1/2 on the diagonal and 0 elsewhere; two independent coins have 1/4 everywhere">
  <figcaption>Joint probabilities for a coin and its mirror image (left) and for two independent coins (right). Both have the same marginals, half heads and half tails, but very different joint distributions.</figcaption>
</figure>

## Exercises

1. Two fair dice are rolled. Let $x$ be the number on the first and $s$ the sum. Find $P(s = 8)$ by marginalisation, and $P(x = 3 \mid s = 8)$.
2. Show that if $P(y \mid x) = P(y)$ for all $x$ and $y$, then $\langle xy \rangle = \langle x \rangle\langle y \rangle$.
3. A bag holds 3 red and 2 blue balls. Two are drawn without replacement. Find the probability that both are red, using the product rule.

<details markdown="1">
<summary>Answers</summary>

1. $P(s = 8) = \sum_x P(x, s = 8)$: the pairs (2,6), (3,5), (4,4), (5,3), (6,2) give $5/36$. $P(x = 3 \mid s = 8) = P(x = 3, s = 8)/P(s = 8) = (1/36)/(5/36) = 1/5$.
2. Then $P(x, y) = P(x)P(y)$, and the double sum $\sum xy\,P(x)P(y)$ factorises.
3. $P(\text{red, red}) = \tfrac{3}{5} \times \tfrac{2}{4} = \tfrac{3}{10}$.

</details>
