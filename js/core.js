"use strict";
/* Núcleo: utilidades, estado, rutas, stock, cesta, envíos, búsqueda. */
const $=(s,r)=>(r||document).querySelector(s);
const $$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const eur=n=>Number(n).toLocaleString('es-ES',{style:'currency',currency:'EUR'});
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const IC={home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',heart:'M12 20s-7-4.6-9-9.2C1.8 7.2 4 4 7.2 4c2 0 3.6 1.1 4.8 2.8C13.2 5.1 14.8 4 16.8 4 20 4 22.2 7.2 21 10.8 19 15.4 12 20 12 20z',bag:'M5 8h14l-1 12H6zM9 8V6a3 3 0 016 0v2',user:'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',pencil:'M4 20l1-5L16 4l4 4L9 19zM14 6l4 4',x:'M5 5l14 14M19 5L5 19',back:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',plus:'M12 5v14M5 12h14',minus:'M5 12h14',check:'M4 12l5 5L20 6',trash:'M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13',code:'M8 8l-5 4 5 4M16 8l5 4-5 4M14 5l-4 14',clock:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2',ruler:'M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2',copy:'M9 9h11v11H9zM5 15V5h10',bell:'M6 17V11a6 6 0 0112 0v6l2 2H4zM10 21h4',search:'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5',menu:'M4 6h16M4 12h16M4 18h16',phone:'M5 4h4l2 5-2 1a11 11 0 005 5l1-2 5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z',up:'M5 15l7-7 7 7',pin:'M9 3h6l-1 6 3 4H7l3-4zM12 13v8',down:'M5 9l7 7 7-7',wa:'M4 20l1.5-4.5A8 8 0 1112 20a8 8 0 01-4-1zM9 9c0 3 3 6 6 6',eye:'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 15a3 3 0 100-6 3 3 0 000 3z',zoom:'M11 18a7 7 0 100-14 7 7 0 000 14zM21 21l-5-5M8 11h6M11 8v6',store:'M4 9l2-5h12l2 5M4 9v11h16V9M4 9h16M9 20v-6h6v6',info:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v6M12 7.5v.5',lock:'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3',truck:'M2 6h12v10H2zM14 10h4l3 3v3h-7zM6 19a2 2 0 100-4 2 2 0 000 4zM17 19a2 2 0 100-4 2 2 0 000 4z',moon:'M20 14.5A8 8 0 019.5 4a8 8 0 1010.5 10.5z',sun:'M12 17a5 5 0 100-10 5 5 0 000 10zM12 2v2M12 20v2M2 12h2M20 12h2',gear:'M12 15a3 3 0 100-6 3 3 0 000 6zM19 12l2-1-2-4-2 1-2-2 1-2-4-2-1 2h-3L8 2 4 4l1 2-2 2 1 3-2 1 2 4 2-1 2 2-1 2 4 2 1-2h3l1 2 4-2-1-2 2-2z'};
const ic=(n,s)=>`<svg class="ico" width="${s||22}" height="${s||22}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${IC[n]||IC.info}"/></svg>`;
const live=m=>{const l=$('#live');if(!l)return;l.textContent='';setTimeout(()=>l.textContent=m,30)};
const today=()=>new Date().toISOString().slice(0,10);

/* ---------- estado ---------- */
const KEY='clothshop.v1';
function deepMerge(base,over){if(Array.isArray(base)||base===null||typeof base!=='object')return over===undefined?base:over;
 const o=Array.isArray(over)?{}:Object.assign({},base);if(!over||typeof over!=='object')return base;
 for(const k of Object.keys(over)){o[k]=(k in base&&base[k]&&typeof base[k]==='object'&&!Array.isArray(base[k]))?deepMerge(base[k],over[k]):over[k]}return o}
