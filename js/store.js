// Persistence: progress in localStorage, your PDF in IndexedDB (never leaves the device).
(function () {
  const KEY = 'cfa-l1-b1-v1';
  const def = () => ({
    settings: { examDate: '', retention: 0.9, dailyMinutes: 90, targetHours: 400, startHours: 0 },
    items: {},      // id -> FSRS state (+ hc: high-confidence error flag)
    modules: {},    // mid -> {steps:{}, days:[], feel:0, started, minutes}
    days: {},       // 'YYYY-MM-DD' -> minutes studied
    gens: {},       // generator id -> {n, ok}
    exams: []       // mock exam results
  });
  let S;
  try { S = Object.assign(def(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = def(); }
  S.settings = Object.assign(def().settings, S.settings);
  let timer = null;
  function save() {
    clearTimeout(timer);
    timer = setTimeout(() => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { console.error(e); } }, 150);
  }
  function saveNow() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } }
  window.addEventListener('beforeunload', saveNow);
  window.addEventListener('pagehide', saveNow);
  document.addEventListener('visibilitychange', () => { if (document.hidden) saveNow(); });

  const dayKey = (t) => { const d = new Date(FSRS.startOfDay(t || Date.now())); return d.toISOString().slice(0, 10); };

  function mod(mid) {
    if (!S.modules[mid]) S.modules[mid] = { steps: {}, days: [], feel: 0, minutes: 0 };
    return S.modules[mid];
  }

  // ---- IndexedDB for the PDF ----
  function idb() {
    return new Promise((res, rej) => {
      const r = indexedDB.open('cfa-pdf', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('f');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
  }
  async function putPdf(buf) {
    const db = await idb();
    return new Promise((res, rej) => { const tx = db.transaction('f', 'readwrite'); tx.objectStore('f').put(buf, 'book1'); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
  }
  async function getPdf() {
    try {
      const db = await idb();
      return await new Promise((res) => { const tx = db.transaction('f'); const q = tx.objectStore('f').get('book1'); q.onsuccess = () => res(q.result || null); q.onerror = () => res(null); });
    } catch (e) { return null; }
  }
  async function delPdf() {
    const db = await idb();
    return new Promise((res) => { const tx = db.transaction('f', 'readwrite'); tx.objectStore('f').delete('book1'); tx.oncomplete = res; });
  }

  window.Store = {
    get s() { return S; },
    save, saveNow, mod, dayKey,
    addMinutes(mid, min) {
      if (min <= 0) return;
      const k = dayKey();
      S.days[k] = (S.days[k] || 0) + min;
      if (mid) mod(mid).minutes += min;
      save();
    },
    export() { return JSON.stringify(S, null, 1); },
    import(json) { const o = JSON.parse(json); if (!o.items) throw new Error('Fichier invalide'); S = Object.assign(def(), o); saveNow(); },
    reset() { S = def(); saveNow(); },
    putPdf, getPdf, delPdf
  };
})();
