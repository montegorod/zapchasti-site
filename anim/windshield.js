// Автор: Игорь (Claude), 2026-12-11. Анимация «лобовое стекло» на главной: рисованные слои Gemini (anim/windshield/), минута по кругу.
// Собрано из igor/animation/layers/windshield-layers.html скриптом build_site_js.py. Вне экрана на паузе.
(function () {
  const run = (async (cv, BASE) => {
  const LOOP = 60;                                   // секунд в круге
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
  const L = await (await fetch(BASE + 'layout.json')).json();
  const img = (n) => new Promise((ok, bad) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => bad(n); i.src = BASE + n.replace('.png', '.webp'); });
  const names = ['day-sky', 'day-land', 'dusk-sky', 'dusk-land', 'night-sky', 'night-land', 'glass', 'frame', 'piston', 'plug', 'wiper', 'sun', 'moon', 'spark', ...L.clouds.map((_, i) => 'cloud' + (i + 1))];
  const I = {};
  for (const n of names) I[n] = await img(n + '.png');
  const W = L.w, H = L.h;
  const C = L.crop; cv.width = C.w; cv.height = C.h;
  const ctx = cv.getContext('2d');
  const mk = () => { const c = document.createElement('canvas'); c.width = W; c.height = H; return [c, c.getContext('2d')]; };
  const [skyC, sky] = mk(), [inC, inn] = mk();

  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  // ---------- расписание ----------
  // день 0–17, закат 17–25, сумерки→ночь 25–30, ночь 30–42, рассвет 42–50, утро→день 50–55, день 55–60
  function sky3(t) {
    const toDusk = smooth(16, 24, t) * (1 - smooth(46, 53, t));
    const toNight = smooth(24, 30, t) * (1 - smooth(41, 47, t));
    return { day: 1, dusk: toDusk, night: toNight };
  }
  const RAINS = [[7, 27]];                     // 20 секунд дождя днём и на закате
  const WIPE = 1.4, EVERY = 3.2;
  const wipes = []; RAINS.forEach(([s, e]) => { for (let w = s + 2; w < e; w += EVERY) wipes.push(w); wipes.push(e + 0.4); });
  const A0 = L.wiper.rest, A1 = L.wiper.up;    // углы дворника, градусы
  const wAng = (t) => { for (const w of wipes) if (t >= w && t < w + WIPE) { const k = (1 - Math.cos(2 * Math.PI * (t - w) / WIPE)) / 2; return A0 + (A1 - A0) * k; } return A0; };
  const rainK = (t) => { let k = 0; for (const [s, e] of RAINS) k = Math.max(k, smooth(s - 1, s + 2, t) * (1 - smooth(e - 1.5, e + 1, t))); return k; };
  const SPARK_EVERY = 5;                       // вспышка раз в 5 секунд (3 за 15 с)

  // струи и капли
  const streaks = Array.from({ length: 160 }, () => ({ x: rnd(), y: rnd(), sp: 0.9 + rnd() * 0.5, len: 0.03 + rnd() * 0.03 }));
  const G = L.glass; // bbox стекла
  const drops = [];
  while (drops.length < 220) {
    const x = G.x + rnd() * G.w, y = G.y + rnd() * G.h;
    let th = null;
    for (const p of L.wiper.pivots) { const dx = (p.flip ? -1 : 1) * (x - p.x), dy = p.y - y, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx) * 180 / Math.PI; if (r > 30 && r < L.wiper.len && a >= Math.min(A0, A1) && a <= Math.max(A0, A1)) { th = a; break; } }
    if (th === null) continue;
    const k = 1 - 2 * (th - A0) / (A1 - A0), t1 = WIPE / (2 * Math.PI) * Math.acos(clamp(k, -1, 1));
    drops.push({ x, y, cross: [t1, WIPE - t1], s: rnd() * 2.8, big: 0.7 + rnd() * 1.1 });
  }
  function dropAge(d, t) {
    let rain = null; for (const [s, e] of RAINS) if (t >= s && t <= e + 2) rain = [s, e];
    if (!rain) return 0;
    let last = rain[0];
    for (const w of wipes) for (const c of d.cross) { const ct = w + c; if (ct <= t && ct > last) last = ct; }
    const spawn = last + d.s;
    return spawn > t || spawn > rain[1] ? 0 : t - spawn;
  }

  function drawAt(c, im, cx, cy, scale = 1, rot = 0, alpha = 1) {
    c.save(); c.globalAlpha = alpha; c.translate(cx, cy); c.rotate(rot); c.scale(scale, scale);
    c.drawImage(im, -im.width / 2, -im.height / 2); c.restore();
  }

  function renderAt(phase) {
    const t = (((phase % 1) + 1) % 1) * LOOP;
    const S = sky3(t), rk = rainK(t);

    // --- небо: день → закат → ночь, солнце и луна за горами ---
    sky.clearRect(0, 0, W, H);
    sky.globalAlpha = 1; sky.drawImage(I['day-sky'], 0, 0);
    sky.globalAlpha = S.dusk; sky.drawImage(I['dusk-sky'], 0, 0);
    sky.globalAlpha = S.night; sky.drawImage(I['night-sky'], 0, 0);
    sky.globalAlpha = 1;
    // солнце: опускается за горы на закате, поднимается на рассвете
    const sunDown = smooth(14, 27, t) * (1 - smooth(42, 55, t));
    const sp = L.sun;
    drawAt(sky, I.sun, sp.x, sp.y + sunDown * sp.drop, sp.scale, 0, 1 - S.night * 0.9);
    // луна ночью
    const moonUp = smooth(28, 34, t) * (1 - smooth(40, 46, t));
    drawAt(sky, I.moon, L.moon.x, L.moon.y + (1 - moonUp) * L.moon.drop, L.moon.scale, 0, moonUp);
    // облака: каждое проходит стекло целиком за круг — шва нет
    L.clouds.forEach((cl, i) => {
      const span = G.w + 2 * cl.pad, x = G.x - cl.pad + (((cl.x0 + t / LOOP * cl.loops) % 1 + 1) % 1) * span;
      sky.save();
      drawAt(sky, I['cloud' + (i + 1)], x, cl.y, cl.scale, 0, 1);
      // ночью и в дождь облака темнее
      sky.restore();
    });

    // --- внутри стекла ---
    inn.clearRect(0, 0, W, H);
    inn.drawImage(skyC, 0, 0);
    // горы поверх неба (горы закрывают солнце)
    inn.globalAlpha = 1; inn.drawImage(I['day-land'], 0, 0);
    inn.globalAlpha = S.dusk; inn.drawImage(I['dusk-land'], 0, 0);
    inn.globalAlpha = S.night; inn.drawImage(I['night-land'], 0, 0);
    inn.globalAlpha = 1;

    // поршень: ход вверх-вниз, период 1,6 с (целое число ходов за круг)
    const P = L.piston, ph = t / LOOP * Math.round(LOOP / 1.6) * 2 * Math.PI;
    drawAt(inn, I.piston, P.x, P.y - Math.cos(ph) * P.stroke, P.scale);
    // свеча и руль
    drawAt(inn, I.plug, L.plug.x, L.plug.y, L.plug.scale);
    // искра: раз в 5 с, короткая двойная вспышка
    const st = t % SPARK_EVERY;
    const fl = st < 0.08 ? 1 : st < 0.14 ? 0.25 : st < 0.24 ? 0.9 : st < 0.32 ? 0.4 * (0.32 - st) / 0.08 : 0;
    if (fl > 0) { inn.save(); inn.globalCompositeOperation = 'screen'; drawAt(inn, I.spark, L.spark.x, L.spark.y, L.spark.scale, (Math.floor(t / SPARK_EVERY) % 3) * 0.6, fl); inn.restore(); }

    // ночь: детали тоже уходят в тень, дождь — чуть серее
    const shade = S.night * 0.5 + rk * 0.12 + S.dusk * (1 - S.night) * 0.12;
    if (shade > 0) { inn.save(); inn.globalCompositeOperation = 'source-atop'; inn.fillStyle = `rgba(20,28,52,${shade.toFixed(3)})`; inn.fillRect(0, 0, W, H); inn.restore(); }

    // дождь: струи
    if (rk > 0) {
      inn.save(); inn.strokeStyle = 'rgba(243,236,217,' + (rk * 0.45).toFixed(3) + ')'; inn.lineWidth = Math.max(1.2, W / 1400); inn.lineCap = 'round';
      inn.beginPath();
      for (const s of streaks) {
        const y = G.y + (((s.y + t * s.sp * 0.9) % 1)) * G.h * 1.2 - G.h * 0.1;
        const x = G.x + (((s.x - t * s.sp * 0.05) % 1 + 1) % 1) * G.w;
        inn.moveTo(x, y); inn.lineTo(x - G.h * 0.008, y + s.len * G.h);
      }
      inn.stroke(); inn.restore();
    }
    // капли на стекле
    inn.save();
    for (const d of drops) {
      const age = dropAge(d, t); if (age <= 0) continue;
      const r = (W / 900) * (1.4 + Math.min(age, 2.6) * 1.1 * d.big) * Math.min(1, age * 5);
      inn.globalAlpha = 0.85;
      inn.fillStyle = 'rgba(250,244,228,0.35)'; inn.strokeStyle = 'rgba(31,43,64,0.45)'; inn.lineWidth = r * 0.18;
      inn.beginPath(); inn.ellipse(d.x, d.y, r, r * 1.12, 0, 0, Math.PI * 2); inn.fill(); inn.stroke();
      inn.fillStyle = 'rgba(255,255,255,0.9)'; inn.beginPath(); inn.arc(d.x - r * 0.3, d.y - r * 0.35, r * 0.28, 0, Math.PI * 2); inn.fill();
    }
    inn.restore();

    // обрезка по форме стекла
    inn.save(); inn.globalCompositeOperation = 'destination-in'; inn.drawImage(I.glass, 0, 0); inn.restore();

    // --- итоговый кадр ---
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, C.w, C.h); ctx.translate(-C.x, -C.y);
    ctx.drawImage(inC, 0, 0);
    ctx.drawImage(I.frame, 0, 0);
    // дворники поверх рамы
    const a = wAng(t) * Math.PI / 180;
    for (const p of L.wiper.pivots) {
      ctx.save(); ctx.translate(p.x, p.y); ctx.scale(p.flip ? -1 : 1, 1); ctx.rotate(-a);
      ctx.drawImage(I.wiper, -L.wiper.ax * L.wiper.scale, -L.wiper.ay * L.wiper.scale, I.wiper.width * L.wiper.scale, I.wiper.height * L.wiper.scale);
      ctx.restore();
    }
  }
  cv.renderAt = renderAt;
  renderAt(0.05);
  cv.classList.add('ready');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let vis = true, paused = 0, pauseAt = 0;
  const t0 = performance.now();
  new IntersectionObserver((e) => { const v = e[0].isIntersecting; if (!v && vis) pauseAt = performance.now(); if (v && !vis) paused += performance.now() - pauseAt; vis = v; }).observe(cv);
  const tick = (now) => { if (vis && !document.hidden) renderAt((now - t0 - paused) / 1000 / LOOP); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
});
  function start() {
    document.querySelectorAll('canvas.windshield').forEach((cv) => {
      // высота анимации = высота заголовка рядом (на узком экране — по ширине, см. site.css)
      const h1 = cv.parentElement && cv.parentElement.querySelector('h1');
      if (h1 && window.ResizeObserver) new ResizeObserver(() => {
        const side = getComputedStyle(cv.parentElement).flexDirection === 'row';
        cv.style.height = side ? h1.getBoundingClientRect().height + 'px' : '';
        cv.style.width = side ? 'auto' : '';
      }).observe(h1);
      run(cv, cv.dataset.base || 'anim/windshield/').catch((e) => console.error('windshield', e));
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
