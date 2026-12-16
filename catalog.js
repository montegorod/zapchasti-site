/* Katalog djelova (Auto Parts Catalog, RapidAPI) preko našeg servera-posrednika (site/catalog-proxy).
   Autor: Igor/Claude, 2026-12-09. Ključ API-ja NIJE ovdje: stoji samo na serveru-posredniku.
   Dok CATALOG_API nije upisan, sajt radi kao maket (primjer podataka). */
window.CATALOG_API = 'https://zapchasti-catalog.monte-gorodnichii.workers.dev';
try{ if(!window.CATALOG_API) window.CATALOG_API = localStorage.getItem('catalogApi') || ''; }catch(e){} /* za test: localStorage.catalogApi */   /* npr. 'https://zapchasti-catalog.<ime>.workers.dev' — upisuje Claude posle postavljanja */

/* Kad server-posrednik ne odgovara (mreža, 5xx, 429, isteklo vrijeme), ne pokazujemo grešku odmah: indikator učitavanja ostaje,
   a upit ponavljamo sam: poslije 1 s, 2 s i 3 s (3 ponavljanja, ~6 s), mimo keša pregledača. Tek ako sve propadne —
   miran tekst s dugmetom „Pokušaj ponovo“ i čet (ZNET.downHtml), i jedna poruka nama na /feedback: [CATALOG_DOWN] (jednom po sesiji).
   Igor/Claude, 11.12. Koriste ga catalog.js (katalog), donors.js i delovi.html (prodavci), vin.html i index.html (poruka). */
