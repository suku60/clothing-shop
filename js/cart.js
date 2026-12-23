"use strict";
/* Cesta lateral, cesta, finalizar compra, reglas de envío y pago, correos del pedido. */
let CO={d:{nombre:'',apellidos:'',email:'',tel:'',factura:false,nif:'',dir:'',cp:'',ciudad:'',prov:'Valencia',pais:'ES',telEnvio:''},envio:'',pago:'',errs:{},sumOpen:false};
const STATES={procesando:['check','Procesando'],espera:['clock','En espera'],recogida:['store','Para recoger'],completado:['check','Completado']};
function undoLine(){const u=S.undo;if(!u||u.uid!==S.me||Date.now()-u.ts>30*60*1000)return'';const nm=u.kind==='all'?'todos los productos':(PM[u.items[0].it.id]||{n:'el producto'}).n;return`<div class="msg am" role="status"><span>${u.kind==='all'?'Has vaciado la cesta':'Has quitado '+esc(nm)+' de la cesta'}.</span><button class="btn sm" data-a="undocart">Deshacer</button></div>`}
function cartLinesHTML(t){return t.ls.map(l=>{const hex=colHex(l.p.col[0]);return`<div class="line"><div class="tile" style="background:var(--soft)">${art(l.p,hex)}</div><div class="stack" style="gap:4px;flex:1;min-width:0"><a href="#producto-${l.p.id}" data-a="cartclose" style="font-weight:700;text-decoration:none">${esc(l.p.n)}</a><span class="mut">${l.p.t==='s'?'Servicio':'Talla '+esc(l.i.sz)}</span>${l.p.pickup?'<span class="warnbox">Solo recogida en tienda</span>':''}<div class="row nw"><span class="qty"><button data-a="cqty" data-id="${l.ix}" data-d="-1" aria-label="Menos unidades">–</button><input value="${l.i.q}" readonly aria-label="Unidades"><button data-a="cqty" data-id="${l.ix}" data-d="1" aria-label="Más unidades">+</button></span><span class="price" style="margin-left:auto">${eur(l.pr*l.i.q)}</span></div><button class="btn sm dng" data-a="crm" data-id="${l.ix}" style="align-self:flex-start">${ic('trash',16)}Quitar</button></div></div>`}).join('')}
function couponHTML(){const d=D();const t=cartTotals();return`<div class="row nw"><input type="text" id="cup" placeholder="Código de estilista" autocapitalize="characters" autocomplete="off" aria-label="Código de estilista" value="${esc(d.coupon||'')}"><button class="btn" data-a="coupon">Aplicar</button></div>${t.cp?`<p class="mut">Código ${esc(t.cp.c)}: −${t.cp.pct} %</p>`:''}`}
function totalsHTML(t,envio){return`<div class="row sb"><span>Subtotal</span><span class="price">${eur(t.sub)}</span></div>${t.dto?`<div class="row sb"><span>Código</span><span class="price">−${eur(t.dto)}</span></div>`:''}${envio!==undefined?`<div class="row sb"><span>Envío</span><span class="price">${envio===null?'A calcular':envio?eur(envio):'Gratis'}</span></div>`:''}<div class="row sb" style="font-size:18px"><b>Total</b><b class="price">${eur(t.net+(envio||0))}</b></div>`}
/* ---------- cesta lateral + aviso «¡Añadido a tu cesta!» (v0.8) ---------- */
let DRW={open:false,conf:false,ld:-1,opener:null},AN={open:false,t:0,opener:null};
const onCartPage=()=>['cesta','pago'].includes(route().n);
const undoOK=()=>{const u=S.undo;return u&&u.uid===S.me&&Date.now()-u.ts<=30*60*1000?u:null};
const fmtSz=(p,sz)=>p.t==='s'?'Servicio':(/^(XXS|XS|S|M|L|XL|XXL|XXXL|\d+)$/.test(sz)?'Talla '+sz:(sz||'Única'));
const unid=n=>n+(n===1?' unidad':' unidades'),prods=n=>n+(n===1?' producto':' productos');
const cartEvt=(name,pid,q)=>{try{document.dispatchEvent(new CustomEvent(name,{detail:{id:pid,quantity:q}}))}catch(e){}};
function lockUI(){document.body.classList.toggle('lock',DRW.open||AN.open||HOT.open)}
function dLine(l){const p=l.p,sz=l.i.sz,max=p.t==='s'?99:stockOf(p,sz),nm=esc(p.n),hex=colHex(p.col[0]);
 const k=esc(p.id+'|'+sz),bk=DRW.back===p.id+'|'+sz;return`<div class="dr${bk?' bk':''}" data-k="${k}"${bk?` style="--fx:${(DRW.side||-1)*100}%"`:''}><button class="bn" data-a="dcrm" data-id="${l.ix}" tabindex="-1" aria-label="Eliminar ${nm} de la cesta"><i>${ic('trash',24)}</i></button><div class="dl${DRW.ld===l.ix?' ld':''}" data-ix="${l.ix}"><a class="tile" href="#producto-${p.id}" data-a="cartclose" tabindex="-1" aria-hidden="true" draggable="false">${art(p,hex)}</a><div class="di"><div class="dnr"><a class="dn" href="#producto-${p.id}" data-a="cartclose" draggable="false">${nm}</a><button type="button" class="inf" data-tip="${nm}" aria-label="Nombre completo: ${nm}">i</button></div><span class="mut">${esc(fmtSz(p,sz))} · ${eur(l.pr)}</span>${p.pickup?'<span class="warnbox">Solo recogida en tienda</span>':''}<div class="row nw dq"><span class="qty"><button data-a="dq" data-id="${l.ix}" data-d="-1" ${l.i.q<=1?'disabled':''} aria-label="Quitar una unidad de ${nm}">–</button><b aria-live="polite">${l.i.q}</b><button data-a="dq" data-id="${l.ix}" data-d="1" ${l.i.q>=max?'disabled':''} aria-label="Añadir una unidad de ${nm}">+</button></span><button class="lnk" data-a="dcrm" data-id="${l.ix}" aria-label="Eliminar ${nm} de la cesta">Eliminar</button></div></div><b class="price dt">${eur(l.pr*l.i.q)}</b><span class="spn" aria-hidden="true"></span></div></div>`}
