/* Autor: Igor/Claude, 2026-12-11. Blok #stats ispod pretrage na početnoj (zadatak Mihaila, mikhail/claude-site-tasks.md, 2026-12-11).
   Sve četiri brojke se računaju, ništa nije upisano ručno:
   - Prodavnice: jedinstvene aktivne prodavnice sa liste po kojoj radi pretraga (/donors na našem serveru), ista prodavnica (isti sajt) se broji jednom.
   - Djelova u pretrazi: zbir procjena obima kataloga (CATALOG_SIZE ispod) za aktivne prodavnice. Ako za neku procjene nema,
     ili je procjena samo donja granica, prikazujemo „+“ (najmanje toliko). Katalozi se preklapaju, zato je to procjena broja pozicija, ne jedinstvenih djelova.
   - Rok dostave: iz Z.DLV (common.js), isto mjesto koje koristi prozor plaćanja. Dvije rute: po Srbiji i Srbija → Crna Gora.
   - Posjete sajtu: brojač na serveru (/visit, /visits). Dok server ne odgovara, umjesto broja stoji „—“. */

/* Procjena obima kataloga po prodavcu (id kao u suppliers.js i /donors).
   n = broj pozicija koji uzimamo; low = to je samo donja granica; src = odakle; kind: site (izjava sajta), sitemap (broj adresa kartica), ads (oglasi), other.
   Provjereno 2026-12-11 (rs-02…rs-06: research/site/donors-serbia.md, 2026-12-05; rs-04: sitemap 2026-12-10).
   Nema procjene → n: null (ne izmišljamo). Novi prodavac bez procjene → ukupno dobija „+“. */
window.CATALOG_SIZE = {
  'eu001': { n: 1805000, kind: 'sitemap', src: 'spareto.com sitemap proizvoda: 61 fajl, 60×30 000 + 5 472 adresa (sajt: „100,000+ items shipped next day“)' },
  'eu018': { n: 3000000, kind: 'site', src: 'kfzteile24.de početna: „3 Mio. Kfz-Teilen“ (150 000 odmah na stanju)' },
  'eu020': { n: 1857000, kind: 'sitemap', src: 'autoteile-markt.de sitemap-index: 38 fajlova sitemap-article, 37×50 000 + 7 378 (sajt tvrdi „10 Millionen“, ne uzimamo)' },
  'eu028': { n: 10000000, kind: 'site', src: 'micksgarage.com meta opis početne: „over 10 million car parts … listed“ (oglasi/listinzi, ne jedinstveni artikli)' },
  'eu031': { n: 15000, kind: 'sitemap', src: 'shop.ahw-shop.de sitemap-1: 26 271 adresa minus 11 157 kategorija i 116 /detail/' },
  'eu035': { n: 106000, kind: 'sitemap', src: 'partan.eu sitemaps.xml: 636 810 adresa proizvoda / 6 jezika' },
  'eu054': { n: 1200000, kind: 'other', src: 'LKQ CZ (Auto Kelly) ≈ 1,2 mil. SKU, branšni izvještaj 2023 (aftermarket.substack.com); na sajtu broja nema' },
  'me-01': { n: null, kind: null, src: 'autodjelovi.me: broja nema na sajtu, robots.txt zabranjuje naš alat za čitanje' },
  'me-04': { n: 154891, kind: 'sitemap', src: 'karoserija.me/sitemap.xml: 154 891 /me/proizvod/ (sajt: „preko 100.000 artikala“ na lageru)' },
  'me-05': { n: 1736, kind: 'sitemap', src: 'sincommerce.me/sitemap.xml: 1 736 /me/artikal/' },
  'rs-02': { n: 2300000, kind: 'sitemap', src: 'novidelovi.rs sitemap: 46 fajlova × 50 000 adresa (research/site/donors-serbia.md)' },
  'rs-04': { n: 219000, kind: 'sitemap', src: 'deloovi.com sitemap, 2026-12-10 (komentar u index.html); 2026-12-05 procjena 100–200 hilj.' },
  'rs-05': { n: 190000, kind: 'sitemap', src: 'karoserijskidelovi.rs sitemap: 4 fajla do 50 000 (vjerovatno s varijantama po modelima)' },
  'rs-06': { n: 7000, low: true, kind: 'sitemap', src: 'autodelovionline.rs: ~7 000 adresa u sitemap-u, ostalo samo preko pretrage (donja granica)' },
  'rs-07': { n: 173162, kind: 'sitemap', src: 'autodragstor.rs sitemap: 48 fajlova product-*, ukupno 173 162 adrese' },
  'rs-08': { n: 3918100, kind: 'ads', src: 'kupujemprodajem.com kategorija 591 „Auto delovi i alati“: 3.918.100 oglasa (oglasi, uključuje alat)' },
  'rs-12': { n: 12750, kind: 'sitemap', src: 'autodeloviimperija.rs product-sitemap: 63×200 + 150' },
  'rs-13': { n: 400000, kind: 'site', src: 'lefindes.rs meta opis početne: „400000 artikala na stanju“ (marketing; zbir po markama je mnogo manji)' },
  'rs-14': { n: 67681, kind: 'sitemap', src: 'automaterijal.com sitemap-products-1 i -2: 50 000 + 17 681 (sajt: „25.000 artikala na stanju“)' },
};