window.ZNET = (() => {
  const WAIT = [1000, 2000, 3000], TIMEOUT = 20000;
  const again = s => s === 408 || s === 429 || s >= 500;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  /* Propusnica za pretragu (zaštita od robota, p.4, Igor/Claude 16.12): nevidljivi Cloudflare Turnstile → POST /gate → kratka propusnica
     (30 min, sessionStorage zp_gate) u zaglavlju X-Zp-Gate. Server bez nje odgovara 401 {gate:1}: uzimamo novu i ponavljamo jednom.
     Bez TS_KEY, ili kad server kaže off, ili kad Turnstile ne proradi — šaljemo kao prije (server odlučuje). Lokalno — test-ključ Cloudflare. */
  const TS_KEY = /^(localhost|127\.0\.0\.1)$/.test(location.hostname) ? '1x00000000000000000000BB' : '0x4AAAAAAGyvINzH2UkbVfBu';   /* Turnstile parts-panorama (invisible), domen montegorod.github.io; za partspanorama.com dodati domen u vidžet */
  const GATED = /\/(offer|detail|supcheck|search|oem|articles)\?/;
  const apiBase = () => (window.CATALOG_API || 'https://zapchasti-catalog.monte-gorodnichii.workers.dev').replace(/\/+$/, '');
  const gRead = () => { try { const j = JSON.parse(sessionStorage.getItem('zp_gate') || 'null'); return j && j.g && j.exp * 1000 > Date.now() + 60000 ? j.g : null; } catch (e) { return null; } };
  const gSave = j => { try { if (j) sessionStorage.setItem('zp_gate', JSON.stringify(j)); else sessionStorage.removeItem('zp_gate'); } catch (e) { /* */ } };
  let tsP = null, gP = null;
  const tsLoad = () => window.turnstile ? Promise.resolve() : (tsP = tsP || new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true;
    s.onload = ok; s.onerror = () => { tsP = null; no(new Error('ts load')); }; document.head.appendChild(s);
  }));
  const tsToken = () => tsLoad().then(() => new Promise((ok, no) => {
    const d = document.createElement('div'); d.style.cssText = 'position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden'; document.body.appendChild(d);
    let id = null, fin = false;
    const end = (f, x) => { if (fin) return; fin = true; clearTimeout(tm); try { if (id != null) turnstile.remove(id); } catch (e) { /* */ } d.remove(); f(x); };
    const tm = setTimeout(() => end(no, new Error('ts timeout')), 15000);
    try { id = turnstile.render(d, { sitekey: TS_KEY, action: 'search', callback: t => end(ok, t), 'error-callback': () => end(no, new Error('ts')), 'timeout-callback': () => end(no, new Error('ts')) }); }
    catch (e) { end(no, e); }
  }));
  /* gate(bad): važeća propusnica; bad = ona koju je server odbio (tada nova, ali samo jedna za sve istovremene upite) */
  function gate(bad) {
    if (!TS_KEY) return Promise.resolve(null);
    { const g = gRead(); if (g && g !== bad) return Promise.resolve(g); }
    if (gP) return gP;
    gSave(null);
    gP = tsToken().then(t => fetch(apiBase() + '/gate', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ t }) }))
      .then(r => r.json()).then(j => { if (j && j.g) { gSave({ g: j.g, exp: j.exp }); return j.g; } return null; })
      .catch(() => null).finally(() => { gP = null; });
    return gP;
  }
  const withGate = (opt, g) => g ? { ...opt, headers: { ...(opt.headers || {}), 'X-Zp-Gate': g } } : opt;
  /* get(url, opt): Response (i 4xx, njih ne ponavljamo) ili greška s e.down = true kad server ne odgovara ni poslije 3 ponavljanja */
  async function get(url, opt = {}) {
    let st = 0, gated = GATED.test(url), regated = false;
    if (gated) opt = withGate(opt, await gate());
    for (let i = 0; i <= WAIT.length; i++) {
      if (i) await sleep(WAIT[i - 1]);
      const ctl = typeof AbortController === 'function' ? new AbortController() : null, tm = ctl && setTimeout(() => ctl.abort(), TIMEOUT);
      try {
        let r = await fetch(url, { ...opt, ...(i ? { cache: 'no-store' } : {}), ...(ctl ? { signal: ctl.signal } : {}) });
        if (gated && r.status === 401 && !regated) {   // propusnica istekla / druga IP adresa: nova pa još jednom
          const j = await r.clone().json().catch(() => null);
          if (j && j.gate) { regated = true; opt = withGate(opt, await gate((opt.headers || {})['X-Zp-Gate'] || '')); r = await fetch(url, { ...opt, cache: 'no-store', ...(ctl ? { signal: ctl.signal } : {}) }); }
          /* provjera pregledača nije prošla ni drugi put: ne „0 ponuda“, nego poruka s dugmetom „Pokušaj ponovo“ (e.down) */
          if (r.status === 401) { const k = await r.clone().json().catch(() => null); if (k && k.gate) { report(url, 'gate'); const e = new Error('gate'); e.down = true; e.status = 401; throw e; } }
        }
        if (!again(r.status)) return r;
        st = r.status;
      } catch (e) { if (e && e.message === 'gate') throw e; st = e && e.name === 'AbortError' ? 'timeout' : 'network'; }
      finally { if (tm) clearTimeout(tm); }
    }
    report(url, st);
    const e = new Error('HTTP ' + st); e.down = true; e.status = st; throw e;
  }
  /* jedna poruka po sesiji pregledača, kao [LIMIT] u common.js */
  function report(url, st) {
    try { if (sessionStorage.getItem('zp_cdown')) return; sessionStorage.setItem('zp_cdown', '1'); } catch (e) { /* bez sessionStorage: šaljemo */ }
    const api = (window.CATALOG_API || 'https://zapchasti-catalog.monte-gorodnichii.workers.dev').replace(/\/+$/, '');
    try { fetch(api + '/feedback', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ text: `[CATALOG_DOWN] ${url} ${st}`, page: location.href, lang: window.Z ? Z.L : '' }), keepalive: true }).catch(() => {}); } catch (e) { /* */ }
  }
  /* poruka kad sva ponavljanja propadnu; retry = šta dugme radi (bez njega — ponovo učitaj stranicu). Tekst prevodi Z.tr/tr stranice. */
  const FN = new Map(); let seq = 0;
  function downHtml(retry) {
    const k = String(++seq); FN.set(k, retry || (() => location.reload()));
    return `<div class="zdown" role="status"><p><span>Katalog je trenutno zauzet. Pokušajte ponovo za minut.</span></p><p><button class="ghost" type="button" data-zretry="${k}">Pokušaj ponovo</button> <a href="#" data-chat>Pitajte nas u četu</a></p></div>`;
  }
  if (typeof document !== 'undefined') document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-zretry]'); if (!b) return; e.preventDefault(); const f = FN.get(b.dataset.zretry); FN.delete(b.dataset.zretry); (f || (() => location.reload()))(); });
  return { get, downHtml, report, WAIT };
})();

