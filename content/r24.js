CFA.reading({
  n: 24, topic: 'corp', title: 'Capital Investments and Capital Allocation',
  modules: [
    {
      id: '24.1', title: 'Capital Investments and Project Measures', pages: [256, 261],
      los: [
        '**24.a** Describe types of capital investments.',
        '**24.b** Describe the capital allocation process; calculate NPV, IRR and ROIC, and contrast their use.'
      ],
      notes: String.raw`
## Four types of capital investment

1. **Going concern projects** — maintain the business or cut costs. Maintenance needs little analysis (should operations continue, and with the same processes?); efficiency projects ask e.g. whether to replace obsolete-but-usable equipment. Firms often **match-fund** (financing with a source whose life matches the project's). Annual **depreciation** is a common proxy for the investment needed to keep going.
2. **Regulatory / compliance projects** — required by a government agency or insurer (safety, environment); generate little or no revenue; the question is the cheapest way to comply.
3. **Expansion projects** — grow the business (new markets, new products in the same market); need detailed forecasts of demand, revenues and costs.
4. **Other projects** — outside existing lines of business, start-up-like ventures or acquisitions in a new industry; high uncertainty and risk of **overpaying**.

## The capital allocation process

Capital allocation = identifying and evaluating projects whose cash flows extend beyond one year. Arguably the financial manager's most important job: big, long-lived commitments shape the firm's future; the same principles apply to working capital and M&A; good choices maximize shareholder value.

1. **Idea generation** — the most important step; ideas from senior management, divisions, employees, outsiders.
2. **Analyzing proposals** — forecast each project's cash flows to judge profitability.
3. **Firm-wide capital budget** — prioritize by timing of cash flows, available resources and **strategy**; individually attractive projects may not fit.
4. **Monitoring and post-audit** — compare actual to forecast results, explain gaps, find **systematic forecasting errors** and improve operations.

## Net present value (NPV)

$$NPV = CF_0 + \sum_{t=1}^{n}\frac{CF_t}{(1+r)^t}$$

Expected incremental after-tax cash flows discounted at the cost of capital (adjusted for the project's risk). NPV > 0 → adds to shareholder wealth → **accept** (independent projects); NPV < 0 → reject.

Own example: outlay 1,000; inflows 400, 450, 500 in years 1–3; r = 10%.
PV = 363.64 + 371.90 + 375.66 = 1,111.19 → **NPV = +111.19** → accept.
BA II Plus: [CF] CF0 −1000, C01 400, C02 450, C03 500, [NPV] I = 10, ↓ [CPT].

## Internal rate of return (IRR)

The discount rate that makes NPV = 0 (PV of inflows = PV of outflows).
- **Rule**: accept if IRR > required return (the **hurdle rate**, usually the cost of capital adjusted for project risk).
- Same example: IRR ≈ **15.98%** > 10% → accept. ([IRR] [CPT].)

**Conventional** cash flows change sign once (outflows then inflows). **Unconventional** patterns — more than one sign change (e.g. a decommissioning cost at the end) or irregular intervals — are best handled in a spreadsheet.

## NPV vs IRR

- **NPV** — direct measure of the value added to the firm (in theory, a proportionate rise in the share price). Assumes interim cash flows are **reinvested at the required return** — more realistic.
- **IRR** — a percentage return per unit invested, showing the **margin of safety**: how far the actual return can fall before NPV turns negative.
- IRR drawbacks: assumes reinvestment **at the IRR**; projects with several sign changes can have **multiple IRRs**.

## Return on invested capital (ROIC)

$$ROIC = \frac{\text{after-tax operating profit}}{\text{average book value of invested capital}} = \underbrace{\frac{\text{after-tax op. profit}}{\text{sales}}}_{\text{after-tax operating margin}} \times \underbrace{\frac{\text{sales}}{\text{invested capital}}}_{\text{capital turnover}}$$

- After-tax operating profit (NOPAT) = net income + after-tax interest expense: the return to **all** providers of capital.
- Invested capital = long-term debt + equity (excludes working capital).
- Raise ROIC by improving margin or turnover.
- **ROIC > required return** (blended cost of debt and equity) → the firm creates value over time.

Own example: after-tax operating profit 120, sales 1,200, average invested capital 1,000 → margin 10% × turnover 1.2 = **ROIC 12%**; versus a 9% cost of capital → value created.

Pros: based on published accounting data; covers the **whole firm**, which is what outside investors can buy (they cannot invest in single projects).
Cons: accounting differences hurt comparability; **backward-looking** and volatile; good projects can **mask** bad ones.
`,
      formulas: String.raw`
$$NPV = \sum_{t=0}^{n}\frac{CF_t}{(1+r)^t} \qquad 0 = \sum_{t=0}^{n}\frac{CF_t}{(1+IRR)^t}$$
$$ROIC = \frac{\text{NOPAT}}{\text{avg. invested capital}} = \frac{\text{NOPAT}}{\text{sales}}\times\frac{\text{sales}}{\text{invested capital}}$$`,
      recall: [
        'Project types: going concern (maintain / cut costs, match funding, depreciation proxy), regulatory/compliance, expansion, other',
        'Process: idea generation (most important), analysis, firm-wide budget, monitoring and post-audit',
        'NPV = PV of incremental after-tax cash flows at risk-adjusted cost of capital; accept if > 0',
        'IRR: rate where NPV = 0; accept if > hurdle rate',
        'Conventional vs unconventional cash flows; multiple IRRs',
        'NPV: direct value added, reinvestment at required return; IRR: % return and margin of safety, reinvestment at IRR',
        'ROIC = after-tax operating profit / average invested capital = after-tax margin × capital turnover',
        'ROIC > required return → value created; pros (public data, firm-wide) and cons (comparability, backward-looking, masking)'
      ],
      cards: String.raw`
Four types of capital investment? :: Going concern projects, regulatory/compliance projects, expansion projects, other projects.
What is a going concern project? :: A project to maintain the business or reduce costs, e.g. replacing obsolete equipment.
What is match funding? :: Financing a project with capital whose maturity matches the project's life.
What is commonly used to estimate the investment needed for going concern projects? :: Annual depreciation expense.
Characteristics of regulatory/compliance projects? :: Required by regulators or insurers (safety, environment); generate little or no revenue; evaluate the cheapest way to comply.
Why do "other" projects need detailed analysis? :: They are outside existing businesses, highly uncertain, and acquisitions risk overpaying.
Four steps of the capital allocation process? :: Idea generation, analyzing proposals, creating the firm-wide capital budget, monitoring and post-audit.
Most important step of capital allocation? :: Generating good project ideas.
Purpose of a post-audit? :: Compare actual to forecast results, explain differences, identify systematic forecasting errors and improve operations.
Definition of NPV? :: The sum of the present values of all expected incremental after-tax cash flows of a project, discounted at the risk-adjusted cost of capital.
NPV decision rule for independent projects? :: Accept if NPV > 0; reject if NPV < 0.
Definition of IRR? :: The discount rate that makes a project's NPV equal to zero.
IRR decision rule? :: Accept if IRR exceeds the required rate of return (hurdle rate).
What is a hurdle rate? :: The minimum IRR for acceptance: the cost of capital adjusted for the project's risk.
What is a conventional cash flow pattern? :: Only one sign change (outflows followed by inflows).
Outlay 5,000; inflows 3,000, 2,000, 2,000; r = 10%. NPV? :: −5,000 + 2,727.27 + 1,652.89 + 1,502.63 = 882.79.
Advantage of NPV over IRR? :: It measures the value added directly and assumes reinvestment at the more realistic required return.
Advantage of IRR? :: Expressed as a percentage return, it shows the margin of safety before a project becomes uneconomic.
Two disadvantages of IRR? :: Assumes reinvestment at the IRR; may give multiple IRRs with several sign changes.
Formula for ROIC? :: After-tax operating profit / average book value of invested capital.
How is after-tax operating profit computed for ROIC? :: Net income + after-tax interest expense.
Decompose ROIC into two ratios. :: After-tax operating margin × capital turnover (sales / invested capital).
When does a firm create value according to ROIC? :: When ROIC exceeds the required return (blended cost of capital).
Why is ROIC useful for outside investors? :: It uses public accounting data and measures the whole firm, which is what they can invest in.
Three concerns with ROIC? :: Accounting differences limit comparability; it is backward-looking and volatile; good projects can mask bad ones.
why: Why does a positive-NPV project raise the share price? :: It adds more present value of cash flows than it costs, increasing the value of the firm's equity.
why: Why is NPV's reinvestment assumption more realistic than IRR's? :: A firm can generally reinvest at its cost of capital, not at an unusually high project IRR.
`,
      mcq: String.raw`
!Which is most likely a going concern project?
+ Replacing an obsolete but still usable machine to reduce costs.
- Installing equipment required by a new environmental law.
- Launching a product in a new country.
? Maintenance and cost reduction = going concern.

!In the capital allocation process, a post-audit is used to:
+ improve forecasting by finding systematic errors and explaining deviations from forecasts.
- reject projects that have not yet started.
- generate new project ideas.
? It compares actual and projected results.

A copier costs 5,000 and produces cash flows of 3,000, 2,000 and 2,000 over three years. With a 10% required return, NPV is closest to:
+ 883.
- 2,000.
- 1,350.
? 2,727.27 + 1,652.89 + 1,502.63 − 5,000 = 882.79.

Outlay 1,000; inflows 400, 450 and 500; required return 10%. Which is correct?
+ NPV ≈ 111 and IRR ≈ 16%, so accept.
- NPV ≈ 350 and IRR ≈ 10%, so accept.
- NPV ≈ −111, so reject.
? PV of inflows 1,111.19; IRR 15.98%.

Which is a disadvantage of the IRR method?
+ It assumes cash flows are reinvested at the IRR.
- It does not consider the time value of money.
- It cannot be computed with a financial calculator.
? NPV assumes reinvestment at the required return.

After-tax operating profit is 120, sales 1,200 and average invested capital 1,000. ROIC is:
+ 12%.
- 10%.
- 120%.
? 120/1,000 = 10% margin × 1.2 turnover.

A firm's ROIC is consistently below its cost of capital. The firm is most likely:
+ destroying value.
- creating value.
- maximizing value.
? It earns less on capital than investors require.
`,
      gens: ['npv', 'irrp', 'roic']
    },
    {
      id: '24.2', title: 'Capital Allocation Principles and Real Options', pages: [262, 267],
      los: [
        '**24.c** Describe the principles of capital allocation and common pitfalls.',
        '**24.d** Describe types of real options relevant to capital investments.'
      ],
      notes: String.raw`
## Principles of capital allocation

1. **After-tax cash flows, not accounting income.** Accruals ignore cash timing. Value depends on the cash the firm keeps, not what it pays the government. Include tax savings from non-cash charges (depreciation, amortization).
2. **Incremental cash flows only** — the cash flows that change if the project is accepted.
   - **Sunk costs** are excluded: they are spent whatever the decision (e.g. a market study already paid for).
   - Include effects on other parts of the business: **cannibalization** (a new product takes sales from an existing one — a diet version of an existing soda) is a negative effect; a **positive externality** (a new product boosts sales of others — matching dryers for a washing-machine maker) is a positive one.
3. **Timing matters** — earlier cash flows are worth more (time value of money).

## Common pitfalls

**Cognitive errors** (calculation mistakes)
- **Poor forecasting** — misallocating overhead, ignoring competitors' reactions.
- **Ignoring the cost of internal funds** — retained earnings cost as much as equity (they could have been paid out as dividends). Firms reluctant to pay dividends may pour retained earnings into weak projects.
- **Mishandling inflation** — real cash flows must be discounted at a real rate, nominal at a nominal rate.

**Behavioral biases** (judgment errors)
- **Pet projects** of senior executives — optimistic forecasts and less scrutiny.
- **Inertia** — budgets anchored on last year's rather than on current opportunities. A value-focused firm returns excess cash when good projects are scarce and asks for more when they abound. Red flag: static or rising capital budgets with **falling returns**.
- **Deciding on EPS or ROE** — managers paid on short-term EPS/ROE may reject positive-NPV projects that dent these ratios early on.
- **Failure to generate alternatives** — stopping at the first "good" idea instead of seeking a better one.

## Real options

Rights (not obligations) to take future actions that arise from investing in a project today. Like financial options, they **cannot have negative value** — you simply don't exercise them if unprofitable — so they can only add to a project's value.

- **Timing option** — delay the investment to get better information.
- **Abandonment option** — exit a project if the PV of exiting exceeds the PV of continuing.
- **Expansion (growth) option** — make further investments later if they create value.
- **Flexibility options** — operational choices:
  - **price-setting** option: e.g. raise prices when demand is strong rather than increasing output;
  - **production-flexibility** option: overtime, different inputs, different product variants.
- **Fundamental option** — the project itself behaves like an option because its payoff depends on an asset price: a copper mine is opened when copper is expensive and closed when it is cheap.

Valuing them: estimate the option's value (option pricing models, decision trees) and add it to the NPV, minus any cost of acquiring the option. Or treat the NPV without options as the project's **minimum** value.
`,
      recall: [
        'Use after-tax cash flows, not accounting income; include tax savings from depreciation',
        'Incremental cash flows only: exclude sunk costs; include cannibalization and positive externalities',
        'Timing of cash flows matters',
        'Cognitive errors: poor forecasting, ignoring cost of internal funds, inflation mismatch (real vs nominal)',
        'Behavioral biases: pet projects, inertia (anchoring budgets), EPS/ROE focus, failure to generate alternatives',
        'Real options never negative: timing, abandonment, expansion/growth, flexibility (price-setting, production), fundamental',
        'Value = NPV + option value − option cost; or NPV without options as a floor'
      ],
      cards: String.raw`
Why use after-tax cash flows rather than accounting income in capital budgeting? :: Accounting income is accrual-based and ignores cash timing; value depends on cash the firm keeps after taxes.
Should depreciation tax savings be included in project cash flows? :: Yes — tax savings from non-cash deductions are real cash flows.
What is a sunk cost and how is it treated? :: A cost already incurred or unavoidable regardless of the decision; it is excluded from the analysis.
Give an example of a sunk cost in project analysis. :: A market research fee already paid to estimate demand for the proposed product.
What is cannibalization? :: A new project taking sales away from the firm's existing products; it reduces incremental cash flows.
What is a positive externality in project analysis? :: A project that increases sales of the firm's other products (e.g. dryers boosting washer sales).
Three key principles of capital allocation? :: Use after-tax cash flows, consider only incremental cash flows, account for the timing of cash flows.
What is the cost of internally generated funds? :: The cost of equity, since the funds could have been paid out as dividends.
How must inflation be handled in project analysis? :: Discount real cash flows at a real rate and nominal cash flows at a nominal rate.
What is the pet project bias? :: Projects backed by influential executives get optimistic forecasts and less scrutiny.
What is the inertia bias in capital budgeting? :: Anchoring this year's capital budget on last year's instead of current opportunities.
Warning sign of capital budgeting inertia? :: A static or rising capital budget combined with declining returns.
Why can basing decisions on EPS or ROE be harmful? :: Managers may reject positive-NPV projects that reduce short-term EPS or ROE.
What is the failure-to-generate-alternatives bias? :: Settling on the first good idea instead of searching for better ones.
What are real options? :: Rights, but not obligations, to take future actions arising from an investment made today.
Why can a real option never have negative value? :: The holder simply does not exercise it if exercising would destroy value.
What is a timing option? :: The option to delay an investment to obtain better information.
What is an abandonment option? :: The option to exit a project if the PV of exiting exceeds the PV of continuing.
What is an expansion (growth) option? :: The option to make further value-creating investments later.
Two forms of flexibility options? :: Price-setting options and production-flexibility options (overtime, other inputs, other variants).
Being able to have employees work overtime is which real option? :: A flexibility (production-flexibility) option.
What is a fundamental option? :: A project whose payoff depends on an underlying asset price, e.g. a mine opened only when the commodity price is high.
How can real options be included in project evaluation? :: Add the estimated option value (minus its cost) to the NPV, or treat the NPV without options as a minimum value.
why: Why must sunk costs be ignored even if they were large? :: They will not change whatever is decided; including them would distort the comparison between accepting and rejecting.
why: Why can a negative-NPV project still be worth undertaking? :: Its real options (expansion, abandonment, flexibility) may be worth more than the negative static NPV.
`,
      mcq: String.raw`
!Which statement about the principles of capital allocation is most accurate?
+ Decisions should account for the effects of a project on cash flows in other parts of the business.
- Sunk costs should be included in project cash flows.
- Accounting income is the basis for capital allocation decisions.
? Use incremental after-tax cash flows, including cannibalization and externalities.

!A maker of washing machines adds matching clothes dryers. The analysis should most likely consider:
+ the positive externality on washing machine sales.
- the sunk cost of existing factories.
- cannibalization of washing machine sales.
? Matching dryers likely boost washer sales.

An analyst values a new spicier version of a well-known sauce. Which cost should be excluded?
+ A taste-test study already completed and paid for.
- Lost sales of the original sauce.
- New packaging equipment for the spicier sauce.
? Completed studies are sunk costs; cannibalization must be included.

A project manager shows that the ability to use overtime makes a project worthwhile. The project has a:
+ flexibility option.
- timing option.
- abandonment option.
? Production flexibility.

A copper mine that can be opened when prices are high and closed when they are low is an example of a:
+ fundamental option.
- price-setting option.
- timing option only.
? The payoff depends on the underlying commodity price.

A firm discounts real (inflation-adjusted) cash flows at its nominal cost of capital. This error will:
+ understate the project's NPV.
- overstate the project's NPV.
- have no effect.
? The nominal rate is too high for real cash flows.

A company's capital budget rises every year while returns on its investments fall. This most likely reflects:
+ inertia in setting the capital budget.
- a pet project bias.
- optimal capital allocation.
? Budgets anchored on prior years despite fewer good opportunities.
`
    }
  ]
});
