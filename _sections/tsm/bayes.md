---
title: "Bayes' theorem"
layout: course-section
---

## The theorem

The product rule from the previous section gives the joint probability in two ways:

$$
P(x, y) = P(x)\,P(y \mid x) = P(y)\,P(x \mid y) .
$$

Equating them gives **Bayes' theorem**:

> $$
> P(x \mid y) = \frac{P(y \mid x)\,P(x)}{P(y)} .
> $$

It turns a conditional probability around. We often know $P(y \mid x)$, for example how likely a symptom is given a disease, but want $P(x \mid y)$, how likely the disease is given the symptom. The denominator is found by marginalisation:

$$
P(y) = \sum_{x} P(x, y) = \sum_{x} P(x)\,P(y \mid x) .
$$

Bayes' theorem is used everywhere: in medical diagnosis, where many diseases share the same symptoms; in spam filters; in modern AI, where a language model picks each next word with probabilities conditioned on the text so far. It is also why questions on conditional probability now appear regularly in exams.

## Worked problems

### A rash: measles or flu?

> In a neighbourhood, 90% of the children who fall ill have flu and 10% have measles; there are no other illnesses. A child with measles develops a rash with probability 0.95; a child with flu, with probability 0.08. A sick child has a rash. What is the probability that the child has flu?

Let $F$ = has flu, $M$ = has measles, $R$ = has a rash. We know

$$
P(F) = 0.9, \quad P(M) = 0.1, \quad P(R \mid M) = 0.95, \quad P(R \mid F) = 0.08 ,
$$

and we want $P(F \mid R)$. By Bayes' theorem,

$$
P(F \mid R) = \frac{P(R \mid F)\,P(F)}{P(R)} ,
$$

and by marginalisation over the two illnesses,

$$
P(R) = P(F)\,P(R \mid F) + P(M)\,P(R \mid M) = 0.9 \times 0.08 + 0.1 \times 0.95 = 0.072 + 0.095 = 0.167 .
$$

So

$$
P(F \mid R) = \frac{0.072}{0.167} \approx 0.43 .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-bayes-icons.svg' | relative_url }}" alt="An array of 1000 dots: 900 blue for flu of which 72 are dark, and 100 orange for measles of which 95 are dark">
  <figcaption>The same numbers for 1000 sick children. The dark dots, children with a rash, are split almost evenly between flu and measles.</figcaption>
</figure>

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-bayes-rash.svg' | relative_url }}" alt="An area diagram: a wide blue region for flu and a narrow orange region for measles, with the parts showing a rash shaded darker">
  <figcaption>Each child is a point in the rectangle; widths are the fractions with each illness and the dark parts are the children with a rash. Almost all children with measles have a rash, but the flu strip is so wide that its thin rash region is nearly as large.</figcaption>
</figure>

Intuition says that a rash means measles, so the chance of flu should be small. In fact it is 43%, almost a coin toss. The rash is much more likely with measles, but **flu is far more common**, and that wins. This is the *base-rate effect*, the central lesson of Bayes' theorem: how likely a cause is depends not only on how well it explains the evidence, but also on how common it is to begin with. It is why a sensible doctor who sees a worrying symptom does not jump to the rarest, most dangerous explanation: rare diseases are rare.

### Who was hired?

> Three candidates, $A$, $B$ and $C$, apply for a job. Their chances of being selected are in the ratio $1 : 2 : 4$. If hired, $A$ improves the company's profits with probability 0.8, $B$ with probability 0.5 and $C$ with probability 0.3. The profits did *not* improve. What is the probability that $C$ was hired?

The selection probabilities are $P(A) = \tfrac{1}{7}$, $P(B) = \tfrac{2}{7}$, $P(C) = \tfrac{4}{7}$. Let $\bar I$ denote "profits did not improve":

$$
P(\bar I \mid A) = 0.2, \quad P(\bar I \mid B) = 0.5, \quad P(\bar I \mid C) = 0.7 .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-bayes-tree.svg' | relative_url }}" alt="A probability tree branching first to candidates A, B and C and then to profit up or no improvement, with the no-improvement branches highlighted">
  <figcaption>A probability tree. Multiply along each path; the orange paths are the ways profits can fail to improve.</figcaption>
</figure>

Note that the question does not ask for $P(\bar I \mid C) = 0.7$, the probability that profits fail to improve given that $C$ was hired. It asks the reverse, $P(C \mid \bar I)$:

$$
P(C \mid \bar I) = \frac{P(\bar I \mid C)\,P(C)}{P(\bar I \mid A)P(A) + P(\bar I \mid B)P(B) + P(\bar I \mid C)P(C)}
= \frac{0.7 \times 4}{0.2 \times 1 + 0.5 \times 2 + 0.7 \times 4} = \frac{2.8}{4.0} = 0.7 .
$$

Here the answer happens to equal 0.7 as well, but that is a coincidence of the numbers; the two probabilities are conceptually quite different.

### Hidden infections

> In a country, a fraction 0.2 of the population is infected with COVID-19. Only 30% of infected people show symptoms. If a citizen is chosen at random, what is the probability that they show no symptoms?

Let $I$ = infected and $\bar S$ = shows no symptoms. We know $P(I) = 0.2$, so $P(\bar I) = 0.8$, and $P(\bar S \mid I) = 0.7$. Within the problem nothing else causes these symptoms, so an uninfected person shows none: $P(\bar S \mid \bar I) = 1$. Marginalising over infection,

$$
P(\bar S) = P(I)\,P(\bar S \mid I) + P(\bar I)\,P(\bar S \mid \bar I) = 0.2 \times 0.7 + 0.8 \times 1 = 0.94 .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/prob-covid.svg' | relative_url }}" alt="An area diagram split into infected and not infected, with a small orange corner for infected people with symptoms">
  <figcaption>Only the small orange corner, infected people with symptoms, shows any sign of infection.</figcaption>
</figure>

94% of people show no symptoms, including most of the infected ones. Looking for symptoms alone would badly underestimate how widespread the infection is.

## Exercises

1. A test for a disease that affects 1 in 1000 people detects it 99% of the time, but also gives a positive result for 2% of healthy people. If you test positive, what is the probability that you have the disease?
2. In the COVID problem, what is the probability that a person showing no symptoms is in fact infected?
3. Box 1 holds 2 white and 3 black balls; box 2 holds 4 white and 1 black. A box is chosen at random and a ball drawn from it is white. What is the probability that it came from box 2?

<details markdown="1">
<summary>Answers</summary>

1. $P(+) = 0.001 \times 0.99 + 0.999 \times 0.02 \approx 0.02097$, so $P(\text{disease} \mid +) = 0.00099/0.02097 \approx 4.7\%$. Most positive results are false alarms, because the disease is rare.
2. $P(I \mid \bar S) = 0.2 \times 0.7/0.94 \approx 0.15$.
3. $P(W) = \tfrac{1}{2}\cdot\tfrac{2}{5} + \tfrac{1}{2}\cdot\tfrac{4}{5} = \tfrac{3}{5}$, so $P(2 \mid W) = \tfrac{1}{2}\cdot\tfrac{4}{5}\big/\tfrac{3}{5} = \tfrac{2}{3}$.

</details>
