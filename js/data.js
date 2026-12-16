"use strict";
/* Datos ficticios y valores por defecto. Todo lo configurable acaba en S.cfg (panel Gestión). */
const THEME_V='0.2';
const COL={Blanco:'#EEEBE3',Negro:'#1B1B1D',Salvia:'#8FA58B',Azul:'#2F4F7F',Denim:'#6C8DB5',Gris:'#9AA0A8',Camel:'#B98F5E',Burdeos:'#6E1F2E',Rayas:'#C9D3E3',Arena:'#D8C7A5',Marino:'#1F2F4A'};
const TYPES={camisetas:'Camisetas',camisas:'Camisas',jerseis:'Jerséis',sudaderas:'Sudaderas',pantalones:'Pantalones',vestidos:'Vestidos',faldas:'Faldas',abrigos:'Abrigos',accesorios:'Accesorios',servicios:'Servicios','sin-categorizar':'Sin categorizar'};
const HIDDEN_CATS=['sin-categorizar','otros'];
const GENS={mujer:'Mujer',hombre:'Hombre'};
const BRANDS=[
{id:'lino-co',n:'Lino & Co',d:'Lino y algodón lavado, cortes sencillos y colores de tierra.',ban:'#8FA58B',ico:1},
{id:'norte-studio',n:'Norte Studio',d:'Camisería de popelín y oxford con acabados cuidados.',ban:'#2F4F7F',ico:1},
{id:'taller-boreal',n:'Taller Boreal',d:'Lana, paño y piel para el invierno, hechos para durar.',ban:'#6E1F2E',ico:1},
{id:'mar-abierto',n:'Mar Abierto',d:'Rayas, algodón orgánico y prendas ligeras de costa.',ban:'#6C8DB5',ico:1},
{id:'urdimbre',n:'Urdimbre',d:'',ban:'#B98F5E',ico:1},
{id:'casa-arrayan',n:'Casa Arrayán',d:'Vestidos y faldas de punto fino y satén reciclado.',ban:'',ico:1},
{id:'nube-basicos',n:'Nube Básicos',d:'Básicos de diario con buen gramaje.',ban:'#9AA0A8',ico:1},
{id:'ribera-denim',n:'Ribera Denim',d:'Vaqueros y chinos de algodón reciclado.',ban:'#1F2F4A',ico:0}];
const SHAPE={
camisetas:'M30 15L10 30l8 15 10-5v65h44V40l10 5 8-15-20-15q-20 14-40 0z',
camisas:'M30 14L6 40v45h10l6-35h4v58h48V50h4l6 35h10V40L70 14q-20 12-40 0zM50 24v84',
jerseis:'M30 14L6 40v45h10l6-35h4v58h48V50h4l6 35h10V40L70 14q-20 12-40 0zM26 98h48',
sudaderas:'M30 18L6 42v43h10l6-34h4v57h48V51h4l6 34h10V42L70 18q-20 20-40 0zM38 80h24v18H38z',
pantalones:'M28 8h44l4 104H54L50 45l-4 67H24z',
vestidos:'M36 8h8q6 14 12 0h8l2 32 18 72H16l18-72z',
faldas:'M30 18h40l18 84H12z',
abrigos:'M30 10L8 34v68h12l4-52v62h52V50l4 52h12V34L70 10 50 34zM50 34v78',
accesorios:'M22 14h18v50h16V14h22v18H66v62H40V32H22z',
servicios:'M14 20h72v52H50L30 94V72H14z',
'sin-categorizar':'M36 10h28v50l18 22v18H30V62z'};
/* Guías de tallas en formato único: primera columna medida del cuerpo, de menos a más */
const GUIDE={
t:{c1:'Pecho del cuerpo (cm)',cols:['Talla','Largo (cm)','Hombros (cm)'],rows:[['82–86','XS',62,36],['86–90','S',64,38],['90–96','M',66,40],['96–102','L',68,42],['102+','XL',70,44]]},
b:{c1:'Cintura del cuerpo (cm)',cols:['Talla','Largo exterior (cm)','Cadera (cm)'],rows:[['64–68','36',98,90],['68–72','38',100,94],['72–78','40',102,98],['78–84','42',104,104],['84+','44',106,110]]}};
const TECN=['Suavidad','Transpirabilidad','Abrigo','Elasticidad','Resistencia'];
const CARE={l30:['🫧','Lavar a máx. 30 °C'],nolej:['⛔','No usar lejía'],plb:['♨','Plancha a baja temperatura'],sec:['🌤','Secar al aire'],sinsec:['🚫','No usar secadora'],seco:['🧼','Limpieza en seco']};
const ICONMAT=[['lino','🌿'],['algod','☁️'],['lana','🐑'],['merino','🐑'],['viscosa','🌱'],['poli','♻️'],['elast','〰️'],['poliam','🧵'],['piel','🐄'],['cuero','🐄']];

