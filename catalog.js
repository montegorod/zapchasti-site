/* Katalog djelova (Auto Parts Catalog, RapidAPI) preko našeg servera-posrednika (site/catalog-proxy).
   Autor: Igor/Claude, 2026-12-09. Ključ API-ja NIJE ovdje: stoji samo na serveru-posredniku.
   Dok CATALOG_API nije upisan, sajt radi kao maket (primjer podataka). */
window.CATALOG_API = 'https://zapchasti-catalog.monte-gorodnichii.workers.dev';
try{ if(!window.CATALOG_API) window.CATALOG_API = localStorage.getItem('catalogApi') || ''; }catch(e){} /* za test: localStorage.catalogApi */   /* npr. 'https://zapchasti-catalog.<ime>.workers.dev' — upisuje Claude posle postavljanja */

window.ZC = (() => {
  const base = () => (window.CATALOG_API || '').replace(/\/+$/, '');
  const on = () => !!base();
  const mem = new Map();
  async function get(path) {
    if (!on()) throw new Error('off');
    if (mem.has(path)) return mem.get(path);
    const p = fetch(base() + path).then(async r => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error((j && j.error) || ('HTTP ' + r.status)); return j; });
    mem.set(path, p); p.catch(() => mem.delete(path)); return p;
  }
  /* odgovori kataloga imaju različite oblike: tražimo listu i polja po imenu, bez krutog šablona */
  function list(x) {
    if (Array.isArray(x)) return x;
    if (x && typeof x === 'object') { for (const v of Object.values(x)) if (Array.isArray(v) && v.length && typeof v[0] === 'object') return v;
      for (const v of Object.values(x)) if (v && typeof v === 'object') { const l = list(v); if (l.length) return l; } }
    return [];
  }
  /* alternative u regexu (a|b|c) provjeravamo redom: prva ima prednost */
  const alts = src => { const out = []; let d = 0, cur = ''; for (const ch of src) { if (ch === '(') d++; if (ch === ')') d--; if (ch === '|' && d === 0) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; };
  const pick = (o, re) => { if (!o) return ''; const fl = re.flags; for (const alt of alts(re.source)) { const r = new RegExp(alt, fl); for (const [k, v] of Object.entries(o)) if (r.test(k) && (typeof v === 'string' || typeof v === 'number') && v !== '') return v; } return ''; };
  const idOf = (o, w) => pick(o, new RegExp('^' + w + 'Id$', 'i')) || pick(o, new RegExp(w + '.*Id$', 'i'));
  const nameOf = (o, w) => pick(o, new RegExp('^' + w + '(Name|Description)$', 'i')) || pick(o, /Name$/i) || pick(o, /Description$/i) || pick(o, /name/i);
  /* stablo kategorija: {categories: {"<id>": {text, children: {...}}}} — id je ključ, naziv u "text" */
  function tree(x) {
    const conv = obj => Object.entries(obj || {}).filter(([, v]) => v && typeof v === 'object' && v.text)
      .map(([k, v]) => ({ id: k, name: String(v.text), kids: conv(Array.isArray(v.children) ? {} : v.children) }))
      .sort((a, b) => a.name.localeCompare(b.name));
    return conv((x && x.categories) || x);
  }
  const api = {
    on,
    makes: () => get('/makes').then(j => list(j).map(o => ({ id: String(idOf(o, 'manufacturer') || idOf(o, 'manu')), name: String(nameOf(o, 'manufacturer')) })).filter(o => o.id && o.name).sort((a, b) => a.name.localeCompare(b.name))),
    models: mf => get('/models?mf=' + mf).then(j => list(j).map(o => ({ id: String(idOf(o, 'model')), name: String(nameOf(o, 'model')), from: pick(o, /yearOf|from|start/i), to: pick(o, /yearTo|to$|end/i) })).filter(o => o.id)
      /* po abecedi, pa po godini početka: GOLF IV, GOLF V, GOLF VI… */
      .filter((o, i, a) => a.findIndex(y => y.name === o.name && y.from === o.from) === i)   /* katalog ponekad ponavlja isti model */
      .sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }) || String(a.from).localeCompare(String(b.from)))),
    /* <option> grupisani po porodici modela (prva riječ: OCTAVIA, FABIA…) */
    modelOptions: (l, label) => { const g = new Map(); for (const m of l) { const f = m.name.split(/[\s(]/)[0] || m.name; if (!g.has(f)) g.set(f, []); g.get(f).push(m); }
      const e = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      return [...g].map(([f, ms]) => `<optgroup label="${e(f)}">${ms.map(m => `<option value="${e(m.id)}">${e(label(m))}</option>`).join('')}</optgroup>`).join(''); },
    vehicles: m => get('/vehicles?model=' + m).then(j => list(j).map(o => ({ id: String(idOf(o, 'vehicle') || idOf(o, 'type') || idOf(o, 'car')), name: String(pick(o, /typeEngineName|engineName|typeName|description|name/i)), kw: pick(o, /kw/i), hp: pick(o, /hp|ps/i), fuel: pick(o, /fuel/i), from: pick(o, /constructionIntervalStart|yearFrom|from/i), to: pick(o, /constructionIntervalEnd|yearTo|to$/i) })).filter((o, i, a) => o.id && a.findIndex(y => y.id === o.id) === i).sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }))),
    categories: v => get('/categories?vehicle=' + v).then(tree),
    articles: (v, c) => get(`/articles?vehicle=${v}&cat=${c}`).then(j => list(j).map(o => ({ id: String(idOf(o, 'article')), no: String(pick(o, /^articleNo$|articleNumber/i)), brand: String(pick(o, /supplierName|brandName|brand/i)), name: String(pick(o, /articleProductName|productName|genericArticle|name/i)) })).filter(o => o.no)),
    oem: ids => get('/oem?ids=' + ids.join(',')).then(j => list(j).flatMap(o => (Array.isArray(o.oemNo) ? o.oemNo : [o]).map(x => ({ id: String(idOf(o, 'article')), oem: String(pick(x, /oemDisplayNo|oemNo|oeNumber/i)), brand: String(pick(x, /oemBrand|brand/i)) }))).filter(o => o.oem)),
    vin: v => get('/vin?v=' + encodeURIComponent(v)),
    search: n => get('/search?n=' + encodeURIComponent(n)).then(j => list(j).map(o => ({ id: String(idOf(o, 'article')), no: String(pick(o, /^articleNo$|articleNumber/i)), brand: String(pick(o, /supplierName|brandName|brand/i)), name: String(pick(o, /articleProductName|productName|name/i)) })).filter(o => o.no)),
    /* iz odgovora VIN dekodera izvlačimo marku, model i vozilo (ako ih katalog vrati) */
    vinInfo(j) { const flat = {}; const walk = (x, d) => { if (!x || typeof x !== 'object' || d > 4) return; for (const [k, v] of Object.entries(x)) { if (typeof v === 'string' || typeof v === 'number') { if (!(k in flat)) flat[k] = v; } else walk(v, d + 1); } }; walk(j, 0);
      const f = re => { for (const [k, v] of Object.entries(flat)) if (re.test(k) && v !== '') return v; return ''; };
      return { make: f(/manufacturerName|^make$|brand/i), model: f(/modelName|^model$/i), year: f(/year/i), engine: f(/engine|typeEngineName/i), mf: f(/manufacturerId|manuId/i), modelId: f(/modelId/i), vehicle: f(/vehicleId|carId|typeId/i), raw: flat }; },
  };
  return api;
})();