let S=null;
function loadState(){let saved=null;try{const r=localStorage.getItem(KEY);if(r)saved=JSON.parse(r)}catch(e){}
 const d=defState();S=saved&&saved.users?deepMerge(d,saved):d;
 S.users.forEach(u=>{if(!u.role)u.role=u.owner?'admin':u.id==='iker'?'gestor':'cliente';if(u.email===undefined)u.email=u.id+'@demo.test'});
 if(saved&&saved.version&&saved.version<THEME_V){d.versions.forEach(v=>{if(!S.versions.find(x=>x.v===v.v))S.versions.push(v)});S.versions.sort((a,b)=>b.v.localeCompare(a.v,'en',{numeric:true}));
  const n=S.notes.find(x=>x.id==='n2');if(n&&n.estado==='pendiente'){n.estado='hecha';n.resueltaEn='0.3'}
  if(saved.version<'0.7'){S.cfg.home.slider=d.cfg.home.slider;S.cfg.home.destacados=d.cfg.home.destacados;S.cfg.home.marcas=d.cfg.home.marcas;S.cfg.tienda=d.cfg.tienda;S.cfg.pagina.nosotros=d.cfg.pagina.nosotros;S.cfg.ficha=d.cfg.ficha;S.cfg.home.ventajas=d.cfg.home.ventajas}
  if(saved.version<'2.4'){/* catálogo nuevo: solo las prendas con foto real de Disobedient, Humo Negro y Animatics */
   S.cfg.home.destacados=d.cfg.home.destacados;S.cfg.home.marcas=d.cfg.home.marcas;S.cfg.pagina.estilistas=d.cfg.pagina.estilistas;S.cfg.home.resenas=d.cfg.home.resenas;
   S.stock={};S.fichas={};S.alerts=[];S.undo=null;Object.values(S.data||{}).forEach(u=>{if(!u||typeof u!=='object')return;u.cart=[];u.coupon='';['fav','recent','pins','alert'].forEach(k=>{if(Array.isArray(u[k]))u[k]=[]})})}
  if(saved.version<'2.2'){}
  if(saved.version<'2.1'){try{localStorage.removeItem('clothshop.homevar');localStorage.removeItem('clothshop.vsel')}catch(e){}}
  if(saved.version<'2.0'){}
  if(saved.version<'1.9'){}
  if(saved.version<'1.8'){}
  if(saved.version<'1.7'){const o=S.cfg.home.orden;if(!o.some(x=>x[0]==='manifiesto')){const i=o.findIndex(x=>x[0]==='marcas');o.splice(i<0?o.length:i+1,0,['manifiesto',1,''])}}
  if(saved.version<'1.6'){S.cfg.home.slider=d.cfg.home.slider}
  if(saved.version<'0.4'){S.cfg.home.orden=d.cfg.home.orden;S.cfg.home.slider=S.cfg.home.slider.slice(0,2)}
  S.version=THEME_V}
 if(!S.cfg.pluginV)S.cfg.pluginV=THEME_V;
 if(S.me!=='guest'&&!S.users.find(u=>u.id===S.me))S.me='juanma'}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const GUEST={id:'guest',name:'Invitado',owner:false,role:'invitado',dev:'no',email:''};
const me=()=>S.me==='guest'?GUEST:(S.users.find(u=>u.id===S.me)||S.users[0]);
const isDev=()=>me().dev==='si';
const isAdmin=()=>me().role==='admin';
const isGestor=()=>me().role==='admin'||me().role==='gestor';
const loggedIn=()=>S.me!=='guest';
const owner=()=>S.users.find(u=>u.owner);
const uname=id=>(S.users.find(u=>u.id===id)||{name:id}).name;
const DEFD=()=>({fav:[],cart:[],alert:[],sizes:{t:'M',b:'40'},recent:[],addr:[],coupon:'',datos:{},pins:[]});
const D=()=>{const d=S.data[S.me]||(S.data[S.me]={});const b=DEFD();for(const k in b){if(d[k]===undefined||(Array.isArray(b[k])&&!Array.isArray(d[k])))d[k]=b[k]}return d};
const hash=s=>{let h=5381;for(const c of s)h=((h<<5)+h+c.charCodeAt(0))>>>0;return h.toString(36)};
const bump=v=>{const a=v.split('.');return a[0]+'.'+(+a[1]+1)};
const wide=()=>window.matchMedia('(min-width:1025px)').matches;

