CFA.reading({
  n: 25, topic: 'corp', title: 'Capital Structure',
  modules: [
    {
      id: '25.1', title: 'Weighted-Average Cost of Capital', pages: [268, 270],
      los: [
        '**25.a** Calculate and interpret the weighted-average cost of capital (WACC).',
        '**25.b** Explain factors affecting capital structure and the WACC.'
      ],
      notes: String.raw`
## WACC

A blended rate for the firm's sources of capital:

$$WACC = w_d\,r_d\,(1 - t) + w_e\,r_e$$

- Debt is cheaper than equity (priority of claims), and interest is **tax-deductible** in most jurisdictions → use the **after-tax** cost of debt.
- Weights: **target** weights (often estimated from book values) or **market-value** weights (best for the current opportunity cost of capital).

Own example: 40% debt at 5%, tax 25%, equity 60% at 10% → 0.4 × 5% × 0.75 + 0.6 × 10% = 1.5% + 6% = **7.5%**.

## What determines capital structure?

Firms typically aim for the mix that **minimizes WACC**, and match the duration of financing to the life of their assets. The key question is the capacity to **service debt**.

**Internal factors**: business/industry characteristics, life-cycle stage, existing debt, corporate tax rate.
**External factors**: market and business-cycle conditions, regulation, industry norms.

Company characteristics that support **more** debt:
- growing or stable **revenue**;
- growing, **predictable cash flow**;
- **low business risk** (operating and demand risk);
- plenty of **liquid, tangible** assets to pledge as collateral;
- cheap, **available** debt financing.

Hence, other things equal, more debt capacity for:
- **non-cyclical** vs cyclical industries;
- **low operating leverage** (low fixed costs relative to total costs);
- **subscription** vs pay-per-use revenue models;
- firms that **own** their productive assets (vs franchise models using others' assets) — tangible, liquid, **fungible** assets make good collateral; intangibles less so.

High existing debt or volatile earnings reduce the ability to borrow more. Analysts use **leverage** ratios (debt/equity, debt/operating profit) and **coverage** ratios (interest coverage = EBIT / interest).

## Life-cycle stages

| Stage | Profile | Financing |
|---|---|---|
| **Start-up** | low or negative earnings and cash flows, high business risk, few assets to pledge | almost **only equity**; sometimes **convertible debt** (cheaper, no immediate dilution) or **leasing** |
| **Growth** | rising revenue and cash flow, somewhat lower risk | some debt, often **secured** by fixed assets or receivables; conservative use |
| **Mature** | slowing growth, low risk, large stable cash flows | debt widely available at low cost, including **unsecured** |

## Top-down (macro) factors

Inflation, real GDP growth, monetary policy and exchange rates move **benchmark rates** (e.g. Treasury yields) and **credit spreads**. In downturns, spreads widen — especially for cyclical issuers. Some sectors benefit from the environment (e.g. oil producers' spreads narrow when oil prices rise).
`,
      formulas: String.raw`
$$WACC = w_d\,r_d(1-t) + w_e\,r_e$$
$$\text{interest coverage} = \frac{EBIT}{\text{interest expense}}$$`,
      recall: [
        'WACC = wd × rd × (1 − t) + we × re; after-tax cost of debt because interest is deductible',
        'Target vs market-value weights',
        'Firms target a structure minimizing WACC and match financing to asset life',
        'Internal (business, life cycle, existing debt, tax) and external (markets, cycle, regulation, norms) factors',
        'More debt capacity: stable/predictable revenue and cash flow, low business risk, liquid tangible collateral, cheap debt',
        'Non-cyclical, low operating leverage, subscription models, owned assets support more debt',
        'Leverage and coverage ratios',
        'Start-up: equity (convertibles, leasing); growth: secured debt; mature: cheap unsecured debt',
        'Top-down: inflation, GDP, monetary policy, FX → benchmark rates and spreads; spreads widen in downturns'
      ],
      cards: String.raw`
WACC formula? :: $WACC = w_d r_d (1-t) + w_e r_e$
Why is the cost of debt taken after tax in the WACC? :: Interest expense is tax-deductible in most jurisdictions.
Why is the cost of debt lower than the cost of equity? :: Debt has priority over equity, so it is less risky.
Debt 60% at 6%, tax 15%, equity 40% at 12%. WACC? :: 0.6 × 6% × 0.85 + 0.4 × 12% = 3.06% + 4.8% = 7.86%.
Which weights best reflect the current opportunity cost of capital? :: Market-value weights.
What capital structure do firms typically target? :: One that minimizes WACC (maximizing firm value).
Internal factors affecting capital structure? :: Business/industry characteristics, life-cycle stage, existing debt level, corporate tax rate.
External factors affecting capital structure? :: Market and business-cycle conditions, regulation, industry norms.
Company characteristics that support a higher proportion of debt? :: Stable/growing revenue, predictable cash flow, low business risk, liquid tangible assets as collateral, cheap available debt.
Which supports more debt: a cyclical or a non-cyclical firm? :: A non-cyclical firm.
Which supports more debt: high or low operating leverage? :: Low operating leverage (low fixed costs).
Which supports more debt: subscription or pay-per-use revenue? :: Subscription-based revenue.
Why do lenders prefer tangible, liquid, fungible assets as collateral? :: They can be sold quickly for cash without large loss of value.
How is interest coverage computed? :: EBIT / interest expense.
How are start-up firms typically financed? :: Almost entirely with equity (sometimes convertible debt or leasing).
How are growth-stage firms typically financed? :: Some debt, often secured by fixed assets or receivables.
How are mature firms typically financed? :: Significant debt, including unsecured debt, at relatively low cost.
Why might a fast-growing start-up issue convertible debt? :: It is cheaper than straight debt and avoids immediate dilution of shareholders.
Top-down factors affecting the cost of capital? :: Inflation, real GDP growth, monetary policy, exchange rates (via benchmark rates and credit spreads).
What happens to credit spreads in a downturn? :: They widen, especially for cyclical issuers.
why: Why can a utility carry much more debt than a biotech start-up? :: Its revenues and cash flows are stable and predictable and it owns large tangible assets, while the start-up has uncertain cash flows and little collateral.
why: Why do subscription businesses support more debt? :: Recurring revenue makes cash flows predictable, increasing confidence in debt service.
`,
      mcq: String.raw`
!A company is 60% debt at 6% and 40% equity at 12%; tax rate 15%. Its WACC is closest to:
- 8.40%.
+ 7.86%.
- 7.20%.
? 0.6 × 6 × 0.85 + 0.4 × 12 = 3.06 + 4.80.

!A company is most likely to be financed only by equity during its:
+ start-up stage.
- growth stage.
- mature stage.
? Little cash flow and few assets to pledge.

Other things equal, which company can support the highest proportion of debt?
+ A subscription software firm with low fixed costs in a non-cyclical market.
- A pay-per-use firm in a cyclical industry.
- A firm with high operating leverage and volatile sales.
? Predictable cash flows and low business risk increase debt capacity.

Which asset is likely to be viewed as the best collateral by lenders?
+ Liquid, fungible tangible assets such as standard trucks.
- Internally developed brand names.
- Franchise rights held by a franchisee.
? Tangible, liquid, fungible assets keep their value when sold.

40% debt at 5%, 60% equity at 10%, tax rate 25%. WACC is:
+ 7.5%.
- 8.0%.
- 6.9%.
? 0.4 × 5 × 0.75 + 0.6 × 10 = 1.5 + 6.0.

During a recession, credit spreads on corporate bonds most likely:
+ widen, especially for cyclical issuers.
- narrow for all issuers.
- remain unchanged.
? Lenders demand more compensation for higher default risk.
`,
      gens: ['wacc', 'capm']
    },
    {
      id: '25.2', title: 'Capital Structure Theories', pages: [271, 280],
      los: [
        '**25.c** Explain the Modigliani–Miller propositions regarding capital structure.',
        '**25.d** Describe optimal and target capital structures.'
      ],
      notes: String.raw`
## MM Proposition I (no taxes): capital structure is irrelevant

Assumptions: perfectly competitive markets (no transaction costs, taxes or bankruptcy costs); homogeneous expectations; riskless borrowing and lending; no agency costs; investment decisions independent of financing (operating income unaffected by financing).

**Conclusion**: firm value does not depend on how it is financed — the size of the **pie** does not depend on how it is sliced. $V_L = V_U$.

Intuition: EBIT goes to the capital providers. Someone owning all the debt and all the equity of a levered firm receives all its EBIT — exactly like owning an unlevered firm. So both must be worth the same.

## MM Proposition II (no taxes): cost of equity rises with leverage

Debtholders are paid first, so their claim is safer (cheaper). The more debt, the riskier the residual flows to equity → the **cost of equity rises linearly** with D/E:

$$r_e = r_0 + (r_0 - r_d)\frac{D}{E}$$

($r_0$ = cost of capital of the all-equity firm.) The benefit of using more cheap debt is **exactly offset** by the higher cost of equity → **WACC unchanged**, consistent with MM I. Own example: $r_0$ = 10%, $r_d$ = 5%, D/E = 0.5 → $r_e$ = 12.5%; WACC stays 10%.

## MM with taxes: 100% debt

Interest is tax-deductible, dividends are not → debt creates a **tax shield** worth $tD$:

$$V_L = V_U + tD \qquad r_e = r_0 + (r_0 - r_d)(1 - t)\frac{D}{E}$$

The government takes a smaller slice of the pie when more debt is used. Cost of equity still rises with leverage, but more slowly; **WACC falls** as leverage rises → value maximized and WACC minimized at **100% debt**. Same example with t = 25%: $r_e$ = 10 + 5 × 0.75 × 0.5 = 11.875%.

Real firms do not use 100% debt. MM pointed to differences in investors' personal tax rates on interest vs dividends; current theory points to the **costs of financial distress**.

## Costs of financial distress

Expected cost = cost if distress occurs × probability of distress.
- **Direct costs**: legal and administrative fees of bankruptcy.
- **Indirect costs**: forgone investments; loss of trust of customers, suppliers, creditors and employees; **agency costs of debt** (manager–creditor conflicts in distress).
- **Probability** rises with operating and financial leverage, and with poor management and weak governance.

## Static trade-off theory: the optimal capital structure

Balance the **tax shield** against **expected costs of financial distress**:

$$V_L = V_U + tD - PV(\text{costs of financial distress})$$

As debt rises, value first increases (WACC falls); beyond some point, the extra expected distress costs exceed the extra tax savings and value declines. The **optimal capital structure** is where **WACC is minimized and firm value is maximized** — it depends on business risk, tax rate, governance, industry, etc.

Summary:
- MM no taxes → structure irrelevant (WACC and value constant).
- MM with taxes → 100% debt optimal.
- Static trade-off → an interior optimum.

## Target capital structure

The mix (market-value weights of debt, preferred and equity) a firm aims for **on average over time** — management's view of the optimum plus other factors. Analysts should use **target** weights in the WACC. If management does not disclose them, estimate them from:
1. the **current** market-value structure;
2. the **trend** in the structure;
3. **industry average** weights.

Managers often think in **book values**: short-term market swings don't change appropriate debt levels; their focus is deploying capital in projects; **rating agencies** use book values.

The actual structure **fluctuates around** the target: equity market swings, opportunistic issuance (e.g. selling shares after a price run-up), and the lumpy size of capital raises.

## Asymmetric information, signaling and pecking order

Managers know more than investors. Costs of asymmetric information are higher for firms with complex products or opaque accounts, raising required returns on both debt and equity. Investors read financing choices as **signals**:
- **Debt** (committing to fixed payments) → positive signal: management is confident.
- **New equity** → negative signal: management may think the stock is overvalued.
The cost of asymmetric information rises with the share of equity.

**Pecking order theory**: managers choose the financing that sends the least negative signal → **internal funds (retained earnings) first, then debt, external equity last**. The capital structure is just the **by-product** of individual financing decisions.

## Agency costs of equity

Conflicts between managers and owners (excess pay, too much or too little risk). **Net agency costs of equity**:
1. **Monitoring costs** — supervising managers: reporting to shareholders, board fees (lower with strong governance).
2. **Bonding costs** — managers assuring shareholders they act in their interest: performance-guarantee insurance, non-compete agreements.
3. **Residual losses** — remaining losses, since monitoring and bonding are never perfect.

**Free cash flow hypothesis**: debt **disciplines** managers by reducing the free cash flow they could waste → more leverage reduces agency costs of equity.
`,
      formulas: String.raw`
$$\text{MM I (no tax): } V_L = V_U \qquad \text{MM II: } r_e = r_0 + (r_0 - r_d)\frac{D}{E}$$
$$\text{With taxes: } V_L = V_U + tD \qquad r_e = r_0 + (r_0 - r_d)(1-t)\frac{D}{E}$$
$$\text{Static trade-off: } V_L = V_U + tD - PV(\text{financial distress costs})$$`,
      recall: [
        'MM assumptions: perfect markets (no taxes, transaction or bankruptcy costs), homogeneous expectations, riskless borrowing/lending, no agency costs, investment independent of financing',
        'MM I no tax: VL = VU (pie analogy)',
        'MM II no tax: re = r0 + (r0 − rd)D/E; WACC constant',
        'With taxes: VL = VU + tD; re = r0 + (r0 − rd)(1 − t)D/E; WACC falls; 100% debt optimal',
        'Costs of financial distress: direct, indirect (incl. agency costs of debt); probability rises with leverage, poor management/governance',
        'Static trade-off: VL = VU + tD − PV(distress costs); optimum minimizes WACC, maximizes value',
        'Target structure: use in WACC; estimate via current market weights, trend, industry average; managers use book values; actual fluctuates around target',
        'Asymmetric information: debt = positive signal, equity issue = negative; pecking order: internal → debt → external equity',
        'Agency costs of equity: monitoring, bonding, residual loss; free cash flow hypothesis: debt reduces agency costs'
      ],
      cards: String.raw`
List the assumptions behind MM's propositions. :: Perfectly competitive markets (no taxes, transaction or bankruptcy costs), homogeneous expectations, riskless borrowing and lending, no agency costs, investment decisions independent of financing.
State MM Proposition I without taxes. :: Firm value is unaffected by capital structure: $V_L = V_U$.
Explain the pie analogy of MM I. :: The size of the pie (firm value) does not depend on how it is sliced between debt and equity.
State MM Proposition II without taxes. :: The cost of equity rises linearly with D/E, $r_e = r_0 + (r_0 - r_d)D/E$, so WACC is unchanged.
r0 = 10%, rd = 5%, D/E = 0.5, no taxes. Cost of equity? :: 10% + 5% × 0.5 = 12.5%.
What happens to WACC as leverage rises under MM without taxes? :: It stays constant.
Value of a levered firm under MM with taxes? :: $V_L = V_U + tD$ (plus the value of the debt tax shield).
Cost of equity under MM with taxes? :: $r_e = r_0 + (r_0 - r_d)(1-t)D/E$
Optimal capital structure under MM with taxes (no distress costs)? :: 100% debt (WACC minimized, value maximized).
Direct costs of financial distress? :: Legal and administrative costs of bankruptcy.
Indirect costs of financial distress? :: Forgone investments, loss of trust of customers/suppliers/creditors/employees, agency costs of debt.
What increases the probability of financial distress? :: Higher operating and financial leverage, poor management, weak corporate governance.
State the static trade-off theory. :: Optimal debt balances the tax shield against expected costs of financial distress: $V_L = V_U + tD - PV(\text{distress costs})$.
Where is the optimal capital structure? :: Where WACC is minimized and firm value is maximized.
What is a target capital structure? :: The mix of debt and equity a firm seeks to maintain on average over time to maximize value.
Which weights should analysts use in WACC? :: Target capital structure weights (market-value based).
Three ways to estimate an undisclosed target structure? :: Current market-value structure, its trend, industry-average weights.
Why do managers often focus on book values of capital? :: Short-term market swings don't change debt capacity, they focus on deploying capital, and rating agencies use book values.
Why does the actual capital structure deviate from target? :: Market value fluctuations (especially equity), opportunistic financing, and lumpy capital raises.
What signal does issuing debt send? :: Positive — management is confident it can meet fixed payments.
What signal does issuing new equity send? :: Negative — managers may believe the stock is overvalued.
State the pecking order theory. :: Managers prefer financing with the least negative signal: internal funds first, then debt, external equity last; capital structure is a by-product.
Three components of net agency costs of equity? :: Monitoring costs, bonding costs, residual losses.
Examples of bonding costs? :: Insurance premiums guaranteeing performance, implicit costs of non-compete agreements.
What is the free cash flow hypothesis? :: Debt reduces free cash flow available to managers, disciplining spending and reducing agency costs of equity.
why: Why doesn't cheap debt reduce WACC under MM without taxes? :: Each increase in debt raises equity's risk and cost exactly enough to offset the saving.
why: Why don't firms finance themselves 100% with debt in practice? :: Expected costs of financial distress rise with leverage and eventually exceed the tax-shield benefits.
`,
      mcq: String.raw`
!A company's optimal capital structure:
+ minimizes its WACC and maximizes firm value.
- maximizes its earnings per share.
- uses 100% equity.
? Value is maximized where WACC is lowest.

!Which statement about MM Proposition II without taxes is most accurate?
+ The cost of equity rises as debt increases, leaving WACC unchanged.
- WACC falls as the proportion of debt rises.
- The cost of debt rises linearly with leverage.
? Cheaper debt is exactly offset by more expensive equity.

To determine their target capital structures in practice, firms are least likely to:
+ precisely calculate the point where tax savings equal expected financial distress costs.
- use book values of debt, as rating agencies do.
- match debt maturities to the lives of their assets.
? The theoretical optimum cannot be computed precisely in practice.

The pecking order theory:
+ ranks internal funds first, then debt, and new external equity last.
- ranks new equity first because it is the safest.
- states that the capital structure is set to minimize WACC.
? Choices follow the least negative signal; structure is a by-product.

Unlevered value 1,000; the firm issues 400 of debt to repurchase shares; tax rate 25%. Under MM with taxes, the levered firm value is:
+ 1,100.
- 1,000.
- 1,400.
? V_L = V_U + tD = 1,000 + 100.

r0 = 10%, rd = 5%, D/E = 0.5, tax rate 25%. Under MM with taxes, the cost of equity is:
+ 11.875%.
- 12.5%.
- 10.0%.
? 10 + 5 × 0.75 × 0.5.

According to the free cash flow hypothesis, higher leverage:
+ reduces the agency costs of equity.
- increases the agency costs of equity.
- has no effect on agency costs.
? Debt payments leave managers less cash to misuse.

Under the static trade-off theory, as leverage rises from zero, firm value:
+ first increases, then decreases.
- increases continuously.
- remains constant.
? Tax benefits dominate at first, then distress costs.
`,
      gens: ['mm1', 'mm2']
    }
  ]
});
