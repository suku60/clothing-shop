"use strict";
/* Cabecera, menú, buscador, portada, listados, tarjetas y ficha de producto. */
const VIEWS={},AFTER={};
let SO=false,SOF=0,claimTimer=null,brandTimer=null,io=[];
const HS={g:'mujer'},PS={sz:'',qty:1,calc:{m:'',fit:'normal',u:8,mo:12,sz:''},pid:''};
let F={key:'',sel:{},tog:{},g:'',sort:'rel',page:1,min:0,max:200,q:'',panel:false,open:[],shut:[]};
function resetF(key){F={key,sel:{},tog:{},g:'',sort:'rel',page:1,min:0,max:200,q:key==='buscar'?F.q:'',panel:false,open:[],shut:[]}}

/* ---------- cabecera ---------- */
const MENU=()=>{return[{t:'Mujer',u:'cat-mujer',mega:'mujer'},{t:'Hombre',u:'cat-hombre',mega:'hombre'},{t:'Marcas',u:'marcas'}]};
const ESP=[['novedades','Novedades','plus'],['rebajas','Rebajas','down'],['frio','Para el frío','sun']];
function megaHTML(g){const cs=visibleCats().filter(c=>c.p===g);return`<div class="mega"><a class="all" href="#cat-${g}">Ver todo para ${GENS[g].toLowerCase()}</a><div class="cols">${cs.map(c=>`<a href="#cat-${c.id}">${c.n}</a>`).join('')}</div><div class="esp">${ESP.map(e=>`<a href="#esp-${e[0]}-${g}">${ic(e[2],16)}${e[1]}</a>`).join('')}</div></div>`}
function umenu(){const DTON=localStorage.getItem('clothshop.devtools')==='1',DEVT=isDev()||isGestor()?`<button role="menuitemcheckbox" aria-checked="${DTON}" data-a="devtools">${ic('code',18)}Herramientas de desarrollo<small>${DTON?'Activas':'Inactivas'}</small></button>`:'';const VON=hvOn(),dk=document.documentElement.dataset.theme!=='light',TH=`<button role="menuitem" data-a="tmode">${ic(dk?'sun':'moon',18)}Tema ${dk?'claro':'oscuro'}</button><button role="menuitemcheckbox" aria-checked="${VON}" data-a="vsel">${ic('grid',18)}Selectores de variación<small>${VON?'Activos':'Inactivos'}</small></button>`,L=(h,t,i)=>`<a role="menuitem" href="${h}">${ic(i,18)}${t}</a>`;
 if(loggedIn())return`<div class="uh">Hola, <b>${esc(me().name)}</b></div>${L('#cuenta','Mi cuenta','user')}${L('#cuenta-pedidos','Pedidos','bag')}${L('#cuenta-direcciones','Direcciones','pin')}${L('#cuenta-favoritos','Favoritos','heart')}${L('#cuenta-datos','Datos y contraseña','lock')}<div class="sep"></div>${TH}${DEVT}<button role="menuitem" data-a="logout">${ic('back',18)}Cerrar sesión</button><div class="sep"></div><div class="ver" role="presentation">v${THEME_V}</div>`;
 return`${L('#acceso" data-a="umlog" data-id="login','Iniciar sesión','user')}${L('#acceso" data-a="umlog" data-id="reg','Crear cuenta','plus')}<div class="sep"></div>${L('#mi-lista','Mi lista de favoritos','heart')}${TH}<div class="sep"></div><div class="ver" role="presentation">v${THEME_V}</div>`}
function chrome(){const u=me(),t=cartTotals(),nf=D().fav.length;
 const DT_ON=localStorage.getItem('clothshop.devtools')==='1';
 const dev=DT_ON&&(isDev()||isGestor())?`<span class="mut" style="font-weight:700">Equipo:</span>${isDev()?`<button class="btn sm" data-a="newnote">${ic('pencil',18)}Nota</button><a class="btn sm" href="#dev">${ic('code',18)}Dev</a>`:''}${isGestor()?`<a class="btn sm" href="#gestion">${ic('gear',18)}Gestión</a>`:''}<span class="ver">v${S.version}</span><span class="mut" style="margin-left:auto">${esc(u.name)}</span>`:'';
 $('#devbar').innerHTML=dev;$('#devbar').style.display=dev?'flex':'none';
 const env=DT_ON&&isGestor()&&S.cfg.entorno==='pruebas'?'<div id="envbar">Entorno de pruebas · acceso restringido · los correos no se envían</div>':'';$('#envbar').outerHTML=`<div id="envbar" style="display:${env?'block':'none'}">${env?'Entorno de pruebas · acceso restringido · los correos no se envían':''}</div>`;
 const cl=S.cfg.claims.map(c=>vars(c)),rp=Math.max(3,Math.ceil(8/Math.max(1,cl.length))),seg=cl.map(c=>`<span class="ci">${esc(c)}</span><i class="dot" aria-hidden="true"></i>`).join('').repeat(rp);
 $('#claims').innerHTML=cl.length?`<div class="trk" aria-label="${esc(cl.join('. '))}"><div class="hf">${seg}</div><div class="hf" aria-hidden="true">${seg}</div></div>`:'';
 clearInterval(claimTimer);if(window.mqApply)mqApply();
 const dk=document.documentElement.dataset.theme!=='light',icons=`<button class="ib th" data-a="tmode" aria-label="Cambiar a tema ${dk?'claro':'oscuro'}" title="Tema ${dk?'claro':'oscuro'}">${ic(dk?'sun':'moon')}</button><div class="um"><button class="ib us" data-a="umenu" aria-label="Cuenta" aria-haspopup="menu" aria-expanded="false">${ic('user')}</button><div class="umm" role="menu" aria-label="Cuenta">${umenu()}</div></div><a class="ib" href="#mi-lista" aria-label="Favoritos">${ic('heart')}${nf?`<span class="bdg">${nf}</span>`:''}</a><button class="ib" data-a="cartopen" aria-label="Cesta${t.n?', '+t.n+(t.n===1?' producto':' productos'):''}">${ic('bag')}${t.n?`<span class="bdg" aria-hidden="true">${t.n}</span>`:''}</button>`;
 const sbt=`<button class="ib sbt" data-a="${SO?'sclose':'expand'}" aria-label="${SO?'Cerrar buscador':'Buscar'}" aria-expanded="${SO}">${ic(SO?'x':'search')}</button>`;
 $('#mrow').className='mainrow'+(SO?(matchMedia('(min-width:900px)').matches?' so sx':' ms'):'');
 $('#mrow').innerHTML=`<div class="ml"><button class="ib hamb" data-a="mobopen" aria-label="Abrir menú">${ic('menu')}</button></div><a class="logo" href="#inicio" aria-label="Disobedient, inicio"><img class="lg" src="img/disobedient.png" alt="Disobedient"><img class="lgm" src="img/mark.png" alt="" aria-hidden="true"></a>
 <div class="sbox" role="search"><span class="si">${ic('search')}</span><input type="search" id="q" data-i="sug" placeholder="Busca sudaderas, lavado ácido, cargo…" autocomplete="off" aria-label="Buscar" value="${esc(route().n==='buscar'?F.q:'')}"><div id="sug"></div></div>
 <div class="mr">${sbt}${icons}</div>`;
 if(SO&&!SOF){SOF=1;const q=$('#q');if(q)q.focus()}
 $('#band').innerHTML=`<div class="bl"><a class="logo" href="#inicio" aria-label="Disobedient, inicio"><img class="lg" src="img/disobedient.png" alt="Disobedient"></a></div><ul id="mnu">${MENU().map(m=>`<li><a href="#${m.u}"><span>${m.t}</span></a>${m.mega?megaHTML(m.mega):''}</li>`).join('')}</ul>
 <div class="br"><button class="ib" data-a="expand" aria-label="Buscar">${ic('search')}</button>${icons}</div>`;
 $('#ft').innerHTML=footer();document.body.classList.toggle('hasbar',route().n==='producto')}