function dUndoOne(u){const it=u.items[0].it,p=PM[it.id]||{n:'el producto'};return`<div class="und hole${DRW.fx==='del'?' fx':''}" data-k="${esc(it.id+'|'+it.sz)}" role="status"${DRW.hole?` style="height:${DRW.hole}px"`:''}><span>Has quitado <b>${esc(p.n)}</b> (${esc(fmtSz(p,it.sz))}) de la cesta.</span><button class="btn sm" data-a="dundo">Deshacer</button></div>`}
function drwHTML(){const t=cartTotals(),u=undoOK(),head=`<div class="hd"><button class="xb cl" data-a="cartclose" aria-label="Cerrar la cesta">${ic('x',22)}</button><h2 id="drwt">Tu cesta${t.n?` <small>(${prods(t.n)})</small>`:''}</h2><span class="hi" aria-hidden="true">${ic('bag',32)}</span></div>`;
 let body='';
 if(u&&u.kind==='all')body+=`<div class="und" role="status"><span>Has vaciado la cesta.</span><button class="btn sm" data-a="dundo">Deshacer</button></div>`;
 if(!t.ls.length){if(u&&u.kind==='one')body+=dUndoOne(u);body+=`<div class="emp"><p>Tu cesta está vacía. ¿Te ayudamos a elegir?</p><a class="btn pri" href="#tienda" data-a="cartclose">Ver la tienda</a></div>`;return`<div class="pn" role="dialog" aria-modal="true" aria-labelledby="drwt" tabindex="-1">${head}<div class="bd">${body}</div></div>`}
 let strip=u&&u.kind==='one'?dUndoOne(u):'',pos=u&&u.kind==='one'?u.items[0].ix:-1,done=!strip;
 t.ls.forEach(l=>{if(!done&&l.ix>=pos){body+=strip;done=true}body+=dLine(l)});if(!done)body+=strip;
 body+=DRW.conf?`<div class="msg er conf" role="alertdialog" aria-label="Confirmar"><div class="stack" style="gap:10px"><b>¿Seguro que quieres quitar ${t.ls.length===1&&t.n===1?'el producto':'los '+prods(t.n)} de la cesta?</b><div class="row"><button class="btn dng" data-a="dclry">Sí, vaciar la cesta</button><button class="btn" data-a="dclrno">No, mantenerla</button></div></div></div>`:`<button class="lnk vac" data-a="dclr">Vaciar la cesta</button>`;
 return`<div class="pn" role="dialog" aria-modal="true" aria-labelledby="drwt" tabindex="-1">${head}<div class="bd">${body}</div><div class="ft"><div class="row sb st"><span>Subtotal</span><b class="price">${eur(t.sub)}</b></div><p class="mut nt">Los gastos de envío se calculan al finalizar la compra.</p><div class="two"><a class="btn" href="#cesta" data-a="cartclose">Ver cesta</a><a class="btn pri" href="#pago" data-a="cartclose">Finalizar compra</a></div></div></div>`}
function drwRender(){const d=$('#drw');const OT={};d.querySelectorAll('.bd [data-k]').forEach(e=>OT[e.dataset.k]=e.getBoundingClientRect().top);const a=document.activeElement,key=a&&d.contains(a)&&a.dataset&&a.dataset.a?[a.dataset.a,a.dataset.id,a.dataset.d]:null;const old=d.querySelector('.bd'),sc=old?old.scrollTop:0;
 d.innerHTML=`<div class="vl" data-a="cartclose"></div>`+drwHTML();const nb=d.querySelector('.bd');if(nb)nb.scrollTop=sc;SW.open=null;
 if(!RMQ.matches)d.querySelectorAll('.bd [data-k]').forEach(e=>{const o=OT[e.dataset.k];if(o===undefined)return;const dy=o-e.getBoundingClientRect().top;if(Math.abs(dy)>.5)e.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:380,easing:'cubic-bezier(.2,.85,.25,1)'})});
 if(key){const sel=`[data-a="${key[0]}"]`+(key[1]!==undefined?`[data-id="${key[1]}"]`:'')+(key[2]!==undefined?`[data-d="${key[2]}"]`:'');const f=d.querySelector(sel+':not([disabled])')||d.querySelector('.pn');f&&f.focus({preventScroll:true})}}
