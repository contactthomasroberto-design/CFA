CFA.reading({
  n: 2, topic: 'quant', title: 'The Time Value of Money in Finance',
  modules: [
    {
      id: '2.1', title: 'Discounted Cash Flow Valuation', pages: [30, 36],
      los: ['**2.a** Calculate and interpret the present value of fixed-income and equity instruments from their expected future cash flows.'],
      notes: String.raw`
## Calculator set-up (BA II Plus)

Only the TI BA II Plus (incl. Professional) and HP 12C are allowed at the exam. The keys you need: **N** (number of periods), **I/Y** (rate per period), **PV**, **PMT** (level payment), **FV**, **CPT**.

The BA II Plus leaves the factory with P/Y = 12. Set it to 1 once: [2nd][P/Y] 1 [ENTER] [2nd][QUIT]. Then I/Y is simply the rate *per period* and N the number of periods. Outflows are negative, inflows positive.

## The core relationship

$$PV = \frac{FV_N}{(1+r)^N} \qquad \text{continuous compounding: } PV = FV_N\,e^{-rN}$$

Every security below is valued the same way: the **present value of its expected cash flows** at the investor's required return.

## Fixed income

**Zero-coupon (pure discount) bond** — no coupon; bought below face value, repaid at face. The interest earned is face minus price.

$$PV = \frac{FV}{(1+r)^N}$$

Example: 10-year zero, face 1,000, yield 3% → 1,000/1.03^10 = 744.09. With a **negative yield** (−0.5%) the price is above face: 1,000/0.995^10 = 1,051.40.

**Fixed-coupon bond** — coupon = coupon rate × face value, paid each period, plus the face value at maturity.

$$PV = \sum_{t=1}^{N}\frac{PMT}{(1+r)^t} + \frac{FV}{(1+r)^N}$$

- The **coupon rate** only sets PMT. The **yield to maturity** is the discount rate (I/Y) implied by the price.
- Example: 5-year, 6% annual coupon, face 1,000, YTM 5% → N=5, I/Y=5, PMT=60, FV=1,000 → PV = 1,043.30 (premium, because coupon > yield).

**Perpetual bond (perpetuity)** — level payments forever; no future value:

$$PV = \frac{PMT}{r}$$

**Amortizing bond / loan (annuity)** — level payment each period that includes interest *and* part of the principal, so nothing is left at maturity (FV = 0).

$$A = \frac{r \times PV}{1 - (1+r)^{-N}}$$

Example: borrow 10,000 over 5 years at 5% → N=5, I/Y=5, PV=10,000, FV=0 → PMT = −2,309.75.

## Equity

Equity has no maturity, and its cash flows may change. Its discount rate is the investor's **required return** on equity ($k_e$).

**Preferred stock** — fixed dividend (a % of par) forever → perpetuity:

$$V_0 = \frac{D_p}{k_p}$$

**Common stock** — a residual claim: dividends are decided by management and not promised. Three dividend discount models (DDM):

1. **Constant dividend** → perpetuity formula.
2. **Constant growth (Gordon growth model):**

$$V_0 = \frac{D_1}{k_e - g_c}, \quad D_1 = D_0(1+g_c), \quad k_e > g_c$$

   Example: D1 = 2.00, g = 4%, k = 9% → V0 = 2/0.05 = 40. Watch D0 (just paid) vs D1 (next).

3. **Multistage growth** — discount each dividend of the high-growth phase individually, then use Gordon for the constant-growth phase. Gordon gives the value **one period before** the dividend in its numerator: using $D_{n+1}$ gives $V_n$, which must be discounted $n$ periods.

   Example: D0 = 2.00, growth 12% for 2 years then 4%, k = 10%.
   D1 = 2.24, D2 = 2.5088, D3 = 2.6092 → V2 = 2.6092/(0.10 − 0.04) = 43.49.
   V0 = 2.24/1.10 + (2.5088 + 43.49)/1.10² = 2.04 + 38.01 = **40.05**.
`,
      formulas: String.raw`
$$PV = FV_N(1+r)^{-N} \qquad PV = FV_N e^{-rN}$$
$$\text{Bond: } PV = \sum_{t=1}^{N}\frac{PMT}{(1+r)^t} + \frac{FV}{(1+r)^N}$$
$$\text{Perpetuity / preferred: } PV = \frac{PMT}{r} = \frac{D_p}{k_p}$$
$$\text{Annuity payment: } A = \frac{r \cdot PV}{1-(1+r)^{-N}}$$
$$\text{Gordon: } V_0 = \frac{D_1}{k_e - g_c}$$`,
      recall: [
        'Value = PV of expected cash flows at the required return',
        'Zero-coupon: PV = FV/(1+r)^N; negative yield → price above face',
        'Coupon rate sets PMT; YTM is the discount rate implied by price',
        'Yield > coupon → discount; yield < coupon → premium',
        'Perpetuity / preferred: PV = PMT/r',
        'Amortizing bond = annuity, each payment includes principal, FV = 0',
        'Common stock = residual claim, dividends not promised',
        'Gordon: V0 = D1/(ke − g), requires ke > g',
        'Multistage: discount high-growth dividends one by one, Gordon gives V at t = n using D(n+1), discount it n periods',
        'BA II Plus: set P/Y = 1, outflows negative'
      ],
      cards: String.raw`
Which two calculators are allowed at the CFA exam? :: TI BA II Plus (incl. Professional) and HP 12C (incl. Platinum).
Why set P/Y = 1 on the BA II Plus? :: So that I/Y is the rate per period and N the number of periods; the factory setting of 12 silently converts annual rates into monthly ones.
PV of a single cash flow with continuous compounding? :: $PV = FV_N e^{-rN}$
How is a zero-coupon bond priced? :: $PV = FV/(1+r)^N$ — bought at a discount, repaid at face; the interest is face minus price.
What happens to a zero-coupon bond's price if its yield is negative? :: It trades above face value (at a premium).
What is the difference between the coupon rate and the yield to maturity? :: The coupon rate (× face) sets the payment; the YTM is the discount rate implied by the bond's market price.
A bond's coupon rate is above its yield. Does it trade at a premium or a discount? :: At a premium (price above face).
PV of a perpetuity? :: $PMT / r$
What is an amortizing bond? :: A bond with level payments that each include interest and part of the principal, so the principal is fully repaid by maturity (an annuity).
Annuity payment formula given PV? :: $A = \dfrac{r \cdot PV}{1-(1+r)^{-N}}$
Value of a preferred share? :: $D_p / k_p$ — the fixed dividend divided by the required return (perpetuity).
Why is common stock harder to value than preferred stock? :: It is a residual claim; dividends are not promised and their size and timing are uncertain, so we must model them.
Gordon growth model formula? :: $V_0 = D_1/(k_e - g_c)$ with $D_1 = D_0(1+g_c)$
Condition for the Gordon growth model to work? :: The required return must exceed the constant growth rate ($k_e > g_c$).
In a multistage DDM, applying Gordon with D3 gives the value at which date? :: At t = 2 (one period before the dividend in the numerator); discount it back 2 periods.
Name the three DDM assumptions for common stock seen in this reading. :: Constant dividend (perpetuity), constant growth (Gordon), changing growth (multistage).
why: Why does a premium bond's price fall toward par as it approaches maturity (yield unchanged)? :: Fewer above-market coupons remain to be received, so the excess value they create shrinks until only the face value is left.
why: Why must $k_e > g$ in the Gordon model? :: The formula is the sum of an infinite geometric series; it only converges if dividends grow more slowly than the discount rate. Otherwise the value would be infinite.
why: Why do we discount V2 (from Gordon) by two periods and not three? :: Gordon values the dividends from t = 3 onward as of t = 2, one period before its first dividend.
`,
      mcq: String.raw`
!A preferred share pays a fixed annual dividend of 6 forever. The required return is 7.5%. Its value is:
+ 80.00.
- 85.33.
- 45.00.
? Perpetuity: 6 / 0.075 = 80.

!A company issues 5-year bonds with a 4% annual coupon when investors require 5%. The company will receive:
+ less than face value.
- face value.
- more than face value.
? Required yield > coupon rate → price below par.

A 10-year zero-coupon bond with face 1,000 yields 3% (annual compounding). Its price is closest to:
+ 744.
- 970.
- 700.
? 1,000/1.03^10 = 744.09.

Next year's dividend is 2.00, dividends grow 4% forever, required return 9%. The share's value is:
+ 40.00.
- 41.60.
- 22.22.
? 2.00/(0.09 − 0.04) = 40. Do not grow D1 again.

The last dividend paid was 2.00. Dividends will grow 12% for two years, then 4% forever. Required return 10%. The value of the share is closest to:
+ 40.05.
- 43.49.
- 36.40.
? D1 = 2.24, D2 = 2.5088, D3 = 2.6092, V2 = 2.6092/0.06 = 43.49. V0 = 2.24/1.1 + (2.5088 + 43.49)/1.21 = 40.05.

A 10,000 loan is repaid with five equal end-of-year payments at 5%. The payment is closest to:
+ 2,310.
- 2,000.
- 2,500.
? N=5, I/Y=5, PV=10,000, FV=0 → PMT = 2,309.75.

A 5-year bond pays a 6% annual coupon on a 1,000 face value. If its yield to maturity is 5%, its price is closest to:
+ 1,043.
- 1,000.
- 957.
? N=5, I/Y=5, PMT=60, FV=1,000 → PV = 1,043.30. Coupon above yield → premium.

In the Gordon growth model, the dividend in the numerator is:
+ the next expected dividend (D1).
- the dividend just paid (D0).
- the average past dividend.
? V0 = D1/(k − g); if you are given D0, grow it once.
`,
      gens: ['bondpv', 'zero', 'perp', 'gordon', 'twostage']
    },
    {
      id: '2.2', title: 'Implied Returns and Cash Flow Additivity', pages: [37, 45],
      los: [
        '**2.b** Calculate and interpret the implied return of fixed-income instruments, and the required return and implied growth of equity, given price and cash flows.',
        '**2.c** Explain the cash flow additivity principle, its role in the no-arbitrage condition, and its use for implied forward rates, forward exchange rates and option values.'
      ],
      notes: String.raw`
## Implied returns: solve for the rate

Same equation as in 2.1, but the unknown is $r$ instead of the price.

- **Zero-coupon:** $r = (FV/PV)^{1/N} - 1$. Example: price 700, face 1,000, 12 years → 3.02%.
- **Coupon bond:** enter N, PV (negative), PMT, FV, CPT I/Y. Example: 5-year 6% coupon bond priced 1,020 → YTM ≈ 5.53%.

**Price and yield move inversely**: price down ↔ yield up. This relationship drives all of Fixed Income.

## Required return and implied growth for equity

The required return on equity is not observable. We infer it from market prices and our assumptions on future dividends. Rearranging Gordon:

$$k_e = \frac{D_1}{V_0} + g_c \qquad\qquad g_c = k_e - \frac{D_1}{V_0}$$

- Required return = **dividend yield + growth**.
- Implied growth = **required return − dividend yield**.

Example: price 50, D1 = 2, required return 8% → implied g = 8% − 4% = 4%.

## Cash flow additivity

The PV of a stream of cash flows equals the **sum of the PVs of its pieces**. You can split a stream any way you want, or merge two streams by adding the flows that fall on the same dates, and the PVs add up.

Example (own numbers, 8%): flows 50, 50, 250, 50 at t = 1…4 = a 4-year annuity of 50 (PV 165.61) + a single 200 at t = 3 (PV 158.77) → 324.38, the same as discounting each flow.

This is **replication**: an uneven stream is built from an annuity and a zero-coupon bond.

## No-arbitrage (law of one price)

If two sets of future cash flows are identical in every state of the world, they must have the **same price today**. Otherwise you would buy the cheap one, sell the expensive one and lock in a riskless profit; that trading pushes prices back together.

Three applications:

### 1. Forward interest rates

A **spot rate** $S_n$ is for a loan starting today. A **forward rate** is for a loan starting later; notation **AyBy** = a B-year loan starting in A years (1y1y, 2y1y, 3y2y…).

Borrowing for 3 years at $S_3$ must cost the same as rolling three one-year loans:

$$(1+S_3)^3 = (1+S_1)(1+{}_{1y1y})(1+{}_{2y1y})$$

So $1y1y = (1+S_2)^2/(1+S_1) - 1$. Example: $S_1$ = 3%, $S_2$ = 4.5% → 1y1y = 1.092025/1.03 − 1 = **6.02%**. Investors accept 3% for one year only because they can lock in about 6% for the second year.

### 2. Forward exchange rates

Exchange rate quoted **price currency / base currency**: 1.20 USD/EUR means 1 EUR (base) costs 1.20 USD (price).

$$\frac{F}{S} = \frac{1 + r_{price}}{1 + r_{base}} \qquad F = S\,\frac{1 + r_{price}}{1 + r_{base}}$$

Arbitrage logic: borrow currency A, convert at spot, invest at B's rate, sell the proceeds forward. If F were off, this would earn a riskless profit.

Example: spot 1.2000 USD/EUR, USD rate 4%, EUR rate 2% → F = 1.2 × 1.04/1.02 = **1.2235**. The forward is about 2% above spot — roughly the rate differential. The currency with the **higher** interest rate trades at a forward **discount**.

### 3. Option value with a one-period binomial model

A **call** is the right to buy, a **put** the right to sell, at the exercise price. If the option is out of the money at expiry, the holder lets it expire.

Ingredients: current price $S_0$, exercise price $X$, up and down values, risk-free rate.

Own example: $S_0$ = 40, up to 48 or down to 32, call with $X$ = 44, $r_f$ = 2%.
- Option payoffs: $c_1^u$ = 4, $c_1^d$ = 0.
- Build a riskless portfolio: buy $h$ shares, write one call. Choose $h$ so both outcomes have the same value:

$$h = \frac{c_1^u - c_1^d}{S_1^u - S_1^d} = \frac{4 - 0}{48 - 32} = 0.25 \;\;(\text{hedge ratio})$$

- Value in one period: $0.25 \times 32 = 8$ (or $0.25 \times 48 - 4 = 8$): riskless, so $V_0 = 8/1.02 = 7.843$.
- $V_0 = hS_0 - c_0 \Rightarrow c_0 = 0.25 \times 40 - 7.843 = $ **2.16**.

No probability of an up-move was needed: the price comes purely from no-arbitrage.
`,
      formulas: String.raw`
$$\text{Zero yield: } r = (FV/PV)^{1/N} - 1$$
$$k_e = \frac{D_1}{V_0} + g_c \qquad g_c = k_e - \frac{D_1}{V_0}$$
$$(1+S_2)^2 = (1+S_1)(1 + {}_{1y1y})$$
$$F_{p/b} = S_{p/b}\frac{1+r_p}{1+r_b}$$
$$h = \frac{c_1^u - c_1^d}{S_1^u - S_1^d} \qquad c_0 = hS_0 - \frac{hS_1^d - c_1^d}{1 + r_f}$$`,
      recall: [
        'Implied return: solve the PV equation for r (CPT I/Y)',
        'Bond prices and yields move inversely',
        'Required return on equity = dividend yield + growth; implied growth = required return − dividend yield',
        'Cash flow additivity: PV of a stream = sum of PVs of any split of it',
        'No-arbitrage / law of one price: identical future cash flows → same price today',
        'Forward rate notation AyBy; (1+S2)^2 = (1+S1)(1+1y1y)',
        'Forward FX: F = S × (1 + r_price)/(1 + r_base); higher-rate currency at forward discount',
        'Binomial: hedge ratio h = (cu − cd)/(Su − Sd), riskless portfolio grows at rf, c0 = hS0 − V0'
      ],
      cards: String.raw`
How do you find the yield of a zero-coupon bond from its price? :: $r = (FV/PV)^{1/N} - 1$
A bond's price rises. What happens to its yield to maturity? :: It falls — prices and yields are inversely related.
Required return on equity from the Gordon model? :: $k_e = D_1/V_0 + g$ (dividend yield + growth).
Implied growth rate from price and required return? :: $g = k_e - D_1/V_0$ (required return − dividend yield).
State the cash flow additivity principle. :: The PV of a stream of cash flows equals the sum of the PVs of its parts, however the stream is split or combined.
What is the no-arbitrage condition (law of one price)? :: Two sets of future cash flows that are identical in all states must have the same price today.
What does 2y3y denote? :: A 3-year loan starting 2 years from now (forward rate).
Relation between 2-year spot rate, 1-year spot rate and 1y1y? :: $(1+S_2)^2 = (1+S_1)(1+1y1y)$
$S_1$ = 2%, $S_2$ = 3%. 1y1y? :: $1.03^2/1.02 - 1 = 4.01\%$
In 1.10 USD/EUR, which is the price currency and which the base currency? :: USD is the price currency (numerator), EUR the base currency (denominator): 1 EUR costs 1.10 USD.
No-arbitrage forward exchange rate formula? :: $F = S \times (1 + r_{price})/(1 + r_{base})$, rates for the same period.
Which currency trades at a forward discount? :: The one with the higher interest rate.
What is the hedge ratio in a one-period binomial model? :: $h = (c^u - c^d)/(S^u - S^d)$: shares bought per call written to make the portfolio riskless.
Once the hedged portfolio is riskless, at what rate is it discounted? :: The risk-free rate.
Value of the call once $V_0$ is known? :: $c_0 = hS_0 - V_0$ (portfolio = long h shares, short 1 call).
When does a call holder let the option expire? :: When the underlying's market price is below the exercise price (out of the money).
When does a put holder let the option expire? :: When the underlying's market price is above the exercise price.
why: Why must a forward rate be consistent with spot rates? :: Otherwise investors could borrow at one combination and lend at the other over the same horizon, earning a riskless profit until prices adjust.
why: Why doesn't the binomial option price depend on the probability of an up-move? :: The option can be replicated by a riskless combination with the stock; its price follows from no-arbitrage, so investors' views on probabilities are already in the stock price.
why: Why is the forward exchange rate tied to the interest rate differential? :: Borrowing in one currency, converting, investing in the other and selling forward is riskless; if F did not offset the rate gap, this round trip would be free money.
`,
      mcq: String.raw`
!Under the constant growth DDM, the required return on equity equals:
+ the dividend yield plus the constant growth rate.
- the growth rate minus the dividend yield.
- the next dividend discounted at the growth rate.
? k = D1/P0 + g.

!An investment of 4 m today pays 6 m in four years. The annual return is closest to:
+ 10.7%.
- 12.5%.
- 50.0%.
? (6/4)^(1/4) − 1 = 10.67%.

A share trades at 50, next year's dividend is 2 and the required return is 8%. The implied constant growth rate is:
+ 4.0%.
- 6.0%.
- 12.0%.
? g = 8% − 2/50 = 4%.

The 1-year spot rate is 3% and the 2-year spot rate is 4.5%. The 1y1y forward rate is closest to:
+ 6.0%.
- 3.8%.
- 7.5%.
? 1.045²/1.03 − 1 = 6.02%.

Spot is 1.2000 USD/EUR. One-year rates: USD 4%, EUR 2%. The arbitrage-free one-year forward rate is closest to:
+ 1.2235.
- 1.1769.
- 1.2240.
? F = 1.2 × 1.04/1.02 = 1.2235.

Which statement about the cash flow additivity principle is most accurate?
+ It allows an uneven cash flow stream to be valued as the sum of simpler pieces, such as an annuity plus a zero-coupon bond.
- It applies only to cash flows of equal size.
- It requires all pieces to be discounted at different rates.
? Splitting and recombining flows does not change total PV; that is the basis of replication and no-arbitrage pricing.

A stock is at 40 and will be 48 or 32 in one period. A call has an exercise price of 44. The hedge ratio is:
+ 0.25.
- 0.50.
- 0.10.
? h = (4 − 0)/(48 − 32) = 0.25.

Continuing (S0 = 40, h = 0.25, down value 32, risk-free 2%), the call value is closest to:
+ 2.16.
- 2.00.
- 4.00.
? Portfolio value at t=1: 0.25 × 32 = 8 → V0 = 7.843. c0 = 0.25 × 40 − 7.843 = 2.16.

A 12-year zero-coupon bond (face 1,000) trades at 700. Its yield is closest to:
+ 3.0%.
- 2.5%.
- 3.6%.
? (1,000/700)^(1/12) − 1 = 3.02%.
`,
      gens: ['ytm', 'implg', 'fwdrate', 'fwdfx']
    }
  ]
});
