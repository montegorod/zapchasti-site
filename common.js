/* Zajedničko za sve stranice maketa: podaci (primjer), cijena, korpa, jezici, zaglavlje, podnožje i čet.
   Autor: Igor/Claude, 2026-12-08. Svi brojevi dijelova i cijene su PRIMJER, ne pravi podaci. */
window.Z=(()=>{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>String(s||'').replace(/[\s.\-\/]/g,'').toUpperCase();
const isVin=s=>/^[A-HJ-NPR-Z0-9]{17}$/.test(norm(s));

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
 {id:'inj-mz-5',g:'inj-mz',name:'Brizgaljka',brand:'Denso',art:'R2AA-13-H50',oem:['R2AA-13-H50'],car:'Mazda 6 (GH) 2.2 MZR-CD',mk:'Mazda',kat:'Motor',or:1,base:282,stock:2,days:4,sup:'Dobavljač 2 · Novi Sad'},
 {id:'inj-mb-4',g:'inj-mb',name:'Brizgaljka',brand:'Delphi',art:'A 651 070 28 87',oem:['A6510702887'],car:'Mercedes-Benz C (W204) C220 CDI OM651',mk:'Mercedes-Benz',kat:'Motor',or:1,base:244,stock:3,days:4,sup:'Dobavljač 2 · Novi Sad'},
 {id:'dmf-rn-4',g:'dmf-rn',name:'Dvomaseni zamajac',brand:'Sachs',art:'SA-2294001',oem:['415057309'],car:'Renault Mégane III 1.5 dCi',mk:'Renault',kat:'Kvačilo i mjenjač',or:0,base:252,stock:2,days:5,sup:'Dobavljač 3 · Niš'},
 {id:'of-vw-4',g:'of-vw',name:'Filter ulja',brand:'Mann-Filter',art:'HU 7008 z',oem:['03L115562'],car:'Volkswagen Golf VI 1.6 TDI / 2.0 TDI',mk:'Volkswagen',kat:'Filteri',or:0,base:6.8,stock:30,days:3,sup:'Dobavljač 2 · Novi Sad'},
// EU: base = cijena bez PDV-a EU (izvoz), ship = dostava do CG. CG: retail = cijena prodavnice sa PDV-om, kupac kupuje direktno kod njih.
 {id:'inj-mz-3',g:'inj-mz',src:'eu',name:'Brizgaljka',brand:'Denso (original Mazda)',art:'R2AA-13-H50',oem:['R2AA-13-H50'],car:'Mazda 6 (GH) 2.2 MZR-CD',mk:'Mazda',kat:'Motor',or:1,base:298,ship:25,stock:3,days:8,sup:'Partner u Njemačkoj (EU)'},
 {id:'inj-mz-4',g:'inj-mz',src:'me',name:'Brizgaljka',brand:'Denso',art:'R2AA-13-H50',oem:['R2AA-13-H50'],car:'Mazda 6 (GH) 2.2 MZR-CD',mk:'Mazda',kat:'Motor',or:1,retail:455,stock:1,days:0,sup:'Prodavnica u Podgorici',url:'#'},
 {id:'inj-mz-6',g:'inj-mz',src:'eu',name:'Brizgaljka, obnovljena',brand:'Denso Reman',art:'DRM-R2AA13H50',oem:['R2AA-13-H50'],car:'Mazda 6 (GH) 2.2 MZR-CD',mk:'Mazda',kat:'Motor',or:0,base:150,ship:25,stock:3,days:8,sup:'Partner u Poljskoj (EU)'},
 {id:'inj-mb-3',g:'inj-mb',src:'eu',name:'Brizgaljka',brand:'Mercedes-Benz (original)',art:'A 651 070 28 87',oem:['A6510702887'],car:'Mercedes-Benz C (W204) C220 CDI OM651',mk:'Mercedes-Benz',kat:'Motor',or:1,base:312,ship:22,stock:5,days:8,sup:'Partner u Njemačkoj (EU)'},
 {id:'dmf-rn-3',g:'dmf-rn',src:'me',name:'Dvomaseni zamajac',brand:'LuK',art:'415 0573 09',oem:['415057309'],car:'Renault Mégane III 1.5 dCi',mk:'Renault',kat:'Kvačilo i mjenjač',or:1,retail:560,stock:1,days:0,sup:'Prodavnica u Nikšiću',url:'#'},
 {id:'dmf-rn-5',g:'dmf-rn',src:'eu',name:'Dvomaseni zamajac',brand:'Sachs',art:'SA-2294001',oem:['415057309'],car:'Renault Mégane III 1.5 dCi',mk:'Renault',kat:'Kvačilo i mjenjač',or:0,base:236,ship:30,stock:4,days:7,sup:'Partner u Njemačkoj (EU)'},
 {id:'dmf-rn-6',g:'dmf-rn',src:'eu',name:'Dvomaseni zamajac',brand:'Valeo',art:'VA-836010',oem:['415057309'],car:'Renault Mégane III 1.5 dCi',mk:'Renault',kat:'Kvačilo i mjenjač',or:0,base:249,ship:30,stock:6,days:8,sup:'Partner u Poljskoj (EU)'},
 {id:'hpp-ct-3',g:'hpp-ct',src:'eu',name:'Pumpa visokog pritiska',brand:'Bosch (original PSA)',art:'0 445 010 102',oem:['0445010102'],car:'Citroën C4 Picasso 1.6 HDi',mk:'Citroën',kat:'Motor',or:1,base:395,ship:22,stock:2,days:9,sup:'Partner u Italiji (EU)'},
 {id:'hpp-ct-4',g:'hpp-ct',src:'eu',name:'Pumpa visokog pritiska, obnovljena',brand:'Bosch eXchange',art:'BX-0445010102',oem:['0445010102'],car:'Citroën C4 Picasso 1.6 HDi',mk:'Citroën',kat:'Motor',or:0,base:195,ship:22,stock:2,days:8,sup:'Partner u Poljskoj (EU)'},
 {id:'bd-vw-3',g:'bd-vw',src:'eu',name:'Kočioni diskovi, prednji (par)',brand:'Volkswagen (original)',art:'1K0 615 301 AA',oem:['1K0615301AA'],car:'Volkswagen Golf VI',mk:'Volkswagen',kat:'Kočioni sistem',or:1,base:88,ship:18,stock:6,days:7,sup:'Partner u Njemačkoj (EU)'},
 {id:'bd-vw-4',g:'bd-vw',src:'me',name:'Kočioni diskovi, prednji (par)',brand:'ATE',art:'ATE-24012501',oem:['1K0615301AA'],car:'Volkswagen Golf VI',mk:'Volkswagen',kat:'Kočioni sistem',or:0,retail:72,stock:2,days:0,sup:'Prodavnica u Podgorici',url:'#'},
 {id:'bp-vw-3',g:'bp-vw',src:'me',name:'Kočione pločice, prednje',brand:'TRW',art:'TRW-GDB1550',oem:['1K0698151'],car:'Volkswagen Golf VI',mk:'Volkswagen',kat:'Kočioni sistem',or:0,retail:39,stock:6,days:0,sup:'Prodavnica u Podgorici',url:'#'},
 {id:'of-vw-3',g:'of-vw',src:'me',name:'Filter ulja',brand:'Mann-Filter',art:'HU 7008 z',oem:['03L115562'],car:'Volkswagen Golf VI 1.6 TDI / 2.0 TDI',mk:'Volkswagen',kat:'Filteri',or:0,retail:9,stock:10,days:0,sup:'Prodavnica u Podgorici',url:'#'},
 {id:'sa-bm-3',g:'sa-bm',src:'eu',name:'Amortizer, prednji',brand:'BMW (original)',art:'31 31 6 786 016',oem:['31316786016'],car:'BMW 3 (E90) 320d',mk:'BMW',kat:'Vješanje i amortizeri',or:1,base:96,ship:20,stock:4,days:7,sup:'Partner u Danskoj (EU)'},
 {id:'sa-bm-4',g:'sa-bm',src:'me',name:'Amortizer, prednji',brand:'Sachs',art:'SA-317577',oem:['31316786016'],car:'BMW 3 (E90) 320d',mk:'BMW',kat:'Vješanje i amortizeri',or:0,retail:95,stock:2,days:0,sup:'Prodavnica u Podgorici',url:'#'}
];
for(const p of P)p.src=p.src||'rs';
const byId=id=>P.find(p=>p.id===id);

/* --- pravi dobavljači: ponuda vodi kupca na sajt prodavca, tamo kupuje sam.
   Od 16.12 (zaštita od preuzimanja podataka, Igor) spisak nije u sajtu: daje ga naš server, i to samo prijavljenima (supSet). --- */
const SUP=[];
const supSet=l=>{SUP.length=0;SUP.push(...(l||[]))};
/* token prijave (garaza.html) i zaglavlje za naš server */
const tok=()=>{try{return localStorage.getItem('zp_sess')||''}catch(e){return ''}};
const authH=()=>tok()?{Authorization:'Bearer '+tok()}:{};
/* link na prijavu sa povratkom na ovu stranicu */
const loginUrl=()=>'garaza.html?nazad='+encodeURIComponent(location.pathname.split('/').pop()+location.search)+'#prijava';
const supById=id=>SUP.find(s=>s.id===id);
/* primjer ponuda → pravi prodavac (cijene u maketu su i dalje primjer) */
const SUPMAP={'Dobavljač 1 · Beograd':'rs-01','Dobavljač 2 · Novi Sad':'rs-02','Dobavljač 3 · Niš':'rs-06','Partner u Njemačkoj (EU)':'eu004','Partner u Poljskoj (EU)':'eu001','Partner u Italiji (EU)':'eu005','Partner u Danskoj (EU)':'eu008','Prodavnica u Podgorici':'me-01','Prodavnica u Nikšiću':'me-01'};
for(const p of P){p.shop=SUPMAP[p.sup];const s=supById(p.shop);if(s)p.sup=s.name}
/* link pretrage kod prodavca: {N} broj, {n} malim slovima, {B64} i {N_BASE64} za sajtove koji traže base64 */
function supLink(s,n){if(!s)return '#';if(s.link)return s.link;if(!s.tpl||!n)return s.site;const b=x=>btoa(unescape(encodeURIComponent(x)));
  return s.tpl.split('{N}').join(encodeURIComponent(n)).split('{n}').join(encodeURIComponent(n.toLowerCase()))
   .split('{B64}').join(encodeURIComponent(b('{ "text": "'+n+'" }'))).split('{N_BASE64}').join(encodeURIComponent(b(n)))}
/* uvijek OEM broj: kod prodavca se otvaraju i original i svi zamjenski */
const offerNo=p=>p.oem[0];
const offerLink=p=>supLink(supById(p.shop),offerNo(p));

/* --- cijena za kupca: dio + dostava do CG + carinjenje i PDV 21% u CG. Igor 11.12; naša naknada ukinuta 17.12 (Igor). --- */
const r2=x=>Math.round(x*100)/100;
function price(p){if(p.src==='me')return {me:1,total:p.retail};
  if(p.src==='eu'){const z=sizeOf(p.name,p.base);return {part:r2(p.base),ship:null,vat:null,svc:null,total:null,sort:p.base,eu:1,lim:z.lim,size:z.size}}const part=p.base,z=sizeOf(p.name,part),zone=p.src==='rs'?'rs':'eu',x=payCalc(zone,part,z.size==='XL'?'L':z.size,'pak',p.src==='eu'?p.ship:null),
  total=Math.round(part+x.total),ship=x.ship,vat=r2(x.vat+x.fees),acq=x.acq;
  return {part:r2(part),ship,vat,acq,svc:r2(total-r2(part)-ship-vat-acq),total,lim:z.lim,size:z.size}}
const ptot=p=>{const x=price(p);return x.total??x.sort};
const eur=x=>x==null||isNaN(x)?'—':(Math.round(x*100)/100).toLocaleString('de-DE',{minimumFractionDigits:x%1?2:0,maximumFractionDigits:2})+' €';

/* --- proizvod = grupa dijela + (original ili marka zamjenskog dijela); ponude različitih dobavljača idu u jedan proizvod --- */
const pkey=p=>p.g+'~'+(p.or?'OR':p.brand);
const bname=b=>String(b).replace(/\s*\(.*\)\s*$/,'');
function products(list){const m=new Map();for(const p of list){const k=pkey(p);if(!m.has(k))m.set(k,[]);m.get(k).push(p)}
  return [...m].map(([k,o])=>{o=[...o].sort((a,b)=>ptot(a)-ptot(b)||a.days-b.days);const t=o.map(ptot),cnt={rs:0,eu:0,me:0};for(const x of o)cnt[x.src]++;
    return {k,g:o[0].g,or:o[0].or,p:o[0],offers:o,name:o[0].name,car:o[0].car,kat:o[0].kat,min:Math.min(...t),max:Math.max(...t),fast:Math.min(...o.map(x=>x.days)),
      brands:[...new Set(o.map(x=>bname(x.brand)))],arts:[...new Set(o.map(x=>x.art))],oem:[...new Set(o.flatMap(x=>x.oem))],cnt,stock:o.some(x=>x.stock>0)}})}
const product=k=>products(P.filter(p=>pkey(p)===k))[0];

/* --- korpa u localStorage (ponude prodavnica u CG ne idu u korpu: kupac kupuje direktno kod njih) --- */
const inCart=id=>{const p=byId(id);return p&&p.src!=='me'};
const cart={get(){try{return JSON.parse(localStorage.getItem('cart')||'[]').filter(l=>inCart(l.id))}catch(e){return[]}},
 set(c){try{localStorage.setItem('cart',JSON.stringify(c))}catch(e){}ui()},
 add(id,q=1){if(!inCart(id))return;const c=cart.get(),l=c.find(x=>x.id===id);l?l.q+=q:c.push({id,q});cart.set(c)},
 count(){return cart.get().reduce((s,l)=>s+l.q,0)}};

/* --- tema: po defaultu kao u sistemu, dugme mijenja svijetla/tamna i pamti izbor --- */
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
try{const t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}
function themeUi(){const d0=dark(),tc=document.querySelector('meta[name="theme-color"]');if(tc)tc.content=d0?'#0e0f11':'#ffffff';const b=document.getElementById('theme');if(!b)return;const d=d0;b.textContent=d?'☀':'☾';b.setAttribute('aria-label',T(d?'Svijetla tema':'Tamna tema'));b.title=b.getAttribute('aria-label')}
function bindTheme(){const b=document.getElementById('theme');if(!b)return;b.addEventListener('click',()=>{const t=dark()?'light':'dark';document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}themeUi()});matchMedia('(prefers-color-scheme: dark)').addEventListener('change',themeUi);themeUi()}

/* --- jezici --- */
let L='me';try{L=localStorage.getItem('lang')||'me'}catch(e){}
if(L==='de')L='en';else if(!['me','sr','en','ru'].includes(L))L='me';   /* njemački uklonjen 17.12: ko ga je imao — engleski */
const D={};
const SRT=k=>(window.SR||{})[k]||(window.SRA?SRA(k):k);   /* srpski: rječnik sr.js, inače ijekavica→ekavica (SRA) */
const T=k=>L==='me'?k:L==='sr'?SRT(k):!D[k]?k:D[k][L==='en'?0:1];
const orig=new WeakMap();
function tr(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){if(!orig.has(n))orig.set(n,n.nodeValue);const o=orig.get(n),k=o.trim();if(!k)continue;if(D[k]||L==='me'||L==='sr')n.nodeValue=o.replace(k,T(k))}
  for(const el of root.querySelectorAll('[placeholder],[aria-label],[title],optgroup[label]'))for(const a of ATR){if(!el.hasAttribute(a))continue;const ka='data-o-'+a;if(!el.hasAttribute(ka))el.setAttribute(ka,el.getAttribute(a));el.setAttribute(a,TA(el.getAttribute(ka)))}}
/* atributi (placeholder, aria-label, title, label grupe u <select>) i naslov kartice; „Sve marke (698)“: prevodi se tekst, broj ostaje */
const ATR=['placeholder','aria-label','title','label'];
function TA(v){if(D[v]||L==='me'||L==='sr')return T(v);const m=/^(.*?)(\s*\(\d+\))$/.exec(v);return m&&D[m[1]]?T(m[1])+m[2]:v}
const TITLE0=document.title;
const trTitle=()=>{document.title=TA(TITLE0)};
const pl=(n,a,b,c)=>{const m10=n%10,m100=n%100;return m10===1&&m100!==11?a:m10>=2&&m10<=4&&(m100<12||m100>14)?b:c};
const X={
 liveProg:{me:(d,t,p)=>`Provjereno ${d} od ${t} prodavaca · ${p}%`,en:(d,t,p)=>`Checked ${d} of ${t} sellers · ${p}%`,ru:(d,t,p)=>`Проверено ${d} из ${t} продавцов · ${p}%`},
 liveRun:{me:(d,t,n)=>`Provjereno ${d} od ${t} prodavaca · pronađeno ponuda: ${n}`,en:(d,t,n)=>`Checked ${d} of ${t} sellers · ${n} offers found so far`,ru:(d,t,n)=>`Проверено продавцов: ${d} из ${t} · найдено предложений: ${n}`},
 liveDone:{me:(t,n)=>`Provjereno prodavaca: ${t} · pronađeno ponuda: ${n}`,en:(t,n)=>`Checked ${t} sellers · ${n} offers found`,ru:(t,n)=>`Проверено продавцов: ${t} · найдено предложений: ${n}`},
 cart:{me:n=>`Korpa · ${n}`,en:n=>`Cart · ${n}`,ru:n=>`Корзина · ${n}`},
 stock:{me:(n,d)=>`Na stanju u Srbiji: ${n} kom · stiže za ${d} dana`,en:(n,d)=>`${n} in stock in Serbia · arrives in ${d} days`,ru:(n,d)=>`В Сербии: ${n} шт · привезём за ${d} дн.`},
 order:{me:d=>`Po narudžbi · stiže za ${d} dana`,en:d=>`Made to order · arrives in ${d} days`,ru:d=>`Под заказ · привезём за ${d} дн.`},
 eu:{me:d=>`Na stanju u EU · stiže za ${d} dana`,en:d=>`In stock in the EU · arrives in ${d} days`,ru:d=>`Есть в ЕС · привезём за ${d} дн.`},
 me:{me:n=>`Na stanju u prodavnici: ${n} kom · možete preuzeti danas`,en:n=>`${n} in stock at the shop · you can pick it up today`,ru:n=>`В магазине: ${n} шт · можно забрать сегодня`},
 found:{me:n=>`Pronađeno ponuda: ${n}`,en:n=>`${n} offers found`,ru:n=>`Найдено предложений: ${n}`},
 added:{me:n=>`Dodato u korpu. U korpi: ${n}`,en:n=>`Added. Items in your cart: ${n}`,ru:n=>`Добавлено. В корзине: ${n}`},
 from:{me:x=>`od ${x}`,en:x=>`from ${x}`,ru:x=>`от ${x}`},
 range:{me:(a,b)=>`od ${a} do ${b}`,en:(a,b)=>`${a} to ${b}`,ru:(a,b)=>`от ${a} до ${b}`},
 offers:{me:n=>`${n} ${pl(n,'ponuda','ponude','ponuda')}`,en:n=>`${n} ${n===1?'offer':'offers'}`,ru:n=>`${n} ${pl(n,'предложение','предложения','предложений')}`},
 fast:{me:d=>d?`najbrže: za ${d} dana`:'najbrže: danas, u prodavnici',en:d=>d?`fastest: ${d} days`:'fastest: today, at a local shop',ru:d=>d?`быстрее всего: за ${d} дн.`:'быстрее всего: сегодня, в магазине'},
 days:{me:d=>d?`${d} dana`:'danas',en:d=>d?`${d} days`:'today',ru:d=>d?`${d} дн.`:'сегодня'},
 offerN:{me:n=>`Ponuda ${n}`,en:n=>`Offer ${n}`,ru:n=>`Предложение ${n}`}};
const srW=v=>typeof v==='function'?(...a)=>SRA(v(...a)):v&&typeof v==='object'?Object.fromEntries(Object.entries(v).map(([a,b])=>[a,srW(b)])):typeof v==='string'?SRA(v):v;
const XL=k=>X[k][L]||(L==='sr'&&window.SRA?srW(X[k].me):null)||X[k].en;
const F=(k,...a)=>XL(k)(...a);
/* tekst s brojem, koji se prevodi pri promjeni jezika (atribut data-x) */
const FX=(k,...a)=>`<span data-x="${k}" data-a="${esc(JSON.stringify(a))}">${esc(XL(k)(...a))}</span>`;
function trX(root){for(const el of (root||document).querySelectorAll('[data-x]'))el.textContent=XL(el.dataset.x)(...JSON.parse(el.dataset.a))}

const icDraw='<svg viewBox="0 0 24 24" width="48" height="48" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10h3l2-3h7l2 3h3v7h-3l-2 2H8l-2-2H3z"/><path d="M10 7V4h4v3"/></svg>';

const SRC={rs:['','Iz Srbije','b-rs'],eu:['','Iz EU','b-eu'],me:['','U Crnoj Gori','b-me']};
const srcBadge=p=>`<span class="badge ${SRC[p.src][2]}">${SRC[p.src][1]}</span>`;
const chips=pr=>`<span class="chips">${['rs','eu','me'].filter(s=>pr.cnt[s]).map(s=>`<span class="badge ${SRC[s][2]}"><span>${SRC[s][1]}</span> · ${pr.cnt[s]}</span>`).join('')}</span>`;
const avail=p=>p.src==='me'?`<span class="ok">${F('me',p.stock)}</span>`:p.src==='eu'?`<span class="ok">${F('eu',p.days)}</span>`:`<span class="${p.stock?'ok':'wait'}">${p.stock?F('stock',p.stock,p.days):F('order',p.days)}</span>`;
const shopBtn=p=>`<a class="ghost shop" href="${esc(offerLink(p))}" target="_blank" rel="noopener">Kupi ↗</a>`;
/* Srbija i EU: kupac naručuje i plaća dio na sajtu prodavca; dostavu i carinu do CG plaća nama posebno */
/* naša usluga „platite nama dostavu i carinu“ (Srbija/EU → CG). Igor 15.12: isključena dok ne povežemo srpske prodavce, DHL i jedno plaćanje.
   Kod ostaje; vratiti: OUR_SVC=true. */