function drawer(open){const d=$('#drw');
 if(open){if(onCartPage()){if(route().n!=='cesta')nav('cesta');return}
  if(DRW.open){drwRender();return}
  closeAdded(1);drwAlign();DRW.opener=document.activeElement;DRW.open=true;DRW.conf=false;d.classList.add('on');drwRender();lockUI();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{d.classList.add('in');const p=d.querySelector('.pn');p&&p.focus({preventScroll:true})}));return}
 if(!DRW.open)return;DRW.open=false;DRW.conf=false;d.classList.remove('in');lockUI();
 const o=DRW.opener;DRW.opener=null;if(o&&o.focus&&document.contains(o))o.focus({preventScroll:true});
 setTimeout(()=>{if(!DRW.open){d.classList.remove('on');d.innerHTML=''}},320)}
function dqty(ix,dl){const d=D(),l=d.cart[ix];if(!l)return;const p=PM[l.id],max=p.t==='s'?99:stockOf(p,l.sz),nq=l.q+dl;if(nq<1||nq>max)return;
 DRW.ld=ix;drwRender();setTimeout(()=>{const l2=D().cart[ix];if(l2)l2.q=nq;DRW.ld=-1;save();live(p.n+': '+unid(nq));rerenderCart()},280)}
function dremove(ix,now){const rw=document.querySelector(`#drw .dl[data-ix="${ix}"]`),w=rw&&rw.parentNode;
 if(!now&&w&&!SW.rm){swDelete(w,(w._x||0)>0?1:-1,0);return}
 DRW.hole=w?w.offsetHeight:0;DRW.fx='del';const p=PM[D().cart[ix].id],q=D().cart[ix].q;removeLine(ix);cartEvt('removed_from_cart',p.id,q);rerenderCart();DRW.fx=null}
function dUndo(){const u=undoOK();if(u&&u.kind==='one')DRW.back=u.items[0].it.id+'|'+u.items[0].it.sz;undoCart();rerenderCart();DRW.back=null}
function dclear(){D().cart.forEach(i=>cartEvt('removed_from_cart',i.id,i.q));clearCart();DRW.conf=false;rerenderCart()}
/* aviso */
function showAdded(pid,sz,q){if(onCartPage())return;const p=PM[pid];let n=$('#addn');if(!n){n=document.createElement('div');n.id='addn';n.setAttribute('role','status');document.body.appendChild(n)}
 clearTimeout(AN.t);const hex=colHex(p.col[0]);AN.opener=AN.open?AN.opener:document.activeElement;
 n.innerHTML=`<div class="vl" data-a="addclose"></div><div class="cd"><button class="cx" data-a="addclose" aria-label="Cerrar el aviso">${ic('x',18)}</button><h2><span class="bi" aria-hidden="true">${ic('bag',40)}</span><span>¡Añadido a tu cesta!</span></h2><div class="pr"><div class="tile">${art(p,hex)}</div><div class="stack" style="gap:4px"><b>${esc(p.n)}</b><span class="mut">${esc(fmtSz(p,sz))} · ${unid(q)}</span></div></div><div class="two"><button class="btn pri" data-a="addview">Ver la cesta</button><button class="btn" data-a="addclose">Seguir comprando</button></div></div>`;
 n.classList.add('on');AN.open=true;lockUI();n.classList.remove('in');void n.offsetWidth;requestAnimationFrame(()=>n.classList.add('in'));
 const cd=n.querySelector('.cd');cd.onmouseenter=()=>clearTimeout(AN.t);AN.t=setTimeout(()=>closeAdded(),6000);cartEvt('added_to_cart',pid,q)}
function closeAdded(quick){const n=$('#addn');if(!n||!AN.open)return;AN.open=false;clearTimeout(AN.t);n.classList.remove('in');lockUI();
 const o=AN.opener;AN.opener=null;if(!quick&&o&&o.focus&&document.contains(o))o.focus({preventScroll:true});
 setTimeout(()=>{if(!AN.open){n.classList.remove('on');n.innerHTML=''}},quick?0:340)}
function withDots(btn,fn){if(!btn){fn();return}const h=btn.innerHTML,w=btn.offsetWidth;btn.style.minWidth=w+'px';btn.disabled=true;btn.innerHTML='<span class="dots" aria-label="Añadiendo"><i></i><i></i><i></i></span>';
 setTimeout(()=>{const ok=fn();btn.disabled=false;if(ok&&btn.dataset.a==='cadd'){btn.classList.add('pri');btn.innerHTML='Añadido';setTimeout(()=>{if(document.contains(btn)){btn.classList.remove('pri');btn.innerHTML=h;btn.style.minWidth=''}},2000)}else{btn.innerHTML=h;btn.style.minWidth=''}},450)}