function footer(){return`<div><a class="logo" href="#inicio" style="color:inherit"><img class="lg" src="img/disobedient.png" alt="Disobedient"></a><p style="margin-top:10px;max-width:320px">Tienda de ropa ficticia de demostración. Ropa underground para mujer y hombre.</p></div>
 <div><b class="fh">Tienda</b><a href="#tienda">Toda la tienda</a><a href="#cat-mujer">Mujer</a><a href="#cat-hombre">Hombre</a><a href="#marcas">Marcas</a><a href="#nosotros">Nosotros</a><a href="#tiendas">Tiendas</a><a href="#contacto">Contacto</a></div>
 <div><b class="fh">Legal</b><a href="#legal-aviso">Aviso legal</a><a href="#legal-privacidad">Privacidad</a><a href="#cookies">Política de cookies</a><a href="#legal-condiciones">Condiciones</a><a href="#legal-compromisos">Compromisos</a></div>
 <div class="mut" style="grid-column:1/-1;color:inherit;opacity:.7">© 2026 Disobedient · Tema v${THEME_V} · Plugin v${S.cfg.pluginV}</div>`}
function mobMenu(open,search){const m=$('#mob');if(!open){m.classList.remove('on');m.setAttribute('aria-hidden','true');return}
 m.setAttribute('aria-hidden','false');m.innerHTML=`<div class="mbk" data-a="mobclose"></div><aside class="mp"><div class="mh"><button class="ib" data-a="mobclose" aria-label="Cerrar menú">${ic('x')}</button><div class="sbox"><span class="si">${ic('search')}</span><input type="search" id="mq" data-i="mobq" placeholder="Buscar" aria-label="Buscar"></div></div><nav>${MENU().map(x=>x.mega?`<details><summary>${x.t}</summary><div class="sub"><a href="#${x.u}" data-a="mobclose">Ver todo para ${x.t.toLowerCase()}</a>${visibleCats().filter(c=>c.p===x.mega).map(c=>`<a href="#cat-${c.id}" data-a="mobclose">${c.n}</a>`).join('')}${ESP.map(e=>`<a href="#esp-${e[0]}-${x.mega}" data-a="mobclose">${e[1]}</a>`).join('')}</div></details>`:`<a href="#${x.u}" data-a="mobclose">${x.t}</a>`).join('')}<a href="${loggedIn()?'#cuenta':'#acceso'}" data-a="mobclose">${loggedIn()?'Mi cuenta':'Iniciar sesión'}</a><a href="#mi-lista" data-a="mobclose">Favoritos</a></nav></aside>`;
 requestAnimationFrame(()=>m.classList.add('on'));
 if(search)$('#mq').focus()}
function sugHTML(q){if(norm(q).length<2)return'';const s=suggest(q);let h='';
 if(s.prods.length)h+='<h4>Productos</h4>'+s.prods.map(p=>`<a href="#producto-${p.id}" data-a="sugclose"><span class="sug-t" style="background:${tint(colHex(p.col[0]))}">${art(p,colHex(p.col[0]))}</span><span>${esc(p.n)}<br><span class="mut">${eur(p.p)}</span></span></a>`).join('');
 if(s.cats.length)h+='<h4>Categorías</h4>'+s.cats.map(c=>`<a href="#cat-${c.id}" data-a="sugclose">${esc((c.g?GENS[c.g]+' · ':'')+c.n)}</a>`).join('');
 if(s.brands.length)h+='<h4>Marcas</h4>'+s.brands.map(b=>`<a href="#marca-${b.id}" data-a="sugclose">${esc(b.n)}</a>`).join('');
 return h?h+`<a href="#buscar" data-a="sugall">Ver todos los resultados de «${esc(q)}»</a>`:'<p class="mut" style="padding:10px">Sin sugerencias. Prueba con otra palabra.</p>'}

/* ---------- tarjeta de producto ---------- */
function tagsOf(p){return(sale(p)?'<span class="tag sale">Oferta</span>':'')+(isNew(p)?'<span class="tag new">Novedad</span>':'')}
function card(p,tags){const hex=colHex(p.col[0]),f=D().fav.includes(p.id),out=!inStock(p),b=brandOf(p);
 const vari=p.sizes.length>1&&p.t!=='s';
 const avs=p.sizes.filter(s=>stockOf(p,s)>0);
 let buy='';
 if(out)buy=`<div class="soon">Pronto disponible</div><a class="btn sm full" href="#producto-${p.id}">${ic('bell',16)}Avisarme</a>`;
 else if(p.clients&&!loggedIn())buy=`<a class="btn sm full" href="#acceso">${ic('lock',16)}Inicia sesión</a>`;
 else buy=`<div class="r1">${vari?`<select aria-label="Talla de ${esc(p.n)}" data-r="sz"><option value="">Talla</option>${avs.map(s=>`<option>${s}</option>`).join('')}</select>`:''}<span class="qty"><button data-a="qm" aria-label="Menos">–</button><input value="1" inputmode="numeric" aria-label="Unidades" data-r="q"><button data-a="qp" aria-label="Más">+</button></span></div><button class="addb ${vari?'grey':''}" data-a="cadd" data-id="${p.id}" ${vari?'':`data-sz="${p.sizes[0]}"`}>${ic('bag',16)}Añadir</button>`;
 return`<article class="pc" data-pid="${p.id}"><a class="lk" href="#producto-${p.id}" aria-label="${esc(p.n)}, ${eur(p.p)}"><div class="tile" style="background:var(--soft)">${art(p,hex)}</div><div class="info"><span class="nm">${esc(p.n)}</span><span class="pr"><span class="price">${eur(p.p)}</span>${p.o&&!out?`<span class="old">${eur(p.o)}</span>`:''}</span><span class="meta"><span>${esc(b?b.n:'Prenda')}</span><span class="ct">${esc(catName(p.c))}</span></span><span class="meta"><span class="fmt">${p.t==='s'?'Servicio':vari?p.sizes[0]+' – '+p.sizes[p.sizes.length-1]:p.sizes[0]}</span><span class="${p.pickup?'pk':''}">${p.pickup?'Solo en tienda':'Envío a domicilio'}</span></span></div></a>
 ${tags===false?'':`<div class="tags">${tagsOf(p)}</div>`}<button class="fav" data-a="fav" data-id="${p.id}" aria-pressed="${f}" aria-label="${f?'Quitar de favoritos':'Guardar en favoritos'}: ${esc(p.n)}">${ic('heart')}</button>
 <div class="buy">${buy}</div></article>`}
function rail(list,id){const l=list.filter(Boolean);if(!l.length)return'';return`<div class="rail" id="${id||''}"><button class="ar l" data-a="rl" aria-label="Anterior">${ic('back')}</button><div class="hs" data-drag>${l.map(p=>`<div>${card(p)}</div>`).join('')}</div><button class="ar r" data-a="rr" aria-label="Siguiente">${ic('next')}</button></div>`}

/* ---------- portada ---------- */
function slide(s,i){const hex=colHex(((P.find(p=>p.c===s.cat)||P[0]).col)[0]);const pa=P.find(p=>p.c===s.cat)||P[0];
 if(s.tipo===2&&PM[s.pid]){const p=PM[s.pid];return`<div class="sl" role="group" aria-label="Pantalla ${i+1}"><div class="tx"><h2>${esc(s.t)}</h2><p>${esc(vars(s.x))}</p><div class="row"><span class="hand">${esc(p.n)} · ${eur(p.p)}</span></div><a class="btn pri" href="#producto-${p.id}">${esc(s.bt||'Ver producto')}</a></div><div class="art">${art(p,colHex(p.col[0]))}</div></div>`}
 if(s.tipo===4){const mq=Array(4).fill(esc(s.t)).join('<i></i>');return`<div class="sl i4" role="group" aria-label="Pantalla ${i+1}" style="background-image:url('${esc(s.img||'img/hero-bg.jpg')}')"><div class="hmq" aria-hidden="true"><span>${mq}<i></i></span><span>${mq}<i></i></span></div><div class="tx"><h2>${esc(s.t)}</h2><p>${esc(vars(s.x))}</p><a class="btn pri" href="#${s.u||'tienda'}">${esc(s.bt||'Ver')}</a></div>${s.fg?`<span class="hcw" style="--ar:${s.ar||.75}"><img class="hc" src="${esc(s.fg)}" alt="" width="${Math.round(1000*(s.ar||.75))}" height="1000" decoding="async" ${i?'loading="lazy"':'fetchpriority="high"'}>${s.hot?`<button class="hot" data-a="hot" style="left:${s.hot[0]}%;top:${s.hot[1]}%" aria-label="Ver el detalle de la prenda"></button>`:''}</span>`:''}</div>`}
 if(s.tipo===3)return`<div class="sl i3" role="group" aria-label="Pantalla ${i+1}"><div class="full" style="background:${tint(hex)}">${art(pa,hex)}</div><div class="tx" style="position:absolute;left:22px;bottom:70px"><a class="btn pri" href="#${s.u||'tienda'}">${esc(s.bt||'Ver')}</a></div></div>`;
 const ov=(s.ov||[]).slice(0,4).map((o,k)=>`<span class="ov" style="top:${12+k*18}%;right:${6+(k%2)*22}%">${esc(o)}</span>`).join('');
 return`<div class="sl" role="group" aria-label="Pantalla ${i+1}"><div class="tx"><h2>${esc(s.t)}</h2><p>${esc(vars(s.x))}</p><a class="btn pri" href="#${s.u||'tienda'}">${esc(s.bt||'Ver más')}</a></div><div class="art">${art(pa,hex)}</div>${ov}</div>`}
