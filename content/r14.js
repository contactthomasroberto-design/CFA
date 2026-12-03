CFA.reading({
  n: 14, topic: 'econ', title: 'Fiscal Policy',
  modules: [
    {
      id: '14.1', title: 'Fiscal Policy Objectives', pages: [168, 169],
      los: [
        '**14.a** Compare monetary and fiscal policy.',
        '**14.b** Describe the roles and objectives of fiscal policy, and arguments about whether the size of the national debt relative to GDP matters.'
      ],
      notes: String.raw`
## Fiscal vs monetary policy

- **Fiscal policy** — the **government's** use of **spending and taxation** to influence economic activity.
  - Balanced budget: tax revenue = spending. Surplus: revenue > spending. Deficit: spending > revenue.
  - A larger deficit (or smaller surplus) is **expansionary**; a smaller deficit (or larger surplus) is **contractionary**.
- **Monetary policy** — the **central bank's** actions on the **quantity of money and credit**. Expansionary = accommodative = easy; contractionary = restrictive = tight.

Both aim at **stable prices and positive growth**. Fiscal policy can also **redistribute** income and wealth (monetary policy does not aim to).

## Objectives of fiscal policy

1. Influence the level of economic activity and **aggregate demand**.
2. **Redistribute** income and wealth.
3. **Allocate resources** among sectors and economic agents.

Lower taxes / higher spending → bigger deficit, more demand, growth and jobs (used in recessions). Higher taxes / lower spending → the reverse (used when inflation is too high).

**Schools of thought**
- **Keynesians**: fiscal policy can strongly affect output when the economy is **below full employment**.
- **Monetarists**: fiscal stimulus has only **temporary** effects; monetary policy should target inflation over time, not be used to fine-tune the cycle.

**Discretionary policy vs automatic stabilizers**
- **Discretionary**: deliberate decisions to change spending or taxes.
- **Automatic stabilizers**: built-in features that react to the cycle without new decisions — in a recession, tax receipts fall and unemployment benefits rise (deficit grows → expansionary); in a boom, the reverse (contractionary).

## Does the size of the national debt matter?

**Debt ratio** = government debt / GDP. Tax revenues grow with GDP, so:
- real interest rate on debt **>** real GDP growth → debt ratio **rises** over time (at constant tax rates);
- real interest rate **<** real growth → debt ratio **falls**.

Arguments **for** worrying about deficits:
- Higher future **taxes** → weaker incentives to work and start businesses → lower long-term growth.
- Markets may **refuse to refinance** → default (foreign-currency debt) or money printing → **inflation** (local-currency debt).
- **Crowding out**: government borrowing pushes up interest rates, so private firms borrow and invest less, partly cancelling the stimulus.

Arguments **against** worrying:
- Debt held mainly by **domestic** citizens → the problem is overstated (owed to ourselves).
- Debt that finances **productive capital investment** generates the growth to repay it.
- Deficits may force useful **tax reform**.
- **Ricardian equivalence**: if households save more today to pay the future taxes, deficits have no effect on demand.
- **Below full employment**, deficits do not divert capital from productive uses and can raise GDP and employment.
`,
      recall: [
        'Fiscal = government spending and taxes; monetary = central bank money and credit',
        'Bigger deficit expansionary, smaller deficit contractionary',
        'Both target price stability and growth; fiscal also redistributes',
        'Objectives: aggregate demand, redistribution, resource allocation',
        'Keynesians vs monetarists',
        'Discretionary policy vs automatic stabilizers (taxes, unemployment benefits)',
        'Debt ratio rises if real interest rate > real growth',
        'Concerns: higher future taxes, refinancing/inflation risk, crowding out',
        'Non-concerns: domestic holders, productive investment, tax reform, Ricardian equivalence, slack economy'
      ],
      cards: String.raw`
Define fiscal policy. :: A government's use of spending and taxation to influence economic activity.
Define monetary policy. :: The central bank's actions affecting the quantity of money and credit to influence economic activity.
Is an increase in the budget deficit expansionary or contractionary? :: Expansionary.
Common goals of fiscal and monetary policy? :: Stable prices and positive economic growth.
Which policy can be used to redistribute income and wealth? :: Fiscal policy.
Three objectives of fiscal policy? :: Influence economic activity/aggregate demand, redistribute income and wealth, allocate resources among sectors.
Keynesian view of fiscal policy? :: It can strongly affect output through aggregate demand when the economy is below full employment.
Monetarist view of fiscal policy? :: Its effects are only temporary; monetary policy should control inflation over time rather than fine-tune the cycle.
What are automatic stabilizers? :: Built-in fiscal features (tax receipts, unemployment benefits) that automatically become expansionary in recessions and contractionary in booms.
Difference between discretionary fiscal policy and automatic stabilizers? :: Discretionary requires deliberate government decisions; stabilizers work automatically with the cycle.
When does the debt-to-GDP ratio rise over time (constant tax rates)? :: When the real interest rate on the debt exceeds the real GDP growth rate.
What is the crowding-out effect? :: Government borrowing raises interest rates and reduces private borrowing and investment, weakening the fiscal stimulus.
List three arguments for being concerned about large deficits. :: Higher future taxes reduce incentives and growth; markets may refuse to refinance (default or money printing/inflation); crowding out.
List arguments against being concerned about large deficits. :: Debt held domestically; finances productive investment; may prompt tax reform; Ricardian equivalence; no crowding out below full employment.
What is Ricardian equivalence? :: Households increase saving today to pay the future taxes implied by a deficit, so the deficit has no effect on aggregate demand.
why: Why might printing money to repay local-currency debt be a problem? :: It increases the money supply faster than output, leading to higher inflation.
why: Why do deficits matter less when the economy has slack? :: Idle resources mean government borrowing does not displace private investment, and the extra demand raises output rather than prices.
`,
      mcq: String.raw`
!Both monetary and fiscal policy are used to:
+ achieve economic targets such as price stability and growth.
- balance the government budget.
- redistribute income and wealth.
? Redistribution is a fiscal objective only; balancing the budget is not a monetary goal.

!Roles and objectives of fiscal policy most likely include:
+ influencing aggregate demand through taxation and spending.
- controlling the money supply.
- setting the policy interest rate.
? Money supply and interest rates are monetary policy tools.

The debt-to-GDP ratio will tend to rise over time, at constant tax rates, if:
+ the real interest rate on government debt exceeds real GDP growth.
- real GDP growth exceeds the real interest rate.
- the debt is held mostly by domestic citizens.
? Interest compounds faster than the tax base grows.

Which is an argument against being concerned with a large fiscal deficit?
+ The borrowing finances productive capital investment.
- Higher future taxes will reduce work incentives.
- Government borrowing will crowd out private investment.
? Productive investment can generate the returns to repay the debt.

During a recession, tax receipts fall and unemployment payments rise without any new legislation. This is an example of:
+ automatic stabilizers.
- discretionary fiscal policy.
- Ricardian equivalence.
? Built-in, cycle-dependent effects.

Government borrowing that raises interest rates and reduces private investment is called:
+ crowding out.
- Ricardian equivalence.
- the balanced budget multiplier.
? Public borrowing displaces private borrowing.
`
    },
    {
      id: '14.2', title: 'Fiscal Policy Tools and Implementation', pages: [170, 177],
      los: [
        '**14.c** Describe the tools of fiscal policy, with their advantages and disadvantages.',
        '**14.d** Explain the implementation of fiscal policy, its difficulties, and whether a policy is expansionary or contractionary.'
      ],
      notes: String.raw`
## Spending tools

- **Transfer payments** (entitlements) — redistribute: pensions/social security, unemployment benefits. **Not counted in GDP** (no good or service is bought).
- **Current spending** — routine purchases of goods and services.
- **Capital spending** — infrastructure (roads, bridges, schools, hospitals); meant to raise **future productivity**.

Justifications: public goods everyone benefits from (defense), infrastructure for growth, direct support of demand and employment, a minimum standard of living, subsidies for high-risk R&D aligned with policy goals (e.g. green technology).

## Revenue tools

- **Direct taxes** — on income or wealth: income, payroll/national insurance, wealth, estate, corporate, capital gains taxes. Progressive income and wealth taxes also redistribute.
- **Indirect taxes** — on goods and services: sales tax, VAT, excise duties. Can discourage consumption of specific goods (alcohol, tobacco, gambling).

Desirable attributes of a tax system:
- **Simplicity** — easy to comply with and enforce.
- **Efficiency** — minimal distortion of market decisions; does not deter work.
- **Fairness** — **horizontal equality** (similar people pay similar taxes) and **vertical equality** (richer people pay more).
- **Sufficiency** — raises enough to fund spending.

## Advantages and disadvantages

Advantages:
- Indirect taxes can implement **social policies quickly** (e.g. a tobacco excise).
- They can also **raise revenue quickly and cheaply**.

Disadvantages:
- Direct taxes and transfer programs **take time** to change.
- Capital projects take long to implement — the economy may have recovered before they bite.

**Announcements** matter: a promised future tax rise can reduce consumption immediately.

Effectiveness on demand: **spending** has the strongest effect; **tax cuts** less (part is saved), and more effective if aimed at **low-income** households, who have a higher **marginal propensity to consume (MPC)**.

## The fiscal multiplier

Extra government spending becomes someone's income; after tax (rate t), a fraction MPC of the disposable part is spent, becoming someone else's income, and so on:

$$\text{Fiscal multiplier} = \frac{1}{1 - MPC(1-t)}$$

Own example: MPC = 0.9, t = 30% → 1/(1 − 0.63) = **2.70**. +100 of spending → up to **+270** of aggregate demand.
- Higher MPC → larger multiplier; higher tax rate → smaller multiplier.

**Taxes have a multiplier too.** A tax increase of T first cuts consumption by T × MPC, then the multiplier applies: ΔAD = −T × MPC × multiplier.

**Balanced budget multiplier is positive.** Same example: +100 spending (+270) and +100 taxes (−100 × 0.9 × 2.70 = −243) → net **+27**. To neutralize the spending completely, taxes must rise by 100/MPC = 111.1.

## Ricardian equivalence (again)

If taxpayers save exactly enough today to pay the future taxes that service and repay the new debt, a deficit has **no effect** on aggregate demand. If they underestimate their future liability, fiscal policy does affect demand. Whether it holds is an open empirical question.

## Implementation problems

Discretionary policy should be expansionary below full employment (raise spending or cut taxes) and contractionary in inflationary booms. But:

**Three lags**
1. **Recognition lag** — time to realize there is a problem (complex economy, data delays).
2. **Action lag** — time for the political process to debate, vote and enact.
3. **Impact lag** — time for firms and households to react and for multiplier effects to work.

Lags can make policy **pro-cyclical**: stimulus may arrive when the private sector is already recovering. More frequent data reduce the recognition lag.

**Other difficulties**
- **Misreading statistics** — full employment cannot be measured precisely; stimulus at full capacity only raises inflation.
- **Crowding out** of private investment through higher interest rates.
- **Supply shortages** — if output is constrained by labor or resources, not demand, stimulus fails and fuels inflation.
- **Limits to deficits** — if markets judge debt too high, financing gets costly and can worsen the situation.
- **Multiple targets** — with high unemployment *and* high inflation, fiscal policy cannot fix both.

## Expansionary or contractionary?

Look at the **change** in the budget balance: deficit up (surplus down) → expansionary; deficit down (surplus up) → contractionary. Exam shortcut: higher taxes = contractionary; higher spending = expansionary.

But a recession alone enlarges the deficit (automatic stabilizers). To judge **intentional** policy, use the **structural (cyclically adjusted) budget deficit**: the deficit that current policies would produce **at full employment**.
`,
      formulas: String.raw`
$$\text{Fiscal multiplier} = \frac{1}{1 - MPC(1-t)}$$
$$\Delta AD_{\text{spending}} = \Delta G \times \text{multiplier} \qquad \Delta AD_{\text{tax}} = -\Delta T \times MPC \times \text{multiplier}$$`,
      recall: [
        'Spending tools: transfer payments (not in GDP), current spending, capital spending',
        'Revenue tools: direct taxes (income, wealth) and indirect taxes (sales, VAT, excise)',
        'Good tax: simplicity, efficiency, fairness (horizontal and vertical equality), sufficiency',
        'Advantages: indirect taxes fast for social policy and revenue; disadvantages: direct taxes, transfers and capital spending slow',
        'Spending more effective than tax cuts; tax cuts for low incomes (high MPC) more effective',
        'Multiplier = 1/[1 − MPC(1 − t)]; up with MPC, down with t',
        'Balanced budget multiplier positive; tax effect = ΔT × MPC × multiplier',
        'Ricardian equivalence',
        'Lags: recognition, action, impact',
        'Problems: misreading data, crowding out, supply constraints, deficit limits, multiple targets',
        'Judge stance by change in deficit; use structural (cyclically adjusted) deficit'
      ],
      cards: String.raw`
Three types of government spending tools? :: Transfer payments, current spending, capital spending.
Are transfer payments included in GDP? :: No — they redistribute income without purchasing goods or services.
Purpose of capital spending? :: Infrastructure investment meant to raise future productivity.
Difference between direct and indirect taxes? :: Direct taxes fall on income or wealth; indirect taxes fall on goods and services (sales, VAT, excise).
Four desirable attributes of tax policy? :: Simplicity, efficiency, fairness, sufficiency.
Horizontal vs vertical equality in taxation? :: Horizontal: people in similar situations pay similar taxes. Vertical: richer people pay more.
Main advantage of indirect taxes as a fiscal tool? :: They can be implemented quickly, for social policy or to raise revenue at low cost.
Main disadvantage of direct taxes, transfers and capital spending as tools? :: They take a long time to implement or to have an effect.
Which is more effective at raising aggregate demand: spending or tax cuts? :: Government spending (part of a tax cut is saved).
Why are tax cuts for low-income households more effective? :: They have a higher marginal propensity to consume.
Fiscal multiplier formula? :: $1/[1 - MPC(1 - t)]$
MPC = 0.8, t = 25%. Fiscal multiplier? :: 1/[1 − 0.8 × 0.75] = 2.5.
How do MPC and the tax rate affect the multiplier? :: Higher MPC raises it; a higher tax rate lowers it.
Effect on aggregate demand of a tax increase ΔT? :: −ΔT × MPC × multiplier.
Is the balanced budget multiplier positive, negative or zero? :: Positive — the spending multiplier exceeds the tax multiplier.
To exactly offset +100 of spending, how much must taxes rise? :: 100 / MPC.
Name the three fiscal policy lags. :: Recognition lag, action lag, impact lag.
Which lag does more frequent publication of economic statistics reduce? :: The recognition lag.
Why might stimulus fail when output is limited by labor shortages? :: The constraint is on supply, not demand, so extra demand mainly raises inflation.
Why can't fiscal policy address high unemployment and high inflation at once? :: The two targets call for opposite policies (multiple targets problem).
How do you judge whether fiscal policy is expansionary or contractionary? :: By the change in the budget balance: rising deficit = expansionary; falling deficit = contractionary.
What is the structural (cyclically adjusted) budget deficit? :: The deficit that current policies would produce if the economy were at full employment.
why: Why can't the current deficit alone reveal the government's policy stance? :: Recessions automatically widen deficits (lower taxes, higher transfers) without any policy decision.
why: Why do lags risk making fiscal policy pro-cyclical? :: By the time stimulus takes effect, the economy may already be recovering, adding demand when it is no longer needed.
`,
      mcq: String.raw`
!A government launches a 10 billion farm subsidy program and raises taxes by 10 billion over the same period. The effect on aggregate demand is most likely:
+ an increase, because the spending multiplier exceeds the tax multiplier.
- zero, because the budget is unchanged.
- a decrease, because taxes reduce consumption.
? Balanced budget multiplier is positive.

!A government cuts spending by 50 million. Tax rate 30%, MPC 80%. The change in aggregate demand is closest to:
- −50 million.
+ −114 million.
- −250 million.
? Multiplier = 1/[1 − 0.8 × 0.7] = 2.27 → −50 × 2.27 = −113.6 million.

The size of a national debt is most likely to be a concern if:
+ the real interest rate on the debt exceeds real GDP growth.
- the debt is held mainly by domestic citizens.
- the debt finances productive infrastructure.
? The debt ratio then grows over time.

A government plans to publish economic statistics weekly instead of quarterly to shorten its:
+ recognition lag.
- action lag.
- impact lag.
? Faster data → faster recognition of the problem.

Fiscal policy is most likely expansionary if tax rates:
+ decrease and the budget deficit increases.
- increase and the budget deficit decreases.
- increase and the budget surplus increases.
? Lower taxes and a larger deficit add to demand.

MPC = 0.9 and the tax rate is 30%. The fiscal multiplier is closest to:
+ 2.70.
- 10.00.
- 1.43.
? 1/[1 − 0.9 × 0.7] = 1/0.37 = 2.70.

Which attribute of tax policy is described as "richer people should pay more"?
+ Vertical equality.
- Horizontal equality.
- Efficiency.
? Horizontal equality = similar people pay similar taxes.

The best measure of a government's discretionary fiscal stance is the:
+ structural (cyclically adjusted) budget deficit.
- actual current deficit.
- debt-to-GDP ratio.
? It removes the automatic effect of the cycle.
`,
      gens: ['fiscmult']
    }
  ]
});
