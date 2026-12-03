// FSRS-5 scheduler (Free Spaced Repetition Scheduler, open-spaced-repetition project).
// Default published weights. Grades: 1 = Again, 2 = Hard, 3 = Good, 4 = Easy.
(function () {
  const W = [0.40255, 1.18385, 3.173, 15.69105, 7.1949, 0.5345, 1.4604, 0.0046, 1.54575, 0.1192,
    1.01925, 1.9395, 0.11, 0.29605, 2.2698, 0.2315, 2.9898, 0.51655, 0.6621];
  const DECAY = -0.5;
  const FACTOR = 19 / 81;
  const DAY = 86400000;
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  const retrievability = (elapsedDays, S) => Math.pow(1 + FACTOR * elapsedDays / S, DECAY);
  const initS = g => Math.max(W[g - 1], 0.1);
  const initD = g => clamp(W[4] - Math.exp(W[5] * (g - 1)) + 1, 1, 10);
  function nextD(D, g) {
    const delta = -W[6] * (g - 3);
    const dp = D + delta * (10 - D) / 9;
    return clamp(W[7] * initD(4) + (1 - W[7]) * dp, 1, 10);
  }
  function recallS(D, S, R, g) {
    const hard = g === 2 ? W[15] : 1;
    const easy = g === 4 ? W[16] : 1;
    return S * (Math.exp(W[8]) * (11 - D) * Math.pow(S, -W[9]) * (Math.exp(W[10] * (1 - R)) - 1) * hard * easy + 1);
  }
  function forgetS(D, S, R) {
    const s = W[11] * Math.pow(D, -W[12]) * (Math.pow(S + 1, W[13]) - 1) * Math.exp(W[14] * (1 - R));
    return Math.min(s, S);
  }
  const shortTermS = (S, g) => S * Math.exp(W[17] * (g - 3 + W[18]));

  function intervalDays(S, retention) {
    return S / FACTOR * (Math.pow(retention, 1 / DECAY) - 1);
  }

  // card state: {d, s, last (ms), due (ms), reps, lapses}
  // opts: {retention, maxDays, now}
  function review(state, g, opts) {
    const now = opts.now || Date.now();
    const st = Object.assign({ reps: 0, lapses: 0 }, state || {});
    if (!st.s) {
      st.d = initD(g);
      st.s = initS(g);
    } else {
      const elapsed = Math.max(0, (now - st.last) / DAY);
      if (elapsed < 0.5) {
        st.s = shortTermS(st.s, g);
      } else {
        const R = retrievability(elapsed, st.s);
        st.s = g === 1 ? forgetS(st.d, st.s, R) : recallS(st.d, st.s, R, g);
      }
      st.d = nextD(st.d, g);
    }
    st.reps += 1;
    if (g === 1) st.lapses += 1;
    st.last = now;
    let ivl;
    if (g === 1) ivl = 0; // relearn in the same session (successive relearning criterion)
    else {
      ivl = Math.max(1, Math.round(intervalDays(st.s, opts.retention || 0.9)));
      if (g === 2) ivl = Math.max(1, Math.min(ivl, Math.round(intervalDays(st.s, opts.retention || 0.9) * 0.8)));
      if (opts.maxDays) ivl = Math.min(ivl, Math.max(1, opts.maxDays));
    }
    st.ivl = ivl;
    st.due = g === 1 ? now + 10 * 60000 : startOfDay(now) + ivl * DAY;
    return st;
  }

  function startOfDay(t) {
    const d = new Date(t);
    d.setHours(4, 0, 0, 0); // day rolls over at 4am
    if (new Date(t).getHours() < 4) d.setDate(d.getDate() - 1);
    return d.getTime();
  }

  function currentR(state, now) {
    if (!state || !state.s) return 0;
    return retrievability(Math.max(0, ((now || Date.now()) - state.last) / DAY), state.s);
  }

  function preview(state, opts) {
    return [1, 2, 3, 4].map(g => review(state, g, opts).ivl);
  }

  window.FSRS = { review, currentR, preview, startOfDay, DAY };
})();
