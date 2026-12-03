---
title: Permutations and combinations
layout: course-section
---

In statistical mechanics, many probabilities are found by counting. If every microscopic arrangement is equally likely, the probability of an outcome is the number of arrangements that produce it divided by the total number of arrangements. So we need to be good at counting. A few counting rules are enough for nearly everything in this course.

## The multiplication principle

If one choice can be made in $m$ ways, and after it a second choice can be made in $n$ ways, then the pair of choices can be made in $m \times n$ ways. This extends to any number of successive choices.

A shirt from 4 and trousers from 3 gives $4 \times 3 = 12$ outfits. A coin tossed $N$ times has $2^N$ possible sequences. A particle that can be in any of $g$ states, repeated for $N$ distinguishable particles, gives $g^N$ arrangements.

## Permutations

How many ways can $n$ different objects be put in a row? The first place can be filled in $n$ ways. Whichever object we put there, $n-1$ remain for the second place, then $n-2$ for the third, and so on down to 1 for the last place. The number of orderings, or **permutations**, is

$$
n! = n(n-1)(n-2)\cdots 2 \cdot 1 .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/perm-orderings.svg' | relative_url }}" alt="A tree diagram: three choices for the first place, two for the second, one for the third, giving six arrangements of three coloured balls">
  <figcaption>Each path through the tree is one ordering of A, B and C. The number of branches multiplies at each level: $3 \times 2 \times 1 = 6$.</figcaption>
</figure>

By convention $0! = 1$: there is exactly one way to arrange nothing.

If we fill only $r$ places from $n$ objects, we stop the product after $r$ factors:

$$
{}^nP_r = n(n-1)\cdots(n-r+1) = \frac{n!}{(n-r)!} .
$$

For example, gold, silver and bronze medals among 8 runners can be awarded in ${}^8P_3 = 8 \times 7 \times 6 = 336$ ways. Order matters here: A gold and B silver is not the same result as B gold and A silver.

## Combinations

Often order does not matter: we only want to know *which* $r$ objects are chosen. Each unordered choice of $r$ objects appears $r!$ times among the ${}^nP_r$ ordered ones, once for each way of ordering them. So the number of **combinations** is

$$
{}^nC_r = \binom{n}{r} = \frac{ {}^nP_r }{r!} = \frac{n!}{r!\,(n-r)!} .
$$

A committee of 3 from 8 people can be chosen in $\binom{8}{3} = 336/6 = 56$ ways.

Two properties follow directly from the formula, and both are worth seeing in words:

- $\binom{n}{r} = \binom{n}{n-r}$. Choosing the $r$ objects to keep is the same as choosing the $n-r$ to leave out.
- $\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}$. Fix attention on one particular object. Either it is chosen (then pick the other $r-1$ from the remaining $n-1$) or it is not (then pick all $r$ from the remaining $n-1$).

The second identity builds **Pascal's triangle**, in which each entry is the sum of the two above it.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/perm-pascal.svg' | relative_url }}" alt="Pascal's triangle up to n = 6, with the row n = 4 (1, 4, 6, 4, 1) highlighted">
  <figcaption>Pascal's triangle. Row $n$ lists $\binom{n}{0}, \binom{n}{1}, \dots, \binom{n}{n}$. The highlighted row gives the coefficients of $(a+b)^4$.</figcaption>
</figure>

### The binomial theorem

Expanding $(a+b)^n = (a+b)(a+b)\cdots(a+b)$, each term is made by picking either $a$ or $b$ from each of the $n$ brackets. The term $a^r b^{n-r}$ arises once for every way of choosing which $r$ brackets supply the $a$, so

$$
(a+b)^n = \sum_{r=0}^{n} \binom{n}{r} a^r b^{n-r} .
$$

This is why $\binom{n}{r}$ is also called a **binomial coefficient**. Putting $a = b = 1$ gives $\sum_r \binom{n}{r} = 2^n$: the total number of subsets of $n$ objects.

