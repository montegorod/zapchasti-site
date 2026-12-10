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
  return { on, donors, offer, run };
})();
