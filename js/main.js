"use strict";
/* Arranque, enrutado, eventos y utilidades de página. */
const TITLES={inicio:'Inicio',tienda:'Tienda',cat:'Categoría',marca:'Marca',marcas:'Marcas',descuentos:'Descuentos',esp:'Selección',buscar:'Búsqueda',producto:'Producto',cesta:'Cesta',pago:'Finalizar compra',gracias:'Gracias',acceso:'Acceso',cuenta:'Mi cuenta',gestion:'Gestión',dev:'Desarrollo','mi-lista':'Favoritos'};
function setMeta(){const r=route();let t=TITLES[r.n]||(S.cfg.pagina[r.n]&&S.cfg.pagina[r.n].t)||'Disobedient',d='Disobedient: tienda de ropa ficticia para mujer y hombre. Lavado ácido, cortes cropped y negros con peso.';
 const old=$('#ld');if(old)old.remove();
 if(r.n==='producto'&&PM[r.a]){const p=PM[r.a];t=p.n;d=p.d||d;const s=document.createElement('script');s.type='application/ld+json';s.id='ld';s.textContent=JSON.stringify({'@context':'https://schema.org','@type':'Product',name:p.n,description:p.d||'',brand:{'@type':'Brand',name:brandOf(p).n},offers:{'@type':'Offer',priceCurrency:'EUR',price:p.p,availability:inStock(p)?'https://schema.org/InStock':'https://schema.org/OutOfStock'}});document.head.appendChild(s)}
 if(r.n==='cat'&&catNode(r.a))t=(catNode(r.a).g?GENS[catNode(r.a).g]+' · ':'')+catNode(r.a).n;
 document.title=t+' · Disobedient';const m=$('meta[name="description"]');if(m)m.setAttribute('content',d);
 const rb=document.querySelector('meta[name="robots"]');if(S.cfg.entorno==='pruebas'&&!rb){const x=document.createElement('meta');x.name='robots';x.content='noindex';document.head.appendChild(x)}}

/* ---------- cargador a pantalla completa (cambio de tema y de página) ---------- */
const mqD=matchMedia('(min-width:1025px)');
const LDR_MIN=420;let ldrN=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms)),frames=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
async function withLoader(fn,min){const l=$('#loader');if(!l||matchMedia('(prefers-reduced-motion: reduce)').matches){try{await fn()}catch(e){console.error(e)}return}const t0=performance.now();ldrN++;l.classList.remove('off');
 await wait(180);try{await fn()}catch(e){console.error(e)}
 try{if(document.fonts&&document.fonts.ready)await Promise.race([document.fonts.ready,wait(2500)])}catch(e){}
 await frames();const w=(min||LDR_MIN)-(performance.now()-t0);if(w>0)await wait(w);
 if(--ldrN<=0){ldrN=0;l.classList.add('off')}}
/* Cambio de tema (v1.5): sin loader. Revelado circular desde el botón con View Transitions;
   mientras dura, se congelan todas las transiciones CSS para que nada cambie de color a destiempo.
   Sin soporte o con movimiento reducido: cambio instantáneo y limpio. */
