/* Zajedničko za sve stranice maketa: podaci (primjer), cijena, korpa, jezici, zaglavlje i podnožje.
   Autor: Igor/Claude, 2026-12-08. Svi brojevi dijelova i cijene su PRIMJER, ne pravi podaci. */
window.Z=(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').replace(/[\s.\-\/]/g,'').toUpperCase();

/* --- primjer kataloga: base = cijena dobavljača u Srbiji u € bez srpskog PDV-a (izvoz) --- */
const P=[
 {id:'inj-mz-1',g:'inj-mz',name:'Brizgaljka',brand:'Denso',art:'R2AA-13-H50',oem:['R2AA-13-H50','R2AA13H50'],car:'Mazda 6 (GH) 2.2 MZR-CD',mk:'Mazda',kat:'Motor',or:1,base:270,stock:4,days:3,sup:'Dobavljač 1 · Beograd'},
 {id:'inj-mz-2',g:'inj-mz',name:'Brizgaljka, obnovljena',brand:'Denso Reman',art:'DRM-R2AA13H50',oem:['R2AA-13-H50'],car:'Mazda 6 (GH) 2.2 MZR-CD',mk:'Mazda',kat:'Motor',or:0,base:165,stock:2,days:5,sup:'Dobavljač 2 · Novi Sad'},
 {id:'inj-mb-1',g:'inj-mb',name:'Brizgaljka',brand:'Delphi',art:'A 651 070 28 87',oem:['A6510702887'],car:'Mercedes-Benz C (W204) C220 CDI OM651',mk:'Mercedes-Benz',kat:'Motor',or:1,base:235,stock:6,days:3,sup:'Dobavljač 1 · Beograd'},
 {id:'inj-mb-2',g:'inj-mb',name:'Brizgaljka, obnovljena',brand:'Delphi Reman',art:'DLR-6510702887',oem:['A6510702887'],car:'Mercedes-Benz C (W204) C220 CDI OM651',mk:'Mercedes-Benz',kat:'Motor',or:0,base:150,stock:0,days:8,sup:'Dobavljač 3 · Niš'},
 {id:'dmf-rn-1',g:'dmf-rn',name:'Dvomaseni zamajac',brand:'LuK',art:'415 0573 09',oem:['415057309'],car:'Renault Mégane III 1.5 dCi',mk:'Renault',kat:'Kvačilo i mjenjač',or:1,base:325,stock:3,days:4,sup:'Dobavljač 1 · Beograd'},
 {id:'dmf-rn-2',g:'dmf-rn',name:'Dvomaseni zamajac',brand:'Valeo',art:'VA-836010',oem:['415057309'],car:'Renault Mégane III 1.5 dCi',mk:'Renault',kat:'Kvačilo i mjenjač',or:0,base:268,stock:5,days:3,sup:'Dobavljač 2 · Novi Sad'},
 {id:'hpp-ct-1',g:'hpp-ct',name:'Pumpa visokog pritiska',brand:'Bosch',art:'0 445 010 102',oem:['0445010102'],car:'Citroën C4 Picasso 1.6 HDi',mk:'Citroën',kat:'Motor',or:1,base:340,stock:2,days:4,sup:'Dobavljač 1 · Beograd'},
 {id:'hpp-ct-2',g:'hpp-ct',name:'Pumpa visokog pritiska, obnovljena',brand:'Bosch eXchange',art:'BX-0445010102',oem:['0445010102'],car:'Citroën C4 Picasso 1.6 HDi',mk:'Citroën',kat:'Motor',or:0,base:210,stock:1,days:5,sup:'Dobavljač 3 · Niš'},
 {id:'bd-vw-1',g:'bd-vw',name:'Kočioni diskovi, prednji (par)',brand:'ATE',art:'ATE-24012501',oem:['1K0615301AA'],car:'Volkswagen Golf VI',mk:'Volkswagen',kat:'Kočioni sistem',or:0,base:46,stock:12,days:3,sup:'Dobavljač 1 · Beograd'},
 {id:'bd-vw-2',g:'bd-vw',name:'Kočioni diskovi, prednji (par)',brand:'Brembo',art:'BR-09A20011',oem:['1K0615301AA'],car:'Volkswagen Golf VI',mk:'Volkswagen',kat:'Kočioni sistem',or:0,base:52,stock:7,days:3,sup:'Dobavljač 2 · Novi Sad'},
 {id:'bp-vw-1',g:'bp-vw',name:'Kočione pločice, prednje',brand:'TRW',art:'TRW-GDB1550',oem:['1K0698151'],car:'Volkswagen Golf VI',mk:'Volkswagen',kat:'Kočioni sistem',or:0,base:24,stock:20,days:3,sup:'Dobavljač 1 · Beograd'},
 {id:'bp-vw-2',g:'bp-vw',name:'Kočione pločice, prednje',brand:'Bosch',art:'BO-0986494',oem:['1K0698151'],car:'Volkswagen Golf VI',mk:'Volkswagen',kat:'Kočioni sistem',or:0,base:21,stock:9,days:4,sup:'Dobavljač 3 · Niš'},
 {id:'of-vw-1',g:'of-vw',name:'Filter ulja',brand:'Mann-Filter',art:'HU 7008 z',oem:['03L115562'],car:'Volkswagen Golf VI 1.6 TDI / 2.0 TDI',mk:'Volkswagen',kat:'Filteri',or:0,base:7,stock:40,days:3,sup:'Dobavljač 1 · Beograd'},
 {id:'of-vw-2',g:'of-vw',name:'Filter ulja',brand:'Mahle',art:'MA-OX388D',oem:['03L115562'],car:'Volkswagen Golf VI 1.6 TDI / 2.0 TDI',mk:'Volkswagen',kat:'Filteri',or:0,base:6.5,stock:25,days:3,sup:'Dobavljač 2 · Novi Sad'},
 {id:'sa-bm-1',g:'sa-bm',name:'Amortizer, prednji',brand:'Sachs',art:'SA-317577',oem:['31316786016'],car:'BMW 3 (E90) 320d',mk:'BMW',kat:'Vješanje i amortizeri',or:0,base:58,stock:4,days:4,sup:'Dobavljač 1 · Beograd'},
 {id:'sa-bm-2',g:'sa-bm',name:'Amortizer, prednji',brand:'Bilstein',art:'BI-22-145284',oem:['31316786016'],car:'BMW 3 (E90) 320d',mk:'BMW',kat:'Vješanje i amortizeri',or:0,base:74,stock:0,days:7,sup:'Dobavljač 3 · Niš'},
// EU: base = cijena bez PDV-a EU (izvoz), ship = dostava do CG. CG: retail = cijena prodavnice sa PDV-om, kupac kupuje direktno kod njih.
 {id:'inj-mz-3',g:'inj-mz',src:'eu',name:'Brizgaljka',brand:'Denso (original Mazda)',art:'R2AA-13-H50',oem:['R2AA-13-H50'],car:'Mazda 6 (GH) 2.2 MZR-CD',mk:'Mazda',kat:'Motor',or:1,base:298,ship:25,stock:3,days:8,sup:'Partner u Njemačkoj (EU)'},
 {id:'inj-mz-4',g:'inj-mz',src:'me',name:'Brizgaljka',brand:'Denso',art:'R2AA-13-H50',oem:['R2AA-13-H50'],car:'Mazda 6 (GH) 2.2 MZR-CD',mk:'Mazda',kat:'Motor',or:1,retail:455,stock:1,days:0,sup:'Prodavnica u Podgorici',url:'#'},
 {id:'inj-mb-3',g:'inj-mb',src:'eu',name:'Brizgaljka',brand:'Mercedes-Benz (original)',art:'A 651 070 28 87',oem:['A6510702887'],car:'Mercedes-Benz C (W204) C220 CDI OM651',mk:'Mercedes-Benz',kat:'Motor',or:1,base:312,ship:22,stock:5,days:8,sup:'Partner u Njemačkoj (EU)'},
 {id:'dmf-rn-3',g:'dmf-rn',src:'me',name:'Dvomaseni zamajac',brand:'LuK',art:'415 0573 09',oem:['415057309'],car:'Renault Mégane III 1.5 dCi',mk:'Renault',kat:'Kvačilo i mjenjač',or:1,retail:560,stock:1,days:0,sup:'Prodavnica u Nikšiću',url:'#'},
 {id:'hpp-ct-3',g:'hpp-ct',src:'eu',name:'Pumpa visokog pritiska',brand:'Bosch (original PSA)',art:'0 445 010 102',oem:['0445010102'],car:'Citroën C4 Picasso 1.6 HDi',mk:'Citroën',kat:'Motor',or:1,base:395,ship:22,stock:2,days:9,sup:'Partner u Italiji (EU)'},
 {id:'bp-vw-3',g:'bp-vw',src:'me',name:'Kočione pločice, prednje',brand:'TRW',art:'TRW-GDB1550',oem:['1K0698151'],car:'Volkswagen Golf VI',mk:'Volkswagen',kat:'Kočioni sistem',or:0,retail:39,stock:6,days:0,sup:'Prodavnica u Podgorici',url:'#'},
 {id:'of-vw-3',g:'of-vw',src:'me',name:'Filter ulja',brand:'Mann-Filter',art:'HU 7008 z',oem:['03L115562'],car:'Volkswagen Golf VI 1.6 TDI / 2.0 TDI',mk:'Volkswagen',kat:'Filteri',or:0,retail:9,stock:10,days:0,sup:'Prodavnica u Podgorici',url:'#'},
 {id:'sa-bm-3',g:'sa-bm',src:'eu',name:'Amortizer, prednji',brand:'BMW (original)',art:'31 31 6 786 016',oem:['31316786016'],car:'BMW 3 (E90) 320d',mk:'BMW',kat:'Vješanje i amortizeri',or:1,base:96,ship:20,stock:4,days:7,sup:'Partner u Danskoj (EU)'}
];
for(const p of P)p.src=p.src||'rs';
const byId=id=>P.find(p=>p.id===id);

/* --- cijena za kupca (formula primjer): dio + dostava iz Srbije + PDV 21% CG + naša usluga --- */
const r2=x=>Math.round(x*100)/100;
function price(p){if(p.src==='me')return {me:1,total:p.retail};const part=p.base,ship=p.ship??Math.max(6,part*.07),vat=(part+ship)*.21,total=Math.round(part+ship+vat+Math.max(4,part*.12));
  return {part:r2(part),ship:r2(ship),vat:r2(vat),svc:r2(total-r2(part)-r2(ship)-r2(vat)),total}}
const eur=x=>(Math.round(x*100)/100).toLocaleString('de-DE',{minimumFractionDigits:x%1?2:0,maximumFractionDigits:2})+' €';

/* --- korpa u localStorage --- */
const cart={get(){try{return JSON.parse(localStorage.getItem('cart')||'[]').filter(l=>byId(l.id))}catch(e){return[]}},
 set(c){try{localStorage.setItem('cart',JSON.stringify(c))}catch(e){}ui()},
 add(id,q=1){const c=cart.get(),l=c.find(x=>x.id===id);l?l.q+=q:c.push({id,q});cart.set(c)},
 count(){return cart.get().reduce((s,l)=>s+l.q,0)}};

/* --- tema: po defaultu kao u sistemu, dugme mijenja svijetla/tamna i pamti izbor --- */
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
function themeUi(){const b=document.getElementById('theme');if(!b)return;const d=dark();b.textContent=d?'☀':'☾';b.setAttribute('aria-label',T(d?'Svijetla tema':'Tamna tema'));b.title=b.getAttribute('aria-label')}
function bindTheme(){const b=document.getElementById('theme');if(!b)return;b.addEventListener('click',()=>{const t=dark()?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}themeUi()});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',themeUi);themeUi()}

/* --- jezici --- */
let L='me';try{L=localStorage.getItem('lang')||'me'}catch(e){}
const D={};
const T=k=>L==='me'||!D[k]?k:D[k][L==='en'?0:1];
const orig=new WeakMap();
function tr(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!orig.has(n))orig.set(n,n.nodeValue);const o=orig.get(n),k=o.trim();if(!k)continue;if(D[k]||L==='me')n.nodeValue=o.replace(k,T(k))}
  for(const el of root.querySelectorAll('[placeholder],[aria-label]'))for(const a of ['placeholder','aria-label']){if(!el.hasAttribute(a))continue;const ka='data-o-'+a;if(!el.hasAttribute(ka))el.setAttribute(ka,el.getAttribute(a));el.setAttribute(a,T(el.getAttribute(ka)))}}
