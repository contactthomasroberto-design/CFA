CFA.reading({
  n: 13, topic: 'econ', title: 'Understanding Business Cycles',
  modules: [
    {
      id: '13.1', title: 'Business Cycles', pages: [161, 167],
      los: [
        '**13.a** Describe the business cycle and its phases.',
        '**13.b** Describe credit cycles.',
        '**13.c** Describe how resource use, consumer and business activity, housing and external trade vary over the cycle, and how indicators measure them.'
      ],
      notes: String.raw`
## Four phases

1. **Expansion** — real GDP rising: more jobs, consumer spending, business investment. Near the end, growth in spending, investment and hiring slows (still positive) while **inflation accelerates**.
2. **Peak** — real GDP stops rising and starts to fall.
3. **Contraction / recession** — real GDP falling in most sectors; inflation usually eases.
4. **Trough** — real GDP stops falling; recovery begins. Growth turns positive, inflation is moderate, but **hiring lags** until the recovery is convincing.

Three ways to chart the cycle:
- **Classical cycle** — level of real GDP.
- **Growth cycle** — gap (%) between real GDP and its long-term trend/potential.
- **Growth rate cycle** — annualized growth rate from period to period; shows peaks and troughs **earlier**. Like the growth cycle, it is measured relative to trend and is the **preferred** measure of economists and practitioners.

Rule of thumb: two consecutive quarters of rising real GDP mark an expansion; two of falling real GDP, a contraction. Official dating bodies (e.g. the NBER in the US) also use unemployment, industrial production, inflation, etc.

Cycles **recur but irregularly** — from about a year to more than a decade — and vary in severity. The concept applies to economies made up mainly of businesses, not to subsistence or centrally planned economies.

## Credit cycles

Fluctuations in **interest rates and the availability of loans**. In expansions lenders lend more readily and more cheaply; in slowdowns they tighten and charge more.
- Credit cycles can **amplify** business cycles: loose credit fuels **asset bubbles** (e.g. subprime mortgages before 2007–2009).
- Expansions tend to be stronger, and contractions deeper and longer, when they coincide with a credit cycle.
- Credit cycles have historically lasted **longer** than business cycles, so the two do not always line up.
- Construction and property are the sectors most tied to credit cycles.

## Resource use over the cycle

**Inventories** — firms target a normal inventory-to-sales ratio.
- Late expansion: sales slow, unsold goods pile up → **ratio rises** above normal → firms cut production, which feeds the coming contraction. (Unplanned inventory build-up still counts in GDP, so GDP alone can look misleadingly strong.)
- Late contraction / early expansion: sales pick up, inventories run down → **ratio falls** below normal → firms raise output.

**Labor** — hiring and firing are costly (direct costs, morale). Firms first adjust **hours and overtime** and productivity of current staff; they hire or lay off only when the trend looks durable. So employment lags at turning points.

**Physical capital** — first used more or less intensively. In a durable expansion, firms invest in new capacity. In a contraction, they rarely sell equipment: they **defer maintenance and delay replacement**.

## Consumer sector

Consumer spending (largest GDP component) depends on current income and expected future income.
- **Durable goods** (cars, appliances, furniture) — **highly cyclical**: purchases are postponed in contractions and even early in recoveries.
- **Services** — somewhat cyclical (travel, restaurants are discretionary; telecom, health care, insurance are not).
- **Non-durables** (groceries, household products) — relatively stable.

## Housing sector

Small share of GDP but large swings. Drivers:
1. **Mortgage rates** — lower rates boost buying and construction.
2. **Housing costs relative to income** — activity can fall late in expansions when prices rise faster than incomes.
3. **Speculation** — rising prices attract buyers expecting more gains → overbuilding → price collapse (2007–08).
4. **Demographics** — share of 25–40-year-olds (household formation) and urbanization.

## External trade sector

- **Imports** rise with **domestic** GDP growth.
- **Exports** rise with **trading partners'** GDP growth.
- A **stronger domestic currency** makes exports dearer abroad and imports cheaper → exports fall, imports rise (and vice versa). Trade responds to **persistent** currency trends, not short-term swings. GDP effects are more direct and immediate than currency effects.

## Summary by phase

| Phase | GDP growth | Labor | Spending / investment | Inflation | Imports |
|---|---|---|---|---|---|
| Trough | turns positive | high unemployment, more overtime & temps | durables and housing may pick up | moderate or falling | — |
| Expansion | rising | unemployment falls, hiring speeds up | equipment & home construction up | may rise | rise |
| Peak | slowing | hiring slows | spending and investment grow more slowly | rising | — |
| Contraction | negative | hours cut, unemployment up | consumption, construction, investment down | falls with a lag | fall |

## Economic indicators

- **Leading** — turn **before** the cycle's peaks and troughs.
- **Coincident** — turn **at about the same time**.
- **Lagging** — turn **after** the cycle has already turned.
`,
      recall: [
        'Four phases: expansion, peak, contraction, trough — characteristics of each',
        'Classical, growth and growth rate cycles; growth rate cycle turns earliest and is preferred',
        'Two quarters rule; cycles recur irregularly',
        'Credit cycles: loan availability and rates; amplify cycles, bubbles; longer than business cycles',
        'Inventory-sales ratio rises late in expansion, falls early in recovery',
        'Firms adjust hours before headcount; capital: use intensity, defer maintenance rather than sell',
        'Durables highly cyclical, services moderately, non-durables stable',
        'Housing: mortgage rates, cost vs income, speculation, demographics',
        'Imports follow domestic GDP; exports follow partners GDP; currency appreciation cuts exports, raises imports',
        'Leading, coincident, lagging indicators'
      ],
      cards: String.raw`
Name the four phases of the business cycle. :: Expansion, peak, contraction (recession), trough.
What happens to inflation as an expansion approaches its peak? :: It accelerates.
Typical state of employment at the start of a recovery? :: Unemployment is still high; hiring lags until the expansion is convincing (firms use overtime and temps first).
What is the classical cycle? :: The business cycle charted using the level of real GDP.
What is the growth cycle? :: Changes in the percentage gap between real GDP and its long-term trend (potential).
What is the growth rate cycle and why is it preferred? :: The cycle of annualized GDP growth rates relative to trend; it signals peaks and troughs earlier and is preferred by economists and practitioners.
Common rule of thumb for the start of a recession? :: Two consecutive quarters of declining real GDP.
Do business cycles occur at regular intervals? :: No — they recur, but their length (about 1 to 10+ years) and severity vary.
What is a credit cycle? :: Cyclical fluctuations in interest rates and the availability of credit.
How do credit cycles interact with business cycles? :: They can amplify them: loose credit in expansions can create asset bubbles; downturns coinciding with credit tightening tend to be deeper and longer.
Which sector correlates most with credit cycles? :: Construction / property (housing).
How does the inventory-sales ratio behave late in an expansion? :: It rises above normal as sales slow and unsold inventories build up.
How does the inventory-sales ratio behave early in an expansion? :: It falls below normal as accelerating sales draw down inventories.
Why might GDP look strong just before a downturn? :: Unplanned inventory accumulation is counted as output in GDP.
How do firms first adjust labor to a change in activity? :: By changing hours/overtime and output per worker; they hire or lay off only when the change looks durable.
How do firms reduce physical capacity in a contraction? :: By deferring maintenance and delaying replacement of equipment rather than selling it.
Rank durable goods, services and non-durables by cyclicality. :: Durables most cyclical, services moderately, non-durables least.
Four determinants of housing activity? :: Mortgage rates, housing costs relative to income, speculative activity, demographic factors.
What drives imports and exports over the cycle? :: Imports: domestic GDP growth; exports: trading partners' GDP growth; both: exchange-rate trends.
Effect of a domestic currency appreciation on trade? :: Exports fall and imports rise (over time, for persistent moves).
Define leading, coincident and lagging indicators. :: Leading turn before the cycle, coincident at the same time, lagging after.
why: Why do firms delay hiring early in a recovery? :: Hiring and firing are costly; they first make sure the recovery is durable by stretching current staff.
why: Why do rising house prices late in an expansion eventually reduce housing activity? :: Prices outpace incomes, making homes unaffordable; speculative overbuilding then leads to price declines.
`,
      mcq: String.raw`
!In the early part of an economic expansion, inventory-sales ratios are most likely to:
+ decrease below normal levels.
- increase above normal levels.
- remain at normal levels.
? Accelerating sales deplete inventories.

!The contraction phase of the business cycle is least likely accompanied by decreasing:
+ unemployment.
- inflation pressure.
- economic output.
? Unemployment rises in a contraction.

Which sector most likely correlates strongly and positively with credit cycles?
+ Construction.
- Consumer non-durables.
- Health care services.
? Construction and property purchases depend on credit availability and rates.

An indicator whose turning points tend to occur after those of the business cycle is a:
+ lagging indicator.
- leading indicator.
- coincident indicator.
? Lagging = turns after.

When they recognize the beginning of a recession, companies are most likely to adjust their stock of physical capital by:
+ not performing maintenance and delaying equipment replacement.
- selling plant and equipment immediately.
- increasing investment.
? Capacity shrinks through aging rather than sales.

Which type of consumer spending is most sensitive to the business cycle?
+ Durable goods.
- Non-durable goods.
- Services such as insurance.
? High-value purchases are postponed in downturns.

Which measure of the business cycle tends to show peaks and troughs earliest?
+ The growth rate cycle.
- The classical cycle.
- The growth cycle.
? Changes in growth rates turn before levels.

A sustained appreciation of the domestic currency most likely:
+ decreases exports and increases imports.
- increases exports and decreases imports.
- has no effect on trade volumes.
? Domestic goods become more expensive abroad; foreign goods cheaper at home.
`
    }
  ]
});
