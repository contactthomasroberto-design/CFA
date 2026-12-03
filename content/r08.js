CFA.reading({
  n: 8, topic: 'quant', title: 'Hypothesis Testing',
  modules: [
    {
      id: '8.1', title: 'Hypothesis Testing Basics', pages: [90, 94],
      los: ['**8.a** Explain hypothesis testing and its components: statistical significance, Type I and Type II errors, and the power of a test.'],
      notes: String.raw`
## The logic

A **hypothesis** is a statement about a **population parameter** (e.g. the mean daily return of an options strategy is positive). We use a sample to decide whether the statement is reasonable or should be rejected. Statistics can never *prove* a hypothesis; they can only discredit one.

The process, step by step:
1. State the hypotheses (H0 and Ha).
2. Identify the appropriate test statistic and its distribution.
3. Specify the significance level α.
4. State the decision rule (critical values).
5. Collect the data and compute the test statistic.
6. Make the statistical decision (reject / fail to reject H0).
7. Make the economic or investment decision.

## Null and alternative hypotheses

- **H0, the null** — the hypothesis the researcher wants to **reject**; it is the one actually tested and it **always contains the equality** (=, ≤ or ≥). E.g. $H_0: \mu = \mu_0$.
- **Ha, the alternative** — what you conclude if H0 is rejected; usually what you really believe. E.g. $H_a: \mu \neq \mu_0$.
- They are **mutually exclusive** and **exhaustive**.

Two-tailed: $H_0: \mu = \mu_0$ vs $H_a: \mu \ne \mu_0$. One-tailed: $H_0: \mu \le \mu_0$ vs $H_a: \mu > \mu_0$ (or the mirror image). Put what you hope to show in Ha.

## Test statistic and critical values

$$\text{test statistic} = \frac{\text{sample statistic} - \text{hypothesized value}}{\text{standard error of the sample statistic}}$$

For a mean: standard error $= \sigma/\sqrt n$ if σ is known, $s/\sqrt n$ otherwise.

Compare the test statistic with the **critical value(s)** from the relevant distribution (z, t, χ², F). Two-tailed z-test at α = 5%: reject H0 if the statistic is **< −1.96 or > +1.96** (2.5% in each tail). Otherwise **fail to reject** — never say "accept".

Critical z-values to know by heart:

| α | One-tailed | Two-tailed |
|---|---|---|
| 10% | 1.28 | ±1.645 |
| 5% | 1.645 | ±1.96 |
| 1% | 2.33 | ±2.58 |

## Errors, significance and power

| | H0 true | H0 false |
|---|---|---|
| Reject H0 | **Type I error** (prob. α) | Correct (prob. = power) |
| Fail to reject H0 | Correct (prob. 1 − α) | **Type II error** (prob. β) |

- **Significance level α** = P(Type I error) = probability of rejecting a true null. It must be chosen before testing, to get the critical values.
- **Power** = P(rejecting a false null) = **1 − P(Type II error)**. Among competing tests, prefer the most powerful.
- Trade-off: lowering α (5% → 1%) makes rejection harder → **more Type II errors, less power**. For a given sample size, you can only gain power by accepting more Type I risk. The only way to reduce both is a **larger sample**.

## p-value

The **p-value** is the probability, assuming H0 is true, of obtaining a test statistic at least as extreme as the one observed. It is the **smallest significance level at which H0 can be rejected**.
- p-value < α → reject H0.
- Example: p = 0.03 → reject at 5% and 10%, not at 1%.
`,
      formulas: String.raw`
$$\text{test statistic} = \frac{\hat\theta - \theta_0}{SE(\hat\theta)} \qquad SE(\bar x) = \frac{\sigma}{\sqrt n}\;\text{or}\;\frac{s}{\sqrt n}$$
$$\text{Power} = 1 - P(\text{Type II error})$$`,
      recall: [
        'Steps: hypotheses, test statistic, α, decision rule, compute, statistical decision, economic decision',
        'H0 is tested, contains the equality, is what we want to reject; Ha is concluded if H0 rejected',
        'Hypotheses are mutually exclusive and exhaustive',
        'Test statistic = (sample statistic − hypothesized value)/standard error',
        'Two-tailed 5%: ±1.96; one-tailed 5%: 1.645; 1% two-tailed ±2.58; 10% two-tailed ±1.645',
        'Fail to reject, never "accept" H0',
        'Type I: reject true H0 (α); Type II: fail to reject false H0 (β)',
        'Power = 1 − β; lower α → less power; bigger sample reduces both errors',
        'p-value: smallest α at which H0 is rejected; reject if p < α'
      ],
      cards: String.raw`
What is a statistical hypothesis? :: A statement about the value of a population parameter, to be tested with sample data.
List the steps of a hypothesis test. :: State hypotheses → choose test statistic → set α → decision rule → compute statistic → statistical decision → economic/investment decision.
Which hypothesis always contains the "equal to" condition? :: The null hypothesis, H0.
Which hypothesis does the researcher usually hope to support? :: The alternative, Ha (concluded only if H0 is rejected).
Why do we say "fail to reject H0" rather than "accept H0"? :: Not rejecting only means the evidence is insufficient; statistics cannot prove that H0 is true.
General formula for a test statistic? :: (Sample statistic − hypothesized value) / standard error of the sample statistic.
Critical z-values for a two-tailed test at 5%? :: ±1.96
Critical z-value for a one-tailed test at 5%? :: 1.645
Critical z-values for a two-tailed test at 1%? :: ±2.58
Critical z-values for a two-tailed test at 10%? :: ±1.645
Critical z-value for a one-tailed test at 1%? :: 2.33
Define a Type I error. :: Rejecting the null hypothesis when it is true.
Define a Type II error. :: Failing to reject the null hypothesis when it is false.
What is the significance level α? :: The probability of a Type I error.
Define the power of a test. :: The probability of correctly rejecting a false null = 1 − P(Type II error).
Effect of reducing α from 5% to 1% on Type II error and power? :: P(Type II) rises and power falls.
How can you reduce both Type I and Type II errors? :: Increase the sample size.
Define the p-value. :: The smallest significance level at which the null can be rejected (probability of a result at least as extreme if H0 is true).
p-value = 0.03. Reject H0 at 5%? At 1%? :: Yes at 5% (0.03 < 0.05); no at 1%.
why: Why is there a trade-off between Type I and Type II errors for a fixed sample size? :: Moving the critical value outward to reject less often when H0 is true also makes you reject less often when H0 is false.
why: Why should the claim you want to demonstrate be placed in Ha? :: Rejecting H0 is strong evidence (error probability controlled at α); failing to reject is weak evidence, so the claim must earn its support by rejecting the null.
`,
      mcq: String.raw`
!A test has P(Type II error) = 60% and P(Type I error) = 5%. Which statement is most accurate?
+ There is a 5% probability of rejecting a true null, and the probability of rejecting a false null is 40%.
- There is a 60% probability that the test statistic exceeds the critical value.
- The power of the test is 60%.
? Power = 1 − 0.60 = 40%; α = 5% = P(reject | H0 true).

!The significance level is 0.05 and the probability of a Type II error is 0.15. The power of the test is:
+ 0.85.
- 0.95.
- 0.15.
? Power = 1 − β = 0.85.

The null hypothesis is best described as:
+ the hypothesis the researcher wants to reject, which always includes the equality condition.
- the hypothesis the researcher wants to prove.
- the hypothesis that can be accepted after testing.
? H0 contains =, ≤ or ≥ and is what is actually tested.

The p-value of a test is 0.02. The researcher should:
+ reject H0 at the 5% level but not at the 1% level.
- reject H0 at the 1% level.
- fail to reject H0 at the 5% level.
? Reject whenever p-value < α.

Reducing the significance level from 5% to 1% (same sample size) will:
+ increase the probability of a Type II error.
- increase the power of the test.
- increase the probability of a Type I error.
? Harder to reject → more false nulls survive → lower power.

A one-tailed test of H0: μ ≤ 0 versus Ha: μ > 0 at 5% using z has a critical value of:
+ 1.645.
- 1.96.
- 2.33.
? All 5% in the right tail → 1.645.

Rejecting the null hypothesis when it is actually true is a:
+ Type I error.
- Type II error.
- failure of power.
? Type I = false rejection; its probability is α.
`,
      gens: ['ci']
    },
    {
      id: '8.2', title: 'Types of Hypothesis Tests', pages: [95, 108],
      los: [
        '**8.b** Construct hypothesis tests and determine their statistical significance, the associated Type I and Type II errors, and power, given a significance level.',
        '**8.c** Compare parametric and nonparametric tests and describe when each is appropriate.'
      ],
      notes: String.raw`
## Which test for which question?

| Question | Test | Statistic, df |
|---|---|---|
| Value of one population mean | t-test (z if n large) | $t = (\bar x - \mu_0)/(s/\sqrt n)$, df = n − 1 |
| Equality of two means, **independent** samples | t-test, difference in means (pooled variance) | df = n₁ + n₂ − 2 |
| Equality of two means, **dependent** samples | **paired comparisons** t-test | $t = (\bar d - \mu_{d0})/s_{\bar d}$, df = n − 1 |
| Value of one population variance | **chi-square** | $\chi^2 = (n-1)s^2/\sigma_0^2$, df = n − 1 |
| Equality of two variances | **F-test** | $F = s_1^2/s_2^2$, df = n₁ − 1, n₂ − 1 |

## Test of a single mean

Own example: 100 days of returns, mean 0.15%, s = 0.5%. H0: μ = 0 vs Ha: μ ≠ 0 at 5%.
SE = 0.5/√100 = 0.05% → t = 0.15/0.05 = **3.0** > 1.96 (n large, t ≈ z) → reject H0: the mean daily return is significantly different from zero.

## Difference in means (independent samples)

Use when the two samples are **independent** and drawn from **normal** populations, with variances unknown but **assumed equal** (pooled variance). The variances do **not** need to be known.

$$t = \frac{(\bar x_1 - \bar x_2) - (\mu_1 - \mu_2)}{\sqrt{\dfrac{s_p^2}{n_1} + \dfrac{s_p^2}{n_2}}} \qquad s_p^2 = \frac{(n_1-1)s_1^2 + (n_2-1)s_2^2}{n_1+n_2-2}$$

Intuition: means far apart → large |t| → reject equality. You need not memorize the formula; know it is a **t-test** with **n₁ + n₂ − 2 df**.

## Paired comparisons (dependent samples)

When both samples are driven by a common factor (e.g. two steel companies' monthly returns both depend on the market and on the steel cycle; a firm's beta before and after a regulatory change), compute the **difference of each pair** $d_i$ and test whether the mean difference is zero:

$$t = \frac{\bar d - \mu_{d0}}{s_{\bar d}}, \qquad s_{\bar d} = \frac{s_d}{\sqrt n}, \qquad df = n - 1$$

This is just a one-sample t-test on the differences. Requires (approximately) normal data.

> Rule: independent samples → difference in means test; dependent samples → paired comparisons test.

## Test of a single variance: chi-square

$$\chi^2_{n-1} = \frac{(n-1)s^2}{\sigma_0^2}$$

- Requires a **normal** population.
- The χ² distribution is **asymmetric**, **bounded below by zero** (never negative), and approaches the normal shape as df rises.
- Two-tailed test → **two different critical values** (lower and upper), read from the table columns for 0.975 and 0.025 (right-tail probabilities).

Own example: a fund claims a 5% monthly standard deviation. 25 months give s = 6%. χ² = 24 × 36/25 = **34.56**. With 24 df, two-tailed 5% critical values are about 12.40 and 39.36 → 34.56 lies between → fail to reject: the data do not show a different volatility.

## Equality of two variances: F-test

$$F = \frac{s_1^2}{s_2^2}, \quad df_1 = n_1 - 1, \; df_2 = n_2 - 1$$

- Requires **normal** populations and **independent** samples.
- The F-distribution is **right-skewed**, bounded below by zero; its shape depends on both df.
- Convention: **larger variance in the numerator**, so F ≥ 1 and only the **upper** critical value matters (the lower critical value is the reciprocal of the upper one). For a two-tailed 5% test, use the 2.5% upper-tail table.

Own example: industry A, 21 firms, s = 5; industry B, 31 firms, s = 4. F = 25/16 = **1.56**. If the critical value (df 20, 30, 2.5%) is about 2.20 → fail to reject equal variances.

## Parametric vs nonparametric tests

**Parametric tests** (z, t, χ², F) concern a **population parameter** and rely on **distributional assumptions** (normal population or large sample via the CLT).

**Nonparametric tests** make few or no assumptions about the distribution, or do not concern a parameter. Use them when:
1. The assumptions of parametric tests are not met — e.g. a **small sample from a non-normal** population, so neither t nor z is valid.
2. The data are **ranks** (ordinal scale) rather than values.
3. The hypothesis is not about a parameter — e.g. whether a series is **random** (a **runs test** checks if a sequence of +/− changes is random) or whether data are normally distributed.
`,
      formulas: String.raw`
$$t_{n-1} = \frac{\bar x - \mu_0}{s/\sqrt n}$$
$$t_{n_1+n_2-2} = \frac{(\bar x_1 - \bar x_2) - (\mu_1 - \mu_2)}{\sqrt{s_p^2/n_1 + s_p^2/n_2}}$$
$$t_{n-1} = \frac{\bar d - \mu_{d0}}{s_d/\sqrt n}$$
$$\chi^2_{n-1} = \frac{(n-1)s^2}{\sigma_0^2} \qquad F = \frac{s_1^2}{s_2^2}\;(s_1^2 > s_2^2)$$`,
      recall: [
        'Single mean: t-test (z if large), df n − 1',
        'Two independent means: difference in means t-test, pooled variance, df n1 + n2 − 2, normal populations, variances need not be known',
        'Dependent samples: paired comparisons t-test on differences, df n − 1',
        'Single variance: chi-square = (n − 1)s²/σ0², asymmetric, ≥ 0, two critical values',
        'Two variances: F = s1²/s2², larger on top, right-skewed, ≥ 0, df n1 − 1 and n2 − 1',
        'Parametric tests: about parameters, need distributional assumptions',
        'Nonparametric: assumptions not met (small non-normal sample), ranked data, hypothesis not about a parameter (runs test for randomness)'
      ],
      cards: String.raw`
Which test for a hypothesis about a single population mean? :: A t-test (z-test acceptable for large samples), df = n − 1.
Which test for the equality of two means from independent samples? :: The difference in means t-test (pooled variance), df = n₁ + n₂ − 2.
Assumptions of the difference in means test? :: Independent samples, normally distributed populations, variances unknown but assumed equal (for pooling).
Is it necessary to know the population variances for the difference in means test? :: No.
When must you use a paired comparisons test? :: When the two samples are dependent (e.g. both driven by the same market or the same firms before/after an event).
Paired comparisons test statistic? :: $t = (\bar d - \mu_{d0})/(s_d/\sqrt n)$ with n − 1 df.
Which test for a hypothesis about a single population variance? :: Chi-square test: $\chi^2 = (n-1)s^2/\sigma_0^2$, df = n − 1.
Shape of the chi-square distribution? :: Asymmetric (right-skewed), bounded below by zero, approaching normal as df rises.
How many critical values does a two-tailed chi-square test have? :: Two different ones (lower and upper), since the distribution is not symmetric.
Which test for the equality of two population variances? :: The F-test: $F = s_1^2/s_2^2$.
Why put the larger variance in the numerator of the F-statistic? :: Then F ≥ 1 and only the upper critical value needs checking.
Degrees of freedom of the F-test? :: Numerator n₁ − 1, denominator n₂ − 1.
Assumptions of the F-test? :: Normal populations and independent samples.
How are the lower and upper F critical values related? :: The lower one is the reciprocal of the upper one.
What is a parametric test? :: A test about a population parameter that relies on assumptions about the population's distribution.
Three situations calling for a nonparametric test? :: (1) Parametric assumptions not met (small, non-normal sample), (2) data are ranks, (3) hypothesis not about a parameter (e.g. randomness, normality).
What does a runs test check? :: Whether a sequence of changes (+, −, …) is random.
why: Why can't you use a difference in means test for the returns of two steel companies over the same months? :: Their returns share common drivers (market, steel cycle), so the samples are not independent; pairing the observations removes that common component.
why: Why is the chi-square statistic never negative? :: It is a ratio of (scaled) variances, both of which are squared quantities.
`,
      mcq: String.raw`
!Which assumption is least likely required for the difference in means test based on two samples?
+ The two population variances are known.
- The two samples are independent.
- The two populations are normally distributed.
? Variances need not be known; they are estimated (and pooled if assumed equal).

!The appropriate test for the equality of the variances of two normal populations based on independent samples is the:
+ F-test.
- chi-square test.
- t-test.
? Ratio of sample variances → F.

The appropriate test of the hypothesis that the variance of a normal population equals 13 is the:
+ chi-square test.
- F-test.
- z-test.
? Single variance → χ² with n − 1 df.

An analyst compares the betas of 40 firms before and after a regulatory change. The appropriate test is a:
+ paired comparisons t-test with 39 degrees of freedom.
- difference in means t-test with 78 degrees of freedom.
- chi-square test with 39 degrees of freedom.
? Same firms before/after → dependent samples → paired test on the 40 differences, df = 39.

100 daily returns have a mean of 0.15% and s = 0.5%. The test statistic for H0: μ = 0 is:
+ 3.0.
- 0.3.
- 30.0.
? SE = 0.5/10 = 0.05; t = 0.15/0.05 = 3.0 → reject at 5% (critical ≈ 1.96).

A fund claims a 5% monthly standard deviation. A 25-month sample has s = 6%. The chi-square statistic is closest to:
+ 34.6.
- 28.8.
- 1.44.
? (25 − 1) × 36/25 = 34.56, df = 24.

Sample variances: 25 (n = 21) and 16 (n = 31). The F-statistic and its degrees of freedom are:
+ 1.5625 with 20 and 30 df.
- 0.64 with 30 and 20 df.
- 1.25 with 21 and 31 df.
? Larger variance on top: 25/16; df = n − 1 for each sample.

A nonparametric test is most appropriate when:
+ the data are ranks rather than values.
- the sample is large and the population is normal.
- testing the value of a population mean with a large sample.
? Ordinal data, violated assumptions or hypotheses not about parameters call for nonparametric tests.

Which statement about the chi-square distribution is most accurate?
+ It is asymmetric and bounded below by zero.
- It is symmetric around zero.
- It has a single critical value for two-tailed tests.
? It is right-skewed with two distinct critical values in a two-tailed test.
`,
      gens: ['ttest', 'chi', 'ftest']
    }
  ]
});