function hero(sl){if(!sl.length)return'';return`<div class="hero" id="hero"><div class="trk" tabindex="0" aria-label="Pantallas destacadas">${sl.map(slide).join('')}</div>${sl.length<2?'':`<div class="dts">${sl.map((s,i)=>`<button data-a="slide" data-id="${i}" aria-label="Ir a la pantalla ${i+1}" ${i?'':'aria-current="true"'}></button>`).join('')}</div>`}</div>`}
const STARS=n=>'★'.repeat(n)+'☆'.repeat(5-n);
function catsHTML(g){const cs=visibleCats().filter(c=>c.p===g).slice(0,6);return`<ul class="catg" role="list">${cs.map(c=>{const p=P.find(x=>x.c===c.t&&x.g.includes(g))||P[0],hx=colHex(p.col[0]),n=P.filter(x=>x.c===c.t&&x.g.includes(g)).length;return`<li><a href="#cat-${c.id}"><span class="ga" aria-hidden="true">${art(p,hx)}</span><span class="cn">${c.n}</span><span class="cc">${n} ${n===1?'prenda':'prendas'}</span></a></li>`}).join('')}</ul>`}
function homeSec(id,t){const h=S.cfg.home,all=h.destacados.map(i=>PM[i]).filter(p=>p&&inStock(p));const destIds=new Set(all.map(p=>p.id));
 switch(id){
 case'slider':return hero(h.slider);
 case'ventajas':{const IK=['truck','lock','back','ruler'];return`<div class="adv clm">${h.ventajas.map((v,i)=>`<a class="card" href="#${v.u}"><span class="ci" aria-hidden="true">${ic(IK[i%4],24)}</span><span class="cb"><h3>${esc(v.t)}</h3><p class="mut">${esc(vars(v.x))}</p></span><span class="mi">Más info${ic('next',14)}</span></a>`).join('')}${h.ventajas.map((v,i)=>`<a class="card dup" href="#${v.u}" tabindex="-1" aria-hidden="true"><span class="ci">${ic(IK[i%4],24)}</span><span class="cb"><h3>${esc(v.t)}</h3><p class="mut">${esc(vars(v.x))}</p></span><span class="mi">Más info${ic('next',14)}</span></a>`).join('')}</div>`}
 case'descubre':{const g=HS.g;return`<h2>${esc(t)}</h2><div class="segw"><div class="seg slide" data-v="${g}" role="group" aria-label="Elegir sección"><button data-a="hsg" data-id="mujer" aria-pressed="${g==='mujer'}">Mujer</button><button data-a="hsg" data-id="hombre" aria-pressed="${g==='hombre'}">Hombre</button></div></div>${catsHTML(g)}`}
 case'destacados':return`<h2>${esc(t)}</h2>${rail(all,'rd')}`;
 case'novedades':{const n=P.filter(p=>isNew(p)||p.id>'p16'&&p.id<'p20').filter(p=>inStock(p)&&!destIds.has(p.id));const extra=[...P].reverse().filter(p=>inStock(p)&&!destIds.has(p.id)&&!n.includes(p)&&p.t!=='s');return`<h2>${esc(t)}</h2>${rail([...n,...extra].slice(0,8),'rn')}`}
 case'ocasion':return`<h2>${esc(t)}</h2><div class="row">${OCAS.map(o=>`<a class="btn" href="#esp-ocasion-${o}">${o.charAt(0).toUpperCase()+o.slice(1)}</a>`).join('')}</div>`;
 case'asesoria':return`<div class="card row sb"><div><h2>${esc(t)}</h2><p class="mut">Una estilista te ayuda a acertar con la talla y a combinar tus prendas.</p></div><a class="btn pri" href="#estilistas">Hablar con una estilista</a></div>`;
 case'marcas':{const bs=h.marcas.map(i=>BRANDS.find(b=>b.id===i)).filter(Boolean);return`<h2>${esc(t)}</h2><div class="rail br"><button class="ar l always" data-a="bl" aria-label="Marca anterior">${ic('back')}</button><div class="brands" id="brands">${bs.map(b=>`<a href="#marca-${b.id}">${esc(b.n)}</a>`).join('')}${bs.map(b=>`<a class="dup" href="#marca-${b.id}" tabindex="-1" aria-hidden="true">${esc(b.n)}</a>`).join('')}</div><button class="ar r always" data-a="br" aria-label="Marca siguiente">${ic('next')}</button></div>`}
 case'historia':return`<div class="story"><h2>${esc(t)}</h2><p>Empezamos en 2019 con una selección pequeña de negros lavados. Hoy seguimos eligiendo cada prenda una a una.</p><a class="btn pri" href="#nuestra-historia">Leer nuestra historia</a></div>`;
 case'opiniones':return`<h2>${esc(t)}</h2><div class="cards c4">${h.resenas.map(i=>REVIEWS[i]).filter(Boolean).map((r,k)=>`<div class="rev"><span class="stars" aria-label="${r.t} de 5">${STARS(r.t)}</span><b>${esc(r.n)}</b><div class="t ${wide()?'':'cl'}" id="rv${k}">${esc(r.x)}</div>${wide()?'':`<button class="btn sm" data-a="more" data-id="rv${k}">Leer más</button>`}</div>`).join('')}</div>`;
 case'tiendas':return`<h2>${esc(t)}</h2><div class="cards" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">${S.cfg.tiendas.map(s=>{const tl=tel(s.tel);return`<div class="card stack"><h3>${esc(s.n)}</h3><p>${esc(s.dir)}</p><p class="mut">${esc(s.horario)}</p><div class="row"><a class="btn sm" href="tel:${tl.tel.replace(/\s/g,'')}">${ic('phone',16)}${tl.tel}</a><a class="btn sm" href="${waUrl(s.tel)}">${ic('wa',16)}WhatsApp</a><a class="btn sm" href="#tienda-${s.id}">Ver tienda</a></div></div>`}).join('')}</div>`;
 case'manifiesto':return`<div class="mani"><h2 class="mt" aria-label="Nada dentro de la norma">${['Nada','dentro'].map((w,k)=>`<span class="w" style="--i:${k}" aria-hidden="true">${w}</span> `).join('')}<br>${['de','la','norma'].map((w,k)=>`<span class="w" style="--i:${k+2}" aria-hidden="true">${w}</span> `).join('')}</h2><ul class="dots" role="list"><li>Lavado</li><li>Peso</li><li>Carácter</li></ul><p>Prendas lavadas a mano, con peso y con carácter. Ninguna sale igual que otra, y está bien así.</p><a class="btn pri" href="#nosotros">Conoce la marca</a></div>`;
 case'porque':return`<h2>${esc(t)}</h2><p>Porque elegimos cada prenda con criterio y te acompañamos hasta que te quede bien.</p>`}
 return''}