window.ZC = (() => {
  const base = () => (window.CATALOG_API || '').replace(/\/+$/, '');
  const on = () => !!base();
  const mem = new Map();
  /* tip vozila (1 auto, 4 kombi, 2 kamion, 3 motocikl, 10 traktor) ide u svaki upit kataloga */
  let TYPE = '1';
  async function get(path) {
    if (!on()) throw new Error('off');
    if (TYPE !== '1' && !/^\/(search|oem|vin)\?/.test(path)) path += (path.includes('?') ? '&' : '?') + 'type=' + TYPE;
    if (mem.has(path)) return mem.get(path);
    /* greška (429, 5xx, mreža): ZNET ponavlja upit 3 puta mimo keša pregledača (zamijenio je jedno ponavljanje od 11.12). Igor, 11.12. */
    const p = ZNET.get(base() + path).then(async r => { const j = await r.json().catch(() => null); if (!r.ok) throw new Error((j && j.error) || ('HTTP ' + r.status)); return j; });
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
    get type() { return TYPE; }, setType(t) { TYPE = ['1', '2', '3', '4', '10'].includes(String(t)) ? String(t) : '1'; },
    makes: () => get('/makes').then(j => list(j).map(o => ({ id: String(idOf(o, 'manufacturer') || idOf(o, 'manu')), name: String(nameOf(o, 'manufacturer')) })).filter(o => o.id && o.name).sort((a, b) => a.name.localeCompare(b.name))),
    models: mf => get('/models?mf=' + mf).then(j => list(j).map(o => ({ id: String(idOf(o, 'model')), name: String(nameOf(o, 'model')), from: pick(o, /yearOf|from|start/i), to: pick(o, /yearTo|to$|end/i) })).filter(o => o.id)
      /* porodica po abecedi, a unutar porodice od najnovije ka najstarijoj (GOLF VIII 2019, GOLF VII 2012 … GOLF I 1974) — Igor, 12.12; bez godine na kraj */
      .filter((o, i, a) => a.findIndex(y => y.name === o.name && y.from === o.from) === i)   /* katalog ponekad ponavlja isti model */
      .sort((a, b) => { const fa = a.name.split(/[\s(]/)[0], fb = b.name.split(/[\s(]/)[0]; return fa.localeCompare(fb, 'en', { numeric: true }) || String(b.from || '0000').localeCompare(String(a.from || '0000')) || a.name.localeCompare(b.name, 'en', { numeric: true }); })),
    /* <option> grupisani po porodici modela (prva riječ: OCTAVIA, FABIA…) */
    modelOptions: (l, label) => { const g = new Map(); for (const m of l) { const f = m.name.split(/[\s(]/)[0] || m.name; if (!g.has(f)) g.set(f, []); g.get(f).push(m); }
      const e = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      return [...g].map(([f, ms]) => `<optgroup label="${e(f)}">${ms.map(m => `<option value="${e(m.id)}">${e(label(m))}</option>`).join('')}</optgroup>`).join(''); },
    /* motori: /engines daje snagu, godine, gorivo, karoseriju i kod motora; isti vehicleId sa više kodova spajamo */
    vehicles: m => get('/engines?model=' + m).then(j => { const by = new Map();
      for (const o of list(j)) { const id = String(o.vehicleId || ''); if (!id) continue; const code = o.engineCodes ? String(o.engineCodes) : '';
        if (by.has(id)) { const x = by.get(id); if (code && !x.codes.includes(code)) x.codes.push(code); continue; }
        by.set(id, { id, name: String(o.typeEngineName || ''), kw: o.powerKw ? Math.round(+o.powerKw) : '', hp: o.powerPs ? Math.round(+o.powerPs) : '', fuel: o.fuelType || '', body: o.bodyType || '',
          from: o.constructionIntervalStart || '', to: o.constructionIntervalEnd || '', codes: code ? [code] : [] }); }
      return [...by.values()].sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true }) || (+a.kw || 0) - (+b.kw || 0) || String(a.from).localeCompare(String(b.from))); }),
    /* tekst motora: 2.0 TDI · 110 kW / 150 KS · Dizel · CRLB · 2013–2017 */
    engineLabel: x => [x.name, x.kw && `${x.kw} kW / ${x.hp} ${window.Z && Z.T ? Z.T('KS') : 'KS'}`, x.fuel, x.codes.join(', '), x.from && (String(x.from).slice(0, 4) + '–' + (x.to ? String(x.to).slice(0, 4) : ''))].filter(Boolean).join(' · '),
    /* slika modela: prvo naša kopija (models/<id>.jpg), inače direktan link kataloga (bez upita, ne troši limit) */
    img: modelId => (window.ZMODELS || []).includes(+modelId) ? `models/${modelId}.jpg` : `https://fsn1.your-objectstorage.com/tecdoc2025/models/${modelId}.jpg`,
    family: m => (m.name.split(/[\s(]/)[0] || m.name),
    /* pločice generacija sa slikama */
    genTiles: (l, sel) => { const e = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      return `<div class="gens">${l.map(m => `<button type="button" class="gen" data-model="${e(m.id)}" aria-pressed="${m.id === sel}"><img loading="lazy" alt="" src="${e(api.img(m.id))}" data-n="${e(m.name)}" data-y="${e(String(m.from || '').slice(0, 4))}" onerror="window.ZCAR?ZCAR.fb(this):this.style.visibility='hidden'"><b>${e(m.name)}</b><small>${m.from ? String(m.from).slice(0, 4) + '–' + (m.to ? String(m.to).slice(0, 4) : '') : ''}</small></button>`).join('')}</div>`; },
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