const OUR_SVC=false;
const goBtn=p=>p.src==='me'?shopBtn(p):`<a class="btn go-sup" href="${esc(offerLink(p))}" target="_blank" rel="noopener">Naruči kod prodavca ↗</a>${OUR_SVC?`<button class="ghost paysvc" type="button" data-pay="${esc(p.id)}">Platite dostavu i carinu</button>`:''}`;

/* --- svi dobavljači za traženi broj: grupe CG / sami šalju u CG / preko nas --- */
const KIND={o:'Original',n:'Novi',u:'Polovni',k:'Karoserija'};
const SGRP=[['me','U Crnoj Gori','Kupujete direktno u prodavnici.',s=>s.me==='local'],
 ['dir','Sami šalju u Crnu Goru',OUR_SVC?'Naručujete kod prodavca sa dostavom na vašu adresu. Carinjenje možemo obaviti mi.':'Naručujete kod prodavca sa dostavom na vašu adresu. PDV 21% i carinjenje plaćate kuriru.',s=>s.me==='yes'],
 ['via',OUR_SVC?'Dostava preko nas':'Ne šalju u Crnu Goru',OUR_SVC?'Prodavac ne šalje u Crnu Goru. Naručite kod njega, a dostavu i carinu platite nama.':'Prodavac ne šalje u Crnu Goru. Dostavu do Crne Gore morate organizovati sami.',s=>s.me!=='local'&&s.me!=='yes']];
/* kartica prodavca: plaćanje, dostava u CG, ponuda (research/aggregator/supplier-cards.json; jezici me/en/ru, de uzima en) */
const cardTxt=a=>a?L==='sr'?SRT(a[0]):a[L==='ru'?2:L==='me'?0:1]||a[0]:'';
function supCard(s){const c=s.card;
  return `<dl class="spx-dl">${c.range?`<dt>Ponuda</dt><dd>${esc(cardTxt(c.range))}</dd>`:''}${c.pay?`<dt>Plaćanje</dt><dd>${esc(cardTxt(c.pay))}</dd>`:''}${c.ship?`<dt>Dostava u Crnu Goru</dt><dd>${esc(cardTxt(c.ship))}</dd>`:''}</dl><p class="spx-no">Prema uslovima prodavca, decembar 2026. Tačnu cijenu dostave vidite pri naručivanju.</p>`}
function supRow(s,g,n,page){const has=!!s.tpl&&!!n;return `<li class="sp"><span class="spn"><b>${esc(s.name)}</b><span class="spc">${esc(s.country)}</span>${[...(s.kind||'')].map(k=>`<span class="spk${k==='u'?' spk-u':''}">${KIND[k]}</span>`).join('')}</span>
  <span class="spa"><a class="${has?'btn':'ghost'} sp-go" href="${esc(supLink(s,n))}" target="_blank" rel="noopener">${has?'Traži ovaj broj ↗':'Otvori sajt ↗'}</a>${g==='via'&&OUR_SVC?`<button class="ghost paysvc" type="button" data-pay-sup="${esc(s.id)}">Platite dostavu</button>`:''}</span>
${s.card?`<details class="spx"${page?' open':''}><summary>Plaćanje i dostava</summary>${supCard(s)}</details>`:''}</li>`}
/* Mišini provjereni prodavci (imaju karticu „Plaćanje i dostava“) koje još ne pretražujemo uživo: ispod žive pretrage linkovi sa brojem.
   Ne tvrdimo da imaju dio ni cijenu. Polovni (ECOCAR) ne — prodajemo samo nove. live = id-jevi koje već pretražujemo uživo. Igor/Claude 15.12. */
function supCheck(n,live,src){const l=(src||SUP).filter(s=>s.card&&s.kind!=='u'&&!(live&&live.has(s.id))).sort((a,b)=>(b.tpl?1:0)-(a.tpl?1:0)||a.name.localeCompare(b.name));
  if(!l.length)return '';
  return `<section class="blk allsup" id="svi"><h2 class="grp">Potražite ovaj broj i kod ovih prodavaca</h2>
  <p class="bsub">Ove prodavce ne pretražujemo automatski. Klik otvara njihov sajt, gdje sami vidite da li imaju dio i po kojoj cijeni. Svi šalju u Crnu Goru; PDV 21% i carinjenje plaćate kuriru pri preuzimanju.</p>
  <ul class="spl">${l.map(s=>supRow(s,'dir',n,false)).join('')}</ul></section>`}
function allSup(n,onlyLocal,page){const row=(s,g)=>supRow(s,g,n,page);
  return `<section class="blk allsup" id="svi">${page?'':`<h2 class="grp">Potražite ovaj broj kod svih dobavljača</h2>
  <p class="bsub">Klik vodi na sajt prodavca, pretraga po broju se otvara odmah. Dio naručujete i plaćate kod prodavca. Ako vam treba pomoć, <a href="#" data-chat>pišite nam u četu</a>.</p>`}
  ${SGRP.filter(([g])=>!onlyLocal||g==='me').map(([g,t,h,f])=>{const l=SUP.filter(f).sort((a,b)=>(page?(b.card?1:0)-(a.card?1:0):0)||(b.tpl?1:0)-(a.tpl?1:0)||b.ok-a.ok||a.name.localeCompare(b.name));return l.length?`<details class="spg"${g==='me'||page?' open':''}><summary><b>${t}</b> · ${l.length}</summary><p class="meta">${h}</p><ul class="spl">${l.map(s=>row(s,g)).join('')}</ul></details>`:''}).join('')}</section>`}

/* --- dostava i plaćanje naše usluge ---
   Srbija → CG poštom (posta.rs, postacg.me, provjereno 10.12.2026): EMS 2–4 dana ili obični paket 5–10 dana, do 30 kg, najduža strana do 1,5 m.
   Carinjenje Pošta CG: 4 € predaja carini + 24,20 € deklaracija ako je dio skuplji od 150 €; carina ~1% preko 150 € (procjena).
   EU: tarife su još primjer. Naše naknade nema (Igor 17.12). */
const POST={ems:{S:20.3,M:50.4,L:125.6},pak:{S:19.1,M:36.2,L:79}},TAR_EU={S:25,M:40,L:70};
const CG_PRED=4,CG_DECL=24.2,DUTY=.01,FEE=0,FEE_MIN=0,ACQ=0;/* Igor 17.12: nikakve naše naknade (bila 10%/min 10 € + banka 4,5%) — mi ne prodajemo i ne dostavljamo */
function payCalc(zone,part,size,how='ems',shipFix=null){if(size==='XL')return null;
  const ship=shipFix!=null?shipFix:zone==='rs'?POST[how==='pak'?'pak':'ems'][size]:TAR_EU[size],fees=zone==='rs'?CG_PRED+(part>150?CG_DECL:0):0,
    duty=part>150?(part+ship)*DUTY:0,vat=(part+ship+duty)*.21,svc=Math.max(FEE_MIN,(part+ship+fees+duty+vat)*FEE),
    base=ship+fees+duty+vat+svc,acq=base*ACQ/(1-ACQ);/* banka uzima 4,5% od iznosa koji kupac plati nama: dodajemo ga tako da nama ostane cijeli iznos (Igor, 11.12) */
  return {ship:r2(ship),fees:r2(fees+duty),vat:r2(vat),svc:r2(svc),acq:r2(acq),total:r2(base+acq)}}
/* --- dostava prodavca po Srbiji do našeg prijema u Beogradu (research/serbia-domestic-delivery-2026-12-11.md, 11.12).
   Po prodavcu: prag besplatne dostave (RSD, po cijeni dijela), fiksna cijena ili tabela po težini [do kg, RSD].
   Ako prodavac ne objavljuje cijenu: BEX javni cjenovnik + 66 RSD za beogradske opštine. Težina po veličini paketa (S/M/L). --- */
const RSD=117;
const BEXT=[[0.5,495],[1,550],[2,660],[5,808],[10,1067],[15,1372],[20,1525],[30,1900]].map(([k,r])=>[k,r+66]);
const SRB_SHIP={
 'rs-01':{free:7000,flat:550},
 'rs-02':{tab:[[5,600],[10,800],[15,1200],[20,1500],[30,1800],[50,2500]]},
 'rs-03':{free:9000,flat:450},
 'rs-04':{free:7000,flat:499,body:650},
 'rs-05':{tab:[[0.5,550],[1,590],[2,650],[5,750],[10,1050],[15,1450],[20,1650],[30,1850],[50,2500]]},
 'rs-06':{free:5000},
 'rs-07':{free:6000.01,tab:[[0.5,360],[1,400],[2,450],[5,510],[10,560],[15,770],[20,800],[30,1160]]},
 'rs-12':{free:15000},
 'rs-13':{free:12000.01},
 'rs-14':{free:3000.01},
 'rs-15':{free:10000.01},
 'rs-16':{free:15000,freeKg:20,tab:[[1,650],[5,980],[20,1700]]},
 'rs-19':{free:3000.01,body:650}};
const KG={S:1.5,M:6,L:20,XL:40};
const RX_BODY=/blatobran|krilo|prag\b|branik|hauba|vrata|блатобран|крило|праг/;
/* vraća € koje kupac plati prodavcu za dostavu po Srbiji, ili null ako se dogovara (preko 30 kg) */
function srbShip(sup,partRsd,size,name){const r=SRB_SHIP[sup]||{},kg=KG[size]||KG.M,body=r.body&&RX_BODY.test(fold(name))?r.body:0;
  if(r.free!=null&&partRsd>=r.free&&(!r.freeKg||kg<=r.freeKg))return r2(body/RSD);
  if(r.flat!=null)return r2((r.flat+body)/RSD);
  const t=r.tab||BEXT,row=t.find(([k])=>kg<=k);return row?r2((row[1]+body)/RSD):null}
/* --- Moja garaža: profil, auta i izabrani djelovi (maket: čuva se u ovom pregledaču, localStorage). Igor, 11.12. --- */
const GKEY='zp_garage';
const garage={get(){try{return Object.assign({user:null,cars:[],fav:[]},JSON.parse(localStorage.getItem(GKEY)||'{}'))}catch(e){return {user:null,cars:[],fav:[]}}},
  set(g){try{localStorage.setItem(GKEY,JSON.stringify(g))}catch(e){}},
  isFav(key){return garage.get().fav.some(f=>f.key===key)},
  toggleFav(item){const g=garage.get(),i=g.fav.findIndex(f=>f.key===item.key);if(i>=0)g.fav.splice(i,1);else g.fav.unshift({...item,t:Date.now()});g.fav=g.fav.slice(0,100);garage.set(g);return i<0}};
const favBtn=item=>`<button type="button" class="favb${garage.isFav(item.key)?' on':''}" data-fav="${esc(JSON.stringify(item))}" aria-pressed="${garage.isFav(item.key)}" title="Dodaj u izabrano"><span aria-hidden="true">♥</span><span class="favt">${garage.isFav(item.key)?'Sačuvano':'Sačuvaj'}</span></button>`;
document.addEventListener('click',e=>{const b=e.target.closest('[data-fav]');if(!b)return;e.preventDefault();e.stopPropagation();const it=JSON.parse(b.dataset.fav),on=garage.toggleFav(it);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.querySelector('.favt').textContent=on?'Sačuvano':'Sačuvaj';tr(b)});
/* --- ograničenja prevoza: preveliko/preteško za poštu (motor, mjenjač, branik, vrata…) i opasno (akumulator, airbag, zatezač pojasa).
   Po nazivu dijela, okvirno. Takve dijelove šaljemo posebno: kupac piše menadžeru. Igor, 11.12. */
