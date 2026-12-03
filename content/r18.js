CFA.reading({
  n: 18, topic: 'econ', title: 'Capital Flows and the FX Market',
  modules: [
    {
      id: '18.1', title: 'The Foreign Exchange Market', pages: [207, 210],
      los: ['**18.a** Describe the FX market (functions, participants), distinguish nominal and real exchange rates, and calculate the percentage change of one currency against another.'],
      notes: String.raw`
## What the FX market is for

Currencies are needed to buy foreign goods and services and — on a much larger scale — foreign **real and financial assets** (capital flows). It is the largest financial market by daily value.

- **Hedging** — a position that **reduces** an existing currency risk. A Japanese exporter due to receive EUR in 90 days sells those euros forward for yen.
- **Speculating** — a position that **increases** currency risk. Investors, companies and banks all do both.

## Participants

**Sell side** — large multinational **banks**: dealers and originators of forward contracts.

**Buy side**:
- **Corporations** — cross-border trade; hedge expected receipts and payments.
- **Investment accounts** — **real money accounts** (mutual funds, pension funds, insurers that do not use derivatives) and **leveraged accounts** (hedge funds, proprietary traders, other firms using derivatives).
- **Governments and government entities** — sovereign wealth funds, public pension funds.
- **Central banks** — intervene to influence rates in the short term.
- **Retail** — households and small institutions (tourism, investment, speculation).

## Reading a quote

Curriculum convention: **price currency / base currency**. 1.20 USD/EUR = 1 EUR (base) costs 1.20 USD (price). Read "/" as "per".
- **Direct quote** for an investor whose home currency is the **price** currency; **indirect** for one whose home currency is the base. 1.20 USD/EUR is direct for a US investor; its inverse 0.8333 EUR/USD is direct for a euro investor.
- A **rise** in the P/B rate = the **base currency appreciates**; the price currency loses purchasing power.

## Nominal vs real exchange rate

**Nominal** rate: the quoted rate at a point in time. From 1.10 to 1.15 USD/EUR, 100 EUR of goods cost 115 USD instead of 110: the dollar's purchasing power in the eurozone fell.

**Real** rate: adjusts for price levels — the purchasing power of one currency over goods priced in the other, relative to a base period:

$$\text{real}_{P/B} = \text{nominal}_{P/B} \times \frac{CPI_{base\ country}}{CPI_{price\ country}}$$

- Nominal P/B ↑ → real P/B ↑ → purchasing power of the price currency ↓.
- Prices rise faster in the **base** country → real rate ↑ (price currency buys fewer base-country goods).
- Prices rise faster in the **price** country → real rate ↓.

Own example: both CPIs 100 at the start, 1.20 USD/EUR. Later: nominal 1.15, US CPI 108, eurozone CPI 104 → real = 1.15 × 104/108 = **1.107**. The real rate fell more than the nominal one, because US prices rose faster: the dollar's purchasing power over eurozone goods improved.

## Spot vs forward

- **Spot** — immediate delivery (settlement usually T+2).
- **Forward** — an agreement today to exchange a set amount of one currency for another at a future date (30, 60, 90 days, 1 year…). A French firm expecting GBP in six months can lock in a EUR/GBP forward rate and know exactly how many euros it will receive.

## Percentage change of a currency

For a P/B quote, the change in the quote is the change in the value of the **base** currency:

$$\%\Delta\,\text{base} = \frac{S_1}{S_0} - 1 \qquad \%\Delta\,\text{price} = \frac{S_0}{S_1} - 1$$

Own example: USD/EUR goes from 1.25 to 1.20 → EUR: 1.20/1.25 − 1 = **−4.0%** (depreciated). USD: 1.25/1.20 − 1 = **+4.17%** (appreciated). The two moves are **not** the same size: to get the price currency's change, invert the quotes first.
`,
      formulas: String.raw`
$$\text{real}_{P/B} = \text{nominal}_{P/B}\times\frac{CPI_B}{CPI_P}$$
$$\%\Delta_{base} = S_1/S_0 - 1 \qquad \%\Delta_{price} = S_0/S_1 - 1$$`,
      recall: [
        'FX market serves trade and (larger) capital flows; hedging reduces risk, speculating increases it',
        'Sell side: large banks; buy side: corporations, real money and leveraged accounts, governments/SWFs, central banks, retail',
        'Quote = price currency / base currency; rise = base appreciates',
        'Direct quote for price-currency investor; indirect for base-currency investor',
        'Real P/B = nominal × CPI_base / CPI_price; measures purchasing power',
        'Spot (T+2) vs forward (future exchange at fixed rate)',
        '% change base = S1/S0 − 1; price currency: invert; changes are not symmetric'
      ],
      cards: String.raw`
Why is the FX market larger than trade flows alone would require? :: Currencies are also needed for capital flows: buying foreign physical and financial assets.
Define hedging in FX. :: Taking a position that reduces an existing foreign exchange risk.
Define speculating in FX. :: Taking a position that increases foreign exchange risk.
Who makes up the sell side of the FX market? :: Large multinational banks (dealers and originators of forwards).
What are real money accounts? :: Mutual funds, pension funds, insurers and other institutional accounts that do not use derivatives.
What are leveraged accounts? :: Investment firms that use derivatives: hedge funds, proprietary traders, other trading firms.
In 1.30 USD/GBP, which is the base currency? :: GBP (the denominator): 1 GBP costs 1.30 USD.
If the USD/EUR rate rises, which currency appreciates? :: The EUR (base currency).
Is 1.10 USD/EUR a direct or indirect quote for a US investor? :: Direct (the investor's home currency is the price currency).
Formula for the real P/B exchange rate? :: Nominal P/B × CPI of base country / CPI of price country.
Prices rise faster in the base-currency country. Effect on the real P/B rate? :: It increases — the price currency's purchasing power over base-country goods falls.
What is a spot exchange rate? :: The rate for immediate delivery (usually settled two days after the trade).
What is a forward exchange rate? :: The rate agreed today for exchanging currencies at a specified future date.
USD/EUR moves from 1.25 to 1.20. Percentage change of the EUR? :: 1.20/1.25 − 1 = −4.0% (depreciation).
USD/EUR moves from 1.25 to 1.20. Percentage change of the USD? :: 1.25/1.20 − 1 = +4.17% (appreciation).
How do you compute the % change of the price currency? :: Invert the quotes so it becomes the base: S0/S1 − 1.
USD/GBP is 1.3110. What is GBP/USD? :: 1/1.3110 = 0.7628.
why: Why aren't the euro's depreciation and the dollar's appreciation equal in size? :: Percentage changes are measured on different bases; S1/S0 − 1 and S0/S1 − 1 are not symmetric.
why: Why can the real exchange rate change even if the nominal rate is constant? :: Different inflation rates change how many goods each currency can buy in the other country.
`,
      mcq: String.raw`
!One year ago USD/EUR was 1.300. Since then, the real USD/EUR exchange rate has increased by 3%. This most likely implies that:
+ the purchasing power of the USD has decreased relative to eurozone goods.
- the USD has appreciated in nominal terms.
- US inflation exceeded eurozone inflation with no nominal change.
? A higher real P/B rate means the price currency (USD) buys fewer base-country goods.

!Sell-side participants in the FX market most likely include:
+ large multinational banks.
- pension funds.
- central banks.
? The buy side includes corporations, funds, governments and central banks.

The quote for GBP in New York is USD/GBP 1.3110. The quote for USD in London (GBP/USD) is closest to:
+ 0.7628.
- 1.3110.
- 0.3110.
? Invert: 1/1.3110.

JPY/CAD changes from 75 to 78. The CAD has:
+ appreciated by 4.0% against the JPY.
- depreciated by 4.0% against the JPY.
- appreciated by 3.85% against the JPY.
? CAD is the base: 78/75 − 1 = +4.0%. (The JPY depreciated 3.85%.)

At the start both CPIs are 100 and USD/EUR is 1.20. Later, USD/EUR is 1.15, US CPI 108, eurozone CPI 104. The real USD/EUR rate is closest to:
+ 1.107.
- 1.194.
- 1.150.
? 1.15 × 104/108 = 1.107.

A Japanese exporter expecting to receive euros in 90 days sells them forward. This is:
+ hedging.
- speculating.
- arbitrage.
? It reduces an existing currency exposure.
`,
      gens: ['fxchg']
    },
    {
      id: '18.2', title: 'Managing Exchange Rates', pages: [211, 217],
      los: [
        "**18.b** Describe exchange rate regimes and explain the effects of exchange rates on trade and capital flows.",
        '**18.c** Describe common objectives of capital restrictions imposed by governments.'
      ],
      notes: String.raw`
## IMF classification of exchange rate regimes

From most rigid (no monetary independence) to most flexible.

**Countries without their own currency**
1. **Formal dollarization** — uses another country's currency. No own monetary policy; no seigniorage (interest income goes to the issuing central bank).
2. **Monetary union** — several countries share a currency (euro). Each gives up national monetary policy but takes part in setting the common one (ECB).

**Countries with their own currency**
3. **Currency board** — explicit legal commitment to exchange domestic currency for a foreign currency at a fixed rate, with domestic currency issued **only when fully backed** by that foreign currency (Hong Kong vs USD). Unlike dollarization, the authority **earns interest** on its reserves. No independent monetary policy (imports the anchor's inflation), little short-term leeway on rates.
4. **Conventional fixed peg** — within **±1%** of a currency or basket. Defended by **direct intervention** (buying/selling FX) and **indirect intervention** (interest rates, FX regulation, persuasion). More policy flexibility than 1–3, but constrained by the peg.
5. **Target zone** — peg with **wider horizontal bands** (e.g. ±2%) → more discretion.
6. **Crawling peg** — the peg is adjusted periodically: **passive** (to offset higher inflation vs the anchor) or **active** (a pre-announced series of adjustments, which helps anchor inflation expectations). Policy as restricted as a fixed peg.
7. **Crawling bands** — the band **widens over time**; a way to move gradually from a peg to a float when credibility is lacking.
8. **Managed float** — the authority influences the rate according to indicators (balance of payments, inflation, employment) **without a target** or preset path; can provoke responses by trading partners.
9. **Independently floating** — market-determined; intervention only to **slow** changes and dampen short-term volatility.

## Exchange rates, trade and capital flows

If USD/EUR **falls** (USD appreciates): eurozone goods are cheaper in USD → US imports from the eurozone ↑; US goods cost more euros → US exports ↓.

**Balance of payments**: capital flows must offset any trade imbalance. A US trade deficit with China is mirrored by a Chinese capital account deficit (China buys US assets, notably Treasury debt).

$$X - M = (S - I) + (T - G)$$

- A trade deficit (X < M) means domestic saving (private S − I plus government T − G) is **insufficient** to fund domestic investment → the gap is funded by **foreign capital** (capital account surplus).
- A government deficit not covered by excess private saving goes hand in hand with a **trade deficit** ("twin deficits").
- To **reduce a trade deficit**: raise domestic saving relative to investment, or reduce the fiscal deficit.

Timing: **capital flows** adjust faster than spending, saving and asset prices → they dominate exchange rates in the **short and intermediate term**; **trade flows** matter more in the **long term**.

## Why governments restrict capital flows

- **Reduce volatility of domestic asset prices** — sudden outflows in a crisis can crash stock and bond prices, especially in small economies with heavy foreign ownership.
- **Maintain a fixed exchange rate** — easier to hold the peg if capital cannot rush in or out, leaving monetary and fiscal policy free for domestic goals.
- **Keep domestic interest rates low** — residents cannot chase higher foreign yields; e.g. China combines a managed exchange rate with an independent monetary policy thanks to capital controls.
- **Protect strategic industries** — ban foreign ownership in defense, telecommunications, etc.
`,
      formulas: String.raw`
$$X - M = (S - I) + (T - G)$$`,
      recall: [
        'No own currency: formal dollarization, monetary union',
        'Own currency: currency board (fully backed, earns interest), fixed peg ±1%, target zone (wider bands), crawling peg (passive/active), crawling bands, managed float, independent float',
        'Direct vs indirect intervention',
        'Currency appreciation → exports down, imports up',
        'X − M = (S − I) + (T − G); trade deficit funded by capital inflows; twin deficits',
        'Capital flows drive FX short/intermediate term; trade flows long term',
        'Capital restriction objectives: reduce asset price volatility, maintain fixed rate, keep rates low, protect strategic industries'
      ],
      cards: String.raw`
Two regimes for countries without their own currency? :: Formal dollarization and monetary union.
What does a country give up with formal dollarization? :: Its own monetary policy (and the interest income on reserves).
How does a monetary union differ from dollarization in policy terms? :: Members lose national monetary policy but jointly set the common policy (e.g. ECB).
Define a currency board arrangement. :: An explicit commitment to exchange domestic currency for a foreign currency at a fixed rate, with domestic currency issued only when fully backed by that foreign currency.
Advantage of a currency board over dollarization? :: The monetary authority earns interest on its foreign-currency reserves.
Band of a conventional fixed peg? :: About ±1% around a currency or basket.
Direct vs indirect intervention to maintain a peg? :: Direct: buying/selling foreign currency. Indirect: interest rate policy, FX regulation, persuasion.
What is a target zone? :: A peg with wider horizontal bands (e.g. ±2%), giving more policy discretion.
Passive vs active crawling peg? :: Passive: periodic adjustments for inflation differentials. Active: a pre-announced series of adjustments, helping anchor inflation expectations.
What are crawling bands used for? :: Bands that widen over time, to transition gradually from a peg to a float when credibility is weak.
What is a managed floating regime? :: The authority influences the rate in response to indicators (BoP, inflation, employment) without a target level or path.
What is an independently floating regime? :: Market-determined rate; intervention only to slow changes and reduce short-term volatility.
Effect of a USD appreciation on US trade with the eurozone? :: US exports to the eurozone fall; US imports from the eurozone rise.
State the trade balance identity. :: X − M = (S − I) + (T − G).
What does a trade deficit imply for saving and investment? :: Domestic saving (private + government) is less than domestic investment; the gap is financed by foreign capital.
What offsets a country's trade surplus in the balance of payments? :: A capital account deficit (it acquires foreign assets).
What determines exchange rates in the short vs long term? :: Short/intermediate term: capital flows. Long term: trade flows.
Four objectives of capital restrictions? :: Reduce asset price volatility, maintain a fixed exchange rate, keep domestic interest rates low, protect strategic industries.
How do capital controls let a country keep a fixed rate and independent monetary policy? :: By preventing capital from moving to exploit interest-rate differences, so rates can be set for domestic goals without breaking the peg.
why: Why does a government budget deficit tend to produce a trade deficit? :: If private saving does not rise to fund it, the country must borrow from abroad, and the capital inflow is the counterpart of importing more than it exports.
why: Why are capital flows faster than trade flows to affect exchange rates? :: Financial assets can be bought and sold instantly, while trade volumes depend on contracts, production and spending decisions that adjust slowly.
`,
      mcq: String.raw`
!A monetary authority will exchange its currency for US dollars one-for-one, and many local businesses accept dollars. This regime is best described as:
+ a currency board arrangement.
- formal dollarization.
- a crawling peg.
? It has its own currency, fully backed and exchangeable at a fixed rate.

!Other things equal, which is most likely to decrease a country's trade deficit?
+ Increasing domestic saving relative to domestic investment.
- Increasing the government budget deficit.
- Decreasing domestic saving relative to domestic investment.
? X − M = (S − I) + (T − G).

The goal of a government imposing restrictions on foreign capital flows is most likely to:
+ reduce the volatility of domestic asset prices.
- increase domestic interest rates.
- encourage foreign investment in strategic industries.
? Others: hold a fixed rate, keep rates low, protect strategic industries.

Which regime gives a country the most monetary policy independence?
+ Independently floating.
- Conventional fixed peg.
- Currency board.
? The more rigid the regime, the less independent the policy.

In the short and intermediate term, exchange rates are mainly determined by:
+ capital flows.
- trade flows.
- government spending.
? Capital flows adjust much faster.

A country announces a schedule of gradual exchange-rate adjustments to influence inflation expectations. This is:
+ an active crawling peg.
- a passive crawling peg.
- a managed float.
? Pre-announced path = active crawl.
`
    }
  ]
});
