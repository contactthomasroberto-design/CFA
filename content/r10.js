CFA.reading({
  n: 10, topic: 'quant', title: 'Simple Linear Regression',
  modules: [
    {
      id: '10.1', title: 'Linear Regression Basics', pages: [114, 121],
      los: [
        '**10.a** Describe a simple linear regression model, the least squares criterion and the interpretation of the coefficients.',
        '**10.b** Explain the assumptions of the model and how residuals and residual plots reveal violations.'
      ],
      notes: String.raw`
## What regression does

Simple linear regression explains the **variation** of a dependent variable (how far it moves from its mean) using **one** independent variable. (Variation ≠ variance: variation is the sum of squared deviations, not divided by n − 1.)

- **Dependent variable Y** = explained, endogenous, predicted variable.
- **Independent variable X** = explanatory, exogenous, predicting variable.

If you use GDP growth to predict stock returns, returns are Y and GDP growth is X.

## The model and the fitted line

$$Y_i = b_0 + b_1X_i + \varepsilon_i \qquad \hat Y_i = \hat b_0 + \hat b_1 X_i$$

A hat (^) denotes an estimate or prediction. $\varepsilon_i$ is the residual (error): actual minus predicted.

## Ordinary least squares (OLS)

Among all possible lines, OLS picks the one that **minimizes the sum of squared vertical distances** between actual and predicted Y — the **sum of squared errors (SSE)**:

$$\min \sum (Y_i - \hat Y_i)^2$$

$$\hat b_1 = \frac{Cov(X,Y)}{Var(X)} = \frac{\sum (X_i - \bar X)(Y_i - \bar Y)}{\sum (X_i - \bar X)^2} \qquad \hat b_0 = \bar Y - \hat b_1 \bar X$$

The intercept formula shows the line always passes through the point of means $(\bar X, \bar Y)$.

Own example: Cov(X,Y) = 12, Var(X) = 10, $\bar X$ = 2, $\bar Y$ = 3 → $\hat b_1$ = 1.2, $\hat b_0$ = 3 − 1.2 × 2 = 0.6.

## Interpreting the coefficients

- **Slope** $\hat b_1$: expected change in Y for a **one-unit change in X**. A slope of 10 means Y moves 10 units when X moves 1 unit.
- **Intercept** $\hat b_0$: predicted Y when X = 0.

Investment example (own numbers): regress a stock's monthly excess return on the market's excess return; slope 1.2, intercept 0.5%. If the market excess return rises 1%, the stock's is expected to rise 1.2%; with a zero market excess return the stock is expected to earn 0.5%.

> When Y is a stock's (excess) return and X the market's, the slope is the stock's **beta**: its systematic risk. Beta < 1 → less market risk than average; > 1 → more.

The **size** of the slope says nothing about how *reliable* the relationship is. Significance requires a hypothesis test (module 10.2).

## The four assumptions (mostly about the residuals)

1. **Linearity** — the true relationship between Y and X is linear.
2. **Homoskedasticity** — the variance of the residuals is constant across observations.
3. **Independence** — residuals are uncorrelated with one another (the X–Y pairs are independent).
4. **Normality** — residuals are normally distributed.

(The independent variable must be uncorrelated with the residuals; the *dependent* variable obviously is not.)

## Spotting violations with residual plots

Plot residuals against X (or against time):

- **Non-linearity** — residuals follow a pattern (e.g. positive, then negative, then positive again) instead of scattering randomly around zero. A straight line is the wrong model.
- **Heteroskedasticity** — the spread of residuals **fans out** as X grows, or changes over time.
- **Dependence** — a recurring pattern over time, e.g. a big negative residual every December (seasonality in sales regressed on GDP). Then the estimated variances of the parameters are wrong.
- **Non-normality** — matters for hypothesis tests; with a large sample, the CLT may rescue the parameter estimates.

**Outliers** (huge residuals or extreme X values) pull the OLS line toward them, so the model fits the other observations badly.
`,
      formulas: String.raw`
$$Y_i = b_0 + b_1X_i + \varepsilon_i$$
$$\hat b_1 = \frac{\sum(X_i-\bar X)(Y_i-\bar Y)}{\sum(X_i-\bar X)^2} = \frac{Cov_{XY}}{\sigma_X^2} \qquad \hat b_0 = \bar Y - \hat b_1\bar X$$`,
      recall: [
        'Y = dependent/explained/endogenous; X = independent/explanatory/exogenous',
        'Model Y = b0 + b1X + ε; residual = actual − predicted',
        'OLS minimizes the sum of squared errors (vertical distances)',
        'b1 = Cov(X,Y)/Var(X); b0 = Ȳ − b1X̄; line passes through the means',
        'Slope: change in Y per one-unit change in X; intercept: Y when X = 0',
        'Slope of stock excess return on market excess return = beta',
        'Assumptions: linearity, homoskedasticity, independence of residuals, normality of residuals',
        'Residual plots: patterns → nonlinearity; fanning out → heteroskedasticity; seasonal pattern → dependence; outliers distort the fit'
      ],
      cards: String.raw`
What is the purpose of simple linear regression? :: To explain the variation in a dependent variable using the variation in one independent variable.
Other names for the dependent variable? :: Explained, endogenous or predicted variable.
Other names for the independent variable? :: Explanatory, exogenous or predicting variable.
You use GDP growth to forecast stock returns. Which is the independent variable? :: GDP growth.
What does OLS minimize? :: The sum of squared errors (squared vertical distances between actual and predicted Y).
Formula for the OLS slope? :: $\hat b_1 = Cov(X,Y)/Var(X)$
Formula for the OLS intercept? :: $\hat b_0 = \bar Y - \hat b_1\bar X$
Which point does the OLS regression line always pass through? :: The point of means $(\bar X, \bar Y)$.
Interpret a slope coefficient of 0.8. :: Y is expected to change by 0.8 units for each one-unit change in X.
Interpret the intercept. :: The predicted value of Y when X equals zero.
What is the slope called when regressing a stock's excess returns on the market's excess returns? :: Beta — a measure of systematic risk.
Does a large slope coefficient mean X strongly explains Y? :: No; significance must be assessed with a hypothesis test or confidence interval.
List the four assumptions of simple linear regression. :: Linear relationship; homoskedastic residuals; independent (uncorrelated) residuals; normally distributed residuals.
What is homoskedasticity? :: Constant variance of the residuals across all observations.
How does heteroskedasticity appear on a residual plot? :: The spread of residuals changes (e.g. fans out) as X increases or over time.
How does a nonlinear relationship appear on a residual plot? :: Residuals show a systematic pattern (e.g. positive, then negative, then positive) rather than random scatter.
What residual pattern suggests the independence assumption is violated? :: A recurring pattern over time, such as large residuals every December (seasonality).
Is it an assumption that the dependent variable is uncorrelated with the residuals? :: No — the independent variable must be uncorrelated with the residuals.
What is the effect of outliers on OLS? :: They pull the fitted line toward them, so the model fits the other observations poorly.
why: Why does OLS square the errors rather than just summing them? :: Positive and negative errors would cancel out; squaring makes all errors count and penalizes large misses more.
why: Why is non-normality of residuals less of a problem in large samples? :: By the central limit theorem, the coefficient estimates are approximately normal anyway, so tests remain approximately valid.
`,
      mcq: String.raw`
!The most appropriate interpretation of a slope coefficient of 10.0 is:
+ if the independent variable changes by 1 unit, the dependent variable is expected to change by 10 units.
- the predicted value of the dependent variable when the independent variable is zero is 10.0.
- if the independent variable changes by 10 units, the dependent variable changes by 1 unit.
? Slope = change in Y per one-unit change in X. The intercept is the value at X = 0.

!Which is least likely a necessary assumption of simple linear regression?
+ The dependent variable is uncorrelated with the residuals.
- The residuals have constant variance.
- The residuals are independently distributed.
? It is the independent variable that must be uncorrelated with the residuals.

Cov(X,Y) = 12, Var(X) = 10, mean X = 2, mean Y = 3. The estimated intercept is:
+ 0.6.
- 1.2.
- 3.0.
? b1 = 1.2; b0 = 3 − 1.2 × 2 = 0.6.

A residual plot shows residuals whose dispersion grows steadily as X increases. This indicates:
+ heteroskedasticity.
- a nonlinear relationship.
- seasonality.
? Non-constant variance of the residuals = heteroskedasticity.

Ordinary least squares chooses the line that minimizes the:
+ sum of squared vertical distances between actual and predicted values of Y.
- sum of absolute horizontal distances.
- number of residuals different from zero.
? OLS minimizes SSE.

A stock's excess returns regressed on the market's give a slope of 0.7. The stock:
+ has less systematic risk than the market.
- has more systematic risk than the market.
- has negative correlation with the market.
? Beta 0.7 < 1: it moves less than the market on average.
`,
      gens: ['ols']
    },
    {
      id: '10.2', title: 'Analysis of Variance (ANOVA) and Goodness of Fit', pages: [122, 126],
      los: [
        '**10.c** Calculate and interpret measures of fit; formulate and evaluate tests of fit and of regression coefficients.',
        '**10.d** Describe ANOVA in regression, interpret its results, and calculate and interpret the standard error of estimate.'
      ],
      notes: String.raw`
## Splitting total variation (ANOVA)

$$\underbrace{\sum (Y_i - \bar Y)^2}_{SST\text{ (total)}} = \underbrace{\sum (\hat Y_i - \bar Y)^2}_{SSR\text{ (explained)}} + \underbrace{\sum (Y_i - \hat Y_i)^2}_{SSE\text{ (unexplained)}}$$

- **SST** — total variation of Y around its mean.
- **SSR** (sum of squares regression) — the part explained by X: predicted values vs the mean.
- **SSE** (sum of squared errors, residual sum of squares) — the unexplained part: actual vs predicted.

Mean squares divide by degrees of freedom (k = number of independent variables, 1 here):
- **MSR** = SSR / k = SSR in simple regression.
- **MSE** = SSE / (n − k − 1) = SSE / (n − 2).

| Source | df | Sum of squares | Mean square |
|---|---|---|---|
| Regression | k = 1 | SSR | MSR = SSR/1 |
| Error | n − 2 | SSE | MSE = SSE/(n − 2) |
| Total | n − 1 | SST | |

## Measures of fit

**Coefficient of determination**: share of the total variation explained by X.

$$R^2 = \frac{SSR}{SST} = 1 - \frac{SSE}{SST}$$

In simple regression, $R^2 = r^2$ (squared correlation between X and Y). An R² of 0.36 means X explains 36% of Y's variation.

**Standard error of estimate (SEE)**: the standard deviation of the residuals. Lower = better fit.

$$SEE = \sqrt{MSE} = \sqrt{\frac{SSE}{n-2}}$$

## F-test: does the regression explain anything?

$$F = \frac{MSR}{MSE} = \frac{SSR/k}{SSE/(n-k-1)}$$

H0: b1 = 0 vs Ha: b1 ≠ 0. df = 1 (numerator) and n − 2 (denominator). It is a **one-tailed** test: reject if F > F critical (use the 5% table for a 5% test). With one X, the F-test is equivalent to the t-test on the slope ($F = t^2$).

Own example: n = 42, SSR = 180, SSE = 320 → SST = 500. R² = 0.36. MSE = 320/40 = 8 → SEE = 2.83. F = 180/8 = **22.5** > F critical (1, 40) ≈ 4.08 → reject H0: the slope is significant.

## t-test on a coefficient

$$t = \frac{\hat b_1 - b_1}{s_{\hat b_1}}, \qquad df = n - 2$$

To test significance: H0: b1 = 0 vs Ha: b1 ≠ 0 (two-tailed). Same logic for the intercept (H0: b0 = 0).

Own example: $\hat b_1$ = 1.2, standard error 0.4, n = 42 → t = 3.0 > 2.021 (40 df, 5%) → slope significantly different from 0.

Equivalent: the t-test for the correlation between X and Y, $t = r\sqrt{n-2}/\sqrt{1-r^2}$, gives the same value in simple regression.

A **confidence interval** for a coefficient, or for a predicted Y, uses the critical t with **n − 2** degrees of freedom.
`,
      formulas: String.raw`
$$SST = SSR + SSE$$
$$R^2 = \frac{SSR}{SST} \qquad MSR = \frac{SSR}{k} \qquad MSE = \frac{SSE}{n-k-1}$$
$$SEE = \sqrt{MSE} \qquad F = \frac{MSR}{MSE} \qquad t = \frac{\hat b_1 - b_1}{s_{\hat b_1}}\;(df = n-2)$$`,
      recall: [
        'SST = SSR + SSE (total = explained + unexplained)',
        'MSR = SSR/k (= SSR); MSE = SSE/(n − 2)',
        'R² = SSR/SST = r² in simple regression',
        'SEE = √MSE = standard deviation of residuals; lower is better',
        'F = MSR/MSE, df 1 and n − 2, one-tailed; F = t² with one X',
        't-test on slope: (b̂1 − b1)/s(b̂1), df n − 2; H0: b1 = 0 for significance',
        'Confidence intervals for coefficients and predicted values use t with n − 2 df'
      ],
      cards: String.raw`
What does SST measure? :: The total variation of the dependent variable around its mean: $\sum (Y_i - \bar Y)^2$.
What does SSR (sum of squares regression) measure? :: The variation explained by the independent variable: $\sum(\hat Y_i - \bar Y)^2$.
What does SSE measure? :: The unexplained variation: $\sum(Y_i - \hat Y_i)^2$.
Relationship between SST, SSR and SSE? :: SST = SSR + SSE.
Formula for MSE in simple regression? :: SSE / (n − 2).
Formula for MSR in simple regression? :: SSR / 1 = SSR.
Define R². :: The proportion of the total variation in Y explained by X: SSR/SST.
How is R² related to the correlation in simple regression? :: R² = r².
What is the standard error of estimate (SEE)? :: The standard deviation of the residuals: √MSE = √[SSE/(n − 2)].
F-statistic in a regression? :: F = MSR/MSE.
Degrees of freedom of the F-test in simple regression? :: 1 (numerator) and n − 2 (denominator).
Is the regression F-test one-tailed or two-tailed? :: One-tailed (reject if F > critical value).
Relationship between F and the t-statistic of the slope in simple regression? :: F = t².
t-statistic for testing a slope coefficient? :: $t = (\hat b_1 - b_1)/s_{\hat b_1}$ with n − 2 df.
Hypotheses to test whether the intercept is significant? :: H0: b0 = 0 vs Ha: b0 ≠ 0.
Degrees of freedom for confidence intervals around a coefficient or a predicted Y in simple regression? :: n − 2.
why: Why is MSE divided by n − 2 rather than n? :: Two parameters (b0 and b1) were estimated from the data, using up two degrees of freedom.
why: Why does a higher SEE mean a worse fit? :: Residuals are more dispersed, so actual Y values lie further from the regression line on average.
`,
      mcq: String.raw`
!In simple linear regression, the degrees of freedom of the critical t-value used for a confidence interval around both a coefficient and a predicted Y-value are:
+ n − 2 in both cases.
- n in both cases.
- n − 1 for the coefficient and n − 2 for the predicted value.
? Two parameters are estimated → n − 2 df.

!The appropriate alternative hypothesis to test the significance of the intercept a1 in Y = a1 + a2X + ε is:
+ Ha: a1 ≠ 0.
- Ha: a2 ≠ 0.
- Ha: a1 > 0.
? a1 is the intercept; significance means testing it against zero, two-tailed.

The variation in the dependent variable explained by the independent variable is measured by the:
+ regression sum of squares (SSR).
- sum of squared errors (SSE).
- mean squared error (MSE).
? SSR = explained; SSE = unexplained.

n = 42, SSR = 180, SSE = 320. The R² and SEE are closest to:
+ 0.36 and 2.83.
- 0.56 and 2.83.
- 0.36 and 8.00.
? R² = 180/500 = 0.36; SEE = √(320/40) = 2.83 (8 is the MSE).

With the same data (n = 42, SSR = 180, SSE = 320), the F-statistic is:
+ 22.5.
- 0.56.
- 4.74.
? F = MSR/MSE = 180/8 = 22.5.

A slope estimate of 1.2 has a standard error of 0.4 with 42 observations. At 5%, the slope is:
+ significant, because t = 3.0 exceeds about 2.02.
- not significant, because t = 0.33.
- significant, because t = 1.2 exceeds 1.0.
? t = 1.2/0.4 = 3.0 with 40 df.

The correlation between X and Y is 0.6 in a simple regression. R² is:
+ 0.36.
- 0.60.
- 0.77.
? R² = r².
`,
      gens: ['anova']
    },
    {
      id: '10.3', title: 'Predicted Values and Functional Forms of Regression', pages: [127, 133],
      los: [
        '**10.e** Calculate and interpret the predicted value of Y and its prediction interval, given an estimated model and a value of X.',
        '**10.f** Describe different functional forms of simple linear regressions.'
      ],
      notes: String.raw`
## Predicting Y

Plug a forecast value $X_p$ into the estimated equation:

$$\hat Y = \hat b_0 + \hat b_1 X_p$$

Own example: $\hat Y$ = 0.5% + 1.2 X. If the market excess return is expected to be 4%, the predicted stock excess return is 0.5 + 4.8 = **5.3%**.

## Prediction interval

$$\hat Y \pm t_c \times s_f$$

- $t_c$: two-tailed critical t with **n − 2** df.
- $s_f$: **standard error of the forecast** — usually given at Level I. If needed:

$$s_f^2 = SEE^2\left[1 + \frac{1}{n} + \frac{(X_p - \bar X)^2}{(n-1)s_X^2}\right]$$

  The forecast is less precise (wider interval) the larger the SEE, the smaller the sample, and the further $X_p$ is from the mean of X.

Own example: $s_f$ = 2.0, n = 42 → $t_c$ ≈ 2.021 → 5.3 ± 4.04 → **1.26% to 9.34%**. Interpretation: with 95% confidence, the stock's excess return will fall in that range if the market excess return is 4%.

## Functional forms: when the relationship is not linear

If Y grows at a roughly constant **rate** (e.g. EPS growing ~10% a year), a straight line fits badly. Transforming one or both variables with the natural log can make the relationship linear. Choose the form by the nature of the variables and the fit statistics (R², SEE, F).

| Model | Equation | Slope interpretation |
|---|---|---|
| **Log-lin** | $\ln Y = b_0 + b_1X$ | **relative** change in Y for an **absolute** change in X |
| **Lin-log** | $Y = b_0 + b_1\ln X$ | **absolute** change in Y for a **relative** change in X |
| **Log-log** | $\ln Y = b_0 + b_1\ln X$ | **relative** change in Y for a **relative** change in X (an elasticity) |

- Log-lin suits constant growth over time (X = time index): $b_1$ ≈ growth rate.
- To get a prediction of Y from a log model, take the antilog: $\hat Y = e^{\widehat{\ln Y}}$.
- Mnemonic: the variable inside "log" is the one measured in **relative** (%) terms.
`,
      formulas: String.raw`
$$\hat Y = \hat b_0 + \hat b_1X_p \qquad \hat Y \pm t_c\,s_f$$
$$s_f^2 = SEE^2\left[1 + \frac1n + \frac{(X_p-\bar X)^2}{(n-1)s_X^2}\right]$$
$$\ln Y = b_0 + b_1X \quad Y = b_0 + b_1\ln X \quad \ln Y = b_0 + b_1\ln X$$`,
      recall: [
        'Predicted Y = b0 + b1 × forecast X',
        'Prediction interval = Ŷ ± tc × sf, tc with n − 2 df',
        'sf grows with SEE, smaller n, and distance of Xp from mean X',
        'Log-lin: ln Y on X; relative change in Y per absolute change in X; constant growth',
        'Lin-log: Y on ln X; absolute change in Y per relative change in X',
        'Log-log: ln Y on ln X; relative per relative (elasticity)',
        'Choose the form using the nature of variables and R², SEE, F; antilog to predict Y in log models'
      ],
      cards: String.raw`
How do you compute a predicted value of Y? :: Insert the forecast value of X into the estimated equation: $\hat Y = \hat b_0 + \hat b_1 X_p$.
Formula of the prediction interval for Y? :: $\hat Y \pm t_c \, s_f$, with $t_c$ from a t-distribution with n − 2 df.
What is $s_f$? :: The standard error of the forecast.
Three factors that widen a prediction interval? :: A larger SEE, a smaller sample, and an $X_p$ further from the mean of X.
Ŷ = 5 + 3.5X, X = 10, $s_f$ = 2.5, large sample. 90% prediction interval? :: 40 ± 1.65 × 2.5 → about 35.9 to 44.1.
What is a log-lin model? :: $\ln Y = b_0 + b_1 X$: slope = relative change in Y per absolute change in X.
What is a lin-log model? :: $Y = b_0 + b_1 \ln X$: slope = absolute change in Y per relative change in X.
What is a log-log model? :: $\ln Y = b_0 + b_1 \ln X$: slope = relative change in Y per relative change in X (elasticity).
Which functional form suits a variable growing at a constant rate over time? :: The log-lin model (ln Y regressed on time).
How do you get the predicted Y from a log-lin model? :: Compute the predicted ln Y, then take the antilog: $e^{\widehat{\ln Y}}$.
How do you choose among functional forms? :: By the nature of the variables and goodness-of-fit measures (R², SEE, F-statistic).
why: Why is a prediction far from the mean of X less reliable? :: Errors in the estimated slope are magnified the further you move from the point of means through which the line is anchored.
why: Why does a log transformation help with exponential growth? :: Constant percentage growth is a straight line in logs: ln(Y) rises by a constant amount each period.
`,
      mcq: String.raw`
!Y = 5 + 3.5X, large sample, standard error of the forecast 2.5. The 90% prediction interval for Y when X = 10 is closest to:
+ 35.9 to 44.1.
- 35.1 to 44.9.
- 38.7 to 41.3.
? Ŷ = 40; 40 ± 1.65 × 2.5. (± 1.96 would be a 95% interval.)

!The appropriate model for a linear relationship between the relative change in X and the absolute change in Y is a:
+ lin-log model.
- log-lin model.
- log-log model.
? Y = b0 + b1 ln X.

A company's EPS has grown at a roughly constant rate of 10% a year. The most appropriate model of EPS against a time index is:
+ log-lin.
- lin-log.
- linear.
? Constant growth is linear in logs: ln(EPS) = b0 + b1 t.

Ŷ = 0.5 + 1.2X. The predicted value of Y if X = 4 is:
+ 5.3.
- 4.8.
- 1.7.
? 0.5 + 1.2 × 4 = 5.3.

In a log-log regression, the slope coefficient is best interpreted as:
+ the percentage change in Y for a percentage change in X.
- the absolute change in Y for a one-unit change in X.
- the percentage change in Y for a one-unit change in X.
? Relative/relative = elasticity.

ln Y = 1.0 + 0.2X. The predicted value of Y for X = 5 is closest to:
+ 7.39.
- 2.00.
- 2.72.
? ln Y = 2.0 → Y = e² = 7.39.
`,
      gens: ['predict', 'loglin']
    }
  ]
});
