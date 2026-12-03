CFA.reading({
  n: 20, topic: 'corp', title: 'Organizational Forms, Corporate Issuer Features, and Ownership',
  modules: [
    {
      id: '20.1', title: 'Features of Corporate Issuers', pages: [226, 231],
      los: [
        '**20.a** Compare the organizational forms of businesses.',
        '**20.b** Describe key features of corporate issuers.',
        '**20.c** Compare publicly and privately owned corporate issuers.'
      ],
      notes: String.raw`
## Five features that distinguish organizational forms

1. Is the business a **separate legal entity** from its owners?
2. Do the owners also **operate** it? If not, what is the owner–manager relationship?
3. Is owners' **liability** limited or unlimited?
4. How are profits/losses **taxed**?
5. How easy is **access to capital** (to grow and spread risk)?

| | Sole proprietorship | General partnership | Limited partnership | Corporation |
|---|---|---|---|---|
| Separate legal entity | no | no | no | **yes** |
| Owners operate | yes | yes (all partners) | general partners only | no — board hires managers |
| Liability | unlimited | unlimited | GP unlimited, LP limited to investment | **limited** for all shareholders |
| Taxation | personal income | personal income | personal income | corporate tax (+ tax on dividends) |
| Access to capital | owner's own capacity | partners' | broader | **greatest** (debt and equity) |

- **Sole proprietorship** — legally an extension of its owner; owner keeps all profits and bears all losses; small scale.
- **General partnership** — two or more partners; agreement (written, verbal or implicit) sets duties and profit shares.
- **Limited partnership** — **general partners (GPs)** run the business with unlimited liability; **limited partners (LPs)** contribute capital, are liable only up to their investment, usually cannot appoint/remove GPs; GPs typically get a larger share of profits for managing. Some jurisdictions allow a **limited liability partnership (LLP)** with no GP (in the US, only for professional services like law and accounting, with limits).
- **Corporation (limited company)** — a legal person distinct from owners and managers. Shareholders can lose their investment but nothing more. Profits may be retained rather than distributed. **Separation of ownership and control**: shareholders elect a **board of directors**, which hires senior managers; both must act in shareholders' interests.
  - **Public** company: shares sold to the public and traded on an exchange.
  - **Private** limited company: limited number of shareholders, restrictions on share transfers.

## Key features of corporate issuers

- Created by filing **articles of incorporation** with a regulator; as a legal entity it can hire, contract, borrow and lend.
- Issues shares to raise large amounts of capital; shares easily transferable if listed.
- Shareholders **vote** to elect the board; the board can declare **dividends**.
- **Double taxation** in many countries: profits are taxed at the corporate level, then dividends at the personal level. The burden is lighter the lower the payout (retained earnings are not taxed a second time immediately).

Own example: corporate tax 30%, dividend tax 15%, profit 100.
- 100% payout: corporate tax 30; dividend 70 taxed 10.5 → total 40.5 → **effective rate 40.5%** = 1 − (0.70 × 0.85).
- 50% payout: 30 + (35 × 0.15 = 5.25) → **35.25%**.

## Public vs private companies

**Public (listed)** companies
- Shares trade on an exchange: rules-based market with price and volume **transparency**.
- **Free float** — shares actually available for trading (not held by insiders, strategic investors or sponsors), as a % of shares outstanding.
- Heavy **reporting and compliance**: periodic financial reports, disclosure of material changes in business or ownership.

**Private** companies
- No exchange: value not readily observable, shares hard to transfer; investors usually exit only when the company **goes public or is sold**.
- Fewer regulatory requirements, **less disclosure**, can take a **longer-term view**.
- Raise equity through **private placements**, restricted to **accredited investors** (institutions, corporates, high-net-worth individuals).

**Going public — three routes**
1. **IPO** — new shares issued to the public, usually **underwritten** by an investment bank; must meet exchange listing requirements.
2. **Direct listing** — the exchange lists **existing** shares: **no new capital raised**, but faster and no underwriter.
3. **Acquisition by a SPAC** — a **special purpose acquisition company** raises cash in its own IPO, holds it in trust, and must acquire a (not yet identified) private company within a set time — a "**blank check**" company.

**Going private** — an acquirer buys all shares of an (often underperforming) public company and delists it, to restructure away from public scrutiny and cut regulatory costs.
`,
      formulas: String.raw`
$$\text{Effective tax rate (full payout)} = 1 - (1 - t_{corp})(1 - t_{div})$$
$$\text{Effective tax rate (payout } p) = t_{corp} + p(1 - t_{corp})t_{div}$$`,
      recall: [
        'Five features: legal entity, owner-operator, liability, taxation, access to capital',
        'Sole proprietorship and general partnership: not separate, unlimited liability, personal taxation',
        'Limited partnership: GPs operate with unlimited liability; LPs limited liability, passive; LLP variant',
        'Corporation: separate legal entity, limited liability, separation of ownership and control, board hires managers, greatest access to capital',
        'Double taxation; lower payout reduces it; effective rate = 1 − (1 − tc)(1 − td) at full payout',
        'Public: listed, transparent, free float, reporting requirements',
        'Private: illiquid, less disclosure, long-term view, private placements to accredited investors',
        'Go public via IPO (new capital, underwriter), direct listing (no new capital), SPAC (blank check)',
        'Going private: buy all shares and delist to restructure, lower regulatory burden'
      ],
      cards: String.raw`
Five key features that distinguish organizational forms? :: Separate legal entity or not, owner–operator relationship, limited vs unlimited liability, tax treatment, access to capital.
Liability of a sole proprietor? :: Unlimited: the owner is personally responsible for all claims against the business.
How are profits of sole proprietorships and partnerships taxed? :: As personal income of the owners/partners.
Roles in a limited partnership? :: General partners run the business with unlimited liability; limited partners invest with liability limited to their investment and do not manage.
Why do general partners usually get a larger share of profits? :: They manage the business and bear unlimited liability.
What is a limited liability partnership (LLP)? :: A partnership with no general partner, all partners having limited liability (in the US only for professional services).
What distinguishes a corporation from other business forms? :: It is a legal entity separate from its owners and managers, with limited liability for all shareholders.
Which organizational form has the greatest separation between owners and operators? :: The corporation.
Who appoints senior managers in a corporation? :: The board of directors, elected by shareholders.
Difference between a public and a private limited company? :: Public: shares sold to the public and traded on an exchange. Private: limited shareholders and restrictions on share transfers.
How is a corporation formed? :: By filing articles of incorporation with a regulatory body.
What is double taxation? :: Corporate profits are taxed at the company level, and dividends are taxed again as shareholders' personal income.
Corporate tax 10%, dividend tax 15%, full payout. Effective tax rate? :: 1 − 0.90 × 0.85 = 23.5%.
Why does a lower dividend payout reduce the double-taxation burden? :: Retained earnings are not immediately taxed a second time at the personal level.
What is free float? :: Shares actively available for trading (not held by insiders, strategic investors or sponsors), as a % of shares outstanding.
Advantages of being a private company? :: Fewer regulatory requirements, less disclosure, ability to take a longer-term view.
How do private companies raise equity? :: Through private placements, typically restricted to accredited investors.
Three ways for a private company to go public? :: Initial public offering, direct listing, acquisition by a SPAC (or other public company).
Key difference between an IPO and a direct listing? :: A direct listing raises no new capital (existing shares are listed) but is quicker and needs no underwriter.
What is a SPAC? :: A special purpose acquisition company that raises funds in an IPO, holds them in trust, and must acquire a private company within a set time ("blank check" company).
Why take a public company private? :: To restructure an underperformer away from public markets and reduce regulatory burden and costs.
why: Why do most large firms choose the corporate form? :: It offers limited liability and the greatest access to debt and equity capital, with easily transferable shares.
why: Why might investors in private companies demand a higher return? :: Their shares are illiquid and hard to value, with less disclosure and exits only via IPO or sale.
`,
      mcq: String.raw`
!Which organizational form has the highest degree of separation between owners and operators?
+ Corporation.
- General partnership.
- Limited partnership.
? Partnerships have general partners who operate the business.

!Corporate tax 10%, dividend tax 15%, all after-tax profits paid out. The effective tax rate on profit is:
- 25.0%.
+ 23.5%.
- 15.0%.
? 1 − (0.90 × 0.85) = 23.5%.

A private company can become public through:
+ an acquisition by a special purpose acquisition company.
- a private placement.
- a leveraged buyout.
? IPO, direct listing or SPAC acquisition.

Which route to listing raises no new capital for the company?
+ A direct listing.
- An initial public offering.
- A SPAC IPO.
? Only existing shares are listed.

In a limited partnership, limited partners typically:
+ have liability limited to their investment and do not manage the business.
- manage the business and have unlimited liability.
- appoint and remove the general partners.
? GPs manage with unlimited liability.

Corporate tax 30%, dividend tax 15%, payout ratio 50%. The effective tax rate on corporate profit is:
+ 35.25%.
- 40.50%.
- 45.00%.
? 30% + 0.5 × 70% × 15% = 35.25%.

Shares held by insiders and strategic investors are excluded from the company's:
+ free float.
- market capitalization.
- shares outstanding.
? Free float counts only actively traded shares.
`
    }
  ]
});
