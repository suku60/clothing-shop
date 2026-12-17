"use strict";
/* Tema guardado: se aplica antes de pintar para evitar parpadeos. */
(function(){var t='dark';try{t=localStorage.getItem('clothshop.theme')==='light'?'light':'dark'}catch(e){}document.documentElement.dataset.theme=t;
var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',t==='light'?'#FFFFFF':'#141414')})();
