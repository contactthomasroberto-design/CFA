// Content registry. Every reading file calls CFA.reading({...}).
// All study material in /content is original (written for this app); the book itself
// is never stored in the repo — it is loaded locally from your own PDF (see Réglages).
//
// Module format:
//  id, title, pages:[first,last] (PDF page numbers of your SchweserNotes file),
//  los: [string], notes: markdown (+ $KaTeX$), recall: [key points for free recall],
//  cards: text block, one card per line  "front :: back"   (prefix "why:" = elaboration card)
//  mcq: blocks separated by a blank line:
//        question            (prefix "!" = also used as a pre-test question)
//        + correct option
//        - wrong option
//        ? explanation
//  gens: ids of numeric problem generators (js/gens.js)
(function () {
  const readings = [];
  function hash(s) {
    let h = 2166136261;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(36);
  }
  function parseCards(mid, txt) {
    if (!txt) return [];
    return txt.split('\n').map(l => l.trim()).filter(l => l && l.includes('::')).map(l => {
      let why = false;
      if (l.startsWith('why:')) { why = true; l = l.slice(4).trim(); }
      const i = l.indexOf('::');
      const front = l.slice(0, i).trim(), back = l.slice(i + 2).trim();
      return { id: mid + ':c' + hash(front), mid, type: 'card', why, front, back };
    });
  }
  function parseMcq(mid, txt) {
    if (!txt) return [];
    return txt.trim().split(/\n\s*\n/).map(b => {
      const lines = b.split('\n').map(l => l.trim()).filter(Boolean);
      let q = [], opts = [], expl = [], pre = false;
      for (const l of lines) {
        if (l.startsWith('+ ')) opts.push({ t: l.slice(2), ok: true });
        else if (l.startsWith('- ')) opts.push({ t: l.slice(2), ok: false });
        else if (l.startsWith('? ')) expl.push(l.slice(2));
        else if (opts.length) expl.push(l);
        else q.push(l);
      }
      let qs = q.join(' ');
      if (qs.startsWith('!')) { pre = true; qs = qs.slice(1).trim(); }
      return { id: mid + ':q' + hash(qs), mid, type: 'mcq', q: qs, opts, expl: expl.join(' '), pre };
    }).filter(x => x.opts.length >= 2);
  }
  window.CFA = {
    readings,
    reading(r) {
      r.modules.forEach(m => {
        m.reading = r.n;
        m.cardItems = parseCards(m.id, m.cards);
        m.mcqItems = parseMcq(m.id, m.mcq);
        m.recall = m.recall || [];
        m.gens = m.gens || [];
        m.los = m.los || [];
      });
      readings.push(r);
      readings.sort((a, b) => a.n - b.n);
    },
    modules() { return readings.flatMap(r => r.modules); },
    module(id) { return this.modules().find(m => m.id === id); },
    items() { return this.modules().flatMap(m => m.cardItems.concat(m.mcqItems)); },
    item(id) {
      const mid = id.split(':')[0];
      const m = this.module(mid);
      return m && m.cardItems.concat(m.mcqItems).find(x => x.id === id);
    },
    topics: {
      quant: 'Quantitative Methods',
      econ: 'Economics',
      corp: 'Corporate Issuers'
    }
  };
})();