## Identical objects and the multinomial coefficient

How many distinct words can be made from the letters of PHYSICS? If all 7 letters were different, the answer would be $7!$. But the two S's are identical, and swapping them gives the same word. Every distinct word has therefore been counted $2!$ times, and the answer is $7!/2! = 2520$.

In general, if $N$ objects consist of $n_1$ identical objects of one kind, $n_2$ of a second kind, and so on, with $n_1 + n_2 + \cdots + n_k = N$, the number of distinct arrangements is the **multinomial coefficient**

$$
\binom{N}{n_1, n_2, \dots, n_k} = \frac{N!}{n_1!\,n_2!\cdots n_k!} .
$$

The binomial coefficient is the case $k = 2$. There is a matching **multinomial theorem**:

$$
(x_1 + x_2 + \cdots + x_k)^N = \sum_{n_1 + \cdots + n_k = N} \frac{N!}{n_1!\cdots n_k!}\, x_1^{n_1} \cdots x_k^{n_k} .
$$

The physical reading of the multinomial coefficient is important. Suppose $N$ distinguishable particles are distributed among $k$ energy levels, and we only record how many particles are in each level, the **occupation numbers** $n_1, n_2, \dots, n_k$. The number of microscopic arrangements that give these occupation numbers is $N!/(n_1!\cdots n_k!)$. When we come to the ensembles, the most probable set of occupation numbers will be the one that makes this number largest.

## Identical objects in boxes: stars and bars

In how many ways can $n$ identical balls be put into $g$ boxes? Now the balls cannot be told apart; only the number in each box matters.

Line the boxes up and represent an arrangement as a row of $n$ balls separated by $g - 1$ walls. Any order of balls and walls in this row is a valid arrangement, and every arrangement corresponds to exactly one such row. The row has $n + g - 1$ places, and we only need to choose which $n$ of them hold balls:

$$
\text{number of ways} = \binom{n + g - 1}{n} .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/perm-stars-bars.svg' | relative_url }}" alt="Six balls separated by three bars into four groups of 2, 1, 0 and 3">
  <figcaption>The arrangement (2, 1, 0, 3) of 6 identical balls in 4 boxes, written as a row of balls and bars. Every arrangement is a choice of where to put the 3 bars among 9 places.</figcaption>
</figure>

This counting appears in the Einstein model of a solid, where $n$ identical quanta of energy are shared among $g$ oscillators, and, as we will see below, in counting states of bosons.

## Example: gas particles in two halves of a box

Consider $N$ distinguishable gas particles in a box, each equally likely to be in the left or the right half, independently of the others. Each particle has 2 choices, so there are $2^N$ equally likely arrangements. The number of arrangements with exactly $n$ particles on the left is the number of ways to choose those $n$ particles, $\binom{N}{n}$. So

$$
P(n) = \binom{N}{n} \frac{1}{2^N} .
$$

This is the **binomial distribution**, which we will study further under common distributions.

For $N = 4$, the probabilities of $n = 0, 1, 2, 3, 4$ are $\tfrac{1}{16}, \tfrac{4}{16}, \tfrac{6}{16}, \tfrac{4}{16}, \tfrac{1}{16}$: the row of Pascal's triangle divided by 16. Finding all four particles on the left happens one time in 16, which is not rare at all.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/perm-two-halves.svg' | relative_url }}" alt="A box with particles, a bar chart of the binomial distribution for N = 4 and a narrow peaked bar chart for N = 100">
  <figcaption>The fraction of particles in the left half. For $N = 4$ the distribution is broad; for $N = 100$ it is already sharply peaked at one half.</figcaption>
</figure>

For $N = 100$, the chance of all particles on the left is $2^{-100} \approx 10^{-30}$. The distribution has a sharp peak at $n = N/2$, and about 96% of the probability lies between 40 and 60 particles on the left. For a macroscopic $N \sim 10^{23}$, the peak is so narrow that the gas is, for all practical purposes, always evenly spread. The width grows like $\sqrt{N}$ while the range grows like $N$, so the *relative* width falls like $1/\sqrt{N}$.