VIEWS.cesta=()=>{const t=cartTotals();return`<div class="stack"><div class="steps"><span class="on">1 Cesta</span><span>2 Finalizar compra</span><span>3 Gracias</span></div><h1>Cesta (${t.n})</h1>${undoLine()}${t.ls.length?`<div class="co"><div class="stack">${cartLinesHTML(t)}<div class="row"><button class="btn sm soft" data-a="cclear">Vaciar la cesta</button></div></div><aside class="sum stack">${couponHTML()}${totalsHTML(t)}${t.pickup?'<div class="warnbox">Hay productos que solo se recogen en tienda.</div>':''}<a class="btn pri full" href="#pago">Finalizar compra</a></aside></div>`:`<div class="card stack"><p>Tu cesta está vacía.</p><a class="btn pri" href="#tienda">Ver la tienda</a></div>`}</div>`};
function cfld(k,l,o){o=o||{};const e=CO.errs[k];return`<div class="fld ${e?'err':''}" style="flex:1;min-width:${o.w||200}px"><label for="co-${k}">${l}</label><input id="co-${k}" type="${o.t||'text'}" data-i="co" data-k="${k}" value="${esc(CO.d[k])}" ${o.im?`inputmode="${o.im}"`:''} ${o.ac?`autocomplete="${o.ac}"`:''} ${o.cap?'autocapitalize="characters"':''}>${e?`<div class="em">${e}</div>`:''}</div>`}
VIEWS.pago=()=>{const t=cartTotals();if(!t.ls.length)return`<div class="stack"><h1>Finalizar compra</h1><div class="card stack"><p>Tu cesta está vacía.</p><a class="btn pri" href="#tienda">Ver la tienda</a></div></div>`;
 const dest={prov:CO.d.prov,pais:CO.d.pais},so=shipOptions(t,dest);if(so.mode==='ship'||so.mode==='pickup'){if(!so.opts.find(o=>o.id===CO.envio))CO.envio=so.opts[0].id}else CO.envio='';
 const pays=payOptions(so.mode);if(!pays.find(p=>p[0]===CO.pago))CO.pago=pays[0][0];
 const sel=so.opts.find(o=>o.id===CO.envio),isPick=sel&&sel.store,virt=so.mode==='virtual',bud=so.mode==='budget';const envP=bud?null:(sel?sel.price:0);
 const si=!bud&&!virt?shipInfo(CO.d.pais):null;const needAddr=!isPick&&!virt;
 const sum=`<aside class="sum stack"><details ${wide()||CO.sumOpen?'open':''} id="sumd"><summary>${`<a href="#cesta" aria-label="Volver a la cesta" style="text-decoration:none;display:inline-flex;align-items:center;gap:6px">${ic('back',18)}Tu pedido</a>`}</summary><div class="stack" style="padding-bottom:10px">${cartLinesHTML({ls:t.ls}).replace(/data-a="crm"[^>]*>[^<]*<svg.*?<\/svg>Quitar/g,'data-a="none">Quitar')}</div></details>${totalsHTML(t,envP)}
 ${si?`<div class="msg ok">${ic('truck')}<span>${isPick?'Podrás recogerlo a partir del':'Si haces tu pedido ahora, lo recibirás a partir del'} <b>${si.txt}</b>.${si.nota?'<br><small>'+esc(si.nota)+'</small>':''}</span></div>`:''}${bud?'<div class="msg am">'+ic('info')+'<span>Envío a calcular manualmente. Te enviaremos un presupuesto y pagarás después con el correo de la tienda.</span></div>':''}
 <button class="btn wine full" data-a="place">${bud?'Solicitar presupuesto':'Realizar pedido'}</button></aside>`;
 return`<div class="stack"><div class="steps"><span>1 Cesta</span><span class="on">2 Finalizar compra</span><span>3 Gracias</span></div><h1>Finalizar compra</h1><div class="co"><div class="stack">
 <section class="card stack"><h2><span class="num">1</span> Datos y dirección</h2><div class="row">${cfld('nombre','Nombre',{ac:'given-name'})}${cfld('apellidos','Apellidos',{ac:'family-name'})}</div><div class="row">${cfld('email','Correo',{t:'email',ac:'email'})}${cfld('tel','Teléfono',{t:'tel',im:'tel',ac:'tel'})}</div>
  <label class="chk"><input type="checkbox" data-i="cof" ${CO.d.factura?'checked':''}> ¿Necesitas factura?</label>${CO.d.factura?`<div class="row">${cfld('nif','NIF o CIF',{cap:1})}</div>`:''}
  ${needAddr?`<div class="row">${cfld('dir','Dirección',{ac:'street-address',w:260})}</div><div class="row">${cfld('cp','Código postal',{im:'numeric',ac:'postal-code',w:120})}${cfld('ciudad','Población',{ac:'address-level2'})}</div><div class="row"><div class="fld" style="flex:1;min-width:200px"><label for="co-prov">Provincia</label><select id="co-prov" data-i="cop">${PROVS.concat('Portugal continental').map(p=>`<option ${CO.d.prov===p?'selected':''}>${p}</option>`).join('')}</select></div><div class="fld" style="flex:1;min-width:160px"><label for="co-pais">País</label><select id="co-pais" data-i="copa"><option value="ES" ${CO.d.pais==='ES'?'selected':''}>España</option><option value="PT" ${CO.d.pais==='PT'?'selected':''}>Portugal</option></select></div></div><div class="row">${cfld('telEnvio','Teléfono de envío (para el transportista)',{t:'tel',im:'tel'})}</div>`:`<p class="mut">${virt?'Es un servicio: no necesita dirección.':'Recogida en tienda: no hace falta dirección de envío.'}</p>`}</section>
 <section class="card stack"><h2><span class="num">2</span> Envío</h2>${virt?'<p class="mut">No hay envío para servicios.</p>':bud?'<div class="msg am">'+ic('info')+'<span>La provincia elegida es de envío especial. El pedido quedará «En espera» hasta que te enviemos el presupuesto.</span></div>':so.opts.map(o=>`<label class="pm"><input type="radio" name="env" data-i="coe" value="${o.id}" ${CO.envio===o.id?'checked':''}><span class="pi">${o.store?ic('store',18):ic('truck',18)}</span><span>${esc(o.n)}<small>${o.price?eur(o.price):'Gratis'}${o.store?' · '+esc(S.cfg.tiendas.find(s=>s.id===o.store).dir):''}</small></span></label>`).join('')}${t.pickup?'<div class="warnbox">Los productos «solo recogida» solo se entregan en tienda.</div>':''}</section>
 <section class="card stack"><h2><span class="num">3</span> Pago</h2>${pays.map(p=>`<label class="pm"><input type="radio" name="pay" data-i="cop2" value="${p[0]}" ${CO.pago===p[0]?'checked':''}><span class="pi">${p[0]==='tarjeta'?'VISA':p[0]==='bizum'?'Bizum':p[0]==='paypal'?'PayPal':'···'}</span><span>${p[1]}<small>${p[2]}</small></span></label>`).join('')}${CO.pago==='bizum'?`<p class="mut">${esc(S.cfg.ajustes.retraso)}</p>`:''}</section></div>${sum}</div></div>`};