/* ---------- variables de texto ---------- */
const tel=id=>S.cfg.tel.find(t=>t.id===id)||S.cfg.tel[0];
const waUrl=(id,msg)=>'https://wa.me/'+tel(id).wa+(msg?'?text='+encodeURIComponent(msg):'');
const vars=t=>String(t||'').replace(/\{entrega\}/g,S.cfg.envios.plazo).replace(/\{entrega_pt\}/g,S.cfg.envios.plazoPT).replace(/\{telefono\}/g,tel('tienda').tel).replace(/\{whatsapp_almacen_url\}/g,waUrl('almacen')).replace(/\{whatsapp_url\}/g,waUrl('tienda'));
function rich(t){return esc(vars(t)).replace(/\n/g,'<br>').replace(/\[form:(\w+)\]/g,(m,i)=>`<div class="formbox">${formHTML(i)}</div>`).replace(/\[producto:(\w+)\]/g,(m,i)=>PM[i]?`<a href="#producto-${i}" class="btn sm pri">Ver ${esc(PM[i].n)}</a>`:'')}

/* ---------- catálogo: stock, ficha, guías ---------- */
const stockBase=(p,sz)=>p.out.includes(sz)?0:(p.low.includes(sz)?2:8);
const stockOf=(p,sz)=>{const k=p.id+'|'+sz;return S.stock[k]!==undefined?S.stock[k]:stockBase(p,sz)};
const totalStock=p=>p.sizes.reduce((a,s)=>a+stockOf(p,s),0);
const inStock=p=>totalStock(p)>0;
const sale=p=>!!p.o&&inStock(p);
const catName=c=>TYPES[c]||c;
const brandOf=p=>BRANDS.find(b=>b.id===p.b)||{n:'',id:''};
const isNew=p=>!!p.new&&inStock(p);
function matsOf(p){const f=S.fichas[p.id];return f&&f.mat?f.mat:p.mat}
function hasFicha(p){return !p.noficha||!!S.fichas[p.id]}
function parseDesc(p){const m=(p.lg||'').match(/Composición:\s*([^.]*)\./i);const mat=[];if(m)m[1].split(/,| y /).forEach(x=>{const r=x.match(/(\d+)\s*%\s*([\wáéíóúñ ]+)/i);if(r)mat.push([r[2].trim().replace(/^./,c=>c.toUpperCase()),+r[1]])});return mat}
const hd=p=>!!p.hideDesc&&!S.cfg.ficha.generica;
const GEN_MAT=[['Algodón',100]];
function fichaOf(p){const f=S.fichas[p.id]||{};let mat=f.mat||(p.noficha?parseDesc(p):p.mat);if(!mat.length&&S.cfg.ficha.generica&&p.t!=='s')mat=GEN_MAT;const seed=parseInt(hash(p.id).slice(0,3),36);
 const base={camisetas:[60,80,20,40,60],camisas:[55,75,25,30,65],jerseis:[70,55,80,40,60],sudaderas:[65,50,65,30,70],pantalones:[40,60,40,35,80],vestidos:[70,75,25,45,55],faldas:[55,65,25,35,60],abrigos:[45,40,90,25,85],accesorios:[60,50,70,20,60]}[p.c]||[50,50,50,50,50];
 const tecn=f.tecn||TECN.map((n,i)=>[n,Math.max(5,Math.min(98,base[i]+((seed>>i)%11)-5))]);
 return{mat,tecn,abr:p.abr,care:p.care,uso:f.uso||S.cfg.ficha.uso,alerg:f.alerg||alergenos(mat),adv:f.adv||S.cfg.ficha.adv,cons:f.cons||S.cfg.ficha.cons,acab:f.acab||[['Lavado ácido a mano','matices únicos en cada pieza'],['Acabado mate','sin siliconas ni brillos'],['Tinte reactivo sin azo','OEKO-TEX Standard 100']]}}
function alergenos(mat){const t=mat.map(m=>norm(m[0])).join(' ');const a=[];if(t.includes('lana')||t.includes('merino'))a.push('Contiene fibras de lana, que pueden irritar la piel sensible.');if(t.includes('elast'))a.push('Contiene elastano.');if(t.includes('piel'))a.push('Piel de origen animal.');return a.length?a.join(' '):'No contiene alérgenos conocidos.'}
function parseNum(r){const n=String(r).match(/\d+/g)||[];return n.map(Number)}
function guideOf(p){if(p.t==='s'||p.t==='u'||(p.noguia&&!S.cfg.ficha.generica))return{none:p.noguia||'Sin guía.'};
 const g=GUIDE[p.t==='b'?'b':'t'];const raw=p.guiaRaw&&!(S.fichas[p.id]||{}).guiaFix?p.guiaRaw:g.rows;
 return{c1:g.c1,cols:g.cols,rows:raw,raw:raw!==g.rows}}