This is the first glimpse of a central idea of statistical mechanics. The macroscopic state we observe is the one with overwhelmingly more microscopic arrangements than any other. Nothing forbids the gas from gathering in one half; it is simply outnumbered.

## Stirling's approximation

Factorials of large numbers are enormous, and we need their logarithms. For large $N$,

$$
\ln N! \approx N \ln N - N ,
$$

and a more accurate version is

$$
\ln N! \approx N \ln N - N + \tfrac{1}{2}\ln(2\pi N) .
$$

The first form is easy to see. $\ln N! = \sum_{k=1}^{N} \ln k$, and for large $N$ the sum is close to the integral

$$
\int_1^N \ln x \, dx = N \ln N - N + 1 \approx N \ln N - N .
$$

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/perm-stirling.svg' | relative_url }}" alt="Left: ln N! and N ln N minus N plotted against N, nearly overlapping. Right: the relative error falling steadily on a log-log plot">
  <figcaption>Stirling's approximation. Already at $N = 100$ the simple form $N \ln N - N$ is within 1% of $\ln N!$; the error keeps shrinking as $N$ grows.</figcaption>
</figure>

As a check, $\ln 10! = 15.10$. The simple form gives $13.03$; adding $\tfrac{1}{2}\ln(20\pi) = 2.07$ gives $15.10$. For the values of $N$ in thermodynamics, the correction term is negligible next to $N \ln N$, and the simple form is all we will use.

### Logarithm of a binomial coefficient

Stirling's approximation turns the logarithm of a binomial coefficient into a simple function. Write $n = xN$. Then

$$
\ln \binom{N}{xN} \approx -N\left[\,x \ln x + (1-x)\ln(1-x)\,\right] .
$$

The right-hand side is largest at $x = \tfrac{1}{2}$, where it equals $N \ln 2$. This expression will come back as the **entropy of mixing** and as the entropy of a two-level system. Expanding it to second order around $x = \tfrac{1}{2}$ gives a Gaussian, which explains the shape of the $N = 100$ histogram above; we will return to this in the central limit theorem.

## Counting with identical particles: a preview

How many ways can 2 particles be placed in 3 single-particle states? The answer depends on what kind of particles they are.

- **Distinguishable particles** (A and B). Each has 3 choices, so there are $3^2 = 9$ arrangements.
- **Identical bosons.** Swapping the particles does not give a new state, and any number can share a state. Only the occupation numbers matter, so this is stars and bars with $n = 2$, $g = 3$: $\binom{4}{2} = 6$.
- **Identical fermions.** Swapping gives nothing new, and no two particles can be in the same state (the Pauli principle). We just choose which 2 of the 3 states are occupied: $\binom{3}{2} = 3$.

<figure class="section-figure">
  <img src="{{ '/assets/images/tsm/perm-quantum-counting.svg' | relative_url }}" alt="Three columns of three-state diagrams showing 9 arrangements for distinguishable particles, 6 for bosons and 3 for fermions">
  <figcaption>Two particles in three states. Distinguishable particles give 9 arrangements, identical bosons 6, identical fermions 3.</figcaption>
</figure>

In general, for $n$ particles in $g$ states:

| Particles | Number of arrangements |
| --- | --- |
| Distinguishable | $g^n$ |
| Bosons | $\binom{n+g-1}{n}$ |
| Fermions | $\binom{g}{n}$ |

These three counts lead to the Maxwell–Boltzmann, Bose–Einstein and Fermi–Dirac distributions, which we will derive in the chapter on quantum statistics.

## Summary

| Question | Answer |
| --- | --- |
| Order $n$ different objects | $n!$ |
| Ordered choice of $r$ from $n$ | $\dfrac{n!}{(n-r)!}$ |
| Unordered choice of $r$ from $n$ | $\binom{n}{r} = \dfrac{n!}{r!\,(n-r)!}$ |
| Arrange $N$ objects, $n_i$ identical of kind $i$ | $\dfrac{N!}{n_1!\,n_2!\cdots n_k!}$ |
| $n$ identical objects in $g$ boxes | $\binom{n+g-1}{n}$ |
| Large factorials | $\ln N! \approx N\ln N - N$ |

