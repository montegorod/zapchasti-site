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
  /* prijavljeni šalju token: server tada daje i ime prodavca i link (16.12); gost dobija cijene bez prodavca */
  const hdr = () => (window.Z && Z.authH ? Z.authH() : {});
  const offerRaw = (n, d) => (window.ZNET ? ZNET.get(base() + '/offer?n=' + encodeURIComponent(n) + '&d=' + encodeURIComponent(d), { headers: hdr() }) : fetch(base() + '/offer?n=' + encodeURIComponent(n) + '&d=' + encodeURIComponent(d), { headers: hdr() }));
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
    const s = o.s || {};   /* podaci o prodavcu stižu uz ponudu sa servera (16.12) */
    if (g === 'eu' && s.me === 'yes') return o.ship == null ? null : Math.round(((e + o.ship) * 1.21 + 10) * 100) / 100;
    if (!window.Z || !Z.payCalc) return null;
    return Math.round((e + Z.payCalc(g === 'rs' ? 'rs' : 'eu', e, e < 30 ? 'S' : e < 150 ? 'M' : e < 400 ? 'L' : 'XL').total) * 100) / 100;
  }
  /* from(n): najniža cijena do kupca za tačno taj broj, samo „na stanju"; sumnjivo jeftine (ispod 30% medijane) ne računamo */
  /* b = marka iz kataloga (analozi): ponuda mora biti iste marke. Igor 17.12: TrakMotive 40-0941 dobio „od 429 €“ od
     DT Spare Parts 4.00941 (izduvna cijev) — bez tačaka/crtica oba broja su 400941. Za originale (OEM) b se ne šalje. */
  const BN = x => String(x || '').normalize('NFD').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const sameBrand = (ob, bk) => { ob = BN(ob); if (!bk) return true; if (!ob) return false;
    return ob === bk || ob.includes(bk) || bk.includes(ob) || (ob.length >= 5 && bk.length >= 5 && ob.slice(0, 5) === bk.slice(0, 5)); };
  const memo = new Map();
  function from(n, b) {
    const bk = BN(b), mk = n + '|' + bk;
    if (memo.has(mk)) return memo.get(mk);
    const k = N(n), items = [];
    const p = fxReady.then(() => run(n, r => { if (r && r.items) for (const it of r.items) items.push({ ...it, d: r.d, s: r.s }); })).then(() => {
      const same = items.filter(o => (N(o.art) === k || (k.length >= 5 && N(o.art).includes(k))) && sameBrand(o.brand, bk));
      const ex = same.filter(o => o.stock === true).map(landed).filter(v => v != null).sort((a, b) => a - b);
      if (!ex.length) return { min: null, count: 0, items: same };
      const med = ex[ex.length >> 1], ok = ex.filter(v => v >= med * 0.3);
      return { min: ok[0], count: ok.length, items: same };
    }).catch(() => ({ min: null, count: 0 }));
    memo.set(mk, p); return p;
  }
  /* imgOk(url): ima li na slici prodavca stvarno nešto. Prazna/bijela/jednobojna ili sitna slika (ikonica, „nema slike")
     = false, takvu ne pokazujemo, nego „Nema fotografije". Igor, 12.12. Slika ide kroz naš server (CORS), pa je čitamo u canvasu;
     ako canvas ne može da je pročita, slika se ipak pokazuje. */
  const OK = new Map();
  function imgOk(u) {
    if (OK.has(u)) return OK.get(u);
    const judge = i => {
      if (i.naturalWidth < 80 || i.naturalHeight < 60) return false;
      try {
        const S = 48, c = document.createElement('canvas'); c.width = c.height = S;
        const x = c.getContext('2d', { willReadFrequently: true }); x.fillStyle = '#fff'; x.fillRect(0, 0, S, S); x.drawImage(i, 0, 0, S, S);
        const d = x.getImageData(0, 0, S, S).data; let ink = 0, s = 0, s2 = 0; const n = S * S;
        for (let k = 0; k < d.length; k += 4) { const r = d[k], g = d[k + 1], b = d[k + 2], y = 0.299 * r + 0.587 * g + 0.114 * b;
          s += y; s2 += y * y; if (Math.min(r, g, b) < 232) ink++; }
        const sd = Math.sqrt(Math.max(0, s2 / n - (s / n) ** 2));
        return ink / n >= 0.03 && sd >= 8;   /* bar 3 % „nebijelih" tačaka i bar malo kontrasta */
      } catch (e) { return true; }
    };
    const load = cors => new Promise(res => { const i = new Image(); if (cors) i.crossOrigin = 'anonymous';
      i.onload = () => res(cors ? judge(i) : i.naturalWidth >= 80 && i.naturalHeight >= 60); i.onerror = () => res(null); i.src = u; });
    const p = load(true).then(r => r === null ? load(false).then(v => !!v) : r);
    OK.set(u, p); return p;
  }
  /* goodImages(list): samo slike na kojima ima dijela, redom */
  const goodImages = async l => { const ok = await Promise.all((l || []).map(imgOk)); return (l || []).filter((u, i) => ok[i]); };
  /* photo(items): prva prava slika sa stranice nekog od prodavaca (preko /detail, slika ide kroz naš server); prvo oni koji imaju na stanju */
  async function photo(items) {
    const l = [...(items || [])].sort((a, b) => (b.stock === true) - (a.stock === true)).slice(0, 3);
    for (const o of l) {
      try { const j = await nget(base() + '/detail?d=' + encodeURIComponent(o.d) + '&u=' + encodeURIComponent(o.url)).then(r => r.json());
        for (const im of (j && j.images || []).slice(0, 3)) if (await imgOk(base() + im)) return base() + im; } catch (e) {}
    }
    return null;
  }
  return { on, get down() { return st.down; }, donors, offer, run, eur, fxReady, landed, from, photo, imgOk, goodImages };
})();
