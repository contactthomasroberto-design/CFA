CFA.reading({
  n: 7, topic: 'quant', title: 'Estimation and Inference',
  modules: [
    {
      id: '7.1', title: 'Sampling Techniques and the Central Limit Theorem', pages: [83, 89],
      los: [
        '**7.a** Compare simple random, stratified random, cluster, convenience and judgmental sampling and their implications for sampling error.',
        '**7.b** Explain the central limit theorem and its importance for the distribution and standard error of the sample mean.',
        '**7.c** Describe resampling (bootstrap, jackknife) to estimate the sampling distribution of a statistic.'
      ],
      notes: String.raw`
## Why sample, and what can go wrong

We rarely observe a whole population, so we estimate its parameters from a sample. **Sampling error** is the difference between a sample statistic and the true population parameter (e.g. $\bar x - \mu$). The less random the selection, the larger the risk of sampling error.

## Probability sampling (each member's selection probability is known)

**Simple random sampling** — every member has the **same probability** of being selected (numbers drawn from a hat, random-number generator). **Systematic sampling** (every k-th member) approximates it.

**Stratified random sampling** — split the population into **strata** by characteristics (e.g. duration, maturity, coupon), then draw a random sample **from every stratum**, sized **in proportion** to the stratum's weight, and pool the results.
- Guarantees each subgroup is represented in the right proportion; simple random sampling does not.
- Classic use: **bond indexing**. Own example: an index of 2,000 bonds, you hold 200 (10%). A cell with 80 bonds (short maturity, high coupon) → draw 80 × 10% = 8 bonds from it.

**Cluster sampling** — the population is divided into clusters (e.g. counties), each assumed to be **representative of the whole**.
- **One-stage**: randomly pick some clusters and use **all** their data.
- **Two-stage**: randomly pick clusters, then take a random sample **within** each chosen cluster.
- Contrast with stratified: stratified samples **every** subgroup; cluster samples only **some** clusters.
- Cheaper and faster (good for pilot studies), but **more sampling error** than simple random sampling if clusters are not truly representative; two-stage has more error than one-stage.

## Non-probability sampling

**Convenience sampling** — use the data that are easiest to get. Cheap, but not random → larger sampling error. Fine for a first look before choosing a better method.

**Judgmental sampling** — the researcher hand-picks observations based on experience (e.g. the ratios that usually reveal accounting non-compliance). Risk of **researcher bias**; but in skilled, unbiased hands it can produce a more focused, representative sample.

> Watch the time period: pooling data from different regimes (e.g. banks before and after post-2008 regulatory reform) gives a mean that represents neither period.

## The central limit theorem (CLT)

For simple random samples of size $n$ from a population with mean $\mu$ and **finite variance** $\sigma^2$, the distribution of the **sample mean** $\bar x$ approaches a **normal** distribution with mean $\mu$ and variance $\sigma^2/n$ as $n$ grows — **whatever the shape of the population**. "Large" usually means **n ≥ 30**.

Three properties:
1. With n ≥ 30, sample means are approximately normally distributed.
2. The mean of all possible sample means equals $\mu$.
3. Their variance is $\sigma^2/n$.

Why it matters: we can build confidence intervals and test hypotheses about $\mu$ using the normal distribution even if returns themselves are not normal.

## Standard error of the sample mean

The **standard error** is the standard deviation of the distribution of sample means.

$$\sigma_{\bar x} = \frac{\sigma}{\sqrt n} \;(\sigma \text{ known}) \qquad s_{\bar x} = \frac{s}{\sqrt n} \;(\sigma \text{ unknown, the usual case})$$

Own example: 36 monthly returns, s = 12% → standard error = 12/6 = 2%. With 144 months → 12/12 = 1%. **Quadrupling n halves the standard error**: larger samples put the sample mean closer, on average, to $\mu$.

## Resampling: jackknife and bootstrap

Alternatives to the formula when assumptions are doubtful:

- **Jackknife** — compute n sample means, each **leaving out one observation**; the standard deviation of these means estimates the standard error. Computationally simple, works with small samples, can **remove bias**. Same data → same result every time.
- **Bootstrap** — draw many samples of size n **with replacement** from the data; the standard deviation of their means estimates the standard error. **More computationally demanding**, but more accurate; can build confidence intervals for other statistics (e.g. the **median**) and for complex statistics with **no analytic formula**.
`,
      formulas: String.raw`
$$\bar x \sim N\!\left(\mu, \frac{\sigma^2}{n}\right) \text{ for large } n$$
$$\sigma_{\bar x} = \frac{\sigma}{\sqrt n} \qquad s_{\bar x} = \frac{s}{\sqrt n}$$`,
      recall: [
        'Sampling error = sample statistic − population parameter',
        'Simple random: equal probability; systematic = every k-th member',
        'Stratified: random samples from every stratum, proportional to its size (bond indexing)',
        'Cluster: one-stage (all data of random clusters) vs two-stage (random samples within random clusters); cheaper, more sampling error',
        'Convenience (easy access) and judgmental (researcher picks) = non-probability, risk of bias/error',
        'Do not pool data from different regimes',
        'CLT: sample mean ~ normal with mean μ and variance σ²/n for n ≥ 30, any population with finite variance',
        'Standard error = σ/√n or s/√n; falls as n rises',
        'Jackknife: leave one out, simple, small samples, removes bias',
        'Bootstrap: resample with replacement, computationally demanding, works for median and complex statistics'
      ],
      cards: String.raw`
Define sampling error. :: The difference between a sample statistic and the corresponding population parameter (e.g. sample mean − population mean).
What is simple random sampling? :: A method in which every member of the population has the same probability of being selected.
What is systematic sampling? :: Selecting every k-th member of the population; approximates a random sample.
Describe stratified random sampling. :: Divide the population into strata by characteristics, draw a random sample from each stratum in proportion to its size, and pool them.
Why is stratified sampling used in bond indexing? :: Full replication is costly; stratifying by risk factors (duration, maturity, coupon) ensures the portfolio matches the index's characteristics.
Index of 1,500 bonds, portfolio of 150 bonds. A stratum contains 60 bonds. How many bonds do you draw from it? :: 60 × (150/1,500) = 6 bonds.
Describe one-stage cluster sampling. :: Randomly choose some clusters and use all the data in them.
Describe two-stage cluster sampling. :: Randomly choose clusters, then draw a random sample within each chosen cluster.
Key difference between stratified and cluster sampling? :: Stratified draws from every subgroup; cluster sampling draws from only some randomly chosen clusters assumed representative.
Pros and cons of cluster sampling? :: Cheaper and faster (pilot studies); more sampling error than simple random if clusters aren't representative; two-stage more error than one-stage.
What is convenience sampling? :: Using data that are readily available; non-random, so larger sampling error.
What is judgmental sampling and its main risk? :: The researcher selects observations based on experience; risk of researcher bias or poor judgment.
State the central limit theorem. :: For random samples of size n from a population with mean μ and finite variance σ², the sample mean is approximately normal with mean μ and variance σ²/n as n becomes large.
What sample size is usually "large enough" for the CLT? :: n ≥ 30.
Does the CLT require the population to be normal? :: No — any distribution with a finite variance.
Define the standard error of the sample mean. :: The standard deviation of the sampling distribution of the sample mean: σ/√n, or s/√n if σ is unknown.
What happens to the standard error if the sample size is multiplied by 4? :: It is halved.
How does the jackknife estimate the standard error? :: Computes n means, each omitting one observation, and takes the standard deviation of those means.
How does the bootstrap estimate the standard error? :: Draws many samples of size n with replacement and takes the standard deviation of their means.
Which resampling method is more computationally demanding? :: The bootstrap.
Advantages of bootstrapping? :: Better accuracy; confidence intervals for statistics other than the mean (e.g. median) and for complex statistics without an analytic form.
why: Why might pooling 2005–2015 bank data give a misleading sample mean? :: Post-crisis regulation changed bank behavior; the pooled mean reflects neither the pre- nor post-crisis population.
why: Why does the standard error shrink with larger samples? :: Averaging more observations cancels more of the random noise, so sample means cluster more tightly around μ.
`,
      mcq: String.raw`
!A simple random sample is drawn so that each member of the population has:
+ an equal probability of being selected.
- a 1% chance of being selected.
- a probability of selection proportional to its size.
? Equal selection probability defines simple random sampling.

!For the central limit theorem, a sample is usually considered large if n is at least:
+ 30.
- 10.
- 100.
? n ≥ 30 is the usual rule of thumb.

Which resampling technique is most computationally demanding?
+ Bootstrap.
- Jackknife.
- Stratified sampling.
? The bootstrap draws many samples with replacement; the jackknife only n leave-one-out samples.

36 monthly returns have a sample standard deviation of 12%. The standard error of the sample mean is:
+ 2.0%.
- 0.33%.
- 12.0%.
? 12/√36 = 2%.

An analyst randomly selects 5 of 40 counties and surveys every household in those 5 counties. This is:
+ one-stage cluster sampling.
- two-stage cluster sampling.
- stratified random sampling.
? All data in randomly chosen clusters = one-stage cluster sampling.

Compared with simple random sampling, stratified random sampling:
+ ensures each subgroup is represented in proportion to its weight in the population.
- always has more sampling error.
- samples only some subgroups.
? Proportional draws from every stratum.

According to the CLT, the variance of the distribution of sample means is:
+ σ²/n.
- σ/√n.
- σ².
? The standard error σ/√n is its square root.

A researcher selects only the firms she believes are most likely to have accounting irregularities. This is:
+ judgmental sampling.
- convenience sampling.
- systematic sampling.
? Selection based on the researcher's experience and judgment.
`,
      gens: ['se']
    }
  ]
});