const X={
 cart:{me:n=>`Korpa · ${n}`,en:n=>`Cart · ${n}`,ru:n=>`Корзина · ${n}`},
 stock:{me:(n,d)=>`Na stanju u Srbiji: ${n} kom · stiže za ${d} dana`,en:(n,d)=>`${n} in stock in Serbia · arrives in ${d} days`,ru:(n,d)=>`В Сербии: ${n} шт · привезём за ${d} дн.`},
 order:{me:d=>`Po narudžbi · stiže za ${d} dana`,en:d=>`Made to order · arrives in ${d} days`,ru:d=>`Под заказ · привезём за ${d} дн.`},
 eu:{me:d=>`Na stanju u EU · stiže za ${d} dana`,en:d=>`In stock in the EU · arrives in ${d} days`,ru:d=>`Есть в ЕС · привезём за ${d} дн.`},
 me:{me:n=>`Na stanju u prodavnici: ${n} kom · možete preuzeti danas`,en:n=>`${n} in stock at the shop · you can pick it up today`,ru:n=>`В магазине: ${n} шт · можно забрать сегодня`},
 found:{me:n=>`Pronađeno ponuda: ${n}`,en:n=>`${n} offers found`,ru:n=>`Найдено предложений: ${n}`},
 added:{me:n=>`Dodato u korpu. U korpi: ${n}`,en:n=>`Added. Items in your cart: ${n}`,ru:n=>`Добавлено. В корзине: ${n}`}};