let THX=null;
function applyTheme(t){const r=document.documentElement;r.dataset.theme=t;try{localStorage.setItem('clothshop.theme',t)}catch(e){}
 const m=$('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='light'?'#FFFFFF':'#141414');chrome()}
function setTheme(t,src){const r=document.documentElement;if(r.dataset.theme===t)return;
 if(THX){try{THX.skipTransition()}catch(e){}}
 r.classList.add('thx');const done=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{if(!THX)r.classList.remove('thx','vt-theme')}));
 if(!document.startViewTransition||matchMedia('(prefers-reduced-motion: reduce)').matches){applyTheme(t);done();return}
 let x=innerWidth/2,y=innerHeight/2;if(src&&src.getBoundingClientRect){const b=src.getBoundingClientRect();if(b.width&&b.bottom>0&&b.top<innerHeight){x=b.left+b.width/2;y=b.top+b.height/2}}
 const R=Math.ceil(Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y)));r.classList.add('vt-theme');
 const vt=document.startViewTransition(()=>applyTheme(t));THX=vt;
 vt.ready.then(()=>r.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${R}px at ${x}px ${y}px)`]},{duration:600,easing:'cubic-bezier(.65,0,.35,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
 vt.finished.catch(()=>{}).finally(()=>{if(THX===vt)THX=null;done()})}
/* ---------- buscador desplegable con animación ---------- */
let sAnim=false;
function setUM(w,o){w.classList.toggle('open',o);const b=w.querySelector('.us');if(b)b.setAttribute('aria-expanded',o)}
document.addEventListener('click',e=>{if(!e.target.closest('.um')||e.target.closest('.umm a,.umm button[data-a="logout"],.umm button[data-a="tmode"],.umm button[data-a="devtools"]'))$$('.um.open').forEach(w=>setUM(w,false))});
function searchToggle(open){const mr=$('#mrow');if(!mr||sAnim||open===SO)return;
  const logo=mr.querySelector('.logo'),sb=mr.querySelector('.sbox'),btn=mr.querySelector('.sbt');if(!logo||!sb)return;
 const btnSet0=()=>{if(!btn)return;btn.dataset.a=SO?'sclose':'expand';btn.setAttribute('aria-label',SO?'Cerrar buscador':'Buscar');btn.setAttribute('aria-expanded',SO);btn.innerHTML=ic(SO?'x':'search')};
 if(!mqD.matches){SO=open;SOF=open?1:0;mr.classList.toggle('ms',open);btnSet0();if(open){const q=$('#q');if(q)q.focus({preventScroll:true})}else{const sg=$('#sug');if(sg)sg.innerHTML=''}return}
 const red=matchMedia('(prefers-reduced-motion:reduce)').matches,E='cubic-bezier(.4,.1,.2,1)',T=380,x0=logo.getBoundingClientRect().left;
 const flip=(xs)=>{const d=(xs==null?x0:xs)-logo.getBoundingClientRect().left;if(d&&!red)logo.animate([{transform:`translateX(${d}px)`},{transform:'none'}],{duration:T,easing:E})};
 const btnSet=()=>{if(!btn)return;btn.dataset.a=SO?'sclose':'expand';btn.setAttribute('aria-label',SO?'Cerrar buscador':'Buscar');btn.setAttribute('aria-expanded',SO);btn.innerHTML=ic(SO?'x':'search')};
 if(open){SO=true;SOF=1;mr.classList.add('so','sx');btnSet();flip();
  if(!red)sb.animate([{clipPath:'inset(0 0 0 100%)',opacity:0},{clipPath:'inset(-8px)',opacity:1}],{duration:T,easing:E});
  const q=$('#q');if(q)q.focus({preventScroll:true});return}
 SO=false;SOF=0;sAnim=true;const sg=$('#sug');if(sg)sg.innerHTML='';btnSet();mr.classList.remove('sx');
 const done=()=>{const xb=logo.getBoundingClientRect().left;mr.classList.remove('so');sAnim=false;flip(xb);if(FORCE){FORCE=false;onScroll()}};
 if(red){done();return}
 const a=sb.animate([{clipPath:'inset(-8px)',opacity:1},{clipPath:'inset(0 0 0 100%)',opacity:0}],{duration:T,easing:E,fill:'forwards'});
 a.onfinish=()=>{done();a.cancel()}}
function render(keep){const sc=scrollY;io.forEach(f=>{try{f()}catch(e){}});io=[];const r=route();chrome();{const w=$('#wa');if(w)w.hidden=['cesta','pago'].includes(r.n)}
 const v=VIEWS[r.n]||VIEWS[404];let h;try{h=v(r.a)}catch(e){console.error(e);h=`<div class="card stack"><h2>Algo ha fallado</h2><p>No hemos podido mostrar esta página.</p><a class="btn pri" href="#inicio">Ir al inicio</a></div>`}
 $('#mn').innerHTML=h;setMeta();afterRender();if(keep)window.scrollTo(0,sc);save()}
function afterRender(){const r=route();const f=AFTER[r.n];if(f)try{f()}catch(e){console.error(e)}
 $$('details[data-lazyd]').forEach(d=>d.addEventListener('toggle',()=>{const v=$('.vid',d);if(d.open&&v&&v.dataset.lazy){v.dataset.lazy='';v.innerHTML='<span>Vídeo de demostración (ficticio). En una tienda real se cargaría aquí.</span>'}},{once:true}));
 railArrows();backNotice()}
/* Flechas de los carriles: centradas en la foto de la tarjeta y apagadas al llegar a un extremo */
function railArrows(){requestAnimationFrame(()=>$$('.rail').forEach(r=>{const h=$('.hs',r),t=$('.hs .tile',r);if(!h)return;if(t){const y=t.getBoundingClientRect(),z=r.getBoundingClientRect();r.style.setProperty('--tc',Math.round(y.top-z.top+y.height/2)+'px')}
  const upd=()=>{const max=h.scrollWidth-h.clientWidth-2,l=$('.ar.l',r),rr=$('.ar.r',r);if(l){l.disabled=h.scrollLeft<=2}if(rr){rr.disabled=h.scrollLeft>=max}r.classList.toggle('nosc',max<=0)};
  if(!h.dataset.arw){h.dataset.arw=1;h.addEventListener('scroll',upd,{passive:true})}upd()}))}
window.addEventListener('resize',()=>{clearTimeout(window.__raT);window.__raT=setTimeout(railArrows,120)});
function backNotice(){const n=$('#notice');if(!n||!loggedIn())return;const a=S.alerts.find(x=>x.uid===S.me&&x.estado==='enviado'&&!x.visto);if(!a){n.style.display='none';return}const p=PM[a.pid];if(!p)return;
 n.style.display='flex';n.innerHTML=`<div class="tile">${art(p,colHex(p.col[0]))}</div><div class="stack" style="gap:4px;flex:1"><b>¡Ha vuelto!</b><span>${esc(p.n)} · talla ${a.sz}</span><a class="btn sm pri" href="#producto-${p.id}" data-a="noticeok" data-id="${a.id}">Verla</a></div><button class="ib" data-a="noticeok" data-id="${a.id}" aria-label="Cerrar aviso">${ic('x')}</button>`}
function closeAll(){drawer(false);closeModal();mobMenu(false)}
function qtyOf(el){return el.closest('.qty').querySelector('input')}
function rerenderCart(){chrome();if($('#drw').classList.contains('on'))drawer(true);const n=route().n;if(n==='cesta'||n==='pago')render(1)}
function addFromCard(btn){const art_=btn.closest('.pc'),id=btn.dataset.id,p=PM[id];let sz=btn.dataset.sz||'';const sel=art_.querySelector('[data-r="sz"]');if(sel)sz=sel.value;
 if(!sz){toast('Elige una talla');if(sel){sel.focus();sel.style.outline='3px solid var(--dng)'}return}
 const q=parseInt((art_.querySelector('[data-r="q"]')||{}).value,10)||1;if(onCartPage()){if(cartAdd(id,sz,q)){chrome();toast('Añadido a la cesta: '+p.n)}return}
 withDots(btn,()=>{if(!cartAdd(id,sz,q))return false;chrome();showAdded(id,sz,q);return true})}
function alertFor(pid,email,sizes){const p=PM[pid];let n=0;sizes.forEach(s=>{if(addAlert(pid,s,email))n++});if(n){toast('Te avisaremos cuando vuelva');return true}toast('Escribe un correo válido');return false}
function outSizes(p){const o=p.sizes.filter(s=>stockOf(p,s)<=0);return o.length?o:p.sizes}
function act(a,id,el,e){
 if(adminAct(a,id,el))return;
 switch(a){
 case'none':break;
 case'newnote':noteModal();break;
 case'savenote':{const t=$('#nx').value.trim();if(!t){toast('Escribe la nota antes de guardar');$('#nx').focus();break}const n={id:'n'+Date.now(),by:S.me,tipo:$('#nt').value,texto:t,ctx:ctxNow(),estado:'pendiente',fecha:today()};S.notes.push(n);if(!me().owner)S.reviews[n.id]='pendiente';DT.sel=null;closeModal();toast(me().owner?'Nota guardada':'Nota guardada. Pendiente de revisión');save();if(route().n==='dev')render(1);break}
 case'delnote':{const i=S.notes.findIndex(n=>n.id===id),n=S.notes[i];if(!n||n.by!==S.me)break;S.notes.splice(i,1);const rv=S.reviews[id];delete S.reviews[id];DT.sel=null;render(1);toast('Nota borrada',()=>{S.notes.splice(i,0,n);if(rv)S.reviews[id]=rv;DT.sel=null;render(1)});break}
 case'rvok':S.reviews[id]='aprobada';DT.sel=null;toast('Nota aprobada');render(1);break;
 case'rvno':S.reviews[id]='descartada';DT.sel=null;toast('Nota descartada');render(1);break;
 case'devok':S.users.find(u=>u.id===id).dev='si';toast('Acceso aprobado');render(1);break;
 case'devno':S.users.find(u=>u.id===id).dev='no';toast('Solicitud rechazada');render(1);break;
 case'reqdev':me().dev='pide';toast('Solicitud enviada');render(1);break;
 case'copy':{const t=buildPrompt(DT.sel);const ok=()=>toast('Prompt copiado');try{navigator.clipboard.writeText(t).then(ok,selPrompt)}catch(err){selPrompt()}break}
 case'closever':confirmModal('Subir a v'+bump(S.version),`Se marcarán ${DT.sel.length} notas como hechas y se apuntarán como mejoras de la nueva versión. Hazlo cuando Claude haya aplicado los cambios.`,'dover','Subir versión');break;
 case'dover':{const nx=bump(S.version),ns=S.notes.filter(n=>DT.sel.includes(n.id));ns.forEach(n=>{n.estado='hecha';n.resueltaEn=nx});S.versions.unshift({v:nx,fecha:today(),items:ns.map(n=>`[${n.tipo}] ${n.texto}`)});S.version=nx;DT.sel=null;closeModal();nav('dev-ver');break}
 case'guide':if(id==='dev'&&!isDev())toast('Necesitas acceso de desarrollador');else guideModal(id);break;
 case'wipe':confirmModal('Restablecer demo','Se borrarán notas, usuarios, favoritos, pedidos y ajustes de este navegador.','dowipe','Restablecer',1);break;
 case'dowipe':try{localStorage.removeItem(KEY)}catch(x){}loadState();applyOverrides();closeModal();nav('inicio');render();break;
 case'mclose':closeModal();break;
 case'undo':if(undoFn)undoFn();$('#toast').classList.remove('on');break;
 /* cabecera y menús */
 case'claimfull':{const b=$('#claimfull');b.textContent=vars(S.cfg.claims[+id]);b.style.display=b.style.display==='block'?'none':'block';break}
 case'cartopen':drawer(true);break;case'cartclose':drawer(false);break;
 case'dq':dqty(+id,+el.dataset.d);break;case'dcrm':dremove(+id);break;case'dundo':dUndo();break;case'dclr':DRW.conf=true;drwRender();{const b=$('#drw .conf button');b&&b.focus()}break;case'dclrno':DRW.conf=false;drwRender();break;case'dclry':dclear();break;
 case'addclose':closeAdded();break;case'addview':closeAdded(1);setTimeout(()=>drawer(true),200);break;
 case'devtools':{const on=localStorage.getItem('clothshop.devtools')!=='1';try{localStorage.setItem('clothshop.devtools',on?'1':'0')}catch(e){}chrome();measureTop();live('Herramientas de desarrollador '+(on?'activadas':'desactivadas'));break}
 case'mobopen':mobMenu(true);break;case'mobclose':mobMenu(false);break;case'mobsearch':mobMenu(true,true);break;
 case'sugclose':{SO=false;SOF=0;const s=$('#sug');if(s)s.innerHTML='';mobMenu(false);break}
 case'sugall':{SO=false;SOF=0;F.q=($('#q')||{}).value||'';F.key='';mobMenu(false);const s=$('#sug');if(s)s.innerHTML='';nav('buscar');break}
 case'expand':if(mqD.matches&&scrollY>COLY){FORCE=true;yF=scrollY;setCol(false)}searchToggle(true);break;
 case'sclose':searchToggle(false);break;
 case'umenu':{const w=el.closest('.um'),o=!w.classList.contains('open');$$('.um.open').forEach(x=>x!==w&&setUM(x,false));setUM(w,o);break}
 case'umlog':AC.tab=id;break;
 case'tmode':setTheme(document.documentElement.dataset.theme==='light'?'dark':'light',el);break
 case'noticeok':{const a=S.alerts.find(x=>x.id===id);if(a)a.visto=1;save();backNotice();break}
 /* catálogo */
 case'fav':{const d=D(),i=d.fav.indexOf(id);if(i>=0)d.fav.splice(i,1);else d.fav.push(id);save();toast(i>=0?'Quitada de favoritos':'Guardada en favoritos');render(1);break}
 case'cadd':addFromCard(el);break;
 case'qm':case'qp':{const i=qtyOf(el);i.value=Math.max(1,(parseInt(i.value,10)||1)+(a==='qp'?1:-1));break}
 case'rl':case'rr':{const h=el.closest('.rail').querySelector('.hs');h.scrollBy({left:(a==='rr'?1:-1)*h.clientWidth*.8,behavior:'smooth'});break}
 case'bl':case'br':{const b=$('#brands');if(b)b.scrollBy({left:(a==='br'?1:-1)*b.clientWidth*.8,behavior:'smooth'});break}
 case'more':{const t=$(el.dataset.sel||'#'+id);if(t)t.classList.remove('cl');el.remove();break}
 case'slide':HU=Date.now();heroGo(+id);break;case'hot':hotOpen(el);break;case'hotclose':hotClose();break;
 case'hsg':{HS.g=id;const sec=el.closest('section');const sg=el.closest('.seg');sg.dataset.v=id;$$('button',sg).forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.id===id)));const o=$('.catg',sec);const t=document.createElement('div');t.innerHTML=catsHTML(id);o.replaceWith(t.firstChild);break}
 case'gen':{F.g=id;F.page=1;refreshList();break}
 case'fpanel':F.panel=!F.panel;refreshList();break;
 case'fclear':F.sel={};F.tog={};F.min=0;F.max=200;F.page=1;refreshList();break;
 case'fx':{const s=F.sel[el.dataset.k]||[];const i=s.indexOf(el.dataset.v);if(i>=0)s.splice(i,1);F.page=1;refreshList();break}
 case'ft':F.tog[el.dataset.k]=false;F.page=1;refreshList();break;
 case'fp':F.min=0;F.max=200;F.page=1;refreshList();break;
 case'fpin':{e.preventDefault();const d=D();d.pins=d.pins||[];const i=d.pins.indexOf(id);if(i>=0){d.pins.splice(i,1);toast('Filtro desfijado')}else{d.pins.push(id);toast('Filtro fijado arriba')}save();refreshList();break}
 case'page':F.page=+id;refreshList(true);break;
 /* ficha */
 case'psz':PS.sz=id;render(1);break;
 case'pqm':case'pqp':{PS.qty=Math.max(1,PS.qty+(a==='pqp'?1:-1));const i=$('#pq');if(i)i.value=PS.qty;break}
 case'padd':{const p=PM[id];const sz=PS.sz||(p.sizes.length===1?p.sizes[0]:'');if(!sz){toast('Elige una talla');const g=$('.sz');if(g){g.scrollIntoView({block:'center'});g.querySelector('button').focus()}break}if(onCartPage()){if(cartAdd(id,sz,PS.qty)){chrome();toast('Añadido a la cesta')}break}withDots(el,()=>{if(!cartAdd(id,sz,PS.qty))return false;chrome();showAdded(id,sz,PS.qty);return true});break}
 case'cadd2':withDots(el,()=>{if(!cartAdd(id,el.dataset.sz,1))return false;chrome();showAdded(id,el.dataset.sz,1);return true});break;
 case'fbsz':{const l=$('#fbl');if(l)l.classList.toggle('on');break}
 case'fbpick':PS.sz=id;render(1);break;
 case'alertp':{const p=PM[route().a];const m=loggedIn()?me().email:(($('#am')||{}).value||'').trim();if(!/^\S+@\S+\.\S+$/.test(m)){toast('Escribe un correo válido');const i=$('#am');if(i)i.focus();break}alertFor(p.id,m,PS.sz&&stockOf(p,PS.sz)<=0?[PS.sz]:outSizes(p));render(1);break}
 case'alertfav':{const p=PM[id];if(me().email){alertFor(id,me().email,outSizes(p));render(1)}else emailModal(id,outSizes(p)[0]);break}
 case'alertmail':{const [pid,sz]=id.split('|');const m=($('#am2')||{}).value.trim();if(!/^\S+@\S+\.\S+$/.test(m)){toast('Escribe un correo válido');break}closeModal();alertFor(pid,m,[sz]);render(1);break}
 case'zoom':{const z=$$('#gal [data-zoom]')[+id],im=z.querySelector('.pim'),s=im?`<img class="zmi" src="${im.getAttribute('src')}" alt="${esc(im.alt)}" width="768" height="1024">`:z.querySelector('svg').outerHTML;openModal(`<div class="row sb"><b>Foto ampliada</b><button class="btn sm" data-a="mclose">${ic('x',18)}Cerrar</button></div><div class="zmbox${im?' ph':''}">${s}</div>`);break}
 case'gth':{const g=$('#gal');g.scrollTo({left:g.clientWidth*(+id),behavior:'smooth'});break}
 case'gotoguide':{const d=$('#guia');if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})}break}
 case'dlguide':{const g=guideOf(PM[id]);const csv=[g.c1].concat(g.cols).join(';')+'\n'+g.rows.map(r=>r.join(';')).join('\n');try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='guia-de-tallas-'+id+'.csv';a.click()}catch(x){toast('Tu navegador no permite la descarga aquí')}break}
 case'anchor':{e.preventDefault();const t=document.getElementById(id);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});break}
 case'loadmap':{const m=$('#mapbox');m.innerHTML=`<iframe title="Mapa" loading="lazy" style="border:0;width:100%;min-height:240px" src="https://www.google.com/maps?q=${encodeURIComponent(id)}&output=embed"></iframe>`;break}
 /* cesta y pago */
 case'cqty':{const d=D(),l=d.cart[+id];if(!l)break;const p=PM[l.id],nq=l.q+(+el.dataset.d);if(nq<1){removeLine(+id);rerenderCart();toast('Has quitado '+p.n+' de la cesta',()=>{undoCart();rerenderCart()});break}l.q=Math.min(nq,Math.max(1,stockOf(p,l.sz)));save();rerenderCart();break}
 case'crm':{const d=D(),l=d.cart[+id],p=PM[l.id];removeLine(+id);rerenderCart();toast('Has quitado '+p.n+' de la cesta',()=>{undoCart();rerenderCart()});break}
 case'cclear':confirmModal('Vaciar la cesta','Se quitarán todos los productos. Podrás deshacerlo durante 30 minutos.','cclear2','Vaciar la cesta',1);break;
 case'cclear2':closeModal();clearCart();rerenderCart();break;
 case'undocart':undoCart();rerenderCart();break;
 case'coupon':{const c=($('#cup')||{}).value.trim().toUpperCase();if(!S.cfg.cupones.find(x=>x.c===c)){toast('Ese código no es válido');break}D().coupon=c;save();toast('Código aplicado');rerenderCart();break}
 case'place':placeOrder();break;
 /* cuenta */
 case'eye':{const i=el.parentElement.querySelector('input');i.type=i.type==='password'?'text':'password';break}
 case'actab':AC.tab=id;AC.err='';render(1);break;
 case'loginas':login(id);nav('cuenta');toast('Has iniciado sesión');break;
 case'logout':e.preventDefault();S.me='guest';save();nav('inicio');toast('Has cerrado sesión');break;
 case'addrrm':D().addr.splice(+id,1);save();render(1);break;
 case'devol':{pushMail(me().email,'Solicitud de devolución '+id,'cliente',mailHTML('Devolución '+id,'<p>Hemos recibido tu solicitud.</p>'));save();toast('Solicitud de devolución enviada (simulada)');break}
 case'ckacc':case'ckrej':S.ckc=a==='ckacc'?'all':'ess';save();$('#ck').remove();break;
 case'up':scrollTo({top:0,behavior:'smooth'});break;
 }}
document.addEventListener('click',e=>{const el=e.target.closest('[data-a]');if(!el)return;act(el.dataset.a,el.dataset.id,el,e)});
document.addEventListener('submit',e=>{const f=e.target.closest('form[data-f]');if(!f)return;e.preventDefault();const k=f.dataset.f;
 if(k==='gcfg')gsaveForm(f);else if(k==='login')doLogin(f);else if(k==='reg')doReg(f);else if(k==='cform')submitForm(f);
 else if(k==='glegal'){const l=S.cfg.legal[GS.legal];l.rev.unshift({f:new Date().toISOString(),x:l.x});l.rev=l.rev.slice(0,10);l.t=f.t.value;l.x=f.x.value;save();toast('Texto guardado');render(1)}
 else if(k==='addr'){const d=D();if(!f.dir.value.trim()||!f.cp.value.trim()){toast('Rellena dirección y código postal');return}d.addr.push({alias:f.alias.value||'Dirección',dir:f.dir.value,cp:f.cp.value,ciudad:f.ciudad.value,prov:f.prov.value});save();toast('Dirección guardada');render(1)}
 else if(k==='datos'){const u=me();u.name=f.nombre.value.trim()||u.name;u.email=f.email.value.trim()||u.email;if(f.pass.value)u.h=hash(f.pass.value);const d=D();d.datos={tel:f.tel.value,nif:f.nif.value};save();toast('Datos guardados');render(1)}});
document.addEventListener('input',e=>{const el=e.target,i=el.dataset.i;if(!i)return;
 switch(i){
 case'sug':{$('#sug').innerHTML=sugHTML(el.value);F.q=el.value;break}
 case'mobq':{let b=$('#mobsug');if(!b){b=document.createElement('div');b.id='mobsug';$('#mob nav').before(b)}b.innerHTML=sugHTML(el.value);F.q=el.value;break}
 case'fs':{const q=norm(el.value);$$('#o-'+el.dataset.k+' .chk').forEach(c=>c.style.display=c.dataset.t.includes(q)?'':'none');break}
 case'pq':PS.qty=Math.max(1,parseInt(el.value,10)||1);break;
 case'cm':PS.calc.m=el.value;$('#calcout').innerHTML=calcOut(PM[route().a]);break;
 case'cu':PS.calc.u=Math.max(1,Math.min(30,parseInt(el.value,10)||1));$('#calcout').innerHTML=calcOut(PM[route().a]);break;
 case'co':CO.d[el.dataset.k]=el.dataset.k==='nif'?el.value.toUpperCase():el.value;if(CO.errs[el.dataset.k]){delete CO.errs[el.dataset.k];const f=el.closest('.fld');f.classList.remove('err');const m=$('.em',f);if(m)m.remove()}break;
 case'gtest':{const r=searchProds(el.value);$('#gres').innerHTML=r.length?r.map(p=>esc(p.n)).join('<br>'):'Sin resultados.';break}
 case'psel':break;
 }});
document.addEventListener('change',e=>{const el=e.target,i=el.dataset.i;
 if(el.dataset.r==='sz'){el.style.outline='';return}
 if(!i)return;
 switch(i){
 case'fc':{const k=el.dataset.k,v=el.dataset.v,s=F.sel[k]||(F.sel[k]=[]);const x=s.indexOf(v);if(el.checked&&x<0)s.push(v);if(!el.checked&&x>=0)s.splice(x,1);F.page=1;refreshList();break}
 case'sort':F.sort=el.value;F.page=1;refreshList();break;
 case'pmin':F.min=Math.max(0,parseInt(el.value,10)||0);if(F.min>F.max)F.max=200;F.page=1;refreshList();break;
 case'pmax':F.max=el.value===''?200:Math.max(0,parseInt(el.value,10)||0);F.page=1;refreshList();break;
 case'ftog':F.tog[el.dataset.k]=el.checked;F.page=1;refreshList();break;
 case'cf':PS.calc.fit=el.value;$('#calcout').innerHTML=calcOut(PM[route().a]);break;
 case'cmo':PS.calc.mo=+el.value;$('#calcout').innerHTML=calcOut(PM[route().a]);break;
 case'csz':PS.calc.sz=el.value;$('#calcout').innerHTML=calcOut(PM[route().a]);break;
 case'psel':{const s=DT.sel||(DT.sel=[]);const x=s.indexOf(el.dataset.id);if(el.checked&&x<0)s.push(el.dataset.id);if(!el.checked&&x>=0)s.splice(x,1);render(1);break}
 case'cof':CO.d.factura=el.checked;render(1);break;
 case'cop':CO.d.prov=el.value;render(1);break;
 case'copa':CO.d.pais=el.value;CO.d.prov=el.value==='PT'?'Portugal continental':'Valencia';render(1);break;
 case'coe':CO.envio=el.value;render(1);break;
 case'cop2':CO.pago=el.value;render(1);break;
 case'accsel':if(el.value==='__out'){act('logout','',el,e)}else nav('cuenta'+(el.value?'-'+el.value:''));break;
 case'ostate':{const o=S.orders.find(x=>x.n===el.dataset.id);o.estado=el.value;save();toast('Estado actualizado');break}
 case'hdesc':{const f=S.fichas[el.dataset.id]||(S.fichas[el.dataset.id]={});f.hideDesc=el.checked;PM[el.dataset.id].hideDesc=el.checked;save();toast('Guardado');render(1);break}
 case'gotro':{S.cfg.otros[+el.dataset.id][2]=el.checked?1:0;save();break}
 }});
document.addEventListener('toggle',e=>{const d=e.target;if(!d.dataset||!d.dataset.fk)return;const k=d.dataset.fk,a=(x,v)=>{const i=x.indexOf(v);if(i<0)x.push(v)},r=(x,v)=>{const i=x.indexOf(v);if(i>=0)x.splice(i,1)};if(d.open){a(F.open,k);r(F.shut,k)}else{r(F.open,k);a(F.shut,k)}},true);
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&(e.target.id==='q'||e.target.id==='mq')){e.preventDefault();F.q=e.target.value;F.key='';closeAll();const s=$('#sug');if(s)s.innerHTML='';nav('buscar')}
 if(e.key==='Escape'){if($('#modal').classList.contains('on'))closeModal();else if(HOT.open)hotClose();else if(AN.open)closeAdded();else if(DRW.open)drawer(false);else if($('#mob').classList.contains('on'))mobMenu(false);const s=$('#sug');if(s)s.innerHTML='';if(SO)searchToggle(false);$$('.um.open').forEach(w=>setUM(w,false))}});
document.addEventListener('click',e=>{if(!e.target.closest('.sbox')){const s=$('#sug');if(s&&s.innerHTML)s.innerHTML=''}if(e.target.id==='modal')closeModal();});
window.addEventListener('hashchange',()=>withLoader(()=>{closeAll();render();const r=route();if(!['cookies','plazos-de-entrega','metodos-de-pago'].includes(r.n))window.scrollTo({top:0,behavior:'instant'})}));
/* Cabecera fija con plegado. #topsp reserva siempre la altura completa, así que cambiar la clase «col»
   nunca modifica la altura de la página (antes provocaba un bucle: plegar → el scroll se reajustaba → desplegar). */
let COLY=1e9,lastY=0,FORCE=false,yF=0,CGT=0,CGA=[];
const EASE='cubic-bezier(.4,.1,.2,1)';
/* Pliega/despliega la cabecera animando altura, logo y menú. No altera la altura de la página (la reserva #topsp). */
function setCol(want){const t=$('#top');if(t.classList.contains('col')===want)return;
 const red=matchMedia('(prefers-reduced-motion:reduce)').matches,anim=!red&&mqD.matches,els=[$('#claims'),$('#mrow')],T=360;
 const lgM=t.querySelector('.mainrow .lg'),lgB=t.querySelector('.band .bl .lg'),rb=lgB?lgB.getBoundingClientRect():null,rm=lgM?lgM.getBoundingClientRect():null;
 const cur=els.map(e=>{const s=getComputedStyle(e);return{h:e.offsetHeight,o:parseFloat(s.opacity),pt:s.paddingTop,pb:s.paddingBottom}});
 CGA.forEach(a=>a.cancel());CGA=[];t.classList.add('cg');clearTimeout(CGT);
 t.classList.toggle('col',want);
 if(anim){
  els.forEach((e,i)=>{const s=getComputedStyle(e),c=cur[i],from={maxHeight:c.h+'px',opacity:c.o,paddingTop:c.pt,paddingBottom:c.pb,visibility:'visible'},
   to=want?{maxHeight:'0px',opacity:0,paddingTop:'0px',paddingBottom:'0px',visibility:'visible'}:{maxHeight:e.offsetHeight+'px',opacity:1,paddingTop:s.paddingTop,paddingBottom:s.paddingBottom,visibility:'visible'};
   CGA.push(e.animate(want?[from,{...to,opacity:0,offset:.5},to]:[from,to],{duration:T,easing:EASE,fill:'backwards'}))});
  const fly=(el,from)=>{if(!el||!from)return;const r=el.getBoundingClientRect();if(!r.width)return;
   CGA.push(el.animate([{transformOrigin:'0 0',transform:`translate(${from.left-r.left}px,${from.top-r.top}px) scale(${from.width/r.width})`},{transformOrigin:'0 0',transform:'none'}],{duration:T,easing:EASE,fill:'backwards'}))};
  if(want)fly(lgB,rm);else fly(lgM,rb)}
 $$('.um.open').forEach(w=>setUM(w,false));
 if(want&&SO){SO=false;SOF=0;sAnim=false;const mr=$('#mrow');mr.classList.remove('so','sx','ms');const b=mr.querySelector('.sbt');if(b){b.dataset.a='expand';b.setAttribute('aria-label','Buscar');b.setAttribute('aria-expanded','false');b.innerHTML=ic('search')}const sg=$('#sug');if(sg)sg.innerHTML=''}
 CGT=setTimeout(()=>{t.classList.remove('cg');CGA=[];measureTop()},T+60)}
/* Histéresis: se pliega pasados COLY+24 px y se despliega al volver a COLY (plegado antes de COLY dejaría un hueco). Evita el parpadeo al hacer scroll cerca del umbral. */
function onScroll(){const y=scrollY,isCol=$('#top').classList.contains('col');
 if(FORCE){if(y>yF+8||y<=COLY)FORCE=false;else if(y<yF)yF=y}
 setCol(mqD.matches&&!FORCE&&y>(isCol?COLY:COLY+24));
 $('#up').classList.toggle('on',y>600);lastY=y}
const VH0={w:0,h:0};
function measureTop(){const t=$('#top');if(!t||t.classList.contains('col')||t.classList.contains('cg'))return;
 $('#topsp').style.height=t.offsetHeight+'px';document.documentElement.style.setProperty('--hh',t.offsetHeight+'px');document.documentElement.style.setProperty('--cw',document.documentElement.clientWidth+'px');if(!VH0.w||VH0.w!==innerWidth){VH0.w=innerWidth;VH0.h=innerHeight;document.documentElement.style.setProperty('--vh0',VH0.h+'px')}COLY=mqD.matches?$('#claims').offsetHeight+$('#mrow').offsetHeight:1e9;onScroll()}
window.addEventListener('scroll',onScroll,{passive:true});window.addEventListener('resize',measureTop);
if(window.ResizeObserver)new ResizeObserver(measureTop).observe($('#top'));

/* ---------- banner rojo: desplazamiento continuo, arrastrable; tras tocarlo espera 5 s para reanudar ---------- */
const MQ={x:0,hold:0,drag:null,hover:false,last:0,speed:45,wait:5000};
function mqApply(){const t=$('#claims .trk');if(!t)return;const h=t.scrollWidth/2;if(h>0)MQ.x=((MQ.x%h)+h)%h;t.style.transform=`translate3d(${-MQ.x}px,0,0)`}
function mqTick(ts){const dt=Math.min(.05,(ts-(MQ.last||ts))/1000);MQ.last=ts;
 if(!MQ.drag&&!MQ.hover&&ts>MQ.hold&&!matchMedia('(prefers-reduced-motion:reduce)').matches)MQ.x+=MQ.speed*dt;
 mqApply();requestAnimationFrame(mqTick)}
(()=>{const c=$('#claims');if(!c)return;const hold=()=>{MQ.hold=performance.now()+MQ.wait};
 c.addEventListener('mouseenter',()=>MQ.hover=true);c.addEventListener('mouseleave',()=>MQ.hover=false);
 c.addEventListener('pointerdown',e=>{if(e.button>0)return;MQ.drag={x:e.clientX,x0:MQ.x};c.classList.add('dg');try{c.setPointerCapture(e.pointerId)}catch(_){}});
 c.addEventListener('pointermove',e=>{if(MQ.drag){MQ.x=MQ.drag.x0-(e.clientX-MQ.drag.x);hold()}});
 const up=()=>{if(MQ.drag){MQ.drag=null;c.classList.remove('dg');hold()}};
 c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up);
 c.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)){e.preventDefault();MQ.x+=e.deltaX;hold()}},{passive:false});
 requestAnimationFrame(mqTick)})();
/* arrastre con ratón en carruseles */
(()=>{let d=null,moved=false;document.addEventListener('mousedown',e=>{const h=e.target.closest('[data-drag]');if(!h||e.target.closest('input,select,button'))return;d={h,x:e.pageX,l:h.scrollLeft};moved=false;h.style.scrollSnapType='none'});
 document.addEventListener('mousemove',e=>{if(!d)return;const dx=e.pageX-d.x;if(Math.abs(dx)>4)moved=true;d.h.scrollLeft=d.l-dx});
 document.addEventListener('mouseup',()=>{if(d){d.h.style.scrollSnapType='';d=null}});
 document.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 document.addEventListener('mousemove',e=>{const z=e.target.closest&&e.target.closest('[data-zoom]');if(!z||!matchMedia('(hover:hover)').matches)return;const s=z.querySelector('.pim,svg');if(!s)return;const r=z.getBoundingClientRect();s.style.transformOrigin=((e.clientX-r.left)/r.width*100)+'% '+((e.clientY-r.top)/r.height*100)+'%';s.style.transform='scale(1.6)'});
 document.addEventListener('mouseout',e=>{const z=e.target.closest&&e.target.closest('[data-zoom]');if(z){const s=z.querySelector('.pim,svg');if(s)s.style.transform=''}})})();
function cookieBanner(){if(S.ckc)return;const b=document.createElement('div');b.className='ck';b.id='ck';b.setAttribute('role','dialog');b.setAttribute('aria-label','Cookies');b.innerHTML=`<p>Usamos almacenamiento local para tu cesta y tus favoritos. No hay cookies de seguimiento. <a href="#cookies">Más información</a></p><div class="row"><button class="btn" data-a="ckrej">Rechazar las no esenciales</button><button class="btn" data-a="ckacc">Aceptar todas</button></div>`;document.body.appendChild(b)}
function hideLoader(){const l=$('#loader');if(l)l.classList.add('off')}
function init(){loadState();applyOverrides();
 if(S.cfg.guiaAuto)P.forEach(p=>{if(guideStatus(p)==='arreglar')guideFix(p)});
 const nav_=performance.getEntriesByType&&performance.getEntriesByType('navigation')[0];const back=nav_&&nav_.type==='back_forward';
 render();cookieBanner();
 const wa=$('#wa');wa.href=waUrl('tienda');
 setTimeout(hideLoader,back?0:LDR_MIN);setTimeout(hideLoader,8000);
 setInterval(()=>{const n=stockCron();if(n&&route().n!=='pago'){backNotice()}},60000)}
window.addEventListener('DOMContentLoaded',init);

/* selector Mujer/Hombre: también se cambia arrastrando */
(function(){let g=null;
 document.addEventListener('pointerdown',e=>{const s=e.target.closest&&e.target.closest('.seg.slide');if(!s)return;g={s,x:e.clientX,id:e.pointerId,on:false,v:s.dataset.v}},{passive:true});
 document.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x;if(!g.on){if(Math.abs(dx)<10)return;g.on=true;g.s.classList.add('drg');try{g.s.setPointerCapture(e.pointerId)}catch(_){}}
  const r=g.s.getBoundingClientRect(),h=r.width/2,base=g.v==='hombre'?h:0;let x=Math.max(0,Math.min(h,base+dx));g.s.style.setProperty('--sx',x+'px')});
 function end(e){if(!g||e.pointerId!==g.id)return;const o=g;g=null;if(!o.on)return;const s=o.s;s.classList.remove('drg');
  const x=parseFloat(s.style.getPropertyValue('--sx'))||0,h=s.getBoundingClientRect().width/2,v=x>h/2?'hombre':'mujer';s.style.removeProperty('--sx');
  if(e.type==='pointerup'&&v!==o.v){const b=s.querySelector(`[data-id="${v}"]`);b&&b.click()}window.__segSup=true;setTimeout(()=>window.__segSup=false,80)}
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
 document.addEventListener('click',e=>{if(window.__segSup&&e.target.closest&&e.target.closest('.seg.slide')){e.preventDefault();e.stopPropagation()}},true);
})();
