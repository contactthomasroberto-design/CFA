CFA.reading({
  n: 22, topic: 'corp', title: 'Corporate Governance: Conflicts, Mechanisms, Risks, and Benefits',
  modules: [
    {
      id: '22.1', title: 'Corporate Governance', pages: [239, 246],
      los: [
        '**22.a** Describe the principal–agent relationship and conflicts between stakeholder groups.',
        '**22.b** Describe corporate governance and the mechanisms used to manage stakeholder relationships and mitigate risks.',
        '**22.c** Describe the risks of poor governance and stakeholder management, and the benefits of effective governance.'
      ],
      notes: String.raw`
## Principal–agent relationship

When a **principal** hires an **agent** to act on its behalf, the agent's interests may differ from the principal's: a **principal–agent conflict**. Example: a sales agent paid per contract signed may push contracts the firm would rather not take; the firm responds with acceptance standards and by keeping only reliable agents.

**Agency costs** — the costs of these conflicts: **direct** (e.g. paying people to monitor the agent) and **indirect** (e.g. lost business opportunities).

## Shareholders vs managers and directors

Shareholders are principals; managers and directors are their agents.

- **Risk appetite**: managers' income and careers depend on one firm, so they may take **less** risk than diversified shareholders would like.
- **Information asymmetry**: managers know far more than shareholders or non-executive directors, making monitoring hard. Worse for large, diversified, multi-country firms, complex products, and firms with low institutional ownership and low free float.

Typical conflicts:
- **Insufficient effort** → poor analysis of investments and risks, higher costs.
- **Option-heavy pay** encourages excessive risk (options have no downside for the holder); **cash-heavy pay** may discourage risk-taking.
- **Empire building** — pay linked to firm size → unnecessary or value-destroying acquisitions.
- **Entrenchment** — taking too little risk, copying competitors, or pursuing projects that depend on the manager's personal know-how; directors who rubber-stamp management to keep their seats.
- **Self-dealing** — using company resources for personal benefit.

## Between groups of shareholders

- **Controlling vs minority shareholders**: a controlling owner with most of their wealth in the firm may push the company to diversify into unrelated businesses to reduce **their** risk; already-diversified minority shareholders see that as wasted resources.
- **Dual-class structures** — share classes with unequal votes let a group (often founders) control the firm with less than half the economic interest. **CFA Institute opposes** them.

## Creditors vs shareholders

Shareholders gain from upside, creditors do not, so shareholders may favor more risk, e.g. **issuing new debt** (raises existing lenders' default risk) or **paying higher dividends** (shrinks the asset base backing the debt). **Long-term** lenders are most exposed.

## Corporate governance and stakeholder management

**Corporate governance**: the system of internal controls and procedures by which a company is managed, defining the rights, roles and responsibilities of each group, with the aim of managing conflicts of interest.

**Stakeholder management**: understanding each group's interests and communicating effectively with them.

**Reporting and transparency** — annual reports, proxy statements and public notices disclose performance, related-party transactions, executive pay and governance. Private firms report less publicly but inform their investors directly. Transparency reduces information asymmetry.

### Shareholder mechanisms
- **Annual general meeting (AGM)** — audited accounts, review of performance and major actions, Q&A, voting. Any shareholder may attend, speak and vote.
- **Proxy voting** — a shareholder who cannot attend delegates their vote (instructed or discretionary) to someone else (director, manager, adviser).
- **Ordinary resolutions** (approve the auditor, elect directors) need a **simple majority**. **Extraordinary general meetings** handle matters like bylaw changes, mergers/takeovers, special board elections, liquidation.
- **Activist shareholders** (increasingly hedge funds) push for changes: lawsuits, seeking board seats, proposing resolutions, public campaigns, **proxy contests**, **tender offers** for control.
- **Threat of a hostile takeover** (not supported by management) disciplines managers — but can also lead to **takeover defenses**: staggered boards, **poison pills** (cheap new shares offered to existing holders).

### Creditor mechanisms
- **Bond indenture** — legal document setting bondholders' rights and the issuer's obligations, with **covenants** (things the issuer must or must not do).
- **Collateral** — specific assets pledged to bondholders.
- **Trustee** — a financial institution monitoring covenant compliance.
- **Creditor committees** — formed in distress (sometimes required in bankruptcy); **ad hoc committees** of some bondholders whose interests are broadly aligned with the others'.

### Board and management mechanisms
Board **committees** of directors with relevant expertise, reporting to the full board (which keeps overall responsibility):
- **Audit committee** — oversees financial reporting and accounting policies, internal controls and internal audit; recommends the **external auditor** and its fee; proposes remedies after audits.
- **Nominating/governance committee** — governance code, board nomination policies, code of ethics and conflict-of-interest policies, monitoring laws, ensuring compliance.
- **Compensation (remuneration) committee** — recommends pay of directors and senior managers, may oversee benefit plans and evaluate executives. Should be **independent directors only** (managers must not set their own pay).
- Industry-specific: **risk committee** (financial services: risk policy, tolerance, enterprise risk management), **investment committee** (insurers).
- Audit, compensation and governance committees are often limited to **non-executive / independent** directors; audit committees are often legally required.

Board duties also include: choosing and evaluating senior management, setting strategy, approving major capital-structure changes, acquisitions and large investments, CEO **succession planning**, internal controls and risk management, and the quality of financial reporting.

### Employees, customers, suppliers, governments
- **Employees**: labor laws, employment contracts, unions; in some countries employee representatives on the board; **ESOPs** for alignment.
- **Customers and suppliers**: **contracts**; increasingly **social media** pressure.
- **Governments**: laws, regulatory agencies (financial markets, workplace safety, environment); **comply-or-explain** governance codes; exchange listing rules.

## Risks of poor governance

Weak audit and board oversight let some stakeholders gain at others' expense; accounting fraud or poor records; managers choosing sub-optimal risk; self-serving incentive pay; **related-party transactions** benefiting insiders' friends and family; **legal and reputational** risk from poor compliance; lawsuits; **default and bankruptcy** if creditors' rights are mismanaged.

## Benefits of good governance

Better **operational efficiency** (aligned incentives), effective control and monitoring, fewer legal and regulatory problems, better results thanks to conflict-of-interest and related-party policies, **lower default risk and cost of debt**, stronger financial performance and **higher firm value**.
`,
      recall: [
        'Principal–agent conflict; agency costs direct (monitoring) and indirect (lost business)',
        'Managers less risk-seeking than diversified shareholders; information asymmetry',
        'Conflicts: insufficient effort, option vs cash pay effects on risk, empire building, entrenchment, self-dealing',
        'Controlling vs minority shareholders; dual-class shares (CFA Institute opposes)',
        'Creditors vs shareholders: new debt, higher dividends; long-term lenders most exposed',
        'Governance = internal controls and procedures defining rights/roles to manage conflicts; transparency',
        'Shareholder mechanisms: AGM, proxy voting, ordinary vs extraordinary resolutions, activism, proxy contests, tender offers, hostile takeovers, defenses (staggered boards, poison pills)',
        'Creditor mechanisms: indenture, covenants, collateral, trustee, creditor committees',
        'Board committees: audit, nominating/governance, compensation (independent only), risk, investment',
        'Employees (laws, unions, ESOPs), customers/suppliers (contracts, social media), governments (regulation, comply-or-explain)',
        'Poor governance risks: weak controls, fraud, related-party transactions, legal/reputational, default; benefits: efficiency, lower cost of debt, higher value'
      ],
      cards: String.raw`
What is a principal–agent conflict? :: When an agent hired to act for a principal has interests that differ from the principal's.
What are agency costs? :: Costs of principal–agent conflicts: direct (e.g. monitoring) and indirect (e.g. lost business opportunities).
Why may managers take less risk than shareholders want? :: Their jobs and income depend on the firm, while shareholders can diversify cheaply.
What is information asymmetry between managers and shareholders? :: Managers know much more about the firm than shareholders, making monitoring difficult.
When is information asymmetry most acute? :: Large firms with many businesses or markets, complex products, low institutional ownership and low free float.
How can stock option grants distort managers' behavior? :: Options have no downside for the holder, encouraging excessive risk.
What is empire building? :: Managers pursuing growth/acquisitions (often value-destroying) because their pay is tied to firm size.
What is managerial entrenchment? :: Actions to secure one's position: too little risk, copying competitors, projects relying on the manager's specific knowledge.
What is self-dealing? :: Managers using company resources for personal benefit.
Conflict between controlling and minority shareholders over diversification? :: A controlling holder with concentrated wealth may want the firm to diversify; diversified minority holders see it as wasting resources.
What is a dual-class structure and CFA Institute's view? :: Share classes with unequal voting rights giving a group control beyond its economic stake; CFA Institute opposes them.
Two shareholder-favoring actions that hurt existing creditors? :: Issuing additional debt and increasing dividends (fewer assets backing the debt).
Define corporate governance. :: The system of internal controls and procedures by which a company is managed, defining rights, roles and responsibilities to manage conflicts of interest.
What is proxy voting? :: A shareholder assigning their right to vote to another person who attends the meeting.
What majority do ordinary resolutions require? :: A simple majority of votes cast.
Examples of matters for an extraordinary general meeting? :: Bylaw amendments, mergers or takeovers, special board elections, liquidation.
What is a proxy contest? :: Activists soliciting other shareholders' proxies to vote for their alternative proposals or board candidates.
What is a poison pill? :: A takeover defense offering existing shareholders additional shares at a low price.
How does the threat of a hostile takeover help shareholders? :: It pressures management and the board to act in shareholders' interests.
What is a bond indenture? :: The legal document setting out bondholders' rights and the issuer's obligations, including covenants.
Role of a bond trustee? :: A financial institution that monitors the issuer's compliance with covenants.
Responsibilities of the audit committee? :: Oversee financial reporting and accounting policies, internal controls and internal audit, recommend the external auditor, propose remedies.
Responsibilities of the nominating/governance committee? :: Governance code and board elections, nomination policies, code of ethics and conflict policies, monitoring laws and compliance.
Why should the compensation committee be fully independent? :: Managers should not evaluate or set their own pay.
What does a risk committee do? :: (Financial services) advises on risk policy and tolerance and oversees enterprise risk management.
Main mechanisms for employees? :: Labor laws, employment contracts, unions, board representation in some countries, ESOPs.
Main mechanism for customers and suppliers? :: Contracts (plus, increasingly, social media pressure).
What is a comply-or-explain governance code? :: A code companies must adopt or explain why they have not.
Risks of poor corporate governance? :: Weak controls, fraud, sub-optimal risk, self-serving pay, related-party transactions, legal and reputational risk, default and bankruptcy.
Benefits of effective corporate governance? :: Operational efficiency, effective control, fewer legal risks, lower default risk and cost of debt, better performance, higher firm value.
why: Why does good governance lower a firm's cost of debt? :: It protects creditors' rights and reduces the risk of value-destroying actions and default, so lenders require a smaller premium.
why: Why can takeover defenses hurt shareholders? :: They protect incumbent managers from replacement, weakening the discipline that the takeover threat provides.
`,
      mcq: String.raw`
!Information asymmetry most likely makes monitoring more difficult between:
+ shareholders and managers.
- creditors and suppliers.
- customers and employees.
? Managers know far more about the firm than shareholders.

!The theory dealing with conflicts of interest between a company's owners and its creditors is most appropriately called:
+ stakeholder theory.
- shareholder theory.
- agency cost theory of employees.
? Stakeholder theory covers conflicts among owners and other groups, including creditors.

Benefits of effective corporate governance most likely include:
+ reduced risk of default.
- more related-party transactions.
- higher agency costs.
? Good governance protects creditors and lowers the cost of debt.

A CEO whose bonus depends on revenue growth pursues several overpriced acquisitions. This is best described as:
+ empire building.
- entrenchment.
- self-dealing.
? Pay tied to size encourages growth for its own sake.

Which board committee should be composed only of independent directors?
+ Compensation committee.
- Investment committee.
- Strategy committee.
? Managers must not set their own pay.

A takeover defense that offers existing shareholders additional shares at a low price is a:
+ poison pill.
- proxy contest.
- tender offer.
? It dilutes the would-be acquirer.

Recommending the external auditor is the responsibility of the:
+ audit committee.
- nominating committee.
- compensation committee.
? Audit committee duties include oversight of internal and external audit.

An action favoring shareholders at the expense of existing bondholders is:
+ a large increase in dividends funded by selling assets.
- issuing new equity to repay debt.
- adding collateral to existing bonds.
? Fewer assets remain to support the debt.
`
    }
  ]
});