const F=(k,...a)=>X[k][L](...a);

const icDraw='<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h3l2-3h7l2 3h3v7h-3l-2 2H8l-2-2H3z"/><path d="M10 7V4h4v3"/></svg>';

const SRC={rs:['','Iz Srbije','b-rs'],eu:['','Iz EU','b-eu'],me:['','U Crnoj Gori','b-me']};
const srcBadge=p=>`<span class="badge ${SRC[p.src][2]}">${SRC[p.src][1]}</span>`;
const avail=p=>p.src==='me'?`<span class="ok">${F('me',p.stock)}</span>`:p.src==='eu'?`<span class="ok">${F('eu',p.days)}</span>`:`<span class="${p.stock?'ok':'wait'}">${p.stock?F('stock',p.stock,p.days):F('order',p.days)}</span>`;
const shopBtn=p=>`<a class="ghost shop" href="${esc(p.url||'#')}" target="_blank" rel="noopener">Kupite u prodavnici ↗</a><span class="free">Bez naše provizije</span>`;
function offerRow(p,detailsOnly){const pr=price(p);return `<div class="row${p.src==='me'?' row-me':''}"><a class="ph" href="deo.html?id=${p.id}" aria-label="${esc(p.name)}">${icDraw}</a><div>
<h3><span class="badge ${p.or?'b-or':'b-zm'}">${p.or?'Original':'Zamjenski'}</span>${srcBadge(p)}<a href="deo.html?id=${p.id}">${esc(p.name)}</a></h3>
<div class="meta"><span><b>${esc(p.brand)}</b> ${esc(p.art)}</span><span>${esc(p.car)}</span><span>${esc(p.sup)}</span></div>
${avail(p)}</div>
<div class="buy"><span class="pz">${eur(pr.total)}</span>${p.src==='me'?shopBtn(p):detailsOnly?`<a class="ghost" style="display:grid;place-items:center;text-decoration:none" href="deo.html?id=${p.id}">Detalji</a>`:`<button class="btn" type="button" data-add="${p.id}">U korpu</button>`}</div></div>`}

