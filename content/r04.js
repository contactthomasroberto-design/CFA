CFA.reading({
  n: 4, topic: 'quant', title: 'Probability Trees and Conditional Expectations',
  modules: [
    {
      id: '4.1', title: "Probability Models, Expected Values, and Bayes' Formula", pages: [64, 69],
      los: [
        '**4.a** Calculate expected values, variances and standard deviations and apply them to investment problems.',
        '**4.b** Formulate an investment problem as a probability tree and explain conditional expectations.',
        "**4.c** Calculate and interpret an updated probability with Bayes' formula."
      ],
      notes: String.raw`
## Expected value, variance, standard deviation from a probability model

The **expected value** is the probability-weighted average of all possible outcomes:

$$E(X) = \sum_{i=1}^{n} P(x_i)\,x_i$$

**Variance** is the probability-weighted average of squared deviations from the expected value; the **standard deviation** is its positive square root (the "volatility").

$$\sigma^2(X) = \sum_{i=1}^{n} P(x_i)\,[x_i - E(X)]^2$$

Example (own numbers): boom (p = 0.25) 20%, normal (0.50) 10%, recession (0.25) −4%.
E(R) = 5 + 5 − 1 = **9%**. Variance = 0.25(11²) + 0.50(1²) + 0.25(13²) = 30.25 + 0.5 + 42.25 = 73 (%²) → σ = **8.54%**.

> Key difference with Reading 3: there is **no n − 1** here. A probability model is forward-looking and describes the whole distribution, so we weight by probabilities instead of dividing by a sample size.

## Probability trees

A tree lays out events in sequence: first branches for one event (e.g. the economy), then conditional branches for a second event (e.g. company results given the economy). The probability of each end node is the product of the probabilities along its path; all end nodes sum to 1.

Own example — EPS forecast:
- Good economy (0.6): EPS 3.00 with prob 0.7, EPS 2.20 with prob 0.3
- Poor economy (0.4): EPS 1.80 with prob 0.4, EPS 1.00 with prob 0.6

End-node probabilities: 0.42, 0.18, 0.16, 0.24 (sum 1).
E(EPS) = 0.42(3.00) + 0.18(2.20) + 0.16(1.80) + 0.24(1.00) = **2.18**.

## Conditional expectations

A **conditional expected value** $E(X\,|\,S)$ is the expected value given that some scenario S occurs. Analysts use them to **revise forecasts when news arrives**. Example: a domestic steelmaker's expected return is higher conditional on an import tariff being imposed than conditional on no tariff.

**Total probability rule for expected values:** the unconditional expectation is the probability-weighted average of the conditional ones:

$$E(X) = E(X|S)P(S) + E(X|S^C)P(S^C)$$

In the EPS tree: E(EPS | good) = 0.7(3.00) + 0.3(2.20) = 2.76; E(EPS | poor) = 1.32; E(EPS) = 0.6(2.76) + 0.4(1.32) = 2.18.

## Bayes' formula: updating a probability with new information

$$P(A\,|\,B) = \frac{P(B\,|\,A)}{P(B)}\,P(A) \qquad P(B) = P(B|A)P(A) + P(B|A^C)P(A^C)$$

- $P(A)$: **prior** probability.
- $P(B|A)$: likelihood of the new information if A is true.
- $P(B)$: unconditional probability of the information (total probability rule).
- $P(A|B)$: **updated (posterior)** probability.

It follows from the multiplication rule: $P(A \cap B) = P(B|A)P(A) = P(A|B)P(B)$.

Own example: prior probability that a company is a takeover target = 30%. If it is a target, the chance of unusual trading volume is 80%; if not, 10%. Volume spikes. Updated probability it is a target?
- Joint: target & volume = 0.30 × 0.80 = 0.24; not target & volume = 0.70 × 0.10 = 0.07.
- P(volume) = 0.31 → P(target | volume) = 0.24/0.31 = **77.4%**.

Method that never fails: draw the tree, compute all joint probabilities, then divide the relevant joint probability by the sum of the joints compatible with the observed information.
`,
      formulas: String.raw`
$$E(X) = \sum P(x_i)x_i \qquad \sigma^2 = \sum P(x_i)[x_i - E(X)]^2$$
$$E(X) = E(X|S)P(S) + E(X|S^C)P(S^C)$$
$$P(A|B) = \frac{P(B|A)P(A)}{P(B|A)P(A) + P(B|A^C)P(A^C)}$$`,
      recall: [
        'Expected value = probability-weighted average of outcomes',
        'Variance from a probability model = Σ p (x − E)²; no n − 1, forward-looking',
        'Probability tree: multiply along branches; end nodes sum to 1',
        'Conditional expectation E(X|S) revises forecasts when new information arrives',
        'Total probability rule: E(X) = Σ E(X|Si) P(Si)',
        'Bayes: posterior = likelihood × prior / unconditional probability of the information',
        'P(B) from the total probability rule; method: tree of joint probabilities'
      ],
      cards: String.raw`
Formula for the expected value of a random variable? :: $E(X) = \sum P(x_i)x_i$
Formula for variance from a probability model? :: $\sigma^2 = \sum P(x_i)[x_i - E(X)]^2$
Why is there no n − 1 when computing variance from a probability model? :: There is no sample; the probabilities describe the whole forward-looking distribution, so they are used as weights.
In a probability tree, how do you get the probability of an end node? :: Multiply the probabilities along the path to that node.
What is a conditional expected value used for in investment analysis? :: To revise expectations (returns, EPS, dividends) when new information arrives, e.g. E(return | tariff imposed).
Total probability rule for expected value (two scenarios)? :: $E(X) = E(X|S)P(S) + E(X|S^C)P(S^C)$
State Bayes' formula. :: $P(A|B) = P(B|A)P(A)/P(B)$
How do you compute P(B) in Bayes' formula? :: Total probability rule: $P(B) = P(B|A)P(A) + P(B|A^C)P(A^C)$.
In Bayes' terms, what are the prior and the posterior? :: Prior = probability before the new information, P(A); posterior = updated probability given the information, P(A|B).
From which rule is Bayes' formula derived? :: The multiplication rule: $P(A\cap B) = P(B|A)P(A) = P(A|B)P(B)$.
why: Why does a high likelihood ratio P(B|A)/P(B|not A) push the posterior strongly toward A? :: The information is much more likely if A is true than if it is false, so observing it is strong evidence for A.
why: Why can a rare event remain fairly unlikely even after a "positive signal"? :: If the prior is very low, false positives from the much larger "not A" group can outnumber true positives, keeping the posterior modest.
`,
      mcq: String.raw`
!Returns: 20% (p = 0.25), 10% (p = 0.50), −4% (p = 0.25). The standard deviation of returns is closest to:
+ 8.5%.
- 9.0%.
- 73.0%.
? E = 9%. Var = 0.25(121) + 0.5(1) + 0.25(169) = 73 → σ = 8.54%.

!An analyst thinks there is a 40% probability that EPS will exceed 2. If EPS exceed 2, the probability of a rating upgrade is 70%; otherwise 20%. The rating is upgraded. The updated probability that EPS exceed 2 is closest to:
+ 70%.
- 40%.
- 28%.
? Joints: 0.4 × 0.7 = 0.28; 0.6 × 0.2 = 0.12. P(upgrade) = 0.40. Posterior = 0.28/0.40 = 70%.

E(X | Y = 1) = 10 with P(Y = 1) = 0.3, and E(X | Y = 2) = 5 with P(Y = 2) = 0.7. E(X) is:
+ 6.5.
- 7.5.
- 15.0.
? Total probability rule: 0.3 × 10 + 0.7 × 5 = 6.5.

Which statement about a probability tree is correct?
+ The probabilities of all end nodes sum to 1.
- Each conditional branch probability must equal the unconditional probability.
- End-node probabilities are found by adding the branch probabilities.
? Multiply along a path; the end nodes cover all outcomes, so they sum to 1.

Prior probability that a firm is a takeover target: 30%. If a target, unusual volume occurs 80% of the time; otherwise 10%. Unusual volume is observed. The updated probability that it is a target is closest to:
+ 77%.
- 80%.
- 24%.
? 0.24/(0.24 + 0.07) = 77.4%.

In Bayes' formula, the unconditional probability of the new information is obtained with the:
+ total probability rule.
- addition rule for mutually exclusive events only.
- complement rule.
? P(B) = P(B|A)P(A) + P(B|not A)P(not A).
`,
      gens: ['ev', 'bayes']
    }
  ]
});
