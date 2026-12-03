CFA.reading({
  n: 1, topic: 'quant', title: 'Rates and Returns',
  modules: [
    {
      id: '1.1', title: 'Interest Rates and Return Measurement', pages: [15, 19],
      los: [
        '**1.a** Interpret an interest rate as a required return, a discount rate or an opportunity cost, and break it down into a real risk-free rate plus risk premiums.',
        '**1.b** Calculate and interpret holding period, arithmetic, geometric and harmonic mean returns, and know when to use each.'
      ],
      notes: String.raw`
## Three ways to read the same interest rate

An interest rate is the price of time, seen from three angles:

- **Required rate of return** — the return lenders and investors demand, in equilibrium, before they willingly hand over their money.
- **Discount rate** — the rate used to translate a future cash flow into today's money. If you can borrow at 8%, a payment due next year is worth today its amount divided by 1.08.
- **Opportunity cost** — what you give up by consuming now instead of saving. If one-year deposits pay 4%, spending the money today costs you that 4%.

The three are the same number; only the point of view changes.

## Building an interest rate from its parts

The **real risk-free rate** is a theoretical one-period rate with no expected inflation and no default risk. Economically, it measures **time preference**: how much people prefer consuming today rather than the same amount later.

Treasury bills are (almost) free of default risk but are *not* real rates: their yield includes compensation for expected inflation. They are **nominal risk-free rates**.

$$(1 + \text{nominal } r_f) = (1 + \text{real } r_f)(1 + \text{expected inflation})$$

Usual approximation: nominal $r_f \approx$ real $r_f$ + expected inflation.

Each additional risk adds a premium on top:

- **Default risk** — the borrower may not pay on time or in full.
- **Liquidity risk** — you might have to accept less than fair value if you need to sell quickly.
- **Maturity risk** — longer bonds' prices swing more when rates move, so investors demand a maturity premium.

$$\text{nominal rate} = \text{real } r_f + \text{exp. inflation} + \text{default prem.} + \text{liquidity prem.} + \text{maturity prem.}$$

> Why it matters: two bonds from different issuers, with different maturities and trading volumes, should not offer the same yield. The difference is the sum of these premiums.

## Holding period return (HPR)

The percentage change in value over a given period, income included:

$$HPR = \frac{P_1 - P_0 + D_1}{P_0} = \frac{P_1 + D_1}{P_0} - 1$$

Example (own numbers): bought at €40, €2 dividend, worth €43 at the end → HPR = (43 − 40 + 2)/40 = 12.5%.

Over several periods, HPRs **compound**: $(1+R_1)(1+R_2)(1+R_3) - 1$.

## Averaging returns: which mean, when?

**Arithmetic mean** — simple average of periodic returns. It is an unbiased estimate of the expected return for a *single* future period, and it uses every observation, outliers included.

$$\bar R_A = \frac{1}{T}\sum_{t=1}^{T} R_t$$

**Geometric mean** — the constant compound rate that would have produced the same ending wealth:

$$\bar R_G = \left[\prod_{t=1}^{T}(1 + R_t)\right]^{1/T} - 1$$

- The geometric mean is **always ≤ the arithmetic mean**; they are equal only if all returns are identical. The gap grows with volatility.
- The root is the **number of periods**. If periods are not years, the geometric mean is a per-period rate. To get an annual figure, use the number of *years* as the root on the total growth factor (e.g. four half-year returns → product of four factors, then square root).
- Classic illustration: +100% then −50% → arithmetic mean +25%, but you are back where you started: geometric mean 0%.

**Harmonic mean** — used to find the average cost per share when you invest the **same amount of money** each period (cost averaging):

$$\bar X_H = \frac{N}{\sum_{i=1}^{N} 1/X_i}$$

Because you buy more shares when the price is low, your average cost is below the simple average of prices. Only defined for positive numbers; for returns, apply it to $(1+R)$ and subtract 1.

For data that are not all equal: **harmonic < geometric < arithmetic**. (Also: arithmetic × harmonic = geometric², a property you do not need to prove.)

**Trimmed / winsorized mean** — reduce the influence of outliers (covered in Reading 3).

| Measure | Use it to… |
|---|---|
| Arithmetic | estimate a single-period expected return, include all values |
| Geometric | describe compound growth over several periods |
| Harmonic | average cost of fixed-money periodic purchases |
| Trimmed / winsorized | limit the effect of outliers |
`,
      formulas: String.raw`
$$(1 + \text{nominal } r_f) = (1 + \text{real } r_f)(1 + \pi^e)$$
$$\text{nominal rate} \approx \text{real } r_f + \pi^e + \text{default} + \text{liquidity} + \text{maturity premiums}$$
$$HPR = \frac{P_1 - P_0 + D_1}{P_0}$$
$$\bar R_A = \frac{1}{T}\sum R_t \qquad \bar R_G = \left[\prod (1+R_t)\right]^{1/T} - 1 \qquad \bar X_H = \frac{N}{\sum 1/X_i}$$`,
      recall: [
        'An interest rate = required return = discount rate = opportunity cost of current consumption',
        'Real risk-free rate = pure time preference, no inflation, no default',
        'T-bill = nominal risk-free rate (includes expected inflation)',
        'Nominal rate = real r_f + expected inflation + default + liquidity + maturity premiums',
        'HPR = (P1 − P0 + D1)/P0; multi-period HPRs compound',
        'Arithmetic mean: unbiased single-period estimate, includes outliers',
        'Geometric mean: compound rate, ≤ arithmetic, gap grows with dispersion',
        'Harmonic mean: average cost with equal money invested each period (cost averaging)',
        'Ordering: harmonic < geometric < arithmetic (unless all values equal)',
        'Trimmed / winsorized means reduce the effect of outliers'
      ],
      cards: String.raw`
What are the three interpretations of an interest rate? :: Required rate of return, discount rate, and opportunity cost of current consumption.
What does the real risk-free rate represent economically? :: Time preference: how much current consumption is preferred to the same consumption in the future. No expected inflation, no default risk.
Is the T-bill yield a real risk-free rate? :: No. It is (almost) default-free but includes an inflation premium, so it is a nominal risk-free rate.
Exact relation between nominal risk-free rate, real risk-free rate and expected inflation? :: $(1+\text{nominal } r_f) = (1+\text{real } r_f)(1+\pi^e)$; approximation: nominal ≈ real + expected inflation.
List the components of a nominal interest rate on a risky security. :: Real risk-free rate + expected inflation + default risk premium + liquidity premium + maturity premium.
Define liquidity risk. :: The risk of receiving less than fair value if the investment must be sold quickly for cash.
Define maturity risk. :: Longer-term bond prices are more volatile than shorter-term ones when rates change, so investors require a maturity premium.
Define default risk. :: The risk that a borrower does not make promised payments in full and on time.
Formula for the holding period return? :: $HPR = (P_1 - P_0 + D_1)/P_0$
How do you combine HPRs over three years into one HPR? :: Compound them: $(1+R_1)(1+R_2)(1+R_3) - 1$.
Formula for the geometric mean return? :: $[(1+R_1)(1+R_2)\cdots(1+R_T)]^{1/T} - 1$
Which mean is an unbiased estimator of the true mean of the return distribution? :: The arithmetic mean.
When are the arithmetic and geometric means equal? :: Only when all observations are identical (zero dispersion).
Four semiannual returns are given. What root gives the annual compound return? :: 2 (the number of years), applied to the product of the four (1+R) factors.
Formula for the harmonic mean? :: $N / \sum (1/X_i)$
When is the harmonic mean the right average? :: To compute the average cost per share when the same amount of money is invested each period (cost averaging).
Rank harmonic, geometric and arithmetic means for unequal values. :: Harmonic < geometric < arithmetic.
How do you compute a harmonic or geometric mean of returns that include negative values? :: Use (1 + R) for each period, compute the mean, then subtract 1.
Which measures reduce the effect of outliers on an average? :: The trimmed mean and the winsorized mean.
why: Why does the geometric mean fall further below the arithmetic mean when returns are more volatile? :: Losses hurt compounding more than equal gains help (−50% needs +100% to recover). The more dispersed the returns, the larger this "volatility drag", so the compound rate drops relative to the simple average.
why: Why is your average cost below the average price when you invest a fixed amount each month? :: A fixed amount buys more shares when the price is low and fewer when it is high, so low prices get more weight in your average cost.
why: Why should a 10-year corporate bond yield more than a 3-month T-bill? :: It carries default risk, usually less liquidity, and more maturity (price) risk; each requires a premium on top of the nominal risk-free rate.
why: Why is the arithmetic mean the better forecast for next year's return, but the geometric mean the better description of past growth? :: The arithmetic mean estimates the expected value of one draw from the distribution; the geometric mean gives the constant rate that actually turned the starting value into the ending value.
`,
      mcq: String.raw`
!An interest rate can best be interpreted as:
+ a required rate of return or an opportunity cost of current consumption.
- a measure of risk or a discount rate.
- a risk premium or a measure of inflation.
? Interest rates are required returns, discount rates and opportunity costs. A risk premium may be one component, but a rate is not itself a measure of risk.

!The rate that contains no inflation expectation and no default risk is the:
+ real risk-free rate.
- nominal risk-free rate.
- T-bill rate.
? The real risk-free rate reflects only time preference. T-bill yields include expected inflation, so they are nominal risk-free rates.

A security is less liquid and has a longer maturity than a T-bill of the same issuer. Compared with the T-bill, its yield should include:
+ a liquidity premium and a maturity premium.
- a default premium and an inflation premium.
- only a maturity premium.
? Same issuer → same default risk. Less liquidity and longer maturity each add their own premium.

!A share bought at €50 pays a €1.50 dividend and is worth €48 one year later. The holding period return is closest to:
- −4.0%.
+ −1.0%.
- 3.0%.
? HPR = (48 − 50 + 1.5)/50 = −1.0%. The dividend is part of the return.

Annual returns of +30%, −20% and +10%. The geometric mean return is closest to:
+ 4.5%.
- 6.7%.
- 5.0%.
? 1.30 × 0.80 × 1.10 = 1.144; 1.144^(1/3) − 1 ≈ 4.59%. The arithmetic mean (6.67%) is higher, as always with dispersed returns.

An investor puts the same amount of money into a fund every month. To compute the average price paid per share, she should use the:
+ harmonic mean.
- geometric mean.
- arithmetic mean.
? Equal money amounts per period → harmonic mean of the prices.

The harmonic mean of 2, 4 and 8 is closest to:
+ 3.43.
- 4.00.
- 4.67.
? 3 / (1/2 + 1/4 + 1/8) = 3 / 0.875 = 3.43. Note it is below the geometric (4.00) and arithmetic (4.67) means.

For a set of returns that are not all equal, which statement is correct?
+ Harmonic mean < geometric mean < arithmetic mean.
- Geometric mean < harmonic mean < arithmetic mean.
- Arithmetic mean < geometric mean < harmonic mean.
? The ordering always holds for positive, non-identical values.

Which measure is most appropriate to describe the compound annual growth of a portfolio over 5 years?
+ Geometric mean return.
- Arithmetic mean return.
- Trimmed mean return.
? Multi-period compound growth is measured by the geometric mean.

Four quarterly returns are 1%, 2%, −1% and 3%. The annual return for the year is closest to:
+ 5.05%.
- 1.24%.
- 4.85%.
? 1.01 × 1.02 × 0.99 × 1.03 − 1 = 5.06%. The geometric mean per quarter (≈1.24%) is not an annual figure.
`,
      gens: ['hpr', 'means', 'harmonic']
    },
    {
      id: '1.2', title: 'Time-Weighted and Money-Weighted Returns', pages: [20, 22],
      los: ['**1.c** Compare the money-weighted and time-weighted rates of return and evaluate portfolio performance with each.'],
      notes: String.raw`
## Money-weighted return (MWR) = the portfolio's IRR

The **internal rate of return** is the discount rate that makes the present value of all inflows equal to the present value of all outflows (NPV = 0). The **money-weighted return** is simply the IRR of the account, using every cash flow:

- From the account's point of view: the starting value and every deposit are inflows; every withdrawal and the ending value are outflows.
- From your pocket's point of view, signs are flipped. Either convention works, as long as money going in and money coming out have **opposite signs**.
- Dividends received and reinvested are not external flows; dividends you take out are.

Example (own numbers): buy 1 share at USD 50 at t = 0; at t = 1 the share pays USD 1 and you buy a second share at USD 60; at t = 2 each share pays USD 1 and you sell both at USD 68.
Net flows (investor's pocket): CF0 = −50, CF1 = −60 + 1 = −59, CF2 = 2 × 68 + 2 = 138. On the BA II Plus: CF0 −50, C01 −59, C02 138, IRR → about 17.3%.

## Time-weighted return (TWR) = compound growth of 1 unit

The TWR measures how fast one unit of money invested at the start would have grown, **ignoring the size and timing of external flows**.

1. Value the portfolio just before each significant deposit or withdrawal and split the horizon into sub-periods at those dates.
2. Compute the HPR of each sub-period.
3. Chain-link: $(1+HPR_1)(1+HPR_2)\cdots(1+HPR_n) - 1$.
4. If the horizon is longer than a year, take the geometric mean to annualize.

Same example: year 1 HPR = (60 + 1)/50 − 1 = 22%; year 2 HPR = (68 + 1)/60 − 1 = 15%. TWR = (1.22 × 1.15)^(1/2) − 1 ≈ 18.4% per year.

## Why they differ, and which to use

The MWR gives **more weight to periods when more money was invested**. In the example, twice as much money was exposed to the weak year 2, so MWR (≈17.3%) < TWR (≈18.4%).

- Money added **just before poor performance** → MWR < TWR.
- Money added **just before strong performance** → MWR > TWR.

**Judging a manager:** clients, not managers, usually decide when money comes in or goes out. The TWR removes that distortion, so it is the **industry standard for performance evaluation** (and what GIPS requires in most cases). If the manager *does* control the timing of flows (e.g. a private equity fund calling capital), the MWR is more appropriate.
`,
      formulas: String.raw`
$$\text{MWR: } \sum_{t=0}^{T} \frac{CF_t}{(1 + MWR)^t} = 0$$
$$\text{TWR} = \left[(1+HPR_1)(1+HPR_2)\cdots(1+HPR_n)\right]^{1/\text{years}} - 1$$`,
      recall: [
        'MWR = IRR of all cash flows into and out of the account',
        'Inflows and outflows must have opposite signs; the ending value is a flow',
        'TWR: split at each external cash flow, compute sub-period HPRs, chain-link, annualize with geometric mean',
        'TWR is not affected by the timing or size of deposits/withdrawals',
        'MWR overweights periods with more money invested',
        'Deposit before poor performance → MWR < TWR; before strong performance → MWR > TWR',
        'TWR is preferred to evaluate managers who do not control flows; MWR if the manager controls flows'
      ],
      cards: String.raw`
What is the money-weighted rate of return? :: The internal rate of return (IRR) of the portfolio: the discount rate at which the PV of all inflows equals the PV of all outflows.
What sign convention must you respect when computing an MWR? :: Money going into the account and money coming out (including the ending value) must have opposite signs.
Steps to compute an annual time-weighted return? :: (1) Split the horizon at each external cash flow, (2) compute the HPR of each sub-period, (3) chain-link the (1+HPR), (4) take the geometric mean if longer than one year.
Is the TWR affected by when the client adds money? :: No. Each sub-period's return is computed independently of the amount invested.
Which return measure is the industry standard for evaluating a portfolio manager? :: The time-weighted return.
When is the money-weighted return the more appropriate measure? :: When the manager controls the timing and amount of cash flows into and out of the account.
A client deposits a large amount just before the portfolio falls. Compare MWR and TWR. :: MWR < TWR, because the bad period receives more weight in the MWR.
A client deposits a large amount just before the portfolio rises sharply. Compare MWR and TWR. :: MWR > TWR.
How is a dividend paid at t = 1 and used to buy more shares treated in the MWR? :: It reduces the net cash you must add at t = 1 (net flow = purchase − dividend).
why: Why does the MWR "weight by money"? :: Because the IRR discounts actual cash flows: a period in which a larger balance is invested contributes a larger money gain or loss, so it pulls the IRR toward its own return.
why: Why would judging a mutual fund manager with the MWR be unfair? :: Investors choose when to buy or redeem; if they pile in before a bad quarter, the MWR falls even though the manager's stock picking was unchanged.
`,
      mcq: String.raw`
!The money-weighted rate of return of a portfolio is its:
+ internal rate of return.
- geometric mean holding period return.
- return per unit of money invested, ignoring cash flows.
? The MWR is the IRR of all external cash flows and the ending value.

!Which return measure is not affected by the timing of client deposits and withdrawals?
+ Time-weighted return.
- Money-weighted return.
- Internal rate of return.
? The TWR chain-links sub-period returns, so the amount invested in each sub-period does not matter.

A client adds a large sum to her account just before a period of strong returns. Compared with the time-weighted return, the money-weighted return will most likely be:
+ higher.
- lower.
- the same.
? More money is exposed to the good period, so it receives more weight in the IRR.

An investor buys a share at USD 20, buys another at USD 25 one year later and sells both at USD 30 at the end of year 2 (no dividends). The annual time-weighted return is closest to:
+ 22.5%.
- 21.0%.
- 25.0%.
? HPR1 = 25/20 − 1 = 25%; HPR2 = 30/25 − 1 = 20%; (1.25 × 1.20)^(1/2) − 1 = 22.47%.

Same investor (buy at 20, buy another at 25, sell both at 30). The money-weighted return is closest to:
+ 21.6%.
- 22.5%.
- 25.0%.
? CF0 = −20, CF1 = −25, CF2 = +60 → IRR ≈ 21.6%. Lower than the TWR because more money was invested during the weaker second year (+20% vs +25%).

A venture fund manager decides when to call capital from investors. The most appropriate performance measure is the:
+ money-weighted return.
- time-weighted return.
- arithmetic mean return.
? When the manager controls the flows, the MWR reflects her decisions and is appropriate.

When computing a time-weighted return over a 3-year horizon with several deposits, the total chained return should be:
+ annualized using the geometric mean with 3 as the root.
- divided by 3.
- reported without adjustment.
? (1 + total)^(1/3) − 1 gives the annual TWR.
`,
      gens: ['twr', 'mwr']
    },
    {
      id: '1.3', title: 'Common Measures of Return', pages: [23, 29],
      los: [
        '**1.d** Calculate and interpret annualized and continuously compounded returns, and describe their uses.',
        '**1.e** Calculate and interpret gross, net, pre-tax, after-tax, real and leveraged returns, and describe their uses.'
      ],
      notes: String.raw`
## Annualizing a return

Rates and market returns are quoted per year, whatever the actual holding period. Compound the HPR over the number of periods per year:

$$r_{annual} = (1 + r_{period})^{c} - 1, \quad c = \text{periods per year} = \frac{365}{\text{days held}}$$

- Shorter than a year: a 0.8% gain over 73 days → c = 5 → $(1.008)^5 - 1 = 4.06\%$.
- Longer than a year: a bill bought at 960 and redeemed at 1,000 after 600 days → HPR = 4.17%, c = 365/600 → $(1.0417)^{0.608} - 1 \approx 2.51\%$.
- Weekly → c = 52, monthly → 12, quarterly → 4.

> Caution: annualizing a short-period return assumes you could repeat it all year. Very short-term returns annualized can look absurd.

## Compounding frequency

With a stated annual rate $r_s$ compounded $m$ times a year:

$$FV = PV\left(1 + \frac{r_s}{m}\right)^{mN} \qquad PV = FV\left(1 + \frac{r_s}{m}\right)^{-mN}$$

More frequent compounding → higher effective rate → **higher FV and lower PV**. Example: USD 1,000 in one year at a stated 8%: PV = 925.93 (annual), 924.56 (semiannual), 923.85 (quarterly), 923.36 (monthly), 923.12 (daily). The effect grows but at a decreasing pace.

## Continuously compounded returns

The limit of compounding ever more often is continuous compounding. For a given HPR:

$$r_{cc} = \ln(1 + HPR) = \ln\left(\frac{P_1}{P_0}\right) \qquad HPR = e^{r_{cc}} - 1$$

$P_1/P_0$ is the **price relative**. Example: from 80 to 92 → $\ln(1.15) = 13.98\%$. The continuously compounded return is always **lower** than the HPR (for positive returns).

Key property: continuously compounded returns are **additive over time**: $r_{0,2} = r_{0,1} + r_{1,2}$. This is what makes them convenient in models (Reading 6: lognormal prices).

## Return measures used in practice

- **Gross return** — return after trading costs (commissions and other costs needed to generate the return) but **before** management and administration fees.
- **Net return** — after management and administration fees. Gross is useful to compare managers' skill; net is what the investor actually earns.
- **Pre-tax nominal return** — before taxes. Interest, dividends, short- and long-term gains may be taxed at different rates.
- **After-tax nominal return** — after the tax liability, not adjusted for inflation.
- **Real return** — adjusted for inflation; measures the gain in **purchasing power**:

$$(1 + r_{real}) = \frac{1 + r_{nominal}}{1 + \pi} \qquad r_{real} \approx r_{nominal} - \pi$$

Example: nominal 9%, inflation 3% → exact real = 1.09/1.03 − 1 = 5.83% (approximation 6%). The curriculum also writes $(1+r) = (1+r_{real})(1+\pi)(1+\text{risk premium})$, treating inflation risk as part of the risk premium.

- **Leveraged return** — the gain or loss as a percentage of the investor's **own cash**. Derivatives (only a margin is posted) and real estate bought with a mortgage are typical.

A fund with equity $V_0$ borrows $V_B$ at $r_D$ and earns $r$ on everything:

$$r_L = \frac{r(V_0 + V_B) - r_D V_B}{V_0} = r + \frac{V_B}{V_0}(r - r_D)$$

Leverage magnifies returns **in both directions**: when $r > r_D$ the equity return exceeds $r$; when $r < r_D$ it falls below it.
`,
      formulas: String.raw`
$$r_{annual} = (1 + r_{period})^{c} - 1 \qquad c = 365/\text{days}$$
$$EAR = \left(1 + \frac{r_s}{m}\right)^m - 1 \qquad PV = FV\left(1+\frac{r_s}{m}\right)^{-mN}$$
$$r_{cc} = \ln(1+HPR) = \ln(P_1/P_0) \qquad HPR = e^{r_{cc}} - 1$$
$$1 + r_{real} = \frac{1 + r_{nominal}}{1 + \pi}$$
$$r_L = r + \frac{V_B}{V_0}(r - r_D)$$`,
      recall: [
        'Annualize: (1 + HPR)^(365/days) − 1, works for periods shorter or longer than a year',
        'More frequent compounding → higher effective rate, higher FV, lower PV',
        'Continuous return = ln(1 + HPR) = ln(P1/P0); back with e^r − 1',
        'Continuously compounded returns are additive across periods',
        'Gross return: after trading costs, before management/admin fees; net: after those fees',
        'Pre-tax vs after-tax nominal returns',
        'Real return: (1 + nominal)/(1 + inflation) − 1 ≈ nominal − inflation; purchasing power',
        'Leveraged return: gain as % of own cash, r + (VB/V0)(r − rD); magnifies gains and losses'
      ],
      cards: String.raw`
Formula to annualize an HPR earned over a number of days? :: $(1 + HPR)^{365/\text{days}} - 1$
A return of 1.2% is earned in one month. Annualized (compounded)? :: $1.012^{12} - 1 = 15.39\%$
Effect of more frequent compounding on PV and FV? :: The effective rate rises, so FV increases and PV decreases.
Formula for the continuously compounded return given an HPR? :: $r_{cc} = \ln(1 + HPR) = \ln(P_1/P_0)$
How do you convert a continuously compounded return back to an HPR? :: $HPR = e^{r_{cc}} - 1$
What is a price relative? :: End-of-period value divided by beginning-of-period value, $P_1/P_0$ (= 1 + HPR without income).
Key property of continuously compounded returns over several periods? :: They are additive: $r_{0,T} = r_{0,1} + r_{1,2} + \dots$
Gross return is computed after which costs and before which costs? :: After commissions and trading costs needed to generate the return; before management and administration fees.
What is the net return? :: The return after management and administration fees (and trading costs) are deducted.
What does the real return measure? :: The change in purchasing power: nominal return adjusted for inflation.
Exact formula for the real return? :: $(1 + r_{nominal})/(1 + \pi) - 1$
Leveraged return formula? :: $r_L = r + (V_B/V_0)(r - r_D)$, where $V_B$ is the amount borrowed, $V_0$ the equity, $r_D$ the borrowing rate.
Name two typical sources of leveraged returns. :: Derivatives (only margin is posted, e.g. futures) and real estate financed with borrowed money.
What is the difference between pre-tax and after-tax nominal returns? :: After-tax deducts the tax liability; neither is adjusted for inflation. Different income types may be taxed at different rates.
why: Why is a continuously compounded return smaller than the corresponding HPR? :: Because compounding is continuous, a smaller rate is needed to produce the same ending value.
why: Why does leverage hurt when the asset return is below the borrowing rate? :: The borrowed money earns less than it costs, and that shortfall is borne entirely by the investor's own (smaller) equity, so the loss is magnified.
why: Why can annualizing a 3-day return be misleading? :: It assumes the same return could be repeated about 120 times in the year, which is rarely realistic; small short-term moves become huge annualized numbers.
`,
      mcq: String.raw`
!An investment gains 2% over 90 days. Its annualized return is closest to:
- 8.0%.
+ 8.4%.
- 8.9%.
? 1.02^(365/90) − 1 = 1.02^4.056 − 1 ≈ 8.36%.

!A stock goes from 25 to 28. The continuously compounded return is closest to:
+ 11.33%.
- 12.00%.
- 10.71%.
? ln(28/25) = ln(1.12) = 11.33%. The HPR is 12%.

The value of an investment rises 6% before management fees but after commissions. This 6% is the:
+ gross return.
- net return.
- after-tax return.
? Gross = after trading costs, before management/administration fees.

Nominal return 7.5%, inflation 2.5%. The exact real return is closest to:
+ 4.88%.
- 5.00%.
- 5.13%.
? 1.075/1.025 − 1 = 4.88%. The approximation gives 5%.

A fund has equity of 100, borrows 50 at 4% and earns 10% on all assets. Its leveraged return is:
+ 13.0%.
- 10.0%.
- 15.0%.
? r_L = 10% + (50/100)(10% − 4%) = 13%.

The same fund (equity 100, borrows 50 at 4%) earns 2% on all assets. Its leveraged return is:
+ 1.0%.
- 2.0%.
- 3.0%.
? r_L = 2% + 0.5 × (2% − 4%) = 1%. Leverage magnifies losses relative to the unlevered return.

Monthly continuously compounded returns are 1%, −2% and 3%. The 3-month continuously compounded return is:
+ 2.0%.
- 1.97%.
- 2.03%.
? Continuously compounded returns add: 1 − 2 + 3 = 2%.

Holding the stated rate constant, moving from quarterly to monthly compounding will:
+ decrease the present value of a future cash flow.
- increase the present value of a future cash flow.
- not change the present value.
? Higher effective rate → larger discount → lower PV.

A 400-day bill is bought at 955 and redeemed at 1,000. The annualized return is closest to:
+ 4.3%.
- 4.7%.
- 4.1%.
? HPR = 4.71%; (1.0471)^(365/400) − 1 = 4.29%.
`,
      gens: ['annualize', 'ear', 'cont', 'realrate', 'leverage']
    }
  ]
});