function validateCO(so){const d=CO.d,e={};const need=['nombre','apellidos','email','tel'];need.forEach(k=>{if(!String(d[k]).trim())e[k]='Rellena este campo.'});
 if(d.email&&!/^\S+@\S+\.\S+$/.test(d.email))e.email='Escribe un correo válido.';if(d.factura&&!d.nif.trim())e.nif='Escribe el NIF para la factura.';
 const needAddr=so.mode==='ship'&&!(so.opts.find(o=>o.id===CO.envio)||{}).store||so.mode==='budget';if(needAddr){['dir','cp','ciudad'].forEach(k=>{if(!String(d[k]).trim())e[k]='Rellena este campo.'});if(d.cp&&!/^\d{4,5}(-\d{3})?$/.test(d.cp))e.cp='Código postal no válido.'}
 CO.errs=e;return!Object.keys(e).length}
function mailHTML(title,body){return`<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto"><div style="background:#F2C200;color:#15171C;padding:14px 18px;font-weight:800;font-size:20px">Disobedient</div><div style="padding:18px"><h2 style="margin:0 0 10px">${esc(title)}</h2>${body}</div><div style="background:#15171C;color:#fff;padding:10px 18px;font-size:12px">Disobedient · tienda ficticia de demostración</div></div>`}
const mapsUrl=q=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(q);
function pushMail(to,asunto,tipo,html){S.emails.unshift({id:'m'+Date.now()+Math.random().toString(36).slice(2,5),to,asunto,tipo,fecha:new Date().toISOString(),html,enviado:S.cfg.entorno!=='pruebas'})}
function placeOrder(){const t=cartTotals(),dest={prov:CO.d.prov,pais:CO.d.pais},so=shipOptions(t,dest);if(!t.ls.length)return;
 if(!validateCO(so)){render(1);toast('Revisa los campos marcados');const f=$('.fld.err input');if(f)f.focus();return}
 const sel=so.opts.find(o=>o.id===CO.envio),isPick=!!(sel&&sel.store),bud=so.mode==='budget',virt=so.mode==='virtual';const env=bud?0:(sel?sel.price:0);
 const n='TR-'+(1000+S.orders.length+1);const paid=!bud&&CO.pago!=='pendiente';const estado=bud?'espera':isPick?'recogida':'procesando';
 const o={n,uid:S.me,fecha:new Date().toISOString(),items:t.ls.map(l=>({id:l.p.id,n:l.p.n,sz:l.i.sz,q:l.i.q,pr:l.pr})),sub:t.sub,dto:t.dto,env:bud?null:env,total:t.net+env,estado,pago:bud?'pendiente':CO.pago,envio:bud?'A calcular':sel?sel.n:'Servicio',store:isPick?sel.store:'',nif:CO.d.factura?CO.d.nif:'',tel:CO.d.tel,telEnvio:CO.d.telEnvio,email:CO.d.email,nombre:CO.d.nombre+' '+CO.d.apellidos,dest:(isPick||virt)?'':[CO.d.dir,CO.d.cp,CO.d.ciudad,CO.d.prov].join(', '),pais:CO.d.pais,servicio:t.servicio,prueba:CO.pago==='prueba',fechaEntrega:(!bud&&!virt)?shipInfo(CO.d.pais).txt:''};
 t.ls.forEach(l=>{const k=l.p.id+'|'+l.i.sz;S.stock[k]=Math.max(0,stockOf(l.p,l.i.sz)-l.i.q)});
 S.alerts.forEach(a=>{if(a.estado==='enviado'&&!a.compra&&a.email===CO.d.email&&o.items.some(i=>i.id===a.pid))a.compra=today()});
 S.orders.unshift(o);
 const store=isPick?S.cfg.tiendas.find(s=>s.id===sel.store):null;
 const body=`<p>Hola ${esc(CO.d.nombre)}, hemos recibido tu pedido <b>${n}</b>.</p><ul>${o.items.map(i=>`<li>${esc(i.n)}${i.sz!=='Sesión'?' · talla '+esc(i.sz):''} × ${i.q}</li>`).join('')}</ul><p>Total: <b>${eur(o.total)}</b></p>${o.fechaEntrega?`<p>${isPick?'Puedes recogerlo':'Lo recibirás'} a partir del <b>${esc(o.fechaEntrega)}</b> (plazo ${esc(S.cfg.envios.plazo)} laborables).</p>`:''}${bud?'<p>Te enviaremos un presupuesto de envío. Cuando lo aceptes podrás pagar con el correo de la tienda.</p>':''}${o.nif?`<p>NIF: ${esc(o.nif)}</p>`:''}${o.telEnvio?`<p>Teléfono de envío: ${esc(o.telEnvio)}</p>`:''}${store?`<p>Recógelo en ${esc(store.n)}: ${esc(store.dir)}. <a href="${mapsUrl(store.mapa)}">Cómo llegar (Google Maps)</a></p>`:''}`;
 pushMail(CO.d.email,`Pedido ${n} recibido`,'cliente',mailHTML('Pedido '+n,body));
 const av=(tipo,asunto,extra)=>{S.avisos.unshift({id:'v'+Date.now()+Math.random().toString(36).slice(2,4),tipo,asunto,fecha:new Date().toISOString(),n,extra:extra||'',bot:S.cfg.avisos.bots[tipo==='recogida'?'recogida':'espera']});pushMail('equipo@tramas.example',asunto,'interno',mailHTML(asunto,`<p>${esc(extra||o.nombre)}</p>`))};
 if(isPick&&paid)av('recogida',S.cfg.avisos.asuntoRec.replace('{n}',n),'Pedido pagado. Recogida en '+store.n);
 if(bud)av('espera',S.cfg.avisos.asuntoEsp.replace('{n}',n),'Pedido bajo presupuesto ('+CO.d.prov+')');
 if(o.servicio)av('servicio','[SERVICIO DE ESTILISMO - '+n+']','Servicio marcado en el pedido y registrado en el TPV (simulado)');
 if(o.prueba)av('prueba','[PEDIDO DE PRUEBA - '+n+']','Registrado en Ontime y Hiboutik (simulado). Hay que anularlo a mano.');
 const d=D();d.cart=[];d.coupon='';S.undo=null;CO.errs={};CO.envio='';save();nav('gracias-'+n)}