const fold=s=>String(s||'').toLowerCase().replace(/đ/g,'dj').normalize('NFD').replace(/[̀-̆̈-ͯ]/g,'');
const RX_DNG=/akumulator|акумулатор|аккумулятор|starterbatter|\bbatter(y|ie)\b|airbag|zracn\S* jastu|vazdusn\S* jastu|ваздушн\S* јастук|подушк\S* безопасн|zatezac\S* (sigurnosn\S* )?pojas|pirotehn|pretensioner|gurtstraffer|gurtstrammer|пиропатрон|натяжител\S* ремн\S* безопасн|затезач\S* појас/;
const RX_DNG_NO=/senzor|sensor|датчик|сензор|kabl|kabel|klem|terminal|nosac|drzac|halter|spiral|kontakt|clock|poklopac|cover|kutij|punjac|charger|upravljack|steuerger|control unit|blok/;
const RX_BIG=/(^|[\s,(])motor(\s+(komplet\S*|bez\S*|\d[\d.,]*)|\s*$)|engine assembly|complete engine|komplettmotor|austauschmotor|motorblock|blok motora|engine block|двигател\S* в сборе|мотор у склопу|m[je]{1,2}njac|мењач|коробк\S* передач|getriebe|gearbox|transmission|branik|браник|бампер|stossstange|stoßstange|bumper|hauba|poklopac motora|motorhaube|bonnet|капот|хауба|(^|\s)vrata|\bdoor\b|(^|\s)tur\b|двер|(^|\s)врата|vjetrobran|vetrobran|windscreen|windshield|frontscheibe|ветробран|лобов\S* стекл|kardan|propshaft|cardan|кардан|diferencijal|differential|differenzial|диференцијал|дифференциал/;
const RX_BIG_NO=/nosac|drzac|halter|bracket|lajsn|kopc|clip|brav|lock|ruck|rucic|handle|zaptiv|seal|dichtung|podizac|regulator|senzor|sensor|filter|ulj|\boil\b|\bol\b|lezaj|bearing|lager|podlog|pumpa|pump|hladnjak|kuciste|housing|cover|gum|opruga|spring|sajl|cable|kabl|retrovizor|mirror|spiegel|zvucnik|maska|grill|resetk|blende|sarke|hinge|scharnier|mount|lenkgetriebe|semering|crijev|hose|vijak|bolt|schraube|sijalic|lamp|svjetl|svetl|prekidac|switch|прокладк|сальник|датчик|опор|подушк|кронштейн|замок|ручк|уплотн|трос|петл|фильтр|масл|насос/;
const RX_L=/radilic|радилиц|коленвал|коленчат|crankshaft|kurbelwelle|glava motora|glava cilindr|cylinder head|zylinderkopf|головк\S* блок|zamajac|zamajc|flywheel|schwungrad|маховик|замајац|kvacil|clutch kit|kupplungssatz|сцеплени|квачил|turbo|турб|letva volana|letva upravlj|steering rack|lenkgetriebe|рулев\S* рейк|poluosovin|drive ?shaft|antriebswelle|полуос|kompresor klim|ac compressor|klimakompressor|компрессор кондиц/;
const RX_M=/pumpa|pump|насос|brizgalj|injektor|injector|форсунк|alternator|lichtmaschine|генератор|anlaser|starter|стартер|amortizer|shock|stossdampfer|stoßdampfer|амортиз|disk|disc|bremsscheibe|диск|hladnjak|radiator|kuhler|радиатор|bregast|camshaft|nockenwelle|распредвал|kais|timing|zahnriemen|ремн|lanac|chain|kette|цеп|(^|\s)far(\s|$)|headlight|scheinwerfer|фар/;
const RX_SMALL=/senzor|sensor|датчик|сензор|zaptiv|seal|dichtung|semering|прокладк|сальник|crijev|hose|schlauch|vijak|bolt|schraube|lezaj|bearing|filter|фильтр/;
function sizeOf(name,eur){const n=fold(name);
  if(RX_DNG.test(n)&&!RX_DNG_NO.test(n))return {size:'M',lim:'danger'};
  if(RX_BIG.test(n)&&!RX_BIG_NO.test(n))return {size:'XL',lim:'big'};
  const small=RX_SMALL.test(n);
  if(!small&&RX_L.test(n))return {size:'L',lim:null};
  if(!small&&RX_M.test(n))return {size:'M',lim:null};
  return {size:eur!=null&&eur>60&&!small?'M':'S',lim:null}}
const LIM_TXT={big:'Dimenzije ili težina ovog dijela prelaze granice pošte (do 30 kg, najduža strana do 1,5 m). Šaljemo ga posebnom pošiljkom (DHL, FedEx ili teretni prevoz). Rok i cijenu dogovorite s našim menadžerom.',
  danger:'Za ovaj dio postoje ograničenja u prevozu: akumulatori, vazdušni jastuci i zatezači pojaseva ne idu poštom. Javite se našem menadžeru, dogovorićemo prevoz posebno.'};
const LIM_BADGE={big:'⚠ Velik ili težak: dostava posebno, preko menadžera',danger:'⚠ Ograničen prevoz: preko menadžera'};
const limBadge=k=>k?`<div class="limb lim-${k}"><span>${LIM_BADGE[k]}</span></div>`:'';
/* bilježimo koliko često se takvi dijelovi pojavljuju (KV, prefiks fb:, tekst počinje sa [LIMIT]); najviše 6 zapisa po stranici */
let limN=0;const limSeen=new Set();
function limLog(kind,where,info){const k=kind+'|'+where+'|'+(info.name||'')+'|'+(info.art||'');if(limSeen.has(k)||limN>=6)return;limSeen.add(k);limN++;
  try{const ss=JSON.parse(sessionStorage.getItem('zp_lim')||'[]');if(ss.includes(k))return;ss.push(k);sessionStorage.setItem('zp_lim',JSON.stringify(ss.slice(-200)))}catch(e){}
  const api=(window.CATALOG_API||'https://api.partspanorama.com').replace(/\/+$/,'');
  const text=`[LIMIT ${kind}] ${where}: ${info.name||''} | ${info.art||''} | ${info.eur!=null?info.eur+' €':''} | ${info.zone||''} | q=${new URLSearchParams(location.search).get('q')||''}`;
  try{fetch(api+'/feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text,page:location.href,lang:L}),keepalive:true}).catch(()=>{})}catch(e){}}
const SZ_OPT=[['S','S: do 2 kg (filter, senzor, pločice)'],['M','M: do 10 kg (pumpa, brizgaljke, amortizer, set kaiša)'],['L','L: do 30 kg, do 1,5 m (radilica, glava motora, zamajac, turbina)'],['XL','XL: preko 30 kg ili duže od 1,5 m (motor, mjenjač, branik, vrata)']];
/* --- rokovi dostave, JEDNO mjesto (dani, bez carinjenja). Čitaju ih prozor plaćanja (HOW_OPT ispod) i blok #stats na početnoj (Z.DLV).
   Promijenite broj ovdje → mijenja se i u prozoru plaćanja i na početnoj. Igor, 11.12.
   rs:   po Srbiji, od prodavca do našeg prijema u Beogradu: kurir (BEX, AKS, D Express), 1–5 radnih dana (research/serbia-domestic-delivery-2026-12-11.md)
   rsme: iz Srbije u Crnu Goru poštom (posta.rs, postacg.me, 10.12.2026): EMS 2–4 dana, obični paket 5–10 dana; carinjenje u CG posebno (1 dan – 2 sedmice) */
const DLV={rs:{kur:[1,5]},rsme:{ems:[2,4],pak:[5,10]}};
const dlvRange=o=>{const v=Object.values(o);return [Math.min(...v.map(x=>x[0])),Math.max(...v.map(x=>x[1]))]};
const HOW_OPT=[['pak','Obični poštanski paket',`${DLV.rsme.pak[0]}–${DLV.rsme.pak[1]} dana + carinjenje`],['ems','EMS pošta',`${DLV.rsme.ems[0]}–${DLV.rsme.ems[1]} dana + carinjenje`]];
for(const [a,b] of Object.values(DLV.rsme))D[`${a}–${b} dana + carinjenje`]=[`${a}–${b} days + customs clearance`,`${a}–${b} ${pl(b,'день','дня','дней')} + растаможка`];
function payRows(x){return `<tr><td>Dostava do Crne Gore</td><td>${eur(x.ship)}</td></tr><tr><td>Carinjenje i carina (Crna Gora)</td><td>${eur(x.fees)}</td></tr><tr><td>PDV 21% (Crna Gora)</td><td>${eur(x.vat)}</td></tr><tr class="tot"><td>Plaćate nama</td><td>${eur(x.total)}</td></tr>`}
/* EU (osim prodavaca koji sami šalju): cijenu dostave još ne znamo, crtice. Igor, 11.12. */
const EU_ROWS='<tr><td>Dostava do Crne Gore</td><td>—</td></tr><tr><td>Carinjenje i carina (Crna Gora)</td><td>—</td></tr><tr><td>PDV 21% (Crna Gora)</td><td>—</td></tr><tr class="tot"><td>Plaćate nama</td><td>—</td></tr>';
/* zajednički dio oba prozora: veličina, način dostave (dugmad s cijenom i rokom), tabela ili poruka „pišite menadžeru“ */
function payBody(zone,size,lim){return `<label>Veličina paketa<select id="pay-z">${SZ_OPT.map(([v,t])=>`<option value="${v}"${v===size?' selected':''}>${t}</option>`).join('')}</select></label>
  ${zone==='rs'?`<fieldset class="howf" id="pay-hw"><legend>Dostava poštom iz Srbije</legend>${HOW_OPT.map(([v,t,dd],i)=>`<label class="howo"><input type="radio" name="pay-h" value="${v}"${i?'':' checked'}><span class="hown">${t}</span><span class="howd">${dd}</span><b class="howp" data-how="${v}"></b></label>`).join('')}</fieldset>`
   :`<p class="paylim" style="display:block;margin:0"><span>Cijenu dostave iz EU do Crne Gore još utvrđujemo. Pišite menadžeru u četu, izračunaćemo je za vaš dio.</span></p>`}
  <div class="paylim" id="pay-lim" hidden><p id="pay-limt"></p><button class="btn" type="button" id="pay-mgr">Pišite menadžeru u četu</button></div>
  <table class="brk" id="pay-t"></table>${zone==='rs'?'<p class="meta" style="display:block;margin:0">Pošta dostavlja dio u navedenom roku. Carinjenje u Crnoj Gori obično traje od 1 dana do 2 sedmice: kad vas pošta pozove, ponesite saobraćajnu dozvolu vozila (fotografiju ili kopiju).</p>':''}`}
function payWire(d,zone,get,lim0,info){const box=d.querySelector('#pay-lim'),tab=d.querySelector('#pay-t'),go=d.querySelector('#pay-go'),hw=d.querySelector('#pay-hw');
  const calc=()=>{const size=d.querySelector('#pay-z').value,lim=lim0||(size==='XL'?'big':null),part=get();
    box.hidden=!lim;tab.hidden=!!lim;if(hw)hw.hidden=!!lim;if(go)go.hidden=!!lim||zone!=='rs';
    if(lim){d.querySelector('#pay-limt').textContent=LIM_TXT[lim];limLog(lim0?lim:'XL','pay',info)}
    else if(zone!=='rs')tab.innerHTML=EU_ROWS;
    else{const how=(d.querySelector('input[name="pay-h"]:checked')||{}).value||'pak';
      for(const b of d.querySelectorAll('.howp'))b.textContent=eur(payCalc(zone,part,size,b.dataset.how).ship);
      tab.innerHTML=payRows(payCalc(zone,part,size,how))}
    tr(d)};
  d.querySelector('#pay-mgr').addEventListener('click',()=>{d.close();chatOpen(true)});
  return calc}
function pay(opt={}){let d=document.getElementById('paydlg');if(d)d.remove();
  if(opt.live)return payLive(opt.live);
  const p=opt.id?byId(opt.id):null,s0=supById(opt.sup||(p&&p.shop)),list=SUP.filter(s=>s.me!=='local'),z=p?sizeOf(p.name,p.base):{size:'M',lim:null};
  const zoneOf=()=>{const s=supById(d.querySelector('#pay-s').value)||{};return (s.country==='RS'||s.country==='BA')?'rs':'eu'};
  const zone0=s0&&(s0.country==='RS'||s0.country==='BA')?'rs':p&&p.src==='rs'?'rs':'eu';
  document.body.insertAdjacentHTML('beforeend',`<dialog class="paydlg" id="paydlg" aria-labelledby="payh"><form method="dialog" class="payf">
  <h2 id="payh">Platite dostavu i carinu</h2>
  <p class="meta" style="display:block">Dio ste naručili i platili kod prodavca. Ovdje plaćate nama: dostavu do Crne Gore, carinu, PDV 21% i našu uslugu.</p>
  <label>Prodavac<select id="pay-s">${list.map(s=>`<option value="${esc(s.id)}"${s0&&s.id===s0.id?' selected':''}>${esc(s.name)} · ${esc(s.country)}</option>`).join('')}</select></label>
  <label>Broj narudžbe kod prodavca<input id="pay-o" autocomplete="off" placeholder="npr. ND-100144"></label>
  <label>Cijena dijela kod prodavca, €<input id="pay-p" type="number" min="0" step="0.01" value="${p?price(p).part:100}"></label>
  <div id="pay-body">${payBody(zone0,z.size,z.lim)}</div>
  <label>Ime i telefon<input id="pay-c" autocomplete="name" placeholder="Marko, +382 6x xxx xxx"></label>
  <p class="meta" style="display:block" id="pay-note"></p>
  <div class="payb"><button class="btn" type="button" id="pay-go">Platite karticom</button><button class="ghost" value="x">Zatvori</button></div>
  <p class="chatok" id="pay-ok" role="status" hidden>Plaćanje primljeno (demo). Javićemo se u četu.</p></form></dialog>`);
  d=document.getElementById('paydlg');
  let zone=zone0,calc;
  const note=()=>{d.querySelector('#pay-note').textContent=zone==='rs'?'Tarife Pošte Srbije i Pošte Crne Gore (decembar 2026), carina je procjena. Adresu koju ćete navesti prodavcu za dostavu šaljemo vam u četu nakon plaćanja.':'Tarife za EU su za sada samo primjer. Adresu koju ćete navesti prodavcu za dostavu šaljemo vam u četu nakon plaćanja.'};
  const wire=()=>{calc=payWire(d,zone,()=>+d.querySelector('#pay-p').value||0,z.lim,{name:p?p.name:'',art:p?p.art:'',eur:p?p.base:null,zone});note()};
  wire();
  d.addEventListener('input',e=>{if(e.target.id==='pay-s'){const nz=zoneOf();if(nz!==zone){const sz=d.querySelector('#pay-z').value;zone=nz;d.querySelector('#pay-body').innerHTML=payBody(zone,sz,z.lim);wire()}}calc()});
  d.querySelector('#pay-go').addEventListener('click',()=>{d.querySelector('#pay-ok').hidden=false;tr(d)});
  d.addEventListener('close',()=>d.remove());calc();tr(d);d.showModal()}
/* plaćanje prije otvaranja prodavca (Srbija/EU): prodavac se ne imenuje; poslije uspjeha šaljemo događaj zp:paid */
function payLive(L0){let d=document.getElementById('paydlg');if(d)d.remove();
  const zone=L0.zone==='rs'?'rs':'eu',z=sizeOf(L0.title||'',L0.part);
  document.body.insertAdjacentHTML('beforeend',`<dialog class="paydlg" id="paydlg" aria-labelledby="payh"><form method="dialog" class="payf">
  <h2 id="payh">Platite dostavu i carinu</h2>
  <p class="meta" style="display:block">Plaćate nama: dostavu do Crne Gore, carinu, PDV 21% i našu uslugu. Poslije plaćanja otvoriće se stranica dijela kod prodavca.</p>
  <p style="margin:0"><b>${esc(L0.name||'')}</b> · ${L0.sname?`<span>${esc(L0.sname)}</span> · `:''}<span>${zone==='rs'?'Prodavac iz Srbije':'Prodavac iz EU'}</span></p>
  ${L0.title?`<p class="meta" style="display:block;margin:0">${esc(L0.title)}</p>`:''}
  <label>Cijena dijela kod prodavca, €<input id="pay-p" type="number" min="0" step="0.01" value="${L0.part!=null?L0.part:100}"></label>
  ${payBody(zone,z.size,z.lim)}
  <label>Ime i telefon<input id="pay-c" autocomplete="name" placeholder="Marko, +382 6x xxx xxx"></label>
  <p class="meta" style="display:block">${zone==='rs'?'Tarife Pošte Srbije i Pošte Crne Gore (decembar 2026), carina je procjena. Plaćanje karticom preko banke (terminal se još povezuje).':'Tarife za EU su za sada samo primjer. Plaćanje karticom preko banke (terminal se još povezuje).'}</p>
  <div class="payb"><button class="btn" type="button" id="pay-go">Platite karticom</button><button class="ghost" value="x">Zatvori</button></div>
  <p class="chatok" id="pay-ok" role="status" hidden>Plaćanje primljeno (demo). Stranica dijela kod prodavca je otvorena za vas.</p></form></dialog>`);
  d=document.getElementById('paydlg');
  const calc=payWire(d,zone,()=>+d.querySelector('#pay-p').value||0,z.lim,{name:L0.title||'',art:L0.name||'',eur:L0.part,zone});
  d.addEventListener('input',calc);
  /* MAKET: pravi terminal (Lovćen banka) potvrđuje plaćanje serveru, server tek tada daje link prodavca */
  d.querySelector('#pay-go').addEventListener('click',()=>{d.querySelector('#pay-ok').hidden=false;tr(d);setTimeout(()=>{document.dispatchEvent(new CustomEvent('zp:paid',{detail:{key:L0.key}}));d.close()},1200)});
  d.addEventListener('close',()=>d.remove());calc();tr(d);d.showModal()}
document.addEventListener('click',e=>{const a=e.target.closest('[data-pay],[data-pay-sup]');if(!a)return;e.preventDefault();pay({id:a.dataset.pay||'',sup:a.dataset.paySup||''})});
function offerRow(p,detailsOnly){const pr=price(p),u=`deo.html?k=${encodeURIComponent(pkey(p))}`;return `<div class="row${p.src==='me'?' row-me':''}"><a class="ph" href="${u}" aria-label="${esc(p.name)}">${icDraw}</a><div>
<h3><span class="badge ${p.or?'b-or':'b-zm'}">${p.or?'Original':'Zamjenski'}</span>${srcBadge(p)}<a href="${u}">${esc(p.name)}</a></h3>
<div class="meta"><span><b>${esc(p.brand)}</b> ${esc(p.art)}</span><span>${esc(p.car)}</span><span>${esc(p.sup)}</span></div>
${avail(p)}</div>
<div class="buy"><span class="pz">${eur(pr.total)}</span>${p.src!=='me'&&dg(p.name,p.g)?dgBan():p.src==='me'?shopBtn(p):detailsOnly?`<a class="ghost" style="display:grid;place-items:center;text-decoration:none" href="${u}">Detalji</a>`:goBtn(p)}</div></div>`}

const HDR=`<header class="top"><div class="wrap">
 <a class="logo" href="index.html"><img class="brand-logo dk" src="logo-simple-dark.webp" width="1235" height="162" alt="Parts Panorama"><img class="brand-logo lt" src="logo-simple-light.webp" width="1235" height="162" alt="Parts Panorama"></a>
 <div class="tl"><div class="lang" id="lang"><button type="button" class="lcur" aria-haspopup="true" aria-expanded="false" aria-label="Jezik"><span id="lcur">ME</span><svg viewBox="0 0 12 8" width="10" height="7" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6"/></svg></button><div class="lmenu" hidden><button type="button" data-l="me"><b>ME</b>Crnogorski</button><button type="button" data-l="sr"><b>SR</b>Srpski</button><button type="button" data-l="en"><b>EN</b>English</button><button type="button" data-l="ru"><b>RU</b>Русский</button></div></div><button type="button" class="thm" id="theme"></button><a href="garaza.html">Moja garaža</a><a href="garaza.html#prijava">Prijava</a></div>
</div></header>
<div class="sub"><div class="wrap"><form action="delovi.html" role="search" id="hsearch"><input name="q" aria-label="Pretraga" placeholder="Broj dijela, OEM broj ili VIN (17 znakova)" autocomplete="off"><button class="btn" type="submit">Pretraži</button></form><span class="crumbs" id="crumbs"></span></div></div>`;
const FTR=`<footer id="kontakt"><div class="wrap">
 <details class="fg"><summary>Kupovina</summary><div class="fgl"><a href="uslovi.html#dostava">Isporuka i dostava</a><a href="uslovi.html#placanje">Načini plaćanja</a><a href="uslovi.html#povrat">Povrat i reklamacije</a><a href="dobavljaci.html">Dobavljači</a></div></details>
 <details class="fg"><summary>Informacije</summary><div class="fgl"><a href="onama.html">O nama</a><a href="index.html#faq">Pitanja i odgovori</a><a href="uslovi.html#koriscenje">Uslovi korišćenja</a><a href="uslovi.html#privatnost">Politika privatnosti</a></div></details>
 <details class="fg"><summary>Za firme</summary><div class="fgl"><a href="saradnja.html">Saradnja</a></div></details>
 <details class="fg"><summary>Kontakt</summary><div class="fgl"><a href="#" data-chat>Pišite nam u četu</a><a href="mailto:info@partspanorama.com">info@partspanorama.com</a></div></details>
</div><div class="wrap legal">© 2026 RECIG DOO, Crna Gora</div></footer>`;

/* --- „Pomoć": plutajuće dugme dolje desno, forma „Pišite nam" → POST /chat/send → e-mail timu (info@). Bot za sada isključen (Igor 17.12: prvo pokretanje sajta).
   Z.chat() dodaje dugme, Z.chatOpen() otvara formu. Server traži propusnicu X-Zp-Gate (Turnstile, ZNET.gate iz catalog.js; učitavamo ga ako ga stranica nema). --- */
const CHAT=`<button type="button" class="chatb" id="chatb" aria-expanded="false" aria-controls="chatp"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/></svg><span>Pomoć</span></button>
<section class="chatp" id="chatp" hidden aria-labelledby="chath"><div class="chath"><b id="chath">Pišite nam</b><button type="button" class="chatx" id="chatx" aria-label="Zatvori">×</button></div>
<p>Pišite nam ovdje, odgovaramo na crnogorskom, engleskom ili ruskom. Pomažemo da nađete broj dijela, ali za izbor odgovara kupac: ako dio ne odgovara, ne snosimo odgovornost.</p>
<input id="chatn" class="chatc" maxlength="80" autocomplete="name" aria-label="Ime *" placeholder="Ime *">
<input id="chatc" class="chatc" type="email" maxlength="120" autocomplete="email" aria-label="E-mail *" placeholder="E-mail *">
<input id="chatp2" class="chatc" type="tel" maxlength="20" autocomplete="tel" aria-label="Telefon (nije obavezno)" placeholder="Telefon (nije obavezno)">
<textarea id="chatt" maxlength="2000" aria-label="Vaša poruka" placeholder="Vaša poruka"></textarea>
<p class="chai" id="chai" hidden>Ako tražite dio, prvo odgovara AI pomoćnik. Ime, e-mail i telefon mu ne šaljemo.</p>
<label class="chatg"><input type="checkbox" id="chatg"><span>Slažem se da se poruka i kontakt pošalju timu Parts Panorama radi odgovora.</span> <a href="uslovi.html#privatnost" target="_blank" rel="noopener">Privatnost</a></label>
<button class="btn" type="button" id="chats">Pošalji</button><p class="chatok" id="chatok" role="status" hidden></p>
<div class="chd" id="chd" hidden><p class="chai">Odgovara AI pomoćnik i može da pogriješi.</p><div class="chlog" id="chlog" role="log" aria-live="polite" tabindex="0" aria-label="Razgovor"></div>
<form class="chin" id="chin"><input id="chq" class="chatc" maxlength="500" autocomplete="off" aria-label="Vaš odgovor" placeholder="Vaš odgovor"><button class="btn" type="submit" id="chgo">Pošalji</button></form>
<div class="chbt"><button type="button" class="ghost" id="chteam">Napišite našem timu</button><button type="button" class="ghost" id="chnew">Novi razgovor</button></div></div></section>`;
const trChat=()=>{const b=document.getElementById('chatb'),p=document.getElementById('chatp');if(b){tr(b);tr(p)}};
function chatOpen(open=true){chat();const b=document.getElementById('chatb'),p=document.getElementById('chatp');p.hidden=!open;b.setAttribute('aria-expanded',open);if(open){trChat();chatMe();if(HC){helpDraw();document.getElementById('chq').focus({preventScroll:true});return}const n=document.getElementById('chatn');(n.value?document.getElementById('chatt'):n).focus()}}
/* prijavljen kupac: ime, e-mail i telefon iz naloga (/acct/me), samo u prazna polja */
let chatMeP=null;function chatMe(){if(!tok()||chatMeP)return;const api=(window.CATALOG_API||'https://api.partspanorama.com').replace(/\/+$/,'');
  chatMeP=fetch(api+'/acct/me',{headers:authH(),cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{const a=j&&j.ok&&j.acct;if(!a)return;const f=(id,v)=>{const e=document.getElementById(id);if(e&&!e.value&&v)e.value=v};
    f('chatn',[a.ime,a.prezime].filter(Boolean).join(' ')||(a.firma&&a.firma.name));f('chatc',a.email);f('chatp2',a.tel)}).catch(()=>{chatMeP=null})}
const chatNet=()=>window.ZNET&&ZNET.gate?Promise.resolve():new Promise(ok=>{const s=document.createElement('script');s.src='catalog.js?v='+((document.querySelector('script[src*="common.js?v="]')||{src:''}).src.split('?v=')[1]||'');s.onload=s.onerror=()=>ok();document.head.appendChild(s)});
const chatPost=async(path,o)=>{const api=(window.CATALOG_API||'https://api.partspanorama.com').replace(/\/+$/,''),body=JSON.stringify(o);
  const go=gt=>fetch(api+path,{method:'POST',headers:{'Content-Type':'application/json',...(gt?{'X-Zp-Gate':gt}:{})},body});
  await chatNet();let gt=window.ZNET&&ZNET.gate?await ZNET.gate():null;let r=await go(gt);
  if(r.status===401&&window.ZNET&&ZNET.gate){gt=await ZNET.gate(gt||'');r=await go(gt)}
  return {r,j:await r.json().catch(()=>({}))}};
/* --- AI pomoćnik za izbor dijela (Igor/Claude, 25.12.2026). SKRIVENO: radi samo kad je stranica otvorena sa ?pomoc=<ključ> (ključ provjerava server, /help/ping).
   Za sve posjetioce: HELP_PUBLIC=true ovdje i HELP_ON='1' u deploy-worker.py — tek posle Igorovog „da“.
   Server vraća act 'reply' (tekst, linkovi, dugmad) ili 'team' (odmah šaljemo /chat/send sa cijelim razgovorom). Razgovor živi u sessionStorage, da ostane i kad se otvori katalog. */
const HELP_PUBLIC=false,SS={get:k=>{try{return sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{v==null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){}}};
{const u=new URL(location.href),k=u.searchParams.get('pomoc');if(k){SS.set('zp_help',k.slice(0,80));u.searchParams.delete('pomoc');history.replaceState(null,'',u)}}
let HC=null,helpP=null,helpBusy=false;const helpKey=()=>SS.get('zp_help')||'',helpId=()=>Array.from(crypto.getRandomValues(new Uint8Array(9)),b=>b.toString(36).padStart(2,'0')).join('');
const helpCid=()=>{let c=null;try{c=localStorage.getItem('zp_cid');if(!c){c=helpId();localStorage.setItem('zp_cid',c)}}catch(e){}return c||'0'};
const helpOn=()=>HELP_PUBLIC?Promise.resolve(true):!helpKey()?Promise.resolve(false):(helpP=helpP||fetch((window.CATALOG_API||'https://api.partspanorama.com').replace(/\/+$/,'')+'/help/ping',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({k:helpKey()})}).then(r=>r.json()).then(j=>!!j.ok).catch(()=>{helpP=null;return false}));
const helpSave=()=>SS.set('zp_helpc',HC?JSON.stringify(HC):null);
const hEl=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
/* samo tekst (textContent) i linkovi na naše dvije stranice — nikakav HTML sa servera */
function helpDraw(){const p=document.getElementById('chatp');if(!p)return;const on=!!HC;p.classList.toggle('chdlg',on);document.getElementById('chd').hidden=!on;{const h=document.getElementById('chath'),k=on?'Izbor dijela':'Pišite nam';h.textContent=T(k);orig.set(h.firstChild,k)}if(!on)return;
  const g=document.getElementById('chlog');g.textContent='';HC.log.forEach((m,i)=>{const d=hEl('div','chm '+(m.r==='a'?'cha':'chu'));if(m.k)m={...m,t:T(m.k)};String(m.t).split('\n').forEach(x=>d.append(hEl('p','',x)));
    (m.l||[]).forEach(l=>{if(!/^(vin|delovi)\.html\?/.test(l.u))return;const a=hEl('a','btn chl',l.t+' →');a.href=l.u;d.append(a)});
    if(m.o&&i===HC.log.length-1&&!HC.end){const w=hEl('div','cho');m.o.forEach(o=>{const b=hEl('button','ghost',o.t);b.type='button';b.disabled=helpBusy;b.onclick=()=>helpAsk({pick:o.p,label:o.t});w.append(b)});d.append(w)}
    g.append(d)});
  if(helpBusy)g.append(hEl('div','chm cha chw',T('Tražimo…')));
  document.getElementById('chin').hidden=HC.end;document.getElementById('chteam').hidden=HC.end;document.getElementById('chgo').disabled=helpBusy;document.getElementById('chteam').disabled=helpBusy;
  const last=g.lastElementChild;if(last)g.scrollTop=last.classList.contains('cha')&&last.offsetHeight>g.clientHeight?last.offsetTop-g.offsetTop:g.scrollHeight}
async function helpAsk({text,pick,label}){if(helpBusy||!HC||HC.end)return;const c=HC,msgs=c.log.map(m=>({r:m.r,t:m.k?T(m.k):m.t}));
  if(c.st&&c.st.done&&!pick)c.pid=helpId();
  c.log.push({r:'u',t:text||label});helpBusy=true;helpSave();helpDraw();let j=null;
  try{const x=await chatPost('/help/ask',{k:helpKey(),lang:L,cid:helpCid(),pid:c.pid,text,pick,st:c.st,msgs});if(x.r.ok&&x.j.ok)j=x.j}catch(e){}
  if(HC!==c){helpBusy=false;return}
  if(j)c.st=j.st;
  if(!j||j.act==='team'){await helpTeam(j?j.why:'busy',j&&j.text);return}
  c.log.push({r:'a',t:j.text,l:j.links,o:j.opts});helpBusy=false;helpSave();helpDraw();if(matchMedia('(hover:hover)').matches)document.getElementById('chq').focus()}
/* poruka timu: cijeli razgovor ide e-mailom; tekst „poslato“ tek kad je zaista poslato */
async function helpTeam(why,say){const c=HC;helpBusy=true;helpDraw();let ok=false;const u=c.log.filter(m=>m.r==='u').map(m=>m.t);
  try{const {j}=await chatPost('/chat/send',{k:helpKey(),why,lang:L,text:u.join('\n').slice(0,2000),name:c.n,email:c.e,phone:c.p,consent:true,page:location.href,log:c.log.map(m=>({r:m.r,t:(m.k?T(m.k):m.t)+(m.l||[]).map(l=>'\n→ '+l.t+': '+new URL(l.u,location.href).href).join('')}))});ok=!!j.ok}catch(e){}
  helpBusy=false;if(HC!==c)return;c.log=c.log.filter(m=>!m.err);
  if(ok){c.end=true;c.log.push(say?{r:'a',t:say}:{r:'a',k:'Razgovor je poslat našem timu. Odgovorićemo na vaš e-mail u roku od 24 sata.'})}
  else c.log.push({r:'a',err:1,k:'Nije poslato. Pokušajte ponovo ili pišite na info@partspanorama.com.'});
  helpSave();helpDraw()}
function helpInit(){try{HC=JSON.parse(SS.get('zp_helpc')||'null')}catch(e){HC=null}
  document.getElementById('chin').addEventListener('submit',e=>{e.preventDefault();const q=document.getElementById('chq'),t=q.value.trim();if(t.length<2||helpBusy)return;q.value='';helpAsk({text:t})});
  document.getElementById('chteam').addEventListener('click',()=>{if(helpBusy||!HC||HC.end)return;const q=document.getElementById('chq'),t=q.value.trim();if(t){HC.log.push({r:'u',t});q.value=''}helpTeam('ask')});
  document.getElementById('chnew').addEventListener('click',()=>{HC=null;helpBusy=false;helpSave();helpDraw();document.getElementById('chatt').focus()});
  helpOn().then(on=>{if(!on){HC=null;return}document.getElementById('chai').hidden=false;document.querySelectorAll('[data-help]').forEach(e=>{e.hidden=false});helpDraw()})}
async function chatSend(){const t=document.getElementById('chatt'),n=document.getElementById('chatn'),c=document.getElementById('chatc'),ph=document.getElementById('chatp2'),g=document.getElementById('chatg'),ok=document.getElementById('chatok'),btn=document.getElementById('chats');
  const say=(k,bad)=>{ok.hidden=false;ok.textContent=T(k);ok.classList.toggle('chaterr',!!bad)};
  const text=t.value.trim(),name=n.value.trim(),email=c.value.trim(),phone=ph.value.trim();
  if(name.length<2){say('Upišite ime.',1);n.focus();return}
  if(!/^[\w.+-]+@[\w-]+(\.[\w-]+)+$/.test(email)){say('Upišite ispravan e-mail da bismo vam odgovorili.',1);c.focus();return}
  if(phone&&!/^\+?[\d ()./-]{6,20}$/.test(phone)){say('Telefon nije ispravan. Možete ga i izostaviti.',1);ph.focus();return}
  if(text.length<3){say('Upišite poruku.',1);t.focus();return}
  if(!g.checked){say('Označite saglasnost da bismo vam mogli odgovoriti.',1);g.focus();return}
  if(await helpOn()){ok.hidden=true;t.value='';HC={n:name,e:email,p:phone,log:[],st:null,pid:helpId(),end:false};helpAsk({text});return}
  btn.disabled=true;say('Šaljemo…');
  try{const {r,j}=await chatPost('/chat/send',{lang:L,text,name,email,phone,consent:true,log:[],page:location.href});
    if(j.ok){t.value='';say('Hvala! Poruka je poslata. Odgovorićemo u toku radnog dana.')}
    else if(r.status===429)say('Previše poruka za kratko vrijeme. Pokušajte ponovo za minut.',1);
    else say('Nije poslato. Pokušajte ponovo ili pišite na info@partspanorama.com.',1)}
  catch(e){say('Nije poslato. Pokušajte ponovo ili pišite na info@partspanorama.com.',1)}
  finally{btn.disabled=false}}
function chat(){if(document.getElementById('chatb'))return;document.body.insertAdjacentHTML('beforeend',CHAT);
  document.getElementById('chatb').addEventListener('click',()=>chatOpen(document.getElementById('chatp').hidden));
  document.getElementById('chatx').addEventListener('click',()=>{chatOpen(false);document.getElementById('chatb').focus()});
  document.getElementById('chats').addEventListener('click',chatSend);helpInit();
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.getElementById('chatp').hidden)chatOpen(false)});
  document.addEventListener('click',e=>{const a=e.target.closest('[data-chat]');if(a){e.preventDefault();chatOpen(true)}});
  trChat()}

function ui(){const a=$('#cartlink');if(a)a.textContent=F('cart',cart.count())}
let render=()=>{};
/* jezik: padajući meni (kao na ricforex.com) */
function langUi(){for(const b of document.querySelectorAll('#lang [data-l]'))b.setAttribute('aria-pressed',b.dataset.l===L);const c=document.getElementById('lcur');if(c)c.textContent=L.toUpperCase()}
function bindLang(set){const w=document.getElementById('lang');if(!w)return;const m=w.querySelector('.lmenu'),cur=w.querySelector('.lcur');
  const show=v=>{m.hidden=!v;cur.setAttribute('aria-expanded',v)};
  cur.addEventListener('click',e=>{e.stopPropagation();show(m.hidden)});
  m.addEventListener('click',e=>{const b=e.target.closest('[data-l]');if(!b)return;show(false);set(b.dataset.l)});
  document.addEventListener('click',e=>{if(!w.contains(e.target))show(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')show(false)});langUi()}
function apply(){document.documentElement.lang=L==='me'?'sr-Latn-ME':L==='sr'?'sr-Latn-RS':L;langUi();trTitle();render();tr(document.body);trX(document.body);ui();themeUi()}
/* brži prelaz: čim se miš zadrži na linku našeg sajta ili ga prst dotakne (logo, meni), stranica se unaprijed učita, pa klik otvara odmah (Igor, 16.12: logo „zatupi"). Samo HTML, ne pokreće skripte. */
(function(){const done=new Set();const pf=e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_blank'||a.hasAttribute('download'))return;
  const u=new URL(a.href,location.href);if(u.origin!==location.origin||!/\.html$|\/$/.test(u.pathname))return;u.hash='';const k=u.href;if(k===location.href.split('#')[0]||done.has(k))return;done.add(k);
  const l=document.createElement('link');l.rel='prefetch';l.href=k;document.head.appendChild(l)};
  document.addEventListener('mouseover',pf,{passive:true});document.addEventListener('touchstart',pf,{passive:true});document.addEventListener('focusin',pf)})();
/* podnožje: na telefonu (≤600px) grupe linkova su sklopive (details), na računaru uvijek otvorene (Mihail, 16.12, t.7) */
(function(){const mq=matchMedia('(max-width:600px)');const sync=()=>{for(const d of document.querySelectorAll('footer details.fg'))d.open=!mq.matches};
  const go=()=>{sync();mq.addEventListener('change',sync)};
  document.addEventListener('click',e=>{const s=e.target.closest&&e.target.closest('footer details.fg>summary');if(s&&!mq.matches)e.preventDefault()});
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();
/* init za unutrašnje stranice: ubaci zaglavlje/podnožje/čet, rječnik, crtanje */
function init(dict,fn){Object.assign(D,dict||{});render=fn||render;
  document.body.insertAdjacentHTML('afterbegin',HDR);document.body.insertAdjacentHTML('beforeend',FTR);chat();
  bindLang(l=>{L=l;try{localStorage.setItem('lang',L)}catch(x){}apply()});
  /* VIN (17 znakova) iz pretrage vodi na katalog po VIN-u */
  $('#hsearch').addEventListener('submit',e=>{const v=norm(e.target.q.value);if(isVin(v)){e.preventDefault();location.href='vin.html?vin='+encodeURIComponent(v)}});
  bindTheme();apply()}
/* zajednički rječnik (EN i RU napisani za čitaoca, ne prevedeni od riječi do riječi) */
Object.assign(D,{
'Nema fotografije':['No photo','Нет фото'],'Prijavite grešku':['Report a problem','Сообщить об ошибке'],'Prijavite grešku na stranici':['Report a problem on this page','Сообщить об ошибке на странице'],
'Šta ne radi ili nije tačno? Netačan opis, pogrešna cijena, spora stranica, bilo šta.':['What\u2019s wrong or not working? A wrong description, a wrong price, a slow page \u2014 anything.','Что не работает или неверно? Неточное описание, неправильная цена, тормозит страница — что угодно.'],
'Opišite problem':['Describe the problem','Опишите проблему'],'Kontakt (nije obavezno)':['Your contact (optional)','Контакт (необязательно)'],'Pošalji':['Send','Отправить'],
'Hvala! Poruka je poslata.':['Thanks! Your message has been sent.','Спасибо! Сообщение отправлено.'],'Nije poslato. Pokušajte ponovo.':['Couldn\u2019t send it. Please try again.','Не отправилось. Попробуйте ещё раз.'],
'Plaćate nama: dostavu do Crne Gore, carinu, PDV 21% i našu uslugu. Poslije plaćanja otvoriće se stranica dijela kod prodavca.':['You pay us for shipping to Montenegro, customs, 21% VAT and our service. After that, the seller\u2019s page for the part opens.','Вы оплачиваете нам доставку до Черногории, растаможку, НДС 21% и нашу услугу. После оплаты откроется страница детали у продавца.'],
'Tarife su date kao primjer. Plaćanje karticom preko banke (terminal se još povezuje).':['Rates are examples. Card payment goes through the bank (the terminal is still being connected).','Тарифы для примера. Оплата картой через банк (терминал ещё подключаем).'],
'Plaćanje primljeno (demo). Stranica dijela kod prodavca je otvorena za vas.':['Payment received (mockup). The seller’s page for this part is now unlocked.','Оплата получена (макет). Страница детали у продавца теперь открыта.'],
'Prodavac iz Srbije':['Seller in Serbia','Продавец из Сербии'],'Prodavac iz EU':['Seller in the EU','Продавец из ЕС'],
'KS':['hp','л.с.'],'Platite našu uslugu':['Pay for shipping','Оплатить доставку'],
'Kategorije':['Categories','Категории'],'Marke':['Car makes','Марки'],'Za servise':['For garages','Для автосервисов'],'Kontakt':['Contact','Контакты'],
'Moja garaža':['My garage','Мой гараж'],'Prijava':['Sign in','Войти'],'Parts Panorama':['Parts Panorama','Parts Panorama'],'Glavni meni':['Main menu','Главное меню'],'Pretraga':['Search','Поиск'],
'Broj dijela, OEM broj ili VIN (17 znakova)':['Part number, OEM number or VIN (17 characters)','Номер детали, OEM-номер или VIN (17 символов)'],'Pretraži':['Search','Найти'],
'Demo: brojevi djelova, dobavljači i cijene su dati kao primjer, nisu stvarni podaci.':['Mockup: part numbers, suppliers and prices are examples, not real data.','Макет: номера деталей, поставщики и цены для примера, не настоящие.'],
'Kupovina':['Shopping','Покупка'],'Dobavljači':['Suppliers','Поставщики'],'Ne šalju u Crnu Goru':['Don\'t ship to Montenegro','Не доставляют в Черногорию'],
'Naručujete kod prodavca sa dostavom na vašu adresu. PDV 21% i carinjenje plaćate kuriru.':['You order from the seller with delivery to your address. You pay the 21% VAT and customs fees to the courier.','Заказываете у продавца с доставкой на свой адрес. НДС 21% и растаможку платите курьеру.'],
'Prodavac ne šalje u Crnu Goru. Dostavu do Crne Gore morate organizovati sami.':['The seller doesn\'t ship to Montenegro. You need to arrange delivery to Montenegro yourself.','Продавец не отправляет в Черногорию. Доставку до Черногории нужно организовать самим.'],'Plaćanje i dostava':['Payment and delivery','Оплата и доставка'],'Ponuda':['Range','Ассортимент'],'Plaćanje':['Payment','Оплата'],'Dostava u Crnu Goru':['Delivery to Montenegro','Доставка в Черногорию'],
'Prema uslovima prodavca, decembar 2026. Tačnu cijenu dostave vidite pri naručivanju.':['Based on the seller\'s terms, December 2026. The exact delivery price is shown at checkout.','По условиям продавца, декабрь 2026. Точную стоимость доставки вы увидите при оформлении заказа.'],'Isporuka i dostava':['Delivery','Доставка'],'Načini plaćanja':['Ways to pay','Способы оплаты'],'Povrat i reklamacije':['Returns and faulty parts','Возврат и претензии'],'Garancija':['Warranty','Гарантия'],'Informacije':['Information','Информация'],'O nama':['About us','О нас'],'Pitanja i odgovori':['Questions and answers','Вопросы и ответы'],"Da li vi prodajete djelove?":["Do you sell the parts?","Вы продаёте запчасти?"],"Ne. Mi smo agregator: pokazujemo ko ima dio i po kojoj cijeni. Kupujete od prodavca.":["No. We’re a comparison site: we show who has the part and how much it costs. You buy from the seller.","Нет, мы агрегатор: показываем, у кого есть деталь и по какой цене. Покупаете вы у продавца."],"Kako da nađem pravi dio?":["How do I find the right part?","Как найти нужную деталь?"],"Upišite broj dijela ili VIN, ili izaberite svoj auto. Najsigurnije je po VIN-u ili po broju sa starog dijela.":["Enter the part number or VIN, or pick your car. The safest way is by VIN or by the number on your old part.","Введите номер детали или VIN либо выберите машину. Надёжнее всего — по VIN или по номеру со старой детали."],"Koliko traje dostava?":["How long does delivery take?","Сколько идёт доставка?"],"Iz Srbije 3–5 radnih dana, iz EU obično 7–10 dana. Kod prodavnica u Crnoj Gori: preuzimanje u prodavnici ili njihova dostava.":["From Serbia 3–5 working days, from the EU usually 7–10 days. Shops in Montenegro: pick up in the shop or use their delivery.","Из Сербии 3–5 рабочих дней, из ЕС обычно 7–10. Черногорские магазины: самовывоз или их доставка."],"Koliko košta sa dostavom i carinom?":["What does it cost with delivery and customs?","Сколько будет стоить с доставкой и пошлиной?"],"Uz svaku ponudu stoji ukupna cijena „do vrata“: dio, dostava, PDV i carina. To je približan obračun i vidite ga prije kupovine.":["Each offer shows a total “to your door”: the part, delivery, VAT and customs. It’s an estimate, and you’ll see it before you buy.","У каждого предложения указана итоговая сумма «до двери»: деталь, доставка, НДС и пошлина. Расчёт примерный, и вы видите его до покупки."],"Kakve djelove imate?":["What parts can I find here?","Какие детали есть?"],"Samo nove djelove: originalne i zamjenske. Polovne ne prodajemo.":["New parts only: original and aftermarket. We don’t sell used parts.","Только новые: оригиналы и аналоги. Б/у не продаём."],"Zašto neke djelove ne dostavljate?":["Why can’t some parts be delivered?","Почему некоторые детали не доставляются?"],"Akumulatore, vazdušne jastuke, sprejeve i drugu opasnu robu ne šaljemo. Njih kupite u prodavnici u Crnoj Gori — takve ponude prikazujemo prve.":["We don’t ship batteries, airbags, aerosols or other dangerous goods. Buy them at a shop in Montenegro; those offers are shown first.","Аккумуляторы, подушки безопасности, аэрозоли и другие опасные грузы мы не отправляем. Их можно купить в магазинах Черногории, такие предложения показываем первыми."],"Šta ako dio ne odgovara ili se pokvari?":["What if the part doesn’t fit or breaks?","Что делать, если деталь не подошла или сломалась?"],"Povrat, zamjenu i garanciju daje prodavac, po svojim uslovima. Uslovi se razlikuju od prodavnice do prodavnice i od dijela do dijela, zato ih pogledajte na sajtu prodavca prije kupovine. Mi pokazujemo ponude, ali ne odgovaramo za dostavu prodavca, povrat i garanciju.":["Returns, exchanges and warranty are handled by the seller under their own terms. These differ between shops and parts, so check them on the seller’s site before you buy. We show the offers, but we are not responsible for the seller’s delivery, returns or warranty.","Возврат, обмен и гарантия — на условиях продавца. Условия у разных магазинов и деталей разные: смотрите их на сайте продавца до покупки. Мы показываем предложения, но не отвечаем за доставку продавца, возврат и гарантию."],"Imam auto-servis ili firmu. Šta mi nudi Parts Panorama?":["I run a garage or a business. How can Parts Panorama help me?","У меня автосервис или компания. Что мне даёт Parts Panorama?"],"Jedna pretraga umjesto obilaska prodavnica: upišete broj ili VIN i odmah vidite cijene i rokove kod desetina prodavnica. Nalog firme: registracija po PIB-u i podaci firme za račune. „Moja garaža“ za auta klijenata: auto unesete jednom i jednim klikom vidite djelove baš za njega. Izabrani djelovi: složite spisak za popravku i uporedite gdje je jeftinije.":["One search instead of calling around: enter a number or VIN and instantly see prices and lead times at dozens of shops. A company account: sign up with your tax number (PIB), with company details for invoices. “My garage” for your customers’ cars: add a car once and see the parts for it in one click. Saved parts: build a list for a repair job and compare where it’s cheaper.","Один поиск вместо обзвона магазинов: вводите номер или VIN и сразу видите цены и сроки у десятков магазинов. Аккаунт компании: регистрация по PIB и реквизиты для счетов. «Мой гараж» для машин клиентов: заносите машину один раз и в один клик видите детали именно под неё. Избранные детали: собираете список под ремонт и сравниваете, где дешевле."],'Izbor po autu je samo pomoć. Prije kupovine uporedite broj sa starim dijelom ili ga provjerite po VIN-u.':['Matching by car is only a guide. Before you buy, check the number against your old part or by VIN.','Подбор по машине — только подсказка. Перед покупкой сверьте номер со старой деталью или по VIN.'],'© 2026 RECIG DOO, Crna Gora':['© 2026 RECIG DOO, Montenegro','© 2026 RECIG DOO, Черногория'],'Uslovi korišćenja':['Terms of use','Условия использования'],'Politika privatnosti':['Privacy policy','Политика конфиденциальности'],'Blog i savjeti':['Blog and tips','Блог и советы'],'Za firme':['For businesses','Для компаний'],'Nalog za servise':['Garage account','Аккаунт для сервисов'],'Saradnja':['Work with us','Сотрудничество'],'Veleprodaja':['Wholesale','Опт'],
'Pišite nam u četu':['Message us in the chat','Напишите нам в чат'],'Podgorica, adresa skladišta':['Podgorica, warehouse address','Подгорица, адрес склада'],'Pon–Pet 8–17, Sub 9–14':['Mon–Fri 8–17, Sat 9–14','Пн–Пт 8–17, Сб 9–14'],
'© Parts Panorama d.o.o., Crna Gora · cijene u eurima sa PDV-om · demo, verzija 4':['© Parts Panorama d.o.o., Montenegro · prices in euros, VAT included · mockup, version 4','© Parts Panorama d.o.o., Черногория · цены в евро с НДС · макет, версия 4'],
'Svijetla tema':['Light theme','Светлая тема'],'Tamna tema':['Dark theme','Тёмная тема'],'Početna':['Home','Главная'],'U korpu':['Add to cart','В корзину'],'Original':['Genuine','Оригинал'],'Zamjenski':['Aftermarket','Аналог'],'Detalji':['Details','Подробнее'],
'Brizgaljka':['Fuel injector','Форсунка'],'Brizgaljka, obnovljena':['Fuel injector, rebuilt','Форсунка восстановленная'],'Dvomaseni zamajac':['Dual-mass flywheel','Двухмассовый маховик'],'Pumpa visokog pritiska':['High-pressure fuel pump','ТНВД'],'Pumpa visokog pritiska, obnovljena':['High-pressure fuel pump, rebuilt','ТНВД восстановленный'],
'Prednji kočioni disk':['Front brake disc','Передний тормозной диск'],'Prednje kočione pločice':['Front brake pads','Передние тормозные колодки'],'Kućište filtera vazduha':['Air filter housing','Корпус воздушного фильтра'],'Originalni broj':['Original part number','Оригинальный номер'],'svi odgovarajući artikli raznih proizvođača':['all matching parts from different brands','все подходящие артикулы разных производителей'],'Kočioni diskovi, prednji (par)':['Front brake discs (pair)','Тормозные диски передние (пара)'],'Kočione pločice, prednje':['Front brake pads','Тормозные колодки передние'],'Filter ulja':['Oil filter','Масляный фильтр'],'Amortizer, prednji':['Front shock absorber','Амортизатор передний'],
'Motor':['Engine','Двигатель'],'Kvačilo i mjenjač':['Clutch and gearbox','Сцепление и КПП'],'Kočioni sistem':['Brakes','Тормозная система'],'Filteri':['Filters','Фильтры'],'Vješanje i amortizeri':['Suspension and shocks','Подвеска и амортизаторы'],
'Dobavljač 1 · Beograd':['Supplier 1 · Belgrade','Поставщик 1 · Белград'],'Dobavljač 2 · Novi Sad':['Supplier 2 · Novi Sad','Поставщик 2 · Нови-Сад'],'Dobavljač 3 · Niš':['Supplier 3 · Niš','Поставщик 3 · Ниш'],
'Partner u Njemačkoj (EU)':['Partner in Germany (EU)','Партнёр в Германии (ЕС)'],'Partner u Italiji (EU)':['Partner in Italy (EU)','Партнёр в Италии (ЕС)'],'Partner u Danskoj (EU)':['Partner in Denmark (EU)','Партнёр в Дании (ЕС)'],'Partner u Poljskoj (EU)':['Partner in Poland (EU)','Партнёр в Польше (ЕС)'],'Prodavnica u Podgorici':['Shop in Podgorica','Магазин в Подгорице'],'Prodavnica u Nikšiću':['Shop in Nikšić','Магазин в Никшиче'],
'Denso (original Mazda)':['Denso (genuine Mazda)','Denso (оригинал Mazda)'],'Mercedes-Benz (original)':['Mercedes-Benz (genuine)','Mercedes-Benz (оригинал)'],'Bosch (original PSA)':['Bosch (genuine Peugeot-Citroën)','Bosch (оригинал PSA)'],'BMW (original)':['BMW (genuine)','BMW (оригинал)'],'Volkswagen (original)':['Volkswagen (genuine)','Volkswagen (оригинал)'],
'Dio (plaćamo dobavljaču)':['The part (we pay the supplier)','Деталь (платим поставщику)'],'Dostava do Crne Gore':['Shipping to Montenegro','Доставка до Черногории'],'PDV 21% i carina (Crna Gora)':['Montenegro VAT (21%) and import duty','НДС 21% и пошлина (Черногория)'],'Naša usluga':['Our fee','Наша услуга'],'Ukupno':['Total','Итого'],
'Iz Srbije':['From Serbia','Из Сербии'],'Iz EU':['From the EU','Из ЕС'],'U Crnoj Gori':['In Montenegro','В Черногории'],'Kupi ↗':['Buy ↗','Купить ↗'],'Bez naše provizije':['We add nothing to the price','Без нашей наценки'],
'Pomoć':['Help','Помощь'],'Pišite nam':['Contact us','Напишите нам'],'Ime *':['Name *','Имя *'],'E-mail *':['Email *','E-mail *'],'Telefon (nije obavezno)':['Phone (optional)','Телефон (необязательно)'],'Upišite ime.':['Please enter your name.','Укажите имя.'],'Upišite ispravan e-mail da bismo vam odgovorili.':['Please enter a valid email so we can reply.','Укажите правильный e-mail, чтобы мы могли ответить.'],'Telefon nije ispravan. Možete ga i izostaviti.':['The phone number looks wrong. You can also leave it out.','Телефон указан неверно. Можно его не указывать.'],'Privatnost':['Privacy','Конфиденциальность'],'Slažem se da se poruka i kontakt pošalju timu Parts Panorama radi odgovora.':['I agree to my message and contact details being sent to the Parts Panorama team so they can reply.','Я согласен(на) на передачу сообщения и контактов команде Parts Panorama для ответа.'],'Upišite poruku.':['Please type your message.','Напишите сообщение.'],'Označite saglasnost da bismo vam mogli odgovoriti.':['Please tick the consent box so we can reply.','Отметьте согласие, чтобы мы могли ответить.'],'Šaljemo…':['Sending…','Отправляем…'],'Hvala! Poruka je poslata. Odgovorićemo u toku radnog dana.':['Thank you! Your message has been sent. We’ll reply within one working day.','Спасибо! Сообщение отправлено. Ответим в течение рабочего дня.'],'Previše poruka za kratko vrijeme. Pokušajte ponovo za minut.':['Too many messages in a short time. Please try again in a minute.','Слишком много сообщений за короткое время. Попробуйте через минуту.'],'Nije poslato. Pokušajte ponovo ili pišite na info@partspanorama.com.':['Couldn’t send it. Please try again or email info@partspanorama.com.','Не отправлено. Попробуйте ещё раз или напишите на info@partspanorama.com.'],'Pomoć pri izboru dijela':['Help finding the right part','Помощь с выбором детали'],'Zatvori':['Close','Закрыть'],'Vaša poruka':['Your message','Ваше сообщение'],'Pošalji':['Send','Отправить'],'Poruka poslata (demo).':['Message sent (mockup).','Сообщение отправлено (макет).'],
/* AI pomoćnik, 25.12 */'Ako tražite dio, prvo odgovara AI pomoćnik. Ime, e-mail i telefon mu ne šaljemo.':['If you’re looking for a part, our AI assistant replies first. We don’t pass it your name, email or phone.','Если вы ищете деталь, сначала отвечает ИИ-помощник. Имя, e-mail и телефон мы ему не передаём.'],'Odgovara AI pomoćnik i može da pogriješi.':['You’re talking to an AI assistant. It can make mistakes.','Отвечает ИИ-помощник, он может ошибаться.'],'Razgovor':['Conversation','Переписка'],'Vaš odgovor':['Your reply','Ваш ответ'],'Napišite našem timu':['Message our team','Написать команде'],'Novi razgovor':['New conversation','Новый разговор'],'Izbor dijela':['Finding a part','Подбор детали'],'Tražimo…':['Searching…','Ищем…'],'Razgovor je poslat našem timu. Odgovorićemo na vaš e-mail u roku od 24 sata.':['We’ve sent this conversation to our team and will reply to your email within 24 hours.','Переписка отправлена команде. Ответим на вашу почту в течение 24 часов.'],
'Pišite nam ovdje, odgovaramo na crnogorskom, engleskom ili ruskom. Pomažemo da nađete broj dijela, ali za izbor odgovara kupac: ako dio ne odgovara, ne snosimo odgovornost.':['Message us here in English, Montenegrin or Russian. We’re happy to help you find the part number, but the final choice is yours: if the part doesn’t fit, we can’t be held responsible.','Напишите нам здесь: отвечаем на черногорском, английском или русском. Поможем найти номер детали, но выбор делает покупатель: если деталь не подойдёт, мы за это не отвечаем.']});
/* ===== narudžba u modalu (maket) =====
   Model: mi smo agregator, prodavac je uvijek dobavljač. Kupac nam daje nalog da ga registrujemo kod prodavca
   s NJEGOVIM podacima i naručimo na njegovo ime, s dostavom našem logističaru. Plaćanje ide na stranici platnog
   servisa (PaySpot, test), koji dijeli uplatu: dio prodavcu (platilac = kupac), ostatak nama. Novac za dio ne ide preko nas.
   Z.order([{id,q}],{opener,prefill,onDone}) otvara modal. */
const OST=['Provjera','Saglasnost','Podaci','Potvrda','Plaćanje','Potvrđujemo','Gotovo'];
const DLN={pod:'Preuzimanje u Podgorici',bud:'Preuzimanje u Budvi',kur:'Kurirom na adresu'};
const DLK=4;
const sName=p=>String(p.sup).split(' · ')[0];
const rnd=n=>String(Math.floor(Math.random()*9*10**(n-1))+10**(n-1));
const ORET={rs:'Povrat: po uslovima prodavca, 14 dana od prijema. Slanje nazad u Srbiju plaćate vi.',eu:'Povrat: po uslovima prodavca iz EU. Slanje nazad je sporo i skupo.'};
const icLock='<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
let O=null;
function oSums(){const s={part:0,us:0,total:0};for(const l of O.items){s.part+=l.pr.part*l.q;s.us+=((l.pr.total??l.pr.part)-l.pr.part)*l.q;s.total+=(l.pr.total??l.pr.part)*l.q}
  s.dl=O.d.dl==='kur'?DLK:0;s.us=r2(s.us+s.dl);s.total=r2(s.total+s.dl);s.part=r2(s.part);return s}
const oDays=()=>Math.max(...O.items.map(l=>l.p.days))+2;
const oFoc=()=>[...O.el.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea,[tabindex]:not([tabindex="-1"])')].filter(e=>e.offsetParent!==null);
function oItem(l){const p=l.p,x=l.pr,q=l.q;return `<div class="om-it">
 <div class="om-ith"><span class="badge ${p.or?'b-or':'b-zm'}">${p.or?'Original':'Zamjenski'}</span>${srcBadge(p)}<b>${esc(p.name)}</b>${q>1?`<span class="om-q">× ${q}</span>`:''}</div>
 <div class="meta"><span><b>${esc(p.brand)}</b> ${esc(p.art)}</span><span>${esc(p.car)}</span></div>
 <p class="om-sel"><span>Prodavac:</span> <b>${esc(p.sup)}</b></p>
 <table class="brk"><tr><td>Dio (plaćate direktno prodavcu)</td><td>${eur(x.part*q)}</td></tr><tr><td>Dostava do Crne Gore</td><td>${eur(x.ship*q)}</td></tr><tr><td>PDV 21% i carina (Crna Gora)</td><td>${eur(x.vat*q)}</td></tr><tr class="tot"><td>Ukupno</td><td>${eur(x.total*q)}</td></tr></table>
 <p class="om-li">${FX('omEta',p.days)}</p><p class="om-li om-ret">${ORET[p.src]||ORET.rs}</p></div>`}
const fld=(id,lab,v,extra='',hint='')=>`<label for="om-${id}"><span>${lab}</span><input id="om-${id}" value="${esc(v||'')}" aria-describedby="om-${id}-e" ${extra}>${hint?`<small>${hint}</small>`:''}<small class="om-fe" id="om-${id}-e"></small></label>`;
function oBody(st){const s=oSums(),d=O.d,many=O.items.length>1;
  if(st===0)return `<ol class="om-ck" style="margin-bottom:14px"><li class="${O.chk?'is-ok':'is-run'}"><span>${O.chk?'Cijena i dostupnost su upravo potvrđeni kod prodavca.':'Još jednom provjeravamo cijenu i dostupnost kod prodavca…'}</span></li></ol><p class="sr" role="status">${O.chk?T('Cijena i dostupnost su upravo potvrđeni kod prodavca.'):''}</p>${O.items.map(oItem).join('')}<p class="note2">U sljedećem koraku vidite tačan naziv prodavca.</p>`;
  if(st===1)return `<div class="om-box"><small>Tačan naziv prodavca</small>${O.sel.map(x=>`<div class="om-real"><b>${esc(x.name)}</b> <span>(pravi naziv prodavca — demo)</span></div>`).join('')}
   <p class="om-li">Kupoprodajni ugovor za dio sklapate direktno s prodavcem. Mi naručujemo u vaše ime i organizujemo dostavu.</p></div>
   <label class="om-cb"><input type="checkbox" id="om-a1" ${O.a1?'checked':''} aria-describedby="om-err"><span><span>Saglasan/na sam da se moji lični podaci (ime, telefon, e-mail) proslijede prodavcu, logističkom partneru i platnom servisu radi ove narudžbe.</span> <a href="#" data-noop>Politika privatnosti</a></span></label>
   <label class="om-cb"><input type="checkbox" id="om-a2" ${O.a2?'checked':''} aria-describedby="om-err"><span><span>${many?'Ovlašćujem Parts Panorama da u moje ime i sa mojim podacima naruči ove djelove kod prodavca, uz dostavu našem logističkom partneru.':'Ovlašćujem Parts Panorama da u moje ime i sa mojim podacima naruči ovaj dio kod prodavca, uz dostavu našem logističkom partneru.'}</span> <span>${O.sel.length>1?'Prodavci su':'Prodavac je'}</span> ${O.sel.map(x=>`<b>${esc(x.name)}</b>`).join(', ')}<span>, ne Parts Panorama.</span></span></label>
   <p class="om-info"><span aria-hidden="true">ⓘ</span> <span>Naš ugovor o usluzi pokriva samo naručivanje, dostavu i carinjenje.</span></p><p class="om-err" id="om-err" role="alert"></p>`;
  if(st===2)return `<div class="fm">${fld('nm','Ime i prezime',d.nm,'autocomplete="name" required')}${fld('ph','Telefon',d.ph,'type="tel" autocomplete="tel" placeholder="+382" required')}
   ${fld('em','E-mail',d.em,'type="email" autocomplete="email" required')}${fld('vin','VIN (nije obavezno, za provjeru)',d.vin,'maxlength="17" style="text-transform:uppercase" autocomplete="off"','Provjerićemo da li dio odgovara vašem autu prije narudžbe.')}</div>
   <h3 class="grp" style="margin-top:18px">Dostava</h3>
   <div class="opts" role="radiogroup" aria-label="Dostava">
    <label class="opt"><input type="radio" name="om-dl" value="pod" ${d.dl==='pod'?'checked':''}><span><b>Preuzimanje u Podgorici</b><span> · 0 €</span><small>Besplatno, u našem skladištu.</small></span></label>
    <label class="opt"><input type="radio" name="om-dl" value="bud" ${d.dl==='bud'?'checked':''}><span><b>Preuzimanje u Budvi</b><span> · 0 €</span><small>Besplatno, na našem punktu za preuzimanje.</small></span></label>
    <label class="opt"><input type="radio" name="om-dl" value="kur" ${d.dl==='kur'?'checked':''}><span><b>Kurirom na adresu</b><span> · ${eur(DLK)}</span><small>Bilo gdje u Crnoj Gori.</small></span></label></div>
   ${d.dl==='kur'?`<div class="fm" style="margin-top:12px"><label for="om-ct"><span>Grad</span><select id="om-ct" required aria-describedby="om-ct-e"><option value=""></option>${CITY.map(c=>`<option${c===d.ct?' selected':''}>${c}</option>`).join('')}</select><small class="om-fe" id="om-ct-e"></small></label>${fld('ad','Adresa',d.ad,'autocomplete="street-address" required')}</div>`:''}
   <p class="note2">Prodavac šalje dio kuriru, a kurir ga dostavlja vama u Crnoj Gori.</p>`;
  if(st===3)return `<table class="brk om-sum">
    <tr><td>Prodavac</td><td>${O.sel.map(x=>`<b>${esc(x.name)}</b>`).join(', ')}</td></tr>
    <tr><td>Djelovi</td><td>${O.items.map(l=>`<span>${esc(l.p.brand)}</span> ${esc(l.p.art)}${l.q>1?' × '+l.q:''}`).join('<br>')}</td></tr>
    <tr><td>Kupac</td><td>${esc(d.nm)}<br>${esc(d.ph)}<br>${esc(d.em)}</td></tr>
    <tr><td>Dostava</td><td><span>${DLN[d.dl]}</span>${d.dl==='kur'?`<br>${esc(d.ct)}, ${esc(d.ad)}`:''}</td></tr>
    <tr class="tot"><td>Ukupno</td><td>${eur(s.total)}</td></tr></table>
   <h3 class="grp" style="margin-top:18px">Šta se dešava kad kliknete „Naruči i plati“</h3>
   <ol class="om-next"><li>Platni servis samo rezerviše iznos na vašoj kartici. Novac se još ne skida.</li>
    <li>Mi naručujemo dio kod prodavca na vaše ime i dobijamo njegov predračun.</li>
    <li>Platni servis plaća predračun prodavcu, ostatak nama, i tek tada skida novac s kartice.</li>
    <li>Ako prodavac ne potvrdi narudžbu, rezervacija se poništava i novac ostaje vama.</li></ol>`;
  if(st===5)return `<p class="om-info"><span aria-hidden="true">ⓘ</span> <span>Vaša narudžba se potvrđuje. Obično traje nekoliko minuta. Možete zatvoriti prozor: javićemo vam se e-mailom.</span></p>
   <ol class="om-ck" id="om-ck" style="margin-top:14px">
    <li><span>Iznos je rezervisan na kartici</span><small>${eur(s.total)}</small></li>
    <li><span>Naručujemo kod prodavca na vaše ime</span><small>${O.sel.map(x=>`<span>${esc(x.name)}</span>`).join(', ')}</small></li>
    <li><span>Prodavac je izdao predračun br.</span><small>${O.sel.map(x=>x.pd).join(', ')}</small></li>
    <li><span>Platni servis plaća predračun prodavcu</span><small>${eur(s.part)}</small></li>
    <li><span>Ostatak ide Parts Panorama</span><small>${eur(s.us)}</small></li>
    <li><span>Novac je skinut s kartice, šaljemo vam potvrdu</span><small>${esc(d.em)}</small></li></ol>
   <p class="om-info" style="margin-top:14px">Demo: u stvarnosti ovo na sajtu prodavca radi naš robot — naručuje kao gost i preuzima predračun, bez ručnog rada.</p><p class="sr" role="status" id="om-st"></p>`;
  if(st===4)return `<div class="psp" role="group" aria-label="Stranica platnog servisa (demo)">
   <div class="psp-bar">${icLock}<b>PaySpot — test</b><span>stranica platnog servisa</span></div>
   <div class="psp-b"><table class="brk">${O.sel.map(x=>`<tr><td><span>Prodavcu</span> <b>${esc(x.name)}</b> <span>po predračunu (izdaje se nakon rezervacije)</span></td><td>${eur(x.part)}</td></tr>`).join('')}
    <tr><td><span>Parts Panorama za dostavu, carinu i uslugu</span></td><td>${eur(s.us)}</td></tr><tr class="tot"><td>Ukupno</td><td>${eur(s.total)}</td></tr></table>
    <p class="psp-n">Platni servis dijeli uplatu: iznos za dio ide direktno prodavcu, ne preko Parts Panorama.</p>
    <div class="psp-card"><label class="w"><span>Broj kartice</span><input disabled placeholder="4111 1111 1111 1111"></label><label><span>Važi do</span><input disabled placeholder="MM/GG"></label><label><span>CVC</span><input disabled placeholder="123"></label></div>
    <p class="psp-n">Iznos se sada samo rezerviše na kartici. Naplaćuje se tek kad prodavac izda predračun.</p>
    <p class="psp-n">Demo: polja za karticu su samo slika, ništa se ne unosi.</p>
    <label class="om-cb"><input type="checkbox" id="om-a3" aria-describedby="om-err"><span>Prihvatam uslove platnog servisa i rezervaciju iznosa</span></label><p class="om-err" id="om-err" role="alert"></p>
    <button class="btn psp-pay" type="button" id="om-pay"><span>Rezerviši</span> <span>${eur(s.total)}</span></button></div></div>`;
  return `<div class="om-ok"><div class="om-okic" aria-hidden="true">✓</div><h3>Narudžba je potvrđena i plaćena (demo)</h3><p><span>Broj narudžbe:</span> <b>${O.nr}</b></p></div>
   <h3 class="grp">Šta dalje</h3><ol class="om-next"><li>Prodavac šalje dio našem logističkom partneru.</li><li>${FX('omNext',oDays(),d.dl)}</li><li><span>Poruke prodavca (potvrda i račun) stižu na vaš e-mail:</span> <b>${esc(d.em)}</b></li></ol>
   <p class="note2"><b>Povrat: prema uslovima prodavca.</b></p>`}
function oFoot(st){const s=oSums(),tot=`<span class="om-tot"><small>Ukupno</small><b>${eur(s.total)}</b></span>`;
  if(st===0)return `${tot}<button class="ghost" type="button" data-oclose>Odustani</button><button class="btn" type="button" data-onext ${O.chk?'':'disabled'}>Dalje</button>`;
  if(st<3)return `${tot}<button class="ghost" type="button" data-oback>Nazad</button><button class="btn" type="button" data-onext>Dalje</button>`;
  if(st===3)return `${tot}<button class="ghost" type="button" data-oback>Nazad</button><button class="btn" type="button" data-onext>Naruči i plati</button>`;
  if(st===4)return tot;
  if(st===5)return `${tot}<button class="btn" type="button" data-onext ${O.simDone?'':'disabled'}>Dalje</button>`;
  return `<button class="btn" type="button" data-oclose>Zatvori</button>`}
function oRender(){const st=O.st,el=O.el;
  el.querySelector('#om-t').textContent=OST[st];
  el.querySelector('#om-k').innerHTML=FX('omStep',st+1,OST.length);
  el.querySelector('.om-bar i').style.width=(st/(OST.length-1)*100)+'%';
  el.querySelector('.om-pg ol').innerHTML=OST.map((t,i)=>`<li class="${i<st?'is-done':i===st?'is-cur':''}"${i===st?' aria-current="step"':''}><b>${i<st?'✓':i+1}</b><span>${t}</span></li>`).join('');
  el.querySelector('#om-b').innerHTML=oBody(st);el.querySelector('#om-f').innerHTML=oFoot(st);
  el.querySelector('#om-b').scrollTop=0;
  tr(el);trX(el);
  if(st===0&&!O.chk)O.tm.push(setTimeout(()=>{if(!O)return;O.chk=1;if(O.st===0)oRender()},1300));
  if(st===5&&!O.simDone)oSim();else if(st===5)el.querySelectorAll('#om-ck li').forEach(li=>li.className='is-ok');
  (st===2?el.querySelector('#om-nm'):el.querySelector('#om-t')).focus()}
function oSim(){const li=[...O.el.querySelectorAll('#om-ck li')];li.forEach(x=>x.className='is-wait');let i=0;
  const go=()=>{if(i>0)li[i-1].className='is-ok';if(i===li.length){O.simDone=1;const b=O.el.querySelector('[data-onext]');b.disabled=false;O.el.querySelector('#om-st').textContent=T('Narudžba je potvrđena i plaćena.');b.focus();return}
    li[i].className='is-run';i++;O.tm.push(setTimeout(go,900))};go()}
function oSave(){const v=id=>{const e=O.el.querySelector('#om-'+id);return e?e.value.trim():undefined};for(const k of ['nm','ph','em','vin','ct','ad']){const x=v(k);if(x!==undefined)O.d[k]=x}
  const a1=O.el.querySelector('#om-a1'),a2=O.el.querySelector('#om-a2');if(a1){O.a1=a1.checked;O.a2=a2.checked}}
function oErr(id,msg){const i=O.el.querySelector('#om-'+id),e=O.el.querySelector('#om-'+id+'-e');i.setAttribute('aria-invalid',!!msg);e.textContent=msg?T(msg):'';return msg?i:null}
function oValid(){oSave();const d=O.d,st=O.st;
  if(st===1){if(O.a1&&O.a2)return true;O.el.querySelector('#om-err').textContent=T('Označite obje saglasnosti da biste nastavili.');O.el.querySelector(O.a1?'#om-a2':'#om-a1').focus();return false}
  if(st===2){const dig=d.ph.replace(/\D/g,'').length;
    const bad=[oErr('nm',d.nm.length<2?'Upišite ime i prezime.':''),oErr('ph',!/^\+?[0-9 ()\/-]+$/.test(d.ph)||dig<8||dig>15?'Upišite ispravan broj telefona, npr. +382 67 123 456.':''),
      oErr('em',/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.em)?'':'Upišite ispravan e-mail.'),oErr('vin',d.vin&&!isVin(d.vin)?'VIN ima 17 znakova: slova i brojevi, bez I, O i Q.':''),
      d.dl==='kur'?oErr('ct',d.ct?'':'Izaberite grad.'):null,d.dl==='kur'?oErr('ad',d.ad.length<3?'Upišite adresu.':''):null].filter(Boolean);
    if(bad.length){bad[0].focus();return false}d.vin=norm(d.vin)}
  return true}
function oGo(st){O.st=st;oRender()}
function oClose(){if(!O)return;const o=O;O=null;o.tm.forEach(clearTimeout);document.removeEventListener('keydown',oKey,true);o.el.remove();
  for(const e of o.inert)e.inert=false;document.documentElement.style.overflow=o.ov;
  if(o.st===6&&o.onDone)o.onDone(o.nr);else if(o.opener&&o.opener.isConnected)o.opener.focus()}
function oKey(e){if(!O)return;if(e.key==='Escape'){e.preventDefault();e.stopPropagation();oClose();return}
  if(e.key==='Tab'){const f=oFoc();if(!f.length)return;const a=f[0],z=f[f.length-1];
    if(e.shiftKey&&(document.activeElement===a||!O.el.contains(document.activeElement))){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}}
const CITY=['Podgorica','Nikšić','Bar','Budva','Herceg Novi','Kotor','Tivat','Ulcinj','Cetinje','Bijelo Polje','Pljevlja','Berane','Danilovgrad','Rožaje'];
function order(list,opt={}){if(O)oClose();
  const items=list.map(l=>({p:byId(l.id),q:l.q||1})).filter(l=>l.p&&l.p.src!=='me').map(l=>({...l,pr:price(l.p)}));if(!items.length)return;
  const sel=new Map();for(const l of items){const n=sName(l.p);if(!sel.has(n))sel.set(n,{name:n,part:0,pd:'PD-'+rnd(6)});sel.get(n).part=r2(sel.get(n).part+l.pr.part*l.q)}
  const pre=opt.prefill||{};
  O={items,sel:[...sel.values()],st:0,tm:[],opener:opt.opener||document.activeElement,onDone:opt.onDone,a1:false,a2:false,simDone:0,chk:0,
    d:{nm:pre.nm||'',ph:pre.ph||'',em:pre.em||'',vin:pre.vin||'',dl:['kur','bud'].includes(pre.dl)?pre.dl:'pod',ct:pre.ct||'',ad:pre.ad||''},
    nr:'ZD-'+new Date().toISOString().slice(2,10).replace(/-/g,'')+'-'+rnd(3),ov:document.documentElement.style.overflow};
  document.body.insertAdjacentHTML('beforeend',`<div class="om" id="om"><div class="om-bg" data-oclose></div>
  <div class="om-d" role="dialog" aria-modal="true" aria-labelledby="om-t" aria-describedby="om-mock">
   <div class="om-h"><div><small class="om-k" id="om-k"></small><h2 id="om-t" tabindex="-1"></h2></div><button type="button" class="chatx" data-oclose aria-label="Zatvori">×</button></div>
   <p class="om-mock" id="om-mock">Demo — ništa se ne šalje niti naplaćuje</p>
   <div class="om-pg" role="group" aria-label="Koraci narudžbe"><div class="om-bar"><i></i></div><ol></ol></div>
   <div class="om-b" id="om-b"></div><div class="om-f" id="om-f"></div></div></div>`);
  O.el=document.getElementById('om');
  O.inert=[...document.body.children].filter(e=>e!==O.el&&!e.inert);for(const e of O.inert)e.inert=true;
  document.documentElement.style.overflow='hidden';
  document.addEventListener('keydown',oKey,true);
  O.el.addEventListener('click',e=>{const t=e.target;
    if(t.closest('[data-noop]')){e.preventDefault();return}
    if(t.closest('[data-oclose]')){oClose();return}
    if(t.closest('[data-oback]')){oSave();oGo(O.st-1);return}
    if(t.closest('[data-onext]')){if(oValid())oGo(O.st+1);return}
    if(t.closest('#om-pay')){const a=O.el.querySelector('#om-a3');if(!a.checked){O.el.querySelector('#om-err').textContent=T('Označite saglasnost za plaćanje.');a.focus();return}
      const b=t.closest('#om-pay');b.disabled=true;b.textContent=T('Rezervišemo iznos…');O.tm.push(setTimeout(()=>oGo(5),900))}});
  O.el.addEventListener('change',e=>{if(e.target.name==='om-dl'){oSave();O.d.dl=e.target.value;const y=O.el.querySelector('#om-b').scrollTop;oRender();O.el.querySelector('#om-b').scrollTop=y;O.el.querySelector(`input[name=om-dl][value=${O.d.dl}]`).focus()}
    if(e.target.type==='checkbox'){const er=O.el.querySelector('#om-err');if(er)er.textContent=''}});
  oRender()}
Object.assign(X,{
 omStep:{me:(a,b)=>`Korak ${a} od ${b}`,en:(a,b)=>`Step ${a} of ${b}`,ru:(a,b)=>`Шаг ${a} из ${b}`},
 omEta:{me:d=>`Rok: oko ${d} dana do Crne Gore, zatim 1–2 dana do vas.`,en:d=>`Timing: about ${d} days to reach Montenegro, then 1–2 days to you.`,ru:d=>`Срок: около ${d} дн. до Черногории, затем 1–2 дня до вас.`},
 omNext:{me:(d,k)=>k==='kur'?`Mi dio carinimo i kurir vam ga donosi na adresu, ukupno za oko ${d} dana.`:`Mi dio carinimo i on vas čeka ${k==='bud'?'u našem punktu u Budvi':'na našem skladištu u Podgorici'}, ukupno za oko ${d} dana.`,
  en:(d,k)=>k==='kur'?`We clear it through customs and a courier brings it to your door, in about ${d} days in total.`:`We clear it through customs and it waits for you ${k==='bud'?'at our pickup point in Budva':'at our warehouse in Podgorica'}, in about ${d} days in total.`,
  ru:(d,k)=>k==='kur'?`Мы растаможиваем деталь, и курьер привозит её на ваш адрес, всего примерно за ${d} дн.`:`Мы растаможиваем деталь, и она ждёт вас ${k==='bud'?'в нашем пункте выдачи в Будве':'на нашем складе в Подгорице'}, всего примерно за ${d} дн.`}});
Object.assign(D,{
'Provjera':['Check','Проверка'],'Potvrda':['Confirm','Подтверждение'],'Potvrđujemo':['Confirming','Подтверждаем'],
'Još jednom provjeravamo cijenu i dostupnost kod prodavca…':['Checking the price and stock with the seller one more time…','Ещё раз проверяем цену и наличие у продавца…'],
'Cijena i dostupnost su upravo potvrđeni kod prodavca.':['The seller has just confirmed the price and that the part is in stock.','Продавец только что подтвердил цену и наличие.'],
'Ovlašćujem Parts Panorama da u moje ime i sa mojim podacima naruči ovaj dio kod prodavca, uz dostavu našem logističkom partneru.':['I give Parts Panorama permission to order this part from the seller in my name, using my details, and have it sent to its delivery partner.','Поручаю Parts Panorama от моего имени и с моими данными заказать эту деталь у продавца с доставкой его логисту.'],
'Ovlašćujem Parts Panorama da u moje ime i sa mojim podacima naruči ove djelove kod prodavca, uz dostavu našem logističkom partneru.':['I give Parts Panorama permission to order these parts from the sellers in my name, using my details, and have them sent to its delivery partner.','Поручаю Parts Panorama от моего имени и с моими данными заказать эти детали у продавцов с доставкой его логисту.'],
'Preuzimanje u Budvi':['Pick up in Budva','Самовывоз в Будве'],'Besplatno, na našem punktu za preuzimanje.':['Free, from our pickup point.','Бесплатно, в нашем пункте выдачи.'],
'Prodavac':['Seller','Продавец'],'Djelovi':['Parts','Детали'],'Kupac':['Buyer','Покупатель'],
'Šta se dešava kad kliknete „Naruči i plati“':['What happens when you click “Order and pay”','Что будет, когда вы нажмёте «Заказать и оплатить»'],
'Platni servis samo rezerviše iznos na vašoj kartici. Novac se još ne skida.':['The payment service only puts a hold on the amount on your card. No money is taken yet.','Платёжный сервис только замораживает сумму на карте. Деньги пока не списываются.'],
'Mi naručujemo dio kod prodavca na vaše ime i dobijamo njegov predračun.':['We order the part from the seller in your name and get their invoice.','Мы заказываем деталь у продавца на ваше имя и получаем его счёт.'],
'Platni servis plaća predračun prodavcu, ostatak nama, i tek tada skida novac s kartice.':['The payment service pays the seller’s invoice, pays us the rest, and only then takes the money from your card.','Платёжный сервис оплачивает счёт продавца, остаток переводит нам и только тогда списывает деньги с карты.'],
'Ako prodavac ne potvrdi narudžbu, rezervacija se poništava i novac ostaje vama.':['If the seller doesn’t confirm the order, the hold is released and you keep your money.','Если продавец не подтвердит заказ, заморозка снимается и деньги остаются у вас.'],
'Naruči i plati':['Order and pay','Заказать и оплатить'],
'Vaša narudžba se potvrđuje. Obično traje nekoliko minuta. Možete zatvoriti prozor: javićemo vam se e-mailom.':['We’re confirming your order. This usually takes a few minutes. You can close this window, and we’ll email you.','Ваш заказ подтверждается. Обычно это занимает несколько минут. Окно можно закрыть: мы напишем вам на почту.'],
'Iznos je rezervisan na kartici':['The amount is on hold on your card','Сумма заморожена на карте'],
'Naručujemo kod prodavca na vaše ime':['Ordering from the seller in your name','Заказываем у продавца на ваше имя'],
'Platni servis plaća predračun prodavcu':['The payment service pays the seller’s invoice','Платёжный сервис оплачивает счёт продавца'],
'Ostatak ide Parts Panorama':['The rest goes to Parts Panorama','Остаток уходит Parts Panorama'],
'Novac je skinut s kartice, šaljemo vam potvrdu':['Your card is charged and we send you a confirmation','Деньги списаны с карты, отправляем вам подтверждение'],
'Demo: u stvarnosti ovo na sajtu prodavca radi naš robot — naručuje kao gost i preuzima predračun, bez ručnog rada.':['Mockup: on the live site our robot does this on the seller’s website. It orders as a guest and downloads the invoice, all automatically.','Макет. На самом деле это делает наш робот на сайте продавца: оформляет заказ как гость и скачивает счёт, без ручной работы.'],
'po predračunu (izdaje se nakon rezervacije)':['by invoice (issued after the hold)','по счёту (выставляется после заморозки)'],
'Iznos se sada samo rezerviše na kartici. Naplaćuje se tek kad prodavac izda predračun.':['Right now the amount is only put on hold. You’re charged once the seller issues the invoice.','Сейчас сумма только замораживается. Списание будет, когда продавец выставит счёт.'],
'Prihvatam uslove platnog servisa i rezervaciju iznosa':['I accept the payment service terms and the hold on my card','Принимаю условия платёжного сервиса и заморозку суммы'],
'Rezerviši':['Put on hold','Заморозить'],'Rezervišemo iznos…':['Putting the amount on hold…','Замораживаем сумму…'],
'Narudžba je potvrđena i plaćena (demo)':['Your order is confirmed and paid (mockup)','Заказ подтверждён и оплачен (макет)'],
'Narudžba je potvrđena i plaćena.':['Your order is confirmed and paid.','Заказ подтверждён и оплачен.'],
'Pregled':['Review','Проверка'],'Saglasnost':['Consent','Согласие'],'Podaci':['Your details','Ваши данные'],'Narudžba kod prodavca':['Ordering from the seller','Заказ у продавца'],'Plaćanje':['Payment','Оплата'],'Gotovo':['Done','Готово'],
'Koraci narudžbe':['Order steps','Шаги заказа'],'Demo — ništa se ne šalje niti naplaćuje':['Mockup: nothing is sent and no money is taken','Макет: ничего не отправляется и не списывается'],
'Prodavac:':['Seller:','Продавец:'],'U sljedećem koraku vidite tačan naziv prodavca.':['You’ll see the seller’s full name on the next step.','На следующем шаге вы увидите точное название продавца.'],
'Dio (plaćate direktno prodavcu)':['The part (you pay the seller directly)','Деталь (платите напрямую продавцу)'],
[ORET.rs]:["Returns: under the seller's terms, within 14 days of delivery. You pay to send it back to Serbia.",'Возврат: по условиям продавца, 14 дней с получения. Обратную отправку в Сербию оплачиваете вы.'],
[ORET.eu]:["Returns: under the EU seller's terms. Sending a part back is slow and expensive.",'Возврат: по условиям продавца из ЕС. Обратная отправка медленная и дорогая.'],
'Dobavljač 1':['Supplier 1','Поставщик 1'],'Dobavljač 2':['Supplier 2','Поставщик 2'],'Dobavljač 3':['Supplier 3','Поставщик 3'],
'Tačan naziv prodavca':['Seller’s full name','Точное название продавца'],'(pravi naziv prodavca — demo)':['(the real seller name goes here, mockup)','(здесь будет настоящее название продавца, макет)'],
'Kupoprodajni ugovor za dio sklapate direktno s prodavcem. Mi naručujemo u vaše ime i organizujemo dostavu.':['You buy the part directly from the seller. We place the order in your name and arrange the delivery.','Договор купли-продажи детали вы заключаете напрямую с продавцом. Мы заказываем от вашего имени и организуем доставку.'],
'Saglasan/na sam da se moji lični podaci (ime, telefon, e-mail) proslijede prodavcu, logističkom partneru i platnom servisu radi ove narudžbe.':['I agree that my personal details (name, phone and email) can be shared with the seller, the delivery company and the payment service for this order.','Согласен(на), чтобы мои личные данные (имя, телефон, эл. почта) были переданы продавцу, логисту и платёжному сервису для этого заказа.'],
'Ovlašćujem Parts Panorama da u moje ime otvori nalog kod prodavca sa mojim podacima i naruči ovaj dio uz dostavu našem logističkom partneru.':['I give Parts Panorama permission to set up an account with the seller in my name, using my details, and to order this part to be sent to its delivery partner.','Поручаю Parts Panorama открыть на моё имя аккаунт у продавца с моими данными и заказать эту деталь с доставкой его логистическому партнёру.'],
'Ovlašćujem Parts Panorama da u moje ime otvori nalog kod prodavca sa mojim podacima i naruči ove djelove uz dostavu našem logističkom partneru.':['I give Parts Panorama permission to set up an account with the sellers in my name, using my details, and to order these parts to be sent to its delivery partner.','Поручаю Parts Panorama открыть на моё имя аккаунт у продавцов с моими данными и заказать эти детали с доставкой его логистическому партнёру.'],
'Prodavac je':['The seller is','Продавец —'],'Prodavci su':['The sellers are','Продавцы —'],', ne Parts Panorama.':[', not Parts Panorama.',', а не Parts Panorama.'],
'Naš ugovor o usluzi pokriva samo naručivanje, dostavu i carinjenje.':['Our service agreement only covers placing the order, delivery and customs.','Наш договор с вами покрывает только заказ, доставку и растаможку.'],
'Označite obje saglasnosti da biste nastavili.':['Please tick both boxes to continue.','Отметьте оба согласия, чтобы продолжить.'],
'Ime i prezime':['Full name','Имя и фамилия'],'Telefon':['Phone','Телефон'],'E-mail':['Email','Эл. почта'],'VIN (nije obavezno, za provjeru)':['VIN (optional, so we can check the fit)','VIN (необязательно, для проверки)'],
'Provjerićemo da li dio odgovara vašem autu prije narudžbe.':['We check that the part fits your car before we order it.','Перед заказом проверим, подходит ли деталь к вашей машине.'],
'Dostava':['Delivery','Доставка'],'Preuzimanje u Podgorici':['Pick up in Podgorica','Самовывоз в Подгорице'],'Besplatno, u našem skladištu.':['Free, from our warehouse.','Бесплатно, с нашего склада.'],'Kurirom na adresu':['Courier to your door','Курьером на адрес'],'Bilo gdje u Crnoj Gori.':['Anywhere in Montenegro.','По всей Черногории.'],'Grad':['Town','Город'],'Adresa':['Address','Адрес'],
'Prodavac šalje dio kuriru, a kurir ga dostavlja vama u Crnoj Gori.':['The seller hands the part to a courier, who delivers it to you in Montenegro.','Продавец отправляет деталь нашему логисту, а мы доставляем её вам в Черногории.'],
'Upišite ime i prezime.':['Please enter your full name.','Укажите имя и фамилию.'],'Upišite ispravan broj telefona, npr. +382 67 123 456.':['Please enter a valid phone number, for example +382 67 123 456.','Укажите правильный номер телефона, например +382 67 123 456.'],
'Upišite ispravan e-mail.':['Please enter a valid email address.','Укажите правильный адрес почты.'],'VIN ima 17 znakova: slova i brojevi, bez I, O i Q.':['A VIN has 17 letters and numbers, and never uses I, O or Q.','VIN состоит из 17 букв и цифр, без I, O и Q.'],
'Izaberite grad.':['Please choose a town.','Выберите город.'],'Upišite adresu.':['Please enter your address.','Укажите адрес.'],
'Otvaramo nalog kod prodavca na vaše ime…':['Setting up your account with the seller…','Открываем аккаунт у продавца на ваше имя…'],'Šaljemo narudžbu…':['Sending the order…','Отправляем заказ…'],
'Prodavac je izdao predračun br.':['The seller has sent invoice no.','Продавец выставил счёт №'],'Prodavac je izdao predračun. Možete platiti.':['The seller has sent the invoice. You can pay now.','Продавец выставил счёт. Можно оплатить.'],
'Demo: u stvarnosti ovo radimo mi po vašem ovlašćenju, a kasnije će ići automatski preko API-ja prodavca.':['Mockup: on the live site our team does this with your permission. Later it’ll happen automatically through the seller’s system.','Макет. На самом деле это делаем мы по вашему поручению, позже — автоматически через API продавца.'],
'Dalje':['Next','Далее'],'Nazad':['Back','Назад'],'Odustani':['Cancel','Отмена'],'Na plaćanje':['Go to payment','К оплате'],
'stranica platnog servisa':['payment service page','страница платёжного сервиса'],'Stranica platnog servisa (demo)':['Payment service page (mockup)','Страница платёжного сервиса (макет)'],
'Prodavcu':['To the seller','Продавцу'],'za predračun br.':['for invoice no.','по счёту №'],'Parts Panorama za dostavu, carinu i uslugu':['Parts Panorama for delivery, customs and service','Parts Panorama за доставку, растаможку и услугу'],
'Platni servis dijeli uplatu: iznos za dio ide direktno prodavcu, ne preko Parts Panorama.':['The payment service splits your payment: the money for the part goes straight to the seller, not through Parts Panorama.','Платёжный сервис разделяет платёж: деньги за деталь идут напрямую продавцу, а не через Parts Panorama.'],
'Broj kartice':['Card number','Номер карты'],'Važi do':['Expiry date','Срок действия'],'MM/GG':['MM/YY','ММ/ГГ'],
'Demo: polja za karticu su samo slika, ništa se ne unosi.':['Mockup: the card fields are just for show, so you can’t type in them.','Макет: поля карты только для вида, ввести ничего нельзя.'],
'Prihvatam uslove platnog servisa i nalog za plaćanje':['I accept the payment service terms and approve this payment','Принимаю условия платёжного сервиса и поручение на оплату'],
'Označite saglasnost za plaćanje.':['Please tick the box to approve the payment.','Отметьте согласие на оплату.'],'Plati':['Pay','Оплатить'],'Obrađujemo plaćanje…':['Processing your payment…','Обрабатываем платёж…'],
'Narudžba je plaćena (demo)':['Your order is paid (mockup)','Заказ оплачен (макет)'],'Broj narudžbe:':['Order number:','Номер заказа:'],'Šta dalje':['What happens next','Что дальше'],
'Prodavac šalje dio našem logističkom partneru.':['The seller sends the part to our delivery partner.','Продавец отправляет деталь нашему логисту.'],
'Poruke prodavca (potvrda i račun) stižu na vaš e-mail:':['Emails from the seller (order confirmation and receipt) will go to:','Письма продавца (подтверждение и счёт) придут на вашу почту:'],
'Povrat: prema uslovima prodavca.':["Returns: under the seller's terms.",'Возврат: по условиям продавца.'],'Dodato u korpu ✓':['Added to cart ✓','Добавлено в корзину ✓']});
Object.assign(D,{
'Naruči kod prodavca ↗':['Order from the seller ↗','Заказать у продавца ↗'],'Platite dostavu i carinu':['Pay for shipping and customs','Оплатить доставку и растаможку'],
'Platite našu uslugu':['Pay for our service','Оплатить нашу услугу'],'Platite dostavu':['Pay for shipping','Оплатить доставку'],
'Potražite ovaj broj kod svih dobavljača':['Search all suppliers for this number','Найти этот номер у всех поставщиков'],
'Potražite ovaj broj i kod ovih prodavaca':['Search these sellers for this number too','Поищите этот номер и у этих продавцов'],
'Ove prodavce ne pretražujemo automatski. Klik otvara njihov sajt, gdje sami vidite da li imaju dio i po kojoj cijeni. Svi šalju u Crnu Goru; PDV 21% i carinjenje plaćate kuriru pri preuzimanju.':['We don’t search these sellers automatically. Click to open their website and see if they have the part and how much it costs. They all ship to Montenegro; you pay 21% VAT and customs clearance to the courier on delivery.','По этим продавцам мы не ищем автоматически. Ссылка откроет их сайт, где вы сами увидите, есть ли деталь и по какой цене. Все они доставляют в Черногорию; НДС 21% и растаможку вы платите курьеру при получении.'],
'Klik vodi na sajt prodavca, pretraga po broju se otvara odmah. Dio naručujete i plaćate kod prodavca. Ako vam treba pomoć,':['Each link opens the seller\u2019s website with a search for this number. You order and pay for the part there. If you need a hand,','Ссылка открывает сайт продавца сразу с поиском по номеру. Деталь заказываете и оплачиваете там. Если нужна помощь,'],
'pišite nam u četu':['message us in the chat','напишите нам в чат'],
'U Crnoj Gori':['In Montenegro','В Черногории'],'Sami šalju u Crnu Goru':['Ship to Montenegro themselves','Сами доставляют в Черногорию'],'Dostava preko nas':['Delivered through us','Доставка через нас'],
'Kupujete direktno u prodavnici.':['You buy straight from the shop.','Покупаете прямо в магазине.'],
'Naručujete kod prodavca sa dostavom na vašu adresu. Carinjenje možemo obaviti mi.':['Order from the seller with delivery to your address. We can take care of customs for you.','Заказываете у продавца с доставкой на свой адрес. Растаможку можем взять на себя.'],
'Prodavac ne šalje u Crnu Goru. Naručite kod njega, a dostavu i carinu platite nama.':['This seller doesn\u2019t ship to Montenegro. Order from them, then pay us for shipping and customs.','Продавец в Черногорию не отправляет. Закажите у него, а доставку и растаможку оплатите нам.'],
'Traži ovaj broj ↗':['Search this number ↗','Искать этот номер ↗'],'Otvori sajt ↗':['Open website ↗','Открыть сайт ↗'],
'Original':['Genuine','Оригинал'],'Novi':['New','Новые'],'Polovni':['Used','Б/у'],'Karoserija':['Body parts','Кузов'],
'Dio ste naručili i platili kod prodavca. Ovdje plaćate nama: dostavu do Crne Gore, carinu, PDV 21% i našu uslugu.':['You\u2019ve ordered and paid for the part with the seller. Here you pay us for shipping to Montenegro, customs and 21% VAT, and our service.','Деталь вы уже заказали и оплатили у продавца. Здесь вы платите нам за доставку до Черногории, растаможку, НДС 21% и нашу услугу.'],
'Prodavac':['Seller','Продавец'],'Broj narudžbe kod prodavca':['Seller’s order number','Номер заказа у продавца'],'Cijena dijela kod prodavca, €':['Seller’s price for the part, €','Цена детали у продавца, €'],
'Veličina paketa':['Parcel size','Размер посылки'],'Ime i telefon':['Name and phone','Имя и телефон'],
'S: do 2 kg (filter, senzor, pločice)':['S: up to 2 kg (filter, sensor, brake pads)','S: до 2 кг (фильтр, датчик, колодки)'],
'M: do 10 kg (pumpa, brizgaljke, set zupčastog kaiša)':['M: up to 10 kg (pump, injectors, timing belt kit)','M: до 10 кг (насос, форсунки, комплект ГРМ)'],
'L: do 30 kg (pumpa visokog pritiska, turbina, anlaser)':['L: up to 30 kg (fuel pump, turbo, starter)','L: до 30 кг (ТНВД, турбина, стартер)'],
'XL: preko 30 kg (mjenjač, motor, zamajac)':['XL: over 30 kg (gearbox, engine, flywheel)','XL: больше 30 кг (коробка, двигатель, маховик)'],
'Plaćate nama':['You pay us','Платите нам'],'Tarife su date kao primjer. Adresu koju ćete navesti prodavcu za dostavu šaljemo vam u četu nakon plaćanja.':['These rates are examples. Once you’ve paid, we’ll message you in the chat with the delivery address to give the seller.','Тарифы для примера. Адрес доставки, который нужно указать у продавца, пришлём в чат после оплаты.'],
'Platite karticom':['Pay by card','Оплатить картой'],'Zatvori':['Close','Закрыть'],'Plaćanje primljeno (demo). Javićemo se u četu.':['Payment received (mockup). We’ll be in touch in the chat.','Оплата получена (макет). Напишем вам в чат.'],
'Dostava do Crne Gore':['Shipping to Montenegro','Доставка до Черногории'],'PDV 21% i carina (Crna Gora)':['21% VAT and import duty (Montenegro)','НДС 21% и пошлина (Черногория)'],'Naša usluga':['Our service','Наша услуга'],'Kupi ↗':['Buy ↗','Купить ↗'],'Bez naše provizije':['No fee from us','Без нашей комиссии']});
/* naslovi kartica, atributi i ostaci koji nisu imali prevod (provjera jezika 10.12) */
Object.assign(D,{
'Jezik':['Language','Язык'],'Količina':['Quantity','Количество'],'Model':['Model','Модель'],'Sve marke':['All makes','Все марки'],'Najtraženije':['Most popular','Популярные'],
'Demo početne stranice':['Car parts from Serbia, the EU and Montenegro (mockup)','Автозапчасти из Сербии, ЕС и Черногории (макет)'],
'Demo: rezultati pretrage':['Search results (mockup)','Результаты поиска (макет)'],'Demo: ponude za dio':['Offers for this part (mockup)','Предложения на деталь (макет)'],
'Demo: korpa i narudžba':['Cart and checkout (mockup)','Корзина и заказ (макет)'],'Demo: uslovi kupovine':['Terms of sale (mockup)','Условия покупки (макет)'],'Demo: katalog po VIN-u':['Find parts by VIN (mockup)','Каталог по VIN (макет)'],
'npr. ND-100144':['e.g. ND-100144','например, ND-100144'],'Marko, +382 6x xxx xxx':['Marko, +382 6x xxx xxx','Марко, +382 6x xxx xxx'],'PaySpot — test':['PaySpot (test)','PaySpot (тест)'],
/* prepravljeni prevodi: RU bez kalki („логист“ = čovjek, ne firma), EN bez „complaints“ */
'Kvačilo i mjenjač':['Clutch and gearbox','Сцепление и коробка передач'],'Povrat i reklamacije':['Returns and faulty parts','Возврат и обмен'],
'Ovlašćujem Parts Panorama da u moje ime i sa mojim podacima naruči ovaj dio kod prodavca, uz dostavu našem logističkom partneru.':['I give Parts Panorama permission to order this part from the seller in my name, using my details, and have it sent to its delivery partner.','Поручаю Parts Panorama заказать эту деталь у продавца от моего имени и на мои данные с доставкой перевозчику Parts Panorama.'],
'Ovlašćujem Parts Panorama da u moje ime i sa mojim podacima naruči ove djelove kod prodavca, uz dostavu našem logističkom partneru.':['I give Parts Panorama permission to order these parts from the sellers in my name, using my details, and have them sent to its delivery partner.','Поручаю Parts Panorama заказать эти детали у продавцов от моего имени и на мои данные с доставкой перевозчику Parts Panorama.'],
'Ovlašćujem Parts Panorama da u moje ime otvori nalog kod prodavca sa mojim podacima i naruči ovaj dio uz dostavu našem logističkom partneru.':['I give Parts Panorama permission to set up an account with the seller in my name, using my details, and to order this part to be sent to its delivery partner.','Поручаю Parts Panorama завести на моё имя аккаунт у продавца с моими данными и заказать эту деталь с доставкой перевозчику Parts Panorama.'],
'Ovlašćujem Parts Panorama da u moje ime otvori nalog kod prodavca sa mojim podacima i naruči ove djelove uz dostavu našem logističkom partneru.':['I give Parts Panorama permission to set up accounts with the sellers in my name, using my details, and to order these parts to be sent to its delivery partner.','Поручаю Parts Panorama завести на моё имя аккаунты у продавцов с моими данными и заказать эти детали с доставкой перевозчику Parts Panorama.'],
'Saglasan/na sam da se moji lični podaci (ime, telefon, e-mail) proslijede prodavcu, logističkom partneru i platnom servisu radi ove narudžbe.':['I agree that my personal details (name, phone and email) can be shared with the seller, the delivery company and the payment service for this order.','Я согласен(на), чтобы мои личные данные (имя, телефон, эл. почта) получили продавец, перевозчик и платёжный сервис для этого заказа.'],
'Prodavac šalje dio kuriru, a kurir ga dostavlja vama u Crnoj Gori.':['The seller hands the part to a courier, who delivers it to you in Montenegro.','Продавец передаёт деталь курьеру, и курьер доставляет её вам в Черногории.'],
'Prodavac šalje dio našem logističkom partneru.':['The seller sends the part to our delivery partner.','Продавец отправляет деталь нашему перевозчику.'],
'Naš ugovor o usluzi pokriva samo naručivanje, dostavu i carinjenje.':['Our service agreement only covers placing the order, delivery and customs.','Наш договор с вами касается только заказа, доставки и растаможки.'],
'Ostatak ide Parts Panorama':['The rest goes to Parts Panorama','Остальное получает Parts Panorama'],
'Platni servis samo rezerviše iznos na vašoj kartici. Novac se još ne skida.':['The payment service only puts a hold on the amount on your card. No money is taken yet.','Платёжный сервис только блокирует сумму на карте. Деньги пока не списываются.'],
'Iznos je rezervisan na kartici':['The amount is on hold on your card','Сумма заблокирована на карте'],'Rezerviši':['Put on hold','Заблокировать сумму'],'Rezervišemo iznos…':['Putting the amount on hold…','Блокируем сумму…'],
'Ako prodavac ne potvrdi narudžbu, rezervacija se poništava i novac ostaje vama.':['If the seller doesn’t confirm the order, the hold is released and you keep your money.','Если продавец не подтвердит заказ, блокировка снимается и деньги остаются у вас.'],
'po predračunu (izdaje se nakon rezervacije)':['by invoice (issued after the hold)','по счёту (выставляется после блокировки суммы)'],
'Iznos se sada samo rezerviše na kartici. Naplaćuje se tek kad prodavac izda predračun.':['Right now the amount is only put on hold. You’re charged once the seller issues the invoice.','Сейчас сумма только блокируется. Списание будет, когда продавец выставит счёт.'],
'Prihvatam uslove platnog servisa i rezervaciju iznosa':['I accept the payment service terms and the hold on my card','Принимаю условия платёжного сервиса и блокировку суммы на карте']});
const SRC_CLS={rs:'b-rs',eu:'b-eu',me:'b-me'},SRC_TXT={rs:'Iz Srbije',eu:'Iz EU',me:'U Crnoj Gori'};
/* prevodi: dostava poštom i ograničenja prevoza (Igor, 11.12) */
Object.assign(D,{
'Dimenzije ili težina ovog dijela prelaze granice pošte (do 30 kg, najduža strana do 1,5 m). Šaljemo ga posebnom pošiljkom (DHL, FedEx ili teretni prevoz). Rok i cijenu dogovorite s našim menadžerom.':['This part is too big or too heavy to go by post (the limit is 30 kg and 1.5 m on the longest side). We’ll send it separately with DHL, FedEx or a freight company. Message our manager to agree on the price and delivery time.','Габариты или вес этой детали превышают почтовые лимиты (до 30 кг, самая длинная сторона — до 1,5 м). Отправим её отдельно: DHL, FedEx или грузовой перевозкой. Срок и стоимость согласуйте с нашим менеджером.'],
'Za ovaj dio postoje ograničenja u prevozu: akumulatori, vazdušni jastuci i zatezači pojaseva ne idu poštom. Javite se našem menadžeru, dogovorićemo prevoz posebno.':['There are shipping restrictions on this part: batteries, airbags and seat belt pretensioners can’t go by post. Message our manager and we’ll arrange delivery separately.','На перевозку этой детали есть ограничения: аккумуляторы, подушки безопасности и пиропатроны ремней почтой не отправляют. Свяжитесь с нашим менеджером, договоримся о доставке отдельно.'],
'⚠ Velik ili težak: dostava posebno, preko menadžera':['⚠ Large or heavy item: separate delivery, arranged with our manager','⚠ Крупная или тяжёлая деталь: доставка отдельно, через менеджера'],
'⚠ Ograničen prevoz: preko menadžera':['⚠ Shipping restrictions: arranged with our manager','⚠ Ограничения на перевозку: через менеджера'],
'S: do 2 kg (filter, senzor, pločice)':['S: up to 2 kg (filter, sensor, brake pads)','S: до 2 кг (фильтр, датчик, колодки)'],
'M: do 10 kg (pumpa, brizgaljke, amortizer, set kaiša)':['M: up to 10 kg (pump, injectors, shock absorber, timing belt kit)','M: до 10 кг (насос, форсунки, амортизатор, комплект ремня)'],
'L: do 30 kg, do 1,5 m (radilica, glava motora, zamajac, turbina)':['L: up to 30 kg and 1.5 m (crankshaft, cylinder head, flywheel, turbo)','L: до 30 кг и 1,5 м (коленвал, головка блока, маховик, турбина)'],
'XL: preko 30 kg ili duže od 1,5 m (motor, mjenjač, branik, vrata)':['XL: over 30 kg or longer than 1.5 m (engine, gearbox, bumper, door)','XL: больше 30 кг или длиннее 1,5 м (двигатель, коробка, бампер, дверь)'],
'EMS pošta: 2–4 dana':['Express post (EMS): 2–4 days','Почта EMS: 2–4 дня'],
'Obični poštanski paket: 5–10 dana':['Standard parcel post: 5–10 days','Обычная посылка почтой: 5–10 дней'],
'Dostava':['Delivery','Доставка'],
'Carinjenje i carina (Crna Gora)':['Customs clearance and duty (Montenegro)','Растаможка и пошлина (Черногория)'],
'PDV 21% (Crna Gora)':['21% VAT (Montenegro)','НДС 21% (Черногория)'],

'Pišite menadžeru u četu':['Message our manager','Написать менеджеру в чат'],
'Tarife Pošte Srbije i Pošte Crne Gore (decembar 2026), carina je procjena. Adresu koju ćete navesti prodavcu za dostavu šaljemo vam u četu nakon plaćanja.':['Prices are from Serbian Post and Montenegro Post (December 2026); the duty is an estimate. After you pay, we’ll send you the delivery address for the seller in the chat.','Тарифы Почты Сербии и Почты Черногории (декабрь 2026), пошлина ориентировочная. Адрес доставки для продавца пришлём вам в чат после оплаты.'],
'Tarife za EU su za sada samo primjer. Adresu koju ćete navesti prodavcu za dostavu šaljemo vam u četu nakon plaćanja.':['EU prices are just an example for now. After you pay, we’ll send you the delivery address for the seller in the chat.','Тарифы для ЕС пока примерные. Адрес доставки для продавца пришлём вам в чат после оплаты.'],
'Tarife Pošte Srbije i Pošte Crne Gore (decembar 2026), carina je procjena. Plaćanje karticom preko banke (terminal se još povezuje).':['Prices are from Serbian Post and Montenegro Post (December 2026); the duty is an estimate. You pay by card through the bank (the payment terminal is still being connected).','Тарифы Почты Сербии и Почты Черногории (декабрь 2026), пошлина ориентировочная. Оплата картой через банк (терминал ещё подключается).'],
'Tarife za EU su za sada samo primjer. Plaćanje karticom preko banke (terminal se još povezuje).':['EU prices are just an example for now. You pay by card through the bank (the payment terminal is still being connected).','Тарифы для ЕС пока примерные. Оплата картой через банк (терминал ещё подключается).'],
'Iz Srbije poštom: 1–3 sedmice sa carinjenjem':['From Serbia by post: 1–3 weeks including customs','Из Сербии почтой: 1–3 недели с растаможкой'],'5–10 dana + carinjenje':['5–10 days + customs clearance','5–10 дней + растаможка'],'2–4 dana + carinjenje':['2–4 days + customs clearance','2–4 дня + растаможка'],'Pošta dostavlja dio u navedenom roku. Carinjenje u Crnoj Gori obično traje od 1 dana do 2 sedmice: kad vas pošta pozove, ponesite saobraćajnu dozvolu vozila (fotografiju ili kopiju).':['The post office delivers within the number of days shown. Customs clearance in Montenegro then usually takes anywhere from a day to two weeks. When the post office contacts you, have your car\u2019s registration document ready (a photo or a copy).','Почтой деталь идёт указанное число дней. Растаможка в Черногории обычно занимает от 1 дня до 2 недель. Когда почта с вами свяжется, возьмите с собой техпаспорт машины (фото или копию).'],'EMS pošta':['Express post (EMS)','Почта EMS'],'Obični poštanski paket':['Standard parcel post','Обычная посылка'],'2–4 dana':['2–4 days','2–4 дня'],'5–10 dana':['5–10 days','5–10 дней'],
'Dostava poštom iz Srbije':['Delivery by post from Serbia','Доставка почтой из Сербии'],
'Cijenu dostave iz EU do Crne Gore još utvrđujemo. Pišite menadžeru u četu, izračunaćemo je za vaš dio.':['We\u2019re still working out delivery prices from the EU to Montenegro. Message our manager and we\u2019ll work out the cost for your part.','Стоимость доставки из ЕС в Черногорию мы ещё уточняем. Напишите менеджеру в чат — рассчитаем её для вашей детали.'],
'dostava i carina do Crne Gore: —':['delivery and customs to Montenegro: —','доставка и растаможка до Черногории: —'],
'Pretraga u toku…':['Searching…','Идёт поиск…'],'Sačuvaj':['Save','В избранное'],'Sačuvano':['Saved','В избранном'],'dostava po Srbiji besplatna':['free delivery within Serbia','бесплатная доставка по Сербии'],'dostava po Srbiji':['delivery within Serbia','доставка по Сербии'],'Kod prodavaca koje pretražujemo ovaj broj nije pronađen. Pokušajte da ga upišete na drugi način ili nam pišite u čet: potražićemo ga za vas.':['None of the sellers we search have this number. Try writing it a different way, or message us in the chat and we\u2019ll look for it for you.','У продавцов, которых мы проверяем, этот номер не найден. Попробуйте написать номер иначе или напишите нам в чат — поищем сами.'],'Provizija banke za plaćanje karticom (4,5%)':['Card payment fee charged by the bank (4.5%)','Комиссия банка за оплату картой (4,5%)'],'Tražimo vaš dio kod prodavaca. Ponude se pojavljuju ispod čim ih nađemo.':['We\u2019re looking for your part at the sellers. Offers show up below as soon as we find them.','Ищем вашу деталь у продавцов. Предложения появятся ниже, как только мы их найдём.'],
'Provjeravamo prodavce jednog po jednog i skupljamo najbolje ponude za vas. Nove ponude se pojavljuju odmah ispod.':['We\u2019re checking the sellers one by one and pulling together the best offers for you. New offers show up right below as we find them.','Проверяем продавцов одного за другим и собираем для вас лучшие предложения. Новые предложения сразу появляются ниже.'],
'Povezujemo se s prodavcima…':['Connecting to the sellers…','Подключаемся к продавцам…'],
'dio kod prodavca':['part from the seller','деталь у продавца'],
'dostava i carina po dogovoru s menadžerom':['delivery and customs agreed with our manager','доставка и растаможка — по договорённости с менеджером']});
/* poruka kad server kataloga ne odgovara ni poslije ponavljanja (ZNET.downHtml u catalog.js), Igor/Claude 11.12 */
Object.assign(D,{
'Katalog je trenutno zauzet. Pokušajte ponovo za minut.':['The catalogue is busy right now. Please try again in a minute.','Каталог сейчас перегружен. Попробуйте ещё раз через минуту.'],
'Pokušaj ponovo':['Try again','Попробовать ещё раз'],'Pitajte nas u četu':['Ask us in the chat','Спросите нас в чате']
});
/* Moja garaža: nalog, prijava, registracija, otisak prsta / Face ID, firma po PIB-u, auta (garaza.html), Igor/Claude 12.12.
   EN napisan za običnog čitaoca (ne prevod riječ po riječ), RU — po-ruski. */
Object.assign(D,{
'Moj nalog':['My account','Мой аккаунт'],'Učitavanje…':['Loading…','Загрузка…'],'Napravi nalog':['Create account','Создать аккаунт'],
'E-mail ili telefon':['Email or phone number','E-mail или телефон'],'Lozinka':['Password','Пароль'],'Ponovite lozinku':['Confirm password','Повторите пароль'],
'Prijavi se':['Sign in','Войти'],'Prijavite se':['Sign in','Войдите'],'Prijava otiskom prsta / Face ID':['Sign in with fingerprint / Face ID','Войти по отпечатку / Face ID'],
'Zaboravili ste lozinku?':['Forgot your password?','Забыли пароль?'],'ili':['or','или'],'ili popunite formu':['or fill in the form','или заполните форму'],'Prijava preko Google-a nije uspjela. Pokušajte ponovo ili se prijavite lozinkom.':['Google sign-in failed. Try again or sign in with your password.','Вход через Google не удался. Попробуйте ещё раз или войдите по паролю.'],
'Za sada lozinku mijenjamo ručno. Pišite nam u čet ili na e-mail i navedite e-mail ili telefon naloga. Odgovaramo u toku dana.':['For now we reset passwords by hand. Message us in the chat or by email and tell us the email or phone number on your account. We’ll get back to you the same day.','Пока пароль меняем вручную. Напишите нам в чат или на e-mail и укажите e-mail или телефон аккаунта. Ответим в течение дня.'],
'Otvori čet':['Open chat','Открыть чат'],'Nemate nalog?':['Don’t have an account?','Нет аккаунта?'],'Napravite nalog':['Create one','Создайте аккаунт'],'Već imate nalog?':['Already have an account?','Уже есть аккаунт?'],
'Vrsta naloga':['Account type','Тип аккаунта'],'Fizičko lice':['Personal','Частное лицо'],'Firma ili auto servis':['Business or garage','Компания или автосервис'],
'Firma':['Business','Компания'],'PIB':['Tax number (PIB)','ПИБ (налоговый номер)'],'Crna Gora: 8 cifara · Srbija: 9 cifara':['Montenegro: 8 digits · Serbia: 9 digits','Черногория: 8 цифр · Сербия: 9 цифр'],
'Naziv firme':['Business name','Название компании'],'Upišite naziv: pokazaćemo firme koje odgovaraju.':['Start typing the name and we’ll show matching businesses.','Начните вводить название: покажем подходящие компании.'],
'Odgovorno lice':['Contact person','Контактное лицо'],'Ime odgovornog lica':['Contact person’s first name','Имя контактного лица'],'Prezime odgovornog lica':['Contact person’s last name','Фамилия контактного лица'],
'Ime':['First name','Имя'],'Prezime':['Last name','Фамилия'],'E-mail':['Email','E-mail'],'Kontakt telefon':['Contact phone','Контактный телефон'],'Pozivni broj države':['Country code','Код страны'],
'Prikaži':['Show','Показать'],'Sakrij':['Hide','Скрыть'],'Napravi nalog za firmu':['Create business account','Создать аккаунт компании'],
'Crna Gora':['Montenegro','Черногория'],'Srbija':['Serbia','Сербия'],'BiH':['Bosnia and Herzegovina','Босния и Герцеговина'],'Hrvatska':['Croatia','Хорватия'],'Sjeverna Makedonija':['North Macedonia','Северная Македония'],
'Slovenija':['Slovenia','Словения'],'Kosovo':['Kosovo','Косово'],'Albanija':['Albania','Албания'],'Njemačka':['Germany','Германия'],'Austrija':['Austria','Австрия'],'Švajcarska':['Switzerland','Швейцария'],
'Italija':['Italy','Италия'],'Francuska':['France','Франция'],'Velika Britanija':['United Kingdom','Великобритания'],'Turska':['Turkey','Турция'],'Rusija':['Russia','Россия'],'Ukrajina':['Ukraine','Украина'],
'SAD i Kanada':['USA and Canada','США и Канада'],'Drugi kod':['Other (type +code)','Другой код (введите +код)'],
'Odjava':['Sign out','Выйти'],'Nalog za firmu':['Business account','Аккаунт компании'],'Lični nalog':['Personal account','Личный аккаунт'],
'Prijava otiskom prsta / Face ID je uključena na ovom uređaju.':['Fingerprint / Face ID sign-in is on for this device.','Вход по отпечатку / Face ID на этом устройстве включён.'],
'Prijavljujte se brže, bez lozinke':['Sign in faster, no password needed','Входите быстрее, без пароля'],
'Uključite prijavu otiskom prsta ili licem (Touch ID, Face ID, Windows Hello). Otisak i lice ostaju na vašem uređaju, mi ih ne vidimo.':['Turn on sign-in with your fingerprint or face (Touch ID, Face ID, Windows Hello). Your fingerprint and face never leave your device, and we never see them.','Включите вход по отпечатку пальца или лицу (Touch ID, Face ID, Windows Hello). Данные отпечатка и лица остаются на вашем устройстве, мы их не видим.'],
'Uključi prijavu otiskom prsta / Face ID':['Turn on fingerprint / Face ID sign-in','Включить вход по отпечатку / Face ID'],
'Obavezno polje.':['Please fill this in.','Обязательное поле.'],'Upišite ime slovima.':['Please use letters for the name.','Введите имя буквами.'],
'Provjerite e-mail (npr. ime@gmail.com).':['Please check the email address (for example, name@gmail.com).','Проверьте e-mail (например, name@gmail.com).'],
'Provjerite broj telefona.':['Please check the phone number.','Проверьте номер телефона.'],'Lozinka mora imati najmanje 8 znakova.':['Your password needs at least 8 characters.','Пароль должен быть не короче 8 символов.'],
'Lozinke se ne poklapaju.':['The passwords don’t match.','Пароли не совпадают.'],'Lozinke se poklapaju ✓':['Passwords match ✓','Пароли совпадают ✓'],
'PIB ima 8 cifara (Crna Gora) ili 9 cifara (Srbija). Provjerite broj.':['A tax number (PIB) has 8 digits in Montenegro or 9 in Serbia. Please check it.','ПИБ — 8 цифр (Черногория) или 9 цифр (Сербия). Проверьте номер.'],
'Ovaj e-mail već ima nalog. Prijavite se.':['There’s already an account with this email. Please sign in.','С этим e-mail уже есть аккаунт. Войдите.'],
'Ovaj broj telefona već ima nalog. Prijavite se.':['There’s already an account with this phone number. Please sign in.','С этим номером уже есть аккаунт. Войдите.'],
'Firma sa ovim PIB-om već ima nalog. Prijavite se ili nam pišite u čet.':['This business already has an account. Please sign in, or message us in the chat.','У компании с этим ПИБ уже есть аккаунт. Войдите или напишите нам в чат.'],
'Pogrešan e-mail, telefon ili lozinka.':['That email, phone number or password isn’t right.','Неверный e-mail, телефон или пароль.'],
'Previše pokušaja. Sačekajte 15 minuta pa pokušajte ponovo.':['Too many tries. Please wait 15 minutes and try again.','Слишком много попыток. Подождите 15 минут и попробуйте снова.'],
'Server trenutno ne odgovara. Pokušajte ponovo za minut.':['Our server isn’t responding right now. Please try again in a minute.','Сервер сейчас не отвечает. Попробуйте через минуту.'],
'Nešto nije u redu. Pokušajte ponovo ili nam pišite u čet.':['Something went wrong. Please try again, or message us in the chat.','Что-то пошло не так. Попробуйте ещё раз или напишите нам в чат.'],
'Sesija je istekla. Prijavite se ponovo.':['You’ve been signed out. Please sign in again.','Сессия истекла. Войдите снова.'],
'Prijava otiskom prsta ili licem nije uspjela. Prijavite se lozinkom.':['Fingerprint or face sign-in didn’t work. Please sign in with your password.','Вход по отпечатку или лицу не удался. Войдите по паролю.'],
'Prijava otiskom prsta ili licem je otkazana.':['Fingerprint or face sign-in was cancelled.','Вход по отпечатку или лицу отменён.'],
'Ovaj uređaj je već dodat.':['This device is already set up.','Это устройство уже добавлено.'],'Već imate 10 uređaja. Pišite nam u čet ako vam treba više.':['You already have 10 devices. Message us in the chat if you need more.','У вас уже 10 устройств. Напишите нам в чат, если нужно больше.'],
'Provjerite označena polja.':['Please check the highlighted fields.','Проверьте отмеченные поля.'],
'Pronašli smo firmu':['We found the business','Нашли компанию'],'Tražimo firmu po PIB-u…':['Looking up the tax number…','Ищем компанию по ПИБ…'],
'Nismo našli firmu po PIB-u. Upišite naziv i adresu ručno.':['We couldn’t find this tax number. Please type in the name and address.','Компанию по ПИБ не нашли. Введите название и адрес вручную.'],
'Pretraga firmi trenutno ne radi. Upišite podatke ručno.':['Business lookup isn’t working right now. Please type in the details.','Поиск компаний сейчас не работает. Введите данные вручную.'],
'Izaberite svoju firmu:':['Pick your business:','Выберите свою компанию:'],
'Moji automobili':['My cars','Мои машины'],'Dodajte svoj auto: kad tražite dio, odmah vidite šta mu odgovara.':['Add your car, and when you look for a part you’ll see straight away what fits it.','Добавьте свою машину: при поиске детали сразу увидите, что к ней подходит.'],
'Niste prijavljeni: auta čuvamo samo u ovom pregledaču. Kad se prijavite, prebacićemo ih u vaš nalog.':['You’re not signed in, so your cars are only saved in this browser. When you sign in, we’ll move them to your account.','Вы не вошли: машины сохраняем только в этом браузере. Когда войдёте, перенесём их в аккаунт.'],
'Izaberite auto iz kataloga':['Pick your car from the catalogue','Выберите машину из каталога'],
'Marka':['Make','Марка'],'Godina':['Year','Год'],'Izaberite marku…':['Choose a make…','Выберите марку…'],'Izaberite model…':['Choose a model…','Выберите модель…'],
'Izaberite godinu…':['Choose a year…','Выберите год…'],'Izaberite motor…':['Choose an engine…','Выберите двигатель…'],'ili upišite VIN':['or enter your VIN','или введите VIN'],
'VIN (broj šasije)':['VIN (chassis number)','VIN (идентификационный номер)'],'17 znakova':['17 characters','17 символов'],'Popuni po VIN-u':['Fill in from VIN','Заполнить по VIN'],
'Dodaj auto':['Add car','Добавить машину'],'Katalog po VIN-u':['Catalogue by VIN','Каталог по VIN'],'Izaberi djelove':['Find parts','Подобрать детали'],'Ukloni':['Remove','Удалить'],
'Još niste dodali auto.':['You haven’t added a car yet.','Вы ещё не добавили машину.'],'Izabrani djelovi':['Saved parts','Избранные детали'],'Pogledaj ponude':['See offers','Смотреть предложения'],
'Ovdje će biti djelovi koje sačuvate srcem ♥ u pretrazi.':['Parts you save with the ♥ in search results will show up here.','Здесь будут детали, которые вы сохранили сердечком ♥ в поиске.'],
'Katalog trenutno ne odgovara. Pokušajte ponovo za minut.':['The catalogue isn’t responding right now. Please try again in a minute.','Каталог сейчас не отвечает. Попробуйте через минуту.'],
'VIN ima tačno 17 znakova (slova i brojevi, bez I, O i Q).':['A VIN is exactly 17 characters: letters and numbers, but never I, O or Q.','В VIN ровно 17 знаков: буквы и цифры, без I, O и Q.'],
'VIN ne smije sadržati slova I, O i Q.':['A VIN never has the letters I, O or Q.','В VIN не бывает букв I, O и Q.'],'Tražimo auto po VIN-u…':['Looking up your VIN…','Ищем машину по VIN…'],
'Katalog je prepoznao':['The catalogue found','Каталог распознал'],'Izaberite marku i model ručno, VIN ćemo sačuvati.':['Please choose the make and model yourself. We’ll keep the VIN.','Выберите марку и модель вручную, VIN сохраним.'],
'Katalog nije prepoznao ovaj VIN. Izaberite auto ručno, VIN ćemo sačuvati.':['The catalogue didn’t recognise this VIN. Please choose your car yourself. We’ll keep the VIN.','Каталог не распознал этот VIN. Выберите машину вручную, VIN сохраним.'],
'Prepoznali smo':['We found','Распознали'],'Provjerite podatke i kliknite „Dodaj auto“.':['Check the details and tap “Add car”.','Проверьте данные и нажмите «Добавить машину».'],
'Izaberite tačan motor.':['Now choose the exact engine.','Уточните двигатель.'],'Izaberite tačan model, godinu i motor.':['Now choose the exact model, year and engine.','Уточните модель, год и двигатель.'],
'Izaberite marku i model ili upišite VIN.':['Choose a make and model, or enter your VIN.','Выберите марку и модель или введите VIN.'],
'Možete sačuvati do 20 auta.':['You can save up to 20 cars.','Можно сохранить до 20 машин.'],'Auto je dodat.':['Car added.','Машина добавлена.']
});
/* Opasna roba: prevoznici (FedEx/Nelt, DHL, Pošta Srbije, Pošta CG) je ne primaju za Crnu Goru — na sajtu se ne može naručiti.
   Igor, 12.12.2026 (research/restricted-goods-SUMMARY-2026-12-12.md). Akumulatori i sve baterije (i litijumske), vazdušni jastuci,
   zatezači sigurnosnih pojaseva, aparati za gašenje, sprejevi (aerosoli), boce sa gasom. Ulja, kočiona tečnost, antifriz, AdBlue i gasne opruge — DOZVOLJENI.
   dg(tekst…) → razlog ili ''. Pribor (kablovi, klema, punjač, nosač, senzor, mlaznica) NIJE opasna roba. */
const DG_RULES=[
  ['bat',/akumulat|акумулат|аккумулят|\bbatter(y|ie|ia)|\bakku|starterbatt|baterij|батаре|батери|li-?ion|litij|lithium|литий|\bcr\s?20(16|25|32)\b/i],
  ['air',/air\s?-?bag|vazdušn\w*\s+jastuk|zračn\w*\s+jastuk|подушк\w*\s+безопас|gasgenerator|gas generator|inflator/i],
  ['belt',/zatezač\w*\s+(sigurnosn\w*\s+)?pojas|pretenzion|pretension|gurtstraff|gurtstraffer|преднатяж|натяжител\w*\s+(ремн\w*|пояс\w*)\s+безопас|seat\s?belt\s+tension/i],
  ['fire',/protivpožar|aparat\w*\s+za\s+gašenj|fire\s?extinguish|feuerlösch|огнетуш|ватрогас|vatrogasn/i],
  ['aero',/\bsprej|\bspray\b|aerosol|аэрозол|спрей|sprühdose/i],
  ['gas',/boc\w*\s+(za\s+)?(plin|gas)|freon|\br-?134a\b|\br-?1234yf\b|gas\s+cylinder|gasflasche|баллон/i]];
const DG_OK=/kabl|kabel|cable|klem|clamp|terminal|stezalj|punjač|charger|ladeger|nosač|holder|halter|tray|tester|senzor|sensor|poklop|cover|mlaznic|nozzle|düse|jet\b|kontrolna lampica|warning lamp|релe|relay|relej|prekidač|switch|osigurač|fuse|ugradn|mounting|bracket/i;
function dg(...a){const t=a.filter(Boolean).join(' ');if(!t)return '';for(const [k,re] of DG_RULES)if(re.test(t)){if(k==='bat'&&DG_OK.test(t))continue;if(k==='aero'&&DG_OK.test(t))continue;return k}return ''}
const DG_TIP='Opasna roba: prevoznici je ne primaju za Crnu Goru. Kupite je u prodavnici u Crnoj Gori.';
const dgBan=()=>`<span class="dgban" title="${T(DG_TIP)}"><span>Ne dostavljamo u Crnu Goru: opasna roba.</span> <span>Kupite u prodavnici u Crnoj Gori.</span></span>`;
Object.assign(D,{'Dostava zabranjena':['Delivery not allowed','Доставка запрещена'],[DG_TIP]:['Hazardous goods: carriers won\u2019t ship this to Montenegro. Buy it at a shop in Montenegro.','Опасный груз: перевозчики не принимают его для отправки в Черногорию. Купите такую деталь в магазине в Черногории.'],'Ne dostavljamo u Crnu Goru: opasna roba.':['We don\u2019t ship this to Montenegro: hazardous goods.','Не доставляем в Черногорию: опасный груз.'],'Kupite u prodavnici u Crnoj Gori.':['Buy it at a shop in Montenegro.','Купите в магазине в Черногории.']});
return {srW,SRT,supSet,tok,authH,loginUrl,OUR_SVC,dg,dgBan,DG_TIP,DLV,dlvRange,garage,favBtn,srbShip,RSD,ptot,payCalc,sizeOf,limBadge,limLog,LIM_TXT,TA,trTitle,langUi,bindLang,SRC_CLS,SRC_TXT,goBtn,allSup,supCheck,pay,offerLink,supLink,SUP,order,offerRow,avail,srcBadge,chips,shopBtn,bindTheme,themeUi,$,esc,norm,isVin,P,byId,price,eur,pkey,bname,products,product,cart,T,F,FX,trX,D,tr,init,chat,chatOpen,openChat:()=>chatOpen(true),icDraw,get L(){return L},setL(x){L=x;trChat()},ui};
})();

/* „Prijavite grešku": dugme sa bubom na desnoj ivici ekrana, poruka ide na naš server (/feedback). Igor, 10.12. */
(()=>{const BUG='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M8 9h8v6a4 4 0 0 1-8 0z"/><path d="M9 9a3 3 0 0 1 6 0"/><path d="M12 13v6M4 13h4M16 13h4M5 8l3 2M19 8l-3 2M5 19l3-2M19 19l-3-2"/></svg>';
  const add=()=>{if(document.getElementById('bugbtn'))return;
    document.body.insertAdjacentHTML('beforeend',`<button type="button" id="bugbtn" class="bugbtn" title="Prijavite grešku na stranici" aria-label="Prijavite grešku na stranici">${BUG}<span>Prijavite grešku</span></button>`);
    const b=document.getElementById('bugbtn');if(window.Z&&Z.tr)Z.tr(b);
    b.addEventListener('click',()=>{let d=document.getElementById('bugdlg');if(d)d.remove();
      document.body.insertAdjacentHTML('beforeend',`<dialog class="paydlg" id="bugdlg" aria-labelledby="bugh"><form method="dialog" class="payf">
      <h2 id="bugh">Prijavite grešku na stranici</h2><p class="meta" style="display:block">Šta ne radi ili nije tačno? Netačan opis, pogrešna cijena, spora stranica, bilo šta.</p>
      <label>Opišite problem<textarea id="bug-t" rows="5" maxlength="3000"></textarea></label>
      <label>Kontakt (nije obavezno)<input id="bug-c" autocomplete="email"></label>
      <div class="payb"><button class="btn" type="button" id="bug-go">Pošalji</button><button class="ghost" type="button" id="bug-x">Zatvori</button></div>
      <p class="chatok" id="bug-ok" role="status" hidden></p></form></dialog>`);
      d=document.getElementById('bugdlg');if(window.Z&&Z.tr)Z.tr(d);d.querySelector('#bug-x').addEventListener('click',()=>d.close());
      d.querySelector('#bug-go').addEventListener('click',()=>{const t=d.querySelector('#bug-t').value.trim();if(t.length<3){d.querySelector('#bug-t').focus();return}
        const ok=d.querySelector('#bug-ok'),T=k=>(window.Z&&Z.T?Z.T(k):k);
        fetch((window.CATALOG_API||'https://api.partspanorama.com').replace(/\/+$/,'')+'/feedback',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({text:t,contact:d.querySelector('#bug-c').value,page:location.href,lang:(localStorage.getItem('lang')||'me')})})
          .then(r=>r.json()).then(j=>{ok.hidden=false;ok.textContent=T(j.ok?'Hvala! Poruka je poslata.':'Nije poslato. Pokušajte ponovo.');if(j.ok)setTimeout(()=>d.close(),1500)})
          .catch(()=>{ok.hidden=false;ok.textContent=T('Nije poslato. Pokušajte ponovo.')})});
      d.addEventListener('close',()=>d.remove());d.showModal()})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',add);else add();
  document.addEventListener('click',e=>{if(e.target.closest('#lang [data-l]'))setTimeout(()=>{const b=document.getElementById('bugbtn');if(b&&window.Z&&Z.tr)Z.tr(b)},50)});
})();

/* Brojač posjeta sajtu (blok #stats na početnoj). Igor/Claude, 11.12.
   Posjeta = ulaz u sesiju s bilo koje stranice. Sesija traje dok ima aktivnosti; poslije 30 min bez otvaranja stranica sljedeći ulaz je nova posjeta.
   Reload i prelazi unutar sajta u istoj sesiji (i u drugim karticama) se ne broje ponovo. Broji server: POST /visit, čita se GET /visits (site/catalog-proxy/worker.js).
   window.ZVISIT: Promise sa ukupnim brojem posjeta odmah poslije brojanja ili null (onda početna čita /visits). */
window.ZVISIT=(()=>{const K='zp_vt',GAP=30*60*1000,now=Date.now();let last=0;
  try{last=+localStorage.getItem(K)||0;localStorage.setItem(K,String(now))}catch(e){return Promise.resolve(null)}
  if(last&&now-last<GAP)return Promise.resolve(null);
  const api=(window.CATALOG_API||'https://api.partspanorama.com').replace(/\/+$/,'');
  return fetch(api+'/visit',{method:'POST',keepalive:true}).then(r=>r.ok?r.json():null).then(j=>{if(!j||typeof j.visits!=='number'){try{localStorage.setItem(K,String(last))}catch(e){}return null}return j.visits}).catch(()=>{try{localStorage.setItem(K,String(last))}catch(e){}return null})})();

/* Samoažuriranje (Igor 11.12): GitHub Pages drži HTML 10 min u pregledaču. Pitamo version.json mimo keša
   pri otvaranju i svake minute; ako je verzija novija — jednom tiho učitamo stranicu ponovo. */
(function(){var s=document.querySelector('script[src*="common.js?v="]');if(!s||location.protocol==='file:')return;var cur=(s.getAttribute('src').split('?v=')[1]||'').split('&')[0];
function chk(){fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(function(r){return r.ok?r.json():null}).then(function(j){if(!j||!j.v||j.v===cur)return;
try{if(sessionStorage.getItem('zp_upd_'+j.v))return}catch(e){}
pend=j.v;if(document.hidden)go()}).catch(function(){})}
var pend=null;function go(){if(!pend)return;try{sessionStorage.setItem('zp_upd_'+pend,1)}catch(e){}var u=new URL(location.href);u.searchParams.set('u',pend);location.replace(u.toString())}
/* ne prekidamo ono što čovjek gleda: nova verzija se učitava tek kad je kartica skrivena (prebacio se na drugu) — Igor 11.12 */
document.addEventListener('visibilitychange',function(){if(document.hidden)go()});
chk();setInterval(function(){if(!document.hidden)chk()},60000)})();

/* Dva loga za poređenje (Igor 11.12): ?logo=old — stari detaljni znak, inače novi jednostavni. Bira se samo na toj stranici. */
(function(){if(new URLSearchParams(location.search).get('logo')!=='old')return;var go=function(){document.querySelectorAll('img.brand-logo').forEach(function(i){i.src=i.classList.contains('lt')?'logo-header-line-light.webp':'logo-header-line.webp'})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',go);else go()})();

/* Zaglavlje: prijavljenom ne pokazuj „Prijava" (Igor 16.12, poslije Google prijave). garaza.html zove hdrAcc() posle prijave/odjave. */
function hdrAcc(){var on=false;try{on=!!localStorage.getItem('zp_sess')}catch(e){}
  document.querySelectorAll('.tl a[href="garaza.html#prijava"]').forEach(function(a){a.style.display=on?'none':''})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){setTimeout(hdrAcc,0)});else setTimeout(hdrAcc,0);