function guideStatus(p){const g=guideOf(p);if(g.none)return'sin';if(!g.raw)return'ok';return'arreglar'}
function guideFix(p){const g=GUIDE[p.t==='b'?'b':'t'];S.fichas[p.id]=Object.assign(S.fichas[p.id]||{},{guiaFix:1});return g.rows}

/* ---------- ilustración ---------- */
/* Foto de producto con su skeleton: el hueco ya tiene el tamaño final (aspect-ratio del contenedor),
   el skeleton se ve mientras carga y desaparece al llegar la foto. Sin foto, el dibujo de siempre. */
const pimg=(src,alt,eager,sizes,cls)=>`<img class="pim${cls?' '+cls:''}" src="${esc(src)}" srcset="${esc(src.replace(/\.webp$/,'-s.webp'))} 384w, ${esc(src)} 768w" sizes="${sizes||'(max-width:600px) 50vw, 300px'}" alt="${esc(alt)}" width="768" height="1024" decoding="async" ${eager?'fetchpriority="high"':'loading="lazy"'} onload="this.classList.add('ok')" onerror="this.classList.add('ok','err')"><span class="skl" aria-hidden="true"></span>`;
const art=(p,hex,c,sizes)=>p.img&&!c?pimg(p.img,p.n,0,sizes):`<svg viewBox="0 0 100 120" role="img" aria-label="${esc(p.n)}"><path d="${SHAPE[c||p.c]||SHAPE.camisetas}" fill="${hex}" style="stroke:var(--gs)" stroke-opacity=".6" stroke-width="1.5" stroke-linejoin="round"/></svg>`;
const tint=hex=>`color-mix(in srgb,${hex} 22%,var(--card))`;
const colHex=n=>COL[n]||'#999';

/* ---------- categorías ---------- */
const CATNODES=(()=>{const a=[];['mujer','hombre'].forEach(g=>{a.push({id:g,n:GENS[g],g,p:null});Object.keys(TYPES).filter(t=>!['accesorios','servicios','sin-categorizar'].includes(t)).forEach(t=>{if(P.some(x=>x.c===t&&x.g.includes(g)))a.push({id:g+'-'+t,n:TYPES[t],g,t,p:g})})});
 ['accesorios','servicios'].forEach(t=>a.push({id:t,n:TYPES[t],t,p:null}));a.push({id:'sin-categorizar',n:'Sin categorizar',t:'sin-categorizar',p:null,hid:1});return a})();
const catNode=id=>CATNODES.find(c=>c.id===id);
function catProds(id){const c=catNode(id);if(!c)return[];return P.filter(p=>(!c.t||p.c===c.t)&&(!c.g||p.g.includes(c.g)))}
const visibleCats=()=>CATNODES.filter(c=>!c.hid&&!HIDDEN_CATS.includes(c.t||''));
function equivCat(id,g){const c=catNode(id);if(!c||!c.t)return g;const e=CATNODES.find(x=>x.g===g&&x.t===c.t);return e?e.id:g}

/* ---------- búsqueda ---------- */
function searchText(p){const f=fichaOf(p);return norm([p.n,p.sub,catName(p.c),brandOf(p).n,p.d,p.lg,f.mat.map(m=>m[0]).join(' '),p.car.join(' '),p.oc.join(' '),p.te,p.col.join(' ')].join(' '))}
function searchProds(q){const t=norm(q).split(/\s+/).filter(Boolean);if(!t.length)return[];return P.filter(p=>{const s=searchText(p);return t.every(x=>s.includes(x))})}
function suggest(q){const n=norm(q);return{prods:searchProds(q).slice(0,5),cats:visibleCats().filter(c=>norm(c.n+' '+(GENS[c.g]||'')).includes(n)).slice(0,4),brands:BRANDS.filter(b=>norm(b.n).includes(n)).slice(0,3)}}