VIEWS.gracias=n=>{const o=S.orders.find(x=>x.n===n);if(!o)return VIEWS[404]();const st=STATES[o.estado]||STATES.procesando,store=o.store?S.cfg.tiendas.find(s=>s.id===o.store):null;
 return`<div class="stack"><div class="steps"><span>1 Cesta</span><span>2 Finalizar compra</span><span class="on">3 Gracias</span></div><h1>¡Gracias por tu pedido!</h1><div class="card stack"><div class="row sb"><b>Pedido ${esc(o.n)}</b><span class="tag">${ic(st[0],14)}${st[1]}</span></div>${o.items.map(i=>`<div class="row sb"><span>${esc(i.n)}${i.sz!=='Sesión'?' · talla '+esc(i.sz):''} × ${i.q}</span><span class="price">${eur(i.pr*i.q)}</span></div>`).join('')}<div class="row sb"><b>Total</b><b class="price">${eur(o.total)}</b></div>${o.fechaEntrega?`<div class="msg ok">${ic('truck')}<span>${store?'Puedes recogerlo':'Lo recibirás'} a partir del <b>${esc(o.fechaEntrega)}</b>. Plazo: ${esc(S.cfg.envios.plazo)}${o.pais==='PT'?' (Portugal '+esc(S.cfg.envios.plazoPT)+')':''}.</span></div>`:''}${o.estado==='espera'?`<div class="msg am">${ic('info')}<span>Tu pedido está en espera. Te enviaremos el presupuesto y podrás pagar con el correo de la tienda.</span></div>`:''}${store?`<p>Recógelo en <b>${esc(store.n)}</b>: ${esc(store.dir)}. <a href="${mapsUrl(store.mapa)}">Cómo llegar</a></p>`:''}<p class="mut">Te hemos enviado un correo con el resumen${S.cfg.entorno==='pruebas'?' (en pruebas se guarda y no se envía)':''}.</p></div><div class="row"><a class="btn pri" href="#tienda">Seguir mirando</a>${loggedIn()?`<a class="btn" href="#cuenta-pedido-${o.n}">Ver el pedido</a>`:''}</div></div>`};


/* ---------- deslizar para eliminar (v1.3) ----------
 Modelo de las apps nativas (Mail de iOS / Gmail):
 · el dedo manda: la fila sigue al dedo 1:1 y la papelera la acompaña desde el hueco;
 · soltar a medias o con un golpe rápido solo ABRE la acción (nunca borra por velocidad);
 · borrar directo exige pasar el 60 % del ancho (se marca: fondo más intenso, icono crece, vibración) y se puede
   deshacer volviendo atrás antes de soltar (histéresis hasta el 50 %);
 · todos los movimientos de vuelta son muelles que heredan la velocidad del dedo. */
