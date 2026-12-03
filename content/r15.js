CFA.reading({
  n: 15, topic: 'econ', title: 'Monetary Policy',
  modules: [
    {
      id: '15.1', title: 'Central Bank Objectives and Tools', pages: [178, 181],
      los: [
        '**15.a** Describe the roles and objectives of central banks.',
        '**15.b** Describe monetary policy tools and the transmission mechanism, and relate monetary policy to growth, inflation, interest rates and exchange rates.'
      ],
      notes: String.raw`
## Six roles of a central bank

1. **Sole supplier of currency** — today **fiat money**: not backed by gold or any tangible asset, legal tender by law; it works as long as it keeps its value and is accepted.
2. **Banker to the government and to banks.**
3. **Regulator and supervisor of the payments system** — risk standards, reserve requirements, smooth domestic and international clearing.
4. **Lender of last resort** — can create money to lend to banks short of liquidity; this backing deters **bank runs**.
5. **Holder of gold and foreign exchange reserves.**
6. **Conductor of monetary policy** — controls the money supply and its growth.

## Objectives

**Primary objective: price stability** (control inflation). High inflation creates:
- **menu costs** — firms constantly re-pricing;
- **shoe leather costs** — people making frequent trips to the bank to hold little depreciating cash.

Other possible goals: stable exchange rates, full employment, sustainable growth, moderate long-term interest rates.

- Typical target in developed countries: around **2%** (a 1%–3% band).
- Not 0%: fluctuations around zero would bring periods of **deflation**, which is disruptive.
- No explicit numeric target historically for the **Fed** (dual mandate incl. maximum employment and moderate long-term rates) and the **Bank of Japan** (deflation rather than inflation was the problem).

**Pegging** — some countries fix their exchange rate to another currency (often USD). If the domestic currency appreciates, the central bank sells it for dollars, and vice versa. Over time, interest rates and activity must be managed to defend the peg → more volatile money supply and rates. In effect, the country **imports the inflation rate** of the anchor country.

## Three main tools

1. **Policy rate** — the rate at which the central bank lends to banks: **discount rate** (Fed), **refinancing rate** (ECB), **two-week repo rate** (Bank of England, lending via repurchase agreements: it buys securities that banks repurchase later at a higher price). The **federal funds rate** is the market rate on overnight interbank loans of reserves; the Fed sets a target and steers it with open market operations. Lower policy rate → cheaper bank funding, more lending, lower rates generally.
2. **Reserve requirements** — share of deposits banks must hold as reserves. Higher requirement → less lending → lower money supply → higher rates. Lowering it only works if banks want to lend and customers want to borrow.
3. **Open market operations** — buying or selling securities. **Buying** → cash replaces securities in accounts, excess reserves rise, more lending, money supply up, **rates down**. Selling → the reverse. The Fed's most used tool.

## The monetary transmission mechanism

How a policy-rate change reaches prices, through four channels: **other short-term rates, asset values, exchange rates, expectations**. Example of a **rate hike** (contractionary):
- Banks' lending rates rise → less credit-financed consumption and investment.
- Higher discount rates → **bond, equity and other asset prices fall** → negative **wealth effect** → more saving, less consumption.
- Firms and households expect weaker growth → spend less.
- Higher rates attract foreign capital → **domestic currency appreciates** → exports dearer, demand for them falls.

Net effect: lower aggregate demand and downward pressure on prices. A rate cut works through the same channels in reverse.

## Expansionary policy step by step

Central bank buys securities → bank reserves up → interbank rate down → other short-term rates down → longer-term rates down → **currency depreciates** → more business investment, more purchases of houses, cars and durables, more exports → higher aggregate demand → higher **inflation, employment and real GDP** (in the short run).

**Money neutrality**: in the long run, monetary policy affects only prices, not real output. In the short run it can affect real growth, rates, inflation and exchange rates.
`,
      recall: [
        'Roles: currency supplier (fiat money), banker to government/banks, payments regulator, lender of last resort, reserves holder, monetary policy',
        'Main objective: price stability; costs of inflation = menu costs, shoe leather costs',
        'Other goals: exchange rate stability, full employment, growth, moderate long rates',
        'Target ~2% (1–3%), not 0% because of deflation risk; Fed and BoJ exceptions',
        'Pegging: defend exchange rate; import anchor inflation; volatile money supply',
        'Tools: policy rate (discount, refinancing, repo; fed funds target), reserve requirements, open market operations',
        'Buying securities → more reserves, more money, lower rates',
        'Transmission channels: short-term rates, asset prices (wealth effect), expectations, exchange rate',
        'Expansionary chain ends in higher AD, inflation, employment, real GDP; money neutrality in long run'
      ],
      cards: String.raw`
List the six roles of a central bank. :: Sole supplier of currency, banker to government and banks, regulator/supervisor of the payments system, lender of last resort, holder of gold and FX reserves, conductor of monetary policy.
What is fiat money? :: Money not backed by any tangible asset, declared legal tender by law.
Why does being lender of last resort help prevent bank runs? :: Depositors know the central bank can supply banks with liquidity, so their funds are safe.
Primary objective of most central banks? :: Price stability (controlling inflation).
What are menu costs? :: Costs to firms of constantly changing their prices because of inflation.
What are shoe leather costs? :: Costs to individuals of frequent trips to the bank to minimize cash holdings that lose value with inflation.
Why isn't the inflation target 0%? :: Fluctuations around zero would bring periods of deflation, which is disruptive.
Typical inflation target of developed-country central banks? :: About 2%, often within a 1%–3% band.
What happens to a country's inflation if it pegs its currency to the USD? :: It must run policy that effectively matches US inflation (it imports the anchor's inflation).
Name the three main monetary policy tools. :: Policy rate, reserve requirements, open market operations.
What is the federal funds rate? :: The market rate banks charge each other on overnight loans of reserves; the Fed sets a target for it.
What is the Bank of England's policy rate called? :: The two-week repo rate.
Effect of a central bank purchase of securities? :: Bank reserves increase, more lending, money supply rises, interest rates fall.
Effect of raising reserve requirements? :: Less money available for lending, lower money supply, higher interest rates.
Limitation of cutting reserve requirements? :: It only increases money supply if banks are willing to lend and customers to borrow.
What is the monetary transmission mechanism? :: The channels through which a policy-rate change affects prices: other short-term rates, asset values, exchange rates, expectations.
Effect of a policy-rate increase on asset prices and why? :: They fall, because future cash flows are discounted at higher rates (negative wealth effect).
Effect of a policy-rate increase on the domestic currency? :: It tends to appreciate as higher rates attract foreign capital, reducing exports.
What is money neutrality? :: The idea that in the long run, changes in money supply affect only the price level, not real output.
Effects of expansionary policy on the currency and exports? :: Lower real rates depreciate the currency, increasing foreign demand for domestic goods.
why: Why does a rate hike reduce consumption even for people who don't borrow? :: Falling asset prices reduce household wealth (wealth effect) and weaker growth expectations encourage saving.
why: Why does pegging make the money supply more volatile? :: The central bank must buy or sell its currency whenever the rate drifts, expanding or shrinking reserves regardless of domestic needs.
`,
      mcq: String.raw`
!A central bank's policy goals least likely include:
+ maximizing tax revenue.
- price stability.
- moderate long-term interest rates.
? Taxation is fiscal policy.

!A country that targets a stable exchange rate with another country's currency least likely:
+ has a high degree of control over its domestic money supply.
- accepts the inflation rate of the country it pegs to.
- has a more volatile money supply.
? Defending the peg dictates monetary policy.

If inflation is below the central bank's target, the bank is most likely to:
+ decrease its policy (overnight lending) rate.
- sell government securities.
- increase reserve requirements.
? Expansionary action raises inflation toward target.

Purchases of securities in the open market by the central bank are least likely to increase:
+ interest rates.
- excess bank reserves.
- the money supply.
? Purchases add reserves and lower rates.

An increase in the policy rate will most likely lead to an increase in:
+ the foreign exchange value of the domestic currency.
- business investment.
- equity prices.
? Higher rates attract foreign capital; investment and asset prices fall.

High inflation forcing restaurants to reprint menus frequently is an example of:
+ menu costs.
- shoe leather costs.
- the wealth effect.
? Costs to businesses of changing prices.

Which is not one of the channels of the monetary transmission mechanism?
+ Government transfer payments.
- Asset prices.
- Expectations.
? Channels: short-term rates, asset values, exchange rates, expectations.
`,
      gens: ['moneymult']
    },
    {
      id: '15.2', title: 'Monetary Policy Effects and Limitations', pages: [182, 189],
      los: [
        '**15.c** Describe the qualities of effective central banks; contrast inflation, interest-rate and exchange-rate targeting; describe the limitations of monetary policy.',
        '**15.d** Explain the interaction of monetary and fiscal policy.'
      ],
      notes: String.raw`
## Qualities of an effective central bank

1. **Independence** — freedom from political pressure. Fighting inflation can cost growth and jobs, and governments are tempted to stimulate before elections. Independence is a matter of degree (heads are often politically appointed):
   - **Operational independence** — the bank sets the policy rate itself.
   - **Target independence** — it also defines the inflation measure, the target level and the horizon. The ECB has both; most central banks only operational independence.
2. **Credibility** — it does what it says. A heavily indebted government setting its own inflation target would not be credible (inflation erodes its debt). A credible target becomes **self-fulfilling**: wages and contracts are set on it, so inflation ends up near it.
3. **Transparency** — regular inflation reports, disclosure of the indicators used and how. Builds credibility and makes policy easier to anticipate.

## Targeting regimes

- **Interest-rate targeting** (historically): add money when rates rise above a target band, withdraw when they fall below.
- **Inflation targeting** (most common today, sometimes by law: UK, Canada, Australia, Brazil, Mexico, ECB…). Target ~2% ± 1%. The bank aims at inflation about **two years ahead**, because current inflation reflects past decisions.
- **Exchange-rate targeting** (often developing countries, vs USD): buy the domestic currency with reserves when it is weak (money supply down, rates up), sell it when strong (money supply up, rates down). Limits: reserves can run out. Consequence: the country inherits the anchor's inflation and must accept rates set by that goal, **whatever its domestic conditions**.

**Neutral interest rate** — the policy rate that neither stimulates nor slows the economy:

$$\text{neutral rate} = \text{real trend growth rate} + \text{inflation target}$$

Policy rate **above** neutral → **contractionary**; **below** → **expansionary**. Own example: trend growth 1.5%, target 2% → neutral 3.5%; a 5% policy rate is restrictive.

## Limitations of monetary policy

**Long rates may not follow short rates** — long yields include expected inflation.
- A credible tightening lowers expected inflation → long rates can **fall** even as short rates rise.
- An easing seen as inflationary can push long rates **up** even as short rates fall ("**bond market vigilantes**" selling bonds).
- The effect is small when the central bank is credible.

**Liquidity trap** — money demand becomes very elastic: people hoard cash rather than buy securities, so adding money does not lower rates. Sign: **deflation despite expansionary policy**.

**Deflation is harder to fight than inflation** — the nominal policy rate cannot go (much) below **zero** (zero lower bound).

**Banks may not lend** — after the 2008 credit bubble burst, banks rebuilt capital and held excess reserves instead of lending, even with near-zero rates.

**Quantitative easing (QE)** — large-scale purchases of longer-term assets to push down longer rates and flood banks with reserves: UK gilts of 3–5 years; in the US, mortgage-backed securities (to revive housing), then long-term Treasuries (QE2), and some credit-risky securities — improving bank balance sheets but shifting risk to the public sector.

**Developing economies** — illiquid government bond markets (distorted rate signals, hard to run open market operations), hard-to-estimate neutral rate, financial innovation changing money demand, lack of **credibility** and **independence**.

## Fiscal–monetary policy mix

| Fiscal | Monetary | Result |
|---|---|---|
| Expansionary | Expansionary | Strongly expansionary; low rates; public and private sectors both grow |
| Contractionary | Contractionary | AD and GDP fall; higher rates; both sectors shrink |
| Expansionary | Contractionary | Higher AD; **higher rates** (government borrowing + tight money); government share of GDP rises |
| Contractionary | Expansionary | **Lower rates**; private consumption and output grow; government share of GDP falls |

Fiscal stimulus has a bigger effect when combined with **expansionary monetary policy**. Multipliers: direct government spending > transfers or tax cuts. Among the latter, transfers to the **poor** have the largest impact, then tax cuts for workers, then broad untargeted transfers.
`,
      formulas: String.raw`
$$R_{neutral} = r_{trend} + \pi_{target}$$`,
      recall: [
        'Effective central bank: independence (operational vs target), credibility, transparency',
        'Inflation targeting most common, ~2% ± 1%, aims ~2 years ahead',
        'Exchange-rate targeting: buy/sell own currency with reserves; imports anchor inflation; least responsive to domestic conditions',
        'Neutral rate = trend growth + inflation target; policy above = contractionary, below = expansionary',
        'Limits: long rates may move opposite (expected inflation, bond vigilantes), liquidity trap, zero lower bound / deflation, banks not lending',
        'QE: large purchases of long-term assets (gilts, MBS, long Treasuries)',
        'Developing economies: illiquid bond markets, unknown neutral rate, innovation, low credibility/independence',
        'Policy mix: both expansionary; both contractionary; fiscal loose + monetary tight → higher rates, larger government; fiscal tight + monetary loose → lower rates, private sector grows'
      ],
      cards: String.raw`
Three qualities of an effective central bank? :: Independence, credibility, transparency.
Operational vs target independence? :: Operational: the bank sets the policy rate. Target: it also defines the inflation measure, target level and horizon.
Which central bank has both target and operational independence? :: The European Central Bank.
Why would an inflation target set by an indebted government lack credibility? :: The government benefits from inflation eroding its debt, so markets doubt it will enforce the target.
How can a credible inflation target be self-fulfilling? :: Wages and contracts are set on the expected inflation rate, so actual inflation ends up close to the target.
What does transparency mean for a central bank? :: Regularly disclosing its views on the economy and the indicators it uses in setting policy (e.g. inflation reports).
What is the most widely used monetary policy framework today? :: Inflation targeting.
Why do central banks target inflation about two years ahead? :: Current inflation reflects past policy and events; policy acts with a lag.
Under exchange-rate targeting, what does the central bank do if its currency weakens? :: It buys its own currency with foreign reserves, reducing money supply and raising interest rates.
Main limitation of exchange-rate targeting? :: Policy cannot respond to domestic conditions; reserves may run out; inflation is imported from the anchor country.
Formula for the neutral interest rate? :: Real trend growth rate + inflation target.
Policy rate below the neutral rate: stance? :: Expansionary.
How can long-term rates fall while the central bank raises short-term rates? :: If the tightening is credible, expected inflation falls, lowering the inflation premium in long yields.
Who are bond market vigilantes? :: Bond investors who sell long bonds (raising yields) when they see monetary policy as inflationary.
What is a liquidity trap? :: When money demand is so elastic that people hold extra money as cash instead of buying securities, so monetary expansion fails to lower rates.
Why is deflation harder to fight than inflation? :: The nominal policy rate cannot be cut much below zero.
What is quantitative easing? :: Large-scale central bank purchases of longer-term securities to lower long rates and boost bank reserves and lending.
Monetary policy challenges in developing economies? :: Illiquid government debt markets, hard-to-estimate neutral rate, financial innovation, weak credibility and independence.
Expansionary fiscal + contractionary monetary policy: effect on rates and government share of GDP? :: Interest rates rise; government's share of GDP rises.
Contractionary fiscal + expansionary monetary policy: effect? :: Interest rates fall, private sector grows, government's share of GDP falls.
Which fiscal stimulus has the largest multiplier? :: Direct government spending; among transfers/tax cuts, transfers to the poor.
When is fiscal stimulus most effective? :: When combined with expansionary monetary policy.
why: Why is independence important for controlling inflation? :: Politicians gain from short-term booms before elections; an independent bank can accept short-term costs to keep inflation low.
why: Why might banks hold excess reserves instead of lending after a crisis? :: They need to rebuild capital and face high uncertainty, so they prefer safety over new loans.
`,
      mcq: String.raw`
!Qualities of effective central banks include:
+ independence, credibility and transparency.
- political control, flexibility and secrecy.
- target independence only.
? These three qualities support effective inflation targeting.

!Monetary policy is likely to be least responsive to domestic economic conditions if policymakers employ:
+ exchange rate targeting.
- inflation targeting.
- interest rate targeting.
? The peg dictates policy whatever the domestic situation.

Monetary policy is most likely to fail to achieve its objectives when the economy is:
+ in a liquidity trap.
- growing rapidly.
- experiencing moderate inflation.
? Extra money is hoarded, so rates do not fall.

Trend real growth is 2% and the inflation target is 2%. A 3% policy rate is:
+ expansionary.
- contractionary.
- neutral.
? Neutral = 4%; a rate below neutral is expansionary.

A central bank raises short-term rates credibly to fight inflation. Long-term yields could fall because:
+ expected inflation, and thus the inflation premium in long yields, declines.
- the central bank buys long-term bonds.
- the currency depreciates.
? Credibility lowers inflation expectations.

Expansionary fiscal policy combined with contractionary monetary policy most likely results in:
+ higher interest rates and a larger government share of GDP.
- lower interest rates and a smaller government share of GDP.
- lower aggregate demand and lower interest rates.
? Government borrowing plus tight money push rates up.

Large central bank purchases of long-term government bonds and mortgage securities are known as:
+ quantitative easing.
- open market sales.
- exchange rate targeting.
? QE aims at long rates and bank reserves.

A central bank that may set the policy rate but not the inflation target has:
+ operational independence only.
- target independence only.
- both target and operational independence.
? Setting the target itself would be target independence.
`,
      gens: ['fisher']
    }
  ]
});
