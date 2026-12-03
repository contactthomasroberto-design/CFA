// Numeric problem generators: infinite practice with random inputs, worked solutions.
// Each make() returns {q, a (number), tol (abs tolerance), unit, steps:[markdown]}.
(function () {
  const R = (a, b, d = 0) => { const x = a + Math.random() * (b - a); const p = Math.pow(10, d); return Math.round(x * p) / p; };
  const I = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const f = (x, d = 2) => Number(x).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const pc = (x, d = 2) => f(x * 100, d) + '%';
  const npv = (r, cfs) => cfs.reduce((s, c, t) => s + c / Math.pow(1 + r, t), 0);
  function irr(cfs) { let lo = -0.99, hi = 10; for (let k = 0; k < 200; k++) { const m = (lo + hi) / 2; if (npv(m, cfs) > 0) lo = m; else hi = m; } return (lo + hi) / 2; }
  const G = {};
  const add = (id, mid, title, make) => G[id] = { id, mid, title, make };

  // ---------- Reading 1 ----------
  add('hpr', '1.1', 'Holding period return', () => {
    const p0 = R(20, 80, 2), p1 = +(p0 * R(0.8, 1.3, 3)).toFixed(2), d = R(0, 3, 2);
    const a = (p1 - p0 + d) / p0;
    return { q: `A share is bought at \\$${f(p0)}, pays a dividend of \\$${f(d)} and is sold one year later at \\$${f(p1)}. What is the holding period return (in %)?`, a: a * 100, tol: 0.05, unit: '%',
      steps: [`$HPR = \\dfrac{P_1 - P_0 + D_1}{P_0}$`, `$= \\dfrac{${f(p1)} - ${f(p0)} + ${f(d)}}{${f(p0)}} = ${pc(a)}$`] };
  });
  add('means', '1.1', 'Arithmetic vs geometric mean return', () => {
    const r = [R(-0.15, 0.3, 3), R(-0.15, 0.3, 3), R(-0.15, 0.3, 3)];
    const ar = r.reduce((s, x) => s + x, 0) / 3;
    const g = Math.pow(r.reduce((p, x) => p * (1 + x), 1), 1 / 3) - 1;
    return { q: `Annual returns: ${r.map(x => pc(x, 1)).join(', ')}. Compute the geometric mean annual return (in %).`, a: g * 100, tol: 0.05, unit: '%',
      steps: [`Arithmetic mean (for comparison) $= ${pc(ar)}$`, `$R_G = [(1+R_1)(1+R_2)(1+R_3)]^{1/3} - 1$`, `$= [${r.map(x => f(1 + x, 3)).join(' \\times ')}]^{1/3} - 1 = ${pc(g)}$`, 'The geometric mean is always ≤ the arithmetic mean; the gap widens with volatility.'] };
  });
  add('harmonic', '1.1', 'Harmonic mean (cost averaging)', () => {
    const p = [R(10, 30, 2), R(10, 30, 2), R(10, 30, 2)];
    const h = 3 / p.reduce((s, x) => s + 1 / x, 0);
    return { q: `You invest the same amount of money each month to buy a stock at prices \\$${p.map(x => f(x)).join(', $')}. What is your average cost per share?`, a: h, tol: 0.01, unit: '$',
      steps: ['Equal money amounts → harmonic mean of prices.', `$\\bar X_H = \\dfrac{3}{${p.map(x => '1/' + f(x)).join(' + ')}} = ${f(h)}$`] };
  });
  add('twr', '1.2', 'Time-weighted return', () => {
    const p0 = R(40, 60, 2), p1 = +(p0 * R(0.85, 1.25, 3)).toFixed(2), p2 = +(p1 * R(0.85, 1.25, 3)).toFixed(2);
    const r1 = (p1 - p0) / p0, r2 = (p2 - p1) / p1;
    const t = Math.sqrt((1 + r1) * (1 + r2)) - 1;
    return { q: `An investor buys 1 share at \\$${f(p0)} (t=0), buys a 2nd share at \\$${f(p1)} (t=1), and sells both at \\$${f(p2)} (t=2). No dividends. What is the annual time-weighted return (in %)?`, a: t * 100, tol: 0.05, unit: '%',
      steps: [`Year 1 HPR $= ${f(p1)}/${f(p0)} - 1 = ${pc(r1)}$`, `Year 2 HPR $= ${f(p2)}/${f(p1)} - 1 = ${pc(r2)}$`, `$TWR = [(1+${f(r1, 4)})(1+${f(r2, 4)})]^{1/2} - 1 = ${pc(t)}$`, 'Cash flow timing does not affect TWR: each sub-period is linked geometrically.'] };
  });
  add('mwr', '1.2', 'Money-weighted return (IRR)', () => {
    const p0 = R(40, 60, 2), p1 = +(p0 * R(0.85, 1.25, 3)).toFixed(2), p2 = +(p1 * R(0.85, 1.25, 3)).toFixed(2);
    const m = irr([-p0, -p1, 2 * p2]);
    return { q: `Same pattern: buy 1 share at \\$${f(p0)} at t=0, buy another at \\$${f(p1)} at t=1, sell both at \\$${f(p2)} at t=2. What is the money-weighted return (in %)?`, a: m * 100, tol: 0.05, unit: '%',
      steps: ['Cash flows (investor view): ' + `CF0 = −${f(p0)}, CF1 = −${f(p1)}, CF2 = +${f(2 * p2)}`, `Solve $0 = -${f(p0)} - \\dfrac{${f(p1)}}{1+r} + \\dfrac{${f(2 * p2)}}{(1+r)^2}$`, `$r = MWR = ${pc(m)}$ (use the calculator CF / IRR keys)`, 'MWR gives more weight to the period when more money was invested.'] };
  });
  add('annualize', '1.3', 'Annualizing a return', () => {
    const per = pick([['week', 52], ['month', 12], ['quarter', 4], ['100 days', 365 / 100]]);
    const r = R(0.002, 0.04, 4);
    const a = Math.pow(1 + r, per[1]) - 1;
    return { q: `A ${per[0]}ly holding period return is ${pc(r, 2)}. What is the annualized return (compounded) in %?`, a: a * 100, tol: 0.05, unit: '%',
      steps: [`$r_{annual} = (1 + r_{period})^{c} - 1$ with c = ${f(per[1], 2)} periods per year`, `$= (1 + ${f(r, 4)})^{${f(per[1], 2)}} - 1 = ${pc(a)}$`] };
  });
  add('ear', '1.3', 'Effective annual rate', () => {
    const q = R(0.02, 0.12, 3), m = pick([2, 4, 12, 365]);
    const e = Math.pow(1 + q / m, m) - 1;
    return { q: `A stated annual rate of ${pc(q)} is compounded ${{ 2: 'semiannually', 4: 'quarterly', 12: 'monthly', 365: 'daily' }[m]}. What is the effective annual rate (in %)?`, a: e * 100, tol: 0.005, unit: '%',
      steps: [`$EAR = (1 + r_s/m)^m - 1 = (1 + ${f(q, 3)}/${m})^{${m}} - 1 = ${pc(e, 3)}$`] };
  });
  add('cont', '1.3', 'Continuously compounded return', () => {
    const p0 = R(20, 80, 2), p1 = +(p0 * R(0.7, 1.5, 3)).toFixed(2);
    const r = Math.log(p1 / p0);
    return { q: `A stock goes from \\$${f(p0)} to \\$${f(p1)} in one year. What is the continuously compounded return (in %)?`, a: r * 100, tol: 0.05, unit: '%',
      steps: [`$r_{cc} = \\ln(P_1/P_0) = \\ln(${f(p1)}/${f(p0)}) = ${pc(r)}$`, `Check: the HPR is $e^{r_{cc}} - 1 = ${pc(Math.exp(r) - 1)}$. Continuously compounded returns are additive over time.`] };
  });
  add('realrate', '1.3', 'Real return / inflation', () => {
    const n = R(0.03, 0.12, 3), i = R(0.01, 0.06, 3);
    const r = (1 + n) / (1 + i) - 1;
    return { q: `Nominal return ${pc(n, 1)}, inflation ${pc(i, 1)}. What is the real return (in %)?`, a: r * 100, tol: 0.02, unit: '%',
      steps: [`$(1 + r_{real}) = \\dfrac{1 + r_{nominal}}{1 + \\pi}$`, `$r_{real} = ${f(1 + n, 3)}/${f(1 + i, 3)} - 1 = ${pc(r)}$ (approximation: ${pc(n - i)})`] };
  });
  add('leverage', '1.3', 'Leveraged return', () => {
    const r = R(0.05, 0.15, 3), rd = R(0.02, 0.06, 3), E = 1000, D = pick([500, 1000, 1500]);
    const rl = r + (D / E) * (r - rd);
    return { q: `A fund has \\$${E} of equity and borrows \\$${D} at ${pc(rd, 1)}. The total portfolio earns ${pc(r, 1)}. What is the leveraged return on equity (in %)?`, a: rl * 100, tol: 0.02, unit: '%',
      steps: [`$r_L = r + \\dfrac{V_B}{V_E}(r - r_D) = ${f(r, 3)} + \\dfrac{${D}}{${E}}(${f(r, 3)} - ${f(rd, 3)}) = ${pc(rl)}$`] };
  });

  // ---------- Reading 2 ----------
  add('bondpv', '2.1', 'Price of a coupon bond', () => {
    const c = R(0.02, 0.08, 3), y = R(0.02, 0.09, 3), n = I(3, 10), fv = 1000, freq = pick([1, 2]);
    const cpn = fv * c / freq, rr = y / freq, N = n * freq;
    const pv = cpn * (1 - Math.pow(1 + rr, -N)) / rr + fv * Math.pow(1 + rr, -N);
    return { q: `A ${n}-year bond, face value \\$1,000, pays a ${pc(c, 1)} annual coupon ${freq === 2 ? 'semiannually' : 'annually'}. The market discount rate is ${pc(y, 1)}. What is its price?`, a: pv, tol: 0.5, unit: '$',
      steps: [`N = ${N}, I/Y = ${f(rr * 100, 3)}, PMT = ${f(cpn)}, FV = 1,000`, `$PV = \\sum \\dfrac{PMT}{(1+r)^t} + \\dfrac{FV}{(1+r)^N} = ${f(pv)}$`, y > c ? 'Discount rate > coupon → bond trades at a discount.' : (y < c ? 'Discount rate < coupon → premium.' : 'At par.')] };
  });
  add('zero', '2.1', 'Zero-coupon bond price', () => {
    const y = R(0.02, 0.08, 3), n = I(2, 15);
    const pv = 1000 / Math.pow(1 + y, n);
    return { q: `Price of a ${n}-year zero-coupon bond (face \\$1,000) if the annual discount rate is ${pc(y, 1)}?`, a: pv, tol: 0.5, unit: '$',
      steps: [`$PV = \\dfrac{1000}{(1 + ${f(y, 3)})^{${n}}} = ${f(pv)}$`] };
  });
  add('perp', '2.1', 'Preferred stock / perpetuity', () => {
    const d = R(2, 8, 2), r = R(0.04, 0.1, 3);
    return { q: `A preferred share pays a fixed dividend of \\$${f(d)} per year forever. Required return ${pc(r, 1)}. Value?`, a: d / r, tol: 0.05, unit: '$',
      steps: [`$V_0 = D / r = ${f(d)}/${f(r, 3)} = ${f(d / r)}$`] };
  });
  add('gordon', '2.1', 'Gordon growth model', () => {
    const d0 = R(1, 4, 2), g = R(0.01, 0.05, 3), r = +(g + R(0.03, 0.07, 3)).toFixed(3);
    const v = d0 * (1 + g) / (r - g);
    return { q: `Last dividend D0 = \\$${f(d0)}, constant growth ${pc(g, 1)}, required return ${pc(r, 1)}. Value of the share?`, a: v, tol: 0.05, unit: '$',
      steps: [`$D_1 = D_0(1+g) = ${f(d0 * (1 + g), 4)}$`, `$V_0 = \\dfrac{D_1}{r - g} = \\dfrac{${f(d0 * (1 + g), 4)}}{${f(r, 3)} - ${f(g, 3)}} = ${f(v)}$`] };
  });
  add('twostage', '2.1', 'Two-stage dividend model', () => {
    const d0 = R(1, 3, 2), gs = R(0.08, 0.2, 2), gl = R(0.02, 0.04, 3), r = R(0.08, 0.12, 3), n = I(2, 4);
    let pv = 0, d = d0, lines = [];
    for (let t = 1; t <= n; t++) { d = d * (1 + gs); pv += d / Math.pow(1 + r, t); lines.push(`$D_${t} = ${f(d, 4)}$`); }
    const tv = d * (1 + gl) / (r - gl); pv += tv / Math.pow(1 + r, n);
    return { q: `D0 = \\$${f(d0)}. Dividends grow at ${pc(gs, 0)} for ${n} years, then at ${pc(gl, 1)} forever. Required return ${pc(r, 1)}. Value today?`, a: pv, tol: 0.1, unit: '$',
      steps: lines.concat([`Terminal value at t=${n}: $V_${n} = D_${n + 1}/(r-g_L) = ${f(d * (1 + gl), 4)}/(${f(r, 3)}-${f(gl, 3)}) = ${f(tv)}$`, `Discount all dividends and $V_${n}$ at ${pc(r, 1)} → $V_0 = ${f(pv)}$`]) };
  });
  add('ytm', '2.2', 'Implied return (YTM) of a bond', () => {
    const c = R(0.02, 0.07, 3), n = I(3, 8), pv = R(900, 1100, 2);
    const cfs = [-pv]; for (let t = 1; t <= n; t++) cfs.push(1000 * c + (t === n ? 1000 : 0));
    const y = irr(cfs);
    return { q: `A ${n}-year annual-pay bond with a ${pc(c, 1)} coupon trades at \\$${f(pv)} (face \\$1,000). Yield to maturity (in %)?`, a: y * 100, tol: 0.02, unit: '%',
      steps: [`N=${n}, PV=−${f(pv)}, PMT=${f(1000 * c)}, FV=1000 → CPT I/Y`, `YTM = ${pc(y, 3)}`] };
  });
  add('implg', '2.2', 'Implied growth from price', () => {
    const d0 = R(1, 4, 2), p = R(30, 90, 2), r = R(0.07, 0.11, 3);
    const g = (p * r - d0) / (p + d0);
    return { q: `A share trades at \\$${f(p)}, last dividend D0 = \\$${f(d0)}, required return ${pc(r, 1)}. What constant growth rate is implied (in %)?`, a: g * 100, tol: 0.02, unit: '%',
      steps: [`$P_0 = \\dfrac{D_0(1+g)}{r-g} \\Rightarrow g = \\dfrac{P_0 r - D_0}{P_0 + D_0}$`, `$g = \\dfrac{${f(p)}\\times${f(r, 3)} - ${f(d0)}}{${f(p)} + ${f(d0)}} = ${pc(g)}$`] };
  });
  add('fwdrate', '2.2', 'Implied forward rate', () => {
    const s1 = R(0.01, 0.05, 3), s2 = +(s1 + R(-0.005, 0.015, 3)).toFixed(3);
    const fr = Math.pow(1 + s2, 2) / (1 + s1) - 1;
    return { q: `The 1-year spot rate is ${pc(s1, 1)} and the 2-year spot rate is ${pc(s2, 1)}. What is the 1-year rate, 1 year from now (1y1y), in %?`, a: fr * 100, tol: 0.01, unit: '%',
      steps: ['No-arbitrage: $(1+S_2)^2 = (1+S_1)(1+F_{1,1})$', `$F_{1,1} = \\dfrac{${f(1 + s2, 3)}^2}{${f(1 + s1, 3)}} - 1 = ${pc(fr, 3)}$`] };
  });
  add('fwdfx', '2.2', 'Forward exchange rate (no-arbitrage)', () => {
    const s = R(1.05, 1.35, 4), rp = R(0.01, 0.05, 3), rb = R(0.01, 0.05, 3), t = pick([0.5, 1]);
    const F = s * (1 + rp * t) / (1 + rb * t);
    return { q: `Spot USD/EUR (USD per EUR) = ${f(s, 4)}. USD rate ${pc(rp, 1)}, EUR rate ${pc(rb, 1)} (annual, simple). What is the ${t === 1 ? '1-year' : '6-month'} forward rate?`, a: F, tol: 0.0005, unit: '',
      steps: ['$F = S \\times \\dfrac{1 + r_{price}\\,t}{1 + r_{base}\\,t}$ (price currency = USD, base = EUR)', `$F = ${f(s, 4)} \\times \\dfrac{1 + ${f(rp, 3)}\\times${t}}{1 + ${f(rb, 3)}\\times${t}} = ${f(F, 4)}$`] };
  });

  // ---------- Reading 3 ----------
  add('stats', '3.1', 'Sample mean, variance, standard deviation', () => {
    const x = [R(-5, 15, 1), R(-5, 15, 1), R(-5, 15, 1), R(-5, 15, 1), R(-5, 15, 1)];
    const m = x.reduce((s, v) => s + v, 0) / 5;
    const v = x.reduce((s, y) => s + (y - m) ** 2, 0) / 4;
    return { q: `Returns (%): ${x.join(', ')}. Sample standard deviation (in %)?`, a: Math.sqrt(v), tol: 0.02, unit: '%',
      steps: [`Mean $= ${f(m, 3)}$`, `$s^2 = \\dfrac{\\sum (X_i - \\bar X)^2}{n-1} = ${f(v, 3)}$`, `$s = ${f(Math.sqrt(v), 3)}$`, 'Use n − 1 for a sample (unbiased estimator).'] };
  });
  add('mad', '3.1', 'Mean absolute deviation', () => {
    const x = [R(-5, 15, 0), R(-5, 15, 0), R(-5, 15, 0), R(-5, 15, 0)];
    const m = x.reduce((s, v) => s + v, 0) / 4;
    const mad = x.reduce((s, y) => s + Math.abs(y - m), 0) / 4;
    return { q: `Returns (%): ${x.join(', ')}. Mean absolute deviation?`, a: mad, tol: 0.01, unit: '%',
      steps: [`Mean $= ${f(m, 2)}$`, `$MAD = \\dfrac{\\sum |X_i - \\bar X|}{n} = ${f(mad, 3)}$`] };
  });
  add('cv', '3.1', 'Coefficient of variation', () => {
    const m = R(4, 14, 1), s = R(5, 25, 1);
    return { q: `Mean return ${m}%, standard deviation ${s}%. Coefficient of variation?`, a: s / m, tol: 0.005, unit: '',
      steps: [`$CV = s/\\bar X = ${s}/${m} = ${f(s / m, 3)}$`, 'Risk per unit of return: lower is better.'] };
  });
  add('quantile', '3.1', 'Percentile location', () => {
    const n = I(9, 20), p = pick([25, 50, 75, 90]);
    const L = (n + 1) * p / 100;
    return { q: `A sorted sample has n = ${n} observations. At what position is the ${p}th percentile located (Ly)?`, a: L, tol: 0.01, unit: '',
      steps: [`$L_y = (n + 1)\\dfrac{y}{100} = ${n + 1} \\times ${p / 100} = ${f(L, 2)}$`, 'If Ly is not an integer, interpolate linearly between the two closest observations.'] };
  });
  add('corr', '3.2', 'Correlation from covariance', () => {
    const sa = R(0.1, 0.3, 2), sb = R(0.1, 0.3, 2), rho = R(-0.8, 0.9, 2);
    const cov = rho * sa * sb;
    return { q: `Cov(A,B) = ${f(cov, 5)}, σA = ${f(sa, 2)}, σB = ${f(sb, 2)}. Correlation?`, a: rho, tol: 0.01, unit: '',
      steps: [`$\\rho = \\dfrac{Cov}{\\sigma_A\\sigma_B} = \\dfrac{${f(cov, 5)}}{${f(sa, 2)}\\times${f(sb, 2)}} = ${f(rho, 2)}$`] };
  });

  // ---------- Reading 4 ----------
  add('ev', '4.1', 'Expected value and standard deviation', () => {
    const p = [R(0.2, 0.4, 2)]; p.push(R(0.2, 0.4, 2)); p.push(+(1 - p[0] - p[1]).toFixed(2));
    const x = [R(10, 25, 0), R(0, 10, 0), R(-15, 0, 0)];
    const e = p.reduce((s, q, i) => s + q * x[i], 0);
    const v = p.reduce((s, q, i) => s + q * (x[i] - e) ** 2, 0);
    return { q: `Scenarios: boom (p=${p[0]}) return ${x[0]}%, normal (p=${p[1]}) ${x[1]}%, recession (p=${p[2]}) ${x[2]}%. Standard deviation of returns (in %)?`, a: Math.sqrt(v), tol: 0.02, unit: '%',
      steps: [`$E(R) = \\sum p_i R_i = ${f(e, 3)}$`, `$\\sigma^2 = \\sum p_i (R_i - E(R))^2 = ${f(v, 3)}$`, `$\\sigma = ${f(Math.sqrt(v), 3)}$`] };
  });
  add('bayes', '4.1', "Bayes' formula", () => {
    const pA = R(0.2, 0.6, 2), pIgA = R(0.5, 0.9, 2), pIgN = R(0.1, 0.4, 2);
    const pI = pIgA * pA + pIgN * (1 - pA);
    const post = pIgA * pA / pI;
    return { q: `Prior probability that a firm beats earnings: ${pA}. If it beats, the probability of an early guidance raise is ${pIgA}; if not, ${pIgN}. A guidance raise is observed. Updated probability that it beats (in decimal)?`, a: post, tol: 0.002, unit: '',
      steps: [`$P(I) = ${pIgA}\\times${pA} + ${pIgN}\\times${f(1 - pA, 2)} = ${f(pI, 4)}$`, `$P(A|I) = \\dfrac{P(I|A)P(A)}{P(I)} = \\dfrac{${f(pIgA * pA, 4)}}{${f(pI, 4)}} = ${f(post, 4)}$`] };
  });

  // ---------- Reading 5 ----------
  add('port2', '5.1', 'Two-asset portfolio standard deviation', () => {
    const w = R(0.2, 0.8, 2), sa = R(0.1, 0.3, 2), sb = R(0.05, 0.25, 2), rho = R(-0.5, 0.9, 1);
    const v = w * w * sa * sa + (1 - w) ** 2 * sb * sb + 2 * w * (1 - w) * rho * sa * sb;
    return { q: `w_A = ${w}, w_B = ${f(1 - w, 2)}, σA = ${pc(sa, 0)}, σB = ${pc(sb, 0)}, ρ = ${rho}. Portfolio standard deviation (in %)?`, a: Math.sqrt(v) * 100, tol: 0.05, unit: '%',
      steps: ['$\\sigma_p^2 = w_A^2\\sigma_A^2 + w_B^2\\sigma_B^2 + 2w_Aw_B\\rho\\sigma_A\\sigma_B$', `$= ${f(v, 5)}$ → $\\sigma_p = ${pc(Math.sqrt(v))}$`, 'Any ρ < 1 gives σp below the weighted average of σs: diversification.'] };
  });
  add('sfr', '5.1', "Roy's safety-first ratio", () => {
    const e = R(0.06, 0.14, 3), s = R(0.08, 0.25, 2), rl = R(0.0, 0.04, 2);
    const sf = (e - rl) / s;
    return { q: `Portfolio: E(R) = ${pc(e, 1)}, σ = ${pc(s, 0)}. Minimum acceptable return ${pc(rl, 0)}. Safety-first ratio?`, a: sf, tol: 0.005, unit: '',
      steps: [`$SFRatio = \\dfrac{E(R_p) - R_L}{\\sigma_p} = \\dfrac{${f(e, 3)} - ${f(rl, 2)}}{${f(s, 2)}} = ${f(sf, 3)}$`, 'Choose the portfolio with the highest SFRatio (lowest probability of falling below R_L, under normality).'] };
  });
  add('covjoint', '5.1', 'Covariance from a joint probability table', () => {
    const p = [0.3, 0.4, 0.3]; const ra = [R(15, 25, 0), R(5, 12, 0), R(-10, 0, 0)], rb = [R(8, 15, 0), R(3, 8, 0), R(-5, 2, 0)];
    const ea = p.reduce((s, q, i) => s + q * ra[i], 0), eb = p.reduce((s, q, i) => s + q * rb[i], 0);
    const cov = p.reduce((s, q, i) => s + q * (ra[i] - ea) * (rb[i] - eb), 0);
    return { q: `States with probabilities 0.3 / 0.4 / 0.3. Returns A: ${ra.join(', ')} (%); returns B: ${rb.join(', ')} (%). Covariance (in %²)?`, a: cov, tol: 0.05, unit: '%²',
      steps: [`$E(R_A) = ${f(ea, 2)}$, $E(R_B) = ${f(eb, 2)}$`, `$Cov = \\sum p_i (R_{A,i} - E_A)(R_{B,i} - E_B) = ${f(cov, 3)}$`] };
  });

  // ---------- Reading 6 ----------
  add('lognorm', '6.1', 'Continuously compounded over several periods', () => {
    const r = [R(-0.05, 0.08, 3), R(-0.05, 0.08, 3), R(-0.05, 0.08, 3)];
    const s = r.reduce((a, b) => a + b, 0);
    return { q: `Monthly continuously compounded returns: ${r.map(x => pc(x, 1)).join(', ')}. What is the 3-month holding period return (in %, not continuous)?`, a: (Math.exp(s) - 1) * 100, tol: 0.02, unit: '%',
      steps: [`Continuous returns add: $r_{0,3} = ${pc(s, 2)}$`, `$HPR = e^{${f(s, 4)}} - 1 = ${pc(Math.exp(s) - 1)}$`] };
  });

  // ---------- Reading 7 ----------
  add('se', '7.1', 'Standard error of the sample mean', () => {
    const s = R(5, 25, 1), n = pick([25, 36, 49, 64, 100, 144]);
    return { q: `Sample standard deviation ${s}%, n = ${n}. Standard error of the mean?`, a: s / Math.sqrt(n), tol: 0.005, unit: '%',
      steps: [`$s_{\\bar X} = s/\\sqrt n = ${s}/${Math.sqrt(n)} = ${f(s / Math.sqrt(n), 3)}$`] };
  });
  add('ci', '7.1', 'Confidence interval for the mean (z)', () => {
    const m = R(4, 12, 1), s = R(8, 20, 1), n = pick([36, 49, 64, 100]); const lv = pick([[90, 1.645], [95, 1.96], [99, 2.575]]);
    const se = s / Math.sqrt(n), up = m + lv[1] * se;
    return { q: `Sample mean ${m}%, σ = ${s}%, n = ${n}. Upper bound of the ${lv[0]}% confidence interval?`, a: up, tol: 0.01, unit: '%',
      steps: [`SE $= ${s}/${Math.sqrt(n)} = ${f(se, 3)}$`, `Reliability factor $z_{\\alpha/2} = ${lv[1]}$`, `Upper $= ${m} + ${lv[1]}\\times${f(se, 3)} = ${f(up, 3)}$`] };
  });

  // ---------- Reading 8 ----------
  add('ttest', '8.1', 'Test statistic for a mean', () => {
    const m = R(1, 4, 2), mu0 = 0, s = R(3, 9, 2), n = pick([25, 36, 49, 64]);
    const t = (m - mu0) / (s / Math.sqrt(n));
    return { q: `H0: μ = 0. Sample mean ${m}%, s = ${s}%, n = ${n}. Value of the t-statistic?`, a: t, tol: 0.01, unit: '',
      steps: [`$t = \\dfrac{\\bar X - \\mu_0}{s/\\sqrt n} = \\dfrac{${m}}{${s}/${Math.sqrt(n)}} = ${f(t, 3)}$`, `df = ${n - 1}. Reject H0 if |t| > critical value (≈ 2.0 at 5%, two-tailed, large n).`] };
  });
  add('chi', '8.2', 'Test of a single variance (χ²)', () => {
    const n = I(20, 40), s = R(4, 9, 1), s0 = R(4, 9, 1);
    const c = (n - 1) * s * s / (s0 * s0);
    return { q: `H0: σ² = ${s0}². Sample of n = ${n}, s = ${s}. χ² statistic?`, a: c, tol: 0.05, unit: '',
      steps: [`$\\chi^2 = \\dfrac{(n-1)s^2}{\\sigma_0^2} = \\dfrac{${n - 1}\\times${f(s * s, 2)}}{${f(s0 * s0, 2)}} = ${f(c, 3)}$`, `df = ${n - 1}`] };
  });
  add('ftest', '8.2', 'Test of equal variances (F)', () => {
    const s1 = R(4, 10, 1), s2 = R(4, 10, 1); const big = Math.max(s1, s2), sm = Math.min(s1, s2);
    return { q: `Two samples: s₁ = ${s1}, s₂ = ${s2}. F-statistic for H0: σ₁² = σ₂² (larger variance on top)?`, a: big * big / (sm * sm), tol: 0.005, unit: '',
      steps: [`$F = s_{larger}^2/s_{smaller}^2 = ${f(big * big, 2)}/${f(sm * sm, 2)} = ${f(big * big / (sm * sm), 3)}$`] };
  });
  add('corrtest', '9.1', 'Test of a correlation coefficient', () => {
    const r = R(0.15, 0.6, 2), n = I(20, 60);
    const t = r * Math.sqrt(n - 2) / Math.sqrt(1 - r * r);
    return { q: `Sample correlation r = ${r}, n = ${n}. t-statistic for H0: ρ = 0?`, a: t, tol: 0.01, unit: '',
      steps: [`$t = \\dfrac{r\\sqrt{n-2}}{\\sqrt{1-r^2}} = \\dfrac{${r}\\sqrt{${n - 2}}}{\\sqrt{1-${f(r * r, 4)}}} = ${f(t, 3)}$`, `df = n − 2 = ${n - 2}`] };
  });
  add('chicont', '9.1', 'Contingency table: expected frequency', () => {
    const row = I(40, 120), col = I(30, 100), tot = I(200, 400);
    return { q: `In a contingency table, a row total is ${row}, a column total is ${col}, and the grand total is ${tot}. Expected frequency of that cell?`, a: row * col / tot, tol: 0.01, unit: '',
      steps: [`$E_{ij} = \\dfrac{\\text{row}_i \\times \\text{col}_j}{\\text{total}} = \\dfrac{${row}\\times${col}}{${tot}} = ${f(row * col / tot, 2)}$`, 'Then χ² = Σ (O − E)²/E with (r − 1)(c − 1) df.'] };
  });

  // ---------- Reading 10 ----------
  add('ols', '10.1', 'Regression slope and intercept', () => {
    const sx = R(2, 6, 1), sy = R(3, 10, 1), r = R(0.3, 0.9, 2), mx = R(2, 8, 1), my = R(3, 12, 1);
    const b1 = r * sy / sx, b0 = my - b1 * mx;
    return { q: `Cov(X,Y) = ${f(r * sx * sy, 3)}, Var(X) = ${f(sx * sx, 2)}, mean X = ${mx}, mean Y = ${my}. Estimated intercept b₀?`, a: b0, tol: 0.01, unit: '',
      steps: [`$\\hat b_1 = Cov(X,Y)/Var(X) = ${f(r * sx * sy, 3)}/${f(sx * sx, 2)} = ${f(b1, 4)}$`, `$\\hat b_0 = \\bar Y - \\hat b_1 \\bar X = ${my} - ${f(b1, 4)}\\times${mx} = ${f(b0, 4)}$`] };
  });
  add('anova', '10.2', 'R², SEE and F from ANOVA', () => {
    const n = I(20, 60), sst = R(200, 800, 0), r2 = R(0.2, 0.8, 2); const rss = sst * r2, sse = sst - rss;
    const F = (rss / 1) / (sse / (n - 2)), see = Math.sqrt(sse / (n - 2));
    return { q: `Simple regression, n = ${n}. SST = ${sst}, SSR (explained) = ${f(rss, 1)}. What is the F-statistic?`, a: F, tol: 0.05, unit: '',
      steps: [`SSE = SST − SSR = ${f(sse, 1)}`, `$R^2 = SSR/SST = ${f(r2, 2)}$`, `MSR = SSR/1 = ${f(rss, 1)}; MSE = SSE/(n−2) = ${f(sse / (n - 2), 3)}`, `$F = MSR/MSE = ${f(F, 2)}$; SEE = √MSE = ${f(see, 3)}`] };
  });
  add('predict', '10.3', 'Predicted value from a regression', () => {
    const b0 = R(-2, 3, 2), b1 = R(0.3, 1.8, 2), x = R(1, 10, 1);
    return { q: `Ŷ = ${b0} + ${b1}X. Predicted Y when X = ${x}?`, a: b0 + b1 * x, tol: 0.01, unit: '',
      steps: [`$\\hat Y = ${b0} + ${b1}\\times${x} = ${f(b0 + b1 * x, 3)}$`] };
  });
  add('loglin', '10.3', 'Log-lin model prediction', () => {
    const b0 = R(0.5, 2, 2), b1 = R(0.05, 0.3, 2), x = R(1, 6, 1);
    const y = Math.exp(b0 + b1 * x);
    return { q: `Log-lin model: ln Y = ${b0} + ${b1}X. Predicted Y for X = ${x}?`, a: y, tol: 0.01, unit: '',
      steps: [`$\\ln \\hat Y = ${b0} + ${b1}\\times${x} = ${f(b0 + b1 * x, 4)}$`, `$\\hat Y = e^{${f(b0 + b1 * x, 4)}} = ${f(y, 3)}$`, 'Remember to take the antilog (e^x) to go back to Y.'] };
  });

  // ---------- Economics ----------
  add('elast', '12.1', 'Own-price elasticity of demand', () => {
    const a = R(50, 200, 0), b = R(1, 6, 1), p = R(5, a / b / 1.5, 1);
    const q = a - b * p, e = -b * p / q;
    return { q: `Demand: Q = ${a} − ${b}P. Own-price elasticity at P = ${p}?`, a: e, tol: 0.01, unit: '',
      steps: [`Q = ${f(q, 2)}`, `$E_P = \\dfrac{\\Delta Q}{\\Delta P}\\cdot\\dfrac{P}{Q} = -${b}\\times\\dfrac{${p}}{${f(q, 2)}} = ${f(e, 3)}$`, Math.abs(e) > 1 ? 'Elastic (|E| > 1): a price cut raises total revenue.' : 'Inelastic (|E| < 1): a price rise raises total revenue.'] };
  });
  add('hhi', '12.3', 'Herfindahl-Hirschman Index', () => {
    const s = [R(0.15, 0.35, 2), R(0.1, 0.25, 2), R(0.05, 0.15, 2), R(0.05, 0.1, 2)];
    const h = s.reduce((a, x) => a + x * x, 0);
    return { q: `The four largest firms have market shares ${s.map(x => pc(x, 0)).join(', ')}. 4-firm HHI (in decimal)?`, a: h, tol: 0.0005, unit: '',
      steps: [`$HHI = \\sum s_i^2 = ${s.map(x => f(x, 2) + '^2').join(' + ')} = ${f(h, 4)}$`, `N-firm concentration ratio = ${pc(s.reduce((a, x) => a + x, 0), 0)}. HHI reacts to mergers among the top firms; the concentration ratio may not.`] };
  });
  add('fiscmult', '14.2', 'Fiscal multiplier', () => {
    const c = R(0.6, 0.9, 2), t = R(0.15, 0.35, 2), g = I(10, 100);
    const m = 1 / (1 - c * (1 - t));
    return { q: `MPC = ${c}, tax rate t = ${t}. Increase in government spending of ${g} bn. Change in GDP (bn)?`, a: g * m, tol: 0.1, unit: 'bn',
      steps: [`$\\text{Multiplier} = \\dfrac{1}{1 - MPC(1-t)} = \\dfrac{1}{1 - ${c}\\times${f(1 - t, 2)}} = ${f(m, 3)}$`, `ΔGDP = ${g} × ${f(m, 3)} = ${f(g * m, 2)}`] };
  });
  add('moneymult', '15.1', 'Money multiplier', () => {
    const rr = pick([0.05, 0.08, 0.1, 0.2, 0.25]), d = I(10, 500);
    return { q: `Reserve requirement ${pc(rr, 0)}. A new deposit of ${d} m. Maximum total increase in the money supply (m)?`, a: d / rr, tol: 0.1, unit: 'm',
      steps: [`Money multiplier $= 1/rr = ${f(1 / rr, 2)}$`, `ΔM = ${d} × ${f(1 / rr, 2)} = ${f(d / rr, 2)}`] };
  });
  add('fisher', '15.2', 'Neutral rate / Fisher', () => {
    const g = R(0.01, 0.03, 3), pi = R(0.015, 0.03, 3);
    return { q: `Trend real growth ${pc(g, 1)} and inflation target ${pc(pi, 1)}. Neutral nominal policy rate (in %)?`, a: (g + pi) * 100, tol: 0.01, unit: '%',
      steps: [`$R_{neutral} = r_{trend} + \\pi_{target} = ${pc(g, 1)} + ${pc(pi, 1)} = ${pc(g + pi, 1)}$`] };
  });
  add('cross', '19.1', 'Cross rate', () => {
    const a = R(0.85, 1.0, 4), b = R(1.25, 1.45, 4);
    return { q: `EUR/USD = ${f(a, 4)} (EUR per USD) and USD/GBP = ${f(b, 4)} (USD per GBP). What is EUR/GBP (EUR per GBP)?`, a: a * b, tol: 0.0005, unit: '',
      steps: ['Chain so that USD cancels: (EUR/USD) × (USD/GBP) = EUR/GBP', `${f(a, 4)} × ${f(b, 4)} = ${f(a * b, 4)}`] };
  });
  add('fxchg', '19.1', 'Percentage change of a currency', () => {
    const s0 = R(1.1, 1.4, 4), s1 = +(s0 * R(0.9, 1.1, 3)).toFixed(4);
    const base = s1 / s0 - 1, price = s0 / s1 - 1;
    return { q: `USD/EUR (USD per EUR) moves from ${f(s0, 4)} to ${f(s1, 4)}. % change in the value of the USD (in %)?`, a: price * 100, tol: 0.02, unit: '%',
      steps: [`EUR (base) change $= ${f(s1, 4)}/${f(s0, 4)} - 1 = ${pc(base)}$`, `USD (price currency): invert the quotes → \\$${f(s0, 4)}/${f(s1, 4)} - 1 = ${pc(price)}$`, 'The two % changes are not symmetric.'] };
  });
  add('fwdpts', '19.1', 'Forward points / premium', () => {
    const s = R(1.05, 1.35, 4), rp = R(0.01, 0.05, 3), rb = R(0.01, 0.05, 3), days = pick([90, 180, 360]);
    const F = s * (1 + rp * days / 360) / (1 + rb * days / 360);
    return { q: `Spot (price/base) = ${f(s, 4)}. ${days}-day rates: price currency ${pc(rp, 1)}, base currency ${pc(rb, 1)} (actual/360). Forward points (in pips, ×10,000)?`, a: (F - s) * 10000, tol: 1, unit: 'pips',
      steps: [`$F = S\\dfrac{1 + i_p (d/360)}{1 + i_b (d/360)} = ${f(F, 4)}$`, `Points = (F − S) × 10,000 = ${f((F - s) * 10000, 1)}`, 'Base currency trades at a forward premium if F > S (i.e. if i_price > i_base).'] };
  });

  // ---------- Corporate Issuers ----------
  add('ccc', '23.1', 'Cash conversion cycle', () => {
    const dio = I(30, 90), dso = I(20, 70), dpo = I(20, 60);
    return { q: `Days of inventory on hand ${dio}, days of sales outstanding ${dso}, number of days of payables ${dpo}. Cash conversion cycle (days)?`, a: dio + dso - dpo, tol: 0.1, unit: 'days',
      steps: [`CCC = DOH + DSO − DPO = ${dio} + ${dso} − ${dpo} = ${dio + dso - dpo}`, 'A shorter cycle means less working capital to finance.'] };
  });
  add('ratios', '23.1', 'Liquidity ratios', () => {
    const cash = I(10, 50), sec = I(5, 30), rec = I(20, 80), inv = I(30, 100), cl = I(60, 160);
    return { q: `Cash ${cash}, marketable securities ${sec}, receivables ${rec}, inventory ${inv}, current liabilities ${cl}. Quick ratio?`, a: (cash + sec + rec) / cl, tol: 0.005, unit: '',
      steps: [`Current ratio = ${cash + sec + rec + inv}/${cl} = ${f((cash + sec + rec + inv) / cl, 3)}`, `Quick ratio = (cash + securities + receivables)/CL = ${cash + sec + rec}/${cl} = ${f((cash + sec + rec) / cl, 3)}`, `Cash ratio = ${cash + sec}/${cl} = ${f((cash + sec) / cl, 3)}`] };
  });
  add('tradecredit', '23.1', 'Cost of forgoing a trade discount', () => {
    const d = pick([1, 2, 3]), dd = pick([10, 15]), net = pick([30, 45, 60]);
    const c = Math.pow(1 + d / (100 - d), 365 / (net - dd)) - 1;
    return { q: `Terms ${d}/${dd} net ${net}. Effective annual cost of not taking the discount (in %)?`, a: c * 100, tol: 0.05, unit: '%',
      steps: [`$\\text{Cost} = \\left(1 + \\dfrac{${d}}{${100 - d}}\\right)^{365/(${net}-${dd})} - 1 = ${pc(c)}$`, 'If the firm can borrow below this rate, it should take the discount.'] };
  });
  add('npv', '24.1', 'NPV of a project', () => {
    const c0 = I(500, 2000), r = R(0.06, 0.14, 2), n = I(3, 5); const cfs = [-c0]; for (let t = 1; t <= n; t++) cfs.push(Math.round(c0 * R(0.2, 0.45, 2)));
    const v = npv(r, cfs);
    return { q: `Initial outlay ${c0}; cash flows ${cfs.slice(1).join(', ')} at the end of years 1–${n}. Cost of capital ${pc(r, 0)}. NPV?`, a: v, tol: 0.5, unit: '',
      steps: [`$NPV = -${c0} + \\sum_{t=1}^{${n}} \\dfrac{CF_t}{(1+${f(r, 2)})^t} = ${f(v)}$`, v > 0 ? 'NPV > 0 → accept: the project adds value.' : 'NPV < 0 → reject.'] };
  });
  add('irrp', '24.1', 'IRR of a project', () => {
    const c0 = I(500, 2000), n = I(3, 5); const cfs = [-c0]; for (let t = 1; t <= n; t++) cfs.push(Math.round(c0 * R(0.25, 0.45, 2)));
    const v = irr(cfs);
    return { q: `Outlay ${c0}; cash flows ${cfs.slice(1).join(', ')} (years 1–${n}). IRR (in %)?`, a: v * 100, tol: 0.05, unit: '%',
      steps: [`IRR is the rate where NPV = 0 → CF0 = −${c0}, ${cfs.slice(1).map((c, i) => 'C' + (i + 1) + '=' + c).join(', ')} → IRR = ${pc(v)}`] };
  });
  add('roic', '24.2', 'ROIC vs cost of capital', () => {
    const nopat = I(50, 200), ic = I(400, 1500), wacc = R(0.06, 0.12, 2);
    return { q: `After-tax operating profit ${nopat}, average invested capital ${ic}. ROIC (in %)?`, a: nopat / ic * 100, tol: 0.02, unit: '%',
      steps: [`ROIC = after-tax operating profit / average invested capital = ${nopat}/${ic} = ${pc(nopat / ic)}`, `Versus a cost of capital of ${pc(wacc, 0)}: ${nopat / ic > wacc ? 'value is created' : 'value is destroyed'}.`] };
  });
  add('wacc', '25.1', 'WACC', () => {
    const wd = R(0.2, 0.6, 2), rd = R(0.03, 0.08, 3), t = R(0.2, 0.35, 2), re = R(0.08, 0.15, 3);
    const w = wd * rd * (1 - t) + (1 - wd) * re;
    return { q: `Target weights: debt ${pc(wd, 0)}, equity ${pc(1 - wd, 0)}. Pre-tax cost of debt ${pc(rd, 1)}, tax rate ${pc(t, 0)}, cost of equity ${pc(re, 1)}. WACC (in %)?`, a: w * 100, tol: 0.02, unit: '%',
      steps: [`$WACC = w_d r_d (1-t) + w_e r_e$`, `$= ${f(wd, 2)}\\times${f(rd, 3)}\\times${f(1 - t, 2)} + ${f(1 - wd, 2)}\\times${f(re, 3)} = ${pc(w)}$`] };
  });
  add('capm', '25.1', 'Cost of equity (CAPM)', () => {
    const rf = R(0.01, 0.05, 3), b = R(0.6, 1.6, 2), mrp = R(0.04, 0.07, 3);
    return { q: `Risk-free rate ${pc(rf, 1)}, beta ${b}, equity risk premium ${pc(mrp, 1)}. Cost of equity (in %)?`, a: (rf + b * mrp) * 100, tol: 0.02, unit: '%',
      steps: [`$r_e = R_f + \\beta[E(R_m) - R_f] = ${f(rf, 3)} + ${b}\\times${f(mrp, 3)} = ${pc(rf + b * mrp)}$`] };
  });
  add('mm2', '25.2', 'MM Proposition II (with taxes)', () => {
    const r0 = R(0.08, 0.12, 3), rd = R(0.03, 0.06, 3), de = R(0.2, 1.5, 2), t = R(0.2, 0.3, 2);
    const re = r0 + (r0 - rd) * (1 - t) * de;
    return { q: `Unlevered cost of capital r₀ = ${pc(r0, 1)}, cost of debt ${pc(rd, 1)}, D/E = ${de}, tax rate ${pc(t, 0)}. Cost of levered equity (in %)?`, a: re * 100, tol: 0.02, unit: '%',
      steps: [`$r_e = r_0 + (r_0 - r_d)(1 - t)\\dfrac{D}{E}$`, `$= ${f(r0, 3)} + (${f(r0, 3)} - ${f(rd, 3)})(${f(1 - t, 2)})(${de}) = ${pc(re)}$`, 'Without taxes, drop the (1 − t) term.'] };
  });
  add('mm1', '25.2', 'MM Proposition I (with taxes)', () => {
    const vu = I(500, 2000), d = I(100, 800), t = R(0.2, 0.35, 2);
    return { q: `Unlevered firm value ${vu}. The firm issues ${d} of debt (to buy back shares). Tax rate ${pc(t, 0)}. Value of the levered firm?`, a: vu + t * d, tol: 0.5, unit: '',
      steps: [`$V_L = V_U + tD = ${vu} + ${f(t, 2)}\\times${d} = ${f(vu + t * d)}$`, 'The debt tax shield (tD) adds value; costs of financial distress ignored here.'] };
  });

  window.GENS = G;
  window.GEN_UTIL = { f, pc };
})();