function mk(o){return Object.assign({g:['mujer','hombre'],t:'t',fit:'normal',col:['Negro'],mat:[],car:[],oc:[],te:'todo',s:0,abr:1,care:['l30','nolej','plb','sec'],cmp:[],otros:[]},o)}
const P=[
mk({id:'p1',n:'Camiseta Lino Nube',sub:'Lino y algodón',c:'camisetas',b:'lino-co',p:24.9,col:['Blanco','Salvia','Negro'],fit:'normal',mat:[['Lino',55],['Algodón',45]],car:['transpirable','sin plancha'],oc:['diario','verano'],te:'verano',s:1,new:1,abr:0,d:'Camiseta fresca de lino y algodón, con caída suave.',lg:'Un básico de verano con tacto seco. El lino se suaviza con cada lavado.',out:['XS'],cmp:['p9','p18']}),
mk({id:'p2',n:'Camiseta Boxy Gramaje',c:'camisetas',b:'nube-basicos',p:19.9,o:29.9,col:['Negro','Gris','Blanco'],fit:'grande',mat:[['Algodón',100]],car:['sin costuras laterales'],oc:['diario'],te:'todo',d:'Corte boxy en algodón de 220 g/m².',lg:'Corte ancho y hombro caído. Tejido denso que no transparenta.',out:['XL'],abr:0}),
mk({id:'p3',n:'Camisa Popelín Rayas',c:'camisas',b:'norte-studio',p:39.9,col:['Rayas','Blanco'],mat:[['Algodón',100]],car:['planchado fácil'],oc:['oficina'],te:'entretiempo',d:'Camisa de popelín con raya fina.',lg:'Popelín ligero, cuello clásico y puño con doble botón.'}),
mk({id:'p4',n:'Camisa Oxford Clásica',sub:'Algodón orgánico',c:'camisas',b:'norte-studio',p:44.9,col:['Azul','Blanco'],g:['hombre'],fit:'pequeno',mat:[['Algodón orgánico',100]],car:['planchado fácil'],oc:['oficina','diario'],te:'entretiempo',s:1,d:'Oxford de algodón orgánico con cuello button-down.',lg:'Tejido oxford de trama visible. Tiende a ser pequeña: mejor una talla más.',out:['S','M']}),
mk({id:'p5',n:'Jersey Merino Gris',c:'jerseis',b:'taller-boreal',p:59.9,col:['Gris','Camel','Burdeos'],g:['hombre','mujer'],mat:[['Lana merino',100]],car:['térmico','antibolas'],oc:['oficina','frío'],te:'invierno',s:1,abr:3,care:['l30','nolej','plb','sinsec'],d:'Jersey de lana merino extrafina.',lg:'Punto fino, cálido sin ser pesado. Regula la temperatura.',cmp:['p10','p22']}),
mk({id:'p6',n:'Jersey Cuello Alto Canalé',c:'jerseis',b:'urdimbre',p:49.9,o:69.9,g:['mujer'],col:['Negro','Camel'],fit:'pequeno',mat:[['Viscosa',70],['Poliamida',30]],car:['elástico'],oc:['diario','frío'],te:'invierno',abr:2,d:'Canalé elástico con cuello alto.',lg:'Se ajusta al cuerpo sin apretar. Tiende a ser pequeño.',out:['L']}),
mk({id:'p7',n:'Sudadera Capucha Esencial',c:'sudaderas',b:'nube-basicos',p:45.9,col:['Gris','Negro','Salvia'],fit:'grande',mat:[['Algodón',80],['Poliéster',20]],car:['felpa suave'],oc:['diario','deporte'],te:'entretiempo',abr:2,d:'Sudadera con capucha y bolsillo canguro.',lg:'Felpa por dentro, capucha forrada, corte amplio.'}),
mk({id:'p8',n:'Chino Recto Algodón',c:'pantalones',b:'ribera-denim',p:49.9,col:['Camel','Azul','Negro'],g:['hombre'],t:'b',mat:[['Algodón',98],['Elastano',2]],car:['elástico','planchado fácil'],oc:['oficina','diario'],te:'entretiempo',d:'Chino de corte recto con algo de elasticidad.',lg:'Algodón con 2 % de elastano para moverte con comodidad.',out:['36']}),
mk({id:'p9',n:'Vaquero Wide Lavado',c:'pantalones',b:'ribera-denim',p:59.9,col:['Denim','Negro'],t:'b',mat:[['Algodón reciclado',100]],car:['denim rígido'],oc:['diario'],te:'todo',s:1,d:'Vaquero de pierna ancha con lavado suave.',lg:'Algodón reciclado, tiro alto, pierna ancha y larga.',out:['44']}),
mk({id:'p10',n:'Pantalón Pinza Lana',c:'pantalones',b:'taller-boreal',p:69.9,col:['Gris','Negro'],t:'b',fit:'pequeno',mat:[['Lana',60],['Poliéster reciclado',40]],car:['planchado fácil'],oc:['oficina'],te:'invierno',s:1,abr:2,d:'Pantalón de pinzas en mezcla de lana.',lg:'Cintura alta, pinzas marcadas y pernera recta.'}),
mk({id:'p11',n:'Vestido Camisero Midi',c:'vestidos',b:'mar-abierto',p:54.9,col:['Azul','Blanco','Salvia'],g:['mujer'],mat:[['Viscosa Ecovero',100]],car:['transpirable'],oc:['diario','oficina'],te:'verano',s:1,abr:0,d:'Vestido midi con botones y cinturón.',lg:'Viscosa Ecovero de caída fluida y cinturón en el mismo tejido.'}),
mk({id:'p12',n:'Vestido Punto Fino',c:'vestidos',b:'casa-arrayan',p:39.9,o:59.9,col:['Burdeos','Negro'],g:['mujer'],fit:'pequeno',mat:[['Viscosa',65],['Poliamida',35]],car:['elástico'],oc:['fiesta'],te:'entretiempo',d:'Vestido de punto fino, ajustado.',lg:'Punto fino con elasticidad. Tiende a ser pequeño.',out:['XS','S']}),
mk({id:'p13',n:'Falda Plisada Satén',c:'faldas',b:'casa-arrayan',p:34.9,col:['Camel','Negro','Salvia'],g:['mujer'],mat:[['Poliéster reciclado',100]],car:['plisado permanente'],oc:['fiesta','oficina'],te:'todo',d:'Falda plisada de satén con goma en la cintura.',lg:'Plisado permanente que no se marca al lavar.',guiaRaw:[['96 - 102 cm','L',68,42],['82 - 86 cm','XS',62,36],['90 - 96 cm','M',66,40],['86 - 90 cm','S',64,38],['102 cm +','XL',70,44]]}),
mk({id:'p14',n:'Abrigo Paño Largo',c:'abrigos',b:'taller-boreal',p:119,col:['Camel','Gris'],fit:'grande',mat:[['Lana',70],['Poliamida',30]],car:['impermeable ligero','forro'],oc:['frío','oficina'],te:'invierno',abr:3,care:['seco','nolej','sinsec'],d:'Abrigo largo de paño con forro interior.',lg:'Paño de lana, solapa ancha, dos bolsillos de ojal.',out:['XS'],cmp:['p5','p22']}),
mk({id:'p15',n:'Cazadora Acolchada',c:'abrigos',b:'mar-abierto',p:79.9,o:99.9,col:['Negro','Azul'],mat:[['Poliéster',100]],car:['relleno reciclado','repelente al agua'],oc:['lluvia','frío'],te:'invierno',abr:2,d:'Cazadora ligera acolchada con relleno reciclado.',lg:'Repelente al agua, cuello alto y cremallera frontal.',out:['M']}),
mk({id:'p16',n:'Falda Denim Mini',c:'faldas',b:'ribera-denim',p:29.9,col:['Denim','Negro'],g:['mujer'],fit:'pequeno',mat:[['Algodón',100]],car:['denim rígido'],oc:['diario'],te:'verano',d:'Minifalda vaquera con botones al frente.',lg:'Tiro alto y bolsillos traseros.'}),
mk({id:'p17',n:'Camiseta Rayas Marinera',c:'camisetas',b:'mar-abierto',p:22.9,col:['Marino','Blanco'],g:['mujer'],noficha:1,mat:[],car:[],oc:['diario'],te:'verano',d:'Camiseta marinera de manga larga.',lg:'Camiseta marinera clásica. Composición: 97% algodón, 3% elastano. Cuidados: lavar a 30 °C.'}),
mk({id:'p18',n:'Pantalón Lino Ancho',c:'pantalones',b:'lino-co',p:52.9,col:['Arena','Negro'],t:'b',noficha:1,mat:[],oc:['verano'],te:'verano',d:'Pantalón de lino de pierna ancha.',lg:'Pantalón fresco para verano. Composición: 100% lino. Cuidados: lavar a 30 °C.'}),
mk({id:'p19',n:'Vestido Lino Largo',c:'vestidos',b:'lino-co',p:64.9,col:['Arena','Salvia'],g:['mujer'],mat:[['Lino',100]],car:['transpirable'],oc:['verano','fiesta'],te:'verano',s:1,abr:0,d:'Vestido largo de lino con aberturas laterales.',lg:'Lino 100 %. Vuelve en pocas semanas.',out:['XS','S','M','L','XL']}),
mk({id:'p20',n:'Chaqueta Piel Vuelta',sub:'Solo recogida en tienda',c:'abrigos',b:'taller-boreal',p:189,col:['Negro','Camel'],mat:[['Piel',100]],car:['forro de algodón'],oc:['frío'],te:'invierno',abr:2,pickup:1,care:['seco','nolej','sinsec'],d:'Chaqueta de piel curtida vegetal.',lg:'Se entrega solo en tienda para probártela y ajustarla.'}),
mk({id:'p21',n:'Jersey Edición Socios',c:'jerseis',b:'urdimbre',p:74.9,col:['Burdeos'],mat:[['Lana merino',100]],oc:['frío'],te:'invierno',abr:3,clients:1,d:'Edición limitada para clientes registrados.',lg:'Solo pueden comprarlo clientes con cuenta.'}),
mk({id:'p22',n:'Bufanda Lana Ligera',c:'accesorios',b:'taller-boreal',p:24.9,col:['Gris','Burdeos','Camel'],t:'u',noguia:'Es de talla única, no necesita guía.',mat:[['Lana',100]],oc:['frío'],te:'invierno',abr:3,d:'Bufanda ligera de lana, 180 × 40 cm.',lg:'Se puede llevar doblada o suelta.'}),
mk({id:'p23',n:'Gorro Canalé',c:'accesorios',b:'nube-basicos',p:14.9,col:['Negro','Gris'],t:'u',noguia:'Es de talla única, no necesita guía.',mat:[['Acrílico',100]],oc:['frío'],te:'invierno',abr:2,hideDesc:1,d:'',lg:''}),
mk({id:'p24',n:'Calcetines Pack 3',c:'sin-categorizar',b:'nube-basicos',p:12.9,col:['Blanco','Negro'],t:'u',g:['mujer','hombre'],noguia:'Se venden por tallas de calzado, no por prenda.',mat:[['Algodón',80],['Poliamida',20]],oc:['diario'],te:'todo',abr:1,d:'Pack de tres pares de calcetines.',lg:'Pack de tres pares de calcetín liso.'}),
mk({id:'p25',n:'Asesoría de estilismo online',sub:'Sesión de 45 minutos',c:'servicios',b:'urdimbre',p:29,col:['Negro'],t:'s',servicio:1,noguia:'Es un servicio, no una prenda.',mat:[],oc:[],d:'Una estilista revisa tu armario y te propone looks.',lg:'Sesión por videollamada de 45 minutos. Rellena el formulario y te contactamos.\n[form:asesoria]'})
];
P.forEach(p=>{p.sizes=p.t==='b'?['36','38','40','42','44']:p.t==='t'?['XS','S','M','L','XL']:p.t==='u'?['Única']:['Sesión'];p.out=p.out||[];p.low=p.low||(p.id==='p5'?['XL']:[])});
const PM=Object.fromEntries(P.map(p=>[p.id,p]));
const OCAS=['diario','oficina','fiesta','frío','lluvia','verano','deporte'];
const MATS=['Lino','Algodón','Lana','Viscosa','Poliéster','Piel'];
const FIT={pequeno:'Tiende a ser pequeña',grande:'Tiende a ser grande',normal:'Talla habitual'};
const REVIEWS=[
{n:'Marta R.',t:5,x:'Pedí la camisa Oxford y la guía de tallas acertó a la primera. El envío llegó en dos días y el tejido es mucho mejor de lo que esperaba. Repetiré seguro con otra prenda de la misma marca.'},
{n:'Álex P.',t:5,x:'Me avisaron cuando volvió mi talla del vaquero. Un detalle que se agradece.'},
{n:'Lucía G.',t:4,x:'El vestido camisero es cómodo y no se arruga. La recogida en tienda fue rápida y me dejaron probármelo antes de salir.'},
{n:'Daniel S.',t:5,x:'La asesoría de estilismo me ayudó a ordenar el armario. Muy recomendable.'}];
const BASE_DEL='2026-12-16';