/* Variaciones de la home: cada sección se puede cambiar desde su desplegable (arriba a la derecha) */
const RAIL_V=['Actual','Escaparate','Rejilla','Cinta 3D'];
const HV={slider:['Actual','Detrás del personaje','Pantalla partida','Marquesina gigante'],ventajas:['Actual','Píldoras','Iconos que se dibujan','Cinta en movimiento'],descubre:['Actual','Mosaico','Índice','Rueda'],destacados:RAIL_V,novedades:RAIL_V,marcas:['Actual','Marquesina','Nube de píldoras','Muro tipográfico'],manifiesto:['Actual','Revelado al bajar','Banda burdeos','Recorte con la imagen']};
const HVN={slider:'hero',ventajas:'claims',descubre:'categorías',destacados:'destacados',novedades:'novedades',marcas:'marcas',manifiesto:'manifiesto'};
const hvGet=()=>{try{return JSON.parse(localStorage.getItem('clothshop.homevar'))||{}}catch(e){return{}}};
const hvOn=()=>{try{return localStorage.getItem('clothshop.vsel')!=='0'}catch(e){return true}};
function hvSel(id,v){if(!HV[id]||!hvOn())return'';return`<div class="vsel"><select data-hv="${id}" aria-label="Variación de ${HVN[id]}">${HV[id].map((n,k)=>`<option value="${k}"${k===v?' selected':''}>${k?'V'+k+' · ':''}${n}</option>`).join('')}</select>${ic('down',14)}</div>`}
VIEWS.inicio=()=>{const h=S.cfg.home,hv=hvGet();return`<div class="stack" style="gap:0"><h1 class="sr">Disobedient: ropa underground de lavado ácido para mujer y hombre</h1>${h.orden.filter(o=>o[1]).map(o=>{const v=+hv[o[0]]||0;return`<section class="sec" data-sec="${o[0]}" data-v="${v}">${hvSel(o[0],v)}${homeSec(o[0],o[2])}</section>`}).join('')}</div>`}
function hvSet(id,v){const hv=hvGet();hv[id]=v;try{localStorage.setItem('clothshop.homevar',JSON.stringify(hv))}catch(e){}const s=document.querySelector(`.sec[data-sec="${id}"]`);if(!s)return;
 const go=()=>{s.dataset.v=v;if(id==='slider'&&typeof heroLayout==='function')heroLayout();if(id==='marcas')startBrands();const r=s.querySelector('.hs,.brands,.adv,.catg');if(r)r.scrollLeft=0};
 if(document.startViewTransition&&!matchMedia('(prefers-reduced-motion: reduce)').matches){s.style.viewTransitionName='hvsec';const t=document.startViewTransition(go);t.finished.finally(()=>s.style.viewTransitionName='')}else go();
 live(`${HVN[id]}: ${HV[id][v]}`)}
