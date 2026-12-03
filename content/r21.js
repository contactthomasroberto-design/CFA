CFA.reading({
  n: 21, topic: 'corp', title: 'Investors and Other Stakeholders',
  modules: [
    {
      id: '21.1', title: 'Stakeholders and ESG Factors', pages: [232, 238],
      los: [
        '**21.a** Compare the financial claims and motivations of lenders and shareholders.',
        "**21.b** Describe a company's stakeholder groups and compare their interests.",
        '**21.c** Describe the environmental, social and governance factors of corporate issuers considered by investors.'
      ],
      notes: String.raw`
## Lenders vs shareholders

| | Lenders (debtholders) | Shareholders (equity) |
|---|---|---|
| Claim | **contractual**: promised interest and principal | **residual**: what is left after all other claims |
| Priority | higher | lower |
| Upside | **capped** at promised payments | theoretically **unlimited** |
| Downside | can lose principal if the firm fails | can lose the whole investment |
| Cost of capital to the firm | lower (less risky) | higher |

Firm value = value of debt + value of equity. While firm value exceeds the debt, extra value goes entirely to equity; debt value stays flat. If firm value falls below the debt, equity is worth zero and the debt moves with firm value — **debt has downside but no upside**.

**Leverage and ROE** (own example, no taxes): revenue 2,000, operating costs 1,700, assets 2,000.
- 100% equity: profit 300 → ROE = 300/2,000 = **15%**.
- 60% debt at 8% (1,200 debt, 800 equity): interest 96, profit 204 → ROE = **25.5%**.
- Revenue falls 10% (to 1,800): operating profit 100 → unlevered ROE 5%; levered (100 − 96)/800 = **0.5%**. A bigger fall would leave lenders unpaid.

Leverage raises ROE when the return on assets exceeds the cost of debt — and magnifies losses otherwise. Lenders only ever get their fixed return.

**Conflicts**: lenders care about **repayment capacity**, not growth. Shareholders may favor riskier growth or **more debt** (which also avoids **dilution** of their ownership). Existing lenders bear more default risk with no extra return, so they protect themselves with **covenants** (e.g. maximum leverage, minimum interest coverage).

## Shareholder theory vs stakeholder theory

- **Shareholder theory** — governance focuses on shareholders: maximize the market value of equity; the key conflict is **managers vs owners**.
- **Stakeholder theory** — governance balances the interests of **all** groups with a stake in the firm.

## Stakeholder groups and their interests

- **Shareholders** — residual claim; **vote** to elect the board and on major matters; want profitability and growth.
- **Lenders** — **public** bondholders (rely on public information, little influence) and **private** lenders such as banks (loans, credit lines, leases). Private lenders can access **non-public information** (less information asymmetry) → vital for small and mid-sized firms; some also hold equity and are more flexible on covenants. All are protected by covenants.
- **Board of directors** — protects shareholders; hires, fires and pays senior managers; sets strategy; monitors performance.
  - **Inside directors** (executives, founders) may have conflicts; **independent directors** (no material relationship) better protect shareholders. Exchanges often require a majority of independent directors and diversity.
  - **One-tier board** (insiders and independents together) vs **two-tier** (continental Europe): a **supervisory board** of independents oversees a **management board** of insiders.
  - **Staggered board** — only part of the board is elected each year: claimed continuity and long-term view, but makes it harder for shareholders to overhaul the board. Minority shareholders prefer **independent** boards elected **in full** each year.
- **Senior managers** — pay = salary + performance bonus + perks (expense accounts, jets, special pensions). Interests: keeping their jobs and maximizing total compensation; bonuses tie them to financial success.
- **Employees** — human capital; pay, career, training, working conditions; may own shares through employee stock plans (alignment) or join unions.
- **Suppliers** — lasting, profitable relationship; as short-term creditors they care about **solvency**.
- **Customers** — quality at a fair price, after-sales service; increasingly care about environmental and social responsibility.
- **Governments / regulators** — taxes, growth, employment, social welfare; compliance with laws.

## ESG factors

Why investors look at ESG:
1. Governments increasingly regulate climate and social issues.
2. ESG issues can hit results: lost goodwill, fines, judgments; poor governance lets managers exploit shareholders.
3. Younger investors increasingly want ESG-aware investing.

**Negative externalities** — costs a company imposes on others without bearing them (e.g. pollution). Regulation and stakeholder pressure increasingly force firms to recognize them, explicitly or implicitly.

**Environmental**: climate change, air and water pollution, deforestation, energy efficiency, waste, water scarcity. Climate risks:
- **Physical risk** — damage to assets and operations from more frequent extreme weather.
- **Transition risk** — regulation or consumer choices forcing a move from high- to low-carbon activities.
- **Stranded assets** — assets made unviable by such changes (e.g. a plant shut because retrofitting to new rules is uneconomic).
- Weak safety or governance raises the risk of disasters (oil spills, groundwater contamination) with large cleanup, litigation and reputation costs.

**Social**: customer privacy and data security, customer satisfaction, employee engagement, diversity and inclusion, labor and community relations. Good practice lowers costs via productivity, lower turnover, loyalty and less litigation.

**Governance**: board and audit committee composition, executive pay, bribery and corruption, political contributions, lobbying — checks so managers act ethically, lawfully and for shareholders.

**Who bears ESG risk?** **Equity** investors bear most of it. Debt investors suffer only if losses are big enough to cause default; **longer-maturity** debt is more exposed because some ESG risks materialize later (a compliant coal plant may become obsolete).
`,
      recall: [
        'Debt: contractual claim, priority, capped upside; equity: residual claim, unlimited upside',
        'Leverage raises ROE if return on assets > cost of debt, magnifies losses otherwise',
        'Lender–shareholder conflict (risk, more debt, dilution) → covenants',
        'Shareholder theory (managers vs owners) vs stakeholder theory (all groups)',
        'Stakeholders: shareholders, lenders (public vs private), board, managers, employees, suppliers, customers, governments',
        'Inside vs independent directors; one-tier vs two-tier boards; staggered boards',
        'Manager pay: salary, bonus, perks',
        'ESG reasons: regulation, material financial impact, investor preferences; negative externalities',
        'Environmental: physical risk, transition risk, stranded assets',
        'Social and governance factors; equity bears most ESG risk, long-maturity debt more than short'
      ],
      cards: String.raw`
Nature of debtholders' claim? :: A legal, contractual claim to promised interest and principal, with priority over equity.
Nature of shareholders' claim? :: A residual claim on net assets after all other claims are paid.
Why is debt a cheaper source of capital than equity? :: It is less risky for investors (priority, fixed claims).
Compare the upside potential of debt and equity. :: Debt is capped at the promised payments; equity is theoretically unlimited.
When does leverage increase ROE? :: When the return on assets exceeds the cost of debt.
Revenue 2,000, costs 1,700, assets 2,000 financed 800 equity + 1,200 debt at 8%, no tax. ROE? :: (300 − 96)/800 = 25.5%.
Why might shareholders favor issuing debt over equity? :: It can raise ROE and avoids dilution of their ownership.
How do lenders protect themselves against shareholder risk-taking? :: Through covenants, e.g. maximum leverage or minimum interest coverage.
Shareholder theory vs stakeholder theory? :: Shareholder: maximize equity value; key conflict managers vs owners. Stakeholder: balance the interests of all groups with a stake in the firm.
Difference between public and private debtholders? :: Public bondholders rely on public information with little influence; private lenders (banks) can access non-public information and negotiate terms.
Why are private lenders important for small and mid-sized firms? :: Access to non-public information reduces information asymmetry, making lending possible.
Main responsibilities of the board of directors? :: Protect shareholders, hire/fire and pay senior managers, set strategy, monitor performance.
Inside vs independent directors? :: Inside directors are executives or founders; independent directors have no material relationship with the company and better protect shareholders.
What is a two-tier board? :: A supervisory board of independent directors overseeing a management board of insiders (continental Europe).
What is a staggered board? :: Only a fraction of directors is elected each year, which makes a board overhaul harder.
Board structure preferred by minority shareholders? :: Mostly independent directors, all elected each year.
Components of senior management compensation? :: Salary, performance-based bonus, perks.
Why do suppliers care about a firm's solvency? :: They are typically short-term creditors of the firm.
Three reasons investors consider ESG factors? :: Regulation increasingly targets climate and social issues; ESG can materially affect results; investor (esp. younger) preferences.
What is a negative externality? :: A cost of a company's actions borne by others rather than the company or its investors (e.g. pollution).
Physical vs transition climate risk? :: Physical: damage from extreme weather. Transition: costs of shifting from high- to low-carbon activities due to rules or preferences.
What are stranded assets? :: Assets that become unviable because of environmental or regulatory changes.
Examples of social factors? :: Customer privacy and data security, customer satisfaction, employee engagement, diversity and inclusion, labor and community relations.
Examples of governance factors? :: Board and audit committee composition, executive pay, bribery and corruption, political contributions, lobbying.
Which investors bear most ESG risk? :: Equity holders; among lenders, long-maturity debt holders more than short-term ones.
why: Why does growth of a sound company benefit shareholders but not lenders? :: Lenders already receive their promised payments in full; extra value accrues entirely to the residual claimants.
why: Why are long-term bondholders more exposed to ESG risk than short-term ones? :: Some ESG risks (e.g. future regulation making assets obsolete) materialize only years later, within long bonds' lives.
`,
      mcq: String.raw`
!For a financially sound company, increasing its growth rate is most likely to benefit:
+ equity holders.
- debtholders.
- equity holders and debtholders equally.
? Lenders already get full payment; extra value goes to equity.

!Which board structure would most likely be preferred by a minority shareholder?
+ Mostly independent directors, with the full board elected each year.
- Mostly inside directors, with staggered elections.
- Mostly independent directors, with staggered elections.
? Independence protects shareholders; annual full elections allow change.

A company closes a plant rather than retrofit it to comply with new environmental rules. This is an example of:
+ stranded assets.
- physical risk.
- a negative externality.
? Assets made unviable by environmental change.

Debt is generally a less costly form of capital than equity because:
+ debt has priority and a contractual claim, making it less risky.
- debtholders have unlimited upside.
- interest payments are discretionary.
? Lower risk → lower required return.

Which statement best describes stakeholder theory?
+ Corporate governance should balance the interests of all groups with a stake in the firm.
- Corporate governance should only maximize the market value of equity.
- The key conflict is only between managers and shareholders.
? Shareholder theory focuses on equity value and manager–owner conflicts.

Which lenders typically have access to non-public information about a borrower?
+ Private lenders such as banks.
- Public bondholders.
- Credit rating agencies only.
? Private debtholders deal directly with management.

The risk that new regulation forces a move from high-carbon to low-carbon activities is:
+ transition risk.
- physical risk.
- event risk.
? Physical risk is damage from weather events.
`
    }
  ]
});
