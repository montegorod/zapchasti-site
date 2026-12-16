/* Podsjetnik „Gdje naći VIN?“ pored polja za VIN (vin.html, garaza.html). Autor: Igor/Claude, 11.12.2026.
   Tekst se ne prevodi riječ po riječ: za svaki jezik svoj dokument (po resercu research/home-filters-2026-12-11.md, dio 2).
   Crnogorska saobraćajna: polje E nije potvrđeno prvoizvorom, zato „obično“. Ubacuje se u svaki element sa [data-vinhelp]. */
(function(){
const H={
 me:{s:'Gdje naći VIN?',p:[
  'VIN (broj šasije) ima 17 znakova: slova i brojevi, bez I, O i Q.',
  '<b>Saobraćajna dozvola:</b> obično polje <b>E</b> (broj šasije).',
  '<b>Na autu:</b> najčešće dolje na vjetrobranskom staklu sa strane vozača ili na pločici u okviru vozačevih vrata.']},
 en:{s:'Where do I find my VIN?',p:[
  'Your VIN is 17 characters long: letters and numbers, but never I, O or Q.',
  '<b>Registration document:</b> usually box <b>E</b>. In the UK, it’s box E on the V5C logbook. In the US, it’s printed on your registration card and title.',
  '<b>On the car:</b> usually at the bottom of the windshield on the driver’s side, or on a sticker in the driver’s door frame.']},
 ru:{s:'Где найти VIN?',p:[
  'VIN — 17 знаков: латинские буквы и цифры, без I, O и Q.',
  '<b>СТС</b> (пластиковая карточка): лицевая сторона, строка «Идентификационный номер (VIN)». <b>ПТС</b>: пункт 1 «Идентификационный номер (VIN)»; электронный ПТС — в выписке.',
  '<b>Черногорская saobraćajna dozvola:</b> обычно поле <b>E</b> (broj šasije).',
  '<b>На машине:</b> чаще всего внизу лобового стекла со стороны водителя или на табличке в проёме водительской двери.']},
 de:{s:'Wo finde ich die VIN?',p:[
  'Die VIN (FIN) hat 17 Zeichen: Buchstaben und Ziffern, aber nie I, O oder Q.',
  '<b>Fahrzeugschein</b> (Zulassungsbescheinigung Teil I): Feld <b>E</b>.',
  '<b>Montenegrinische Saobraćajna dozvola:</b> meist ebenfalls Feld <b>E</b> (broj šasije).',
  '<b>Am Auto:</b> meist unten an der Windschutzscheibe auf der Fahrerseite oder auf einem Aufkleber im Rahmen der Fahrertür.']}};
const css='.vhelp{max-width:640px;margin:0 0 12px;font-size:14px}.vhelp summary{cursor:pointer;color:var(--acc);font-weight:600;width:max-content;max-width:100%}.vhx{max-width:640px;margin:10px auto 0;font-size:14px;text-align:left}.vhx ul,.vhelp ul{margin:8px 0 0;padding:10px 14px 10px 30px;background:var(--card);border:1px solid var(--line);border-radius:10px;display:grid;gap:6px;line-height:1.4}';
function lang(){try{return (window.Z&&Z.L)||localStorage.getItem('lang')||'me'}catch(e){return 'me'}}
function draw(){const t=H[lang()]||H.me;
 for(const el of document.querySelectorAll('[data-vinhelp]')){const d=el.querySelector('details'),open=!!(d&&d.open);
  el.innerHTML=`<details class="vhelp"${open?' open':''}><summary>${t.s}</summary><ul>${t.p.map(x=>`<li>${x}</li>`).join('')}</ul></details>`}
 /* [data-vinbox]: samo spisak, bez naslova (glavna: otvara se klikom na „Gdje je VIN broj?“) */
 for(const el of document.querySelectorAll('[data-vinbox]'))el.innerHTML=`<ul>${t.p.map(x=>`<li>${x}</li>`).join('')}</ul>`}
document.head.insertAdjacentHTML('beforeend',`<style>${css}</style>`);
draw();
/* promjena jezika: common.js prvo prevede stranicu, pa mi crtamo svoj tekst */
document.addEventListener('click',e=>{if(e.target.closest('#lang [data-l]'))setTimeout(draw,0)});
window.ZVinHelp={draw};
})();