const HDR=`<header class="top"><div class="wrap">
 <a class="logo" href="index.html"><i>D</i>NAZIV SAJTA</a>
 <nav class="nav" aria-label="Glavni meni"><a href="index.html#kategorije">Kategorije</a><a href="index.html#marke">Marke</a><a href="index.html#servisi">Za servise</a><a href="index.html#kako">Kako poručiti</a><a href="#kontakt">Kontakt</a></nav>
 <div class="tl"><span class="lang" id="lang"><button type="button" data-l="me">ME</button><button type="button" data-l="en">EN</button><button type="button" data-l="ru">RU</button></span><button type="button" class="thm" id="theme"></button><button type="button">EUR €</button><a href="index.html#marke">Moja garaža</a><a href="#">Prijava</a><a class="cart" id="cartlink" href="korpa.html">Korpa · 0</a></div>
</div></header>
<div class="mock">Maket: brojevi dijelova, dobavljači i cijene su primjer, ne pravi podaci.</div>
<div class="sub"><div class="wrap"><form action="delovi.html" role="search"><input name="q" aria-label="Pretraga" placeholder="Broj dijela, OEM broj ili VIN (17 znakova)" autocomplete="off"><button class="btn" type="submit">Pretraži</button></form><span class="crumbs" id="crumbs"></span></div></div>`;
const FTR=`<footer id="kontakt"><div class="wrap">
 <div><b>Kupovina</b><a href="index.html#kako">Kako poručiti</a><a href="#">Isporuka i dostava</a><a href="#">Načini plaćanja</a><a href="#">Reklamacije</a><a href="#">Garancija</a></div>
 <div><b>Informacije</b><a href="#">O nama</a><a href="#">Uslovi korišćenja</a><a href="#">Politika privatnosti</a><a href="#">Blog i savjeti</a></div>
 <div><b>Za firme</b><a href="index.html#servisi">Nalog za servise</a><a href="#">Saradnja</a><a href="#">Veleprodaja</a></div>
 <div><b>Kontakt</b><a href="#">Viber / telefon: +382 __ ___ ___</a><a href="#">Podgorica, adresa skladišta</a><a href="#">Pon–Pet 8–17, Sub 9–14</a></div>
</div><div class="wrap legal">© NAZIV SAJTA d.o.o., Crna Gora · cijene u eurima sa PDV-om · maket, verzija 2</div></footer>`;

