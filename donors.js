/* Pretraga po broju kod prodavaca (donora) uživo, preko našeg servera-posrednika (site/catalog-proxy, /donors i /offer).
   Autor: Igor/Claude, 2026-12-10. Ne troši upite kataloga. Svaki prodavac je poseban upit, rezultati stižu redom.
   Vraća prave kartice proizvoda: kupac ide pravo na stranicu tog dijela kod prodavca. */
window.ZD = (() => {
  const base = () => (window.CATALOG_API || '').replace(/\/+$/, '');
  const on = () => !!base();
  let list = null;
  const donors = () => list || (list = fetch(base() + '/donors').then(r => r.json()).then(j => j.donors || []).catch(() => { list = null; return []; }));
  const offer = (n, d) => fetch(base() + '/offer?n=' + encodeURIComponent(n) + '&d=' + encodeURIComponent(d))
    .then(r => r.json()).catch(() => ({ d, ok: false, items: [] }));
  /* run(n, onEach): pita sve prodavce paralelno, onEach(odgovor, gotovo, ukupno) za svakog */
  async function run(n, onEach) {
    const ids = await donors(); let done = 0;
    if (!ids.length) onEach(null, 0, 0);
    await Promise.all(ids.map(d => offer(n, d).then(r => { done++; onEach(r, done, ids.length); })));
    return ids.length;
  }
  /* kursevi za preračun u evre: open.er-api.com (ažurira se jednom dnevno), rezerva = kursevi od 10.12.2026 */
  let FX = { EUR: 1, RSD: 117.67, CZK: 24.46, BAM: 1.95583, PLN: 4.448, HUF: 368.0, GBP: 0.8343, DKK: 7.474, SEK: 11.25, USD: 1.088 };
  const fxReady = fetch('https://open.er-api.com/v6/latest/EUR').then(r => r.json()).then(j => { if (j && j.rates) FX = { ...FX, ...j.rates, EUR: 1 }; }).catch(() => {});
  const eur = (v, c) => v == null || !c ? null : (FX[c] ? Math.round(v / FX[c] * 100) / 100 : null);
  return { on, donors, offer, run, eur, fxReady };
})();