## Exercises

1. In how many ways can 10 people shake hands with each other, each pair shaking hands once?
2. How many distinct arrangements are there of the letters of MISSISSIPPI?
3. Prove $\binom{n}{r} = \binom{n-1}{r-1} + \binom{n-1}{r}$ directly from the formula with factorials.
4. Use the binomial theorem to show that $\sum_{r=0}^{n} (-1)^r \binom{n}{r} = 0$ for $n \ge 1$. What does this say about subsets with an even and an odd number of elements?
5. Ten particles are in a box, each equally likely to be in either half. Find the probability that (a) exactly 5 are on the left, (b) at least 8 are on the left.
6. In the Einstein model of a solid, 4 identical quanta are shared among 3 oscillators. How many microstates are there? List them by occupation numbers.
7. Count the arrangements of 3 particles in 4 states for distinguishable particles, bosons and fermions.
8. Use Stirling's approximation (with the $\tfrac12 \ln 2\pi N$ term) to show that $\ln \binom{N}{N/2} \approx N\ln 2 - \tfrac{1}{2}\ln(\pi N/2)$. Check it for $N = 100$, where $\binom{100}{50} \approx 1.009 \times 10^{29}$.
9. Derive $\ln \binom{N}{xN} \approx -N[x\ln x + (1-x)\ln(1-x)]$ from $\ln N! \approx N\ln N - N$.

<details markdown="1">
<summary>Answers</summary>

1. Each handshake is an unordered pair: $\binom{10}{2} = 45$.
2. 11 letters with M once, I four times, S four times and P twice: $\dfrac{11!}{1!\,4!\,4!\,2!} = 34650$.
3. $\dfrac{(n-1)!}{(r-1)!(n-r)!} + \dfrac{(n-1)!}{r!(n-r-1)!} = \dfrac{(n-1)!}{r!(n-r)!}\left[r + (n-r)\right] = \dfrac{n!}{r!(n-r)!}$.
4. Put $a = -1$, $b = 1$: $(1-1)^n = 0 = \sum_r (-1)^r\binom{n}{r}$. A set with at least one element has as many subsets with an even number of elements as with an odd number ($2^{n-1}$ each).
5. (a) $\binom{10}{5}/2^{10} = 252/1024 \approx 0.246$. (b) $\left[\binom{10}{8}+\binom{10}{9}+\binom{10}{10}\right]/1024 = (45+10+1)/1024 = 56/1024 \approx 0.055$.
6. $\binom{4+3-1}{4} = \binom{6}{4} = 15$. They are (4,0,0) and its rearrangements (3 of them), (3,1,0) (6), (2,2,0) (3) and (2,1,1) (3), giving $3+6+3+3 = 15$.
7. Distinguishable: $4^3 = 64$. Bosons: $\binom{6}{3} = 20$. Fermions: $\binom{4}{3} = 4$.
8. $\ln\binom{N}{N/2} = \ln N! - 2\ln (N/2)!$. The $N\ln N - N$ parts give $N\ln 2$; the correction terms give $\tfrac12\ln 2\pi N - \ln \pi N = -\tfrac12 \ln(\pi N/2)$. For $N = 100$: $69.315 - 2.528 = 66.787$, against the exact $\ln(1.009\times10^{29}) = 66.784$.
9. $\ln N! - \ln(xN)! - \ln((1-x)N)! \approx N\ln N - xN\ln(xN) - (1-x)N\ln((1-x)N)$; the $-N$ terms cancel. Using $\ln(xN) = \ln x + \ln N$, the $\ln N$ terms cancel too, leaving $-N[x\ln x + (1-x)\ln(1-x)]$.

</details>