function defCfg(){return{
pluginV:THEME_V,entorno:'pruebas',
envios:{corte:'15:00',plazo:'24-72 horas',plazoPT:'48-72 horas',gratisDesde:50,coste:3.95,aCalcular:['Baleares','Canarias','Ceuta','Melilla','Azores','Madeira','A calcular manualmente'],pagoPendiente:true,infoRemotas:'Entregas en poblaciones remotas pueden tardar un día más.',festivos:['2026-12-25','2027-01-01','2027-01-06']},
pickup:{tiendas:['gran-via','ribera']},
tel:[{id:'tienda',n:'Tienda online',tel:'+34 960 000 001',wa:'34960000001'},{id:'almacen',n:'Almacén',tel:'+34 960 000 002',wa:'34960000002'},{id:'gran-via',n:'Tienda Gran Vía',tel:'+34 960 000 003',wa:'34960000003'},{id:'ribera',n:'Tienda Ribera',tel:'+34 960 000 004',wa:'34960000004'}],
claims:['Envío gratis desde 50 €','Devolución gratuita en 30 días','Recíbelo en {entrega}','¿Dudas con la talla? Escríbenos por WhatsApp'],
contacto:{email:'hola@tramas.example',wa:'almacen',tel:'tienda',proveedoresWa:'almacen',proveedoresMail:'proveedores@tramas.example',redes:[{n:'Instagram',u:'https://instagram.com/'},{n:'TikTok',u:'https://tiktok.com/'},{n:'Pinterest',u:'https://pinterest.com/'}]},
home:{orden:[['slider',1,''],['ventajas',1,''],['descubre',1,'Descubre nuestro armario'],['destacados',1,'Destacados'],['novedades',1,'Novedades'],['ocasion',1,'Elige por ocasión'],['asesoria',1,'Asesoramiento'],['marcas',1,'Marcas en las que confiamos'],['historia',1,'Nuestra historia'],['opiniones',1,'Qué dicen de nosotros'],['tiendas',1,'Nuestras tiendas'],['porque',0,'¿Por qué elegir Tramas?']],
 slider:[{tipo:1,t:'Propósito',x:'Ropa básica hecha para durar, con tejidos que cuidan a las personas y al planeta.',bt:'Conoce nuestro propósito',u:'nosotros',cat:'camisetas',ov:['Lino','Algodón orgánico']},{tipo:1,t:'Criterio',x:'Elegimos cada prenda por su tejido, su patrón y cómo envejece.',bt:'Cómo elegimos',u:'nosotros',cat:'camisas',ov:['Tejido','Patrón','Costuras']},{tipo:1,t:'Conocimiento',x:'Guías de tallas claras y estilistas que te ayudan a acertar.',bt:'Habla con una estilista',u:'estilistas',cat:'vestidos',ov:[]},{tipo:2,t:'Tienda online',x:'Envío gratis desde 50 € y devolución gratuita en 30 días.',bt:'Ir a la tienda',u:'tienda',pid:'p5',ov:[]}],
 destacados:['p5','p9','p11','p14','p15','p1','p4','p7'],marcas:['lino-co','norte-studio','taller-boreal','mar-abierto','urdimbre','casa-arrayan','nube-basicos','ribera-denim'],resenas:[0,1,2,3],ventajas:[{t:'Envío rápido',x:'Plazo de {entrega}, de lunes a viernes.',u:'plazos-de-entrega'},{t:'Compra con confianza',x:'Paga con tarjeta, Bizum o PayPal.',u:'metodos-de-pago'},{t:'Devolución gratuita',x:'Tienes 30 días para probártelo.',u:'condiciones'},{t:'Ayuda con la talla',x:'Guía de tallas y calculadora en cada ficha.',u:'estilistas'}]},
tienda:{titulo:'Toda la tienda',texto:'Ropa básica para mujer y hombre. Filtra por talla para ver solo lo que tienes disponible.',carriles:[{t:'Camisetas',c:'camisetas'},{t:'Jerséis',c:'jerseis'},{t:'Pantalones',c:'pantalones'},{t:'Abrigos',c:'abrigos'}],faq:[{q:'¿Cuánto tarda mi pedido?',a:'Entre {entrega}, de lunes a viernes.'},{q:'¿Puedo devolver una prenda?',a:'Sí, tienes 30 días y la devolución es gratuita.'}],slider:[{tipo:3,t:'Nueva temporada',x:'',bt:'Ver novedades',u:'tienda',cat:'jerseis',ov:[]}]},
tiendas:[{id:'gran-via',n:'Tienda Gran Vía',dir:'Calle Gran Vía 10, Valencia (dirección ficticia)',tel:'gran-via',horario:'Lunes a sábado, 10:00–14:00 y 17:00–20:30',fest:{'2026-12-25':1,'2027-01-01':1,'2026-12-24':2},mapa:'Calle Gran Vía 10 Valencia'},{id:'ribera',n:'Tienda Ribera',dir:'Avenida de la Ribera 25, Gandía (dirección ficticia)',tel:'ribera',horario:'Lunes a sábado, 10:00–14:00 y 17:00–20:30',fest:{'2026-12-25':1},mapa:'Avenida de la Ribera 25 Gandía'}],
cuenta:{ayuda:'¿Necesitas ayuda con un pedido? Escríbenos por WhatsApp o llama al {telefono}.',faqs:[{q:'¿Cómo hago una devolución?',a:'Desde Mi cuenta > Pedidos, abre el pedido y pulsa «Solicitar devolución».'},{q:'¿Puedo cambiar la talla?',a:'Sí, en 30 días. Escríbenos y te lo organizamos.'}]},
ficha:{aviso:'',uso:'Sigue la etiqueta de cuidados de cada prenda.',alerg:'Si tienes la piel sensible, evita el contacto directo con lana sin forro.',adv:'Lava por separado las prendas de color la primera vez.',cons:'Guárdala doblada o en percha ancha, lejos de la humedad.',pest:{rec:{t:'Otras recetas',m:1},ing:{t:'Composición',m:1},ana:{t:'Características técnicas',m:1},adi:{t:'Acabados y certificaciones',m:1},ene:{t:'Nivel de abrigo',m:1},med:{t:'Medidas de la prenda',m:1},guia:{t:'Guía de tallas',m:1},uso:{t:'Uso',m:1},alerg:{t:'Alérgenos',m:1},adv:{t:'Advertencias',m:1},cons:{t:'Conservación',m:1},mm:{t:'Multimedia',m:1}},cat:{jerseis:[{t:'Lana y bolitas',x:'Quita las bolitas con un cepillo de cardas, nunca con cuchilla.'}],abrigos:[{t:'Cuidado del forro',x:'Lleva el abrigo a limpieza en seco una vez por temporada.'}]}},
clientes:{aviso:'Este producto es solo para clientes registrados. Inicia sesión para comprarlo.'},
estilismo:{aviso:'Servicio de estilismo: se marca en el pedido y en el TPV.'},
buscador:{filtros:true},
avisos:{bots:{recogida:'bot-recogida-demo',espera:'bot-espera-demo'},asuntoRec:'[RECOGIDA EN TIENDA - {n}]',asuntoEsp:'[PEDIDO EN ESPERA - {n}]'},
ajustes:{retraso:'Los pagos con Bizum pueden tardar unos minutos en confirmarse.',festivoLocal:'',pedidoPrueba:false},
cupones:[{c:'ESTILISTA10',pct:10}],
pagina:{
 nosotros:{t:'Nosotros',sec:[{k:'alt',t:'Nuestro propósito',x:'Vestir mejor con menos prendas. Elegimos tejidos nobles y patrones que no pasan de moda.',img:''},{k:'alt',t:'Nuestro criterio',x:'Probamos cada prenda con personas reales antes de venderla y revisamos cómo envejece.',img:''},{k:'alt',t:'Nuestro conocimiento',x:'Nuestras estilistas te ayudan a elegir talla y combinar.',img:''},{k:'cards',t:'Equipo',cards:[{t:'Samira',x:'Dirección y compras',img:''},{t:'Pablo',x:'Atención al cliente',img:''},{t:'Nuria',x:'Estilismo',img:''}]},{k:'cards',t:'Compromisos',cards:[{t:'Tejidos responsables',x:'Algodón orgánico, lino y materiales reciclados.'},{t:'Devolución sencilla',x:'30 días y gratis.'},{t:'Precios claros',x:'Sin sorpresas en el pago.'}]}]},
 'nuestra-historia':{t:'Nuestra historia',sec:[{k:'text',t:'Punto 0',x:'Texto provisional hasta que lo escriba Samira.'},{k:'tl',t:'Cronología',items:[{t:'2019',x:'Abrimos la primera tienda con una selección pequeña de básicos.',img:''},{t:'2020',x:'Lanzamos la tienda online.',img:''},{t:'2023',x:'Abrimos la segunda tienda.',img:''},{t:'2024',x:'Estrenamos las guías de tallas y la asesoría de estilismo.',img:''}]}]},
 compromiso:{t:'Nuestro compromiso',sec:[{k:'alt',t:'Con las personas',x:'Pagamos precios justos y trabajamos con talleres que conocemos.',img:''},{k:'alt',t:'Con el medio ambiente',x:'Reducimos plásticos y priorizamos fibras recicladas.',img:''}],cta:true},
 personas:{t:'Personas',sec:[{k:'alt',t:'Talleres con nombre propio',x:'Conocemos a quien cose cada prenda.',img:''}],cta:true},
 'medio-ambiente':{t:'Medio ambiente',sec:[{k:'alt',t:'Menos, pero mejor',x:'Pedidos con embalaje reciclado y prendas pensadas para durar.',img:''}],cta:true},
 estilistas:{t:'Estilistas',sec:[{k:'cards',t:'Equipo',cards:[{t:'Nuria',x:'Estilista de armario',img:''},{t:'Iván',x:'Estilista de imagen',img:''}]},{k:'text',t:'Consulta online',x:'Reserva una sesión de 45 minutos. [producto:p25]'},{k:'text',t:'Armario personalizado',x:'Cuéntanos tu día a día y te proponemos una cápsula de prendas.\n[form:asesoria]'}]},
 empleo:{t:'Empleo',sec:[]},
 contacto:{t:'Contacto',sec:[]},
 404:{t:'Esta página no existe',sec:[{k:'text',t:'No hemos encontrado lo que buscas',x:'Prueba con el buscador o vuelve a la tienda.'}]}},
legal:{aviso:{t:'Aviso legal',x:'Tramas es una tienda ficticia de demostración. Titular: Tramas Demo S.L. (datos ficticios).',rev:[]},privacidad:{t:'Privacidad',x:'I. Datos personales. Solo guardamos en tu navegador lo necesario para que la demo funcione.\n\nII. Política de cookies. Esta web usa almacenamiento local para tu cesta, favoritos y la lista de vistos recientemente. No usa cookies de seguimiento. Puedes rechazar las no esenciales.',rev:[]},condiciones:{t:'Condiciones',x:'Condiciones generales de compra de la demostración.\n\n@plazos-de-entrega|Plazos de entrega\nLos pedidos salen de lunes a viernes antes de la hora de corte. Plazo: {entrega}. Portugal: {entrega_pt}.\n\n@metodos-de-pago|Métodos de pago\nTarjeta, Bizum, PayPal y «Pago pendiente» en envíos a calcular manualmente.\n\n@devoluciones|Devoluciones\nTienes 30 días para devolver tu pedido, sin coste.',rev:[]},compromisos:{t:'Compromisos',x:'Compromisos de Tramas con clientes, talleres y entorno.',rev:[]}},
empleo:[{id:'e1',t:'Dependiente/a de tienda (Valencia)',x:'Jornada completa. Atención al cliente y reposición.'},{id:'e2',t:'Estilista online',x:'Media jornada. Asesorías por videollamada.'}],
guiaAuto:false,
rendimiento:[['Tema Tramas','app.css, data.js, core.js, shop.js, cart.js, account.js, pages.js','Todas las páginas'],['Fuentes de Google','Bricolage Grotesque, DM Sans','Todas las páginas'],['Mapa de Google','iframe al pulsar «Cargar mapa»','Tiendas']],
otros:[['Piensos por marca (equivalente: orden por marca)','Sustituido por «Orden por marca» en Tienda',1],['Fragmento: tallas en el título','Desactivado',1],['Fragmento: aviso de envío','Desactivado',1],['Fragmento: botón WhatsApp','Desactivado',1]]
}}