function ui(){const a=$('#cartlink');if(a)a.textContent=F('cart',cart.count())}
let render=()=>{};
function apply(){document.documentElement.lang=L==='me'?'sr-Latn-ME':L;for(const b of document.querySelectorAll('#lang button'))b.setAttribute('aria-pressed',b.dataset.l===L);render();tr(document.body);ui();themeUi()}
/* init za unutrašnje stranice: ubaci zaglavlje/podnožje, rječnik, crtanje */
function init(dict,fn){Object.assign(D,dict||{});render=fn||render;
  document.body.insertAdjacentHTML('afterbegin',HDR);document.body.insertAdjacentHTML('beforeend',FTR);
  $('#lang').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;L=b.dataset.l;try{localStorage.setItem('lang',L)}catch(x){}apply()});
  bindTheme();apply()}
/* zajednički rječnik (EN i RU napisani za čitaoca, ne prevedeni od riječi do riječi) */
Object.assign(D,{
'Kategorije':['Categories','Категории'],'Marke':['Car makes','Марки'],'Za servise':['For garages','Для автосервисов'],'Kako poručiti':['How to order','Как заказать'],'Kontakt':['Contact','Контакты'],
'Moja garaža':['My garage','Мой гараж'],'Prijava':['Sign in','Войти'],'NAZIV SAJTA':['SITE NAME','НАЗВАНИЕ САЙТА'],'Glavni meni':['Main menu','Главное меню'],'Pretraga':['Search','Поиск'],
'Broj dijela, OEM broj ili VIN (17 znakova)':['Part number, OEM number or VIN (17 characters)','Номер детали, OEM-номер или VIN (17 символов)'],'Pretraži':['Search','Найти'],
'Maket: brojevi dijelova, dobavljači i cijene su primjer, ne pravi podaci.':['Mockup: part numbers, suppliers and prices are examples, not real data.','Макет: номера деталей, поставщики и цены для примера, не настоящие.'],
'Kupovina':['Shopping','Покупка'],'Isporuka i dostava':['Delivery','Доставка'],'Načini plaćanja':['Payment options','Способы оплаты'],'Reklamacije':['Returns and complaints','Возврат и претензии'],'Garancija':['Warranty','Гарантия'],'Informacije':['Information','Информация'],'O nama':['About us','О нас'],'Uslovi korišćenja':['Terms of use','Условия использования'],'Politika privatnosti':['Privacy policy','Политика конфиденциальности'],'Blog i savjeti':['Blog and tips','Блог и советы'],'Za firme':['For businesses','Для компаний'],'Nalog za servise':['Garage account','Аккаунт для сервисов'],'Saradnja':['Partnerships','Сотрудничество'],'Veleprodaja':['Wholesale','Опт'],
'Viber / telefon: +382 __ ___ ___':['Viber / phone: +382 __ ___ ___','Viber / телефон: +382 __ ___ ___'],'Podgorica, adresa skladišta':['Podgorica, warehouse address','Подгорица, адрес склада'],'Pon–Pet 8–17, Sub 9–14':['Mon–Fri 8–17, Sat 9–14','Пн–Пт 8–17, Сб 9–14'],
'© NAZIV SAJTA d.o.o., Crna Gora · cijene u eurima sa PDV-om · maket, verzija 2':['© SITE NAME d.o.o., Montenegro · prices in euros incl. VAT · mockup, version 2','© НАЗВАНИЕ САЙТА d.o.o., Черногория · цены в евро с НДС · макет, версия 2'],
'Svijetla tema':['Light theme','Светлая тема'],'Tamna tema':['Dark theme','Тёмная тема'],'Početna':['Home','Главная'],'U korpu':['Add to cart','В корзину'],'Original':['Genuine','Оригинал'],'Zamjenski':['Aftermarket','Аналог'],'Detalji':['Details','Подробнее'],
'Brizgaljka':['Fuel injector','Форсунка'],'Brizgaljka, obnovljena':['Fuel injector, remanufactured','Форсунка, восстановленная'],'Dvomaseni zamajac':['Dual-mass flywheel','Двухмассовый маховик'],'Pumpa visokog pritiska':['High-pressure fuel pump','ТНВД'],'Pumpa visokog pritiska, obnovljena':['High-pressure fuel pump, remanufactured','ТНВД, восстановленный'],
'Kočioni diskovi, prednji (par)':['Front brake discs (pair)','Тормозные диски передние (пара)'],'Kočione pločice, prednje':['Front brake pads','Тормозные колодки передние'],'Filter ulja':['Oil filter','Масляный фильтр'],'Amortizer, prednji':['Front shock absorber','Амортизатор передний'],
'Motor':['Engine','Двигатель'],'Kvačilo i mjenjač':['Clutch and gearbox','Сцепление и КПП'],'Kočioni sistem':['Brakes','Тормозная система'],'Filteri':['Filters','Фильтры'],'Vješanje i amortizeri':['Suspension and shocks','Подвеска и амортизаторы'],
'Dobavljač 1 · Beograd':['Supplier 1 · Belgrade','Поставщик 1 · Белград'],'Dobavljač 2 · Novi Sad':['Supplier 2 · Novi Sad','Поставщик 2 · Нови-Сад'],'Dobavljač 3 · Niš':['Supplier 3 · Niš','Поставщик 3 · Ниш'],
'Dio (plaćamo dobavljaču)':['The part (paid to the supplier)','Деталь (оплата поставщику)'],'Dostava do Crne Gore':['Delivery to Montenegro','Доставка до Черногории'],'Iz Srbije':['From Serbia','Из Сербии'],'Iz EU':['From the EU','Из ЕС'],'U Crnoj Gori':['In Montenegro','В Черногории'],'Kupite u prodavnici ↗':['Buy at the shop ↗','Купить в магазине ↗'],'Bez naše provizije':['We don\'t take a cut','Без нашей наценки'],'Partner u Njemačkoj (EU)':['Partner in Germany (EU)','Партнёр в Германии (ЕС)'],'Partner u Italiji (EU)':['Partner in Italy (EU)','Партнёр в Италии (ЕС)'],'Partner u Danskoj (EU)':['Partner in Denmark (EU)','Партнёр в Дании (ЕС)'],'Prodavnica u Podgorici':['A shop in Podgorica','Магазин в Подгорице'],'Prodavnica u Nikšiću':['A shop in Nikšić','Магазин в Никшиче'],'PDV 21% (Crna Gora)':['VAT 21% (Montenegro)','НДС 21% (Черногория)'],'Naša usluga':['Our fee','Наша услуга'],'Ukupno':['Total','Итого'],
'Pošalji upit na Viber':['Message us on Viber','Написать в Viber']});
return {offerRow,avail,srcBadge,shopBtn,bindTheme,themeUi,$,esc,norm,P,byId,price,eur,cart,T,F,D,tr,init,icDraw,get L(){return L},setL(x){L=x},ui};
})();
