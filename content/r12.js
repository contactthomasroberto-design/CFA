CFA.reading({
  n: 12, topic: 'econ', title: 'Firms and Market Structures',
  modules: [
    {
      id: '12.1', title: 'Breakeven, Shutdown, and Scale', pages: [140, 144],
      los: ['**12.a** Determine and interpret breakeven and shutdown points, and how economies and diseconomies of scale affect costs under perfect and imperfect competition.'],
      notes: String.raw`
## Short run vs long run

- **Short run**: at least one factor of production is fixed — typically capital (plant, equipment, a lease). The firm cannot change its scale.
- **Long run**: all costs are variable. Leases can expire, equipment can be sold, so short-run fixed costs become avoidable.

Costs here are **economic** costs (they include the opportunity cost of capital), so "breakeven" means **zero economic profit**.

## Breakeven and shutdown for a price taker (perfect competition)

Price = average revenue (AR) = marginal revenue.

- **Breakeven**: AR = ATC (average total cost) ⇔ TR = TC. Economic profit = 0.
- **Short-run shutdown point**: AR = AVC (average variable cost).

Logic: in the short run, fixed costs must be paid **whether or not you produce**. If you shut down, you lose exactly the fixed costs. If price covers the variable cost of each unit and something more, producing pays part of the fixed costs → smaller loss than shutting down.

| Situation | Short run | Long run |
|---|---|---|
| AR ≥ ATC | operate | stay |
| AVC ≤ AR < ATC | operate (losses < fixed costs) | exit |
| AR < AVC | shut down | exit |

## Imperfect competition (price searchers)

With a downward-sloping demand curve, MR < price, so it is cleaner to reason in **totals**:

- TR = TC → breakeven.
- TC > TR > TVC → operate in the short run, exit in the long run.
- TR < TVC → shut down in the short run and exit in the long run.

If TC exceeds TR at every output, the firm minimizes its short-run loss by producing where TR − TC is least negative. On a TR/TC chart, there can be two breakeven quantities, with maximum profit between them.

Own examples:
- TR 900k, TVC 1,000k, fixed costs 300k → TR < TVC → **shut down**: losing 300k (fixed costs) beats losing 400k by operating.
- TR 1,100k, same costs → TR > TVC but < TC (1,300k) → **operate now** (loss 200k < 300k), **exit in the long run**.

## Economies and diseconomies of scale

The **long-run average total cost (LRATC)** curve shows the lowest ATC achievable at each output when the plant size can be chosen freely. It is the envelope of many short-run ATC curves, and is drawn **U-shaped**:

- **Economies of scale** (increasing returns to scale) — LRATC falls as scale grows: labor specialization, mass production, more efficient equipment and technology, bargaining power with suppliers. Growing makes the firm more competitive.
- **Constant returns to scale** — a flat bottom range.
- **Diseconomies of scale** — LRATC rises: bureaucracy, harder to motivate a large workforce, barriers to innovation and entrepreneurship. The firm should shrink back toward the minimum.
- **Minimum efficient scale** — the lowest point of LRATC.

Under perfect competition, long-run equilibrium forces firms to operate at the minimum efficient scale, where price = minimum LRATC and economic profit = 0. Firms at other scales make losses and must adjust or leave.

Test: plant size +10% and minimum ATC +10% → diseconomies of scale.
`,
      recall: [
        'Short run: some factors fixed (capital); long run: all costs variable',
        'Breakeven: AR = ATC, TR = TC, zero economic profit',
        'Short-run shutdown: AR < AVC (TR < TVC); losing fixed costs beats operating',
        'AVC ≤ AR < ATC: operate short run, exit long run',
        'Price searchers: use totals — TR = TC breakeven; TC > TR > TVC operate SR, exit LR; TR < TVC shut down',
        'LRATC is U-shaped envelope; economies of scale (falling), constant, diseconomies (rising)',
        'Economies: specialization, mass production, better technology, supplier bargaining power',
        'Diseconomies: bureaucracy, motivation problems, less innovation',
        'Minimum efficient scale = lowest LRATC; perfect competition operates there in LR equilibrium'
      ],
      cards: String.raw`
Define the short run in economics. :: The period over which at least one factor of production (typically capital/plant size) is fixed.
Define the long run. :: The period over which all factors of production, and all costs, are variable.
Breakeven condition for a firm? :: Price (AR) = average total cost, i.e. TR = TC; economic profit is zero.
Short-run shutdown condition? :: Price (AR) < average variable cost (TR < total variable cost).
AR is above AVC but below ATC. Short-run and long-run decisions? :: Keep operating in the short run (covers part of fixed costs); exit in the long run.
What does a firm lose if it shuts down in the short run? :: Its fixed costs.
Why do price searchers analyze breakeven with totals (TR, TC) rather than price? :: Because their marginal revenue is below price, so price-based comparisons with MR are less convenient; total comparisons hold for all market structures.
TR = 700, TVC = 800, fixed costs = 400. Decision? :: Shut down: losing 400 (fixed costs) is better than losing 500 by operating.
TR = 850, TVC = 800, fixed costs = 400. Decision? :: Operate in the short run (loss 350 < 400); exit in the long run.
What does the LRATC curve show? :: The minimum average total cost for each output level when the firm can choose its plant size.
What are economies of scale? :: Falling long-run average total cost as the scale of operations increases (increasing returns to scale).
Sources of economies of scale? :: Labor specialization, mass production, more efficient equipment and technology, lower input prices from suppliers.
Sources of diseconomies of scale? :: Bureaucracy and inefficiency, difficulty motivating a large workforce, barriers to innovation.
What is the minimum efficient scale? :: The plant size at the lowest point of the LRATC curve.
Where must perfectly competitive firms operate in long-run equilibrium? :: At minimum efficient scale, with price = minimum LRATC and zero economic profit.
A firm raises plant size by 10% and its minimum ATC rises by 10%. What is it experiencing? :: Diseconomies of scale.
why: Why can it be rational to keep producing at a loss? :: In the short run fixed costs are sunk; if revenue exceeds variable costs, operating contributes something toward them, so the loss is smaller than shutting down.
why: Why does a firm exit in the long run when AR < ATC even if AR > AVC? :: In the long run, the "fixed" costs become avoidable, so continuing means accepting a loss that can be eliminated by leaving.
`,
      mcq: String.raw`
!In a purely competitive market, economic losses indicate that:
+ price is below average total cost.
- firms are underproducing.
- the market is in long-run equilibrium.
? Losses mean P < ATC; in the long run exits raise price until profit is zero.

!A firm is likely to operate in the short run as long as price is at least as great as:
+ average variable cost.
- average total cost.
- marginal revenue.
? Covering AVC means some fixed costs are covered.

A firm's average revenue is greater than its AVC but less than its ATC. If this persists, the firm should:
+ continue operating in the short run but exit in the long run.
- shut down immediately.
- expand output to reach breakeven.
? Partial coverage of fixed costs justifies short-run operation only.

If a firm increases its plant size by 10% and its minimum average total cost increases by 10%, it is experiencing:
+ diseconomies of scale.
- economies of scale.
- constant returns to scale.
? Rising LRATC with scale.

A price searcher has total revenue of 1,100, total variable cost of 1,000 and fixed costs of 300. It should:
+ operate in the short run and exit in the long run.
- shut down in the short run.
- operate in both the short and long run.
? TC (1,300) > TR > TVC.

The lowest point on the long-run average total cost curve is called the:
+ minimum efficient scale.
- shutdown point.
- breakeven point.
? It is the plant size with the lowest attainable average cost.
`
    },
    {
      id: '12.2', title: 'Characteristics of Market Structures', pages: [145, 153],
      los: [
        '**12.b** Describe perfect competition, monopolistic competition, oligopoly and pure monopoly.',
        '**12.c** Explain supply and demand under monopolistic competition, including optimal price, output and pricing strategy.',
        '**12.d** Explain supply and demand under oligopoly, including optimal price, output and pricing strategy.'
      ],
      notes: String.raw`
## Five dimensions to place a market

1. Number and relative size of firms
2. Degree of product differentiation
3. Firms' pricing power
4. Barriers to entry and exit
5. Importance of non-price competition (marketing, features, quality)

| | Perfect competition | Monopolistic competition | Oligopoly | Monopoly |
|---|---|---|---|---|
| Firms | many, small | many | few | one |
| Product | identical | differentiated | similar or differentiated | no close substitute |
| Entry barriers | very low | low | high | very high |
| Pricing power | none | some | some to significant | significant |
| Non-price competition | none | heavy (advertising, features) | branding, quality | advertising vs substitutes |
| Firm demand | horizontal | downward, fairly elastic | downward | market demand (steepest) |

Every firm maximizes profit where **MR = MC**. With a downward-sloping demand curve, MR < price.

- **Perfect competition** — e.g. wheat in a region: the market sets the price; each producer can sell all it wants at that price (perfectly elastic demand).
- **Monopolistic competition** — e.g. toothpaste brands: similar products differentiated by features, quality perception, marketing. A price rise loses some customers, not all.
- **Oligopoly** — few firms, **interdependent**: each must anticipate rivals' reactions (e.g. carmakers, oil companies). Barriers often come from economies of scale.
- **Monopoly** — single seller with no good substitutes, protected by high barriers: patents/copyrights, control of a key resource, or government regulation/licence (e.g. a local utility).

## Monopolistic competition: price and output

Characteristics: many independent sellers (each too small to set the market price, too many to collude); differentiated but close-substitute products; competition on marketing and features rather than price; low entry barriers.

- **Short run**: produce where MR = MC, charge the price read on the demand curve. If P > ATC, the firm earns economic profit.
- **Long run**: those profits attract entrants (low barriers) → each firm's demand shifts down until **P = ATC** → **zero economic profit**. The same result can come from an advertising race that pushes ATC up to price.
- Compared with perfect competition: P > MC, ATC is **not at its minimum** (excess capacity), price is somewhat higher. But consumers get **variety** — differentiation has benefits too. No well-defined supply curve.

## Oligopoly: four models

Interdependence means the outcome depends on assumptions about rivals' behavior.

**1. Kinked demand curve** — rivals **match price cuts** but **ignore price increases**.
- Above the current price, demand is **elastic** (raise price → lose share); below, it is **inelastic** (cut price → rivals follow, little gain).
- The kink creates a **gap in the MR curve**; as long as MC passes through the gap, the kink price stays profit-maximizing → prices are sticky.

**2. Cournot duopoly** — two firms with identical MC each decide simultaneously, assuming the other's choice will not change. Long-run equilibrium: they **split the market equally**; price is **between the monopoly price and the competitive price**. More firms → price moves toward the competitive level.

**3. Stackelberg (leader–follower)** — decisions are **sequential**: the leader moves first, the follower reacts. The **leader** ends up with a **larger share of profits**.

**4. Dominant firm** — one firm with a large share and **lower costs** sets the market price; the small competitive firms take it as given and produce where their MC = that price. If competitors undercut, the dominant firm cuts too, and over time competitors lose share.

## Nash equilibrium and collusion

Strategic games: each firm's best choice depends on the others'. A **Nash equilibrium** is reached when **no firm can improve its outcome by changing its decision alone**, given the others' choices. Cournot's outcome is a Nash equilibrium.

Own example (profits A / B):

| | B high price | B low price |
|---|---|---|
| **A high price** | 900 / 500 | 600 / 650 |
| **A low price** | 700 / 300 | 500 / 400 |

A prefers "high" whatever B does (900 > 700, 600 > 500). Given A high, B prefers low (650 > 500). Nash equilibrium: **A high, B low** (600 / 650), total 1,250. Joint profits would be highest with both high (1,400): A could pay B, e.g., 200 to keep its price high → A gets 700, B 700, both better off. That is **collusion** — usually illegal.

**Cartels** (e.g. OPEC) restrict output to raise prices; members are tempted to **cheat** by producing more. Collusion is more likely to hold when there are:
- fewer firms;
- more similar (less differentiated) products;
- similar cost structures;
- small, frequent purchases;
- certain and severe retaliation against cheaters;
- little actual or potential competition from outside.

Overall, oligopoly prices fall somewhere between the **collusive (monopoly) price** and the **perfectly competitive** price. Economic profits may persist but may erode over time.
`,
      recall: [
        'Five dimensions: number of firms, differentiation, pricing power, entry barriers, non-price competition',
        'Perfect competition: many firms, identical products, no pricing power, horizontal demand',
        'Monopolistic competition: many firms, differentiated products, low barriers, heavy marketing',
        'Oligopoly: few interdependent firms, high barriers',
        'Monopoly: one seller, no close substitutes, very high barriers (patents, resources, regulation)',
        'All maximize profit at MR = MC; MR < P with downward demand',
        'Monopolistic competition LR: entry until P = ATC, zero profit, excess capacity, P > MC',
        'Kinked demand: rivals match cuts, not increases; MR gap; sticky prices',
        'Cournot: simultaneous, equal split, price between monopoly and competitive',
        'Stackelberg: sequential, leader gets more profit',
        'Dominant firm: low-cost leader sets price; competitors are price takers',
        'Nash equilibrium: no one gains by changing unilaterally',
        'Collusion/cartels hold with few firms, similar products and costs, small frequent purchases, severe retaliation, little outside competition'
      ],
      cards: String.raw`
Five factors used to classify a market structure? :: Number and size of firms, product differentiation, pricing power, barriers to entry/exit, non-price competition.
Shape of a perfectly competitive firm's demand curve? :: Horizontal (perfectly elastic) at the market price.
Key features of monopolistic competition? :: Many firms, differentiated products, low barriers to entry, competition through marketing and features, some pricing power.
Key feature that defines an oligopoly? :: A few interdependent firms: each must consider rivals' reactions; barriers to entry are high.
Sources of monopoly power? :: Patents/copyrights, control of a key resource, government regulation or licensing.
Profit-maximizing output rule for any market structure? :: Produce where marginal revenue = marginal cost.
Why is demand relatively elastic for monopolistic competitors? :: Many close substitutes are available.
Long-run equilibrium under monopolistic competition? :: Entry (or marketing spending) drives P down to ATC: zero economic profit, with P > MC and ATC above its minimum (excess capacity).
Monopolistic vs perfect competition in the long run: price and quantity? :: Monopolistic competition has a higher price and lower output, but offers product variety.
Assumption of the kinked demand curve model? :: Competitors match price cuts but do not follow price increases.
Why are prices sticky in the kinked demand model? :: The kink creates a gap in the MR curve; MC can move within the gap without changing the optimal price.
Outcome of the Cournot duopoly model? :: Each firm takes half of the market; price lies between the monopoly and competitive prices.
What happens to the Cournot equilibrium price as the number of firms grows? :: It moves toward the perfectly competitive price.
Key difference between Stackelberg and Cournot? :: Stackelberg decisions are sequential (leader then follower); the leader earns a larger share of profits.
Describe the dominant firm model. :: A large, low-cost firm sets the market price; smaller competitors take that price and produce where their MC equals it.
Define a Nash equilibrium. :: A set of choices where no firm can increase its profit by changing its own decision, given the others' decisions.
What is collusion? :: Competitors agreeing on price or output to raise joint profits — illegal in many countries.
Conditions making collusion more successful? :: Few firms, similar products, similar costs, small and frequent purchases, certain and severe retaliation, little outside competition.
Why do cartels tend to break down? :: Each member gains by secretly producing more at the high cartel price (cheating).
Where does the oligopoly price typically lie? :: Between the collusive (monopoly) price and the perfectly competitive price.
why: Why is "default" the Nash outcome when two countries agree to restrict wine output but each earns more by defaulting whatever the other does? :: Defaulting is a dominant strategy for each, so both default even though joint compliance would pay them more.
why: Why can't a monopolistic competitor keep its short-run economic profit? :: Low barriers to entry let new firms enter with close substitutes, taking demand away until price only covers ATC.
`,
      mcq: String.raw`
!The demand for the products of monopolistic competitors is relatively elastic because of:
+ the availability of many close substitutes.
- high barriers to entry.
- the small number of firms.
? Close substitutes make customers responsive to price.

!Compared with a perfectly competitive industry, an industry with monopolistic competition is likely to have:
+ a higher price and lower output.
- a lower price and higher output.
- the same price and output.
? P > MC and excess capacity.

A firm will most likely maximize profits at the output for which:
+ marginal revenue equals marginal cost.
- price equals average total cost.
- average revenue is at its maximum.
? MR = MC applies to every market structure.

An oligopolistic industry is characterized by:
+ interdependence among firms' pricing decisions.
- low barriers to entry.
- many small firms.
? Few firms whose actions affect one another.

A firm believes its demand is more elastic above the current price than below it. This fits the:
+ kinked demand curve model.
- Cournot model.
- dominant firm model.
? Rivals ignore increases (elastic above) and match cuts (inelastic below).

Two producers each earn more by breaking an output-restriction agreement, whatever the other does. The Nash equilibrium is most likely:
+ both break the agreement.
- both comply.
- one complies and one breaks it.
? Breaking is a dominant strategy for both.

In the Stackelberg model, compared with the follower, the leader:
+ earns a larger share of total profits.
- earns the same profit.
- sets its price after observing the follower.
? Moving first is an advantage.

Collusion among oligopolists is most likely to succeed when:
+ products are similar and retaliation against cheaters is certain.
- there are many firms with different cost structures.
- purchases are large and infrequent.
? Similar products/costs, few firms and credible retaliation support cartels.
`
    },
    {
      id: '12.3', title: 'Identifying Market Structures', pages: [154, 160],
      los: ['**12.e** Identify the market structure in which a firm operates and describe the use and limitations of concentration measures.'],
      notes: String.raw`
## Identifying the structure

To judge pricing power, look at the number of firms, barriers to entry, the availability of substitutes and the nature of competition (price vs non-price). Interdependence is the hallmark of oligopoly, although some may exist under monopolistic competition.

Classification alone does not tell us a firm's actual pricing power or how far prices are from competitive levels. Ideally we would measure the **elasticity of the firm's demand**, but that is hard and imprecise. Regulators therefore use **market shares** as proxies — e.g. to block mergers that would give the combined firm too large a share.

## Concentration measures

**N-firm concentration ratio** — sum of the market shares of the N largest firms.
- Simple to compute and understand.
- Does not measure market power or elasticity directly.
- **Insensitive to mergers** among the top firms: if two of the top four merge, the 4-firm ratio may barely move (the fifth firm enters the top four).

**Herfindahl-Hirschman Index (HHI)** — sum of the **squared** market shares of the N largest firms.
- Squaring gives more weight to large firms, so the HHI **reacts strongly to mergers** among leaders.

Own example — shares before merger: 30%, 20%, 10%, 10%, 8%, …
- 4-firm ratio = 70%; HHI = 0.09 + 0.04 + 0.01 + 0.01 = **0.15**.
- The two largest merge (50%): new top four 50, 10, 10, 8 → ratio 78%; HHI = 0.25 + 0.01 + 0.01 + 0.0064 = **0.2764**. The ratio rises modestly, the HHI almost doubles.

## Shared limitation: barriers to entry are ignored

A firm with a large share may have little pricing power if **entry barriers are low**: potential entrants stand ready to come in if prices rise. Its demand can then be quite elastic despite high concentration. Both measures can therefore be misleading when **potential competition** restricts pricing power.
`,
      recall: [
        'Identify structure via number of firms, barriers, substitutes, nature of competition',
        'Ideal measure = elasticity of firm demand, but hard to estimate',
        'N-firm concentration ratio = sum of top N shares; simple; insensitive to mergers',
        'HHI = sum of squared shares of top N; more sensitive to mergers',
        'Neither measure considers barriers to entry / potential competition'
      ],
      cards: String.raw`
Why do regulators use concentration measures rather than demand elasticity? :: Elasticity of firm demand is difficult to estimate and subject to estimation error.
How is the N-firm concentration ratio computed? :: Sum of the percentage market shares of the N largest firms.
Main weakness of the N-firm concentration ratio? :: It can be insensitive to mergers among the largest firms and does not measure market power directly.
How is the Herfindahl-Hirschman Index computed? :: Sum of the squared market shares of the N largest firms.
Advantage of the HHI over the concentration ratio? :: It is more sensitive to mergers among large firms because squaring weights large shares more.
Shares 40%, 15%, 10%, 5%. 4-firm HHI? :: 0.16 + 0.0225 + 0.01 + 0.0025 = 0.195.
Limitation shared by the HHI and the concentration ratio? :: Neither considers barriers to entry or potential competition.
Can a firm with a high market share have little pricing power? :: Yes, if barriers to entry are low and potential entrants would respond to higher prices.
A market with low entry barriers, good substitutes, limited pricing power and marketing of features is: :: Monopolistic competition.
why: Why does squaring market shares make the HHI responsive to mergers? :: Combining two shares a and b gives (a+b)² = a² + b² + 2ab, so the index rises by 2ab, which is large when both firms are large.
`,
      mcq: String.raw`
!The most likely advantage of the HHI relative to the N-firm concentration ratio is that the HHI:
+ is more sensitive to mergers among the largest firms.
- takes barriers to entry into account.
- measures the elasticity of firm demand directly.
? Neither measure considers barriers to entry.

!A market with low barriers to entry, good substitutes, limited pricing power and marketing of product features is best characterized as:
+ monopolistic competition.
- oligopoly.
- perfect competition.
? Perfect competitors do not market features; oligopolies have high barriers.

Market shares of the four largest firms are 30%, 20%, 10% and 10%. The 4-firm HHI is:
+ 0.15.
- 0.70.
- 0.49.
? 0.09 + 0.04 + 0.01 + 0.01 = 0.15. (0.70 is the concentration ratio.)

A limitation common to both the concentration ratio and the HHI is that they:
+ ignore potential competition from new entrants.
- are difficult to compute.
- cannot be used for regulatory decisions.
? High concentration may coexist with low pricing power if entry is easy.
`,
      gens: ['hhi']
    }
  ]
});
