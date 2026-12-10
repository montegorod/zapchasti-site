/* Rezervna slika modela: kad katalog nema fotografiju modela, crtamo auto sa strane u istom stilu
   (bijela pozadina, auto sa strane, boja karoserije, tamna stakla, felne). Oblik po tipu karoserije iz naziva modela,
   stariji modeli (do ~1985) dobijaju hromirane branike. Autor: Igor/Claude, 2026-12-10. */
window.ZCAR = (() => {
  const SUV = /TIGUAN|TOUAREG|TAIGUN|TAYRON|T-ROC|T-CROSS|TAOS|TERAMONT|ATLAS|ILTIS|ID\.4|ID\.5|ID\.6|\bX[1-7]\b|\bIX\d?\b|\bQ[2-8]\b|E-TRON|KODIAQ|KAROQ|KAMIQ|YETI|ENYAQ|TUCSON|IX35|SANTA FE|KONA|SPORTAGE|SORENTO|SELTOS|STONIC|NIRO|QASHQAI|X-TRAIL|JUKE|MURANO|PATHFINDER|RAV ?4|LAND CRUISER|C-HR|HIGHLANDER|CR-V|HR-V|CX-\d|DUSTER|CAPTUR|KADJAR|KOLEOS|AUSTRAL|\b[235]008\b|AIRCROSS|DISCOVERY|RANGE ROVER|DEFENDER|FREELANDER|EVOQUE|CAYENNE|MACAN|\bXC\d\d|\bGL[ABCEKS]?\b|\bML\b|G-CLASS|KUGA|ECOSPORT|EDGE|EXPLORER|PUMA|CHEROKEE|WRANGLER|COMPASS|RENEGADE|VITARA|JIMNY|S-CROSS|OUTLANDER|\bASX\b|PAJERO|ECLIPSE CROSS|FORESTER|OUTBACK|XV\b|ATECA|ARONA|TARRACO|FORMENTOR|MOKKA|ANTARA|FRONTERA|CROSSLAND|GRANDLAND|STELVIO|TONALE|500X|\bLADA NIVA|\bNIVA\b|TIVOLI|KORANDO|REXTON|KYRON|TAVOLARA|BORREGO/;
  function body(n) {
    n = String(n || '').toUpperCase();
    if (/PICK-?UP|PLATFORM|CHASSIS|AMAROK|HILUX|NAVARA|RANGER|L200|D-MAX|TRITON|GLADIATOR|MUSSO|ACTYON SPORTS/.test(n)) return 'pickup';
    if (/CONVERTIBLE|CABRIO|ROADSTER|SPIDER|SPYDER|\bTARGA\b/.test(n)) return 'cabrio';
    if (/TRANSPORTER|CARAVELLE|MULTIVAN|MICROBUS|CALIFORNIA|BUZZ|CRAFTER|SPRINTER|DUCATO|JUMPER|BOXER|TRANSIT(?! CONNECT| COURIER)|\bMASTER\b|MOVANO|TRAFIC|VIVARO|\bVITO\b|V-CLASS|\bDAILY\b|\bBUS\b|CAMPER|FRIDOLIN|\bLT\b|JUMPY|EXPERT|SCUDO|PROACE|H-?1\b|STARIA|\bT[1-7]\b/.test(n)) return /VAN|CARGO|BOX|PANEL|FURGON/.test(n) ? 'bigvan' : 'bus';
    if (/CADDY|KANGOO|BERLINGO|PARTNER|DOBLO|COMBO|RIFTER|CITAN|COURIER|CONNECT|FIORINO|NEMO|BIPPER|TOWNSTAR|LODGY|DOKKER|TOURAN|SHARAN|ALHAMBRA|GALAXY|ZAFIRA|MERIVA|SCENIC|ESPACE|PICASSO|C8\b|807\b|MULTIPLA|\bMPV\b|CARNIVAL|SPACEFOX|SURAN|SPORTSVAN|GOLF PLUS/.test(n)) return 'van';
    if (/VARIANT|ESTATE|\bKOMBI\b|TOURING|AVANT|SPORTWAGON|SPORTS ?WAGON|BREAK|\bSW\b|TOURER|CARAVAN|WAGON|SHOOTING|ALLTRACK|\bCOMBI\b|SPORTS TOURER|SPORTBRAKE|CROSS COUNTRY/.test(n)) return 'wagon';
    if (/\bVAN\b|CARGO|BOX/.test(n)) return 'van';
    if (SUV.test(n)) return 'suv';
    if (/COUP[EÉ]|SCIROCCO|KARMANN|SP-1|CORRADO|\bTT\b|\bRCZ\b|\bGT86\b|\bBRZ\b|\bMX-5\b|\b911\b|CAYMAN|\bZ[34]\b/.test(n)) return 'coupe';
    if (/SALOON|SEDAN|LIMOUSINE|NOTCHBACK|JETTA|SANTANA|DERBY|VOYAGE|VENTO|BORA|PASSAT|QUANTUM|LIFTBACK|ID\.7|ARTEON|\bCC\b|PHAETON|\bTL\b|\bCITY\b|LOGAN|SYMBOL|LINEA|\bA[468]\b|\b[357] ?SERIES|\b[357]\d\d[DI]?\b|\bC-CLASS|\bE-CLASS|\bS-CLASS|\bW?20[1-6]\b|INSIGNIA|VECTRA|MONDEO|MAZDA ?6|AVENSIS|CAMRY|ACCORD|SUPERB|OCTAVIA|LAGUNA|TALISMAN|\b40[67]\b|\b50[78]\b|\b60[17]\b|C5\b|C6\b|\b156\b|\b159\b|GIULIA|OPTIMA|SONATA|ELANTRA|SOLARIS|RIO SEDAN/.test(n)) return 'sedan';
    return 'hatch';
  }
  /* kontura karoserije: tačke (x, y) na platnu 320×200, tlo na y=172; poluprečnik zaobljenja po tački */
  const P = {
    hatch:  { pts: [[22,150,6],[22,116,12],[106,102,10],[150,64,16],[246,64,12],[290,96,8],[296,108,6],[298,150,6]], wf: 78, wr: 246, r: 24, glass: 'std', pillar: 0.47 },
    sedan:  { pts: [[18,150,6],[18,116,12],[104,104,10],[142,68,16],[214,66,16],[256,98,10],[300,104,8],[300,150,6]], wf: 74, wr: 246, r: 24, glass: 'std', pillar: 0.5 },
    wagon:  { pts: [[18,150,6],[18,116,12],[102,104,10],[140,66,16],[284,64,10],[298,98,8],[300,108,6],[300,150,6]], wf: 74, wr: 250, r: 24, glass: 'wagon', pillar: 0.36 },
    coupe:  { pts: [[18,148,6],[18,118,12],[110,106,10],[156,72,18],[206,70,18],[270,100,12],[302,108,8],[302,148,6]], wf: 76, wr: 250, r: 23, glass: 'coupe' },
    cabrio: { pts: [[18,148,6],[18,118,12],[112,106,8],[300,104,8],[302,148,6]], wf: 76, wr: 250, r: 23, glass: 'cabrio' },
    suv:    { pts: [[18,146,6],[18,104,14],[100,92,10],[136,54,14],[276,52,10],[296,88,8],[300,98,6],[300,146,6]], wf: 76, wr: 250, r: 27, glass: 'wagon', pillar: 0.4 },
    pickup: { pts: [[14,146,6],[14,102,12],[84,92,10],[112,54,12],[182,52,8],[188,96,4],[304,98,4],[306,146,6]], wf: 64, wr: 250, r: 27, glass: 'cab' },
    van:    { pts: [[18,150,6],[18,110,14],[66,98,12],[112,50,16],[282,48,10],[298,60,8],[300,150,6]], wf: 72, wr: 250, r: 24, glass: 'van' },
    bus:    { pts: [[14,150,6],[14,96,14],[30,82,10],[58,42,16],[300,40,10],[306,50,6],[306,150,6]], wf: 66, wr: 252, r: 24, glass: 'bus' },
    bigvan: { pts: [[14,150,6],[14,96,14],[30,82,10],[58,42,16],[300,40,10],[306,50,6],[306,150,6]], wf: 66, wr: 252, r: 24, glass: 'bigvan' },
  };
  /* zaobljeni poligon */
  function rpath(pts) {
    const n = pts.length; let d = '';
    for (let i = 0; i < n; i++) {
      const [x, y, r] = pts[i], [px, py] = pts[(i - 1 + n) % n], [nx, ny] = pts[(i + 1) % n];
      const l1 = Math.hypot(x - px, y - py) || 1, l2 = Math.hypot(nx - x, ny - y) || 1, k1 = Math.min(r, l1 / 2) / l1, k2 = Math.min(r, l2 / 2) / l2;
      const a = [x + (px - x) * k1, y + (py - y) * k1], b = [x + (nx - x) * k2, y + (ny - y) * k2];
      d += (i ? 'L' : 'M') + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'Q' + x + ' ' + y + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1);
    }
    return d + 'Z';
  }
  const lerp = (a, b, t) => a + (b - a) * t;
  const onLine = (p, q, y) => { const t = (y - p[1]) / ((q[1] - p[1]) || 1); return [lerp(p[0], q[0], t), y]; };
  const PAL = ['#c51f2e', '#b8bfc8', '#3e444c', '#22508f', '#e9ecef', '#1c1f23', '#7d1424', '#2d6a50', '#d8d0bc', '#c96a1b'];
  const mix = (h, t, k) => { const a = parseInt(h.slice(1), 16), b = parseInt(t.slice(1), 16); const c = [16, 8, 0].map(s => Math.round(lerp((a >> s) & 255, (b >> s) & 255, k))); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); };
  const hash = s => { let h = 7; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h; };
  function svg(name, year, seed) {
    const t = body(name), p = P[t], old = year && year < 1986, col = PAL[hash(seed || name) % PAL.length];
    const lt = mix(col, '#ffffff', 0.35), dk = mix(col, '#000000', 0.35), id = 'g' + (hash(seed || name) % 99999);
    const pts = p.pts, sill = 150, belt = t === 'bus' || t === 'bigvan' ? 92 : t === 'van' ? 98 : t === 'pickup' ? 92 : t === 'suv' ? 92 : 104;
    let g = '', top = '';
    /* stakla */
    const G = 'fill="url(#' + id + 'w)"';
    if (p.glass === 'std' || p.glass === 'wagon' || p.glass === 'coupe') {
      const A = pts[2], B = pts[3], C = pts[4], D = pts[5];
      const a = onLine(A, B, belt - 3), b = [B[0] + 5, B[1] + 6], c = [C[0] - (p.glass === 'wagon' ? 4 : 2), C[1] + 6], dd = p.glass === 'wagon' ? [C[0] - 2, belt - 3] : onLine(C, D, belt - 3);
      if (p.glass === 'wagon') dd[0] = Math.min(dd[0], D[0] - 8);
      g += `<path d="${rpath([[a[0] + 6, a[1], 2], [b[0], b[1], 8], [c[0], c[1], 6], [dd[0] - 6, dd[1], 2]])}" ${G}/>`;
      if (p.pillar) { const x = lerp(a[0], dd[0], p.pillar); g += `<rect x="${x - 3.5}" y="${b[1] - 2}" width="7" height="${belt - b[1] + 2}" fill="${col}"/>`; }
      if (p.glass === 'wagon') { const x = lerp(a[0], dd[0], 0.72); g += `<rect x="${x - 3}" y="${b[1] - 2}" width="6" height="${belt - b[1] + 2}" fill="${col}"/>`; }
    } else if (p.glass === 'cab') {
      g += `<path d="${rpath([[94, belt - 2, 2], [116, 60, 8], [176, 59, 4], [180, belt - 2, 2]])}" ${G}/><rect x="146" y="58" width="6" height="${belt - 58}" fill="${col}"/>`;
      g += `<path d="M190 97H302" stroke="${dk}" stroke-width="3"/>`;
    } else if (p.glass === 'cabrio') {
      top += `<path d="M120 106L144 76L150 78L128 106z" fill="url(#${id}w)" stroke="#2b2f35" stroke-width="2.5" stroke-linejoin="round"/><path d="M160 106q0-22 12-24q10 0 10 24z" fill="#2b2f35"/><path d="M214 106q0-18 11-19q9 0 9 19z" fill="#2b2f35"/>`;
    } else if (p.glass === 'van') {
      g += `<path d="${rpath([[76, belt - 2, 2], [116, 56, 10], [168, 55, 4], [168, belt - 2, 2]])}" ${G}/>`;
      g += `<rect x="176" y="55" width="104" height="${belt - 57}" rx="5" ${G}/><rect x="226" y="55" width="6" height="${belt - 57}" fill="${col}"/>`;
    } else if (p.glass === 'bus' || p.glass === 'bigvan') {
      g += `<path d="${rpath([[22, 86, 2], [62, 50, 10], [92, 49, 3], [92, 86, 2]])}" ${G}/>`;
      if (p.glass === 'bus') for (let x = 100; x < 290; x += 50) g += `<rect x="${x}" y="50" width="44" height="36" rx="4" ${G}/>`;
      else g += `<path d="M96 120H300" stroke="${dk}" stroke-width="1.2" opacity=".5"/>`;
    }
    /* linije vrata, retrovizor, kvaka */
    const fx = t === 'bus' || t === 'bigvan' ? 94 : t === 'van' ? 172 : t === 'pickup' ? 112 : (pts[2][0] + 4);
    let lines = `<path d="M${fx} ${belt} V${sill - 4}" stroke="${dk}" stroke-width="1.2" opacity=".55"/>`;
    if (p.pillar) { const a = onLine(pts[2], pts[3], belt), x = lerp(a[0], p.glass === 'wagon' ? pts[4][0] : onLine(pts[4], pts[5], belt)[0], p.pillar); lines += `<path d="M${x} ${belt} V${sill - 4}" stroke="${dk}" stroke-width="1.2" opacity=".55"/><rect x="${x - 26}" y="${belt + 8}" width="12" height="3" rx="1.5" fill="${dk}" opacity=".6"/><rect x="${x + 12}" y="${belt + 8}" width="12" height="3" rx="1.5" fill="${dk}" opacity=".6"/>`; }
    if (t !== 'cabrio') lines += `<path d="M${fx - 6} ${belt - 4}l-8 -6h-6l2 8z" fill="${dk}"/>`;
    lines += `<path d="M24 ${belt + 4}H296" stroke="#ffffff" stroke-width="1.4" opacity=".28"/>`;
    /* svjetla i branici */
    const fy = pts[1][1], ry = pts[pts.length - 2][1], x1 = pts[pts.length - 1][0], x0 = pts[0][0];
    let lt2 = `<path d="M${x0 + 1} ${fy + 4}h14l-2 10h-12z" fill="#f4f6f8" stroke="#9aa1aa" stroke-width=".8"/>`;
    lt2 += `<path d="M${x1 - 1} ${ry + 4}h-10l1 12h9z" fill="#c4161c"/>`;
    lt2 += old ? `<rect x="${x0 - 4}" y="${sill - 16}" width="30" height="6" rx="3" fill="#cfd4da" stroke="#8a9098" stroke-width=".8"/><rect x="${x1 - 26}" y="${sill - 16}" width="30" height="6" rx="3" fill="#cfd4da" stroke="#8a9098" stroke-width=".8"/>`
                : `<path d="M${x0} ${sill - 10}H${x0 + 40}M${x1} ${sill - 10}H${x1 - 34}" stroke="${dk}" stroke-width="2" opacity=".35"/>`;
    /* točkovi */
    const wheel = (cx, r) => { const cy = 172 - r; let s = `<circle cx="${cx}" cy="${cy}" r="${r + 5}" fill="#1a1c1f"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#26292d"/><circle cx="${cx}" cy="${cy}" r="${r * 0.62}" fill="url(#${id}r)"/>`;
      for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; s += `<path d="M${cx} ${cy}L${(cx + Math.cos(a) * r * 0.58).toFixed(1)} ${(cy + Math.sin(a) * r * 0.58).toFixed(1)}" stroke="#8d949c" stroke-width="${(r * 0.16).toFixed(1)}" stroke-linecap="round"/>`; }
      return s + `<circle cx="${cx}" cy="${cy}" r="${r * 0.14}" fill="#5c636b"/>`; };
    const clip = `<clipPath id="${id}c"><path d="${rpath(pts)}"/></clipPath>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 200"><defs>${clip}<linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset=".45" stop-color="${col}"/><stop offset="1" stop-color="${dk}"/></linearGradient><linearGradient id="${id}w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4b5560"/><stop offset=".55" stop-color="#20262d"/><stop offset="1" stop-color="#11151a"/></linearGradient><radialGradient id="${id}r"><stop offset="0" stop-color="#e3e7eb"/><stop offset="1" stop-color="#9aa2ab"/></radialGradient></defs>`
      + `<rect width="320" height="200" fill="#fff"/><ellipse cx="160" cy="173" rx="150" ry="6" fill="#000" opacity=".14"/>`
      + `<path d="${rpath(pts)}" fill="url(#${id}b)" stroke="${dk}" stroke-width="1"/>`
      + `<g clip-path="url(#${id}c)">${g}${lines}${lt2}<rect x="0" y="${sill - 6}" width="320" height="10" fill="${dk}" opacity=".35"/></g>`
      + top + wheel(p.wf, p.r) + wheel(p.wr, p.r) + `</svg>`;
  }
  const url = (name, year, seed) => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(name, year, seed));
  /* onerror na <img>: zamijeni crtežom (data-n = naziv modela, data-y = godina) */
  function fb(img) {
    /* prvo naša fotografija iz Gemini (models/<id>.jpg), tek onda crtež */
    const m = /\/models\/(\d+)\.jpg/.exec(img.src) || [], id = +(img.dataset.id || m[1] || 0);
    if (id && !img.dataset.tried && (window.ZMODELS || []).includes(id)) { img.dataset.tried = 1; img.style.visibility = ''; img.src = 'models/' + id + '.jpg'; return; }
    img.onerror = null; img.style.visibility = ''; img.src = url(img.dataset.n || img.alt || '', parseInt(img.dataset.y) || 0, img.dataset.n || ''); }
  return { body, svg, url, fb };
})();
