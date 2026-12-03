CFA.reading({
  n: 19, topic: 'econ', title: 'Exchange Rate Calculations',
  modules: [
    {
      id: '19.1', title: 'Foreign Exchange Rates', pages: [218, 225],
      los: [
        '**19.a** Calculate and interpret currency cross-rates.',
        '**19.b** Explain the arbitrage relationship between spot and forward rates and interest rates; calculate a forward rate from points or a percentage; interpret a forward discount or premium.'
      ],
      notes: String.raw`
## Cross rates

A **cross rate** is the rate between two currencies implied by their rates against a third (usually USD or EUR) — needed when the pair is not actively traded.

Trick: arrange the quotes so that the common currency **cancels algebraically**.
- **Multiply** when the common currency is on top of one quote and at the bottom of the other: JPY/USD 150 × USD/GBP 1.27 = **JPY/GBP 190.50**.
- **Divide** when it is in the same position in both: (CHF/USD 0.88) / (CAD/USD 1.36) = **CHF/CAD 0.6471**.
- If a quote is the wrong way round, invert it first (AUD/USD 1.50 → USD/AUD 0.6667).

## Covered interest rate parity (no-arbitrage forward rate)

You must not be able to earn more than your domestic risk-free rate by converting to the foreign currency, investing at the foreign risk-free rate, and selling the proceeds forward. With quotes as **price / base**:

$$F_{p/b} = S_{p/b}\times\frac{1 + i_{price}}{1 + i_{base}}$$

For periods shorter than a year, use money-market (actual/360) rates scaled to the period:

$$F = S\,\frac{1 + i_p\,(\text{days}/360)}{1 + i_b\,(\text{days}/360)}$$

Own example: spot 1.1000 USD/EUR, one-year USD 4.5%, EUR 3%.
- 1-year: F = 1.1 × 1.045/1.03 = **1.1160** — about 1.46% above spot ≈ the 1.5% rate differential.
- 180-day: F = 1.1 × 1.0225/1.015 = **1.1081**.

The currency with the **higher interest rate** trades at a **forward discount** (it "depreciates" in the forward by roughly the rate differential); the forward premium/discount is roughly proportional to the rate gap × time.

**Arbitrage if F is wrong** — suppose the 1-year forward is quoted at 1.1000 instead of 1.1160:
1. Borrow 1,000 EUR at 3% (owe 1,030).
2. Convert at spot → 1,100 USD; invest at 4.5% → 1,149.50 USD.
3. Sell forward at 1.1000 → 1,045.00 EUR.
4. Repay 1,030 → **riskless profit 15 EUR**, no capital required. Arbitrageurs' trades push spot and forward back to parity.

## Forward quotes in points or in percent

**Points** are units of the last decimal of the spot quote (0.0001 for a 4-decimal quote).
- Spot 1.3500, forward +22.4 points → F = 1.3500 + 0.00224 = **1.35224**.
- Spot 1.3050, forward −42.5 points → F = 1.30075.

**Percentage**: F = S × (1 + %). Spot 1.3500, forward −0.15% → F = 1.3500 × 0.9985 = **1.34798**.

## Forward premium or discount

For the **base** currency:

$$\text{forward premium (discount)} = \frac{F}{S} - 1$$

- Positive → base currency at a forward **premium** (more price currency needed to buy it forward); negative → forward **discount**.
- To express it for the **price** currency, invert both quotes (equivalently compute S/F − 1).
- Annualize by scaling: a 90-day premium × (360/90).

Own example: spot 1.2500 USD/EUR, 90-day forward 1.2560 → EUR premium = 0.48% (≈ 1.92% annualized); the USD is at a forward discount.

## Forward rate ≠ forecast

One can write F/S ≈ 1 + (i_p − i_b) and be tempted to read F as the expected future spot. But capital-market logic says a **rise** in a country's interest rate attracts capital and **appreciates** its currency — the opposite of the forward relationship. Historically, interest differentials and forward rates are **poor predictors** of future spot rates (perhaps unbiased, often right on direction). Treat the forward rate as the **no-arbitrage price today**, not as a forecast.
`,
      formulas: String.raw`
$$\frac{A}{C} = \frac{A}{B}\times\frac{B}{C} \qquad \frac{A}{C} = \frac{A/B}{C/B}$$
$$F_{p/b} = S_{p/b}\,\frac{1 + i_p\,(d/360)}{1 + i_b\,(d/360)}$$
$$F = S + \text{points}\times 0.0001 \qquad F = S(1 + \%)$$
$$\text{premium/discount}_{base} = F/S - 1$$`,
      recall: [
        'Cross rate: make the common currency cancel; multiply or divide; invert if needed',
        'No-arbitrage forward: F = S × (1 + i_price)/(1 + i_base), period-adjusted for < 1 year',
        'Higher-rate currency at forward discount; F/S − 1 ≈ rate differential × time',
        'Arbitrage: borrow, convert spot, invest, sell forward, repay — riskless profit if F off parity',
        'Points = last decimal of the quote; F = S + points/10,000 (4-decimal quotes)',
        'Percentage forward: F = S(1 + %)',
        'Premium/discount for base = F/S − 1; invert for the price currency; annualize by 360/days',
        'Forward rate is not a good forecast of the future spot rate'
      ],
      cards: String.raw`
What is a cross rate? :: The exchange rate between two currencies implied by their rates with a common third currency.
JPY/USD 150 and USD/GBP 1.27. JPY/GBP? :: 150 × 1.27 = 190.50.
CHF/USD 0.88 and CAD/USD 1.36. CHF/CAD? :: 0.88/1.36 = 0.6471.
IDR/USD 2,400 and NZD/USD 1.60. NZD/IDR? :: (NZD/USD)/(IDR/USD) = 1.6/2,400 = 0.000667.
USD/NZD 0.35 and NZD/SEK 0.31. USD/SEK? :: 0.35 × 0.31 = 0.1085.
No-arbitrage forward rate formula (P/B quote)? :: $F = S \times (1 + i_{price})/(1 + i_{base})$
How do you adjust interest rates for a 90-day forward? :: Use money-market rates × (90/360) in both the numerator and denominator.
Which currency trades at a forward discount under interest rate parity? :: The currency with the higher interest rate.
Spot 1.1000 USD/EUR, USD rate 4.5%, EUR rate 3%. One-year forward? :: 1.1 × 1.045/1.03 = 1.1160.
Steps of a covered interest arbitrage? :: Borrow currency A, convert to B at spot, invest at B's rate, sell the proceeds forward for A, repay the loan; keep any surplus.
What are forward points? :: The difference between forward and spot in units of the quote's last decimal (0.0001 for 4 decimals).
Spot 1.3050, forward −42.5 points. Forward rate? :: 1.3050 − 0.00425 = 1.30075.
Spot 1.3500, forward quoted −0.15%. Forward rate? :: 1.3500 × (1 − 0.0015) = 1.34798.
Formula for the forward premium/discount of the base currency? :: F/S − 1.
Spot 1.2500 USD/EUR, 90-day forward 1.2560. Is the EUR at a premium or discount, and how much? :: Premium of 0.48% (≈ 1.92% annualized).
How do you compute the forward premium/discount of the price currency? :: Invert both quotes (or compute S/F − 1).
Is the forward rate a good predictor of the future spot rate? :: No — forward rates are poor predictors; they are simply the no-arbitrage rates at a point in time.
NZD/USD spot 1.4286, 180-day forward 1.3889. What does this imply about interest rates? :: US rates are higher than NZ rates (the USD, the base, is at a forward discount).
why: Why must the high-interest-rate currency trade at a forward discount? :: Otherwise investors could earn its higher rate and lock in the conversion back at no loss, a riskless profit above the domestic rate.
why: Why might a rate hike actually appreciate a currency, contrary to the forward relation? :: Higher rates attract foreign capital, increasing demand for the currency in the spot market; the forward relation is only a no-arbitrage condition at a point in time.
`,
      mcq: String.raw`
!The spot rate is IDR/USD 2,400.00 and NZD/USD 1.6000. The NZD/IDR cross rate is:
+ 0.00067.
- 1,500.
- 3,840.
? (NZD/USD)/(IDR/USD) = 1.6/2,400. (1,500 is IDR/NZD.)

!USD/NZD is 0.3500 and NZD/SEK is 0.3100. The USD/SEK cross rate is:
+ 0.1085.
- 1.1290.
- 0.8857.
? Multiply: the NZD cancels.

The spot CHF/GBP rate is 1.3050 and the 180-day forward is quoted at −42.5 points. The forward rate is closest to:
+ 1.30075.
- 1.26250.
- 1.30925.
? 1.3050 − 0.00425.

GBP spot is 1.533 USD and the 180-day forward is 1.508 USD. Relative to the pound, the USD trades at a 180-day forward:
+ premium of 1.66%.
- discount of 1.63%.
- discount of 1.66%.
? Invert to make USD the base: 1.533/1.508 − 1 = +1.66%.

Annual rates: USD 4%, SEK 7%. Spot SEK/USD 9.5238. The one-year forward SEK/USD is closest to:
+ 9.8.
- 9.2.
- 9.5.
? 9.5238 × 1.07/1.04 = 9.798. The higher-rate SEK depreciates ~3%.

Rates: USD 10%, CHF 4%. The one-year forward is USD/CHF 0.80. The spot USD/CHF is closest to:
+ 0.756.
- 0.846.
- 0.800.
? S = F × (1 + i_CHF)/(1 + i_USD) = 0.80 × 1.04/1.10 = 0.7564.

Spot is 1.1000 USD/EUR, USD rate 4.5%, EUR rate 3%, and the one-year forward is quoted at 1.1000. An arbitrageur should:
+ borrow EUR, buy USD spot, invest in USD and sell USD forward.
- borrow USD, buy EUR spot, invest in EUR and sell EUR forward.
- do nothing; the forward is fairly priced.
? Fair forward = 1.1160, so EUR is too cheap forward. Borrow 1,000 EUR (owe 1,030), get 1,100 USD, grow to 1,149.50 USD, buy EUR forward at 1.10 → 1,045 EUR: 15 EUR riskless profit.
`,
      gens: ['cross', 'fwdpts']
    }
  ]
});