const RMQ=matchMedia('(prefers-reduced-motion: reduce)');
const SW={ACT:84,open:null,rm:false,g:null,sup:false};
function swSet(w,x){w._x=x;const r=w._r||(w._r=w.querySelector('.dl')),b=w._b||(w._b=w.querySelector('.bn')),i=w._i||(w._i=b.firstElementChild);
 const a=Math.abs(x),s=x<0?-1:1,A=SW.ACT,p=Math.min(1,a/A),c=a<=A?a/2:a-A/2;
 r.style.transform=a<.05?'':`translate3d(${x}px,0,0)`;
 b.style.width=a+'px';if(s>0){b.style.left='0';b.style.right='auto';i.style.left=(c-14)+'px';i.style.right='auto'}else{b.style.right='0';b.style.left='auto';i.style.right=(c-14)+'px';i.style.left='auto'}
 b.style.setProperty('--p',p.toFixed(3));i.style.transform=`scale(${(.6+.4*p).toFixed(3)})`;b.classList.toggle('go',!!w._full)}
function swAnim(w,to,v,done,o){cancelAnimationFrame(w._raf);o=o||{};
 if(RMQ.matches){swSet(w,to);done&&done();return}
 const k=o.k||380,z=o.z||1,c=2*z*Math.sqrt(k),eps=o.eps||.35;let x=w._x||0,vel=(v||0)*1000,last=0;
 const step=t=>{if(!last){last=t;w._raf=requestAnimationFrame(step);return}const dt=Math.min(.032,(t-last)/1000);last=t;
  vel+=(-k*(x-to)-c*vel)*dt;x+=vel*dt;
  if(Math.abs(x-to)<eps&&Math.abs(vel)<(o.vEps||25)){w._raf=0;swSet(w,to);done&&done();return}
  swSet(w,x);w._raf=requestAnimationFrame(step)};
 w._raf=requestAnimationFrame(step)}
function swOpen(w,s,v){SW.open=w;w.classList.add('opn');w._b.tabIndex=0;swAnim(w,s*SW.ACT,v,null,{k:420,z:.82})}
function swClose(w,v){if(!w)return;w._full=false;w.classList.remove('opn');if(w._b)w._b.tabIndex=-1;if(SW.open===w)SW.open=null;swAnim(w,0,v,null,{k:420,z:1})}
function swCloseOpen(ex){if(SW.open&&SW.open!==ex&&document.contains(SW.open))swClose(SW.open);else if(SW.open&&!document.contains(SW.open))SW.open=null}
const buzz=n=>{try{navigator.vibrate&&navigator.vibrate(n)}catch(_){}};
function swDelete(w,s,v){if(SW.rm)return;SW.rm=true;w._full=true;w.classList.add('opn');const W=w.offsetWidth;
 swAnim(w,s*(W+8),Math.max(Math.abs(v||0),.6)*s,()=>{const ix=+w.querySelector('.dl').dataset.ix;SW.rm=false;SW.open=null;DRW.side=s;dremove(ix,true)},{k:520,z:1,eps:3,vEps:4000})}
document.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button)return;const t=e.target,r=t.closest&&t.closest('#drw .dl');
 if(!r){if(!(t.closest&&t.closest('#drw .bn')))swCloseOpen();return}
 if(r.classList.contains('ld')||SW.rm)return;const w=r.parentNode;swCloseOpen(w);cancelAnimationFrame(w._raf);w._r||swSet(w,w._x||0);
 SW.g={w,r,x0:w._x||0,sx:e.clientX,sy:e.clientY,id:e.pointerId,on:false,h:[[e.timeStamp,w._x||0]]}},{passive:true});
document.addEventListener('pointermove',e=>{const g=SW.g;if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.sx,dy=e.clientY-g.sy;
 if(!g.on){if(Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)){SW.g=null;return}if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy)*1.2)return;
  g.on=true;g.sx=e.clientX;g.w.classList.add('drg');try{g.r.setPointerCapture(e.pointerId)}catch(_){}}
 const W=g.w.offsetWidth,raw=g.x0+(e.clientX-g.sx),s=raw<0?-1:1,L=W*.86;let a=Math.abs(raw);if(a>L)a=L+(a-L)*.28;const x=s*a;
 const was=!!g.w._full;g.w._full=was?a>W*.5:a>W*.6;if(g.w._full&&!was)buzz(10);
 g.h.push([e.timeStamp,x]);while(g.h.length>2&&e.timeStamp-g.h[0][0]>90)g.h.shift();swSet(g.w,x)});
function swEnd(e){const g=SW.g;if(!g||e.pointerId!==g.id)return;SW.g=null;if(!g.on)return;SW.sup=true;setTimeout(()=>SW.sup=false,80);
 const w=g.w;w.classList.remove('drg');const x=w._x||0,a=Math.abs(x),s=x<0?-1:1,h=g.h,f=h[0],l=h[h.length-1],v=l[0]>f[0]?(l[1]-f[1])/(l[0]-f[0]):0;
 if(e.type!=='pointerup'){g.x0?swOpen(w,g.x0<0?-1:1,0):swClose(w,0);return}
 if(w._full){swDelete(w,s,v);return}
 if(Math.abs(v)>.3){(v*s>0&&a>12)?swOpen(w,s,v):swClose(w,v);return}
 a>=SW.ACT*.5?swOpen(w,s,v):swClose(w,v)}
