CFA.reading({
  n: 6, topic: 'quant', title: 'Simulation Methods',
  modules: [
    {
      id: '6.1', title: 'Lognormal Distributions and Simulation Techniques', pages: [79, 82],
      los: [
        '**6.a** Explain the link between normal and lognormal distributions and why the lognormal is used for asset prices with continuously compounded returns.',
        '**6.b** Describe Monte Carlo simulation and its investment uses.',
        '**6.c** Describe bootstrap resampling for simulation based on observed data.'
      ],
      notes: String.raw`
## Normal → lognormal

If $x$ is normally distributed, $e^x$ is **lognormally** distributed. Equivalently, a variable is lognormal if its **natural log is normal**.

Shape of the lognormal:
- **bounded below by zero** (never negative),
- **skewed to the right** (long right tail).

That fits prices: a share price cannot go below zero but has no upper limit.

## Why prices are modelled as lognormal

Write the future price as the current price grown at a continuously compounded return:

$$P_T = P_0\,e^{r_{0,T}}$$

Continuously compounded returns are **additive**: $r_{0,T}$ is the sum of the short-period returns. If each short-period return is normal, their sum is normal. Even if they are not, the **central limit theorem** says the sum of many of them is approximately normal. So $r_{0,T}$ is (approximately) normal → $P_T$ is lognormal.

## i.i.d. returns

Many pricing models assume returns are **independently and identically distributed**:
- **independent**: past returns do not help predict future returns;
- **identically distributed**: the mean and variance do not change over time (**stationarity**, a key notion for time-series models at Level II).

## Monte Carlo simulation

Generate a distribution of possible values for a security by repeatedly drawing random values for its risk factors:

1. Specify the probability distribution of each risk factor and its parameters (mean, variance, skewness…), e.g. the stock price and the interest rate.
2. Let a computer draw random values of each factor from those distributions.
3. Value the security with a pricing model for each draw.
4. Repeat hundreds to tens of thousands of times; use the mean (and dispersion) of the simulated values as estimates.

Uses: value complex securities (e.g. options with path-dependent payoffs), simulate profits/losses of a trading strategy, estimate **value at risk (VaR)**, project pension assets vs liabilities, value portfolios with **non-normal** returns.

- **Advantage**: inputs are not limited to historical data → can test "what if" scenarios that never happened.
- **Limitations**: fairly complex; results are **only as good as the assumed distributions and the model** ("garbage in, garbage out"); it is a statistical, not an analytic method, so it gives no cause-and-effect insight.

## Bootstrap resampling

We usually only have a **sample** (e.g. historical returns) of the population. **Resampling** treats that sample as if it were the population and draws many new samples from it.

**Bootstrap**: draw repeated samples of size n **with replacement** (an observation can be drawn again). The standard deviation of the resulting sample means estimates the **standard error of the sample mean**.

A simulation using bootstrapped data follows the Monte Carlo steps, but the inputs come from the **observed data** rather than an assumed distribution:
- Strength: reproduces the statistical features of the data without assuming a distribution.
- Weakness: inputs are **limited to the range of actual outcomes**; results are not exact.

| | Monte Carlo | Bootstrap |
|---|---|---|
| Source of inputs | assumed distributions | observed sample, with replacement |
| Can test unseen scenarios | yes | no (limited to past data) |
| Main risk | wrong distribution assumptions | sample not representative |
`,
      formulas: String.raw`
$$P_T = P_0\,e^{r_{0,T}} \qquad r_{0,T} = r_{0,1} + r_{1,2} + \dots + r_{T-1,T}$$`,
      recall: [
        'If x is normal, e^x is lognormal; ln of a lognormal variable is normal',
        'Lognormal: bounded below by zero, right-skewed — fits prices',
        'P_T = P_0 e^(r): continuous returns add; CLT → sum approx normal → price lognormal',
        'i.i.d.: independent (past returns useless for prediction), identical (constant mean/variance, stationarity)',
        'Monte Carlo steps: specify distributions, draw random values, value the security, repeat, average',
        'Monte Carlo uses: complex securities, trading strategy P&L, VaR, pension assets/liabilities, non-normal portfolios',
        'Monte Carlo: can test unseen scenarios; limits: complex, only as good as assumptions, not analytic',
        'Bootstrap: resample with replacement from observed data; SD of sample means = standard error estimate; limited to observed outcomes'
      ],
      cards: String.raw`
If x is normally distributed, how is $e^x$ distributed? :: Lognormally.
Two key shape features of the lognormal distribution? :: Bounded below by zero and skewed to the right.
Why is the lognormal suitable for modelling asset prices? :: Prices cannot be negative, and if continuously compounded returns are normal, $P_T = P_0e^r$ is lognormal.
Which theorem justifies treating the multi-period continuously compounded return as normal even if each short-period return is not? :: The central limit theorem (the sum of many returns is approximately normal).
What does "independently distributed" returns imply? :: Past returns are not useful for predicting future returns.
What does "identically distributed" returns imply? :: The mean and variance do not change over time (stationarity).
What are the four steps of a Monte Carlo simulation? :: (1) Specify risk-factor distributions and parameters, (2) generate random values, (3) value the security for each draw, (4) repeat many times and use the mean/dispersion.
Name four uses of Monte Carlo simulation. :: Valuing complex securities, simulating trading strategy P&L, estimating VaR, projecting pension assets/liabilities, valuing portfolios with non-normal returns.
Main advantage of Monte Carlo over historical analysis? :: Inputs are not limited to past data, so scenarios that never occurred can be tested.
Main limitations of Monte Carlo simulation? :: Complex; results only as good as the assumed distributions and model; statistical rather than analytic, so no cause-effect insight.
What is bootstrap resampling? :: Repeatedly drawing samples of size n with replacement from the observed sample, treated as the population.
How does bootstrapping estimate the standard error of the mean? :: As the standard deviation of the means of the resampled samples.
Main limitation of a simulation based on bootstrapped historical data? :: Inputs are limited to the distribution of actual past outcomes.
why: Why can a lognormal price distribution be right-skewed even if returns are symmetric (normal)? :: Exponentiation stretches gains more than losses: a +x log-return multiplies the price by e^x, a −x return only divides it, and prices cannot fall below zero.
why: Why might a risk manager prefer Monte Carlo to bootstrap for stress testing? :: Bootstrap can only recombine what happened in the sample; Monte Carlo can impose distributions with fatter tails or new scenarios.
`,
      mcq: String.raw`
!For a lognormal distribution:
+ the variable can never be negative.
- the mean equals the median.
- the variable can take any value from −∞ to +∞.
? A lognormal variable is bounded below by zero and right-skewed (mean > median).

!Which is least likely a limitation of Monte Carlo simulation?
+ It cannot address scenarios outside historical experience.
- Its results are only as good as the assumed distributions.
- It is a statistical rather than analytic method.
? Testing "what if" scenarios beyond history is an advantage of Monte Carlo, not a limitation.

Which is most likely a strength of bootstrapping?
+ It represents the statistical features of the observed data well without assuming a distribution.
- It produces exact results.
- Its inputs can include outcomes never observed.
? Bootstrap mirrors the sample's features; it is not exact and is limited to observed outcomes.

Asset prices are often modelled as lognormal because:
+ the price equals the current price times e raised to a (normally distributed) continuously compounded return.
- simple returns are always lognormal.
- prices are symmetrically distributed around their mean.
? P_T = P_0 e^r with r normal → P_T lognormal.

In bootstrap resampling, samples are drawn:
+ with replacement from the observed data.
- without replacement from the observed data.
- from an assumed normal distribution.
? Replacement allows the same observation to be drawn again.

Returns that are "identically distributed" have:
+ a mean and variance that are constant over time.
- no correlation with past returns.
- a normal distribution.
? That is stationarity; independence is the separate "no predictability" property.
`,
      gens: ['lognorm']
    }
  ]
});
