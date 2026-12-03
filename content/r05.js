CFA.reading({
  n: 5, topic: 'quant', title: 'Portfolio Mathematics',
  modules: [
    {
      id: '5.1', title: 'Probability Models for Portfolio Return and Risk', pages: [70, 78],
      los: [
        '**5.a** Calculate and interpret the expected value, variance, standard deviation, covariances and correlations of portfolio returns.',
        '**5.b** Calculate and interpret the covariance and correlation of portfolio returns from a joint probability function.',
        "**5.c** Define shortfall risk, calculate the safety-first ratio, and pick the optimal portfolio with Roy's safety-first criterion."
      ],
      notes: String.raw`
## Portfolio expected return

Weights are market values: $w_i = \text{value in asset } i / \text{total portfolio value}$ (they sum to 1).

$$E(R_p) = \sum_{i=1}^{n} w_i\,E(R_i)$$

The expected return is simply the weighted average. Risk is not.

## Covariance

Covariance is the expected product of the two assets' deviations from their expected values:

$$Cov(R_i, R_j) = E\{[R_i - E(R_i)][R_j - E(R_j)]\}$$

Properties:
- $Cov(R_A, R_A) = Var(R_A)$.
- Ranges from −∞ to +∞; sign gives the direction (positive: both tend to be above their means together; negative: one above when the other is below).
- Sample version: $\sum (R_{i,t} - \bar R_i)(R_{j,t} - \bar R_j)/(n-1)$.

A **covariance matrix** has variances on the diagonal; it is symmetric ($Cov_{AB} = Cov_{BA}$). For n assets: n variances and $n(n-1)/2$ **unique** covariances. (10 assets → 45 covariances.)

## Portfolio variance

General form: $Var(R_p) = \sum_i\sum_j w_i w_j Cov(R_i, R_j)$.

Two assets:

$$\sigma_p^2 = w_A^2\sigma_A^2 + w_B^2\sigma_B^2 + 2w_Aw_B\,Cov_{AB} = w_A^2\sigma_A^2 + w_B^2\sigma_B^2 + 2w_Aw_B\,\rho_{AB}\sigma_A\sigma_B$$

Three assets: three variance terms plus $2w_Aw_BCov_{AB} + 2w_Aw_CCov_{AC} + 2w_Bw_CCov_{BC}$.

Own example: 60% in A (σ 20%), 40% in B (σ 10%), ρ = 0.3.
σp² = 0.36(400) + 0.16(100) + 2(0.6)(0.4)(0.3)(20)(10) = 144 + 16 + 28.8 = 188.8 (%²) → **σp = 13.74%**, below the weighted average of 16%.

**Diversification**: the lower the covariance (or correlation), the lower the portfolio variance. Any ρ < 1 brings σp below the weighted average of the σs.

Units: if you enter variances in %² (e.g. 400), σp comes out in %; in decimals (0.04), σp comes out as a decimal. Do not mix.

Correlation $\rho_{AB} = Cov_{AB}/(\sigma_A\sigma_B)$ can replace the covariance; a **correlation matrix** has 1s on the diagonal.

## Covariance from a joint probability function

When returns are given by state of the economy with joint probabilities:

$$Cov(R_A, R_B) = \sum_{s} P(s)\,[R_{A,s} - E(R_A)][R_{B,s} - E(R_B)]$$

Own example: states with p = 0.3 / 0.5 / 0.2; A returns 18 / 10 / −2 (%), B returns 12 / 6 / 0.
E(A) = 10, E(B) = 6.6.
Cov = 0.3(8)(5.4) + 0.5(0)(−0.6) + 0.2(−12)(−6.6) = 12.96 + 0 + 15.84 = **28.8 (%²)** = 0.00288.

## Shortfall risk and Roy's safety-first criterion

**Shortfall risk**: the probability that a portfolio's value or return falls **below a target** (threshold) over a period.

**Roy's safety-first criterion**: choose the portfolio that **minimizes** P(R_p < R_L), where R_L is the minimum acceptable (threshold) return. If returns are normal, this is the portfolio with the **highest safety-first ratio**:

$$SFRatio = \frac{E(R_p) - R_L}{\sigma_p}$$

The SFRatio is the number of standard deviations between the expected return and the threshold. Shortfall probability = $N(-SFRatio)$ from the z-table.

Own example: an endowment of 50 m must not end the year below 51.5 m → $R_L$ = 3%.
- A: E = 8%, σ = 10% → (8 − 3)/10 = 0.50
- B: E = 12%, σ = 20% → 0.45
- C: E = 6%, σ = 5% → **0.60** → choose C. Shortfall probability = N(−0.60) ≈ 27.4%.

> Link with Sharpe: if $R_L$ = risk-free rate, the SFRatio *is* the Sharpe ratio.
`,
      formulas: String.raw`
$$E(R_p) = \sum w_iE(R_i) \qquad w_i = \frac{MV_i}{MV_p}$$
$$\sigma_p^2 = w_A^2\sigma_A^2 + w_B^2\sigma_B^2 + 2w_Aw_B\rho_{AB}\sigma_A\sigma_B$$
$$Cov(R_A,R_B) = \sum P(s)[R_{A,s} - E(R_A)][R_{B,s} - E(R_B)]$$
$$\rho_{AB} = \frac{Cov_{AB}}{\sigma_A\sigma_B} \qquad SFRatio = \frac{E(R_p) - R_L}{\sigma_p}$$`,
      recall: [
        'Portfolio expected return = weighted average; weights = market value shares',
        'Covariance: expected product of deviations; Cov(A,A) = Var(A); sign = direction',
        'Covariance matrix: variances on diagonal, symmetric, n(n−1)/2 unique covariances',
        'Two-asset variance: wA²σA² + wB²σB² + 2wAwBρσAσB',
        'Lower correlation → lower portfolio risk (diversification)',
        'Covariance from joint probabilities: Σ p(s)(RA − E_A)(RB − E_B)',
        'Shortfall risk = P(return below threshold)',
        "Roy: maximize SFRatio = (E(R) − RL)/σ; shortfall prob = N(−SFRatio)"
      ],
      cards: String.raw`
Portfolio expected return formula? :: $E(R_p) = \sum w_i E(R_i)$
How is a portfolio weight defined? :: Market value invested in the asset / total market value of the portfolio.
Definition of covariance between two returns? :: The expected value of the product of their deviations from their expected values.
What is the covariance of a variable with itself? :: Its variance.
Range of possible covariance values? :: From −∞ to +∞.
How many unique covariance terms are there for n assets? :: $n(n-1)/2$ (plus n variances on the diagonal).
Two-asset portfolio variance with correlation? :: $w_A^2\sigma_A^2 + w_B^2\sigma_B^2 + 2w_Aw_B\rho_{AB}\sigma_A\sigma_B$
What is on the diagonal of a correlation matrix? :: 1s (each asset's correlation with itself).
Effect of lower covariance between assets on portfolio variance? :: Lower portfolio variance — the diversification benefit (true whether covariances are positive or negative).
Covariance from a joint probability function? :: $\sum_s P(s)[R_{A,s} - E(R_A)][R_{B,s} - E(R_B)]$
Define shortfall risk. :: The probability that a portfolio's value or return falls below a target over a given period.
State Roy's safety-first criterion. :: Choose the portfolio that minimizes the probability that its return falls below a threshold R_L.
Safety-first ratio formula? :: $SFRatio = [E(R_p) - R_L]/\sigma_p$
With normal returns, which portfolio satisfies Roy's criterion? :: The one with the highest safety-first ratio.
How do you get the shortfall probability from the SFRatio? :: $N(-SFRatio)$ from the standard normal table.
When does the SFRatio equal the Sharpe ratio? :: When the threshold return equals the risk-free rate.
If variances are entered in %² (e.g. 400), in what unit is σp? :: In percent (e.g. 13.7%).
why: Why is portfolio risk lower than the weighted average of the assets' risks when ρ < 1? :: The assets do not always move together, so part of one's deviations is offset by the other's; only with ρ = 1 is there no offsetting.
why: Why does a higher SFRatio mean a lower shortfall probability? :: It means the threshold lies more standard deviations below the mean, so less of the (normal) distribution lies under the threshold.
`,
      mcq: String.raw`
!The correlation between A and B is 0.40, their covariance is 0.006 and σB = 25%. The variance of A is:
+ 0.0036.
- 0.0600.
- 0.0015.
? σA = 0.006/(0.40 × 0.25) = 0.06 → variance 0.0036.

!A portfolio is 60% in A (σ = 20%) and 40% in B (σ = 10%), ρ = 0.3. Portfolio σ is closest to:
+ 13.7%.
- 16.0%.
- 18.9%.
? 0.36(400) + 0.16(100) + 2(0.6)(0.4)(0.3)(200) = 188.8 → 13.74%.

States with probabilities 0.3 / 0.5 / 0.2. A returns 18 / 10 / −2%; B returns 12 / 6 / 0%. The covariance (in %²) is closest to:
+ 28.8.
- 12.96.
- 31.2.
? E(A) = 10, E(B) = 6.6. Cov = 0.3(8)(5.4) + 0 + 0.2(−12)(−6.6) = 28.8.

Threshold return 4%. Portfolios: A (E = 5%, σ = 8%), B (E = 11%, σ = 21%), C (E = 18%, σ = 40%). Roy's optimal portfolio is:
+ C.
- B.
- A.
? SFRatios: A 0.125, B 0.333, C 0.35 → C.

A covariance matrix for 8 assets contains how many unique covariance terms?
+ 28.
- 56.
- 64.
? 8 × 7/2 = 28.

Two assets with perfectly positive correlation (ρ = +1) are combined. The portfolio standard deviation is:
+ the weighted average of the two standard deviations.
- lower than the weighted average of the two standard deviations.
- zero.
? With ρ = 1 there is no diversification benefit.

Shortfall risk is best defined as the probability that:
+ the portfolio return falls below a stated threshold over a period.
- the portfolio underperforms its benchmark in any month.
- the portfolio's standard deviation exceeds its target.
? It is a probability relative to a minimum acceptable return or value.
`,
      gens: ['port2', 'covjoint', 'sfr']
    }
  ]
});
