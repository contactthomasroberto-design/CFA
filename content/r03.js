CFA.reading({
  n: 3, topic: 'quant', title: 'Statistical Measures of Asset Returns',
  modules: [
    {
      id: '3.1', title: 'Central Tendency and Dispersion', pages: [46, 52],
      los: [
        '**3.a** Calculate, interpret and evaluate measures of central tendency and location.',
        '**3.b** Calculate, interpret and evaluate measures of dispersion.'
      ],
      notes: String.raw`
## Central tendency: where is the "middle"?

- **Arithmetic mean** — sum of values / number of values. The sample mean $\bar X = \sum X_i / n$ is used to infer the population mean $\mu$. Most used, but sensitive to outliers.
- **Median** — the middle value of the sorted data. With an even number of observations, average the two middle values. Not affected by extreme values, so it is better when outliers (or data errors) are present.
- **Mode** — the most frequent value. A dataset can have one (unimodal), two (bimodal), three (trimodal) or no mode. For continuous data such as returns, we group data into intervals and report the **modal interval**.

Quick example: returns 8, −4, 14, 10, 2 → sorted −4, 2, 8, 10, 14 → median 8; mean 6.

## Dealing with outliers

- **Trimmed mean** — drop a stated percentage of the most extreme observations, half from each end. A 2% trimmed mean removes the lowest 1% and highest 1%. The denominator shrinks.
- **Winsorized mean** — instead of dropping, **replace** the extremes. A 90% winsorized mean replaces every value below the 5th percentile by the 5th percentile and every value above the 95th by the 95th, then averages. The denominator stays $n$.

## Location: quantiles

A **quantile** is a value at or below which a stated share of the data lies.

| Quantile | Splits the data into |
|---|---|
| Quartile | 4 parts (Q1 = 25th pct, Q2 = median, Q3 = 75th) |
| Quintile | 5 parts |
| Decile | 10 parts |
| Percentile | 100 parts |

Position of the $y$-th percentile in a sorted sample of $n$: $L_y = (n+1)\,y/100$. If $L_y$ is not a whole number, interpolate between the neighbouring observations.

**Interquartile range (IQR)** = Q3 − Q1: spread of the middle half of the data.

A **box-and-whisker plot** shows the IQR as a box and the full range as whiskers. A whisker much longer on one side suggests outliers on that side.

## Dispersion: how spread out? (= risk)

Investment trade-off: central tendency measures reward, dispersion measures risk.

- **Range** = max − min. Simple, uses only two observations.
- **Mean absolute deviation** — average distance to the mean. Absolute values are needed because deviations from the mean always sum to zero.

$$MAD = \frac{\sum |X_i - \bar X|}{n}$$

- **Sample variance** — average squared deviation, with $n - 1$ in the denominator:

$$s^2 = \frac{\sum (X_i - \bar X)^2}{n - 1}$$

  Dividing by $n$ would systematically **underestimate** the population variance (biased), especially in small samples. Using $n - 1$ makes $s^2$ unbiased.

- **Sample standard deviation** $s = \sqrt{s^2}$ — same unit as the data (%, €), so far easier to interpret than "percent squared".

Worked example (own data 8, −4, 14, 10, 2; mean 6): deviations 2, −10, 8, 4, −4.
MAD = 28/5 = 5.6%. $s^2$ = (4 + 100 + 64 + 16 + 16)/4 = 50 (%²) → s = 7.07%.

- **Coefficient of variation** — relative dispersion, risk per unit of return. Lower is better. Useful to compare assets with very different means.

$$CV = \frac{s}{\bar X}$$

## Downside risk: target semideviation

Variance treats upside and downside surprises alike. Investors mostly fear the downside. **Target downside deviation** only counts observations **below a target** B:

$$s_{target} = \sqrt{\frac{\sum_{X_i < B}(X_i - B)^2}{n - 1}}$$

The denominator is still $n - 1$ (all observations), even though only those below the target appear in the numerator. A higher target gives a larger downside deviation.

Same data, target 6%: values below → −4 and 2 → (100 + 16)/4 = 29 → 5.39%. Target 9%: 8, −4, 2 below → (1 + 169 + 49)/4 = 54.75 → 7.40%.
`,
      formulas: String.raw`
$$\bar X = \frac{\sum X_i}{n} \qquad L_y = (n+1)\frac{y}{100}$$
$$MAD = \frac{\sum|X_i - \bar X|}{n} \qquad s^2 = \frac{\sum(X_i - \bar X)^2}{n-1} \qquad s = \sqrt{s^2}$$
$$CV = \frac{s}{\bar X} \qquad s_{target} = \sqrt{\frac{\sum_{X_i<B}(X_i - B)^2}{n-1}}$$`,
      recall: [
        'Mean, median (middle; average of two middle values if n even), mode (most frequent; modal interval for continuous data)',
        'Median is robust to outliers; mean is not',
        'Trimmed mean drops extremes (smaller n); winsorized replaces them with percentile values (same n)',
        'Quartiles, quintiles, deciles, percentiles; Ly = (n+1)y/100; IQR = Q3 − Q1; box-and-whisker plot',
        'Range = max − min',
        'MAD uses absolute deviations because deviations sum to zero',
        'Sample variance uses n − 1 to be unbiased; standard deviation in original units',
        'CV = s / mean: risk per unit of return, lower is better',
        'Target downside deviation: only observations below target, but denominator n − 1'
      ],
      cards: String.raw`
How do you find the median of an even number of observations? :: Sort them and take the average of the two middle values.
When is the median a better measure of central tendency than the mean? :: When the data contain outliers (extreme values or errors), which pull the mean but not the median.
What is a modal interval? :: For continuous data, the interval (bin) containing the most observations, used instead of a single mode.
What is a bimodal distribution? :: One with two values (or intervals) that occur most frequently.
Difference between a trimmed mean and a winsorized mean? :: Trimmed: discards a % of the most extreme observations. Winsorized: replaces them with the boundary percentile values, keeping n.
For a 90% winsorized mean, which percentiles replace the extremes? :: The 5th and the 95th percentiles.
Which mean (trimmed or winsorized) uses the full sample size in its denominator? :: The winsorized mean.
Define quantile. :: A value at or below which a stated proportion of the data lies.
The third quartile corresponds to which percentile? :: The 75th percentile.
Formula for the location of the y-th percentile? :: $L_y = (n+1)\,y/100$, interpolating if not an integer.
What is the interquartile range? :: Q3 − Q1: the range of the middle 50% of observations.
What does a box-and-whisker plot show? :: The box shows the central part (e.g. IQR) and the whiskers the full range; asymmetric whiskers hint at outliers on one side.
Formula for the mean absolute deviation? :: $MAD = \sum |X_i - \bar X| / n$
Why does the MAD use absolute values? :: Because the sum of deviations from the arithmetic mean is always zero.
Formula for the sample variance? :: $s^2 = \sum (X_i - \bar X)^2 / (n - 1)$
Why is the sample variance divided by n − 1 rather than n? :: Dividing by n systematically underestimates the population variance (biased); n − 1 makes it unbiased.
Why is the standard deviation easier to interpret than the variance? :: It is in the same units as the data, while variance is in squared units.
Formula and meaning of the coefficient of variation? :: $CV = s/\bar X$: risk per unit of return; lower is better.
When is the CV more useful than the standard deviation? :: When comparing the dispersion of assets or datasets with very different means.
What is target downside deviation (semideviation)? :: A downside risk measure using only deviations of observations below a target: $\sqrt{\sum_{X<B}(X-B)^2/(n-1)}$.
What happens to target downside deviation if the target is raised? :: It increases (more observations fall below, and deviations are larger).
why: Why might an analyst prefer downside deviation to standard deviation? :: Investors care about losses or shortfalls, not about upside surprises; standard deviation penalizes both equally.
why: Why can't you compare a 10% standard deviation on an asset returning 4% with a 10% standard deviation on one returning 20%? :: The risk per unit of return is very different (CV 2.5 vs 0.5); absolute dispersion ignores the size of the reward.
`,
      mcq: String.raw`
!A dataset has 100 observations. Which mean is calculated with 100 in the denominator?
+ The winsorized mean, but not the trimmed mean.
- Both the trimmed mean and the winsorized mean.
- The trimmed mean, but not the winsorized mean.
? Winsorizing replaces extreme values (n unchanged); trimming removes them (n decreases).

!Annual returns: 10%, −6%, 18%, 4%, 9%. The sample standard deviation is closest to:
+ 8.8%.
- 7.9%.
- 78.0%.
? Mean 7. Squared deviations: 9, 169, 121, 9, 4 = 312. s² = 312/4 = 78 → s = 8.83%.

Using the same returns (10, −6, 18, 4, 9), the median is:
+ 9%.
- 7%.
- 4%.
? Sorted: −6, 4, 9, 10, 18 → 9.

Returns 8%, −4%, 14%, 10%, 2%. The target downside deviation for a 6% target is closest to:
+ 5.4%.
- 4.8%.
- 7.1%.
? Below target: −4 (−10) and 2 (−4). (100 + 16)/(5 − 1) = 29 → 5.39%.

Asset A: mean 4%, s = 6%. Asset B: mean 12%, s = 15%. Which has less risk per unit of return?
+ B, with a CV of 1.25.
- A, with a CV of 1.50.
- A, because its standard deviation is lower.
? CV_A = 6/4 = 1.5; CV_B = 15/12 = 1.25. B has less risk per unit of return.

The interquartile range is the difference between the:
+ 75th and 25th percentiles.
- maximum and minimum values.
- 90th and 10th percentiles.
? IQR = Q3 − Q1.

Using n rather than n − 1 when computing a sample variance will:
+ systematically underestimate the population variance.
- systematically overestimate the population variance.
- produce an unbiased estimate.
? n − 1 corrects the downward bias.

The mean absolute deviation uses absolute values because:
+ the sum of deviations from the mean is zero.
- squared deviations overweight outliers.
- the mean may be negative.
? Positive and negative deviations cancel exactly, so their plain average would always be 0.
`,
      gens: ['stats', 'mad', 'cv', 'quantile']
    },
    {
      id: '3.2', title: 'Skewness, Kurtosis, and Correlation', pages: [53, 63],
      los: [
        '**3.c** Interpret and evaluate skewness and kurtosis (no calculation required).',
        '**3.d** Interpret the correlation between two variables.'
      ],
      notes: String.raw`
## Skewness: is the distribution lopsided?

A **symmetrical** distribution looks the same on both sides of its mean: losses between −6% and −4% are as frequent as gains between +4% and +6%. **Skewness** measures departures from symmetry, which come from outliers on one side.

- **Positive (right) skew** — long right tail, large positive outliers. The outliers pull the mean up: **mode < median < mean**. Example: house prices in a street where one villa is worth ten times the others.
- **Negative (left) skew** — long left tail, large losses: **mean < median < mode**.
- Symmetrical (unimodal): mean = median = mode.

Memory aid: the **mean is pulled toward the tail**; the median always sits between the mean and the mode.

Sample skewness is (approximately) the average of **cubed** deviations divided by $s^3$:

$$S_K \approx \frac{1}{n}\frac{\sum (X_i - \bar X)^3}{s^3}$$

Cubing keeps the sign: if deviations above the mean are larger on average, the measure is positive. Dividing by $s^3$ makes it unit-free. Rule of thumb: |skewness| > 0.5 is considered significant. You need to *interpret* it, not compute it.

## Kurtosis: how fat are the tails?

Kurtosis measures how peaked a distribution is and, more importantly, **how likely extreme outcomes are** compared with a normal distribution.

- **Leptokurtic** — more peaked **and fatter tails**: more small deviations *and* more extreme deviations than a normal. Excess kurtosis > 0.
- **Platykurtic** — flatter, thinner tails. Excess kurtosis < 0.
- **Mesokurtic** — same as normal. Excess kurtosis = 0.

The kurtosis of any normal distribution is **3**; **excess kurtosis = kurtosis − 3**.

$$K_E \approx \frac{1}{n}\frac{\sum (X_i - \bar X)^4}{s^4} - 3$$

Why it matters: real asset returns are not normal — they tend to show **negative skew and fat tails**. A model that assumes normality underestimates the probability of large losses. Risk managers therefore focus on the tails. More negative skew and more excess kurtosis = more risk.

## Covariance and correlation

A **scatter plot** places each pair (X, Y) as a point. It can reveal relationships that a single number misses, including **nonlinear** ones (a U-shape can have a correlation near zero).

**Sample covariance** — do the two variables move together?

$$s_{XY} = \frac{\sum (X_i - \bar X)(Y_i - \bar Y)}{n - 1}$$

Positive → they tend to be above their means at the same time. But its size depends on the units (yen vs dollars) and is in squared units, so it says nothing about *strength*.

**Correlation** standardizes it:

$$r_{XY} = \frac{s_{XY}}{s_X\,s_Y}$$

- Measures the strength of the **linear** relationship; no units; between −1 and +1.
- +1: perfect positive linear relation; −1: perfect negative; 0: **no linear** relation (there may still be a nonlinear one).
- Example: Var(A) = 0.0036, Var(B) = 0.0100, Cov = 0.0042 → r = 0.0042/(0.06 × 0.10) = 0.70: positive and fairly strong.

## Limits of correlation

- **Correlation is not causation**, and even if there were a causal link, correlation would not say which way it runs.
- **Outliers** can create or destroy correlation; check whether removing them changes the result and whether they carry information or noise.
- **Spurious correlation**: a correlation due to chance, or to both variables being driven by a third (e.g. both trend with inflation or time).
`,
      formulas: String.raw`
$$S_K \approx \frac{1}{n}\frac{\sum (X_i-\bar X)^3}{s^3} \qquad K_E \approx \frac{1}{n}\frac{\sum (X_i-\bar X)^4}{s^4} - 3$$
$$s_{XY} = \frac{\sum (X_i-\bar X)(Y_i-\bar Y)}{n-1} \qquad r_{XY} = \frac{s_{XY}}{s_X s_Y}$$`,
      recall: [
        'Symmetric: mean = median = mode',
        'Positive skew: long right tail, mode < median < mean',
        'Negative skew: long left tail, mean < median < mode',
        'Mean is pulled toward the tail; median between mean and mode',
        'Skewness uses cubed deviations / s³; |skew| > 0.5 significant',
        'Kurtosis of a normal = 3; excess kurtosis = kurtosis − 3',
        'Leptokurtic: peaked, fat tails, excess > 0; platykurtic: flat, thin tails, excess < 0; mesokurtic = normal',
        'Real returns: negative skew and fat tails → normal models underestimate big losses',
        'Covariance depends on units; correlation = cov/(sX sY), −1 to +1, linear only',
        'Scatter plots reveal nonlinear relationships',
        'Correlation ≠ causation; outliers; spurious correlation (chance or third variable)'
      ],
      cards: String.raw`
What does skewness measure? :: How far a distribution departs from symmetry around its mean.
Order of mean, median and mode for a positively skewed distribution? :: Mode < median < mean.
Order of mean, median and mode for a negatively skewed distribution? :: Mean < median < mode.
A distribution's mean is greater than its median. What kind of skew? :: Positive (right) skew.
Why is sample skewness computed with cubed deviations? :: Cubing preserves the sign, so larger deviations above the mean give a positive value and larger ones below give a negative value.
What value of sample skewness is considered significant? :: An absolute value above 0.5.
What is the kurtosis of a normal distribution? :: 3 (excess kurtosis 0).
Define excess kurtosis. :: Kurtosis minus 3.
What is a leptokurtic distribution? :: More peaked than normal with fatter tails: more small and more extreme deviations; excess kurtosis > 0.
What is a platykurtic distribution? :: Flatter than normal with thinner tails; excess kurtosis < 0.
What is a mesokurtic distribution? :: One with the same kurtosis as a normal distribution (excess = 0).
What do actual securities returns typically show versus a normal distribution? :: Skewness (often negative) and fat tails (positive excess kurtosis).
Formula for sample covariance? :: $s_{XY} = \sum (X_i - \bar X)(Y_i - \bar Y)/(n-1)$
Why is covariance hard to interpret? :: Its magnitude depends on the units of the variables (and is in squared units), so it does not show the strength of the relationship.
Formula for the correlation coefficient? :: $r = s_{XY}/(s_X s_Y)$
What does a correlation of 0 mean? :: There is no linear relationship; a nonlinear relationship may still exist.
What advantage does a scatter plot have over a correlation coefficient? :: It can reveal nonlinear relationships and outliers.
What is spurious correlation? :: A correlation caused by chance or by both variables' link to a third variable, without a real relationship between them.
why: Why should a risk manager worry if returns are leptokurtic and negatively skewed? :: Extreme losses are more likely than a normal model predicts, so risk measures based on normality understate tail risk.
why: Why does a correlation of +0.25 not mean that X causes Y? :: Correlation only measures linear co-movement; it says nothing about causation or its direction, and the link may come from a third variable.
`,
      mcq: String.raw`
!A return distribution has a mean greater than its median. It is most likely:
+ positively skewed.
- symmetric.
- leptokurtic.
? The mean is pulled toward the long right tail.

!A distribution with more small deviations and more extremely large deviations from the mean than a normal distribution:
+ has positive excess kurtosis.
- has negative excess kurtosis.
- is positively skewed.
? That is the definition of a leptokurtic (fat-tailed, peaked) distribution.

A correlation of +0.25 between two variables is best interpreted as:
+ when one is above its mean, the other tends to be above its mean as well, but the linear relation is weak.
- a strong linear relationship.
- a change in one variable usually causes a change in the other.
? Positive but weak linear association; correlation does not imply causation.

For a negatively skewed unimodal distribution:
+ the mean is less than the median, which is less than the mode.
- the mode is less than the median, which is less than the mean.
- the median is less than the mean, which is less than the mode.
? Large negative outliers pull the mean to the left.

Var(A) = 0.0036, Var(B) = 0.0100 and Cov(A,B) = 0.0042. The correlation is:
+ 0.70.
- 0.42.
- 1.17.
? 0.0042/(0.06 × 0.10) = 0.70.

A distribution with excess kurtosis of −0.8 is:
+ platykurtic.
- leptokurtic.
- mesokurtic.
? Negative excess kurtosis = flatter, thinner tails than normal.

Two variables have a correlation close to zero. Which statement is most accurate?
+ There may still be a strong nonlinear relationship between them.
- They are independent.
- Their covariance is large.
? Correlation captures only linear relationships; a scatter plot could reveal a nonlinear pattern.

Ice-cream sales and drowning incidents are highly correlated. This is best described as:
+ spurious correlation driven by a third variable (temperature).
- evidence that ice cream causes drowning.
- negative correlation.
? Both depend on summer weather; no causal link between them.
`,
      gens: ['corr']
    }
  ]
});
