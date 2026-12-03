CFA.reading({
  n: 9, topic: 'quant', title: 'Parametric and Non-Parametric Tests of Independence',
  modules: [
    {
      id: '9.1', title: 'Tests for Independence', pages: [109, 113],
      los: [
        '**9.a** Explain parametric and nonparametric tests of the hypothesis that the population correlation is zero, and decide whether to reject it.',
        '**9.b** Explain tests of independence based on contingency table data.'
      ],
      notes: String.raw`
## Is the true correlation zero? (parametric test)

A sample correlation $r$ different from zero may just be noise. Test $H_0: \rho = 0$ vs $H_a: \rho \ne 0$. If both variables are **normally distributed**:

$$t = \frac{r\sqrt{n-2}}{\sqrt{1-r^2}}, \qquad df = n - 2$$

The statistic grows with **|r|** and with the **sample size** — a modest correlation becomes significant with enough data.

Own example: r = 0.30, n = 50 → t = 0.30 × √48/√0.91 = 2.079/0.954 = **2.18**. Critical t (48 df, 5% two-tailed) ≈ 2.01 → reject H0: the variables are (positively) correlated.

This is the **Pearson** correlation, which only measures **linear** association.

## Spearman rank correlation (nonparametric)

When you only have **ranks** (e.g. funds' performance deciles in two periods), or the data are not normal, use the **Spearman rank correlation**:

1. Rank each variable separately. **Ties share the average rank**: two values tied for 2nd and 3rd both get 2.5.
2. For each pair, compute the difference in ranks $d_i$.

$$r_S = 1 - \frac{6\sum d_i^2}{n(n^2-1)}$$

Test its significance with the **same t-statistic** as above; for **n > 30** it follows a t-distribution with **n − 2** df.

Own example: 5 funds, rank differences 1, −1, 0, 2, −2 → Σd² = 10 → $r_S = 1 - 60/(5 \times 24) = 0.50$.

## Contingency tables: are two categorical characteristics independent?

A **contingency (two-way) table** counts how many observations fall into each combination of two characteristics — e.g. firms classified by earnings growth (low / medium / high) and by dividend yield (low / medium / high).

$H_0$: the two characteristics are independent. Compare observed counts $O_{ij}$ with the counts **expected under independence**:

$$E_{ij} = \frac{(\text{total row } i) \times (\text{total column } j)}{\text{overall total}}$$

$$\chi^2 = \sum_{i}\sum_{j}\frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \qquad df = (r-1)(c-1)$$

- r = number of rows, c = number of columns. A 3 × 3 table → 4 df; 2 × 4 → 3 df.
- Reject independence if χ² exceeds the critical value (it is a one-sided, right-tail test). Example: 4 df, 5% → critical value 9.488.

Own mini-example: a row total of 80, a column total of 60, grand total 240 → E = 80 × 60/240 = 20. If 32 firms are actually observed in that cell, the cell contributes (32 − 20)²/20 = 7.2 to χ².
`,
      formulas: String.raw`
$$t = \frac{r\sqrt{n-2}}{\sqrt{1-r^2}}, \;df = n-2$$
$$r_S = 1 - \frac{6\sum d_i^2}{n(n^2-1)}$$
$$E_{ij} = \frac{R_i \times C_j}{N} \qquad \chi^2 = \sum\frac{(O_{ij}-E_{ij})^2}{E_{ij}}, \;df = (r-1)(c-1)$$`,
      recall: [
        'Test of ρ = 0: t = r√(n−2)/√(1−r²), df = n − 2, variables normal',
        'The t-statistic rises with |r| and with sample size',
        'Pearson = linear association only',
        'Spearman rank correlation: nonparametric, ranks (ties get average rank), rs = 1 − 6Σd²/[n(n²−1)]',
        'Spearman significance: same t-statistic, t-distribution with n − 2 df when n > 30',
        'Contingency table: counts by two categorical characteristics; H0 = independent',
        'Expected count = row total × column total / grand total',
        'χ² = Σ(O − E)²/E with (r − 1)(c − 1) df; reject if above critical value'
      ],
      cards: String.raw`
Test statistic for H0: population correlation = 0? :: $t = r\sqrt{n-2}/\sqrt{1-r^2}$ with n − 2 degrees of freedom.
What assumption does the parametric correlation test require? :: Both variables are normally distributed.
Two things that increase the t-statistic for a correlation test? :: A larger |r| and a larger sample size.
What does the Pearson correlation measure? :: The strength of the linear relationship between two variables.
When should you use the Spearman rank correlation? :: When data are ranks or when the normality assumptions of the parametric test are not met.
Formula for the Spearman rank correlation? :: $r_S = 1 - 6\sum d_i^2/[n(n^2-1)]$, where $d_i$ is the difference in ranks.
How are tied values ranked in a Spearman test? :: They share the average of the ranks they occupy (e.g. 2nd and 3rd → 2.5 each).
Distribution of the Spearman test statistic when n > 30? :: t-distribution with n − 2 df.
What is a contingency table? :: A two-way table counting observations that have each combination of two characteristics.
What hypothesis does a contingency-table chi-square test examine? :: H0: the two characteristics are independent.
Expected frequency of a cell under independence? :: Row total × column total / grand total.
Chi-square statistic for a contingency table? :: $\sum (O_{ij} - E_{ij})^2/E_{ij}$ over all cells.
Degrees of freedom for a contingency table test? :: (rows − 1) × (columns − 1).
A 4 × 3 contingency table test has how many degrees of freedom? :: (4 − 1)(3 − 1) = 6.
why: Why can a weak correlation of 0.15 be statistically significant? :: With a large sample the standard error of r is small, so even a weak correlation is unlikely to arise by chance if ρ = 0.
why: Why does the contingency test compare observed and expected counts? :: Under independence, each cell's share should equal the product of its row and column shares; large deviations signal the characteristics are related.
`,
      mcq: String.raw`
!The test statistic of a Spearman rank correlation test with a sample size above 30 follows a:
+ t-distribution.
- normal distribution.
- chi-square distribution.
? Same t-statistic as the parametric test, n − 2 df.

!A contingency table can be used to test:
+ whether two characteristics of a sample are independent.
- whether a population mean equals a given value.
- whether two population variances are equal.
? χ² test of independence on counts.

For a parametric test of whether a correlation coefficient equals zero, it is least likely that:
+ the degrees of freedom are n − 1.
- the test statistic increases with sample size.
- the test statistic follows a t-distribution.
? df = n − 2.

r = 0.30, n = 50. The t-statistic for H0: ρ = 0 is closest to:
+ 2.18.
- 2.08.
- 1.53.
? 0.30 × √48 / √(1 − 0.09) = 2.078/0.954 = 2.18.

A contingency table has 3 rows and 3 columns. The degrees of freedom are:
+ 4.
- 9.
- 6.
? (3 − 1)(3 − 1) = 4.

A cell's row total is 80, column total 60, grand total 240. Its expected frequency under independence is:
+ 20.
- 26.7.
- 140.
? 80 × 60/240 = 20.

Five funds ranked in two years show rank differences of 1, −1, 0, 2 and −2. The Spearman rank correlation is:
+ 0.50.
- 0.90.
- 0.17.
? 1 − 6(10)/(5 × 24) = 0.50.
`,
      gens: ['corrtest', 'chicont']
    }
  ]
});
