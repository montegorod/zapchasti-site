/* Pretraga po broju kod prodavaca (donora) uživo, preko našeg servera-posrednika (site/catalog-proxy, /donors i /offer).
   Autor: Igor/Claude, 2026-12-10. Ne troši upite kataloga. Svaki prodavac je poseban upit, rezultati stižu redom.
   Vraća prave kartice proizvoda: kupac ide pravo na stranicu tog dijela kod prodavca. */
window.ZD = (() => {
  const base = () => (window.CATALOG_API || '').replace(/\/+$/, '');
  const on = () => !!base();
  let list = null;
  /* server ne odgovara (mreža, 5xx, 429): ZNET (catalog.js) ponavlja 3 puta mimo keša; st.down = true kad ni poslije toga nema odgovora
     (spisak prodavaca ili svi prodavci) — delovi.html tada pokazuje ZNET.downHtml(). Igor/Claude, 11.12. */
  const st = { down: false };
  const nget = u => window.ZNET ? ZNET.get(u) : fetch(u);
  const donors = () => list || (list = nget(base() + '/donors').then(r => r.json()).then(j => { st.down = false; return j.donors || []; }).catch(e => { list = null; if (e && e.down) st.down = true; return []; }));
  const offerRaw = (n, d) => nget(base() + '/offer?n=' + encodeURIComponent(n) + '&d=' + encodeURIComponent(d));
  const offer = (n, d) => offerRaw(n, d)
    .then(r => r.json()).catch(e => ({ d, ok: false, items: [], down: !!(e && e.down) }));
  /* run(n, onEach): pita sve prodavce paralelno, onEach(odgovor, gotovo, ukupno) za svakog */
  async function run(n, onEach) {
    const ids = await donors(); let done = 0, bad = 0;
    if (!ids.length) onEach(null, 0, 0);
    await Promise.all(ids.map(d => offer(n, d).then(r => { done++; if (r && r.down) bad++; if (done === ids.length && bad === ids.length) st.down = true; onEach(r, done, ids.length); })));
    return ids.length;
  }
  /* kursevi za preračun u evre: open.er-api.com (ažurira se jednom dnevno), rezerva = kursevi od 10.12.2026 */
  let FX = { EUR: 1, RSD: 117.67, CZK: 24.46, BAM: 1.95583, PLN: 4.448, HUF: 368.0, GBP: 0.8343, DKK: 7.474, SEK: 11.25, USD: 1.088 };
  const fxReady = fetch('https://open.er-api.com/v6/latest/EUR').then(r => r.json()).then(j => { if (j && j.rates) FX = { ...FX, ...j.rates, EUR: 1 }; }).catch(() => {});
  const eur = (v, c) => v == null || !c ? null : (FX[c] ? Math.round(v / FX[c] * 100) / 100 : null);
  /* cijena do kupca kao u pretrazi (delovi.html): CG = cijena prodavnice; prodavac iz EU koji sam šalje = (dio + dostava) × 1,21 + 10 €;
     ostalo preko nas = dio + naša dostava, PDV i carina, usluga (Z.payCalc) */
  const grp = id => id.slice(0, 2) === 'me' ? 'me' : id.slice(0, 2) === 'rs' ? 'rs' : 'eu';
  const N = x => String(x || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  function landed(o) {
    const e = eur(o.price, o.currency); if (e == null) return null; const g = grp(o.d); if (g === 'me') return e;
    const s = ((window.Z && Z.SUP) || []).find(x => x.id === o.d) || {};
    if (g === 'eu' && s.me === 'yes') return o.ship == null ? null : Math.round(((e + o.ship) * 1.21 + 10) * 100) / 100;
    if (!window.Z || !Z.payCalc) return null;
    return Math.round((e + Z.payCalc(g === 'rs' ? 'rs' : 'eu', e, e < 30 ? 'S' : e < 150 ? 'M' : e < 400 ? 'L' : 'XL').total) * 100) / 100;
  }
  /* from(n): najniža cijena do kupca za tačno taj broj, samo „na stanju"; sumnjivo jeftine (ispod 30% medijane) ne računamo */
  const memo = new Map();
  function from(n) {
    if (memo.has(n)) return memo.get(n);
    const k = N(n), items = [];
    const p = fxReady.then(() => run(n, r => { if (r && r.items) for (const it of r.items) items.push({ ...it, d: r.d }); })).then(() => {
      const same = items.filter(o => N(o.art) === k || (k.length >= 5 && N(o.art).includes(k)));
      const ex = same.filter(o => o.stock === true).map(landed).filter(v => v != null).sort((a, b) => a - b);
      if (!ex.length) return { min: null, count: 0, items: same };
      const med = ex[ex.length >> 1], ok = ex.filter(v => v >= med * 0.3);
      return { min: ok[0], count: ok.length, items: same };
    }).catch(() => ({ min: null, count: 0 }));
    memo.set(n, p); return p;
  }
  /* photo(items): prva slika sa stranice nekog od prodavaca (preko /detail, slika ide kroz naš server); prvo oni koji imaju na stanju */
  async function photo(items) {
    const l = [...(items || [])].sort((a, b) => (b.stock === true) - (a.stock === true)).slice(0, 3);
    for (const o of l) {
      try { const j = await nget(base() + '/detail?d=' + encodeURIComponent(o.d) + '&u=' + encodeURIComponent(o.url)).then(r => r.json());
        if (j && j.images && j.images.length) return base() + j.images[0]; } catch (e) {}
    }
    return null;
  }
  return { on, get down() { return st.down; }, donors, offer, run, eur, fxReady, landed, from, photo };
})();