document.addEventListener('change',e=>{const t=e.target;if(t.matches&&t.matches('select[data-hv]'))hvSet(t.dataset.hv,+t.value)});
AFTER.inicio=()=>{startBrands();bindHero()};
let HT=0,HU=0,HG=null;
const HOT={open:false,anim:null,btn:null,g:null};
function heroDots(i){$$('#hero .dts button').forEach((b,k)=>{if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}
let HA=0;
const mqDesk=matchMedia('(min-width:900px)');
function heroLayout(){const h=$('#hero');if(!h)return;const sl=h.querySelector('.sl.i4'),hc=h.querySelector('.sl.i4 .hc'),tx=h.querySelector('.sl.i4 .tx');
 if(!sl||!hc||!tx||!mqDesk.matches){h.style.removeProperty('--txl');h.style.removeProperty('--txw');return}
 const r=hc.getBoundingClientRect(),sr=sl.getBoundingClientRect(),base=parseFloat(getComputedStyle(sl).paddingLeft)||0;
 const gapR=Math.max(0,sr.right-(r.right-(sr.left<0?0:0))),sx=r.left-((hc.closest('.sl')).offsetLeft||0);
 const slideLeft=hc.closest('.sl').getBoundingClientRect().left,rr=r.right-slideLeft,rl=r.left-slideLeft,W=sl.clientWidth,gr=Math.max(0,W-rr);
 const txl=Math.max(0,gr-base),left=base+txl;h.style.setProperty('--txl',txl+'px');h.style.setProperty('--txw',Math.max(260,Math.min(560,rl+90-left))+'px')}
let HL=0;const heroLayoutSoon=()=>{cancelAnimationFrame(HL);HL=requestAnimationFrame(heroLayout)};
addEventListener('resize',heroLayoutSoon);
function heroGo(i){const t=$('#hero .trk');if(!t)return;HG=i;heroDots(i);cancelAnimationFrame(HA);const to=t.clientWidth*i,from=t.scrollLeft,red=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(red||Math.abs(to-from)<2){t.scrollLeft=to;HG=null;return}
 const T=650,t0=performance.now(),ease=x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;t.style.scrollSnapType='none';
 const step=n=>{const k=Math.min(1,(n-t0)/T);t.scrollLeft=from+(to-from)*ease(k);if(k<1)HA=requestAnimationFrame(step);else{t.style.scrollSnapType='';t.scrollLeft=to;HG=null}};HA=requestAnimationFrame(step)}
function bindHero(){clearInterval(HT);const t=$('#hero .trk');if(!t)return;const n=t.children.length;heroLayout();setTimeout(heroLayout,300);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(heroLayout);
 t.addEventListener('scroll',()=>{const i=Math.round(t.scrollLeft/t.clientWidth);if(HG!==null){if(i===HG)HG=null;return}heroDots(i)});
 if(n<2||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 ['pointerdown','wheel','keydown','touchstart'].forEach(ev=>t.addEventListener(ev,()=>{HU=Date.now()},{passive:true}));
 HT=setInterval(()=>{const h=$('#hero');if(!h){clearInterval(HT);return}if(document.hidden||HOT.open||Date.now()-HU<12000||h.matches(':hover'))return;const r=h.getBoundingClientRect();if(r.bottom<80||r.top>innerHeight-80)return;heroGo((Math.round(t.scrollLeft/t.clientWidth)+1)%n)},7000)}
/* punto latente + popup que se expande desde él */
function hotEl(){let e=$('#hot');if(!e){e=document.createElement('div');e.id='hot';e.setAttribute('role','dialog');e.setAttribute('aria-modal','true');e.setAttribute('aria-label','Detalle de la prenda');e.hidden=true;e.innerHTML=`<button class="xb hx" data-a="hotclose" aria-label="Cerrar">${ic('x',22)}</button>`;document.body.appendChild(e)}return e}
const hotClip=(g,r)=>`circle(${r}px at ${g.cx}px ${g.cy}px)`;
function hotOpen(btn){if(HOT.open)return;const e=hotEl(),r=btn.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,g={cx,cy,r0:7,R:Math.hypot(Math.max(cx,innerWidth-cx),Math.max(cy,innerHeight-cy))+6};
 HOT.open=true;HOT.btn=btn;HOT.g=g;e.hidden=false;lockUI();if(HOT.anim)HOT.anim.cancel();
 const red=matchMedia('(prefers-reduced-motion:reduce)').matches;e.classList.add('in');
 if(!red)HOT.anim=e.animate([{clipPath:hotClip(g,g.r0)},{clipPath:hotClip(g,g.R)}],{duration:720,easing:'cubic-bezier(.55,0,.15,1)',fill:'both'});else e.style.clipPath='none';
 e.querySelector('.hx').focus({preventScroll:true})}
function hotClose(quick){if(!HOT.open)return;const e=hotEl(),g=HOT.g,red=matchMedia('(prefers-reduced-motion:reduce)').matches;HOT.open=false;e.classList.remove('in');lockUI();
 const done=()=>{if(!HOT.open){e.hidden=true;e.style.clipPath=''}if(HOT.anim){HOT.anim.cancel();HOT.anim=null}const b=HOT.btn;if(b&&document.contains(b))b.focus({preventScroll:true})};
 if(red||quick){done();return}
 if(HOT.anim)HOT.anim.cancel();const a=e.animate([{clipPath:hotClip(g,g.R)},{clipPath:hotClip(g,g.r0)}],{duration:560,easing:'cubic-bezier(.55,0,.15,1)',fill:'both'});HOT.anim=a;a.onfinish=done}
function startBrands(){clearInterval(brandTimer);const b=$('#brands');if(!b)return;let pause=false;['mouseenter','focusin'].forEach(e=>b.addEventListener(e,()=>pause=true));['mouseleave','focusout'].forEach(e=>b.addEventListener(e,()=>pause=false));
 brandTimer=setInterval(()=>{const sv=document.querySelector('.sec[data-sec=marcas]');if(pause||!$('#brands')||(sv&&sv.dataset.v!=='0'))return;const w=b.firstElementChild.offsetWidth+12;if(b.scrollLeft+b.clientWidth>=b.scrollWidth-4)b.scrollTo({left:0,behavior:'smooth'});else b.scrollBy({left:w,behavior:'smooth'})},5000)}

/* ---------- listados ---------- */
const mapMat=p=>{const t=fichaOf(p).mat.map(m=>norm(m[0])).join(' ');return MATS.filter(m=>t.includes(norm(m).slice(0,4)))};
const FACETS=[
{k:'cat',l:'Tipo de producto',b:1,get:p=>HIDDEN_CATS.includes(p.c)?[]:[p.c],lab:v=>catName(v)},
{k:'marca',l:'Marca',b:1,get:p=>[p.b],lab:v=>(BRANDS.find(b=>b.id===v)||{}).n||v},
{k:'talla',l:'Talla disponible',ui:'size',get:p=>p.t==='s'?[]:p.sizes.filter(s=>stockOf(p,s)>0)},
{k:'corte',l:'Corte',get:p=>[{pequeno:'Ajustado',grande:'Holgado',normal:'Regular'}[p.fit]]},
{k:'color',l:'Color',ui:'color',get:p=>p.col},
{k:'disp',l:'Disponibilidad',get:p=>[inStock(p)?'En stock':'Agotado']},
{k:'mat',l:'Material',get:mapMat},
{k:'temp',l:'Temporada',get:p=>[p.te]},
{k:'ocas',l:'Ocasión',get:p=>p.oc},
{k:'carac',l:'Características',get:p=>p.car}];
const TOGGLES=[['sale','Oferta',p=>sale(p)],['nuevo','Novedad',p=>isNew(p)],['recog','Solo recogida',p=>!!p.pickup]];
const pins=()=>D().pins||[];
const popular=p=>parseInt(hash(p.id+'v').slice(0,3),36)%100;
function applyF(list,skip){return list.filter(p=>{if(F.g&&!p.g.includes(F.g))return false;if(p.p>F.max||p.p<F.min)return false;
 if(TOGGLES.some(t=>F.tog[t[0]]&&!t[2](p)))return false;
 return FACETS.every(f=>{if(f.k===skip)return true;const s=F.sel[f.k];return!s||!s.length||f.get(p).some(v=>s.includes(v))})})}
function sortList(l){const a=[...l];const idn=p=>+p.id.slice(1);if(F.sort==='pa')a.sort((x,y)=>x.p-y.p);else if(F.sort==='pd')a.sort((x,y)=>y.p-x.p);else if(F.sort==='nov')a.sort((x,y)=>idn(y)-idn(x));else if(F.sort==='old')a.sort((x,y)=>idn(x)-idn(y));else if(F.sort==='az')a.sort((x,y)=>x.n.localeCompare(y.n,'es'));else if(F.sort==='za')a.sort((x,y)=>y.n.localeCompare(x.n,'es'));else if(F.sort==='best')a.sort((x,y)=>popular(y)-popular(x));return a}
function facetHTML(f,base){const vals=[...new Set(base.flatMap(f.get))].filter(Boolean);if(!vals.length)return'';
 vals.sort((a,b)=>f.k==='talla'?(TOPORD(a)-TOPORD(b)):String(f.lab?f.lab(a):a).localeCompare(String(f.lab?f.lab(b):b),'es'));
 const sel=F.sel[f.k]||[],pn=pins().includes(f.k);const open=sel.length>0||F.open.includes(f.k)||(pn&&!F.shut.includes(f.k));
 const items=vals.map(v=>{const n=applyF(base,f.k).filter(p=>f.get(p).includes(v)).length;const lab=f.lab?f.lab(v):v;const ck=`<input type="checkbox" data-i="fc" data-k="${f.k}" data-v="${esc(v)}" ${sel.includes(v)?'checked':''}>`;
  if(f.ui==='size')return`<label class="fchip" data-t="${esc(norm(lab))}">${ck}<span>${esc(lab)}</span><small>${n}</small></label>`;
  if(f.ui==='color')return`<label class="chk" data-t="${esc(norm(lab))}">${ck}<span class="sw" style="background:${colHex(v)}" aria-hidden="true"></span><span>${esc(lab)}</span><span class="cnt">${n}</span></label>`;
  return`<label class="chk" data-t="${esc(norm(lab))}">${ck}<span>${esc(lab)}</span><span class="cnt">${n}</span></label>`}).join('');
 return`<details class="fb ${pn?'pinned':''}" data-fk="${f.k}" ${open?'open':''}><summary><span>${f.l}${sel.length?` <b class="nsel">${sel.length}</b>`:''}</span><button type="button" class="pin" data-a="fpin" data-id="${f.k}" aria-pressed="${pn}" aria-label="${pn?'Quitar de fijados':'Fijar'}: ${f.l}" title="${pn?'Quitar de fijados':'Fijar este filtro arriba'}">${ic('pin',18)}</button></summary>${vals.length>6&&f.ui!=='size'?`<input type="search" data-i="fs" data-k="${f.k}" placeholder="Buscar en ${f.l.toLowerCase()}" aria-label="Buscar en ${f.l}" style="margin:6px 0">`:''}<div class="opts ${f.ui==='size'?'szg':''}" id="o-${f.k}">${items}</div></details>`}
const TOPORD=s=>{const a=['XS','S','M','L','XL','36','38','40','42','44'].indexOf(s);return a<0?99:a};
function genSel(ctx){return`<div class="seg" role="group" aria-label="Elegir sección">${[['','Todos'],['mujer','Mujer'],['hombre','Hombre']].map(([k,l])=>`<button data-a="gen" data-id="${k}" aria-pressed="${(ctx.g||F.g||'')===k}">${l}</button>`).join('')}</div>`}
function activeChips(){const c=[];FACETS.forEach(f=>(F.sel[f.k]||[]).forEach(v=>c.push([f.l+': '+(f.lab?f.lab(v):v),'fx',f.k,v])));TOGGLES.forEach(t=>{if(F.tog[t[0]])c.push([t[1],'ft',t[0],''])});if(F.min>0||F.max<200)c.push(['Precio: '+eur(F.min)+' – '+eur(F.max),'fp','','']);return c}
function listing(ctx){const base=ctx.base;const baseG=F.g?base.filter(p=>p.g.includes(F.g)):base;const res=sortList(applyF(baseG));const per=12,pages=Math.max(1,Math.ceil(res.length/per));if(F.page>pages)F.page=pages;const pg=res.slice((F.page-1)*per,F.page*per);
 const chips=activeChips(),nsel=chips.length;
 const all=FACETS.map(f=>[f,facetHTML(f,baseG)]).filter(x=>x[1]);const pn=pins();
 const pinned=all.filter(x=>pn.includes(x[0].k)).sort((a,b)=>pn.indexOf(a[0].k)-pn.indexOf(b[0].k)).map(x=>x[1]).join(''),rest=all.filter(x=>!pn.includes(x[0].k)).map(x=>x[1]).join('');
 const catsRes=ctx.key==='buscar'?`<div class="fb"><h3>Categorías de los resultados</h3><div class="pills">${[...new Set(res.map(p=>p.c))].filter(c=>!HIDDEN_CATS.includes(c)).map(c=>`<a href="#cat-${c==='accesorios'||c==='servicios'?c:(F.g||res.find(p=>p.c===c).g[0])+'-'+c}">${catName(c)}</a>`).join('')}</div></div>`:'';
 const gs=ctx.catId&&catNode(ctx.catId)&&catNode(ctx.catId).g?genSel({g:catNode(ctx.catId).g}):genSel({});
 const tg=`<div class="fb"><h3 class="sr">Ver solo</h3><div class="tgs">${TOGGLES.map(t=>`<label class="fchip tg"><input type="checkbox" data-i="ftog" data-k="${t[0]}" ${F.tog[t[0]]?'checked':''}><span>${t[1]}</span></label>`).join('')}</div></div>`;
 const price=`<div class="fb"><h3>Precio</h3><div class="row nw"><div style="flex:1"><label for="pmin" class="sr">Precio mínimo</label><input id="pmin" type="number" inputmode="numeric" min="0" max="200" placeholder="Desde" data-i="pmin" value="${F.min||''}"></div><span>a</span><div style="flex:1"><label for="pmax" class="sr">Precio máximo</label><input id="pmax" type="number" inputmode="numeric" min="0" max="200" placeholder="Hasta" data-i="pmax" value="${F.max<200?F.max:''}"></div><span>€</span></div></div>`;
 return`<div class="lst" id="lstw"><div class="row" style="grid-column:1/-1">${wide()?'':`<button class="btn" data-a="fpanel">${ic('menu',18)}Filtros${nsel?' ('+nsel+')':''}</button>`}${gs}<span class="mut" style="margin-left:auto">${res.length} ${res.length===1?'producto':'productos'}</span><label class="sr" for="srt">Ordenar</label><select id="srt" data-i="sort" style="width:auto">${[['rel','Relevancia'],['best','Más vendidos'],['nov','Fecha: nuevos primero'],['old','Fecha: antiguos primero'],['az','Nombre A-Z'],['za','Nombre Z-A'],['pa','Precio: de menos a más'],['pd','Precio: de más a menos']].map(o=>`<option value="${o[0]}" ${F.sort===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></div>
 ${nsel?`<div class="row chips" style="grid-column:1/-1" aria-label="Filtros activos">${chips.map(c=>`<button class="chip" data-a="${c[1]}" data-k="${c[2]}" data-v="${esc(c[3])}" aria-label="Quitar filtro ${esc(c[0])}">${esc(c[0])} ${ic('x',14)}</button>`).join('')}<button class="btn sm" data-a="fclear">Quitar todos</button></div>`:''}
 <aside class="fbox" ${wide()||F.panel?'':'hidden'} aria-label="Filtros"><div class="fhead"><b>Filtros</b>${wide()?'':`<button class="ib" data-a="fpanel" aria-label="Cerrar filtros">${ic('x')}</button>`}</div>${catsRes}${pinned?`<div class="fgrp"><h3 class="fh">${ic('pin',14)} Fijados</h3>${pinned}</div>`:''}${tg}${price}${rest}${wide()?'':`<div class="fapply"><button class="btn wine full" data-a="fpanel">Ver ${res.length} ${res.length===1?'resultado':'resultados'}</button></div>`}</aside>
 <section id="plist" aria-live="polite">${pg.length?`<div class="grid">${pg.map(p=>card(p)).join('')}</div>`:`<div class="card stack"><p>No hay productos con estos filtros.</p><button class="btn" data-a="fclear">Quitar filtros</button></div>`}${pages>1?`<div class="pag" style="margin-top:20px">${Array.from({length:pages},(_,i)=>`<button class="chip" data-a="page" data-id="${i+1}" aria-pressed="${F.page===i+1}" aria-label="Página ${i+1}">${i+1}</button>`).join('')}</div>`:''}</section></div>`}
function refreshList(scroll){const w=$('#lstw');if(!w)return render(1);const ctx=LCTX;w.outerHTML=listing(ctx);if(scroll){const t=$('#plist');if(t)window.scrollTo({top:t.getBoundingClientRect().top+scrollY-(wide()?140:70),behavior:'smooth'})}afterRender()}
let LCTX={};
const seoText=c=>{const n=c.t?c.n:'ropa';return`Encuentra ${n.toLowerCase()} ${c.g?'para '+GENS[c.g].toLowerCase()+' ':''}de tejidos naturales y reciclados, con guía de tallas en cada ficha y devolución gratuita en 30 días. Filtra por talla para ver solo lo que tienes disponible.`};
function listHead(title,txt,extra){return`<div class="stack"><h1>${esc(title)}</h1>${txt?`<div class="seo ${wide()?'':'cl'}" id="seo"><p class="tx mut">${esc(txt)}</p>${wide()?'':'<button class="btn sm" data-a="more" data-id="seo" data-sel="#seo">Leer más</button>'}</div>`:''}${extra||''}</div>`}
VIEWS.cat=id=>{const c=catNode(id);if(!c)return VIEWS[404]();if(F.key!=='cat-'+id)resetF('cat-'+id);LCTX={key:'cat',catId:id,base:catProds(id)};
 return`<div class="stack">${listHead((c.g&&c.t?GENS[c.g]+' · ':'')+c.n,seoText(c))}${listing(LCTX)}</div>`};
VIEWS.marca=id=>{const b=BRANDS.find(x=>x.id===id);if(!b)return VIEWS[404]();if(F.key!=='marca-'+id)resetF('marca-'+id);LCTX={key:'marca',base:P.filter(p=>p.b===id)};
 return`<div class="stack"><div class="banner" style="background:${b.ban||'var(--soft)'};color:${b.ban?'#fff':'var(--tx)'}">${b.ico?`<span class="logo"><span class="rd" style="width:64px;height:64px;font-size:28px;background:var(--soft);color:#15171C">${esc(b.n.charAt(0))}</span></span>`:''}<div><h1>${esc(b.n)}</h1>${b.d?`<p>${esc(b.d)}</p>`:''}</div></div>${listing(LCTX)}</div>`};
VIEWS.marcas=()=>`<div class="stack"><h1>Marcas</h1><div class="cards c4">${BRANDS.map(b=>`<a class="card" href="#marca-${b.id}" style="text-decoration:none"><h3>${esc(b.n)}</h3><p class="mut">${P.filter(p=>p.b===b.id).length} productos</p></a>`).join('')}</div></div>`;
VIEWS.descuentos=()=>{if(F.key!=='descuentos')resetF('descuentos');LCTX={key:'descuentos',base:P.filter(sale)};return`<div class="stack">${listHead('Descuentos','Solo prendas rebajadas con stock real.')}${listing(LCTX)}</div>`};
VIEWS.esp=a=>{const [k,...r]=a.split('-');const g=['mujer','hombre'].includes(r[r.length-1])?r.pop():'';const rest=r.join('-');const key='esp-'+a;if(F.key!==key){resetF(key);F.g=g}
 const f={novedades:p=>p.new,rebajas:sale,responsable:p=>p.s,frio:p=>p.te==='invierno'||p.oc.includes('frío'),ocasion:p=>p.oc.includes(rest)}[k];if(!f)return VIEWS[404]();
 const t={novedades:'Novedades',rebajas:'Rebajas',responsable:'Prendas responsables',frio:'Para el frío',ocasion:'Para '+rest}[k];LCTX={key:'esp',base:P.filter(p=>f(p)&&inStock(p))};return`<div class="stack">${listHead(t+(g?' · '+GENS[g]:''),'')}${listing(LCTX)}</div>`};
VIEWS.buscar=()=>{if(F.key!=='buscar')resetF('buscar');LCTX={key:'buscar',base:searchProds(F.q)};return`<div class="stack">${listHead('Resultados para «'+F.q+'»','',F.q?'':'<p class="mut">Escribe algo en el buscador.</p>')}${listing(LCTX)}</div>`};
VIEWS.tienda=()=>{if(F.key!=='tienda')resetF('tienda');LCTX={key:'tienda',base:P};const t=S.cfg.tienda,clean=!Object.values(F.sel).some(s=>s.length)&&F.page===1&&!F.g&&F.max===200&&F.min===0&&!Object.values(F.tog).some(Boolean);
 const car=clean?`${hero(t.slider)}<div class="stack">${t.carriles.map(c=>`<section class="sec" style="margin-top:12px"><div class="row sb"><h2>${esc(c.t)}</h2><a href="#cat-${c.c==='accesorios'?'accesorios':'mujer-'+c.c}">Ver todo</a></div>${rail(P.filter(p=>p.c===c.c&&inStock(p)).slice(0,4))}</section>`).join('')}</div>`:'';
 return`<div class="stack">${listHead(t.titulo,vars(t.texto))}${car}<h2 style="margin-top:12px">Todos los productos</h2>${listing(LCTX)}${clean?`<section class="sec"><h2>Preguntas frecuentes</h2>${t.faq.map(q=>`<details><summary>${esc(q.q)}</summary><p style="padding-bottom:12px">${esc(vars(q.a))}</p></details>`).join('')}</section>`:''}</div>`};
AFTER.tienda=bindHero;

/* ---------- ficha de producto ---------- */
function szBox(p,sel){return`<div class="sz" role="group" aria-label="Talla">${p.sizes.map(s=>{const n=stockOf(p,s);return`<button data-a="psz" data-id="${s}" aria-pressed="${sel===s}" class="${n<=0?'out':''}" aria-label="Talla ${s}${n<=0?', agotada':n<=3?', quedan '+n:''}">${s}<small>${n<=0?'Agotada':n<=3?'Quedan '+n:'Disponible'}</small></button>`}).join('')}</div>`}
function calcOut(p){const c=PS.calc,g=guideOf(p);if(g.none)return'';const rows=GUIDE[p.t==='b'?'b':'t'].rows;const m=parseFloat(String(c.m).replace(',','.'));let h='';
 if(!m){return'<p class="mut">Escribe tu medida para ver la talla recomendada.</p>'}
 const lo=rows.map(r=>parseNum(r[0])[0]);if(m<lo[0]-2)return`<div class="msg am">${ic('info')}<span>Tu medida está por debajo de la guía. Escríbenos por WhatsApp y te ayudamos. <a href="${waUrl('tienda','Hola, mi medida es '+m+' cm y busco '+p.n)}">Abrir WhatsApp</a></span></div>`;
 let i=0;lo.forEach((v,k)=>{if(m>=v)i=k});const adj={slim:-1,normal:0,holgado:1}[c.fit]||0;const k=Math.max(0,Math.min(rows.length-1,i+adj));const next=rows[i+1];const frac=next?(m-lo[i])/(lo[i+1]-lo[i]):0;const largo=next?Math.round((rows[i][2]+(next[2]-rows[i][2])*Math.min(1,Math.max(0,frac)))*10)/10:rows[i][2];
 const sz=c.sz&&p.sizes.includes(c.sz)?c.sz:rows[k][1];const pr=price(p,sz),puestas=c.u*c.mo;
 return`<div class="stack" style="gap:8px"><div class="row"><b>Talla recomendada: ${rows[k][1]}</b><span class="mut">Largo aproximado ${largo} cm</span></div><div><label for="csz">Corregir a mano</label><select id="csz" data-i="csz">${p.sizes.map(s=>`<option ${s===sz?'selected':''}>${s}</option>`).join('')}</select></div>
 <div class="row sb"><span>Coste por puesta</span><b class="price">${eur(pr/puestas)}</b></div><div class="row sb"><span>Coste por mes de uso</span><b class="price">${eur(pr/c.mo)}</b></div><p class="mut">Con ${c.u} puestas al mes durante ${c.mo} meses (${puestas} puestas).</p><button class="btn wine full" data-a="cadd2" data-id="${p.id}" data-sz="${sz}">${ic('bag',18)}Añadir la ${sz} a la cesta</button></div>`}
function accordions(p){const F2=S.cfg.ficha,pe=F2.pest,f=fichaOf(p),out=[];const sel=PS.sz||p.sizes[Math.floor(p.sizes.length/2)];
 const mk=(k,body,extra)=>{if(pe[k]&&pe[k].m&&body)out.push(`<details ${extra||''}><summary>${esc(pe[k].t)}</summary><div style="padding-bottom:14px">${body}</div></details>`)};
 if(!hd(p)&&(p.lg||p.d))out.push(`<details open><summary>La pieza</summary><div style="padding-bottom:14px">${rich(p.lg||p.d)}</div></details>`);
 ((F2.cat[p.c])||[]).filter(x=>/Lavado/.test(x.t)).forEach(x=>out.push(`<details open><summary>${esc(x.t)}</summary><div style="padding-bottom:14px">${esc(x.x)}</div></details>`));
 if(f.mat.length)mk('ing',`<div class="stack" style="gap:6px">${f.mat.map(m=>{const ic_=(ICONMAT.find(x=>norm(m[0]).includes(x[0]))||[0,'🧵'])[1];return`<div class="row nw"><span class="icn">${ic_}</span><span style="flex:1">${esc(m[0])}</span><b>${m[1]} %</b></div>`}).join('')}</div><p class="mut" style="margin-top:8px">Etiqueta: ${esc(f.mat.map(m=>m[1]+'% '+m[0].toLowerCase()).join(', '))}</p>`);
 if(f.mat.length)mk('ana',`<div class="stack" style="gap:8px">${f.tecn.map(t=>`<div class="mrow"><span>${t[0]}</span><div class="bar"><i data-w="${t[1]}"></i></div><b>${t[1]} %</b></div>`).join('')}</div>`);
 if(f.mat.length)mk('adi',`<ul style="margin:0;padding-left:20px">${f.acab.map(a=>`<li>${esc(a[0])} (${esc(a[1])})</li>`).join('')}</ul>`);
 if(p.t!=='s'&&p.c!=='servicios'){const lv=f.abr>=3?['alto',3]:f.abr===2?['moderado',2]:['bajo',1];const temp={0:'22–30 °C',1:'16–24 °C',2:'8–16 °C',3:'0–10 °C'}[f.abr];mk('ene',`<div class="row sb"><span>Nivel de abrigo <b>${lv[0]}</b></span><span class="lvl" aria-hidden="true">${'❄'.repeat(lv[1])}</span><b>${temp}</b></div>`)}
 const g=guideOf(p);if(!g.none){const r=(g.rows.find(x=>x[1]===sel)||g.rows[0]);mk('med',`<div class="row nw"><div style="width:110px;flex:none">${art(p,colHex(p.col[0]))}</div><div><p>Talla <b>${r[1]}</b></p><p>${g.cols[1]}: <b>${r[2]}</b></p><p>${g.cols[2]}: <b>${r[3]}</b></p><p class="mut">Medidas de la prenda en cm, tomadas en plano.</p></div></div>`)}
 if(pe.guia&&pe.guia.m&&p.t!=='s'){if(g.none)out.push(`<details><summary>${esc(pe.guia.t)}</summary><div style="padding-bottom:14px" class="stack"><p>${esc(g.none)}</p><a class="btn" href="${waUrl('tienda','Hola, necesito ayuda con la talla de '+p.n)}">${ic('wa',18)}Preguntar por WhatsApp</a></div></details>`);else out.push(`<details><summary>${esc(pe.guia.t)}</summary><div style="padding-bottom:14px" class="stack"><div class="tw"><table><thead><tr><th>${g.c1}</th>${g.cols.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${g.rows.map(r=>`<tr>${r.map(c=>`<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div><button class="btn" data-a="dlguide" data-id="${p.id}">Descargar la guía (CSV)</button></div></details>`)}
 mk('uso',esc(f.uso));mk('alerg',esc(f.alerg));mk('adv',esc(f.adv));mk('cons',`<div class="stack" style="gap:6px">${(f.care||[]).map(c=>CARE[c]?`<div class="row nw"><span class="icn">${CARE[c][0]}</span>${CARE[c][1]}</div>`:'').join('')}</div><p style="margin-top:8px">${esc(f.cons)}</p>`);
 out.push(`<details><summary>Envío y devoluciones</summary><div style="padding-bottom:14px">Plazo de ${esc(vars('{entrega}'))}, de lunes a viernes. Envío gratis desde ${S.cfg.envios.gratisDesde} €. Devolución gratuita en 30 días, sin preguntas.</div></details>`);
 mk('mm',`<div class="vid" data-lazy="1"><span class="mut">Se carga al abrir</span></div>`,'data-lazyd="1"');
 ((F2.cat[p.c])||[]).filter(x=>!/Lavado/.test(x.t)).forEach(x=>out.push(`<details><summary>${esc(x.t)}</summary><div style="padding-bottom:14px">${esc(x.x)}</div></details>`));
 if(g&&!g.none){const c=PS.calc;out.push(`<details class="hi" id="calcd"><summary>Calcula tu talla</summary><div class="calc stack" style="margin-bottom:14px"><div class="row"><div style="flex:1;min-width:140px"><label for="cm">${g.c1}</label><input id="cm" data-i="cm" inputmode="decimal" placeholder="Ej. 92" value="${esc(c.m)}"></div><div style="flex:1;min-width:140px"><label for="cf">Cómo te gusta</label><select id="cf" data-i="cf"><option value="slim" ${c.fit==='slim'?'selected':''}>Ajustado</option><option value="normal" ${c.fit==='normal'?'selected':''}>Normal</option><option value="holgado" ${c.fit==='holgado'?'selected':''}>Holgado</option></select></div></div><div class="row"><div style="flex:1;min-width:140px"><label for="cu">Puestas al mes</label><input id="cu" type="number" min="1" max="30" data-i="cu" value="${c.u}"></div><div style="flex:1;min-width:140px"><label for="cmo">Meses de uso</label><select id="cmo" data-i="cmo">${[6,12,24,36].map(v=>`<option ${c.mo===v?'selected':''}>${v}</option>`).join('')}</select></div></div><div id="calcout">${calcOut(p)}</div></div></details>`)}
 return out.join('')}
VIEWS.producto=id=>{const p=PM[id];if(!p)return VIEWS[404]();if(PS.pid!==id){PS.pid=id;PS.sz=p.sizes.length===1?p.sizes[0]:'';PS.qty=1;PS.calc.m='';PS.calc.sz=''}
 const sz=PS.sz,out=!inStock(p),sOut=sz&&stockOf(p,sz)<=0,b=brandOf(p),mail=loggedIn()?'':`<div class="fld"><label for="am">Tu correo</label><input type="email" id="am" placeholder="tu@correo.com" autocomplete="email"></div>`;
 const hexes=[colHex(p.col[0]),colHex(p.col[1]||p.col[0])];
 const views=[art(p,hexes[0]),`<svg viewBox="28 18 44 44" role="img" aria-label="Detalle del tejido"><path d="${SHAPE[p.c]||SHAPE.camisetas}" fill="${hexes[0]}" style="stroke:var(--gs)" stroke-opacity=".6" stroke-width="1"/></svg>`,art(p,hexes[1])];
 let buy;
 if(p.clients&&!loggedIn())buy=`<div class="msg am">${ic('lock')}<span>${esc(S.cfg.clientes.aviso)}</span></div><a class="btn wine full" href="#acceso">Iniciar sesión para comprar</a>`;
 else if(out||sOut)buy=`<div class="soldout stack"><div class="row nw">${ic('info',22)}<div><b>${out?'Sin stock ahora mismo':'Talla '+sz+' agotada'}</b><p class="mut" style="margin:2px 0 0">No se puede comprar todavía. Esto no añade nada a la cesta.</p></div></div>${hasAlert(p.id,sz||'*')||D().alert.some(k=>k.startsWith(p.id+'|'))&&out?`<div class="msg ok">${ic('check')}<span>Te avisaremos por correo cuando haya stock.</span></div>`:`${mail}<button class="btn full" data-a="alertp" data-id="${p.id}">${ic('bell',18)}Avisarme por correo cuando vuelva</button>`}</div>`;
 else buy=`<div class="row nw"><span class="qty"><button data-a="pqm" aria-label="Menos">–</button><input id="pq" value="${PS.qty}" inputmode="numeric" aria-label="Unidades" data-i="pq"><button data-a="pqp" aria-label="Más">+</button></span><button class="btn wine full ${sz?'':'off'}" id="buybtn" data-a="padd" data-id="${p.id}">${ic('bag',18)}${sz?'Añadir a la cesta':'Elige una talla'}</button></div>`;
 const others=(p.otros.length?p.otros.map(i=>PM[i]):P.filter(x=>x.b===p.b&&x.c===p.c&&x.id!==p.id)).filter(Boolean);
 const rel=P.filter(x=>x.c===p.c&&x.id!==p.id&&inStock(x));
 const rec=D().recent.filter(i=>i!==p.id).map(i=>PM[i]).filter(Boolean);
 const cmp=p.cmp.map(i=>PM[i]).filter(p2=>p2&&inStock(p2));
 let four='';if(hd(p)){const manual=cmp;const sim=P.filter(x=>x.c===p.c&&x.id!==p.id&&inStock(x)&&!manual.includes(x));four=`<section class="sec"><h2>Te recomendamos</h2>${rail([...manual,...sim].slice(0,4))}</section>`}
 const gn=p.g.length===1?p.g[0]:(p.g[0]);const catId=p.c==='accesorios'||p.c==='servicios'?p.c:gn+'-'+p.c;
 return`<div class="pdp"><div class="pa"><div class="gal"><div class="trk" id="gal">${views.map((v,i)=>`<div data-zoom>${i?'':`<div class="tags">${tagsOf(p)}</div>`}${v}<button class="zm" data-a="zoom" data-id="${i}" aria-label="Ampliar foto">${ic('zoom')}</button></div>`).join('')}</div><div class="th">${views.map((v,i)=>`<button data-a="gth" data-id="${i}" aria-label="Foto ${i+1}" ${i?'':'aria-current="true"'}>${v}</button>`).join('')}</div></div></div>
 <div class="stack"><div><h1>${esc(p.n)}${p.sub?` <small style="font:400 18px var(--fb);color:var(--tx2)">· ${esc(p.sub)}</small>`:''}</h1></div>${S.cfg.ficha.aviso?`<div class="warnbox">${esc(S.cfg.ficha.aviso)}</div>`:''}${p.d?`<p>${esc(p.d)}</p>`:''}
 <div class="row sb"><span class="hand price" style="font-size:24px">${eur(p.p)}${p.o&&!out?`<span class="old">${eur(p.o)}</span>`:''}</span><button class="btn" data-a="fav" data-id="${p.id}" aria-pressed="${D().fav.includes(p.id)}">${ic('heart',20)}${D().fav.includes(p.id)?'Guardada':'Guardar'}</button></div>
 ${p.pickup?`<div class="warnbox">Solo recogida en tienda. Aviso en ficha, tarjeta, cesta y pago.</div>`:''}
 ${p.t!=='s'&&p.t!=='u'?`<div class="row sb"><h3>Talla</h3><span class="mut">${FIT[p.fit]}</span></div>${szBox(p,sz)}<button class="btn sm" data-a="gotoguide" style="align-self:flex-start">${ic('ruler',18)}Guía de tallas</button>`:''}
 ${buy}
 <a class="btn" href="${waUrl('tienda','Hola, me interesa '+p.n+' ('+location.href+')')}">${ic('wa',18)}Preguntar por WhatsApp</a>
 <div class="pills"><a href="#cat-${catId}">${GENS[gn]&&p.c!=='accesorios'?GENS[gn]+' · ':''}${catName(p.c)}</a><a href="#marca-${b.id}">${esc(b.n)}</a></div>
 <div>${accordions(p)}</div></div></div>
 ${S.cfg.ficha.pest.rec.m&&others.length?`<section class="sec"><h2>Otras prendas de ${esc(b.n)}</h2>${rail(others.filter(inStock).slice(0,8))}</section>`:''}
 ${!hd(p)&&cmp.length?`<section class="sec"><h2>El complemento perfecto</h2>${rail(cmp)}</section>`:''}${four}
 ${!hd(p)&&rel.length?`<section class="sec"><h2>Productos relacionados</h2>${rail(rel.slice(0,8))}</section>`:''}
 ${rec.length?`<section class="sec"><h2>Vistos recientemente</h2>${rail(rec.slice(0,8))}</section>`:''}
 <div id="fbar" aria-hidden="true"><div class="tile">${art(p,hexes[0])}</div><div class="nm">${esc(p.n)}<br><span class="price">${eur(p.p)}</span></div>${p.t==='s'?'':`<div class="fs"><button class="btn sm" data-a="fbsz">${PS.sz||'Talla'} ${ic('up',16)}</button><div class="fl" id="fbl">${p.sizes.map(s=>`<button data-a="fbpick" data-id="${s}" ${stockOf(p,s)<=0?'disabled':''}><span>${s}</span><span>${stockOf(p,s)<=0?'Agotada':''}</span></button>`).join('')}</div></div>`}<button class="btn wine sm" data-a="padd" data-id="${p.id}">${ic('bag',16)}Añadir</button></div>`};
AFTER.producto=()=>{const p=PM[route().a];if(!p)return;seen(p.id);const bb=$('#buybtn');const fb=$('#fbar');
 const upd=()=>{const hid=($('#ft')&&$('#ft').getBoundingClientRect().top<innerHeight)||$('#mob').classList.contains('on');const b=$('#buybtn');const gone=b?b.getBoundingClientRect().bottom<0:scrollY>500;fb.classList.toggle('on',gone&&!hid)};
 window.addEventListener('scroll',upd,{passive:true});io.push(()=>window.removeEventListener('scroll',upd));upd();
 const g=$('#gal');if(g)g.addEventListener('scroll',()=>{const i=Math.round(g.scrollLeft/g.clientWidth);$$('.gal .th button').forEach((b,k)=>{if(k===i)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})});
 $$('.bar i').forEach(e=>setTimeout(()=>e.style.transform=`scaleX(${(+e.dataset.w||0)/100})`,50));
 const dl=$('#calcd');if(dl)dl.addEventListener('toggle',()=>{});}