function defState(){return{version:'0.2',me:'juanma',theme:'auto',
users:[{id:'juanma',name:'Juanma',email:'juanma@demo.test',h:'',owner:true,role:'admin',dev:'si'},{id:'iker',name:'Iker',email:'iker@demo.test',h:'',owner:false,role:'gestor',dev:'si'}],
data:{},notes:[{id:'n1',by:'juanma',tipo:'Mejora',texto:'Mostrar el filtro de talla arriba y abierto por defecto en el catálogo.',ctx:'Pantalla: Tienda',estado:'hecha',resueltaEn:'0.1',fecha:'2026-12-15',ej:1},{id:'n2',by:'iker',tipo:'Fallo',texto:'El aviso «Avisarme cuando vuelva» se confunde con un botón de compra. Debería verse más claro.',ctx:'Pantalla: Ficha · Camisa Oxford Clásica',estado:'pendiente',fecha:'2026-12-15',ej:1}],reviews:{n2:'pendiente'},
versions:[{v:'0.2',fecha:'2026-12-16',items:['Tema y panel Gestión inspirados en el documento de La Despensa Canina: cabecera con avisos, buscador con sugerencias, portada configurable, listados con filtros, ficha con desplegables, calculadora de talla, cesta lateral con deshacer, pago con reglas de envío, Mi cuenta, avisos de stock, correos, páginas de contenido y migración.']},{v:'0.1',fecha:'2026-12-15',items:['Catálogo ficticio de 16 prendas con filtros, favoritos, ficha, guía de tallas y cesta.','Herramientas de desarrollador: notas, prompts, revisión, historial y versiones.']}],
cfg:defCfg(),stock:{},fichas:{},alerts:[],orders:[],emails:[],avisos:[],mensajes:[],lotes:[],ckc:'',pending:null,undo:null}}