window.HOME_STATS = (() => {
  const api = () => (window.CATALOG_API || 'https://api.partspanorama.com').replace(/\/+$/, '');
  const host = s => { try { return new URL(s.site).hostname.replace(/^www\./, '').toLowerCase(); } catch (e) { return ''; } };

  /* aktivne prodavnice = ista lista kao pretraga (/donors); jedan sajt = jedna prodavnica */
  let SHOPS = null;   /* broj prodavnica računa server (/donors → shops): spiska prodavaca više nema u sajtu (16.12) */
  const donors = () => fetch(api() + '/donors').then(r => r.ok ? r.json() : null).then(j => { if (j && j.shops) SHOPS = j.shops; return (j && j.donors) || null; }).catch(() => null);
  function shops(ids) {
    if (SHOPS) return SHOPS;
    const sup = window.SUPPLIERS || [], seen = new Set();
    for (const id of ids) { const s = sup.find(x => x.id === id); seen.add(s ? (host(s) || s.name.toLowerCase()) : id); }
    return seen.size;
  }
  /* zbir procjena; partial = bar jedna prodavnica bez procjene ili samo donja granica */
  function parts(ids) {
    const size = window.CATALOG_SIZE || {}; let sum = 0, partial = false;
    for (const id of ids) { const c = size[id]; if (!c || c.n == null) { partial = true; continue; } sum += c.n; if (c.low) partial = true; }
    return { sum, partial };
  }
  /* kompaktno: ≈ 500 hilj. / ≈ 2,5 mil. / ≈ 25 mil. */
  const U = { me: ['hilj.', 'mil.'], en: ['K', 'M'], ru: ['тыс.', 'млн'], de: ['Tsd.', 'Mio.'] };
  function compact(n, L) {
    const u = U[L] || U.me, dec = L === 'en' ? '.' : ',', sp = L === 'en' ? '' : ' ';
    if (n >= 1e6) { const v = n >= 1e7 ? Math.round(n / 1e6) : Math.round(n / 1e5) / 10; return String(v).replace('.', dec) + sp + u[1]; }
    if (n >= 1e3) { const v = n >= 1e5 ? Math.round(n / 1e5) * 100 : n >= 1e4 ? Math.round(n / 1e4) * 10 : Math.round(n / 1e3); return v + sp + u[0]; }
    return String(n);
  }
  const num = (n, L) => n.toLocaleString(L === 'en' ? 'en-US' : L === 'ru' ? 'ru-RU' : 'de-DE');

  /* oblik riječi po broju (Igor 16.12: „21 магазин, 22 магазина, 25 магазинов“). ru: 1 / 2–4 / 5+ (11–14 → 5+); me: 1 prodavnica, 2–4 prodavnice, 5+ prodavnica (isto pravilo) */
  function pl(n, L, one, few, many) {
    const a = Math.abs(n) % 100, b = a % 10;
    if (a >= 11 && a <= 14) return many;
    return b === 1 ? one : b >= 2 && b <= 4 ? few : many;
  }
  const TX = {
    me: { parts: 'pozicija u pretrazi', partsT: (k, t) => `Procjena: zbir kataloga ${k} od ${t} prodavnica. Katalozi se preklapaju, zato je ovo broj pozicija, ne jedinstvenih djelova.`,
      visits: n => `${pl(n, 'me', 'posjeta', 'posjete', 'posjeta')} sajtu`, days: 'dana', post: 'Srbija → CG poštom + carinjenje', rs: d => `po Srbiji ${d} dana`,
      shops: n => `${pl(n, 'me', 'prodavnica', 'prodavnice', 'prodavnica')}: Srbija, EU, Crna Gora` },
    en: { parts: 'listings to search', partsT: (k, t) => `Estimate: the catalogues of ${k} of our ${t} shops added up. Shops often sell the same parts, so this counts listings, not unique parts.`,
      visits: n => n === 1 ? 'site visit' : 'site visits', days: 'days', post: 'Serbia → Montenegro by post, plus customs', rs: d => `within Serbia: ${d} days`,
      shops: n => `${n === 1 ? 'shop' : 'shops'} in Serbia, the EU and Montenegro` },
    ru: { parts: 'позиций в поиске', partsT: (k, t) => `Оценка: сумма каталогов ${k} из ${t} магазинов. Каталоги пересекаются, поэтому это число позиций, а не уникальных деталей.`,
      visits: n => `${pl(n, 'ru', 'посещение', 'посещения', 'посещений')} сайта`, days: 'дн.', post: 'Сербия → Черногория почтой + растаможка', rs: d => `по Сербии ${d} дн.`,
      shops: n => `${pl(n, 'ru', 'магазин', 'магазина', 'магазинов')}: Сербия, ЕС, Черногория` },
    de: { parts: 'Angebote in der Suche', partsT: (k, t) => `Schätzung: Kataloge von ${k} unserer ${t} Shops zusammengezählt. Viele Teile gibt es in mehreren Shops, deshalb zählen wir Angebote, nicht einzelne Teile.`,
      visits: n => n === 1 ? 'Website-Besuch' : 'Website-Besuche', days: 'Tage', post: 'Serbien → Montenegro per Post, plus Verzollung', rs: d => `innerhalb Serbiens ${d} Tage`,
      shops: n => `${n === 1 ? 'Shop' : 'Shops'} in Serbien, der EU und Montenegro` },
  };

  let ids = null, visits = null;
  const rng = ([a, b]) => a === b ? String(a) : `${a}–${b}`;
  /* render(el, L, svg): četiri bloka; podaci kojih nema → „—“ */
  function render(el, L, svg) {
    const t = TX[L] || TX.me, Z = window.Z || {};
    const dl = Z.DLV && Z.dlvRange ? { post: Z.dlvRange(Z.DLV.rsme), rs: Z.dlvRange(Z.DLV.rs) } : null;
    let pb = '—', pt = '';
    const ns = ids ? shops(ids) : null;
    if (ids) { const p = parts(ids), size = window.CATALOG_SIZE || {}, known = ids.filter(id => size[id] && size[id].n != null).length;
      if (p.sum) { pb = '≈ ' + compact(p.sum, L) + (p.partial ? '+' : ''); pt = t.partsT(known, ids.length); } }
    const cells = [
      ['box', pb, t.parts, pt],
      ['users', visits == null ? '—' : num(visits, L), t.visits(visits == null ? 0 : visits), ''],
      ['truck', dl ? `${rng(dl.post)} ${t.days}` : '—', dl ? `${t.post} · ${t.rs(rng(dl.rs))}` : t.post, ''],
      ['store', ns == null ? '—' : String(ns), t.shops(ns == null ? 0 : ns), ''],
    ];
    const e = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    el.innerHTML = cells.map(([i, b, s, tt]) => `<div class="st"${tt ? ` title="${e(tt)}"` : ''}>${svg(i)}<div><b>${e(b)}</b><span>${e(s)}</span></div></div>`).join('');
  }
  /* start: crta odmah (rok dostave), pa dopuni kad stignu /donors i broj posjeta; redraw poslije promjene jezika */
  function start(el, getL, svg) {
    const draw = () => render(el, getL(), svg);
    draw();
    donors().then(l => { if (l && l.length) { ids = l; draw(); } });
    Promise.resolve(window.ZVISIT).then(v => v != null ? v : fetch(api() + '/visits').then(r => r.ok ? r.json() : null).then(j => j && typeof j.visits === 'number' ? j.visits : null))
      .catch(() => null).then(v => { if (v != null) { visits = v; draw(); } });
    document.addEventListener('click', e => { if (e.target.closest('#lang [data-l]')) setTimeout(draw, 60); });
    return draw;
  }
  return { start, render, shops, parts, compact };
})();
