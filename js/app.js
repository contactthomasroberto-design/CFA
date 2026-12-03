// CFA L1 · Book 1 — study app (vanilla JS, no build step)
(function () {
  const $ = (s, el = document) => el.querySelector(s);
  const h = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const md = (s) => MD.md(s);
  const il = (s) => MD.inline(s || '');
  const app = $('#app');
  const DAY = FSRS.DAY;
  const S = () => Store.s;
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fmtH = m => { const hh = Math.floor(m / 60), mm = Math.round(m % 60); return hh ? `${hh} h ${String(mm).padStart(2, '0')}` : `${mm} min`; };
  const STEPS = [
    ['pre', 'Prétest'], ['read', 'Lecture'], ['recall', 'Rappel libre'], ['cards', 'Cartes'], ['calc', 'Calculs'], ['mcq', 'QCM']
  ];

  // ---------------- active-time tracker ----------------
  let lastAct = Date.now(), ctxModule = null, acc = 0;
  ['click', 'keydown', 'touchstart', 'scroll'].forEach(e => document.addEventListener(e, () => lastAct = Date.now(), { passive: true }));
  setInterval(() => {
    if (document.hidden || Date.now() - lastAct > 120000) return;
    acc += 15;
    if (acc >= 60) { Store.addMinutes(ctxModule, 1); acc -= 60; }
  }, 15000);

  // ---------------- helpers on state ----------------
  function opts() {
    const st = S().settings; let maxDays = 0;
    if (st.examDate) maxDays = Math.max(1, Math.round((new Date(st.examDate).getTime() - Date.now()) / DAY));
    return { retention: +st.retention || 0.9, maxDays };
  }
  const itemState = id => S().items[id];
  function isLearned(m) { const st = S().modules[m.id]; return !!(st && st.steps.cards); }
  function moduleItems(m) { return m.cardItems.concat(m.mcqItems); }
  function moduleMastery(m) {
    const items = moduleItems(m); if (!items.length) return 0;
    const now = Date.now();
    return Math.round(100 * items.reduce((s, it) => s + FSRS.currentR(itemState(it.id), now), 0) / items.length);
  }
  function moduleStatus(m) {
    const st = S().modules[m.id];
    if (!st || !Object.keys(st.steps).length) return 'new';
    if (!st.steps.cards) return 'progress';
    const days = (st.days || []).length;
    if (days >= 3 && moduleMastery(m) >= 85) return 'mastered';
    return 'learned';
  }
  const STATUS = { new: 'À commencer', progress: 'En cours', learned: 'Appris', mastered: 'Maîtrisé' };
  function dueItems() {
    const now = Date.now();
    const learned = new Set(CFA.modules().filter(isLearned).map(m => m.id));
    return CFA.items().filter(it => learned.has(it.mid) && itemState(it.id) && itemState(it.id).due <= now + 0);
  }
  function interleave(items) {
    // shuffle then avoid two consecutive items from the same module when possible
    let pool = shuffle(items), out = [];
    while (pool.length) {
      const last = out.length ? out[out.length - 1].mid : null;
      let i = pool.findIndex(x => x.mid !== last);
      if (i < 0) i = 0;
      out.push(pool.splice(i, 1)[0]);
    }
    return out;
  }
  function nextModule() { return CFA.modules().find(m => moduleStatus(m) === 'progress') || CFA.modules().find(m => moduleStatus(m) === 'new'); }
  function totalMinutes() { return Object.values(S().days).reduce((a, b) => a + b, 0) + (+S().settings.startHours || 0) * 60; }
  function streak() {
    let n = 0, t = Date.now();
    for (; ;) { const k = Store.dayKey(t); if ((S().days[k] || 0) >= 1) { n++; t -= DAY; } else if (n === 0 && k === Store.dayKey()) { t -= DAY; } else break; if (n > 999) break; }
    return n;
  }
  function daysToExam() { const d = S().settings.examDate; if (!d) return null; return Math.ceil((new Date(d).getTime() - Date.now()) / DAY); }

  // ---------------- router ----------------
  const routes = [];
  const route = (re, fn) => routes.push([re, fn]);
  function go(path) { location.hash = path; }
  function render() {
    const path = location.hash.slice(1) || '/';
    ctxModule = null;
    document.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', !!(path === a.getAttribute('href').slice(1) || (a.dataset.p && path.startsWith(a.dataset.p)))));
    for (const [re, fn] of routes) { const m = path.match(re); if (m) { window.scrollTo(0, 0); fn(...m.slice(1)); return; } }
    app.innerHTML = '<p>Page introuvable.</p>';
  }
  window.addEventListener('hashchange', render);

  // ---------------- HOME ----------------
  route(/^\/$/, () => {
    const due = dueItems().length, nm = nextModule(), mods = CFA.modules();
    const counts = { new: 0, progress: 0, learned: 0, mastered: 0 }; mods.forEach(m => counts[moduleStatus(m)]++);
    const today = S().days[Store.dayKey()] || 0, goal = +S().settings.dailyMinutes || 90;
    const tot = totalMinutes(), target = (+S().settings.targetHours || 400) * 60;
    const dte = daysToExam();
    app.innerHTML = `
      <section class="hero">
        <div>
          <p class="eyebrow">${new Date().toLocaleDateString('fr-CH', { weekday: 'long', day: 'numeric', month: 'long' })}</p>
          <h1>Session du jour</h1>
          <p class="muted">${dte != null ? `Examen dans <strong>${dte}</strong> jours.` : `<a href="#/reglages">Ajoute la date d'examen</a> pour caler le planning.`}</p>
        </div>
        <div class="ring" style="--p:${Math.min(100, Math.round(today / goal * 100))}">
          <span>${Math.round(today)}<small>/${goal} min</small></span>
        </div>
      </section>
      <div class="plan">
        <a class="step-card ${due ? '' : 'done'}" href="#/revision">
          <span class="num">1</span>
          <div><h3>Révisions espacées</h3><p class="muted">${due ? `${due} élément${due > 1 ? 's' : ''} à revoir, tous chapitres mélangés` : 'Rien à revoir pour l\'instant'}</p></div>
          <span class="go">${due ? 'Commencer →' : '✓'}</span>
        </a>
        ${nm ? `<a class="step-card" href="#/m/${nm.id}">
          <span class="num">2</span>
          <div><h3>${moduleStatus(nm) === 'progress' ? 'Continuer' : 'Nouveau module'} · ${nm.id}</h3><p class="muted">${h(nm.title)}</p></div>
          <span class="go">Ouvrir →</span>
        </a>` : `<div class="step-card done"><span class="num">2</span><div><h3>Tous les modules sont appris</h3><p class="muted">Place aux révisions et aux examens blancs.</p></div></div>`}
        <a class="step-card" href="#/pratique">
          <span class="num">3</span>
          <div><h3>Calculs mélangés</h3><p class="muted">Problèmes générés à l'infini sur les modules appris</p></div>
          <span class="go">→</span>
        </a>
      </div>
      <p class="hint">Ordre conseillé : révisions d'abord (elles protègent ce que tu sais déjà), puis le nouveau contenu.</p>
      <section class="grid3">
        <div class="stat"><span class="k">${counts.learned + counts.mastered}<small>/${mods.length}</small></span><span class="l">modules appris</span></div>
        <div class="stat"><span class="k">${counts.mastered}</span><span class="l">maîtrisés (3 sessions espacées)</span></div>
        <div class="stat"><span class="k">${streak()}</span><span class="l">jours d'affilée</span></div>
      </section>
      <section class="box">
        <div class="row between"><h3>Heures d'étude</h3><span class="muted">${fmtH(tot)} / ${S().settings.targetHours} h</span></div>
        <div class="bar"><i style="width:${Math.min(100, tot / target * 100)}%"></i></div>
      </section>
      <section class="box">
        <h3>Maîtrise par domaine</h3>
        ${Object.entries(CFA.topics).map(([k, v]) => {
          const ms = mods.filter(m => CFA.readings.find(r => r.n === m.reading).topic === k);
          const p = ms.length ? Math.round(ms.reduce((s, m) => s + moduleMastery(m), 0) / ms.length) : 0;
          return `<div class="trow"><span>${v}</span><div class="bar sm"><i style="width:${p}%"></i></div><span class="muted">${p}%</span></div>`;
        }).join('')}
        <p class="hint">Maîtrise = probabilité moyenne estimée de te souvenir de chaque carte et question aujourd'hui (modèle FSRS).</p>
      </section>`;
  });

  // ---------------- PROGRAMME ----------------
  route(/^\/programme$/, () => {
    app.innerHTML = `<h1>Programme</h1><p class="muted">Book 1 · ${CFA.readings.length} readings · ${CFA.modules().length} modules</p>` +
      Object.entries(CFA.topics).map(([k, v]) => `
        <h2 class="topic">${v}</h2>
        ${CFA.readings.filter(r => r.topic === k).map(r => `
          <div class="reading">
            <div class="rhead"><span class="rn">R${r.n}</span><span>${h(r.title)}</span></div>
            ${r.modules.map(m => {
              const st = moduleStatus(m), mm = moduleMastery(m);
              return `<a class="mrow" href="#/m/${m.id}">
                <span class="dot ${st}"></span>
                <span class="mid">${m.id}</span>
                <span class="mt">${h(m.title)}</span>
                <span class="ms muted">${STATUS[st]}${st !== 'new' && st !== 'progress' ? ' · ' + mm + '%' : ''}</span>
              </a>`;
            }).join('')}
          </div>`).join('')}`).join('');
  });

  // ---------------- MODULE ----------------
  route(/^\/m\/([\d.]+)(?:\/(\w+))?$/, (id, step) => {
    const m = CFA.module(id); if (!m) { app.innerHTML = '<p>Module introuvable.</p>'; return; }
    ctxModule = id;
    const st = Store.mod(id); if (!st.started) { st.started = Date.now(); Store.save(); }
    const steps = STEPS.filter(([k]) => k !== 'calc' || m.gens.length);
    step = step || (steps.find(([k]) => !st.steps[k]) || steps[1])[0];
    const r = CFA.readings.find(x => x.n === m.reading);
    app.innerHTML = `
      <a class="back" href="#/programme">← Programme</a>
      <p class="eyebrow">Reading ${r.n} · ${h(r.title)}</p>
      <h1>${m.id} ${h(m.title)}</h1>
      <nav class="steps">${steps.map(([k, l], i) => `<a href="#/m/${id}/${k}" class="${k === step ? 'on' : ''} ${st.steps[k] ? 'ok' : ''}"><span>${st.steps[k] ? '✓' : i + 1}</span>${l}</a>`).join('')}</nav>
      <div id="stepview"></div>
      <section class="box meta">
        <div class="row between"><h3>Ressenti de maîtrise</h3><span class="muted">${fmtH(st.minutes || 0)} sur ce module</span></div>
        <div class="feel">${[1, 2, 3, 4, 5].map(n => `<button data-f="${n}" class="${st.feel === n ? 'on' : ''}">${n}</button>`).join('')}</div>
        <p class="hint">Ton ressenti (1 = flou, 5 = je pourrais l'enseigner) est comparé à ta maîtrise mesurée (${moduleMastery(m)}%) dans Stats pour repérer les illusions de compétence.</p>
      </section>`;
    app.querySelectorAll('.feel button').forEach(b => b.onclick = () => { st.feel = +b.dataset.f; Store.save(); render(); });
    const v = $('#stepview');
    const nextStep = () => { st.steps[step] = st.steps[step] || Date.now(); Store.save(); const i = steps.findIndex(([k]) => k === step); go(i < steps.length - 1 ? `/m/${id}/${steps[i + 1][0]}` : `/m/${id}/done`); };
    if (step === 'done') return stepDone(v, m);
    ({ pre: stepPre, read: stepRead, recall: stepRecall, cards: stepCards, calc: stepCalc, mcq: stepMcq }[step])(v, m, nextStep);
  });

  function stepPre(v, m, next) {
    let qs = m.mcqItems.filter(q => q.pre);
    if (qs.length < 4) qs = qs.concat(m.mcqItems.filter(q => !q.pre).slice(0, 5 - qs.length));
    v.innerHTML = `<div class="intro"><p><strong>Avant de lire :</strong> réponds à ces questions même si tu ne connais pas la réponse. Se tromper ici est normal et utile : chercher une réponse prépare ton cerveau à la retenir pendant la lecture (effet prétest). Ces réponses ne comptent pas dans tes stats.</p></div><div id="q"></div>`;
    runQueue($('#q', v), shuffle(qs), { key: `m:${m.id}:pre`, mode: 'pre', onEnd: () => `<button class="btn" id="nx">Passer à la lecture →</button>`, after: el => $('#nx', el).onclick = next });
  }

  function stepRead(v, m, next) {
    v.innerHTML = `
      <div class="row gap wrap">
        <button class="btn ghost" id="openbook">📖 Pages du livre (p. ${m.pages[0]}–${m.pages[1]})</button>
      </div>
      <section class="box los"><h3>Ce que tu dois savoir faire (LOS)</h3><ul>${m.los.map(l => `<li>${il(l)}</li>`).join('')}</ul></section>
      <article class="notes">${md(m.notes)}</article>
      ${m.formulas ? `<section class="box formulas"><h3>Formules</h3>${md(m.formulas)}</section>` : ''}
      <div class="intro small"><p>Lis activement : à chaque idée, demande-toi <em>pourquoi c'est vrai</em> et <em>comment ça se relie</em> à ce que tu sais déjà. Évite de relire deux fois : l'étape suivante (rappel libre) est bien plus efficace.</p></div>
      <button class="btn" id="nx">J'ai lu, passer au rappel libre →</button>`;
    $('#openbook', v).onclick = () => Reader.open(m.pages[0], m.pages[1], `${m.id} ${m.title}`);
    $('#nx', v).onclick = next;
  }

  function stepRecall(v, m, next) {
    const st = Store.mod(m.id);
    v.innerHTML = `
      <div class="intro"><p><strong>Rappel libre.</strong> Sans regarder tes notes, écris tout ce dont tu te souviens du module : définitions, formules, liens, exemples. Puis coche les points clés que tu as retrouvés. C'est la forme de test la plus exigeante, donc la plus efficace.</p></div>
      <textarea id="dump" placeholder="Écris ici tout ce que tu retiens…">${h(st.dump || '')}</textarea>
      <button class="btn" id="check">Comparer avec les points clés</button>
      <div id="chk" hidden>
        <h3>Points clés</h3>
        <div class="checks">${m.recall.map((p, i) => `<label><input type="checkbox" data-i="${i}" ${(st.recallChecked || []).includes(i) ? 'checked' : ''}><span>${il(p)}</span></label>`).join('')}</div>
        <p class="muted" id="score"></p>
        <button class="btn" id="nx">Continuer vers les cartes →</button>
      </div>`;
    $('#dump', v).oninput = e => { st.dump = e.target.value; Store.save(); };
    const showChk = () => { $('#chk', v).hidden = false; $('#check', v).hidden = true; st.recallOpen = true; Store.save(); };
    $('#check', v).onclick = showChk;
    if (st.recallOpen) showChk();
    const upd = () => { const n = v.querySelectorAll('.checks input:checked').length; $('#score', v).textContent = `${n}/${m.recall.length} points retrouvés. Les points manqués reviendront dans les cartes.`; st.recallScore = n / m.recall.length; st.recallChecked = [...v.querySelectorAll('.checks input:checked')].map(x => +x.dataset.i); Store.save(); };
    v.querySelectorAll('.checks input').forEach(c => c.onchange = upd);
    $('#nx', v).onclick = next;
  }

  function stepCards(v, m, next) {
    const unseen = m.cardItems.filter(c => !itemState(c.id));
    const items = unseen.length ? unseen : m.cardItems;
    v.innerHTML = `<div class="intro"><p><strong>Apprentissage initial :</strong> ${items.length} cartes. Essaie de formuler la réponse <em>avant</em> de la révéler. Une carte ratée revient dans la session jusqu'à ce que tu la réussisses (réapprentissage jusqu'au critère).</p></div><div id="q"></div>`;
    runQueue($('#q', v), items, { key: `m:${m.id}:cards`, mode: 'learn', onEnd: () => `<button class="btn" id="nx">Continuer →</button>`, after: el => $('#nx', el).onclick = next });
  }

  function stepCalc(v, m, next) {
    const gens = m.gens.map(g => GENS[g]).filter(Boolean);
    v.innerHTML = `<div class="intro"><p><strong>Calculs.</strong> Chaque type commence par un exemple résolu à étudier, puis des problèmes à résoudre seul (nombres aléatoires, donc jamais deux fois le même). Utilise ta calculatrice BA II Plus.</p></div><div id="g"></div><button class="btn ghost" id="nxstep">Passer aux QCM →</button>`;
    const box = $('#g', v);
    let order = [];
    gens.forEach(g => { order.push([g, 'worked'], [g, 'solve'], [g, 'solve']); });
    runGens(box, order, `calc:${m.id}`);
    $('#nxstep', v).onclick = () => { delete (S().sessions || {})[`calc:${m.id}`]; next(); };
  }

  function stepMcq(v, m, next) {
    v.innerHTML = `<div class="intro"><p><strong>QCM.</strong> Indique d'abord ta confiance, puis réponds. Les erreurs commises en étant sûr de soi sont les mieux corrigées : elles seront reprogrammées plus tôt.</p></div><div id="q"></div>`;
    runQueue($('#q', v), shuffle(m.mcqItems), { key: `m:${m.id}:mcq`, mode: 'learn', onEnd: () => `<button class="btn" id="nx">Terminer le module →</button>`, after: el => $('#nx', el).onclick = next });
  }

  function stepDone(v, m) {
    v.innerHTML = `<section class="box center"><h2>Module ${m.id} appris</h2>
      <p class="muted">Ses cartes et questions entrent maintenant dans tes révisions espacées, mélangées avec les autres modules. Il sera « maîtrisé » après 3 sessions de révision réussies sur des jours différents.</p>
      <div class="row gap center"><a class="btn" href="#/">Retour à l'accueil</a><a class="btn ghost" href="#/programme">Programme</a></div></section>`;
  }

  // ---------------- generic item session (cards + MCQ) ----------------
  // modes: 'pre' (no scheduling), 'learn' (first exposure → FSRS), 'review' (FSRS), 'exam' (no feedback until end)
  function runQueue(el, items, cfg) {
    let queue = items.slice();
    let first = {}; // first-try result per item
    let done = 0, correct = 0;
    let total = items.length;
    let mods = {};
    let current = null;
    // ---- resume an interrupted session (saved after every answer) ----
    const SK = cfg.key;
    const sessions = S().sessions = S().sessions || {};
    const saved = SK && sessions[SK];
    if (saved && saved.remaining && saved.remaining.length) {
      const rest = saved.remaining.map(id => CFA.item(id)).filter(Boolean);
      if (rest.length) {
        queue = rest; first = saved.first || {}; done = saved.done || 0; correct = saved.correct || 0;
        total = saved.total || (done + rest.length); mods = saved.mods || {};
        if (cfg.restore) cfg.restore(saved.extra);
        cfg.resumed = true;
      }
    }
    function persist() {
      if (!SK) return;
      const remaining = (current ? [current] : []).concat(queue).map(x => x.id);
      sessions[SK] = { remaining, first, done, correct, total, mods, t: Date.now(), extra: cfg.extra ? cfg.extra() : null };
      Store.save();
    }
    function clearSession() { if (SK && sessions[SK]) { delete sessions[SK]; Store.save(); } }
    function finish() {
      current = null; clearSession();
      // successive-relearning bookkeeping per module (review sessions)
      if (cfg.mode === 'review') {
        Object.entries(mods).forEach(([mid, r]) => {
          if (r.n >= 4 && r.ok / r.n >= 0.8) { const st = Store.mod(mid); const k = Store.dayKey(); if (!st.days.includes(k)) st.days.push(k); }
        });
        Store.save();
      }
      el.innerHTML = `<section class="box center"><h2>Session terminée</h2>
        <p class="big">${correct}/${total}</p><p class="muted">${cfg.mode === 'exam' ? 'bonnes réponses' : 'réussis du premier coup'}</p>
        ${cfg.onEnd ? cfg.onEnd() : ''}</section>`;
      if (cfg.after) cfg.after(el);
    }
    function grade(it, g, extra) {
      if (!(it.id in first)) {
        first[it.id] = g > 1;
        if (g > 1) correct++;
        mods[it.mid] = mods[it.mid] || { n: 0, ok: 0 }; mods[it.mid].n++; if (g > 1) mods[it.mid].ok++;
      }
      if (cfg.mode !== 'pre') {
        const prev = itemState(it.id);
        const ns = FSRS.review(prev, g, opts());
        if (extra && extra.hc) { ns.hc = (ns.hc || 0) + 1; ns.due = Math.min(ns.due, Date.now() + DAY); }
        S().items[it.id] = ns; Store.save();
      }
      if (g === 1 && cfg.mode !== 'pre') { queue.splice(Math.min(queue.length, 3 + Math.floor(Math.random() * 3)), 0, it); }
      else done++;
      current = null; persist();
      show();
    }
    function show() {
      const it = queue.shift();
      if (!it) return finish();
      current = it; persist();
      const resumeNote = cfg.resumed ? `<p class="resume">Reprise là où tu t'étais arrêté.</p>` : '';
      cfg.resumed = false;
      const prog = `${resumeNote}<div class="qprog"><div class="bar sm"><i style="width:${done / total * 100}%"></i></div><span class="muted">${done}/${total}</span></div>`;
      const tag = cfg.showModule ? `<span class="tag">${it.mid} · ${h(CFA.module(it.mid).title)}</span>` : '';
      if (it.type === 'card') showCard(it, prog, tag); else showMcq(it, prog, tag);
    }
    function ivlLabel(d) { return d < 1 ? '<10 min' : d < 30 ? d + ' j' : d < 365 ? Math.round(d / 30) + ' mois' : Math.round(d / 365 * 10) / 10 + ' an'; }
    function showCard(it, prog, tag) {
      el.innerHTML = `${prog}<div class="card ${it.why ? 'why' : ''}">${tag}${it.why ? '<span class="tag alt">Pourquoi ?</span>' : ''}
        <div class="front">${il(it.front)}</div>
        <div class="ans" hidden>${il(it.back)}</div></div>
        <div class="actions" id="act"><button class="btn wide" id="rev">Afficher la réponse <kbd>espace</kbd></button></div>`;
      const reveal = () => {
        $(".ans", el).hidden = false;
        const pv = cfg.mode === 'pre' ? null : FSRS.preview(itemState(it.id), opts());
        $('#act', el).innerHTML = `<div class="grades">
          <button data-g="1" class="g1">Raté${pv ? `<small>${ivlLabel(pv[0])}</small>` : ''}</button>
          <button data-g="2" class="g2">Difficile${pv ? `<small>${ivlLabel(pv[1])}</small>` : ''}</button>
          <button data-g="3" class="g3">Bien${pv ? `<small>${ivlLabel(pv[2])}</small>` : ''}</button>
          <button data-g="4" class="g4">Facile${pv ? `<small>${ivlLabel(pv[3])}</small>` : ''}</button></div>`;
        el.querySelectorAll('.grades button').forEach(b => b.onclick = () => grade(it, +b.dataset.g));
        key = e => { if (['1', '2', '3', '4'].includes(e.key)) grade(it, +e.key); };
      };
      $('#rev', el).onclick = reveal;
      key = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); reveal(); } };
    }
    function showMcq(it, prog, tag) {
      const opts_ = shuffle(it.opts);
      let conf = (cfg.mode === 'pre' || cfg.mode === 'exam') ? 0 : null;
      el.innerHTML = `${prog}<div class="card">${tag}<div class="front">${il(it.q)}</div>
        ${cfg.mode !== 'pre' && cfg.mode !== 'exam' ? `<div class="conf"><span class="muted">Confiance :</span>${['Je devine', 'Plutôt sûr', 'Certain'].map((c, i) => `<button data-c="${i}">${c}</button>`).join('')}</div>` : ''}
        <div class="opts">${opts_.map((o, i) => `<button data-i="${i}" ${conf === null ? 'disabled' : ''}><span>${'ABC'[i] || i + 1}</span>${il(o.t)}</button>`).join('')}</div>
        <div class="fb" hidden></div></div><div class="actions" id="act"></div>`;
      el.querySelectorAll('.conf button').forEach(b => b.onclick = () => {
        conf = +b.dataset.c; el.querySelectorAll('.conf button').forEach(x => x.classList.toggle('on', x === b));
        el.querySelectorAll('.opts button').forEach(x => x.disabled = false);
      });
      const answer = (i) => {
        if (conf === null) return;
        const o = opts_[i], ok = o.ok;
        el.querySelectorAll('.opts button').forEach((b, j) => { b.disabled = true; if (opts_[j].ok) b.classList.add('right'); else if (j === i) b.classList.add('wrong'); });
        let g = ok ? (conf === 2 ? 3 : conf === 1 ? 3 : 2) : 1;
        const hc = !ok && conf === 2;
        if (cfg.mode === 'exam') { cfg.record(it, ok); if (ok) correct++; done++; current = null; persist(); return show(); }
        const fb = $('.fb', el); fb.hidden = false;
        fb.innerHTML = `<strong>${ok ? (conf === 0 ? 'Correct — mais tu devinais : la question reviendra vite.' : 'Correct.') : (hc ? 'Faux alors que tu étais certain : c\'est l\'erreur la plus utile à corriger. Lis bien l\'explication.' : 'Faux.')}</strong> ${il(it.expl)}`;
        $('#act', el).innerHTML = `<button class="btn wide" id="nx">Suivant <kbd>espace</kbd></button>`;
        const go_ = () => grade(it, g, { hc });
        $('#nx', el).onclick = go_;
        key = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); go_(); } };
      };
      el.querySelectorAll('.opts button').forEach(b => b.onclick = () => answer(+b.dataset.i));
      key = e => { const n = { a: 0, b: 1, c: 2, '1': 0, '2': 1, '3': 2 }[e.key.toLowerCase()]; if (n != null && n < opts_.length) answer(n); };
    }
    show();
  }
  let key = null;
  document.addEventListener('keydown', e => { if (e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return; if (key) key(e); });

  // ---------------- generators session ----------------
  function runGens(el, order, key) {
    let i = 0;
    const sessions = S().sessions = S().sessions || {};
    if (key && sessions[key] && sessions[key].i < sessions[key].order.length) {
      const sv = sessions[key];
      const restored = sv.order.map(([gid, mo]) => [GENS[gid], mo]).filter(x => x[0]);
      if (restored.length === sv.order.length) { order = restored; i = sv.i; }
    }
    const persist = () => { if (key) { sessions[key] = { i, order: order.map(([g, mo]) => [g.id, mo]) }; Store.save(); } };
    function show() {
      persist();
      if (i >= order.length) { el.innerHTML = `<section class="box center"><p>Série terminée.</p><button class="btn ghost" id="again">Encore une série</button></section>`; $('#again', el).onclick = () => { i = 0; show(); }; return; }
      const [g, mode] = order[i];
      const p = g.make();
      const stat = S().gens[g.id] = S().gens[g.id] || { n: 0, ok: 0 };
      const worked = mode === 'worked';
      el.innerHTML = `<div class="card calc"><span class="tag">${h(g.title)}${worked ? ' · exemple résolu' : ''}</span>
        <div class="front">${il(p.q)}</div>
        ${worked ? `<div class="steps-sol">${p.steps.map(s => `<p>${il(s)}</p>`).join('')}</div><p class="answer">Réponse : <strong>${GEN_UTIL.f(p.a, p.tol < 0.01 ? 4 : 2)} ${h(p.unit)}</strong></p>
          <button class="btn" id="nx">Compris, au suivant →</button>` :
          `<div class="row gap"><input id="ans" inputmode="decimal" placeholder="Ta réponse ${p.unit ? '(' + h(p.unit) + ')' : ''}"><button class="btn" id="ok">Valider</button></div><div class="fb" hidden></div>`}
      </div>`;
      if (worked) { $('#nx', el).onclick = () => { i++; show(); }; return; }
      const inp = $('#ans', el); inp.focus();
      const check = () => {
        const x = parseFloat(inp.value.replace(',', '.').replace(/[^\d.eE+-]/g, ''));
        if (isNaN(x)) return;
        const ok = Math.abs(x - p.a) <= Math.max(p.tol, Math.abs(p.a) * 0.002);
        stat.n++; if (ok) stat.ok++; Store.save();
        const fb = $('.fb', el); fb.hidden = false;
        fb.innerHTML = `<strong>${ok ? 'Juste.' : `Pas tout à fait : la réponse est ${GEN_UTIL.f(p.a, p.tol < 0.01 ? 4 : 2)} ${h(p.unit)}.`}</strong><div class="steps-sol">${p.steps.map(s => `<p>${il(s)}</p>`).join('')}</div><button class="btn" id="nx">Suivant →</button>`;
        $('#ok', el).disabled = true;
        $('#nx', el).onclick = () => { i++; show(); };
      };
      $('#ok', el).onclick = check; inp.onkeydown = e => { if (e.key === 'Enter') check(); };
    }
    show();
  }

  // ---------------- REVIEW ----------------
  route(/^\/revision$/, () => {
    const sess = S().sessions || {};
    if (sess.review && sess.review.remaining.length) {
      app.innerHTML = `<h1>Révisions</h1><div id="q"></div>`;
      return runQueue($('#q'), [], { key: 'review', mode: 'review', showModule: true, onEnd: () => '<a class="btn" href="#/revision">Continuer</a> <a class="btn ghost" href="#/">Accueil</a>' });
    }
    if (sess.bonus && sess.bonus.remaining.length) {
      app.innerHTML = '<h1>Session bonus</h1><div id="q"></div>';
      return runQueue($('#q'), [], { key: 'bonus', mode: 'review', showModule: true, onEnd: () => '<a class="btn" href="#/">Accueil</a>' });
    }
    const due = dueItems();
    if (!due.length) {
      const learned = CFA.modules().filter(isLearned);
      const nextDue = CFA.items().filter(it => itemState(it.id)).map(it => itemState(it.id).due).sort((a, b) => a - b)[0];
      app.innerHTML = `<h1>Révisions</h1><section class="box center"><p>Aucune révision due.</p>
        <p class="muted">${learned.length ? `Prochaine échéance : ${nextDue ? new Date(nextDue).toLocaleString('fr-CH', { weekday: 'long', hour: '2-digit', minute: '2-digit' }) : '—'}` : 'Apprends un premier module pour alimenter tes révisions.'}</p>
        ${learned.length ? `<button class="btn ghost" id="extra">Session bonus (20 éléments les plus fragiles)</button>` : ''}</section>`;
      const ex = $('#extra'); if (ex) ex.onclick = () => {
        const now = Date.now();
        const items = CFA.items().filter(it => itemState(it.id)).sort((a, b) => FSRS.currentR(itemState(a.id), now) - FSRS.currentR(itemState(b.id), now)).slice(0, 20);
        app.innerHTML = '<h1>Session bonus</h1><div id="q"></div>';
        runQueue($('#q'), interleave(items), { key: 'bonus', mode: 'review', showModule: true, onEnd: () => '<a class="btn" href="#/">Accueil</a>' });
      };
      return;
    }
    const limit = 200;
    // high-confidence errors first, then lowest retrievability
    const now = Date.now();
    const sorted = due.sort((a, b) => ((itemState(b.id).hc || 0) - (itemState(a.id).hc || 0)) || (FSRS.currentR(itemState(a.id), now) - FSRS.currentR(itemState(b.id), now))).slice(0, limit);
    app.innerHTML = `<h1>Révisions</h1><p class="muted">${due.length} éléments dus, mélangés entre chapitres (pratique entrelacée).</p><div id="q"></div>`;
    runQueue($('#q'), interleave(sorted), { key: 'review', mode: 'review', showModule: true, onEnd: () => '<a class="btn" href="#/">Accueil</a>' });
  });

  // ---------------- PRACTICE (interleaved calculations) ----------------
  route(/^\/pratique(?:\/(\w+))?$/, (gid) => {
    const all = Object.values(GENS);
    if (gid) {
      const g = GENS[gid];
      app.innerHTML = `<a class="back" href="#/pratique">← Calculs</a><h1>${h(g.title)}</h1><div id="g"></div>`;
      const n = (S().gens[gid] || { n: 0 }).n;
      runGens($('#g'), [[g, n ? 'solve' : 'worked']].concat(Array(9).fill([g, 'solve'])));
      return;
    }
    const learned = new Set(CFA.modules().filter(isLearned).map(m => m.id));
    const pool = all.filter(g => learned.has(g.mid));
    app.innerHTML = `<h1>Calculs</h1>
      <section class="box"><h3>Série mélangée</h3><p class="muted">10 problèmes tirés de tous les modules appris, sans indiquer le chapitre : tu dois reconnaître la méthode toi-même, comme à l'examen.</p>
      <button class="btn" id="mix" ${pool.length ? '' : 'disabled'}>Lancer (${pool.length} types disponibles)</button></section>
      <div id="g"></div>
      <h2 class="topic">Par type</h2>
      <div class="glist">${all.map(g => { const st = S().gens[g.id]; return `<a href="#/pratique/${g.id}"><span class="mid">${g.mid}</span><span>${h(g.title)}</span><span class="muted">${st ? st.ok + '/' + st.n : ''}</span></a>`; }).join('')}</div>`;
    $('#mix').onclick = () => {
      const order = []; for (let k = 0; k < 10; k++) order.push([pool[Math.floor(Math.random() * pool.length)], 'solve']);
      const box = $('#g'); box.scrollIntoView({ behavior: 'smooth' });
      runGens(box, order.map(([g, mo]) => [Object.assign({}, g, { title: 'Problème' }), mo]));
    };
  });

  // ---------------- MOCK EXAM ----------------
  route(/^\/examen$/, () => {
    const learnedOnly = CFA.modules().filter(isLearned);
    app.innerHTML = `<h1>Examen blanc</h1>
      <section class="box"><p class="muted">Questions tirées au hasard, sans feedback avant la fin, 90 secondes par question en moyenne (rythme du vrai examen). Le résultat est détaillé par module.</p>
      <div class="row gap wrap">
        <label>Questions <select id="n"><option>15</option><option selected>30</option><option>60</option><option>90</option></select></label>
        <label>Périmètre <select id="sc"><option value="l">Modules appris (${learnedOnly.length})</option><option value="a">Tout le livre</option></select></label>
      </div><button class="btn" id="go">Commencer</button></section>
      ${S().exams.length ? `<section class="box"><h3>Historique</h3>${S().exams.slice(-8).reverse().map(e => `<div class="trow"><span>${new Date(e.t).toLocaleDateString('fr-CH')}</span><div class="bar sm"><i style="width:${e.ok / e.n * 100}%"></i></div><span>${e.ok}/${e.n}</span></div>`).join('')}</section>` : ''}`;
    const sv = (S().sessions || {}).exam;
    if (sv && sv.remaining && sv.remaining.length) {
      $('#go').insertAdjacentHTML('beforebegin', `<p class="resume">Un examen est en cours (${sv.done}/${sv.total} questions faites).</p>`);
      $('#go').insertAdjacentHTML('afterend', ` <button class="btn" id="resume">Reprendre l'examen</button> <button class="btn ghost" id="drop">Abandonner</button>`);
      $('#resume').onclick = () => runExam([]);
      $('#drop').onclick = () => { delete S().sessions.exam; Store.save(); render(); };
    }
    function runExam(pool) {
      let res = [], t0 = Date.now(), budget = pool.length;
      app.innerHTML = `<h1>Examen blanc</h1><p class="muted" id="clock"></p><div id="q"></div>`;
      const clock = setInterval(() => { const c = $('#clock'); if (!c) return clearInterval(clock); const s = Math.round((Date.now() - t0) / 1000); c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')} · budget ${Math.round(budget * 1.5)} min`; }, 1000);
      runQueue($('#q'), pool, {
        key: 'exam', mode: 'exam', record: (it, ok) => res.push({ it, ok }),
        extra: () => ({ res: res.map(r => [r.it.id, r.ok]), t0, budget }),
        restore: x => { if (!x) return; res = (x.res || []).map(([id, ok]) => ({ it: CFA.item(id), ok })).filter(r => r.it); t0 = x.t0 || t0; budget = x.budget || budget; },
        onEnd: () => {
          clearInterval(clock);
          const ok = res.filter(r => r.ok).length;
          S().exams.push({ t: Date.now(), n: res.length, ok, min: Math.round((Date.now() - t0) / 60000) }); Store.save();
          const byM = {}; res.forEach(r => { byM[r.it.mid] = byM[r.it.mid] || [0, 0]; byM[r.it.mid][1]++; if (r.ok) byM[r.it.mid][0]++; });
          return `<p>${Math.round(ok / Math.max(1, res.length) * 100)}% (seuil de réussite estimé du CFA : ~65–70 %)</p>
            <div class="left">${Object.entries(byM).sort((a, b) => a[1][0] / a[1][1] - b[1][0] / b[1][1]).map(([mid, [a, b]]) => `<div class="trow"><a href="#/m/${mid}">${mid}</a><div class="bar sm"><i style="width:${a / b * 100}%"></i></div><span>${a}/${b}</span></div>`).join('')}</div>
            <h3 class="left">Corrigé</h3><div class="left review">${res.map(r => `<details><summary class="${r.ok ? 'okc' : 'koc'}">${r.ok ? '✓' : '✗'} ${il(r.it.q)}</summary><p><strong>${il(r.it.opts.find(o => o.ok).t)}</strong></p><p class="muted">${il(r.it.expl)}</p></details>`).join('')}</div>`;
        }
      });
    }
    $('#go').onclick = () => {
      const n = +$('#n').value, all = $('#sc').value === 'a';
      const mods = all ? CFA.modules() : learnedOnly;
      const pool = shuffle(mods.flatMap(m => m.mcqItems)).slice(0, n);
      if (!pool.length) return alert('Aucune question disponible : apprends d\'abord un module.');
      delete (S().sessions || {}).exam;
      runExam(pool);
    };
  });

  // ---------------- FORMULAS ----------------
  route(/^\/formules$/, () => {
    app.innerHTML = `<h1>Formules</h1><p class="muted">Toutes les formules du Book 1, module par module. À réciter de mémoire avant de regarder.</p>` +
      CFA.modules().filter(m => m.formulas).map(m => `<section class="box formulas"><h3><a href="#/m/${m.id}">${m.id} ${h(m.title)}</a></h3>${md(m.formulas)}</section>`).join('');
  });

  // ---------------- STATS ----------------
  route(/^\/stats$/, () => {
    const days = []; for (let k = 29; k >= 0; k--) { const key = Store.dayKey(Date.now() - k * DAY); days.push([key, S().days[key] || 0]); }
    const mx = Math.max(60, ...days.map(d => d[1]));
    const items = CFA.items(), seen = items.filter(it => itemState(it.id));
    const rev = seen.reduce((s, it) => s + (itemState(it.id).reps || 0), 0);
    const lapses = seen.reduce((s, it) => s + (itemState(it.id).lapses || 0), 0);
    app.innerHTML = `<h1>Statistiques</h1>
      <section class="grid3">
        <div class="stat"><span class="k">${fmtH(totalMinutes())}</span><span class="l">temps total</span></div>
        <div class="stat"><span class="k">${seen.length}<small>/${items.length}</small></span><span class="l">éléments vus</span></div>
        <div class="stat"><span class="k">${rev ? Math.round((1 - lapses / rev) * 100) : 0}%</span><span class="l">taux de réussite</span></div>
      </section>
      <section class="box"><h3>30 derniers jours</h3><div class="chart">${days.map(([k, v]) => `<div title="${k} · ${Math.round(v)} min"><i style="height:${v / mx * 100}%"></i></div>`).join('')}</div></section>
      <section class="box"><h3>Ressenti vs maîtrise mesurée</h3><p class="hint">Un écart important (ressenti élevé, maîtrise basse) signale une illusion de compétence : ce module a besoin de plus de tests, pas de relecture.</p>
      <table class="t"><thead><tr><th>Module</th><th>Statut</th><th>Ressenti</th><th>Mesuré</th><th>Sessions</th><th>Temps</th></tr></thead><tbody>
      ${CFA.modules().map(m => { const st = S().modules[m.id] || {}; const mm = moduleMastery(m); const gap = st.feel && (st.feel * 20 - mm) >= 30; return `<tr><td><a href="#/m/${m.id}">${m.id}</a></td><td><span class="dot ${moduleStatus(m)}"></span></td><td>${st.feel ? st.feel + '/5' : '—'}</td><td class="${gap ? 'warn' : ''}">${mm}%</td><td>${(st.days || []).length}/3</td><td>${st.minutes ? fmtH(st.minutes) : '—'}</td></tr>`; }).join('')}
      </tbody></table></section>`;
  });

  // ---------------- SETTINGS ----------------
  route(/^\/reglages$/, () => {
    const st = S().settings;
    app.innerHTML = `<h1>Réglages</h1>
      <section class="box"><h3>Ton livre (PDF)</h3>
        <p class="muted">Le PDF reste sur cet appareil (stockage local du navigateur). Il n'est jamais envoyé ni publié : le repo GitHub ne contient que le code et le matériel d'étude original.</p>
        <p id="pdfst" class="muted">Vérification…</p>
        <div class="row gap wrap"><label class="btn ghost">Charger le PDF<input type="file" accept="application/pdf" id="pdf" hidden></label><button class="btn ghost" id="pdfdel">Retirer</button></div>
      </section>
      <section class="box form">
        <h3>Planning</h3>
        <label>Date d'examen <input type="date" id="exam" value="${st.examDate}"></label>
        <label>Objectif quotidien (minutes) <input type="number" id="daily" value="${st.dailyMinutes}" min="10" step="5"></label>
        <label>Objectif total (heures) <input type="number" id="target" value="${st.targetHours}" min="50"></label>
        <label>Heures déjà étudiées avant l'app <input type="number" id="starth" value="${st.startHours}" min="0" step="0.5"></label>
        <label>Rétention visée <select id="ret">${[0.85, 0.88, 0.9, 0.92, 0.95].map(x => `<option value="${x}" ${+st.retention === x ? 'selected' : ''}>${x * 100}%</option>`).join('')}</select></label>
        <p class="hint">90 % est le bon compromis. Plus haut = beaucoup plus de révisions pour un gain faible ; à rapprocher de 95 % dans les dernières semaines.</p>
      </section>
      <section class="box"><h3>Sauvegarde</h3>
        <p class="muted">Ta progression est stockée dans ce navigateur. Exporte-la régulièrement, et pour passer d'un appareil à l'autre.</p>
        <div class="row gap wrap"><button class="btn ghost" id="exp">Exporter</button><label class="btn ghost">Importer<input type="file" id="imp" accept="application/json" hidden></label><button class="btn ghost danger" id="rst">Tout réinitialiser</button></div>
      </section>`;
    const bind = (id, k, fn = v => v) => $('#' + id).onchange = e => { st[k] = fn(e.target.value); Store.save(); };
    bind('exam', 'examDate'); bind('daily', 'dailyMinutes', Number); bind('target', 'targetHours', Number); bind('starth', 'startHours', Number); bind('ret', 'retention', Number);
    Store.getPdf().then(b => $('#pdfst').textContent = b ? `PDF chargé (${(b.byteLength / 1e6).toFixed(1)} Mo).` : 'Aucun PDF chargé : les pages du livre ne peuvent pas s\'afficher dans l\'étape Lecture.');
    $('#pdf').onchange = async e => { const f = e.target.files[0]; if (!f) return; await Store.putPdf(await f.arrayBuffer()); Reader.reset(); render(); };
    $('#pdfdel').onclick = async () => { await Store.delPdf(); Reader.reset(); render(); };
    $('#exp').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([Store.export()], { type: 'application/json' })); a.download = `cfa-progression-${Store.dayKey()}.json`; a.click(); };
    $('#imp').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { Store.import(await f.text()); alert('Progression importée.'); render(); } catch (err) { alert(err.message); } };
    $('#rst').onclick = () => { if (confirm('Effacer toute la progression ? (le PDF est conservé)')) { Store.reset(); render(); } };
  });

  // ---------------- METHOD ----------------
  route(/^\/methode$/, () => { app.innerHTML = `<article class="notes">${md(window.METHODE || '')}</article>`; });

  // ---------------- PDF reader (local file, pdf.js) ----------------
  const Reader = (() => {
    let doc = null;
    async function load() {
      if (doc) return doc;
      const buf = await Store.getPdf(); if (!buf) return null;
      if (!window.pdfjsLib) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
      pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
      doc = await pdfjsLib.getDocument({ data: buf.slice(0) }).promise;
      return doc;
    }
    async function open(a, b, title) {
      const ov = document.createElement('div'); ov.className = 'reader';
      ov.innerHTML = `<header><span>${h(title)} · p. ${a}–${b}</span><button class="btn ghost" id="rclose">Fermer</button></header><div class="pages"><p class="muted center">Chargement…</p></div>`;
      document.body.appendChild(ov); document.body.style.overflow = 'hidden';
      $('#rclose', ov).onclick = () => { ov.remove(); document.body.style.overflow = ''; };
      const d = await load().catch(() => null);
      const box = $('.pages', ov);
      if (!d) { box.innerHTML = `<p class="center">Aucun PDF chargé sur cet appareil. <a href="#/reglages" id="toset">Charger mon PDF dans Réglages</a>.</p>`; $('#toset', ov).onclick = () => $('#rclose', ov).click(); return; }
      box.innerHTML = '';
      const width = Math.min(box.clientWidth - 16, 900);
      const io = new IntersectionObserver(es => es.forEach(async en => {
        if (!en.isIntersecting || en.target.dataset.done) return; en.target.dataset.done = 1; io.unobserve(en.target);
        const p = await d.getPage(+en.target.dataset.p);
        const vp0 = p.getViewport({ scale: 1 }); const sc = width / vp0.width * (window.devicePixelRatio || 1);
        const vp = p.getViewport({ scale: sc }); const c = document.createElement('canvas'); c.width = vp.width; c.height = vp.height; c.style.width = width + 'px';
        en.target.innerHTML = ''; en.target.appendChild(c);
        await p.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise;
      }), { root: box, rootMargin: '600px' });
      for (let p = a; p <= Math.min(b, d.numPages); p++) { const div = document.createElement('div'); div.className = 'pg'; div.dataset.p = p; div.style.minHeight = (width * 1.3) + 'px'; div.innerHTML = `<span class="muted">p. ${p}</span>`; box.appendChild(div); io.observe(div); }
    }
    return { open, reset() { doc = null; } };
  })();
  window.Reader = Reader;

  // ---------------- boot ----------------
  function boot() { render(); }
  if (window.katex) boot(); else window.addEventListener('load', boot);
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