document.addEventListener('pointerup',swEnd);document.addEventListener('pointercancel',swEnd);
document.addEventListener('click',e=>{const r=e.target.closest&&e.target.closest('#drw .dl');if(!r)return;
 if(SW.sup){e.preventDefault();e.stopPropagation();return}
 const w=r.parentNode;if(Math.abs(w._x||0)>.5){e.preventDefault();e.stopPropagation();swClose(w)}},true);
document.addEventListener('dragstart',e=>{if(e.target.closest&&e.target.closest('#drw .dl'))e.preventDefault()},true);
document.addEventListener('scroll',e=>{const t=e.target;if(t&&t.classList&&t.classList.contains('bd')&&t.closest('#drw')&&!SW.g)swCloseOpen()},true);

/* tooltip del nombre: mantener pulsado (táctil) o pasar/enfocar (ratón/teclado) */
(function(){let tip=null,tm=0;
 const hide=()=>{clearTimeout(tm);if(tip){tip.remove();tip=null}};
 const show=b=>{hide();tip=document.createElement('div');tip.className='nmtip';tip.setAttribute('role','tooltip');tip.textContent=b.dataset.tip;document.body.appendChild(tip);
  const r=b.getBoundingClientRect(),w=tip.offsetWidth,h=tip.offsetHeight;let l=Math.min(innerWidth-w-8,Math.max(8,r.left+r.width/2-w/2)),tp=r.top-h-8;if(tp<8)tp=r.bottom+8;tip.style.left=l+'px';tip.style.top=tp+'px';requestAnimationFrame(()=>tip&&tip.classList.add('on'))};
 document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.inf');if(!b){hide();return}e.stopPropagation();clearTimeout(tm);tm=setTimeout(()=>show(b),e.pointerType==='mouse'?0:260)},true);
 ['pointerup','pointercancel','pointerleave'].forEach(n=>document.addEventListener(n,e=>{if(tip||tm)if(e.target.closest&&e.target.closest('.inf')||n!=='pointerleave')setTimeout(hide,n==='pointerup'?1200:0)},true));
 document.addEventListener('mouseover',e=>{const b=e.target.closest&&e.target.closest('.inf');if(b&&matchMedia('(hover:hover)').matches)show(b)});
 document.addEventListener('mouseout',e=>{if(e.target.closest&&e.target.closest('.inf'))hide()});
 document.addEventListener('focusin',e=>{if(e.target.classList&&e.target.classList.contains('inf'))show(e.target)});
 document.addEventListener('focusout',hide);document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('.inf'))e.preventDefault()});
})();
/* 10 arrastrar el fondo para cerrar la cesta */
(function(){let g=null;
 document.addEventListener('pointerdown',e=>{const v=e.target.closest&&e.target.closest('#drw .vl');if(!v||!DRW.open)return;const p=$('#drw .pn');g={p,x0:e.clientX,id:e.pointerId,on:false,h:[[e.timeStamp,0]],W:p.offsetWidth}});
 document.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x0;if(!g.on){if(Math.abs(dx)<8)return;if(dx<0){g=null;return}g.on=true;g.p.style.transition='none'}
  const x=Math.max(0,dx);g.p.style.transform=`translateX(${x}px)`;const vl=$('#drw .vl');if(vl)vl.style.opacity=String(1-x/g.W);g.h.push([e.timeStamp,x]);while(g.h.length>2&&e.timeStamp-g.h[0][0]>90)g.h.shift()});
 function end(e){if(!g||e.pointerId!==g.id)return;const o=g;g=null;if(!o.on)return;o.sup=true;window.__vlSup=true;setTimeout(()=>window.__vlSup=false,80);
  const x=parseFloat((o.p.style.transform.match(/-?[\d.]+/)||[0])[0]),f=o.h[0],l=o.h[o.h.length-1],v=l[0]>f[0]?(l[1]-f[1])/(l[0]-f[0]):0;
  const close=e.type==='pointerup'&&(x>o.W*.35||v>.4);const vl=$('#drw .vl');
  o.p.style.transition='transform .3s cubic-bezier(.2,.9,.25,1),opacity .3s';if(vl)vl.style.transition='opacity .3s';
  if(close){drawer(false);setTimeout(()=>{o.p.style.cssText='';vl&&(vl.style.cssText='')},350)}
  else{o.p.style.transform='';o.p.style.opacity='';if(vl)vl.style.opacity='';setTimeout(()=>{o.p.style.transition='';vl&&(vl.style.transition='')},320)}}
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',end);
 document.addEventListener('click',e=>{if(window.__vlSup&&e.target.closest&&e.target.closest('#drw .vl')){e.preventDefault();e.stopPropagation()}},true);
})();

/* la X de la cesta cae justo encima del icono de la cesta del header */
function drwAlign(){const b=[...document.querySelectorAll('#top [data-a=cartopen]')].find(e=>e.getBoundingClientRect().width>0),d=$('#drw');if(!b||!d)return;
 const r=b.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,cl=v=>Math.max(4,Math.min(240,Math.round(v)));
 const xr=Math.max(4,Math.round(innerWidth-cx-22));d.style.setProperty('--xr',xr+'px');d.style.setProperty('--xt',cl(cy-22)+'px');d.classList.toggle('xw',xr>120)}
addEventListener('resize',()=>{if(DRW.open)drwAlign()});