/* ---------- rutas ---------- */
const ONE=['nuestra-historia','medio-ambiente','mi-lista','plazos-de-entrega','metodos-de-pago'];
function route(){let h=decodeURIComponent((location.hash||'').slice(1))||'inicio';if(ONE.includes(h))return{n:h,a:''};const i=h.indexOf('-');return i<0?{n:h,a:''}:{n:h.slice(0,i),a:h.slice(i+1)}}
function nav(h){if(location.hash==='#'+h)window.dispatchEvent(new HashChangeEvent('hashchange'));else location.hash=h}

/* ---------- toasts, ventanas ---------- */
let tt=null,undoFn=null;
function toast(msg,fn){const t=$('#toast');undoFn=fn||null;t.innerHTML=`<span>${esc(msg)}</span>${fn?'<button data-a="undo">Deshacer</button>':''}`;t.classList.add('on');live(msg);clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('on'),fn?7000:2600)}
let lastFocus=null;
function openModal(html){lastFocus=document.activeElement;const m=$('#modal');m.innerHTML=`<div class="sheet">${html}</div>`;m.classList.add('on');const f=m.querySelector('textarea,input,button');if(f)f.focus()}
function closeModal(){const m=$('#modal');m.classList.remove('on');m.innerHTML='';if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
function confirmModal(title,body,act,label,danger,data){openModal(`<h2 style="margin-bottom:8px">${title}</h2><p style="margin-bottom:12px">${body}</p><div class="row"><button class="btn" data-a="mclose">Cancelar</button><button class="btn ${danger?'dng':'pri'}" data-a="${act}" ${data?`data-id="${esc(data)}"`:''}>${label}</button></div>`)}

/* ---------- cesta ---------- */
const price=(p,sz)=>p.p;
function cartLines(){return D().cart.filter(i=>PM[i.id]).map((i,ix)=>({i,ix,p:PM[i.id],pr:price(PM[i.id],i.sz)}))}
function cartTotals(){const ls=cartLines();const sub=ls.reduce((a,l)=>a+l.pr*l.i.q,0);const cp=S.cfg.cupones.find(c=>c.c===(D().coupon||''));const dto=cp?Math.round(sub*cp.pct)/100:0;return{ls,sub,dto,cp,n:ls.reduce((a,l)=>a+l.i.q,0),net:sub-dto,pickup:ls.some(l=>l.p.pickup),servicio:ls.some(l=>l.p.servicio),virtual:ls.length>0&&ls.every(l=>l.p.servicio)}}
function canBuy(p){if(p.clients&&!loggedIn())return'Inicia sesión para comprar este producto.';return''}
function cartAdd(pid,sz,q){const p=PM[pid],d=D();q=Math.max(1,q|0);const err=canBuy(p);if(err){toast(err);return false}
 const have=stockOf(p,sz);if(have<=0){toast('No hay stock de esa talla.');return false}
 const x=d.cart.find(i=>i.id===pid&&i.sz===sz);const cur=x?x.q:0;const nq=Math.min(have,cur+q);
 if(x)x.q=nq;else d.cart.push({id:pid,sz,col:p.col[0],q:nq});S.undo=null;save();return true}
function removeLine(ix){const d=D(),it=d.cart.splice(ix,1)[0];S.undo={kind:'one',uid:S.me,ts:Date.now(),items:[{it,ix}],coupon:d.coupon};save();return it}
function clearCart(){const d=D();S.undo={kind:'all',uid:S.me,ts:Date.now(),items:d.cart.map((it,ix)=>({it,ix})),coupon:d.coupon};d.cart=[];d.coupon='';save()}
function undoCart(){const u=S.undo,d=D();if(!u||u.uid!==S.me||Date.now()-u.ts>30*60*1000){S.undo=null;toast('Ya no se puede deshacer');return false}
 if(u.kind==='all'){d.cart=u.items.map(x=>x.it);d.coupon=u.coupon||''}else{const x=u.items[0];d.cart.splice(Math.min(x.ix,d.cart.length),0,x.it)}S.undo=null;save();return true}

/* ---------- envíos y fechas ---------- */
const fmtDate=d=>d.toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'});
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function addDays(d,n){const x=new Date(d);x.setDate(x.getDate()+n);return x}
function isBiz(d,hol){const w=d.getDay();return w>=1&&w<=5&&!(hol&&S.cfg.envios.festivos.includes(iso(d)))}
function nextBiz(d,hol){let x=addDays(d,1);while(!isBiz(x,hol))x=addDays(x,1);return x}
function addBiz(d,n,hol){let x=d;for(let i=0;i<n;i++)x=nextBiz(x,hol);return x}
function shipInfo(dest){const [h,m]=S.cfg.envios.corte.split(':').map(Number);const now=new Date();const before=now.getHours()*60+now.getMinutes()<h*60+m;const n=dest==='PT'?2:1;
 const calc=hol=>{let s=new Date(now);if(!(isBiz(s,hol)&&before))s=nextBiz(s,hol);return addBiz(s,n,hol)};
 const a=calc(true),b=calc(false);const nota=iso(a)!==iso(b)?'Por un festivo del almacén (Gandía), la fecha se retrasa: sin festivos sería el '+fmtDate(b)+'.':'';
 return{fecha:a,txt:fmtDate(a),nota}}
const PROVS=['Álava','Albacete','Alicante','Almería','Asturias','Badajoz','Baleares','Barcelona','Burgos','Cáceres','Cádiz','Canarias','Castellón','Ceuta','Madrid','Málaga','Melilla','Murcia','Navarra','Sevilla','Valencia','Zaragoza','Azores','Madeira'];
function shipOptions(t,dest){const e=S.cfg.envios;const special=e.aCalcular.includes(dest.prov);
 if(t.virtual)return{mode:'virtual',opts:[]};
 const pick=S.cfg.pickup.tiendas.map(id=>({id:'rec-'+id,n:'Recogida en '+tel(id).n.replace('Tienda ','tienda '),price:0,store:id}));
 if(t.pickup)return{mode:'pickup',opts:pick};
 if(special)return{mode:'budget',opts:[]};
 const free=t.net>=e.gratisDesde;return{mode:'ship',opts:[free?{id:'gratis',n:'Envío gratis',price:0}:{id:'std',n:'Envío estándar',price:e.coste}].concat(pick)}}
function payOptions(mode){if(mode==='budget')return[['pendiente','Pago pendiente','Te enviaremos un presupuesto y pagarás después con el correo de la tienda']];
 const a=[['tarjeta','Tarjeta','Visa, Mastercard'],['bizum','Bizum','Desde tu móvil'],['paypal','PayPal','Con tu cuenta']];
 if(isGestor()&&(S.cfg.entorno==='pruebas'||S.cfg.ajustes.pedidoPrueba))a.push(['prueba','Pedido de prueba','Solo administradores y gestores']);return a}

/* ---------- avisos de stock ---------- */
function addAlert(pid,sz,email){const d=D();const mail=email||me().email;if(!mail)return false;
 if(S.alerts.find(a=>a.pid===pid&&a.sz===sz&&a.email===mail&&a.estado==='espera'))return true;
 S.alerts.push({id:'a'+Date.now()+Math.random().toString(36).slice(2,5),pid,sz,uid:S.me,email:mail,fecha:today(),estado:'espera'});const k=pid+'|'+sz;if(!d.alert.includes(k))d.alert.push(k);save();return true}
function hasAlert(pid,sz){return D().alert.includes(pid+'|'+sz)}
function stockCron(){let n=0;S.alerts.filter(a=>a.estado==='espera').forEach(a=>{const p=PM[a.pid];if(p&&stockOf(p,a.sz)>0){a.estado='enviado';a.enviado=today();n++;
 S.emails.unshift({id:'m'+Date.now()+n,to:a.email,asunto:`¡Ha vuelto! ${p.n} (talla ${a.sz})`,tipo:'aviso',fecha:new Date().toISOString(),html:`<p>Hola,</p><p>Ya hay stock de <b>${esc(p.n)}</b> en talla ${esc(a.sz)}.</p><p><a href="#producto-${p.id}">Verlo en la tienda</a></p>`})}});save();return n}
function backAlert(pid){return S.alerts.some(a=>a.pid===pid&&a.estado==='enviado'&&a.uid===S.me)}

/* ---------- vistos ---------- */
function seen(pid){const r=D().recent;const i=r.indexOf(pid);if(i>=0)r.splice(i,1);r.unshift(pid);D().recent=r.slice(0,12);save()}
