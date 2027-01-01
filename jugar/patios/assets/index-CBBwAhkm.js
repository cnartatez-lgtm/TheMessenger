(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=new URLSearchParams(typeof location>`u`?``:location.search),t=e.get(`chapter`)===`3`,n=e.get(`preview`)===`1`,r=`river/garden.glb`,i={north:-14,south:-6,halfSpan:2.35,passage:1.9},a=(e,t)=>({x:e,z:t}),o=[a(-10,13),a(12.1,7.6),a(12.1,-17.35),a(-13.1,-32.6),a(12.2,-32.15)],s=e=>e.z>10?`Jardín del pastor`:e.z>-5.9?`Patio de la higuera`:e.z>-14.1?`Puente de piedra`:e.z>-22?`Terraza de las palmeras`:e.z>-30?`Paseo de las torres`:e.x<-4?`Torre de vigilancia`:e.x>4?`Patio de los lirios`:`Puerta del pastor`,c=[{x:-14.32,z:13.12,w:4.68,d:3.75},{x:-5.15,z:16.69,w:3.7,d:2.3},{x:-4.7,z:10.45,w:3.2,d:1.7},{x:15.57,z:7.55,w:3.95,d:3.1},{x:4.32,z:6.4,w:2.1,d:4.1},{x:8.38,z:-4.46,w:4.7,d:1.89},{x:-9.81,z:-4.57,w:3.82,d:1.8},{x:15.63,z:-17.1,w:3.7,d:3.36},{x:-16.03,z:-32.52,w:2.68,d:3.64},{x:15.62,z:-32.18,w:3.4,d:2.81},{x:6.11,z:-36.9,w:3.05,d:2.38},{x:-4.49,z:-36.9,w:2.4,d:2.42}],l=[a(-.85,-3.3),a(-1.28,5.75),a(-.4,11.8),a(-6.3,12.37),a(-.4,11.8),a(.95,5.6),a(1,-2.8),a(7.85,-2.6),a(1,-2.8)],u=[a(-1.15,-15.86),a(-.27,-22.1),a(.25,-29.65),a(-.24,-22.1),a(1.05,-16.2),a(7,-16.75),a(1,-16.5),a(.18,-9.6)],d=[[a(9.1,14.24),a(12.28,14.24),a(12,10.57),a(9.1,10.57)],[a(8.3,-29.7),a(8.45,-23.9),a(8.44,-20.3),a(8.36,-24)]],f=[[a(-13,10.07),a(-8.1,10.02),a(-7.93,15.2),a(-8.1,10.02)],[a(6.6,10.1),a(10.03,10.3),a(10.05,5.6),a(6.95,5.35)],[a(10.6,-19.45),a(15.85,-19.71),a(10.55,-19.4),a(8.69,-16.43)]],p=[0,1,2,3,4],m=(1<<p.length)-1,h=(e,t)=>!!(e&1<<t);function g(e){let t=0;for(let n of p)h(e,n)&&t++;return t}function _(e,t,n,r){let i=p.length+Number(t),a=1/0;for(let t of p){if(h(e,t))continue;let o=r[t],s=(n.x-o.x)**2+(n.z-o.z)**2;s<a&&(i=t,a=s)}return i}var v=class{#e;#t;#n=[];#r=[];constructor(e,t=Math.random){this.#e=e,this.#t=t}deal(){let e=[],t=Math.min(3,this.#e.length);for(;e.length<t;){this.#n.length||(this.#n=[...this.#e]);let t=this.#n.filter(t=>!e.includes(t)),n=t.filter(e=>!this.#r.includes(e)),r=n.length?n:t,i=r[Math.floor(this.#t()*r.length)];this.#n.splice(this.#n.indexOf(i),1),e.push(i)}this.#r=e;let n=Math.floor(this.#t()*2),r=Math.floor(this.#t()*t);return e.map((e,t)=>{let i=t===r?1-n:n,a=[...e.answers];return i!==e.correctIndex&&a.reverse(),{...e,answers:a,correctIndex:i}})}},y=[{place:`Jardín del pastor`,title:`Corrientes tranquilas`,verses:`1–2`,text:`El Señor es mi pastor, y por ello tengo todo lo que necesito. Me da descanso en verdes pastos. Me guía a corrientes tranquilas.`,words:[`pastor`,`corrientes`],extra:`guardián`},{place:`Patio de la higuera`,title:`El camino correcto`,verses:`3`,text:`Me consuela, me guía por el camino correcto, por su nombre.`,words:[`consuela`,`camino`],extra:`ayuda`},{place:`Terraza de las palmeras`,title:`Tú estás conmigo`,verses:`4`,text:`Incluso cuando camino por el valle oscuro de la muerte, no tengo miedo de ningún mal, porque tú estás ahí conmigo. Tu vara y tu bastón me protegen.`,words:[`valle`,`bastón`],extra:`escudo`},{place:`Torre de vigilancia`,title:`Una copa rebosante`,verses:`5`,text:`Preparas un banquete para mí en presencia de mis enemigos. Me honras ungiendo mi cabeza con aceite. ¡Mi copa está tan llena que se desborda!`,words:[`banquete`,`aceite`],extra:`perfume`},{place:`Patio de los lirios`,title:`La casa del Señor`,verses:`6`,text:`Estoy completamente seguro de que tu bondad y tu amor inagotable estarán conmigo toda mi vida, y viviré para siempre en la casa del Señor.`,words:[`bondad`,`siempre`],extra:`fidelidad`}],b=y.map(e=>e.place);function x(e,t=Math.random){let{words:n,extra:r}=y[e],i=[...n,r];for(let e=i.length-1;e>0;e--){let n=Math.floor(t()*(e+1)),r=i[e];i[e]=i[n],i[n]=r}return i}var S=p[p.length-1],C=y.reduce((e,t)=>e+t.words.length,0),w=C-y[S].words.length,T=e=>`ABCDE`[e],E=e=>`Salmo 23:`+y[e].verses+` · VBL`,D=e=>e+` de `+C;function O(e,t,n=``){let r=document.createElement(e);return r.className=`tm-`+t,r.textContent=n,r}function k(e,t,n,r=`primary`){let i=document.createElement(`button`);return i.type=`button`,i.className=`tm-`+r,i.textContent=e,i.dataset.action=t,i.onclick=n,i}function A(e,t=y[e].words.length){let{text:n,words:r}=y[e],i=O(`p`,`paper`),a=0;return r.forEach((e,r)=>{let o=n.indexOf(e,a);if(i.append(n.slice(a,o)),r<t)i.append(O(`mark`,`highlight`,e));else{let e=O(`span`,r===t?`blank tm-current`:`blank`,String(r+1));e.setAttribute(`aria-label`,`Espacio `+(r+1)),i.append(e)}a=o+e.length}),i.append(n.slice(a)),i}function j(e,t,n,r=0){let i=new v(n),a=document.createElement(`div`);a.id=`river-memory`,a.hidden=!0,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-labelledby`,`river-memory-title`);let o=O(`div`,`card`);o.tabIndex=-1;let s=O(`div`,`label`),c=O(`h2`,`title`);c.id=`river-memory-title`;let l=O(`div`,`body`),u=O(`div`,`bar`);o.append(s,c,l,u),a.append(o),e.append(a);let d=Number.isInteger(r)&&r>=0&&r<=m?r:0,f=null;function _(){t.silence?.(),a.hidden=!0,f?.focus({preventScroll:!0}),f=null}for(let e of[`pointerdown`,`pointermove`,`pointerup`,`click`,`touchstart`,`touchend`,`keyup`])a.addEventListener(e,e=>e.stopPropagation());a.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.key===`Escape`){e.preventDefault();let t=a.querySelector(`[data-action=close],[data-action=back],[data-action=start],[data-action=explore],[data-action=home],[data-action=pray]`);e.repeat||t?.click()}else if(e.key===`Tab`){let t=[...a.querySelectorAll(`button:not(:disabled),a`)].filter(e=>!e.hidden);if(!t.length)return;e.preventDefault();let n=t.indexOf(document.activeElement);t[e.shiftKey?n<=0?t.length-1:n-1:(n+1)%t.length]?.focus()}});function b(e,n,r){t.silence?.(),a.hidden&&(f=document.activeElement instanceof HTMLElement?document.activeElement:null),a.hidden=!1,a.dataset.step=e,s.textContent=n,c.textContent=r,l.replaceChildren(),u.replaceChildren(),o.scrollTop=0,o.focus({preventScroll:!0})}let j=e=>l.append(O(`p`,`note`,e)),M=e=>l.append(O(`p`,`prompt`,e)),N=()=>k(`Cerrar`,`close`,_,`secondary`),P=()=>g(d)+` de `+p.length;function ee(){return`Faltan · `+p.filter(e=>!h(d,e)).map(e=>T(e)+` · `+y[e].place).join(`  /  `)}function F(e){let n=!h(d,e);d|=1<<e,t.pray(e,n)}function I(e){t.speak&&u.append(k(`Escuchar`,`listen`,()=>t.speak?.(e),`secondary`))}function L(e){b(`credits`,`Salmo 23:1–6`,`Versión Biblia Libre`),j(`Versión Biblia Libre © 2025 Jonathan Gallagher. Traducción de Jonathan Gallagher y Shelly Barrios de Avila. Colaboraron Gustavo Sanabria y Rebekah Põldaas.`),j(`Los ejercicios ocultan dos palabras por fragmento. En el versículo 5 añadimos «de» después de «en presencia». El texto y las adaptaciones se ofrecen bajo CC BY-SA 4.0, sin implicar el aval de los traductores.`);let t=O(`div`,`links`);for(let[e,n]of[[`Leer el Salmo 23`,`https://ebible.org/spavbl/PSA023.htm`],[`Créditos`,`../scripture/creditos.html`],[`CC BY-SA 4.0`,`https://creativecommons.org/licenses/by-sa/4.0/deed.es`]]){let r=document.createElement(`a`);r.target=`_blank`,r.rel=`noopener noreferrer`,r.href=n,r.textContent=e,t.append(r)}l.append(t),u.append(k(`Volver`,`back`,e))}function te(e){let n=p.filter(e=>h(d,e));if(!n.length)b(`letter`,`La carta · `+P(),`Busca a un creyente`),j(`Habla con un creyente para recibir un fragmento.`);else{let r=e!==void 0&&n.includes(e)?e:n[0],i=n.indexOf(r),a=n[i-1],o=n[i+1];b(`letter`,T(r)+` · `+E(r)+` · `+P(),y[r].title),l.append(A(r)),t.speak?.(r),I(r),a!==void 0&&u.append(k(`Anterior`,`prev`,()=>te(a),`secondary`)),o!==void 0&&u.append(k(`Siguiente`,`next`,()=>te(o),`secondary`))}d!==m&&M(ee()),u.append(k(`Créditos`,`credits`,()=>L(()=>te(e)),`link`),N())}function R(){b(`done`,`Salmo 23 · `+P(),`Rumbo al zaguán`),j(`¡Ya tienes la carta completa! Repasa los cuatro primeros fragmentos en el zaguán (Z). Completarás el último en la puerta (P).`),u.append(k(`Leer la carta`,`read`,()=>te(),`secondary`),k(`Ir al zaguán`,`explore`,_)),t.complete(),t.speak?.(`done`)}function z(e){let n=!h(d,e);n&&F(e);let r=y[e];b(n?`receive`:`repeat`,T(e)+` · `+r.place+` · `+E(e),r.title),l.append(A(e)),t.speak?.(e),n?(M(`Fragmento `+T(e)+` recibido · `+P()),d!==m&&(j(ee()),e===1&&d===3&&j(`Desde aquí puedes vigilar el puente. Lanza harina para distraer al guardia y cruza cuando se aleje.`)),u.append(k(`Orar y continuar`,`pray`,d===m?R:_))):(j(`Ya tienes este fragmento. Vuelve a orar para reponer la harina y el aceite.`),u.append(N(),k(`Volver a orar`,`pray`,()=>{F(e),_(),t.speak?.(`pray`)})))}function ne(e){let t=d!==m;b(`locked`,`La carta · `+P(),t?`Faltan fragmentos`:e?`La puerta te espera`:`Primero, el zaguán`),t?(j(ee()),M(`Puedes visitar a los creyentes en cualquier orden.`)):j(e?`Completa las dos últimas palabras en la puerta (P).`:`Sigue el mapa hasta el zaguán (Z) para repasar la carta.`),u.append(N())}function re(){b(`reviewed`,`El zaguán · `+D(w),`La puerta te espera`),j(`Solo faltan dos palabras. En la puerta podrás elegirlas con calma.`),M(`Si fallas dos veces, volverás al zaguán con tu carta.`),u.append(k(`Repasar el final`,`study`,()=>te(S),`secondary`),k(`Ir a la puerta`,`explore`,_)),t.onReview?.()}function ie(){b(`won`,`Los jardines del río · Nivel III`,`¡Carta entregada!`),l.append(O(`div`,`seal`,C+` / `+C)),j(`Los creyentes se reúnen junto al río y leen tu carta en voz alta.`),l.append(O(`p`,`paper`,y[S].text)),M(E(S)),u.append(k(`Menú principal`,`home`,()=>{_(),t.onHome?.()})),t.onWin?.(),t.speak?.(`promise`)}function ae(){b(`failed`,`El zaguán · `+D(w),`Dos respuestas incorrectas`),j(`Has vuelto al zaguán con los cinco fragmentos. Repasa el último y vuelve a la puerta para intentarlo de nuevo.`),u.append(k(`Leer el final`,`study`,()=>te(S),`secondary`),k(`Reintentar`,`explore`,_)),t.onFail?.()}function oe(e,n){let r=e===S,i=y[e],a=x(e),o=`Si vuelves a fallar, regresarás al zaguán.`,s=0,c=0;function d(){let f=(r?`Puerta`:`Zaguán`)+` · `+E(e)+` · `+D(n+s);b(r?`gate`:`review`,f,r?`Completa la carta`:`Completa el mensaje`);let m=O(`p`,`note`,c?o:`Elige las palabras en orden. Hay una de más.`);c&&m.classList.add(`tm-retry`),m.setAttribute(`role`,`status`),l.append(A(e,s),m);let h=O(`div`,`choices`);for(let l of a){let a=k(l,`word`,()=>{if(l!==i.words[s]){if(t.onMistake?.(),r&&++c===2){ae();return}m.textContent=r?o:`Inténtalo de nuevo. Puedes leer el pasaje si necesitas una pista.`,m.classList.add(`tm-retry`),a.classList.add(`tm-missed`)}else if(++s<i.words.length)d();else if(r)ie();else{let t=p[e+1];t===S?re():oe(t,n+s)}},`word`);a.dataset.word=l,a.disabled=i.words.slice(0,s).some(e=>e===l),h.append(a)}l.append(h),r||u.append(N()),u.append(k(`Leer el pasaje`,`study`,()=>{b(`study`,E(e),i.title),l.append(A(e)),t.speak?.(e),I(e),u.append(k(`Volver al ejercicio`,`back`,d))},`secondary`))}d()}return{intro:function(){h(d,0)||F(0),b(`intro`,y[0].place+` · `+E(0)+` · `+P(),`Ya tienes el primer fragmento`),l.append(A(0)),j(`Busca a los otros cuatro creyentes en el orden que prefieras. Tres están al otro lado del puente de piedra.`),M(`Tras la oración tienes 2 bolsas de harina y 2 frascos de aceite.`);let e=k(`Continuar`,`start`,_);u.append(e),e.focus({preventScroll:!0}),t.speak?.(0)},talk(e){let t=p[e];t!==void 0&&z(t)},quiz:function(){let e=i.deal();if(!e.length){t.finishQuiz(!1);return}let n=0;function r(i){let a=e[i];b(`quiz`,`Un fariseo pregunta · `+(i+1)+` de `+e.length,`Elige una respuesta`),j(a.question),a.answers.forEach((o,s)=>{let c=k(o,`answer`,()=>{let o=s===a.correctIndex;o?n++:t.onMistake?.(),b(`feedback`,a.reference,o?`¡Muy bien!`:`Recuerda esto`),l.append(O(`p`,`paper`,a.answers[a.correctIndex])),o||j(a.studyHint);let c=i+1===e.length;u.append(k(c?`Continuar`:`Siguiente pregunta`,`next`,()=>{c?(_(),t.finishQuiz(n===e.length)):r(i+1)}))},`word`);c.dataset.answer=String(s),u.append(c)})}r(0)},review:function(){d===m?oe(0,0):ne(!1)},gate:function(){d===m?oe(S,w):ne(!1)},locked:ne,read:()=>te(),get open(){return!a.hidden},get progress(){return g(d)},get mask(){return d},get timed(){return!1},countdown(e){}}}var M={KeyW:`Avanzar`,KeyS:`Retroceder`,KeyA:`Izquierda`,KeyD:`Derecha`,ShiftLeft:`Correr`,KeyC:`Sigilo`,Space:`Saltar / subir`,KeyE:`Interactuar`,KeyF:`Harina`,KeyQ:`Aceite`,KeyV:`Cambiar cámara`,KeyR:`Centrar cámara`,KeyL:`Leer la carta`,KeyM:`Mapa`,KeyP:`Pausa`},N=Object.keys(M),P=`tm.es.controls.v1`,ee=()=>({layout:`auto`,stats:null,mouse:100,touch:100,invertX:!1,invertY:!1,follow:!1,keys:Object.fromEntries(N.map(e=>[e,e]))}),F=/^(Key[A-ZÑ]|Digit[0-9]|Space|ShiftLeft)$/;function I(e){let t=ee();if(!e||typeof e!=`object`)return t;let n=e;(n.layout===`touch`||n.layout===`keys`)&&(t.layout=n.layout),typeof n.stats==`boolean`&&(t.stats=n.stats);for(let e of[`mouse`,`touch`]){let r=n[e];typeof r==`number`&&Number.isFinite(r)&&(t[e]=Math.max(25,Math.min(200,Math.round(r))))}for(let e of[`invertX`,`invertY`,`follow`])t[e]=n[e]===!0;let r=n.keys;if(r&&N.every(e=>typeof r[e]==`string`&&F.test(r[e]))&&new Set(N.map(e=>r[e])).size===N.length)for(let e of N)t.keys[e]=r[e];return t}var L=function(){try{let e=JSON.parse(localStorage.getItem(`tm.es.controls.v1`)??`null`);return e?.follow,I(e)}catch{return ee()}}();function te(e){Object.assign(L,I(e));try{return localStorage.setItem(P,JSON.stringify(L)),!0}catch{return!1}}var R=e=>e===`ShiftLeft`?`Mayús`:e===`Space`?`Espacio`:e.replace(/^(Key|Digit)/,``),z=e=>R(L.keys[e]),ne=new Set([`ControlLeft`,`ControlRight`,`KeyW`,`KeyS`,`KeyA`,`KeyD`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`KeyF`,`KeyQ`,`Space`]),re=e=>ne.has(e);function ie(e){return e.code===`ShiftRight`?`ShiftLeft`:/^[a-zñ]$/i.test(e.key)?`Key`+e.key.toUpperCase():/^Key[A-Z]$/.test(e.code)&&e.key?.length===1?``:e.code}function ae(e,t,n){if(!F.test(n))return!1;let r=N.find(t=>e.keys[t]===n);return r&&(e.keys[r]=e.keys[t]),e.keys[t]=n,r??!0}function oe(e){let t=ie(e);return F.test(t)?N.find(e=>L.keys[e]===t)??``:t}var se=.36;function ce(e){return/iPad/i.test(e.ua)||/^Mac/.test(e.platform)&&e.touches>1?`tablet`:/iPhone|iPod/i.test(e.ua)?`phone`:/Android/i.test(e.ua)?/Mobile/i.test(e.ua)&&e.shortEdge<600?`phone`:`tablet`:e.fine&&e.hover?`desktop`:e.coarse||e.touches>0||/Mobile/i.test(e.ua)?e.shortEdge>=600?`tablet`:`phone`:`desktop`}var le={height:0},ue=!1,de=`desktop`,fe=(e=L.stats)=>e??de!==`desktop`;function pe(e,t,n){return e===`Hang`||e===`Climb`?n.pullUp:e===`Jump`?n.jump:t?n.sneak:e===`Run`?n.run:e===`Walk`?n.walk:n.move}var me=`attached`,he=1e3,ge=1001,_e=1002,ve=1003,B=1004,ye=1005,be=1006,xe=1007,Se=1008,Ce=1009,V=1010,we=1011,Te=1012,H=1013,Ee=1014,U=1015,et=1016,tt=1017,nt=1018,rt=1020,it=35902,at=35899,ot=1021,st=1022,ct=1023,lt=1026,ut=1027,dt=1028,ft=1029,pt=1030,mt=1031,ht=1033,gt=33776,_t=33777,vt=33778,yt=33779,bt=35840,xt=35841,St=35842,Ct=35843,wt=36196,Tt=37492,Et=37496,en=37488,tn=37489,nn=37490,rn=37491,an=37808,on=37809,sn=37810,cn=37811,ln=37812,un=37813,dn=37814,fn=37815,pn=37816,mn=37817,hn=37818,gn=37819,_n=37820,vn=37821,yn=36492,bn=36494,xn=36495,Sn=36283,Cn=36284,wn=36285,Tn=36286,En=2201,er=2202,tr=2300,nr=2301,rr=2302,ir=2303,ar=2400,or=2401,sr=2402,cr=2500,lr=2501,ur=3200,dr=`srgb`,fr=`srgb-linear`,pr=`linear`,mr=`srgb`,hr=7680,gr=35044,_r=35048,vr=2e3;function yr(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function br(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Sr(){let e=xr(`canvas`);return e.style.display=`block`,e}var Cr={};function wr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function W(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function G(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Er(...e){let t=e.join(` `);t in Cr||(Cr[t]=!0,W(...e))}function ei(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var ti={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ni=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ri=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ii=1234567,ai=Math.PI/180,oi=180/Math.PI;function si(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ri[e&255]+ri[e>>8&255]+ri[e>>16&255]+ri[e>>24&255]+`-`+ri[t&255]+ri[t>>8&255]+`-`+ri[t>>16&15|64]+ri[t>>24&255]+`-`+ri[n&63|128]+ri[n>>8&255]+`-`+ri[n>>16&255]+ri[n>>24&255]+ri[r&255]+ri[r>>8&255]+ri[r>>16&255]+ri[r>>24&255]).toLowerCase()}function ci(e,t,n){return Math.max(t,Math.min(n,e))}function li(e,t){return(e%t+t)%t}function ui(e,t,n){return(1-n)*e+n*t}function di(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function fi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function pi(e,t){if(t.constructor===Float32Array)return e;let n=fi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function mi(e,t){if(t.constructor===Float32Array)return e;let n=fi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var hi={DEG2RAD:ai,RAD2DEG:oi,generateUUID:si,clamp:ci,euclideanModulo:li,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ui,damp:function(e,t,n,r){return ui(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(li(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ii=e);let t=ii+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ai},radToDeg:function(e){return e*oi},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:di,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:W(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:mi,denormalize:pi},gi=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ci(this.x,e.x,t.x),this.y=ci(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ci(this.x,e,t),this.y=ci(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ci(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ci(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},K=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:W(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ci(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ci(this.x,e.x,t.x),this.y=ci(this.y,e.y,t.y),this.z=ci(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ci(this.x,e,t),this.y=ci(this.y,e,t),this.z=ci(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ci(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return _i.copy(this).projectOnVector(e),this.sub(_i)}reflect(e){return this.sub(_i.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ci(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_i=new q,vi=new K,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Er(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(yi.makeScale(e,t)),this}rotate(e){return Er(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(yi.makeRotation(-e)),this}translate(e,t){return Er(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(yi.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},yi=new J,bi=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xi=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Si=function(){let e={enabled:!0,workingColorSpace:fr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ci(e.r),e.g=Ci(e.g),e.b=Ci(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=wi(e.r),e.g=wi(e.g),e.b=wi(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?pr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[fr]:{primaries:t,whitePoint:r,transfer:pr,toXYZ:bi,fromXYZ:xi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:dr},outputColorSpaceConfig:{drawingBufferColorSpace:dr}},[dr]:{primaries:t,whitePoint:r,transfer:mr,toXYZ:bi,fromXYZ:xi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:dr}}}),e}();function Ci(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function wi(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ti,Ei=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ti===void 0&&(Ti=xr(`canvas`)),Ti.width=e.width,Ti.height=e.height;let t=Ti.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ti}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ci(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ci(t[e]/255)*255):t[e]=Ci(t[e]);return{data:t,width:e.width,height:e.height}}return W(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ea=0,ta=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ea++}),this.uuid=si(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(na(r[t].image)):e.push(na(r[t]))}else e=na(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function na(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ei.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(W(`Texture: Unable to serialize Texture.`),{})}var ra=0,ia=new q,aa=class e extends ni{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ge,i=ge,a=be,o=Se,s=ct,c=Ce,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ra++}),this.uuid=si(),this.name=``,this.source=new ta(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new gi(0,0),this.repeat=new gi(1,1),this.center=new gi(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ia).x}get height(){return this.source.getSize(ia).y}get depth(){return this.source.getSize(ia).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){W(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case he:e.x-=Math.floor(e.x);break;case ge:e.x=e.x<0?0:1;break;case _e:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case he:e.y-=Math.floor(e.y);break;case ge:e.y=e.y<0?0:1;break;case _e:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};aa.DEFAULT_IMAGE=null,aa.DEFAULT_MAPPING=300,aa.DEFAULT_ANISOTROPY=1;var oa=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ci(this.x,e.x,t.x),this.y=ci(this.y,e.y,t.y),this.z=ci(this.z,e.z,t.z),this.w=ci(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ci(this.x,e,t),this.y=ci(this.y,e,t),this.z=ci(this.z,e,t),this.w=ci(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ci(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sa=class extends ni{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:be,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new oa(0,0,e,t),this.scissorTest=!1,this.viewport=new oa(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new aa({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:be,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ta(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ca=class extends sa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},la=class extends aa{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=ge,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ua=class extends aa{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ve,this.minFilter=ve,this.wrapR=ge,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Y=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/da.setFromMatrixColumn(e,0).length(),i=1/da.setFromMatrixColumn(e,1).length(),a=1/da.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pa,e,ma)}lookAt(e,t,n){let r=this.elements;return _a.subVectors(e,t),_a.lengthSq()===0&&(_a.z=1),_a.normalize(),ha.crossVectors(n,_a),ha.lengthSq()===0&&(Math.abs(n.z)===1?_a.x+=1e-4:_a.z+=1e-4,_a.normalize(),ha.crossVectors(n,_a)),ha.normalize(),ga.crossVectors(_a,ha),r[0]=ha.x,r[4]=ga.x,r[8]=_a.x,r[1]=ha.y,r[5]=ga.y,r[9]=_a.y,r[2]=ha.z,r[6]=ga.z,r[10]=_a.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*F,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*F,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*F,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=da.set(r[0],r[1],r[2]).length(),o=da.set(r[4],r[5],r[6]).length(),s=da.set(r[8],r[9],r[10]).length();i<0&&(a=-a),fa.copy(this);let c=1/a,l=1/o,u=1/s;return fa.elements[0]*=c,fa.elements[1]*=c,fa.elements[2]*=c,fa.elements[4]*=l,fa.elements[5]*=l,fa.elements[6]*=l,fa.elements[8]*=u,fa.elements[9]*=u,fa.elements[10]*=u,t.setFromRotationMatrix(fa),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},da=new q,fa=new Y,pa=new q(0,0,0),ma=new q(1,1,1),ha=new q,ga=new q,_a=new q,va=new Y,ya=new K,ba=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(ci(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-ci(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(ci(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-ci(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(ci(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-ci(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:W(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return va.makeRotationFromQuaternion(e),this.setFromRotationMatrix(va,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ya.setFromEuler(this),this.setFromQuaternion(ya,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ba.DEFAULT_ORDER=`XYZ`;var xa=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Sa=0,Ca=new q,wa=new K,Ta=new Y,Ea=new q,eo=new q,to=new q,no=new K,ro=new q(1,0,0),io=new q(0,1,0),ao=new q(0,0,1),oo={type:`added`},so={type:`removed`},co={type:`childadded`,child:null},lo={type:`childremoved`,child:null},uo=class e extends ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sa++}),this.uuid=si(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new ba,r=new K,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Y},normalMatrix:{value:new J}}),this.matrix=new Y,this.matrixWorld=new Y,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.multiply(wa),this}rotateOnWorldAxis(e,t){return wa.setFromAxisAngle(e,t),this.quaternion.premultiply(wa),this}rotateX(e){return this.rotateOnAxis(ro,e)}rotateY(e){return this.rotateOnAxis(io,e)}rotateZ(e){return this.rotateOnAxis(ao,e)}translateOnAxis(e,t){return Ca.copy(e).applyQuaternion(this.quaternion),this.position.add(Ca.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ro,e)}translateY(e){return this.translateOnAxis(io,e)}translateZ(e){return this.translateOnAxis(ao,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ta.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ea.copy(e):Ea.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ta.lookAt(eo,Ea,this.up):Ta.lookAt(Ea,eo,this.up),this.quaternion.setFromRotationMatrix(Ta),r&&(Ta.extractRotation(r.matrixWorld),wa.setFromRotationMatrix(Ta),this.quaternion.premultiply(wa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(G(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(oo),co.child=e,this.dispatchEvent(co),co.child=null):G(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(so),lo.child=e,this.dispatchEvent(lo),lo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ta.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ta.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ta),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(oo),co.child=e,this.dispatchEvent(co),co.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,to),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,no,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};uo.DEFAULT_UP=new q(0,1,0),uo.DEFAULT_MATRIX_AUTO_UPDATE=!0,uo.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fo=class extends uo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},po={type:`move`},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(po)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new fo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ho={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},go={h:0,s:0,l:0},_o={h:0,s:0,l:0};function vo(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var X=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=dr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Si.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Si.workingColorSpace){return this.r=e,this.g=t,this.b=n,Si.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Si.workingColorSpace){if(e=li(e,1),t=ci(t,0,1),n=ci(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=vo(i,r,e+1/3),this.g=vo(i,r,e),this.b=vo(i,r,e-1/3)}return Si.colorSpaceToWorking(this,r),this}setStyle(e,t=dr){function n(t){t!==void 0&&parseFloat(t)<1&&W(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:W(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);W(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=dr){let n=ho[e.toLowerCase()];return n===void 0?W(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ci(e.r),this.g=Ci(e.g),this.b=Ci(e.b),this}copyLinearToSRGB(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=dr){return Si.workingToColorSpace(yo.copy(this),e),Math.round(ci(yo.r*255,0,255))*65536+Math.round(ci(yo.g*255,0,255))*256+Math.round(ci(yo.b*255,0,255))}getHexString(e=dr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Si.workingColorSpace){Si.workingToColorSpace(yo.copy(this),t);let n=yo.r,r=yo.g,i=yo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Si.workingColorSpace){return Si.workingToColorSpace(yo.copy(this),t),e.r=yo.r,e.g=yo.g,e.b=yo.b,e}getStyle(e=dr){Si.workingToColorSpace(yo.copy(this),e);let t=yo.r,n=yo.g,r=yo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(go),this.setHSL(go.h+e,go.s+t,go.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(go),e.getHSL(_o);let n=ui(go.h,_o.h,t),r=ui(go.s,_o.s,t),i=ui(go.l,_o.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yo=new X;X.NAMES=ho;var bo=class extends uo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ba,this.environmentIntensity=1,this.environmentRotation=new ba,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},xo=new q,So=new q,Co=new q,wo=new q,To=new q,Eo=new q,es=new q,ts=new q,ns=new q,rs=new q,is=new oa,as=new oa,os=new oa,ss=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),xo.subVectors(e,t),r.cross(xo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){xo.subVectors(r,t),So.subVectors(n,t),Co.subVectors(e,t);let a=xo.dot(xo),o=xo.dot(So),s=xo.dot(Co),c=So.dot(So),l=So.dot(Co),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,wo)!==null&&wo.x>=0&&wo.y>=0&&wo.x+wo.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,wo)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,wo.x),s.addScaledVector(a,wo.y),s.addScaledVector(o,wo.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return is.setScalar(0),as.setScalar(0),os.setScalar(0),is.fromBufferAttribute(e,t),as.fromBufferAttribute(e,n),os.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(is,i.x),a.addScaledVector(as,i.y),a.addScaledVector(os,i.z),a}static isFrontFacing(e,t,n,r){return xo.subVectors(n,t),So.subVectors(e,t),xo.cross(So).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return xo.subVectors(this.c,this.b),So.subVectors(this.a,this.b),xo.cross(So).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;To.subVectors(r,n),Eo.subVectors(i,n),ts.subVectors(e,n);let s=To.dot(ts),c=Eo.dot(ts);if(s<=0&&c<=0)return t.copy(n);ns.subVectors(e,r);let l=To.dot(ns),u=Eo.dot(ns);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(To,a);rs.subVectors(e,i);let f=To.dot(rs),p=Eo.dot(rs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Eo,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return es.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(es,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(To,a).addScaledVector(Eo,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cs=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(us.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(us.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=us.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,us):us.fromBufferAttribute(r,t),us.applyMatrix4(e.matrixWorld),this.expandByPoint(us);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ds.copy(e.boundingBox)),ds.applyMatrix4(e.matrixWorld),this.union(ds)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,us),us.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),ys.subVectors(this.max,vs),fs.subVectors(e.a,vs),ps.subVectors(e.b,vs),ms.subVectors(e.c,vs),hs.subVectors(ps,fs),gs.subVectors(ms,ps),_s.subVectors(fs,ms);let t=[0,-hs.z,hs.y,0,-gs.z,gs.y,0,-_s.z,_s.y,hs.z,0,-hs.x,gs.z,0,-gs.x,_s.z,0,-_s.x,-hs.y,hs.x,0,-gs.y,gs.x,0,-_s.y,_s.x,0];return!Ss(t,fs,ps,ms,ys)||(t=[1,0,0,0,1,0,0,0,1],!Ss(t,fs,ps,ms,ys))?!1:(bs.crossVectors(hs,gs),t=[bs.x,bs.y,bs.z],Ss(t,fs,ps,ms,ys))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,us).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(us).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new q,new q,new q,new q,new q,new q,new q,new q],us=new q,ds=new cs,fs=new q,ps=new q,ms=new q,hs=new q,gs=new q,_s=new q,vs=new q,ys=new q,bs=new q,xs=new q;function Ss(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){xs.fromArray(e,a);let o=i.x*Math.abs(xs.x)+i.y*Math.abs(xs.y)+i.z*Math.abs(xs.z),s=t.dot(xs),c=n.dot(xs),l=r.dot(xs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Cs=new q,ws=new gi,Ts=0,Es=class extends ni{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ts++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=gr,this.updateRanges=[],this.gpuType=U,this.version=0,this._normalizationScale=e===void 0?void 0:fi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix3(e),this.setXY(t,ws.x,ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix4(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyNormalMatrix(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.transformDirection(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?pi(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mi(e,this.array):Math.round(e*t)}},ec=class extends Es{constructor(e,t,n){super(new Uint8Array(e),t,n)}},tc=class extends Es{constructor(e,t,n){super(new Uint16Array(e),t,n)}},nc=class extends Es{constructor(e,t,n){super(new Uint32Array(e),t,n)}},rc=class extends Es{constructor(e,t,n){super(new Float32Array(e),t,n)}},ic=new cs,ac=new q,oc=new q,sc=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ic.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ac.subVectors(e,this.center);let t=ac.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ac,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ac.copy(e.center).add(oc)),this.expandByPoint(ac.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},cc=0,lc=new Y,uc=new uo,dc=new q,fc=new cs,pc=new cs,mc=new q,hc=class e extends ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cc++}),this.uuid=si(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yr(e)?nc:tc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return lc.makeRotationFromQuaternion(e),this.applyMatrix4(lc),this}rotateX(e){return lc.makeRotationX(e),this.applyMatrix4(lc),this}rotateY(e){return lc.makeRotationY(e),this.applyMatrix4(lc),this}rotateZ(e){return lc.makeRotationZ(e),this.applyMatrix4(lc),this}translate(e,t,n){return lc.makeTranslation(e,t,n),this.applyMatrix4(lc),this}scale(e,t,n){return lc.makeScale(e,t,n),this.applyMatrix4(lc),this}lookAt(e){return uc.lookAt(e),uc.updateMatrix(),this.applyMatrix4(uc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(dc).negate(),this.translate(dc.x,dc.y,dc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new rc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&W(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(this.boundingBox.min,fc.min),this.boundingBox.expandByPoint(mc),mc.addVectors(this.boundingBox.max,fc.max),this.boundingBox.expandByPoint(mc)):(this.boundingBox.expandByPoint(fc.min),this.boundingBox.expandByPoint(fc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&G(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)G(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(fc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];pc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(fc.min,pc.min),fc.expandByPoint(mc),mc.addVectors(fc.max,pc.max),fc.expandByPoint(mc)):(fc.expandByPoint(pc.min),fc.expandByPoint(pc.max))}fc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)mc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(mc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)mc.fromBufferAttribute(a,t),o&&(dc.fromBufferAttribute(e,t),mc.add(dc)),r=Math.max(r,n.distanceToSquared(mc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&G(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){G(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Es(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new gi,p=new gi,m=new gi,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Es(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)mc.fromBufferAttribute(e,t),mc.normalize(),e.setXYZ(t,mc.x,mc.y,mc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Es(a,r,i)}if(this.index===null)return W(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},gc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=gr,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_c(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=_c(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function _c(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=si()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var vc=new q,yc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:fi(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix4(e),this.setXYZ(t,vc.x,vc.y,vc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vc.fromBufferAttribute(this,t),vc.applyNormalMatrix(e),this.setXYZ(t,vc.x,vc.y,vc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vc.fromBufferAttribute(this,t),vc.transformDirection(e),this.setXYZ(t,vc.x,vc.y,vc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Es(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?pi(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?mi(e,this.data.array):Math.round(e*t)}},bc=new q,xc=new q,Sc=new J,Cc=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=bc.subVectors(n,t).cross(xc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(bc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Sc.getNormalMatrix(e),r=this.coplanarPoint(bc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},wc=0,Tc=class extends ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wc++}),this.uuid=si(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new X(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hr,this.stencilZFail=hr,this.stencilZPass=hr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){W(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?W(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new X().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Cc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new gi().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gi().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ec=new q,el=new q,tl=new q,nl=new q,rl=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ec)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ec.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ec.copy(this.origin).addScaledVector(this.direction,t),Ec.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){el.copy(e).add(t).multiplyScalar(.5),tl.copy(t).sub(e).normalize(),nl.copy(this.origin).sub(el);let i=e.distanceTo(t)*.5,a=-this.direction.dot(tl),o=nl.dot(this.direction),s=-nl.dot(tl),c=nl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(el).addScaledVector(tl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ec.subVectors(e.center,this.origin);let n=Ec.dot(this.direction),r=Ec.dot(Ec)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ec)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,ee=C/w,F=1/w,I=T-P*D,L=E-ee*D,te=O-P*A,R=k-ee*A,z=j-P*N,ne=M-ee*N,re=z*R-ne*te,ie=I*ne-L*z,ae=te*L-R*I;if(r){if(re<0||ie<0||ae<0)return null}else if((re<0||ie<0||ae<0)&&(re>0||ie>0||ae>0))return null;let oe=re+ie+ae;if(oe===0)return null;let se=F*(re*D+ie*A+ae*N);return(oe>0?se<0:se>0)?null:this.at(se/oe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},il=class extends Tc{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ba,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},al=new Y,ol=new rl,sl=new sc,cl=new q,ll=new q,ul=new q,dl=new q,fl=new q,pl=new q,ml=new q,hl=new q,gl=class extends uo{constructor(e=new hc,t=new il){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){pl.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(fl.fromBufferAttribute(s,e),a?pl.addScaledVector(fl,r):pl.addScaledVector(fl.sub(t),r))}t.add(pl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),sl.copy(n.boundingSphere),sl.applyMatrix4(i),ol.copy(e.ray).recast(e.near),sl.containsPoint(ol.origin)===!1&&(ol.intersectSphere(sl,cl)===null||ol.origin.distanceToSquared(cl)>(e.far-e.near)**2)||(al.copy(i).invert(),ol.copy(e.ray).applyMatrix4(al),(n.boundingBox===null||ol.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ol)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=vl(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=vl(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=vl(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=vl(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function _l(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;hl.copy(s),hl.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(hl);return c<n.near||c>n.far?null:{distance:c,point:hl.clone(),object:e}}function vl(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ll),e.getVertexPosition(c,ul),e.getVertexPosition(l,dl);let u=_l(e,t,n,r,ll,ul,dl,ml);if(u){let e=new q;ss.getBarycoord(ml,ll,ul,dl,e),i&&(u.uv=ss.getInterpolatedAttribute(i,s,c,l,e,new gi)),a&&(u.uv1=ss.getInterpolatedAttribute(a,s,c,l,e,new gi)),o&&(u.normal=ss.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};ss.getNormal(ll,ul,dl,t.normal),u.face=t,u.barycoord=e}return u}var yl=new oa,bl=new oa,xl=new oa,Sl=new oa,Cl=new Y,wl=new q,Tl=new sc,El=new Y,eu=new rl,tu=class extends gl{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=me,this.bindMatrix=new Y,this.bindMatrixInverse=new Y,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new cs),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,wl),this.boundingBox.expandByPoint(wl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new sc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,wl),this.boundingSphere.expandByPoint(wl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tl.copy(this.boundingSphere),Tl.applyMatrix4(r),e.ray.intersectsSphere(Tl)!==!1&&(El.copy(r).invert(),eu.copy(e.ray).applyMatrix4(El),this.boundingBox===null||eu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,eu))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new oa,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():W(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;bl.fromBufferAttribute(r.attributes.skinIndex,e),xl.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(yl.copy(t),t.set(0,0,0,0)):(yl.set(t.x,t.y,t.z,1),t.set(0,0,0)),yl.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=xl.getComponent(e);if(r!==0){let i=bl.getComponent(e);Cl.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(Sl.copy(yl).applyMatrix4(Cl),r)}}return t.isVector4&&(t.w=yl.w),t.applyMatrix4(this.bindMatrixInverse)}},nu=class extends uo{constructor(){super(),this.isBone=!0,this.type=`Bone`}},ru=class extends aa{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ve,l=ve,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},iu=new Y,au=new Y,ou=class e{constructor(e=[],t=[]){this.uuid=si(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){W(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new Y)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new Y;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:au;iu.multiplyMatrices(i,t[r]),iu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ru(t,e,e,ct,U);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(W(`Skeleton: No bone found with UUID:`,r),i=new nu),this.bones.push(i),this.boneInverses.push(new Y().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},su=class extends Es{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},cu=new Y,lu=new Y,uu=[],du=new cs,fu=new Y,pu=new gl,mu=new sc,hu=class extends gl{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new su(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,fu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cu),du.copy(e.boundingBox).applyMatrix4(cu),this.boundingBox.union(du)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new sc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,cu),mu.copy(e.boundingSphere).applyMatrix4(cu),this.boundingSphere.union(mu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pu.geometry=this.geometry,pu.material=this.material,pu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mu.copy(this.boundingSphere),mu.applyMatrix4(n),e.ray.intersectsSphere(mu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,cu),lu.multiplyMatrices(n,cu),pu.matrixWorld=lu,pu.raycast(e,uu);for(let e=0,n=uu.length;e<n;e++){let n=uu[e];n.instanceId=i,n.object=this,t.push(n)}uu.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new su(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ru(new Float32Array(r*this.count),r,this.count,dt,U));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gu=new sc,_u=new gi(.5,.5),vu=new q,yu=class{constructor(e=new Cc,t=new Cc,n=new Cc,r=new Cc,i=new Cc,a=new Cc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gu)}intersectsSprite(e){return gu.center.set(0,0,0),gu.radius=.7071067811865476+_u.distanceTo(e.center),gu.applyMatrix4(e.matrixWorld),this.intersectsSphere(gu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(vu.x=r.normal.x>0?e.max.x:e.min.x,vu.y=r.normal.y>0?e.max.y:e.min.y,vu.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(vu)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Y,xu=class e{constructor(){this.coordinateSystem=vr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new yu),n[e].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new yu),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Su=class extends Tc{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new X(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Cu=new q,wu=new q,Tu=new Y,Eu=new rl,ed=new sc,td=new q,nd=new q,rd=class extends uo{constructor(e=new hc,t=new Su){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)Cu.fromBufferAttribute(t,e-1),wu.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=Cu.distanceTo(wu);e.setAttribute(`lineDistance`,new rc(n,1))}else W(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ed.copy(n.boundingSphere),ed.applyMatrix4(r),ed.radius+=i,e.ray.intersectsSphere(ed)===!1)return;Tu.copy(r).invert(),Eu.copy(e.ray).applyMatrix4(Tu);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=id(this,e,Eu,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=id(this,e,Eu,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=id(this,e,Eu,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=id(this,e,Eu,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function id(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(Cu.fromBufferAttribute(s,i),wu.fromBufferAttribute(s,a),n.distanceSqToSegment(Cu,wu,td,nd)>r)return;td.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(td);if(!(c<t.near||c>t.far))return{distance:c,point:nd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var ad=new q,od=new q,sd=class extends rd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)ad.fromBufferAttribute(t,e),od.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+ad.distanceTo(od);e.setAttribute(`lineDistance`,new rc(n,1))}else W(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},cd=class extends rd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},ld=class extends Tc{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new X(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ud=new Y,dd=new rl,fd=new sc,pd=new q,md=class extends uo{constructor(e=new hc,t=new ld){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),fd.copy(n.boundingSphere),fd.applyMatrix4(r),fd.radius+=i,e.ray.intersectsSphere(fd)===!1)return;ud.copy(r).invert(),dd.copy(e.ray).applyMatrix4(ud);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);pd.fromBufferAttribute(l,n),hd(pd,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)pd.fromBufferAttribute(l,a),hd(pd,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function hd(e,t,n,r,i,a,o){let s=dd.distanceSqToPoint(e);if(s<n){let n=new q;dd.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var gd=class extends aa{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_d=class extends aa{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},vd=class extends aa{constructor(e,t,n=Ee,r,i,a,o=ve,s=ve,c,l=lt,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ta(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},yd=class extends vd{constructor(e,t=Ee,n=301,r,i,a=ve,o=ve,s,c=lt){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},bd=class extends aa{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},xd=class e extends hc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new rc(c,3)),this.setAttribute(`normal`,new rc(l,3)),this.setAttribute(`uv`,new rc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Sd=class e extends hc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new rc(u,3)),this.setAttribute(`normal`,new rc(d,3)),this.setAttribute(`uv`,new rc(f,2));function _(n){let i=p,a=new gi,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Cd=class e extends hc{constructor(e=[new gi(0,-.5),new gi(.5,0),new gi(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ci(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new gi,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new rc(a,3)),this.setAttribute(`uv`,new rc(o,2)),this.setAttribute(`normal`,new rc(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},wd=class e extends hc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new rc(p,3)),this.setAttribute(`normal`,new rc(m,3)),this.setAttribute(`uv`,new rc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}};function Td(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ef(i))i.isRenderTargetTexture?(W(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ef(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ed(e){let t={};for(let n=0;n<e.length;n++){let r=Td(e[n]);for(let e in r)t[e]=r[e]}return t}function ef(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Si.workingColorSpace}var rf={clone:Td,merge:Ed},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sf=class extends Tc{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Td(e.uniforms),this.uniformsGroups=tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new X().setHex(r.value);break;case`v2`:this.uniforms[n].value=new gi().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new oa().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new Y().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cf=class extends sf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lf=class extends Tc{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new X(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new X(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new gi(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ba,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uf=class extends lf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new gi(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ci(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new X(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new X(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new X(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Er(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Er(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},df=class extends Tc{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ur,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ff=class extends Tc{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function hf(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function gf(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function _f(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var vf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},yf=class extends vf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ar,endingEnd:ar}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case or:i=e,o=2*t-n;break;case sr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case or:a=e,s=2*n-t;break;case sr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},bf=class extends vf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},xf=class extends vf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Sf=class extends vf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Tf(n,t,g,y,r);i[p]=Cf(x,o,_,b,m)}return i}};function Cf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function wf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Tf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Cf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=wf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ef=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pf(t,this.TimeBufferType),this.values=pf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pf(e.times,Array),values:pf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mf(e.settings)&&(n.settings={inTangents:pf(e.settings.inTangents,Array),outTangents:pf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new xf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new bf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new yf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Sf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case tr:t=this.InterpolantFactoryMethodDiscrete;break;case nr:t=this.InterpolantFactoryMethodLinear;break;case rr:t=this.InterpolantFactoryMethodSmooth;break;case ir:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return W(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return tr;case this.InterpolantFactoryMethodLinear:return nr;case this.InterpolantFactoryMethodSmooth:return rr;case this.InterpolantFactoryMethodBezier:return ir}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mf(this.settings)&&(ep(this.settings.inTangents,e),ep(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mf(this.settings)&&(tp(this.settings.inTangents,e),tp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(G(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(G(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){G(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){G(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&br(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){G(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===rr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ep(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function tp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ef.prototype.ValueTypeName=``,Ef.prototype.TimeBufferType=Float32Array,Ef.prototype.ValueBufferType=Float32Array,Ef.prototype.DefaultInterpolation=nr;var np=class extends Ef{constructor(e,t,n){super(e,t,n)}};np.prototype.ValueTypeName=`bool`,np.prototype.ValueBufferType=Array,np.prototype.DefaultInterpolation=tr,np.prototype.InterpolantFactoryMethodLinear=void 0,np.prototype.InterpolantFactoryMethodSmooth=void 0;var rp=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}};rp.prototype.ValueTypeName=`color`;var ip=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}};ip.prototype.ValueTypeName=`number`;var ap=class extends vf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)K.slerpFlat(i,0,a,c-o,a,c,s);return i}},op=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ap(this.times,this.values,this.getValueSize(),e)}};op.prototype.ValueTypeName=`quaternion`,op.prototype.InterpolantFactoryMethodSmooth=void 0;var sp=class extends Ef{constructor(e,t,n){super(e,t,n)}};sp.prototype.ValueTypeName=`string`,sp.prototype.ValueBufferType=Array,sp.prototype.DefaultInterpolation=tr,sp.prototype.InterpolantFactoryMethodLinear=void 0,sp.prototype.InterpolantFactoryMethodSmooth=void 0;var cp=class extends Ef{constructor(e,t,n,r){super(e,t,n,r)}};cp.prototype.ValueTypeName=`vector`;var lp=class{constructor(e=``,t=-1,n=[],r=cr){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=si(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(dp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Ef.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=hf(o);o=gf(o,1,c),s=gf(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new ip(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function up(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return ip;case`vector`:case`vector2`:case`vector3`:case`vector4`:return cp;case`color`:return rp;case`quaternion`:return op;case`bool`:case`boolean`:return np;case`string`:return sp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function dp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=up(e.type),n;if(e.times===void 0){let t=[],n=[];_f(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),mf(e.settings)&&(n.settings={inTangents:pf(e.settings.inTangents,Float32Array),outTangents:pf(e.settings.outTangents,Float32Array)}),n}var fp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(pp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!pp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function pp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var mp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},hp=class{constructor(e){this.manager=e===void 0?mp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};hp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var gp={},_p=class extends Error{constructor(e,t){super(e),this.response=t}},vp=class extends hp{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=fp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(gp[e]!==void 0){gp[e].push({onLoad:t,onProgress:n,onError:r});return}gp[e]=[],gp[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&W(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=gp[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new _p(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{fp.add(`file:${e}`,t);let n=gp[e];delete gp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=gp[e];if(n===void 0)throw this.manager.itemError(e),t;delete gp[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},yp=new WeakMap,bp=class extends hp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=fp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=yp.get(a);e===void 0&&(e=[],yp.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xr(`img`);function s(){l(),t&&t(this);let n=yp.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}yp.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),fp.remove(`image:${e}`);let n=yp.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}yp.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),fp.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},xp=class extends hp{constructor(e){super(e)}load(e,t,n,r){let i=new aa,a=new bp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},Sp=class extends uo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new X(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Cp=new Y,wp=new q,Tp=new q,Ep=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new gi(512,512),this.mapType=Ce,this.map=null,this.mapPass=null,this.matrix=new Y,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yu,this._frameExtents=new gi(1,1),this._viewportCount=1,this._viewports=[new oa(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;wp.setFromMatrixPosition(e.matrixWorld),t.position.copy(wp),Tp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Tp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Cp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Cp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Cp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},em=new q,tm=new K,nm=new q,rm=class extends uo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Y,this.projectionMatrix=new Y,this.projectionMatrixInverse=new Y,this.coordinateSystem=vr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(em,tm,nm),nm.x===1&&nm.y===1&&nm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(em,tm,nm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(em,tm,nm),nm.x===1&&nm.y===1&&nm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(em,tm,nm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},im=new q,am=new gi,om=new gi,sm=class extends rm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=oi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ai*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return oi*2*Math.atan(Math.tan(ai*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){im.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(im.x,im.y).multiplyScalar(-e/im.z),im.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(im.x,im.y).multiplyScalar(-e/im.z)}getViewSize(e,t){return this.getViewBounds(e,am,om),t.subVectors(om,am)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ai*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},cm=class extends Ep{constructor(){super(new sm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=oi*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},lm=class extends Sp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(uo.DEFAULT_UP),this.updateMatrix(),this.target=new uo,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new cm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},um=class extends Ep{constructor(){super(new sm(90,1,.5,500)),this.isPointLightShadow=!0}},dm=class extends Sp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new um}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},fm=class extends rm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},pm=class extends Ep{constructor(){super(new fm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},mm=class extends Sp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(uo.DEFAULT_UP),this.updateMatrix(),this.target=new uo,this.shadow=new pm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},hm=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},gm=new WeakMap,_m=class extends hp{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&W(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&W(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=fp.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{gm.has(a)===!0?(r&&r(gm.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return fp.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),gm.set(s,t),fp.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});fp.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},vm=-90,ym=1,bm=class extends uo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new sm(vm,ym,e,t);r.layers=this.layers,this.add(r);let i=new sm(vm,ym,e,t);i.layers=this.layers,this.add(i);let a=new sm(vm,ym,e,t);a.layers=this.layers,this.add(a);let o=new sm(vm,ym,e,t);o.layers=this.layers,this.add(o);let s=new sm(vm,ym,e,t);s.layers=this.layers,this.add(s);let c=new sm(vm,ym,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xm=class extends sm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Sm=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){K.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;K.multiplyQuaternionsFlat(e,a,e,t,e,n),K.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},Cm=RegExp(`[\\[\\]\\.:\\/]`,`g`),wm=`[^\\[\\]\\.:\\/]`,Tm=`((?:WC+[\\/:])*)`.replace(`WC`,wm),Em=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,wm),eh=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,wm),th=RegExp(`^`+Tm+`([^\\[\\]:\\/]+)?`+Em+eh+`$`),nh=[`material`,`materials`,`bones`,`map`],rh=class{constructor(e,t,n){let r=n||ih.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ih=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cm,``)}static parseTrackName(e){let t=th.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);nh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){W(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){G(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){G(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){G(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){G(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){G(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){G(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){G(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){G(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ih.Composite=rh,ih.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ih.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ih.prototype.GetterByBindingType=[ih.prototype._getValue_direct,ih.prototype._getValue_array,ih.prototype._getValue_arrayElement,ih.prototype._getValue_toArray],ih.prototype.SetterByBindingTypeAndVersioning=[[ih.prototype._setValue_direct,ih.prototype._setValue_direct_setNeedsUpdate,ih.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ih.prototype._setValue_array,ih.prototype._setValue_array_setNeedsUpdate,ih.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ih.prototype._setValue_arrayElement,ih.prototype._setValue_arrayElement_setNeedsUpdate,ih.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ih.prototype._setValue_fromArray,ih.prototype._setValue_fromArray_setNeedsUpdate,ih.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ah=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:ar,endingEnd:ar};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=En,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case lr:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case cr:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===er;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=or,r.endingEnd=or):(r.endingStart=e?this.zeroSlopeAtStart?or:ar:sr,r.endingEnd=t?this.zeroSlopeAtEnd?or:ar:sr)}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},oh=new Float32Array(1),sh=class extends ni{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c[s];l===void 0&&(l={},c[s]=l);for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l[c];if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new Sm(ih.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip[n];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,i[t]=a;else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a[i],s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;delete u[d],s.length===0&&delete a[i],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r[t];a===void 0&&(a={},r[t]=a),a[n]=e,e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a[r],s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),delete o[i],Object.keys(o).length===0&&delete a[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new bf(new Float32Array(2),new Float32Array(2),1,oh),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?lp.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip[o],c=null;if(n===void 0&&(n=a===null?cr:a.blendMode),s!==void 0){let e=s.actionByRoot[i];if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new ah(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?lp.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip[a];return o===void 0?null:o.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r[n];if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e in n){let r=n[e].actionByRoot[t];r!==void 0&&(this._deactivateAction(r),this._removeInactiveAction(r))}let r=this._bindingsByRootAndName[t];if(r!==void 0)for(let e in r){let t=r[e];t.restoreOriginalState(),this._removeInactiveBinding(t)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function ch(e,t,n,r){let i=lh(r);switch(n){case ot:return e*t;case dt:case ft:return e*t/i.components*i.byteLength;case pt:case mt:return e*t*2/i.components*i.byteLength;case st:return e*t*3/i.components*i.byteLength;case ct:case ht:return e*t*4/i.components*i.byteLength;case gt:case _t:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case vt:case yt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case xt:case Ct:return Math.max(e,16)*Math.max(t,8)/4;case bt:case St:return Math.max(e,8)*Math.max(t,8)/2;case wt:case Tt:case en:case tn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Et:case nn:case rn:case an:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case on:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case sn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case cn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ln:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case un:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case dn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case fn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case pn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case mn:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case hn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case gn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case _n:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case vn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case yn:case bn:case xn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Sn:case Cn:return Math.ceil(e/4)*Math.ceil(t/4)*8;case wn:case Tn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function lh(e){switch(e){case Ce:case V:return{byteLength:1,components:1};case Te:case we:case et:return{byteLength:2,components:1};case tt:case nt:return{byteLength:2,components:4};case Ee:case H:case U:return{byteLength:4,components:1};case it:case at:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?W(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function uh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function dh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var fh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Z={common:{diffuse:{value:new X(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new gi(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new X(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new X(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new X(0xffffff)},opacity:{value:1},center:{value:new gi(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},ph={basic:{uniforms:Ed([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:fh.meshbasic_vert,fragmentShader:fh.meshbasic_frag},lambert:{uniforms:Ed([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},envMapIntensity:{value:1}}]),vertexShader:fh.meshlambert_vert,fragmentShader:fh.meshlambert_frag},phong:{uniforms:Ed([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new X(0)},specular:{value:new X(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:fh.meshphong_vert,fragmentShader:fh.meshphong_frag},standard:{uniforms:Ed([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new X(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag},toon:{uniforms:Ed([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new X(0)}}]),vertexShader:fh.meshtoon_vert,fragmentShader:fh.meshtoon_frag},matcap:{uniforms:Ed([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:fh.meshmatcap_vert,fragmentShader:fh.meshmatcap_frag},points:{uniforms:Ed([Z.points,Z.fog]),vertexShader:fh.points_vert,fragmentShader:fh.points_frag},dashed:{uniforms:Ed([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fh.linedashed_vert,fragmentShader:fh.linedashed_frag},depth:{uniforms:Ed([Z.common,Z.displacementmap]),vertexShader:fh.depth_vert,fragmentShader:fh.depth_frag},normal:{uniforms:Ed([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:fh.meshnormal_vert,fragmentShader:fh.meshnormal_frag},sprite:{uniforms:Ed([Z.sprite,Z.fog]),vertexShader:fh.sprite_vert,fragmentShader:fh.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fh.background_vert,fragmentShader:fh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:fh.backgroundCube_vert,fragmentShader:fh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fh.cube_vert,fragmentShader:fh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fh.equirect_vert,fragmentShader:fh.equirect_frag},distance:{uniforms:Ed([Z.common,Z.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fh.distance_vert,fragmentShader:fh.distance_frag},shadow:{uniforms:Ed([Z.lights,Z.fog,{color:{value:new X(0)},opacity:{value:1}}]),vertexShader:fh.shadow_vert,fragmentShader:fh.shadow_frag}};ph.physical={uniforms:Ed([ph.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new gi(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new X(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new gi},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new X(0)},specularColor:{value:new X(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new gi},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:fh.meshphysical_vert,fragmentShader:fh.meshphysical_frag};var mh={r:0,b:0,g:0},hh=new Y,gh=new J;gh.set(-1,0,0,0,1,0,0,0,1);function _h(e,t,n,r,i,a){let o=new X(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(mh,nf(e)),n.buffers.color.setClear(mh.r,mh.g,mh.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new gl(new xd(1,1,1),new sf({name:`BackgroundCubeMaterial`,uniforms:Td(ph.backgroundCube.uniforms),vertexShader:ph.backgroundCube.vertexShader,fragmentShader:ph.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(hh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gh),l.material.toneMapped=Si.getTransfer(i.colorSpace)!==mr,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new gl(new wd(2,2),new sf({name:`BackgroundMaterial`,uniforms:Td(ph.background.uniforms),vertexShader:ph.background.vertexShader,fragmentShader:ph.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Si.getTransfer(i.colorSpace)!==mr,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function vh(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function yh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function bh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(W(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&W(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&W(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function xh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Cc,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Sh=class extends ca{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new gd(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new xd(5,5,5),i=new sf({name:`CubemapFromEquirect`,uniforms:Td(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new gl(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=be),new bm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ch=256,wh=3,Th=20,Eh=256,eg=16,tg=3,ng=new q,rg=new X,ig=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new bm(1,10,null),this._boxMesh=new gl(new xd(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ng}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(rg));let h=new bm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ug(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ch,di(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ch:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ag(e,!1,!1),n=Math.log2(e)-wh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ag(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=dg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ug()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=sg(),this._integrationMaterial=cg());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/eg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-tg)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Eh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lg());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function ag(e,t,n){return new Sh(e,{minFilter:Se,generateMipmaps:t,type:et,colorSpace:fr,depthBuffer:n})}function og(e,t,n){return new sf({name:e,uniforms:t,vertexShader:fh.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function sg(){return og(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Eh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cg(){return og(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:eg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lg(){return og(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Th}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ug(){return og(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function dg(){return og(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function fg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Sh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new ig(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new ig(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function pg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Er(`WebGLRenderer: `+e+` extension not supported.`),t}}}function mg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?nc:tc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function hg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function gg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:G(`WebGLInfo: Unknown draw mode:`,r)}}}}function _g(e,t,n){let r=new WeakMap,i=new oa;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new la(h,p,m,u);g.type=U,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new gi(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function vg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var yg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function bg(e,t,n,r,i,a){let o=new ca(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new hc;u.setAttribute(`position`,new rc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new rc([0,2,0,0,2,0],2));let d=new cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new gl(u,d),p=new fm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new ca(t,n,{type:et,depthBuffer:!1,stencilBuffer:!1}),c=new ca(t,n,{type:et,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new vd(t,n),a===!0&&(l.format=ut,l.type=rt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Si.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=yg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var xg=new aa,Sg=new vd(1,1),Cg=new yd(1),wg=new la,Tg=new ua,Eg=new gd,e_=[],t_=[],n_=new Float32Array(16),r_=new Float32Array(9),i_=new Float32Array(4);function a_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=e_[i];if(a===void 0&&(a=new Float32Array(i),e_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function o_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function s_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function c_(e,t){let n=t_[t];n===void 0&&(n=new Int32Array(t),t_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function l_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function u_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o_(n,t))return;e.uniform2fv(this.addr,t),s_(n,t)}}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(o_(n,t))return;e.uniform3fv(this.addr,t),s_(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o_(n,t))return;e.uniform4fv(this.addr,t),s_(n,t)}}function p_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),s_(n,t)}else{if(o_(n,r))return;i_.set(r),e.uniformMatrix2fv(this.addr,!1,i_),s_(n,r)}}function m_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),s_(n,t)}else{if(o_(n,r))return;r_.set(r),e.uniformMatrix3fv(this.addr,!1,r_),s_(n,r)}}function h_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(o_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),s_(n,t)}else{if(o_(n,r))return;n_.set(r),e.uniformMatrix4fv(this.addr,!1,n_),s_(n,r)}}function g_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o_(n,t))return;e.uniform2iv(this.addr,t),s_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o_(n,t))return;e.uniform3iv(this.addr,t),s_(n,t)}}function y_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o_(n,t))return;e.uniform4iv(this.addr,t),s_(n,t)}}function b_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(o_(n,t))return;e.uniform2uiv(this.addr,t),s_(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(o_(n,t))return;e.uniform3uiv(this.addr,t),s_(n,t)}}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(o_(n,t))return;e.uniform4uiv(this.addr,t),s_(n,t)}}function w_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function T_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?w_(Sg):xg,n.setTexture2D(t||a,i)}function E_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Tg,i)}function e1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?w_(Cg):Eg,n.setTextureCube(t||a,i)}function t1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||wg,i)}function n1(e){switch(e){case 5126:return l_;case 35664:return u_;case 35665:return d_;case 35666:return f_;case 35674:return p_;case 35675:return m_;case 35676:return h_;case 5124:case 35670:return g_;case 35667:case 35671:return __;case 35668:case 35672:return v_;case 35669:case 35673:return y_;case 5125:return b_;case 36294:return x_;case 36295:return S_;case 36296:return C_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return e1;case 36289:case 36303:case 36311:case 36292:return t1}}function r1(e,t){e.uniform1fv(this.addr,t)}function i1(e,t){let n=a_(t,this.size,2);e.uniform2fv(this.addr,n)}function a1(e,t){let n=a_(t,this.size,3);e.uniform3fv(this.addr,n)}function o1(e,t){let n=a_(t,this.size,4);e.uniform4fv(this.addr,n)}function s1(e,t){let n=a_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function c1(e,t){let n=a_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function l1(e,t){let n=a_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function u1(e,t){e.uniform1iv(this.addr,t)}function d1(e,t){e.uniform2iv(this.addr,t)}function f1(e,t){e.uniform3iv(this.addr,t)}function p1(e,t){e.uniform4iv(this.addr,t)}function m1(e,t){e.uniform1uiv(this.addr,t)}function h1(e,t){e.uniform2uiv(this.addr,t)}function g1(e,t){e.uniform3uiv(this.addr,t)}function _1(e,t){e.uniform4uiv(this.addr,t)}function v1(e,t,n){let r=this.cache,i=t.length,a=c_(n,i),o;o_(r,a)||(e.uniform1iv(this.addr,a),s_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?w_(Sg):xg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function y1(e,t,n){let r=this.cache,i=t.length,a=c_(n,i);o_(r,a)||(e.uniform1iv(this.addr,a),s_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Tg,a[e])}function b1(e,t,n){let r=this.cache,i=t.length,a=c_(n,i),o;o_(r,a)||(e.uniform1iv(this.addr,a),s_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?w_(Cg):Eg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function x1(e,t,n){let r=this.cache,i=t.length,a=c_(n,i);o_(r,a)||(e.uniform1iv(this.addr,a),s_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||wg,a[e])}function S1(e){switch(e){case 5126:return r1;case 35664:return i1;case 35665:return a1;case 35666:return o1;case 35674:return s1;case 35675:return c1;case 35676:return l1;case 5124:case 35670:return u1;case 35667:case 35671:return d1;case 35668:case 35672:return f1;case 35669:case 35673:return p1;case 5125:return m1;case 36294:return h1;case 36295:return g1;case 36296:return _1;case 35678:case 36198:case 36298:case 36306:case 35682:return v1;case 35679:case 36299:case 36307:return y1;case 35680:case 36300:case 36308:case 36293:return b1;case 36289:case 36303:case 36311:case 36292:return x1}}var C1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=n1(t.type)}},w1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=S1(t.type)}},T1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},E1=/(\w+)(\])?(\[|\.)?/g;function e0(e,t){e.seq.push(t),e.map[t.id]=t}function t0(e,t,n){let r=e.name,i=r.length;for(E1.lastIndex=0;;){let a=E1.exec(r),o=E1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){e0(n,l===void 0?new C1(s,e,t):new w1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new T1(s),e0(n,e)),n=e}}}var n0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);t0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function r0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var i0=37297,a0=0;function o0(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var s0=new J;function c0(e){Si._getMatrix(s0,Si.workingColorSpace,e);let t=`mat3( ${s0.elements.map(e=>e.toFixed(4))} )`;switch(Si.getTransfer(e)){case pr:return[t,`LinearTransferOETF`];case mr:return[t,`sRGBTransferOETF`];default:return W(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function l0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+o0(e.getShaderSource(t),r)}return i}var u0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},d0=new q;function f0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function p0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function m0(e){return e!==``}function h0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function v0(e){return e.replace(_0,y0)}function y0(e,t){let n=fh[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v0(n)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(e){return e.replace(b0,S0)}function S0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var w0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T0={302:`ENVMAP_MODE_REFRACTION`},E0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ev(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m0).join(`
`),p=f0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m0).join(`
`)).length>0&&(g+=`
`)):(h=[C0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m0).join(`
`),g=[C0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:fh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=u0[t];return n===void 0?(W(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,fh.colorspace_pars_fragment,function(e,t){let n=c0(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Si.getLuminanceCoefficients(d0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${d0.x.toFixed(4)}, ${d0.y.toFixed(4)}, ${d0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m0).join(`
`)),o=v0(o),o=h0(o,n),o=g0(o,n),s=v0(s),s=h0(s,n),s=g0(s,n),o=x0(o),s=x0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=r0(i,i.VERTEX_SHADER,v),x=r0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=l0(i,b,`vertex`),n=l0(i,x,`fragment`);G(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):W(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new n0(i,m),w=p0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,i0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=a0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tv=0,nv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rv(e),t.set(e,n)),n}},rv=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function iv(e,t,n,r,i,a){let o=new xa,s=new nv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&W(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=ph[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,ee=!!i.map,F=!!i.matcap,I=!!x,L=I&&x.isPMREMTexture===!0,te=!!i.aoMap,R=!!i.lightMap,z=!!i.bumpMap&&i.wireframe===!1,ne=!!i.normalMap,re=!!i.displacementMap,ie=!!i.emissiveMap,ae=!!i.metalnessMap,oe=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.diffuseRoughness>0,ue=i.dispersion>0,de=i.retroreflectivity>0,fe=i.iridescence>0,pe=i.sheen>0,me=i.transmission>0,he=se&&!!i.anisotropyMap,ge=ce&&!!i.clearcoatMap,_e=ce&&!!i.clearcoatNormalMap,ve=ce&&!!i.clearcoatRoughnessMap,B=le&&!!i.diffuseRoughnessMap,ye=fe&&!!i.iridescenceMap,be=fe&&!!i.iridescenceThicknessMap,xe=pe&&!!i.sheenColorMap,Se=pe&&!!i.sheenRoughnessMap,Ce=!!i.specularMap,V=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=me&&!!i.transmissionMap,H=me&&!!i.thicknessMap,Ee=!!i.gradientMap,U=!!i.alphaMap,et=i.alphaTest>0,tt=!!i.alphaHash,nt=!!i.extensions,rt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=e.toneMapping);let it=L?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,at={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Si.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:F,envMap:I,envMapMode:I&&x.mapping,envMapPMREM:L,envMapMaxLod:L?it.length-1:null,envMapSize:L?it[0].width:null,aoMap:te,lightMap:R,bumpMap:z,normalMap:ne,displacementMap:re,emissiveMap:ie,normalMapObjectSpace:ne&&i.normalMapType===1,normalMapTangentSpace:ne&&i.normalMapType===0,packedNormalMap:ne&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ae,roughnessMap:oe,anisotropy:se,anisotropyMap:he,clearcoat:ce,clearcoatMap:ge,clearcoatNormalMap:_e,clearcoatRoughnessMap:ve,diffuseRoughness:le,diffuseRoughnessMap:B,dispersion:ue,retroreflection:de,iridescence:fe,iridescenceMap:ye,iridescenceThicknessMap:be,sheen:pe,sheenColorMap:xe,sheenRoughnessMap:Se,specularMap:Ce,specularColorMap:V,specularIntensityMap:we,transmission:me,transmissionMap:Te,thicknessMap:H,gradientMap:Ee,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:U,alphaTest:et,alphaHash:tt,combine:i.combine,mapUv:ee&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:R&&p(i.lightMap.channel),bumpMapUv:z&&p(i.bumpMap.channel),normalMapUv:ne&&p(i.normalMap.channel),displacementMapUv:re&&p(i.displacementMap.channel),emissiveMapUv:ie&&p(i.emissiveMap.channel),metalnessMapUv:ae&&p(i.metalnessMap.channel),roughnessMapUv:oe&&p(i.roughnessMap.channel),anisotropyMapUv:he&&p(i.anisotropyMap.channel),clearcoatMapUv:ge&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:_e&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:B&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:ye&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:xe&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Se&&p(i.sheenRoughnessMap.channel),specularMapUv:Ce&&p(i.specularMap.channel),specularColorMapUv:V&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:H&&p(i.thicknessMap.channel),alphaMapUv:U&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ne||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ee||U),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ne===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Si.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ie&&i.emissiveMap.isVideoTexture===!0&&Si.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:nt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(nt&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return at.vertexUv1s=c.has(1),at.vertexUv2s=c.has(2),at.vertexUv3s=c.has(3),c.clear(),at},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=ph[t];n=rf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ev(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function av(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ov(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ov),r.length>1&&r.sort(t||sv),i.length>1&&i.sort(t||sv)}}}function lv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cv,e.set(t,[i])):n>=r.length?(i=new cv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function uv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new X};break;case`SpotLight`:n={position:new q,direction:new q,color:new X,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new X,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new X,groundColor:new X};break;case`RectAreaLight`:n={color:new X,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function dv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gi};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gi,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var fv=0;function pv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function mv(e){let t=new uv,n=dv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new Y,o=new Y;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(pv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=fv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function hv(e){let t=new mv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function gv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new hv(e),t.set(n,[a])):r>=i.length?(a=new hv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,yv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],bv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],xv=new Y,Sv=new q,Cv=new q;function wv(e,t,n){let r=new yu,i=new gi,a=new gi,o=new oa,s=new df,c=new ff,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new sf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gi},radius:{value:4}},vertexShader:_v,fragmentShader:vv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new hc;m.setAttribute(`position`,new Es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new gl(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(W(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){W(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){W(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new ca(i.x,i.y,{format:pt,type:et,minFilter:be,magFilter:be,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new vd(i.x,i.y,U),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=lt,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ve,d.map.depthTexture.magFilter=ve}else l.isPointLight?(d.map=new Sh(i.x),d.map.depthTexture=new yd(i.x,Ee)):(d.map=new ca(i.x,i.y),d.map.depthTexture=new vd(i.x,i.y,Ee)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=lt,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=be,d.map.depthTexture.magFilter=be):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ve,d.map.depthTexture.magFilter=ve);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Sv.setFromMatrixPosition(l.matrixWorld),e.position.copy(Sv),Cv.copy(e.position),Cv.add(yv[t]),e.up.copy(bv[t]),e.lookAt(Cv),e.updateMatrixWorld(),n.makeTranslation(-Sv.x,-Sv.y,-Sv.z),xv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(xv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new ca(i.x,i.y,{format:pt,type:et}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Tv(e,t){let n=new function(){let t=!1,n=new oa,r=null,i=new oa(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?z(e.DEPTH_TEST):ne(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ti[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?z(e.STENCIL_TEST):ne(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},ee=e.getParameter(e.SCISSOR_BOX),F=e.getParameter(e.VIEWPORT),I=new oa().fromArray(ee),L=new oa().fromArray(F);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let R={};R[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),R[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),R[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),R[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),z(e.DEPTH_TEST),r.setFunc(3),oe(!1),se(1),z(e.CULL_FACE),ae(0);function z(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ne(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let re={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};re[103]=e.MIN,re[104]=e.MAX;let ie={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ae(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ne(e.BLEND),p=!1);else if(p===!1&&(z(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:G(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:G(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:G(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:G(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(re[n],re[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ie[r],ie[i],ie[o],ie[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function oe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function se(t){t===0?ne(e.CULL_FACE):(z(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ce(t,n,i){t?(z(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ne(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:z,disable:ne,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ae,setMaterial:function(t,a){t.side===2?ne(e.CULL_FACE):z(e.CULL_FACE);let o=t.side===1;a&&(o=!o),oe(o),t.blending===1&&t.transparent===!1?ae(0):ae(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ce(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?z(e.SAMPLE_ALPHA_TO_COVERAGE):ne(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:oe,setCullFace:se,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ce,setScissorTest:function(t){t?z(e.SCISSOR_TEST):ne(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||R[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){G(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){G(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){L.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),L.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new X(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),L.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Ev(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new gi,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xr(`canvas`)}function v(e,t,n){let r=1,i=Ce(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),W(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&W(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];W(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||W(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?pr:Si.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,W(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),N(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&M(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function M(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let P=0;function ee(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)W(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)W(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ae(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let L={[he]:e.REPEAT,[ge]:e.CLAMP_TO_EDGE,[_e]:e.MIRRORED_REPEAT},te={[ve]:e.NEAREST,[B]:e.NEAREST_MIPMAP_NEAREST,[ye]:e.NEAREST_MIPMAP_LINEAR,[be]:e.LINEAR,[xe]:e.LINEAR_MIPMAP_NEAREST,[Se]:e.LINEAR_MIPMAP_LINEAR},R={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function z(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&W(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,L[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,R[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ne(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ee(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&M(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function re(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ie(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=re(n.start,r.width,4),c=re(t.start,r.width,4);n.start<=i+1&&a===c&&re(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ae(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ne(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Si.getPrimaries(Si.workingColorSpace),r=o.colorSpace===``?null:Si.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=me(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);z(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ut,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&ie(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=ch(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=ch(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=Ce(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=Ce(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function oe(t,o,s){if(o.image.length!==6)return;let c=ne(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Si.getPrimaries(Si.workingColorSpace),r=o.colorSpace===``?null:Si.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=me(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(z(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ut,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?W(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ce(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,fe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);pe(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,fe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,fe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=fe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)pe(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[];function fe(e){return Math.min(i.maxSamples,e.samples)}function pe(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function me(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Si.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&W(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):G(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ce(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=P;return e>=i.maxTextures&&W(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),P+=1,e},this.resetTextureUnits=function(){P=0},this.getTextureUnits=function(){return P},this.setTextureUnits=function(e){P=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ae(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&pe(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=fe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),z(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),z(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),z(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(pe(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&de.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function ey(e,t){return{convert:function(n,r=``){let i,a=Si.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,ry=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new bd(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sf({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new gl(new wd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},iy=class extends ni{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ry,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new gi,C=null,w=null,T=new sm;T.viewport=new oa;let E=new sm;E.viewport=new oa;let D=[T,E],O=new xm,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new mo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new mo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new mo,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,I.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&W(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ut:lt,a=_.stencil?rt:Ee);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ca(d.textureWidth,d.textureHeight,{format:ct,type:Ce,depthTexture:new vd(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ca(f.framebufferWidth,f.framebufferHeight,{format:ct,type:Ce,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),I.setContext(r),I.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ee(e,O,i)};function ee(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let F=null,I=new uh;I.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new sm,o.layers.enable(n),o.viewport=new oa,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new bd,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}F&&F(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){F=e},this.dispose=function(){}}},ay=new Y,oy=new J;oy.set(-1,0,0,0,1,0,0,0,1);function sy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(oy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function cy(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?W(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):W(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),uy=null;function dy(){return uy===null&&(uy=new ru(ly,16,16,pt,et),uy.name=`DFG_LUT`,uy.minFilter=be,uy.magFilter=be,uy.wrapS=ge,uy.wrapT=ge,uy.generateMipmaps=!1,uy.needsUpdate=!0),uy}var fy=class{constructor(e={}){let{canvas:t=Sr(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ce}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ht,mt,ft]),g=new Set([Ce,Ee,Te,rt,tt,nt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=dr;let j=0,M=0,N=null,P=-1,ee=null,F=new oa,I=new oa,L=null,te=new X(0),R=0,z=t.width,ne=t.height,re=1,ie=null,ae=null,oe=new oa(0,0,z,ne),se=new oa(0,0,z,ne),ce=!1,le=new yu,ue=new xu,de=!1,fe=!1,pe=new Y,me=new q,he=new oa,ge={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_e=!1;function ve(){return N===null?re:1}let B=n;function ye(e,n){return t.getContext(e,n)}let be,xe,V,we,H,U,it,at,ot,st,ct,lt,ut,dt,pt,gt,_t,vt,yt,bt,xt,St,Ct;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,Et,!1),t.addEventListener(`webglcontextrestored`,en,!1),t.addEventListener(`webglcontextcreationerror`,tn,!1),B===null){let t=`webgl2`;if((B=ye(t,e))===null)throw ye(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}wt()}catch(e){throw t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),G(`WebGLRenderer: `+e.message),e}function wt(){be=new pg(B),be.init(),xt=new ey(B,be),xe=new bh(B,be,e,xt),V=new Tv(B,be),xe.reversedDepthBuffer&&d&&V.buffers.depth.setReversed(!0),O=B.createFramebuffer(),k=B.createFramebuffer(),A=B.createFramebuffer(),we=new gg(B),H=new av,U=new Ev(B,be,V,H,xe,xt,we),it=new fg(T),at=new dh(B),St=new vh(B,at),ot=new mg(B,at,we,St),st=new vg(B,ot,at,St,we),vt=new _g(B,xe,U),pt=new xh(H),ct=new iv(T,it,be,xe,St,pt),lt=new sy(T,H),ut=new lv,dt=new gv(be),_t=new _h(T,it,V,st,p,s),gt=new wv(T,st,xe),Ct=new cy(B,we,xe,V),yt=new yh(B,be,we),bt=new hg(B,be,we),we.programs=ct.programs,T.capabilities=xe,T.extensions=be,T.properties=H,T.renderLists=ut,T.shadowMap=gt,T.state=V,T.info=we}m!==1009&&(w=new bg(m,t.width,t.height,o,r,i));let Tt=new iy(T,B);this.xr=Tt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=be.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=be.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(e){e!==void 0&&(re=e,this.setSize(z,ne,!1))},this.getSize=function(e){return e.set(z,ne)},this.setSize=function(e,n,r=!0){Tt.isPresenting?W(`WebGLRenderer: Can't change size while VR device is presenting.`):(z=e,ne=n,t.width=Math.floor(e*re),t.height=Math.floor(n*re),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(z*re,ne*re).floor()},this.setDrawingBufferSize=function(e,n,r){z=e,ne=n,re=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)G(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){W(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(oe)},this.setViewport=function(e,t,n,r){e.isVector4?oe.set(e.x,e.y,e.z,e.w):oe.set(e,t,n,r),V.viewport(F.copy(oe).multiplyScalar(ve()).round())},this.getScissor=function(e){return e.copy(se)},this.setScissor=function(e,t,n,r){e.isVector4?se.set(e.x,e.y,e.z,e.w):se.set(e,t,n,r),V.scissor(I.copy(se).multiplyScalar(ve()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(e){V.setScissorTest(ce=e)},this.setOpaqueSort=function(e){ie=e},this.setTransparentSort=function(e){ae=e},this.getClearColor=function(e){return e.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor(...arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=_t.getClearColor(),r=_t.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,B.clearBufferuiv(B.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferiv(B.COLOR,0,v))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,Et,!1),t.removeEventListener(`webglcontextrestored`,en,!1),t.removeEventListener(`webglcontextcreationerror`,tn,!1),_t.dispose(),ut.dispose(),dt.dispose(),U.dispose(),H.dispose(),it.dispose(),st.dispose(),ot.dispose(),St.dispose(),Ct.dispose(),ct.dispose(),Tt.dispose(),Tt.removeEventListener(`sessionstart`,on),Tt.removeEventListener(`sessionend`,sn),cn.stop()};function Et(e){e.preventDefault(),wr(`WebGLRenderer: Context Lost.`),E=!0}function en(){wr(`WebGLRenderer: Context Restored.`),E=!1;let e=we.autoReset,t=gt.enabled,n=gt.autoUpdate,r=gt.needsUpdate,i=gt.type;wt(),we.autoReset=e,gt.enabled=t,gt.autoUpdate=n,gt.needsUpdate=r,gt.type=i}function tn(e){G(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function nn(e){let t=e.target;t.removeEventListener(`dispose`,nn),function(e){(function(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){ct.releaseProgram(e)}),e.isShaderMaterial&&ct.releaseShaderCache(e))})(e),H.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ge);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=yn(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ot.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;St.setup(i,r,s,n,c);let h,g=yt;if(c!==null&&(h=at.get(c),(g=bt).setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*ve()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*ve()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(be.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?at.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function rn(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),de===!0&&pt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,hn(e,t,r),e.side=0,e.needsUpdate=!0,hn(e,t,r),e.side=2):hn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=dt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),fe=this.localClippingEnabled,(de=pt.init(this.clippingPlanes,fe))===!0&&pt.setGlobalState(this.clippingPlanes,t),D!==null&&gt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];rn(o,n,t,e),r.add(o)}else rn(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}be.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let an=null;function on(){cn.stop()}function sn(){cn.start()}let cn=new uh;cn.setAnimationLoop(function(e){an&&an(e)}),typeof self<`u`&&cn.setContext(self),this.setAnimationLoop=function(e){an=e,Tt.setAnimationLoop(e),e===null?cn.stop():cn.start()},Tt.addEventListener(`sessionstart`,on),Tt.addEventListener(`sessionend`,sn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){G(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=Tt.enabled===!0&&Tt.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(t),t=Tt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=dt.get(e,C.length),x.init(t),x.state.textureUnits=U.getTextureUnits(),C.push(x),pe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ue.setFromArrayCamera(t):le.setFromProjectionMatrix(pe,vr,t.reversedDepth),fe=this.localClippingEnabled,de=pt.init(this.clippingPlanes,fe),b=ut.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ln(e,t,-1/0,T.sortObjects)}ln(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ie,ae),(_e=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1)&&_t.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),de===!0&&pt.beginShadows();let i=x.state.shadowsArray;if(gt.render(i,e,t),de===!0&&pt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)dn(n,r,e,i[t]);_e&&_t.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];un(b,e,n,n.viewport)}}else r.length>0&&dn(n,r,e,t),_e&&_t.render(e),un(b,e,t)}N!==null&&M===0&&(U.updateMultisampleRenderTarget(N),U.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),St.resetDefaultState(),P=-1,ee=null,C.pop(),C.length>0?(x=C[C.length-1],U.setTextureUnits(x.state.textureUnits),de===!0&&pt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ln(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&he.setFromMatrixPosition(e.matrixWorld).applyMatrix4(pe);let i=st.update(e),a=e.material;a.visible&&b.push(e,i,a,n,he.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ue:le;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=st.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),he.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),he.copy(e.boundingSphere.center)),he.applyMatrix4(e.matrixWorld).applyMatrix4(pe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,he.z,s,t)}}else a.visible&&b.push(e,i,a,n,he.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ln(i[e],t,n,r)}function un(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),de===!0&&pt.setGlobalState(T.clippingPlanes,n),r&&V.viewport(F.copy(r)),i.length>0&&fn(i,t,n),a.length>0&&fn(a,t,n),o.length>0&&fn(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function dn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=be.has(`EXT_color_buffer_half_float`)||be.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new ca(1,1,{generateMipmaps:!0,type:e?et:Ce,minFilter:Se,samples:Math.max(4,xe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Si.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||F;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(te),(R=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),_e&&_t.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),de===!0&&pt.setGlobalState(T.clippingPlanes,r),fn(e,n,r),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),be.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,pn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(te,R),d!==void 0&&(r.viewport=d),T.toneMapping=u}function fn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&pn(o,t,n,s,l,c)}}function pn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function mn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function hn(e,t,n){t.isScene!==!0&&(t=ge);let r=H.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=ct.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=ct.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=it.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,nn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return vn(e,s),d}else s.uniforms=ct.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=ct.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=pt.uniform),vn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=mn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function gn(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=hn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function _n(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=n0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function vn(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function yn(e,t,n,r,i){t.isScene!==!0&&(t=ge),U.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:Si.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=it.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),b=x.state.lights;if(de===!0&&(fe===!0||e!==ee)){let t=e===ee&&r.id===P;pt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==pt.numPlanes||v.numIntersection!==pt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===mn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?gn(r,t,i,s,h):hn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(V.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||ee!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(B,`projectionMatrix`,e.projectionMatrix),A.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(B,me.setFromMatrixPosition(e.matrixWorld)),xe.logarithmicDepthBuffer&&A.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ee!==e&&(ee=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(B,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&A.setValue(B,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&A.setValue(B,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&A.setValue(B,`pointShadowMap`,b.state.pointShadowMap,U)),i.isSkinnedMesh){A.setOptional(B,i,`bindMatrix`),A.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(B,`boneTexture`,e.boneTexture,U))}i.isBatchedMesh&&(A.setOptional(B,i,`batchingTexture`),A.setValue(B,`batchingTexture`,i._matricesTexture,U),A.setOptional(B,i,`batchingIdTexture`),A.setValue(B,`batchingIdTexture`,i._indirectTexture,U),A.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(B,`batchingColorTexture`,i._colorsTexture,U));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&vt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=dy()),O){if(A.setValue(B,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&bn(j,k),a&&r.fog===!0&&lt.refreshFogUniforms(j,a),lt.refreshMaterialUniforms(j,r,re,ne,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}n0.upload(B,_n(v),j,U)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(n0.upload(B,_n(v),j,U),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(B,`center`,i.center),A.setValue(B,`modelViewMatrix`,i.modelViewMatrix),A.setValue(B,`normalMatrix`,i.normalMatrix),A.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ct.update(n,w),Ct.bind(n,w)}}return w}function bn(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),I.copy(e.scissor),L=e.scissorTest,V.viewport(F),V.scissor(I),V.setScissorTest(L),P=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),I.copy(e.scissor),L=e.scissorTest}else F.copy(oe).multiplyScalar(re).floor(),I.copy(se).multiplyScalar(re).floor(),L=ce;if(n!==0&&(r=O),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(F),V.scissor(I),V.setScissorTest(L),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}P=-1};function xn(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=xe.textureFormatReadable(e.format),t.__typeReadable=xe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=xn(o);if(u.__formatReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){G(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,xt.convert(c),xt.convert(l),a)}finally{let e=N===null?null:H.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=xn(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,xt.convert(l),xt.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=N===null?null:H.get(N).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await ei(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=xt.convert(t.format),_=xt.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,k),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,V.reset(),St.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Si._getDrawingBufferColorSpace(e),t.unpackColorSpace=Si._getUnpackColorSpace()}},py=1.85,my=py*.95,hy=.34*my/1.78,gy=12.8,_y=15.8,vy=[{x:-5.35,z:5.04,yaw:0,height:3.26},{x:5.35,z:5.04,yaw:0,height:3.72},{x:-5.35,z:-5.04,yaw:Math.PI,height:3.54},{x:5.35,z:-5.04,yaw:0,height:3.18}],yy=5.86,by=5.18,xy=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),Sy=(e,t,n)=>Math.max(t,Math.min(e,n)),Cy=(e,t,n)=>e+(t-e)*n,wy=(e,t)=>1-Math.exp(-e*t),Ty=(e,t,n)=>e+Math.atan2(Math.sin(t-e),Math.cos(t-e))*n,Ey=vy.map(e=>{let t=Math.abs(Math.sin(e.yaw))>.5,n=(t?by:yy)/2,r=(t?yy:by)/2;return{left:e.x-n,right:e.x+n,top:e.z-r,bottom:e.z+r}}),e2={left:8.55,right:gy,top:-8.4,bottom:8.4},t2=[...Ey,e2];function n2(e,t,n,r,i){let a=(r.left-i-e.x)*t,o=(r.right+i-e.x)*t,s=(r.top-i-e.z)*n,c=(r.bottom+i-e.z)*n,l=Math.max(Math.min(a,o),Math.min(s,c));return Math.min(Math.max(a,o),Math.max(s,c))>=Math.max(0,l)?Math.max(0,l):1/0}function r2(e,t,n,r,i=0,a){let o=1/(t||1e-10),s=1/(n||1e-10),c=a===`pharisee`?e2:i2,l=Math.min(r,((o>0?c.right-i:c.left+i)-e.x)*o,((s>0?c.bottom-i:c.top+i)-e.z)*s);for(let t of Ey)l=Math.min(l,n2(e,o,s,t,i));return a===`sentinel`&&(l=Math.min(l,n2(e,o,s,e2,i))),Math.max(0,l)}var i2={left:-12.8,right:gy,top:-15.8,bottom:_y},a2=.38;function o2(e){let t=e===`sentinel`?t2:Ey,n=(t,n)=>r2(t,n.x-t.x,n.z-t.z,1,.379,e)>=1,r=t.flatMap(e=>[e.left-.54,e.right+.54].flatMap(t=>[e.top-.54,e.bottom+.54].map(e=>({x:t,z:e})))).filter(e=>n(e,e)),i=r.map(e=>r.map(t=>n(e,t)?xy(e,t):1/0));for(let e=0;e<r.length;e++)for(let t of i)for(let n=0;n<t.length;n++)t[n]=Math.min(t[n],t[e]+i[e][n]);function a(e){if(n(e,e))return e;let i=1/0,a=e;function o(t,r){let o={x:t,z:r},s=xy(e,o);s<i&&n(o,o)&&(i=s,a=o)}o(Sy(e.x,-12.42,12.42),Sy(e.z,-15.42,15.42));for(let n of t)o(n.left-a2,e.z),o(n.right+a2,e.z),o(e.x,n.top-a2),o(e.x,n.bottom+a2);for(let e of r)o(e.x,e.z);return a}return(e,t)=>{if(n(e,t))return t;let o=a(t);if(n(e,o))return o;let s=1/0,c=a(e);for(let[t,a]of r.entries()){let l=xy(e,a);if(!(l<.1||!n(e,a)))for(let[e,u]of r.entries()){let r=l+i[t][e]+xy(u,o);r<s&&n(u,o)&&(c=a,s=r)}}return c}}o2(`sentinel`),o2();function s2(e,t,n){let{root:r,mesh:i,mixer:a,walk:o,scale:s}=e,c=n.scene.userData.soles.Guide,l=new q;function u(e,t=n){return a.clipAction(t.animations.find(t=>t.name===e)).play()}let d=u(`Guide_Rest`),f=u(`Guide_Scratch`),p=u(`Guide_Explain`),m=u(`Guide_Point`),h=u(`Guide_Left`),g=u(`Guide_Right`),_=u(`Pray`,t);for(let e of[o,h,g,_,d,f,p,m])e.paused=!0;function v(e,t,n){e.weight=t,e.time=e.getClip().duration*n}let y,b=0,x=0,S=0,C=0,w=.14,T=0,E=0,D=0,O=0,k=0,A=0,j=0,M=0;return(t,n,u)=>{t!==y&&(y=t,b=x=S=C=T=D=O=k=0,w=.14,E=t.z>0?.34:.78),e.place(t);let N=t.turnRate;Math.abs(N)>.01&&(Math.sign(N)!==T&&(C=S>.15?(1-C)%1:0,T=Math.sign(N)),C=(C+Math.abs(N)*u/(Math.PI/2))%1),x+=(+(n>0)-x)*wy(9,u),S+=(Sy((Math.abs(N)-.06)/1.04,0,1)-S)*wy(16,u),b+=(Sy(t.speed/.64,0,1)-b)*wy(13,u),t.speed>.01?w=(w+u*t.speed/(1.39*s*o.getClip().duration))%1:b<.005&&(w=w>.5?.64:.14);let P=b*(1-x),ee=(1-x-P)*S,F=1-x-P-ee;E=(E+u/d.getClip().duration)%1;let I=t.gestureTime,L=e=>Math.min(.99999,I/e.getClip().duration);t.gesture===`Explain`&&(A=L(p)),t.gesture===`Scratch`&&(j=L(f)),t.gesture===`Point`&&(M=L(m));let te=wy(7,u);D+=(+(t.gesture===`Explain`&&A<.99)-D)*te,O+=(+(t.gesture===`Scratch`&&j<.99)-O)*te,k+=(+(t.gesture===`Point`&&M<.99)-k)*te,v(o,P,w),v(_,x,Math.min(.99999,n/5)),v(h,T>0?ee:0,C),v(g,T<0?ee:0,C),v(p,F*D,A),v(f,F*O,j),v(m,F*k,M),v(d,F*Math.max(0,1-D-O-k),E),a.update(0),r.updateMatrixWorld(!0);let R=1/0;for(let e of c)R=Math.min(R,i.getVertexPosition(e,l).applyMatrix4(i.matrixWorld).y);r.position.y-=R}}var c2=e=>e<=0?0:e>=1?1:e*e*(3-2*e),l2=[`Wave`,`Look`,`Think`,`Look`],u2=class{take=`Look`;phase=0;weight=0;#e=0;#t=`patrol`;#n=0;#r=0;#i=0;#a=0;#o=0;reset(){this.#e=this.#n=this.#i=this.#o=this.weight=this.phase=0,this.#t=`patrol`,this.take=`Look`}#s(e,t){this.take=e,this.#i=t,this.#r=this.#o=this.phase=this.weight=0}#c(e,t){return this.#n-t<e&&this.#n>=e}update(e,t){let n=e.state,r=this.#t!==n;if(r&&(this.#t=n,this.#n=0),this.#n+=t,r&&n===`pause`){let t=e.kind===`sentinel`&&e.x>0?2:0,n=l2[(this.#e+t)%l2.length];this.#e++,this.#s(n,e.kind===`pharisee`?1.22:2.06)}else r&&n!==`patrol`&&this.weight>.001&&!this.#o&&(this.#a=this.weight,this.#o=n===`slipped`?.18:.32,this.#i=this.#o,this.#r=0);if(n===`impressed`&&(this.#c(.42,t)&&this.#s(`Reply`,2.52),this.#c(5.8,t)&&this.#s(`Look`,2.1),this.#c(11.6,t)&&this.#s(`Think`,2.38)),n===`withdraw`&&this.#c(1.05,t)&&e.speed<.04&&this.#s(`Think`,2.48),n===`blinded`&&(this.#c(.45,t)&&this.#s(`Think`,2.28),this.#c(4.7,t)&&this.#s(`Look`,2.12)),!this.#i)return;this.#r+=t;let i=this.#r/this.#i;i>=1?this.#i=this.#o=this.weight=0:this.#o?this.weight=this.#a*(1-c2(i)):(this.phase=i,this.weight=.975*c2(i/.29)*c2((1-i)/.33))}};function d2(e,t,n){if(!t)return;let r=new Map;for(let i of t.animations){if(!i.name.startsWith(n+`_`))continue;let t=e.clipAction(i).play();t.paused=!0,t.enabled=!1,r.set(i.name.slice(n.length+1),t)}let i;return e=>{let t=e.weight>0?r.get(e.take):void 0;i&&i!==t&&(i.enabled=!1),(i=t)&&(i.enabled=!0,i.time=e.phase*i.getClip().duration,i.weight=e.weight/(1-e.weight))}}var f2=e=>e*e*(3-2*e),p2=Math.PI/2;function m2(e){let t=e.clone(),n=t.tracks.find(e=>e.name===`LeftHand.quaternion`),r=new K().fromArray(n.values),i=new K,a=new K,o=new K,s=0;for(let e=1;e<n.times.length;e++)if(a.fromArray(n.values,e*4),!(r.angleTo(a)>Math.PI/3)){if(e>s+1){i.fromArray(n.values,s*4);for(let t=s+1;t<e;t++)o.slerpQuaternions(i,a,(t-s)/(e-s)).toArray(n.values,t*4)}s=e}return t}function h2(e,t,n,r,i,a=!1,o){let s=a?`PhariseeElder`:`Pharisee02`,c=e.getObjectByProperty(`isSkinnedMesh`,!0),l=i.scene.userData.soles[s],u=new q,d=d2(t,o,s);function f(e){let n=i.animations.find(t=>t.name===s+`_`+e);return t.clipAction(!a&&e===`Idle`?m2(n):n).play()}let p=f(`Idle`),m=f(`TurnLeft`),h=f(`TurnRight`);for(let e of[n,p,m,h])e.paused=!0;function g(e,t,n){e.weight=t,e.time=n*e.getClip().duration}let _=0,v=0,y=0,b=0,x=0,S=0,C=0,w=0,T=0;return(i,a)=>{Math.hypot(i.x-_,i.z-v)>.75&&(y=i.yaw,b=.15,x=S=C=w=T=0);let o=Math.atan2(Math.sin(i.yaw-y),Math.cos(i.yaw-y));if(_=i.x,v=i.z,y=i.yaw,S=(S+a/p.getClip().duration)%1,(C=Sy(Sy(i.speed/1.26,0,1),C-4.9*a,C+6*a))>0){let e=1.47*r*n.getClip().duration;b=(b+a*Sy(i.speed/e,.46,1.3))%1}else b=b>.5?.64:.14;let s=Math.abs(o);if(s>1e-4){let e=Math.sign(o);e!==T&&(x=w<.12?0:(1-x)%1,T=e),x=(x+s/p2)%1}w=Sy(Sy((Math.abs(i.turnRate)-.08)/1.01,0,1),w-5.8*a,w+9*a);let f=f2(C),E=(1-f)*f2(w);g(n,f,b),g(p,1-f-E,S),g(m,T>0?E:0,x),g(h,T<0?E:0,x),d?.(i.gestures),t.update(a),e.updateMatrixWorld(!0);let D=1/0;for(let e of l)D=Math.min(D,c.getVertexPosition(e,u).applyMatrix4(c.matrixWorld).y);Number.isFinite(D)&&(e.position.y-=D)}}var g2=1.89,_2=.41,v2=[[-1.89,-.41],[-1.88687,-.41139],[-1.87654,-.41555],[-1.85761,-.42245],[-1.82867,-.43206],[-1.78654,-.44676],[-1.73292,-.46581],[-1.67366,-.48449],[-1.61464,-.49808],[-1.55565,-.50582],[-1.49416,-.51009],[-1.43252,-.51092],[-1.37307,-.50832],[-1.3154,-.50093],[-1.25862,-.48923],[-1.2043,-.476],[-1.15403,-.46404],[-1.10854,-.45408],[-1.06688,-.44466],[-1.02812,-.4353],[-.99131,-.4255],[-.95666,-.41519],[-.9245,-.40465],[-.89415,-.3939],[-.86489,-.38296],[-.83612,-.37161],[-.80833,-.35996],[-.78255,-.34848],[-.75975,-.33768],[-.74112,-.32731],[-.7258,-.31728],[-.71182,-.30826],[-.69717,-.30092],[-.68241,-.29575],[-.66823,-.29232],[-.65288,-.28994],[-.63459,-.28794],[-.61272,-.2875],[-.58828,-.28857],[-.56195,-.28859],[-.53446,-.285],[-.50731,-.2766],[-.4797,-.26469],[-.4488,-.25043],[-.41179,-.235],[-.36514,-.21834],[-.31127,-.19994],[-.25634,-.18032],[-.20652,-.16],[-.16148,-.13876],[-.11859,-.11644],[-.08056,-.09365],[-.05007,-.071],[-.02737,-.04906],[-.01119,-.02737],[-.00193,-.005],[0,.019],[0,.04577],[0,.0745],[0,.10323],[0,.13],[0,.15515],[0,.17944],[0,.20151],[0,.22],[0,.23539],[0,.24813],[0,.2568],[0,.26]];function y2(e){let t=Math.max(0,Math.min(1,e))*(v2.length-1),n=Math.min(Math.floor(t),v2.length-2),r=t-n,i=v2[n],a=v2[n+1];return[i[0]+(a[0]-i[0])*r,i[1]+(a[1]-i[1])*r]}var b2=e=>e*e*(3-2*e),x2=1.14,S2=class{#e;#t;#n;#r;#i=0;#a=!1;#o=!1;#s=!1;#c=0;#l=0;#u=0;#d=0;get stride(){return this.#l}get step(){return this.#u}get shift(){return this.#l*b2(this.#u)}get hands(){let e=this.#t,t=this.#c+this.shift;return{x:e.x-e.dz*t,z:e.z+e.dx*t}}state=`reach`;phase=0;constructor(e,t,n){this.#t=t,this.#e={...e},this.#r=Math.atan2(t.dx,t.dz),this.#n=Sy(Math.sqrt(2*Math.max(0,t.top-g2-e.y)/22),.24,.44),this.#s=Math.abs(n)<.35}get clip(){return this.state===`reach`?this.phase<.59?`Jump`:`Hang`:this.state===`hang`?`Hang`:this.state===`pull`?`Climb`:`Walk`}get onRoof(){return this.state===`settle`||this.state===`pull`&&this.phase>.48}get hintRelease(){return!this.#s}#f(e,t,n){let r=this.#t,i=this.#c+this.shift;e.x=r.x+r.dx*n-r.dz*i,e.z=r.z+r.dz*n+r.dx*i,e.y=r.top+t,e.yaw=this.#r}#p(e){this.state=e,this.phase=this.#i=0}#m(e,t){if(!this.#l&&e){let t=Math.min(1,Math.abs(e)),n=.17+.1*t,r=Sy(this.#c+Math.sign(e)*n,this.#t.left,this.#t.right);if(this.#l=r-this.#c,Math.abs(this.#l)<.001){this.#l=0;return}this.#d=(.63-.23*t)*Math.max(.5,Math.abs(this.#l)/n)}if(!this.#l)return;let n=e*this.#l>0?this.#d:.16;this.#u=Math.min(1,this.#u+t/n),this.#u>=1-1e-8&&(this.#c+=this.#l,this.#u=this.#l=0)}update(e,t,n,r,i=0){this.#i+=r,Math.abs(t)<.3&&(this.#s=!0);let a=this.#t;if(this.state===`reach`){let t=this.phase=Math.min(1,this.#i/this.#n),n=1-(1-t)*(1-t);e.x=Cy(this.#e.x,a.x-a.dx*_2,n),e.z=Cy(this.#e.z,a.z-a.dz*_2,n),e.y=Cy(this.#e.y,a.top-g2,n),e.yaw=Ty(this.#e.yaw,this.#r,b2(Math.min(1,t*1.6))),t>=1&&this.#p(`hang`);return}if(this.state===`hang`){let a=Math.abs(i)>.18&&Math.abs(t)<=Math.abs(i)*1.25;if(a&&(this.#s=!0),this.#a||=n||!a&&this.#s&&t>.55,this.#o||=!a&&this.#s&&t<-.6,this.#i>=.15&&this.#m(a&&!this.#a&&!this.#o?i:0,r),this.#f(e,-g2,-_2),this.#i<.15||this.#l)return;if(this.#o)return`release`;this.#a&&this.#p(`pull`);return}if(this.state===`pull`){this.phase=Math.min(1,this.#i/x2);let[t,n]=y2(this.phase);this.#f(e,t,n),this.phase>=1&&this.#p(`settle`);return}let o=this.phase=Math.min(1,this.#i/.29),[s,c]=y2(1);if(this.#f(e,Cy(s,a.terrace-a.top,b2(o))+.06*Math.sin(o*Math.PI),Cy(c,.78,b2(o))),o>=1)return`done`}},C2=vy.map(e=>{let t=e===vy[0];return{...e,steps:t,edge:t?-1.94:-2.86,inside:t?-1.59:-2.52,c:Math.round(Math.cos(e.yaw)),s:Math.round(Math.sin(e.yaw))}}),w2=C2.filter(e=>e.steps),T2=C2[2],E2={left:T2.x-2.86,right:T2.x-1,top:T2.z-2.5,bottom:T2.z-.7,height:5.9};function e4(e,t=0){return e.x>=E2.left-t&&e.x<=E2.right+t&&e.z>=E2.top-t&&e.z<=E2.bottom+t}var t4=[{x:-4.9,half:.74,south:2.96,north:-2.96,southY:3.29,northY:3.57,gap:1.55,southLanding:vy[0].height*.883,northLanding:vy[2].height*.883},{x:5.6,half:.66,south:2.96,north:-2.96,southY:3.75,northY:3.21,gap:0,southLanding:vy[1].height*.883,northLanding:vy[3].height*.883}],n4=.68;function r4(e,t){return t>e.south?Cy(e.southY,e.southLanding,Math.min(1,(t-e.south)/n4)):t<e.north?Cy(e.northY,e.northLanding,Math.min(1,(e.north-t)/n4)):Cy(e.southY,e.northY,(t-e.south)/(e.north-e.south))}function i4(e,t){return t>e.south?Math.atan2(e.southLanding-e.southY,n4):t<e.north?Math.atan2(e.northY-e.northLanding,n4):Math.atan2(e.southY-e.northY,e.south-e.north)}function a4(e,t){return t4.find(n=>Math.abs(e-n.x)<=n.half&&t>=n.north-.68&&t<=n.south+.68&&Math.abs(t)>=n.gap/2)}w2.map(e=>({x:e.x-2.28*e.c+2.68*e.s,z:e.z+2.28*e.s+2.68*e.c}));var o4=(e,t)=>t.c*(e.x-t.x)-t.s*(e.z-t.z),s4=(e,t)=>t.s*(e.x-t.x)+t.c*(e.z-t.z),c4=(e,t,n,r)=>{e.x=t.x+t.c*n+t.s*r,e.z=t.z-t.s*n+t.c*r};function l4(e,t){return t.height*Sy(.555-.204*e,0,.819)}function u4(e){return C2.find(t=>{let n=o4(e,t),r=s4(e,t);return n>=(t.steps&&r<-1.8?-2.89:t.edge)&&n<=2.86&&r>=-2.55&&r<=2.5})}function d4(e,t=1/0){if(e4(e))return E2.height;let n=a4(e.x,e.z);if(n&&(r4(n,e.z)<=t||t>2.4&&u4(e)))return r4(n,e.z);let r=u4(e);if(r){let n=function(e,t,n){let r=Math.min(t-e.inside,2.52-t,n+2.22,2.14-n);return e.height*(.883+.108*Sy((.14-r)/.23,0,1))}(r,o4(e,r),s4(e,r)),i=t4[e.x<0?0:1],a=Math.abs(e.x-i.x)-i.half;if(a>0&&a<.33570224719101127&&e.z>=i.north-.68&&e.z<=i.south+.68){let r=r4(i,e.z);if(t>2.4&&r>n)return Cy(r,n,a/hy)}return n}for(let t of w2){let n=o4(e,t),r=s4(e,t);if(n>=-2.89&&n<t.edge&&r>=-1.8&&r<=2.72)return l4(r,t)}return 0}C2.flatMap(e=>{function t(t,n,r,i,a,o){let s={x:0,z:0};return c4(s,e,t,n),{...s,dx:e.c*r+e.s*i,dz:-e.s*r+e.c*i,min:a,max:o,top:e.height*.991,terrace:e.height*.883}}let n=e.steps?1.3:2.26,r=e===T2?.4:2.26,i=e===T2?-.09999999999999998:-1.94,a=[t(0,2.5,0,-1,-n,r),t(0,-2.55,0,1,-2.26,n),t(2.86,0,-1,0,i,1.86)];return e.steps||a.push(t(e.edge,0,1,0,-1.86,1.94)),a});var f4=[[0,0,0,0,0,0,0,0,0,0],[.06,10,14,-9,19,23,0,1,20,14],[.13,28,37,10,53,62,21,6,65,47],[.19,50,64,23,74,82,55,41,51,47],[.24,67,87,34,100,110,91,91,29,25],[.3,60,74,32,89,106,105,87,22,19],[.38,61,80,28,81,93,96,81,24,15],[.5,58,75,36,81,92,98,79,21,14],[.63,39,35,22,83,74,106,41,12,-4],[.74,11,-9,9,80,44,93,9,8,-11],[.82,-13,-32,-7,65,23,69,-12,14,29],[.93,-9,-17,-10,22,4,19,-10,9,19],[1,0,0,0,0,0,0,0,0,0]];function p4(e,t){let{position:n,skinIndex:r}=e.geometry.attributes,i=new Set(t),a=e.skeleton.bones.length,o=new Float32Array(a),s=new Int32Array(a),c=e.geometry.boundingBox,l=c.max.y-c.min.y,u=e.skeleton.bones.map(e=>/Hips|UpLeg/.test(e.name)),d=new Map;for(let e=0;e<n.count;e++){let t=(n.getY(e)-c.min.y)/l;t<.01&&i.add(e);let a=r.getX(e);if(!u[a])continue;let o=a*128+Math.floor(t*96),s=d.get(o);(s===void 0||n.getZ(e)<n.getZ(s))&&d.set(o,e)}for(let e of d.values())i.add(e);for(let e=-1;e<=1;e++)for(let t=-1;t<=1;t++)for(let a=-1;a<=1;a++)if(e||t||a){o.fill(-1/0),s.fill(-1);for(let i=0;i<n.count;i++){let c=r.getX(i),l=n.getX(i)*e+n.getY(i)*t+n.getZ(i)*a;l>o[c]&&(o[c]=l,s[c]=i)}for(let e of s)e>=0&&i.add(e)}return[...i]}function m4(e,t,n){let r=p4(t,n),i=t.userData.name===`RomanGuardHeavy`,a=new q,o=new q,s=new K,c=new Y,l=[`Hips`,`Spine02`,`Head`,`LeftUpLeg`,`LeftLeg`,`LeftFoot`,`RightUpLeg`,`RightLeg`,`RightFoot`,`LeftArm`,`RightArm`,`LeftForeArm`,`RightForeArm`].map(t=>({bone:e.getObjectByName(t),original:new K})),u=!1;function d(t,n,r=0){let{bone:i,original:a}=l[t];a.copy(i.quaternion),s.setFromRotationMatrix(c.extractRotation(i.parent.matrixWorld)),s.invert().multiply(e.quaternion),o.set(-n,0,r).normalize().applyQuaternion(s),i.quaternion.premultiply(s.setFromAxisAngle(o,Math.hypot(n,r)*Math.PI/180))}return{restore:function(){if(u){for(let e of l)e.bone.quaternion.copy(e.original);u=!1}},pose:function(n,s){u=!0;let c=1;for(;c<f4.length-1&&n>f4[c][0];)c++;let l=f4[c-1],f=f4[c],p=Sy((n-l[0])/(f[0]-l[0]),0,1),m=p+p*(1-p)*(2*p-1)*.52,h=e=>Cy(l[e],f[e],m),g=h(1),_=h(2),v=h(8),y=h(9),b=Sy((n-.24)/.14,0,1)*Sy((.59-n)/.09,0,1),x=i?b*7.5:-b*3,S=h(4)-x,C=h(5)-x,w=h(6)-x,T=h(7)-x,E=0,D=0;if(s>0){o.set(0,0,1).applyQuaternion(e.quaternion);let t=d4(a.copy(e.position).addScaledVector(o,.87)),n=d4(a.copy(e.position).addScaledVector(o,-.64)),r=180/Math.PI*Sy(g/45,0,1);t>0&&(E=Math.atan2(t-s,.87)*r),n>0&&(D=Math.atan2(s-n,.64)*r)}d(0,g+D),d(1,_-g),d(2,-h(3)),d(3,S-g+E-D),d(4,C-S),d(5,-C*.37),d(6,w-g+E-D),d(7,T-w),d(8,-T*.56);let O=Sy((n-.18)/.12,0,1)*Sy((.77-n)/.18,0,1);d(9,y-O*(i?33:20),v),d(10,y*.74,-v*.81),d(11,-v*.25-O*(i?27:18)),d(12,v*.12),e.updateMatrixWorld(!0);let k=1/0;for(let e of r)t.getVertexPosition(e,a).applyMatrix4(t.matrixWorld),k=Math.min(k,a.y-(s>0?d4(a):0));e.position.y-=k}}}var h4=new WeakMap;function g4(e){let t=Sy(e,0,1);return t*t*(3-2*t)}function _4(e){let t=new K,n=new K,r=new q;function i(i){let a=e.getObjectByName(i),o=new K,s=!1;return{adjust(i,c,l){let u=Math.hypot(i,c,l);u<1e-4||(s=!0,o.copy(a.quaternion),a.parent.getWorldQuaternion(t).invert().multiply(e.quaternion),r.set(i,c,l).normalize().applyQuaternion(t),a.quaternion.premultiply(n.setFromAxisAngle(r,u)))},restore(){s&&a.quaternion.copy(o),s=!1}}}let a=i(`Head`),o=i(`LeftForeArm`),s=i(`RightForeArm`),c=i(`LeftHand`),l=i(`RightHand`);return{restore(){a.restore(),o.restore(),s.restore(),c.restore(),l.restore()},pose(e,t,n){if(e<.001)return;let r=n*e,i=r*(.64+.36*Math.sin(2.6*t));a.adjust(-.135*e-.095*r,.066*r*Math.sin(3*t),.088*i),o.adjust(-.31*e-.12*i,0,.03*e),s.adjust(-.07*e-.48*i,0,-.04*e),c.adjust(.17*e,0,-.28*e),l.adjust(.03*e+.14*i,0,.46*e)}}}function v4(e,t){let{position:n,skinWeight:r,skinIndex:i}=e.geometry.attributes,a=t.scene.userData.soles?.[n.count];if(a)return a;let o=e.skeleton.bones.map(e=>/(Foot|ToeBase)$/.test(e.name)),s=[];for(let e=0;e<n.count;e++)for(let t=0;t<4;t++)if(r.getComponent(e,t)>.2&&o[i.getComponent(e,t)]){s.push(e);break}return s}function y4(e,t){let n=e.getObjectByName(t+`UpLeg`),r=e.getObjectByName(t+`Leg`),i=e.getObjectByName(t+`Foot`),a=new K,o=new K,s=new K,c=new q,l=new q,u=new q,d=new q,f=new q,p=new q,m=new q,h=new q,g=new q,_=new K,v=new K,y=new K,b=new K,x=new q(1,0,0),S=0,C=0,w=0,T=0,E=!1;return{restore:function(){E&&=(n.quaternion.copy(a),r.quaternion.copy(o),i.quaternion.copy(s),!1)},measure:function(e,t){c.setFromMatrixPosition(n.matrixWorld),l.setFromMatrixPosition(r.matrixWorld),u.setFromMatrixPosition(i.matrixWorld),S=f.subVectors(l,c).length(),C=p.subVectors(u,l).length(),d.subVectors(u,c);let a=u.z;T=-Math.atan2(r4(e,a+.14)-r4(e,a-.14),.28),w=r4(e,a)-t+.12*(1/Math.cos(T)-1);let o=Math.sqrt(Math.max(0,(S+C-.001)**2-d.x**2-d.z**2));return w+o+d.y},fit:function(t){if(Math.abs(w-t)+Math.abs(T)<1e-4)return;E=!0,a.copy(n.quaternion),o.copy(r.quaternion),s.copy(i.quaternion),d.normalize(),m.copy(f).addScaledVector(d,-f.dot(d)),d.subVectors(u,c),d.y+=w-t;let l=d.length(),D=(S*S+l*l-C*C)/(2*l);d.normalize(),m.lengthSq()<1e-4&&m.set(0,0,1).applyQuaternion(e.quaternion),m.addScaledVector(d,-m.dot(d)),h.copy(d).multiplyScalar(D).addScaledVector(m.normalize(),Math.sqrt(Math.max(0,S*S-D*D))),g.copy(d).multiplyScalar(l).sub(h),n.parent.getWorldQuaternion(b),_.multiplyQuaternions(b,a),v.multiplyQuaternions(_,o),y.multiplyQuaternions(v,s),n.quaternion.copy(b).invert(),_.premultiply(b.setFromUnitVectors(f.normalize(),h.normalize())),v.premultiply(b.setFromUnitVectors(p.normalize(),g.normalize())),y.premultiply(b.setFromAxisAngle(x,T)),n.quaternion.multiply(_),r.quaternion.copy(_).invert().multiply(v),i.quaternion.copy(v).invert().multiply(y)}}}function b4(e,t,n,r,i,a){let o=e.getObjectByProperty(`isSkinnedMesh`,!0),s=v4(o,i),c=new q,l=y4(e,`Left`),u=y4(e,`Right`),d=_4(e),f=d2(t,a,o.userData.name),p=m4(e,o,s),m=e=>t.clipAction(i.animations.find(t=>t.name===e)).play(),h=m(`Idle`),g=m(`TurnLeft`),_=m(`TurnRight`),v=m(`Run`);for(let e of[n,h,g,_,v])e.paused=!0;function y(e,t,n){e.weight=t,e.time=n*e.getClip().duration}return(i,a)=>{let m=h4.get(i);(!m||Math.hypot(i.x-m.x,i.z-m.z)>.8)&&(m={x:i.x,z:i.z,yaw:i.yaw,idle:i.x>0?.47:0,stride:.26,move:0,run:0,left:0,right:0,arc:0,direction:0,notice:0,attention:0},h4.set(i,m));let b=Math.atan2(Math.sin(i.yaw-m.yaw),Math.cos(i.yaw-m.yaw));m.x=i.x,m.z=i.z,m.yaw=i.yaw,m.idle=(m.idle+a/h.getClip().duration)%1;let x=i.speed,S=Sy(x/1.05,0,1);m.move=Sy(S,m.move-a*3.9,m.move+a*5.7),m.run=Sy((x-1.72)/1.88,m.run-a*4.8,m.run+a*5.4);let C=e.position.y,w=t4[1],T=Math.abs(i.z)-w.south,E=C>0&&Math.abs(i.x-w.x)<w.half,D=E?g4(1+T/.65)*g4(1+(n4-T)/.64):0,O=g4(m.move)*(1-.48*D),k=g4(m.run)*(1-.38*D),A=r*Cy(1.53*n.getClip().duration,5.18*v.getClip().duration,k);if(m.move>0){let e=Sy(x/(A*(1-.32*D)),.54,1.35);m.stride=(m.stride+a*e)%1}else m.stride=m.stride>.5?.76:.26;let j=i.turnRate,M=g4((Math.abs(j)-.1)/1.02),N=Math.sign(j);M>0&&N!==m.direction&&(Math.max(m.left,m.right)<.15?m.arc=0:m.arc=(1-m.arc)%1,m.direction=N),M>0&&a>0&&(m.arc=(m.arc+Math.abs(b)/(Math.PI/2))%1);let P=a*7;m.left=Sy(N>0?M:0,m.left-P,m.left+P),m.right=Sy(N<0?M:0,m.right-P,m.right+P),m.left+m.right===0&&(m.direction=0);let ee=1-O,F=ee/Math.max(1,m.left+m.right);y(h,ee*Math.max(0,1-m.left-m.right),m.idle),y(g,F*m.left,m.direction>0?m.arc:1-m.arc),y(_,F*m.right,m.direction<0?m.arc:1-m.arc),y(n,O*(1-k),m.stride),y(v,O*k,m.stride),p.restore(),l.restore(),u.restore(),d.restore(),f?.(i.gestures),t.update(a);let I=(i.listening||i.sees)&&!i.chasing;m.notice=Cy(m.notice,+!!I,1-Math.exp(-a*8)),m.attention=I||m.notice>.01?m.attention+a:0,d.pose(ee*(f?1-i.gestures.weight:1),m.attention,m.notice);let L=E?w:C>0&&a4(i.x,i.z);if(e.updateMatrixWorld(!0),i.state===`slipped`){p.pose(i.slipProgress,C);return}if(L&&T<1.53){let t=Math.min(-.12*D,l.measure(L,C),u.measure(L,C));l.fit(t),u.fit(t),e.updateMatrixWorld(!0)}let te=1/0;for(let e of s)o.getVertexPosition(e,c).applyMatrix4(o.matrixWorld),te=Math.min(te,c.y-(L?r4(L,c.z):C));Number.isFinite(te)&&(e.position.y-=te-Math.max(0,te)*O*k)}}var x4=Object.freeze({Walk:2.15,Run:4.4,StealthWalk:1.25}),S4=[`step-earth-1`,`step-earth-2`,`step-earth-3`,`step-earth-4`],C4=[`step-earth-5`,`step-earth-6`,`step-earth-7`,`step-earth-8`],w4=[`step-wood-1`,`step-wood-2`,`step-wood-3`,`step-wood-4`],T4={Walk:[.03,.483],Run:[.033,.555],StealthWalk:[.937,.486]},E4=class{#e=0;#t=0;#n=!1;#r=-1;#i=-1;#a=-1;#o=1;sample(e,t,n,r,i,a=!1){let o=Math.hypot(e.x-this.#e,e.z-this.#t);this.#e=e.x,this.#t=e.z,this.#o+=i;let s=!this.#n;if(this.#n=!0,t!==`Run`&&t!==`Walk`&&t!==`StealthWalk`){(t===`Jump`||t===`Climb`||t===`Hang`)&&(this.#o=0),this.#a=-1;return}if(s||i<=0||i>.18||o<5e-4||o>1||e.speed<.085||this.#o<.17)return;let c=r.getClip().duration,l=n/c,u=r.time/c,d=T4[t].findIndex(e=>l<=u?e>l&&e<=u:e>l||e<=u);if(d<0||d===this.#a&&this.#o<.48)return;this.#a=d,this.#o=0;let f=t===`StealthWalk`,p=t===`Run`,m=a?w4:p?C4:S4,h=Math.floor(Math.random()*(m.length-Number(this.#r>=0)-Number(this.#i>=0))),g=Math.min(this.#r,this.#i),_=Math.max(this.#r,this.#i);g>=0&&h>=g&&h++,_>=0&&h>=_&&h++,this.#i=this.#r,this.#r=h;let v=f?.042:p?.21:.145,y=Math.min(1,e.speed/x4[t]),b=v*(a?.54:1)*(.64+.36*y)*(.92+.14*Math.random());return{clip:m[this.#r],gain:b,pitch:.958+.074*Math.random()}}},e3=e=>Math.sin(Math.PI*e),t3=e=>e*e*(3-2*e);function n3(e){let t=e.getObjectByName(`Hips`),n=new q,r=new q,i=new q,a=new K,o=new K,s=new q,c=e.getObjectByName(`Head`),l=new K,u=!1;function d(t,n){let s=e.getObjectByName(t+`Arm`),c=e.getObjectByName(t+`ForeArm`),l=e.getObjectByName(t+`Hand`),u=e.getObjectByName(t+`UpLeg`),d=e.getObjectByName(t+`Leg`),p=e.getObjectByName(t+`Foot`),m=[s,c,l,u,d,p],h=m.map(()=>new K),g=new q,_=new q,v=new q,y=new q,b=new q,x=new q,S=new K,C=new K,w=new K;function T(t,n,u){r.setFromMatrixPosition(s.matrixWorld),g.setFromMatrixPosition(c.matrixWorld).sub(r),_.setFromMatrixPosition(l.matrixWorld).sub(r).sub(g);let d=g.length(),f=_.length();y.addVectors(g,_).normalize(),v.copy(g).addScaledVector(y,-g.dot(y)),i.set(t,n,u).applyQuaternion(e.quaternion),y.addVectors(g,_).add(i);let p=Sy(y.length(),Math.abs(d-f)+1e-4,d+f-1e-4);y.normalize(),v.addScaledVector(y,-v.dot(y)).normalize();let m=(d*d+p*p-f*f)/(2*p);b.copy(y).multiplyScalar(m).addScaledVector(v,Math.sqrt(Math.max(0,d*d-m*m))),x.copy(y).multiplyScalar(p).sub(b),s.parent.getWorldQuaternion(a),S.multiplyQuaternions(a,s.quaternion),C.multiplyQuaternions(S,c.quaternion),w.multiplyQuaternions(C,l.quaternion),S.premultiply(o.setFromUnitVectors(g.normalize(),b.normalize())),C.premultiply(o.setFromUnitVectors(_.normalize(),x.normalize())),s.quaternion.copy(a).invert().multiply(S),c.quaternion.copy(S).invert().multiply(C),l.quaternion.copy(C).invert().multiply(w)}return{restore:function(){for(let e=0;e<m.length;e++)m[e].quaternion.copy(h[e])},pose:function(e,t,r){for(let e=0;e<m.length;e++)h[e].copy(m[e].quaternion);let i=n*e.stride>0,a=t3(Sy((e.step-(i?0:.53))/.47,0,1)),o=e3(a)*r;T(e.shift-e.stride*a,.044*o-t,-.039*o);let s=e3(t3(Sy(e.step*2-!!i,0,1)))*r,c=e3(t3(e.step))*r,l=n*(.09*c+.17*s);f(u,-.01*c,0,l),f(d,-.07*c+.43*s,0,-.055*n*s),f(p,-.97*c+.26*s,0,-l)}}}function f(t,n,r,i){let c=Math.hypot(n,r,i);c<1e-5||(t.parent.getWorldQuaternion(a).invert().multiply(e.quaternion),s.set(n,r,i).normalize().applyQuaternion(a),t.quaternion.premultiply(o.setFromAxisAngle(s,c)))}let p=d(`Left`,1),m=d(`Right`,-1);return{restore(){u&&(u=!1,t.position.copy(n),c.quaternion.copy(l),p.restore(),m.restore())},pose(i){if(!i.stride)return;u=!0,n.copy(t.position),l.copy(c.quaternion),e.updateMatrixWorld(!0);let a=Math.min(1,Math.abs(i.stride)/.17),o=e3(t3(i.step))*a,s=.064*o;p.pose(i,s,a),m.pose(i,s,a),f(c,-.045*o,-.21*o*Math.sign(i.stride),0),r.setFromMatrixPosition(t.matrixWorld),r.y+=s,t.position.copy(t.parent.worldToLocal(r))}}}var r3=(e,t)=>1-Math.exp(-t*e),i3=e=>Sy(e,0,.99999);function a3(e){return e.grip?e.grip.clip:e.state===`jump`||e.y>(e.floor??e.y)+.04?`Jump`:e.speed<.07?e.stealth?`StealthIdle`:`Idle`:e.stealth?`StealthWalk`:e.speed>2.65?`Run`:`Walk`}function o3(e,{root:t,mesh:n,mixer:r,walk:i,scale:a},o){let s=o(`alley/gaits.glb`),c=new Map([[`Walk`,i]]);for(let e of[...s.animations,...o(`alley/leap.glb`).animations,...o(`alley/ledge.glb`).animations])c.set(e.name,r.clipAction(e));let l=new E4,u=n3(t);i.stop();let d=c.get(`Idle`).play(),f=0,p=0,m=t.getObjectByName(`Head`),h=t.getObjectByName(`Spine`),g=m.quaternion.clone(),_=h.quaternion.clone(),v=new q,y=s.scene.userData.supportVertices,b={Walk:1.47,StealthWalk:1.53,Run:5.16};return i=>{let o=e.grip,s=a3(e),x=s===`Jump`,S=c.get(s);if(S!==d){let e=d.getClip(),t=s===`Climb`?.04:s===`Hang`?.075:x?.065:e.name===`Jump`?.12:o?.14:.15,n=b[e.name]&&b[s]?d.time/e.duration:0;d.fadeOut(t),S.reset().fadeIn(t).play(),S.time=n*S.getClip().duration,d=S}if(S.timeScale=b[s]?Sy(e.speed/(b[s]*a),.22,1.78):1,p=x?p+i:0,x||s===`Climb`){let t=x?e.phase??p/.58:o.phase;S.paused=!0,S.time=i3(t)*S.getClip().duration}u.restore(),f>.001&&(m.quaternion.copy(g),h.quaternion.copy(_));let C=S.time;r.update(i);let w=l.sample(e,s,C,S,i);if(o){f=0,u.pose(o);return}(f+=(+(e.state===`pray`)-f)*r3(7,i))>.001&&(g.copy(m.quaternion),_.copy(h.quaternion),m.rotateX(.21*f),h.rotateX(.23*f)),t.updateMatrixWorld(!0);let T=1/0;for(let e of y)T=Math.min(T,n.getVertexPosition(e,v).applyMatrix4(n.matrixWorld).y);return t.position.y-=x||s===`Run`?Math.min(T,0):T,w}}function s3(e,{mixer:t,walk:n,scale:r},i,a){let o=t.clipAction(i.animations.find(e=>e.name===`Idle`)).play(),s=0;return o.time=2.65+a*2,n.time=a*n.getClip().duration,(i,a)=>{let c=Math.max(e.speed,Math.min(.6,Math.abs(a)*.33));s+=(Math.min(1,c/.53)-s)*r3(10,i),n.setEffectiveWeight(s),n.timeScale=Sy(c/(1.39*r),.18,1.45),o.setEffectiveWeight(1-s),t.update(i)}}function c3(e,t,n,r,i){let a={x:e.x,z:e.z,yaw:e.yaw,speed:0,turnRate:0,readyAt:0,hold:0,away:!1,cycle:0,gesture:`Rest`,gestureTime:0},o=e.kind===`believerB`||e.kind===`believerC`?n:r(`market/guide.glb`),s=s2({...t,place:()=>{}},n,o),c=i*13,l=0;return(t,n)=>{a.x=e.x,a.z=e.z,a.yaw=e.yaw,a.speed=e.speed,a.turnRate=n,c=(c+t)%17,l=e.state===`pray`?Math.min(5,e.phase===void 0?l+t:Math.max(.001,e.phase*5)):0;let r=e.kind===`carrier`||e.speed>.1||l?`Rest`:e.state===`talk`?`Explain`:e.state===`point`?`Point`:c>14?`Scratch`:c>5&&c<8?`Explain`:`Rest`;a.gestureTime=a.gesture===r?a.gestureTime+t:0,a.gesture=r,s(a,l,t)}}function l3(e,t,n,r,i){switch(e.kind){case`player`:return o3(e,t,r);case`villager`:return s3(e,t,n,i);case`believer`:case`believerB`:case`believerC`:case`carrier`:return c3(e,t,n,r,i)}let{root:a,mixer:o,walk:s,scale:c}=t,l=new u2,u=e.kind===`guard`||e.kind===`heavy`,d=r(`market/gestures.glb`),f=u?b4(a,o,s,c,r(e.kind===`heavy`?`guard-test/motion.glb`:`alley/sentry.glb`),d):h2(a,o,s,c,r(`market/pharisee-motion.glb`),e.kind===`elder`,d),p={x:e.x,z:e.z,kind:u?`sentinel`:`pharisee`,yaw:e.yaw,turnRate:0,state:`patrol`,speed:0,gestures:l,listening:!1,sees:!1,chasing:!1,slipProgress:0},m=0,h=i*13;return(t,n)=>{h=(h+t)%17,p.x=e.x,p.z=e.z,p.yaw=e.yaw,p.turnRate=n,p.speed=e.speed,p.listening=e.state===`listen`||e.state===`search`||e.state===`scan`||e.state===`investigate`,p.sees=e.state===`alert`||e.state===`chase`||e.state===`suspicion`,p.chasing=e.state===`chase`,p.state=e.state===`slipped`||e.state===`withdraw`||e.state===`blinded`?e.state:p.listening?`listen`:p.chasing?`chase`:p.sees?`search`:e.state===`talk`||e.state===`asking`||e.state===`impressed`?`impressed`:e.speed<.05&&h>14?`pause`:`patrol`,m=p.state===`slipped`?m+t:0,p.slipProgress=i3(e.phase??m/2.8),l.update(p,t),l.take===`Wave`&&(l.take=i>.5?`Think`:`Look`),f(p,t)}}var u3=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5h4m4 0h10M3 12h10m4 0h4M3 19h4m4 0h10"/><circle cx="9" cy="5" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="9" cy="19" r="2"/></svg>`;function d3(){for(let[e,t]of Object.entries({jump:`Space`,sneak:`KeyC`,stealth:`KeyC`,talk:`KeyE`,"tour-next":`KeyE`,camera:`KeyV`,flour:`KeyF`,oil:`KeyQ`,objective:`KeyM`,"tour-map":`KeyM`,mapToggle:`KeyM`,letter:`KeyL`,ink:`KeyL`,motion:`KeyP`,pause:`KeyP`})){let n=document.getElementById(e);if(!n)continue;let r=L.keys[t],i=R(r);n.dataset.key=i;let a=n.querySelector(`kbd`);a&&(a.textContent=i);let o=r===`ShiftLeft`?`Shift`:r===`Space`?`Space`:i;n.setAttribute(`aria-keyshortcuts`,o+(t===`KeyP`?` Escape`:``)),n.title&&=(n.dataset.hint??=n.title.replace(/ (?:· \S+|\(\w\))$/,``),n.dataset.hint+` · `+z(t))}}var f3={tychicus:`Tíquico`,rhoda:`Rode`},p3=`messengers/rhoda-fitted.glb`,m3=`messengers/rhoda-welcome.mp3`;function h3(e){if(e===`rhoda`||e===`tychicus`)return e;try{return localStorage.getItem(`tm.es.messenger.v1`)===`rhoda`?`rhoda`:`tychicus`}catch{return`tychicus`}}f3.rhoda;function g3(e){let t=Sy(e,0,1);return t*t*(3-2*t)}function _3(){let e=[],t=[],n=new q(-.6,.9,.8).normalize(),r=new q;function i(i,a,o,s,c,l,u=0,d=!1){let f=new Sd(s,s,c,16).toNonIndexed();d?f.rotateX(Math.PI*.5):f.rotateZ(u-Math.PI*.5),f.translate(i,a,o);let p=f.getAttribute(`position`),m=f.getAttribute(`normal`),h=new X(l);for(let i=0;i<p.count;i++){let a=.48+.59*Math.max(0,r.fromBufferAttribute(m,i).dot(n));e.push(p.getX(i),p.getY(i),p.getZ(i)),t.push(h.r*a,h.g*a,h.b*a)}f.dispose()}i(0,0,0,.052,.428,0xffe6aa);for(let e of[-1,1])i(.188*e,0,0,.053,.012,0xbb7134),i(.214*e,0,0,.055,.012,0xfed48a),i(.221*e,0,0,.036,.005,9982241),i(.226*e,0,0,.023,.006,0xffdf98),i(.023*e,0,0,.054,.009,7611417);i(0,0,0,.055,.036,0xbe3824),i(0,0,.058,.045,.02,8985625,0,!0),i(0,0,.069,.035,.01,0xd94728,0,!0);let a=[[-.026,0],[-.016,.009],[-.005,.011],[.006,.007],[.023,-.01]];for(let e of[-1,1])for(let t=1;t<a.length;t++){let[n,r]=a[t-1],[o,s]=a[t];i((n+o)/2,e*(r+s)/2,.076,.0027,Math.hypot(o-n,s-r)+.0015,0xffd697,e*Math.atan2(s-r,o-n))}i(.023,0,.076,.0027,.021,0xffd697,Math.PI/2);let o=new hc;o.setAttribute(`position`,new rc(e,3)),o.setAttribute(`color`,new rc(t,3));let s=new gl(o,new il({vertexColors:!0}));return s.visible=!1,s}function v3(e,t){let n=n=>e.getObjectByName(t+n),r=n(`Arm`),i=n(`ForeArm`),a=n(`Hand`),o=[r,i,a],s=o.map(()=>new K),c=new K,l=new K,u=new K,d=new q,f=new q,p=new q,m=new q,h=new q,g=new q,_=new q,v=new q,y=new q(0,1,0);function b(e,t,n,r){e.getWorldQuaternion(u),e.parent.getWorldQuaternion(l),c.setFromUnitVectors(t.normalize(),n.normalize()).multiply(u),e.quaternion.slerp(l.invert().multiply(c),r),e.updateMatrixWorld(!0)}let x=!1;return{restore(){x&&o.forEach((e,t)=>e.quaternion.copy(s[t])),x=!1},reach(e,t,n){if(n<=0)return;o.forEach((e,t)=>s[t].copy(e.quaternion)),x=!0,r.getWorldPosition(d),i.getWorldPosition(f),a.getWorldPosition(p);let c=d.distanceTo(f),l=f.distanceTo(p),S=e.clone().add(new q(-t*.095,-.025,-.012));m.subVectors(S,d);let C=Sy(m.length(),Math.abs(c-l)+.002,c+l-.002);m.normalize();let w=(c*c+C*C-l*l)/(2*C);h.set(0,-1,.45).addScaledVector(m,-h.dot(m)).normalize(),v.copy(d).addScaledVector(m,w).addScaledVector(h,Math.sqrt(Math.max(0,c*c-w*w))),b(r,g.subVectors(f,d),_.subVectors(v,d),n),i.getWorldPosition(f),a.getWorldPosition(p),b(i,g.subVectors(p,f),_.subVectors(S,f),n),g.copy(y).applyQuaternion(a.getWorldQuaternion(u)),b(a,g,_.set(t,.27,.12),n)}}}function y3(e,t,n={x:0,z:10.65}){let r=v3(e,`Right`),i=v3(t,`Left`),a=_3(),o=new q,s=t.getObjectByName(`Head`),c=new K,l=!1;return{prop:a,restore(){r.restore(),i.restore(),l&&s.quaternion.copy(c),l=a.visible=!1},present(e){if(e<0)return;let t=g3(e/1.26),u=g3((e-1.05)/1.08),d=g3((e-2.6)/1.26),f=g3((e-1.03)/1.11),p=g3((e-2.3)/1.15),m=Math.sin(e*2.7)*.007;a.visible=!0,a.position.set(n.x-.86+.22*t+.1*u+.24*d,.82+.29*t-.055*u+.13*d+m,n.z+.28-.07*u+.02*d),a.rotation.set(0,.15*(1-d),.8*(1-t)-.09*u-.26*d),a.scale.setScalar(.6+.4*g3(e/.33));let h=e=>o.set(.132*e,e===1?-.083+.019*d:-.073,0).applyQuaternion(a.quaternion).add(a.position);r.reach(h(-1),1,g3(e/.48)*(1-p)),i.reach(h(1),-1,f),l=!0,c.copy(s.quaternion),s.rotateX(.25*g3(e/1.1)*(1-g3((e-8.5)/1.3)))}}}var b3=e=>Math.atan2(Math.sin(e),Math.cos(e)),x3=10*Math.PI/180,S3=.23,C3=1.95,w3=class{#e;#t=0;#n=0;#r=0;#i;#a;#o=0;#s=0;manual(){this.reset(),this.#o=.85}center(e){this.reset(e),this.#s=.55}get centering(){return this.#s>0}get looking(){return this.#o>0}reset(e){this.#e=void 0,this.#n=this.#r=0,this.#s=this.#o=0,this.#i=e,this.#a=void 0}steer(e,t,n,r){if(Math.hypot(t,n)<.04)return this.#e=void 0,this.#n=0,e;let i=Math.atan2(t,n),a=Math.abs(b3(i-this.#t)),o=this.#a,s=o===void 0?x3:.055;if(this.#e===void 0||!r&&a>s){(this.#e===void 0||o!==void 0||a>.55||Math.abs(b3(e-this.#e))>.4)&&(this.#n=this.#r=0,this.#s||(this.#i=void 0));let s=o!==void 0&&Math.cos(e-i-o)>.7;this.#e=s&&Math.abs(t)>Math.abs(n)&&!r?o:e,this.#t=i}return this.#e}update(e,t,n,r,i,a){if(this.#a=i,a&&(this.#s=0),this.#s>0&&this.#i!==void 0){let n=b3(this.#i-t),r=1-Math.max(0,1-e/this.#s)**2;return this.#s=Math.max(0,this.#s-e),this.#s||(this.#i=void 0),t+n*r}if(this.#o>0)return r&&(this.#o=Math.max(0,this.#o-e)),t;if(a||i!==void 0)return this.#r=this.#n=0,this.#i=void 0,t;if(r&&(this.#n+=e,this.#n>=S3&&(this.#i=n)),this.#i===void 0)return t;let o=b3(this.#i-t),s=Sy(o*4.5,-1.95,C3);this.#r=Cy(this.#r,s,wy(12,e));let c=this.#r*e;return Math.abs(o)<.001||c*o>=0&&Math.abs(c)>=Math.abs(o)?(this.#r=0,t+o):t+c}},T3=Math.PI,E3=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),e6=(e,t,n)=>Math.max(t,Math.min(n,e)),Q=(e,t)=>({x:e,z:t}),t6=Q(-10,16.9),n6=t?o:[Q(-10,13),Q(12.1,9.7),Q(.1,-12.1)],r6=t?b:[`Olivo`,`Casa del Pez`,`Fuente`],i6=e=>t?s(e):e.z>=0?`El Olivar`:e.z>=-19.9?`Mercado de la Fuente`:`Patio de la Puerta`,a6=Q(0,-33.5),o6=Q(0,-38.9),s6=t?[Q(4.17,-15.86),Q(6,-35.35)]:[Q(5.5,-21.95),Q(6,-35.35)],c6=s6.map(e=>Q(e.x,e.z-.65)),l6=t?[-1.74,1.74].flatMap(e=>[-1.35,1.35].map(t=>Q(e,a6.z+t))):[],u6=[Q(-8.35,-29),Q(-8.35,-32.62),Q(-7.58,-32.62),Q(-7.58,-29)],d6=[Q(3.75,-37.4),Q(.14,-37.85),Q(-4.3,-35.27),Q(-.5,-36.55),Q(4.05,-36.2)],f6=t?u:[Q(1,-19.35),Q(-1.23,-25.5),Q(-.23,-30.7),Q(1.16,-24.76),Q(0,-16.92),Q(0,-14.22),Q(4.3,-15.25),Q(0,-14.22)],p6=[],m6=[];function h6(e,t,n,r,i,a=!1){m6.push({x:e,z:t,l:e-n/2,r:e+n/2,t:t-r/2,b:t+r/2,h:i,thin:a})}function g6(e,t,n,r,i,a,o=0){let s=/Olivo|Cipres/.test(e);if(p6.push({key:`N_`+e,x:t,z:n,w:r,d:i,h:a,yaw:o,tree:s}),s)h6(t,n,.64,.65,a*.5,!0);else if(e===`CasaEsquina`){let e=Math.abs(Math.sin(o))>.5;for(let o of[-1,1])h6(t+(e?0:o*r*.395),n+(e?o*i*.395:0),e?r:r*.21,e?i*.21:i,a)}else if(e===`Mercado`)for(let e of[-1,1])for(let a of[-1,1])h6(t+r*.432*e,n+i*.432*a,.66,.66,2.4,!0);else h6(t,n,r-.19,i-.19,a)}t?function(e,t){let n=Math.PI;function r(t,n,r,i,a,o,s=0,c=0,l=!1){e.push({key:t,x:n,z:r,w:i,d:a,h:o,yaw:s,y:c,tree:l})}function a(e,n,i,a,o,s,c=0){if(r(e,n,i,a,o,s,c),t(n,i,a-.12,o-.12,s),e===`C06`||e===`C05`){let r=e===`C06`;t(n+a*(r?.375:.424),i,a*(r?.22:.127),o*.68,r?1.4:1.88,!0),t(n-a*.08,i+o*.369,a*.7,o*.13,.82,!0)}}function o(e,n,i,a,o,s=0,c=!1){r(e,n,i,a,a,o,s,0,!0),c||t(n,i,.58,.58,o*.52,!0)}for(let e of c)t(e.x,e.z,e.w,e.d,.49,!0);o(`Olive`,-13.84,12.76,4.72,4.79,.16,!0),o(`Cypress`,-5.3,16.75,1.56,6.06,0,!0),o(`Cypress`,-6.37,16.75,1.15,4.19,.47,!0),o(`Fig`,15.62,7.57,5.74,4.82,.9,!0),o(`Palm`,4.29,6.8,4.12,6.68,.22,!0),o(`Cypress`,-3.54,10.5,1.14,4.27,.64,!0),o(`Palm`,15.45,-16.79,4.96,7.7,.58,!0),o(`Palm`,16.65,-17.62,3.54,5.68,1.52,!0),o(`Fig`,-16.05,-32.3,5.18,4.72,-.44,!0),o(`Olive`,15.41,-32.4,3.8,4.18,1.34,!0),o(`Cypress`,-4.81,-36.64,1.52,6.5,.9,!0),o(`Cypress`,5.35,-37.4,1.35,5.6,.03,!0),o(`Cypress`,6.32,-37.19,1.69,7.23,1.4,!0),o(`Palm`,-16.5,18.3,5.22,7.5),o(`Cypress`,-8.98,1.2,1.57,6.27),o(`Cypress`,-10.14,1.08,1.35,5.15,.84),o(`Olive`,-15.15,-15.75,4.15,4.37),o(`Cypress`,3.31,-25,1.45,5.88),a(`C03`,-13.07,5.84,8.35,4.84,8.43),a(`C05`,-5.27,7.22,5.22,2.95,2.56),a(`E06`,-5.73,2.13,4.55,4.2,2.49),a(`T01`,-15.28,-2.61,4.44,4.85,8.46),a(`T03`,-5.44,-3.62,3.67,3.86,5.87),a(`T02`,15.27,-3.36,4.14,4.27,8.74),a(`C06`,10.22,1.46,5.34,5.5,2.98),a(`E06`,4.81,.58,4.11,4.52,2.28),r(`E03`,10.71,15.52,10.64,7.34,3.63,n,-.13);for(let e of[6.9,14.61])t(e,15.79,2.55,6.3,2.55);t(9.48,18.19,2.9,1.58,1.31),a(`C07`,-9,-18.72,9.52,5.39,5.6),a(`T14`,-14.6,-25.9,5.76,5.85,6.07),a(`T18`,-14.5,-37.04,5.15,5.17,11.56),a(`E06`,-7.5,-24.24,5.49,5,2.29),a(`E06`,-7.5,-30.8,5.49,5.64,2.29),a(`C05`,-7.99,-37.76,5.12,3,2.54),a(`C06`,4.71,-20.59,5.14,5.1,2.91),a(`T07`,13.79,-25.4,7.81,7.94,8.72),a(`T15`,13.99,-36.99,6.92,5.56,8.65),a(`C05`,5.31,-28.43,4.6,3.16,2.72);let{north:s,south:l,passage:u,halfSpan:d}=i;for(let e of[-1,1]){t(e*(18+u)/2,-10,18-u,l-s,.53,!0);for(let t of[-13,-11,-9,-7])r(`P03`,e*2.15,t,.39,2.015,.64);r(`P02`,e*2.15,-10,.54,.52,2.47,0,-1.23);for(let n of[s,l])t(e*2.16,n,.76,.72,4.5);for(let t of[-12,-8])r(`P09`,e*18.15,t,.65,4.02,3.6,n/2,-.68);r(`P06`,e*3.93,-6.985,1.99,2.05,.49,-n/2,-.482)}for(let e of[-13,-11,-9,-7])r(`P01`,0,e,d*2,2.025,.39,0,-.303);for(let e of[s,l])r(`P05`,0,e,5.18,.72,5.37);r(`P09`,0,-39.62,5.35,.49,5.68)}(p6,h6):(g6(`CasaPatio`,-14.84,10.3,6,6,2.35,T3/2),g6(`CasaEsquina`,-4.9,8.35,6.35,5.25,5.3),g6(`OlivoViejo`,-14.05,15.82,5.8,3.6,5.75),g6(`CipresAlto`,-7.55,11.75,1.3,1.3,6.35),g6(`CipresAlto`,-6.25,11.76,1,1,5.1),g6(`BloqueViviendas`,-10.1,22.72,15.6,6.78,7.63,T3),g6(`Barracks`,-13.14,-1.03,9.53,6.5,6.95),g6(`CasaPatio`,4.98,5.15,5.13,5.21,2.41,T3),g6(`CasaPezNueva`,12.15,5.36,6.8,5.55,5.6),g6(`Mercado`,6.27,16.45,5.6,5.6,3),g6(`Mercado`,13.28,16.45,5.6,5.6,3),g6(`OlivoViejo`,16.65,10.67,5.1,3.1,5),g6(`CasaEsquina`,15.18,-.25,5.46,4.35,4.8,T3/2),g6(`CasaPatio`,-5.62,-3.9,5.37,5.4,2.65),g6(`CasaEsquina`,4.64,-2.62,5.47,4.45,4.95),g6(`Synagogue`,12.58,-10.65,9.55,8.05,4.98),g6(`CipresAlto`,7.1,-10.97,1.37,1.37,6.1),g6(`CipresAlto`,7.1,-12.3,1.1,1.1,5.35),g6(`Fuente`,-3.52,-12.5,3.18,3.18,1.13),g6(`BloqueViviendas`,-10.55,-16.76,14.4,6.32,7.45),g6(`OlivoViejo`,-9.17,-10.23,6,3.2,5.45),g6(`CipresAlto`,-1.6,-15.88,1.7,1.7,7.9),g6(`CipresAlto`,1.31,-16.2,1.3,1.3,6.95),g6(`CasaPatio`,14,-17.4,5.9,5.87,2.76),g6(`CasaPatio`,-7,-24.24,5.7,5,2.58,T3/2),g6(`CasaPatio`,-7,-30.8,5.7,5.64,2.5,T3/2),g6(`Barracks`,-14.68,-26.91,6.42,9.24,6.05,T3/2),g6(`OlivoViejo`,-13.07,-34.27,5.7,4.7,5.11),g6(`CasaPezNueva`,-7.35,-38.12,6.68,4.11,5.8),g6(`CipresAlto`,-3.33,-31.32,1.21,1.2,5.73),g6(`CipresAlto`,-3.31,-30.02,1.13,1.1,5.19),g6(`CasaPezNueva`,4.92,-18.39,4.5,4.48,5.11,-T3/2),g6(`OlivoViejo`,9.93,-19.44,4.52,4.43,5.1),g6(`Synagogue`,4.86,-26.64,5.82,5.98,4.37,T3),g6(`CasaEsquina`,12.8,-26.61,6.51,6.47,5.97),g6(`BloqueViviendas`,13.37,-37.31,9.1,5.63,7.18),g6(`CipresAlto`,9.32,-33.15,1.42,1.45,6.34));for(let e of l6)h6(e.x,e.z,.62,.62,3.8);for(let e of c6)h6(e.x,e.z,.54,.54,1.17);for(let e of[-2.27,2.27])h6(e,-39.55,.86,1.01,5.26);var _6=t?[]:[Q(6.32,17.1),Q(13.22,17.1),Q(8.9,-5.7)];for(let e of _6)h6(e.x,e.z,3.68,1.05,1);p6.filter(e=>e.key===`N_Mercado`||e.key===`E03`||e.key===`N_CasaEsquina`);function v6(e,t=.35){if(Math.abs(e.x)>18-t||e.z<-40+t||e.z>20-t)return!1;for(let n of m6)if(e.x>n.l-t&&e.x<n.r+t&&e.z>n.t-t&&e.z<n.b+t)return!1;return!0}function y6(e,t,n,r=.35){let i=e.x,a=e.z;e.x+=t,v6(e,r)||(e.x=i),e.z+=n,v6(e,r)||(e.z=a)}function b6(e,t,n,r=0,i=0,a=!1){let o=1,s=1/(t||1e-10),c=1/(n||1e-10);t&&(o=Math.min(o,((t>0?18-r:-18+r)-e.x)*s)),n&&(o=Math.min(o,((n>0?20-r:-40+r)-e.z)*c));for(let l of m6){if(l.h<i||a&&l.thin)continue;let u=((t>=0?l.l-r:l.r+r)-e.x)*s;if(u>o)continue;let d=((n>=0?l.t-r:l.b+r)-e.z)*c;if(d>o)continue;let f=Math.max(u,d,0);f>=o||f<=Math.min(((t>=0?l.r+r:l.l-r)-e.x)*s,((n>=0?l.b+r:l.t-r)-e.z)*c)&&(o=f)}return Math.max(0,o)}var x6=(e,t)=>b6(e,t.x-e.x,t.z-e.z,0,1.3,!0)>.99999,S6=(e,t)=>b6(e,t.x-e.x,t.z-e.z,.3)>.99999,C6=[];for(let e of m6)for(let t of[e.l-.4,e.r+.4])for(let n of[e.t-.4,e.b+.4])v6({x:t,z:n},.37)&&C6.push(Q(t,n));var w6=C6.map(e=>C6.map((t,n)=>({j:n,cost:E3(e,t)})).filter(({j:t})=>S6(e,C6[t]))),T6=2.35,E6=e=>n6.some(t=>E3(t,e)<T6),eb={clear:x6,clearSight:x6,move:(e,t,n)=>y6(e,t,n,.285),next:function(e,t){if(S6(e,t))return t;let n=C6.length,r=C6.map(t=>S6(e,t)?E3(e,t):1/0),i=C6.map((e,t)=>t),a=new Uint8Array(n),o=e,s=1/0;for(let e=0;e<n;e++){let e=-1,c=s;for(let t=0;t<n;t++)!a[t]&&r[t]<c&&(e=t,c=r[t]);if(e<0)break;a[e]=1;let l=C6[e],u=c+E3(l,t);u<s&&S6(l,t)&&(o=C6[i[e]],s=u);for(let t of w6[e])c+t.cost<r[t.j]&&(r[t.j]=c+t.cost,i[t.j]=i[e])}return o},market:E6},tb=t?[l,u,...d]:[[Q(1,4),Q(1,12.4),Q(-5.4,12.65),Q(1,12.4),Q(1,.2),Q(-9.85,4),Q(-1,4.4)],[Q(6,-7.2),Q(-1,-7.7),Q(-1.25,1.2),Q(7.85,1.2),Q(8.52,-4.4),Q(.55,-6.5)],[Q(8.6,14.8),Q(5.1,14.8),Q(8.8,13.2)],[Q(13.1,-4.25),Q(9.4,-3.6),Q(11.6,-1.1)]];function nb(e,n){return t?n===0?e.x>5.6&&e.z>9.6:e.x>6.94&&e.z<-19.2&&e.z>-30.6:n===0?e.x>3.1&&e.z>11.8:e.x>7.72&&e.z<-.4&&e.z>-8.6}var rb=t?f:[[Q(-13.45,5.16),Q(-8.57,4.72),Q(-4.3,3.38),Q(-8.57,4.72)],[Q(14.55,12.75),Q(8.72,12.67),Q(5.76,9.96),Q(8.72,12.67)],[Q(-5.95,-11.4),Q(-5.65,-8.65),Q(-.71,-9.43),Q(4.46,-10),Q(4.8,-13.1),Q(4.46,-10),Q(-.71,-9.43),Q(-5.65,-8.65)]],$=e=>document.getElementById(e);function ib(e,t,n){var r;let i=new Set,a=$(`pad`),o=((r=a).classList.add(`move-stick`),r.innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><path d="M44 11L50 5L56 11M44 89L50 95L56 89M11 44L5 50L11 56M89 44L95 50L89 56"/></svg>
    <i id="thumb" aria-hidden="true"></i><small id="pace"></small>`,r.querySelector(`i`)),s=$(`flour`),c={yaw:Math.PI,height:1.75},l=new w3,u=L.follow,d=!1,f,p=0,m=0,h=0,g=0,_=!1,v=!1,y=0,b=0,x=!1,S=0,C=0,w=0,T=!1,E=()=>{y=b=0,o.style.transform=``},D=[],O=()=>{for(let e of D)e();i.clear(),E(),x=!1,R(),l.reset(),d=!!e.player.stealth&&d,e.player.stealth=d,s.classList.remove(`active`)};function k(e,n,r,i,a=i){let o=-1,s=0,c=0;D.push(()=>{let t=o;o=-1,t!==-1&&e.hasPointerCapture(t)&&e.releasePointerCapture(t)}),e.onpointerdown=i=>{t()&&o===-1&&(i.button===0||e===N&&i.button===2)&&(i.preventDefault(),o=i.pointerId,s=i.clientX,c=i.clientY,e.setPointerCapture(o),n(i),r(0,0,i))},e.onpointermove=e=>{o===e.pointerId&&t()&&r(e.clientX-s,e.clientY-c,e)},e.onpointerup=e=>{o===e.pointerId&&(o=-1,t()?i():a())},e.onpointercancel=e.onlostpointercapture=e=>{o===e.pointerId&&(o=-1,a())}}k(a,E,(e,t,n)=>{let r=a.getBoundingClientRect(),i=r.width*se,s=n.clientX-r.x-r.width*.5,c=n.clientY-r.y-r.height*.5,l=Math.hypot(s,c),u=function(e,t){return t<=0||e<=t*.09?0:Math.min(1,(e/t-.09)/.91)/e}(l,i),d=Math.max(l,i);y=s*u,b=-c*u,o.style.transform=`translate(`+s/d*i+`px,`+c/d*i+`px)`},E);let A=0,j=0,M=!1,N=$(`world`);N.oncontextmenu=e=>e.preventDefault();let P=(e,t)=>{C=e6(e*.013,-2,2),w=-t*.034};window.addEventListener(`pointermove`,e=>{e.pointerType===`mouse`&&(p=e.clientX,m=e.clientY,_=!0,f===`key`&&t()&&(v||=(h=p,g=m,!0),P(p-h,m-g)))}),k(N,e=>{A=j=0,(M=e.button===2)&&F(`mouse`)},(e,t,n)=>{let r=function(e,t,n,r){let i=n===`mouse`?.004*L.mouse/100:Math.PI*.98/Math.max(300,r)*L.touch/100;return{yaw:e*i*(L.invertX?1:-1),pitch:t*i*.67*(L.invertY?-1:1)}}(e-A,t-j,n.pointerType,N.clientHeight);A=e,j=t,M?f===`mouse`&&P(e,t):T||!r.yaw&&!r.pitch||(c.yaw+=r.yaw,c.height=e6(c.height+r.pitch*4.4,.12,4.2),l.manual())},()=>{M&&z(`mouse`),M=!1},()=>{f===`mouse`&&R(),M=!1});let ee=()=>{e.travel.grip||(e.player.stealth=d=!d)};function F(t){T||e.travel.grip||!e.flour||e.cooldown>0||(f=t,v=_,h=p,g=m,T=e.aiming=!0,S=e.time,C=w=0,s.classList.add(`active`))}function I(){if(T&&!e.travel.grip)return e.aim(c.yaw-C,e6(2+Math.min(1,e.time-S)*6.7+w,1.2,9))}function R(){f=void 0,T=e.aiming=!1,s.classList.remove(`active`)}let z=t=>{if(t!==f)return;let n=I();n&&e.launch(n),R()};k(s,()=>F(`pad`),(e,t)=>{f===`pad`&&P(e,t)},()=>z(`pad`),()=>{f===`pad`&&R()});function ne(e,n){let r=$(e);r.onpointerdown=e=>{t()&&e.button===0&&(e.preventDefault(),n())},r.onclick=e=>{t()&&e.detail===0&&n()}}ne(`jump`,()=>{x=!0}),ne(`oil`,()=>e.pour()),ne(`stealth`,ee);function ie(){u=L.follow,l.reset(e.player.yaw),$(`camera`).textContent=u?`Seguir`:`Libre`,$(`camera`).setAttribute(`aria-pressed`,String(u))}ie(),window.addEventListener(`tm-controls`,ie),window.addEventListener(`tm-screen`,()=>{ue||(d=!1)}),ne(`camera`,()=>{T||(te({...L,follow:!u}),ie())});let ae={Space:`jump`,KeyV:`camera`,KeyQ:`oil`,KeyL:`letter`,KeyE:`talk`};window.addEventListener(`keydown`,r=>{if(!t()||r.metaKey||r.altKey)return;let a=oe(r);if(r.ctrlKey&&!re(a))return;if((r.ctrlKey||r.code===`Space`)&&r.preventDefault(),a===`Escape`&&T&&!r.repeat){R();return}if(a===`Escape`||a===`KeyP`){r.repeat||n();return}let o=ae[a];(o||a.startsWith(`Arrow`))&&r.preventDefault(),r.repeat||(i.add(a),o&&!$(o).hidden&&$(o).click(),a===`KeyF`&&F(`key`),a===`KeyR`&&!T&&l.center(e.player.yaw))}),window.addEventListener(`keyup`,e=>{let n=oe(e);i.delete(n),t()&&n===`KeyF`&&z(`key`)}),window.addEventListener(`blur`,O);let ce=(e,t)=>Number(i.has(e)||i.has(t));return{view:c,read:function(){let t=y+ce(`KeyD`,`ArrowRight`)-ce(`KeyA`,`ArrowLeft`),n=b+ce(`KeyW`,`ArrowUp`)-ce(`KeyS`,`ArrowDown`);e.player.stealth=d||i.has(`KeyC`)||i.has(`ControlLeft`)||i.has(`ControlRight`);let r=Math.hypot(y,b)>=.92||i.has(`ShiftLeft`)||i.has(`ShiftRight`),a=u?l.steer(c.yaw,t,n,T):c.yaw,o=Math.cos(a),s=Math.sin(a),f={aimYaw:T?c.yaw-C:void 0,dx:n*s-t*o,dz:n*o+t*s,jump:x,fast:r,forward:n,strafe:t};return x=!1,f},spot:I,reset:O,track:function(t,n,r,i){if(!l.centering&&(!u||e.travel.grip))return;let a=e.player,o=Math.hypot(n.dx,n.dz)>.04,s=(a.x-r)/t,d=(a.z-i)/t,f=o&&e.travel.onStreet&&Math.hypot(s,d)<.08,p=l.centering;c.yaw=l.update(t,c.yaw,a.yaw,o,f?Math.atan2(n.dx,n.dz):void 0,T),!T&&!l.looking&&(c.height+=(1.75-c.height)*(1-Math.exp(-t*(p?12:4))))}}}var ab=[[0,`¡Tíquico, qué alegría verte!`],[2.67,`Necesitamos reunir los tres fragmentos de esta carta.`],[6.43,`Aquí tienes el primero.`],[8.17,`Oremos.`],[9.47,`Señor, guía sus pasos y fortalece su fe. Amén.`],[15.32,`Encontrarás a los otros dos creyentes en la Casa del Pez y junto a la fuente.`],[20.68,`Sigue la brújula. Tú eliges a quién visitar primero.`]],ob=24.86,sb=ab[3][0],cb=ab[5][0],lb=ab[6][0],ub=ab[2][0]-2.12,db=e=>e<ub+2.12?e-ub:2.12+(e-ub-2.12)*3.48/(sb-ub-2.12),fb=(e,t,n)=>e+(t-e)*n,pb=1.13;function mb(e,n,r,i,a,o=`tychicus`){let s=n6[0],c={x:s.x+1.08,z:s.z},l=n6[1],u=Math.atan2(l.x-c.x,l.z-c.z-pb),d=y3(i.guide,i.player,c);e.add(d.prop);let f=r.player,p=r.people[0],m=$(`welcome`),h=$(`welcomeLine`),g=$(`skipWelcome`),_=matchMedia(`(prefers-reduced-motion: reduce)`).matches,v=0,y=-1,b=!1,x=new q;function S(){b&&(b=!1,m.hidden=!0,d.restore(),d.prop.removeFromParent(),d.prop.geometry.dispose(),d.prop.material.dispose(),Object.assign(f,c,{z:c.z+pb,yaw:u,speed:0,state:`idle`}),Object.assign(p,{yaw:Math.PI*.5,speed:0,turnRate:0,state:`talk`,phase:void 0}),n.fov=54,n.updateProjectionMatrix(),a())}return g.onclick=S,window.addEventListener(`keydown`,e=>{b&&!e.repeat&&e.key===`Escape`&&(e.preventDefault(),S())}),{begin:function(){v=0,y=-1,b=!0,m.hidden=!1,g.focus({preventScroll:!0})},update:function(e,r){if(d.restore(),(v=r===void 0?v+e:Math.max(v,r))>=ob){S();return}let i=0;for(;i+1<ab.length&&v>=ab[i+1][0];)i++;i!==y&&(y=i,h.textContent=function(e,n){return t?[`Te doy la bienvenida a los jardines del río.`,`Cinco creyentes guardamos los fragmentos de un salmo.`,`Aquí tienes el primero.`,`Oremos.`,`Señor, guía nuestros pasos junto al agua y danos valor. Amén.`,`Busca a los otros cuatro creyentes. Tres están al otro lado del puente de piedra.`,`Sigue la brújula o elige tu propia ruta en el mapa.`][e]:n===`rhoda`&&e===0?`¡Qué alegría verte!`:ab[e][1]}(i,o),m.dataset.cue=v>=lb?`compass`:`story`,_||h.animate([{opacity:.4,translate:`0 4px`},{opacity:1,translate:`0 0`}],{duration:225}));let a=Math.min(1,v/2.7),s=a<.15?a*a/.255:a>.85?1-(1-a)**2/.255:(a-.075)/.85,l=f.x,g=f.z;f.x=fb(t6.x,c.x,s),f.z=fb(t6.z,c.z,s)+g3((v-cb-.47)/1.65)*pb;let b=g3((v-1.86)/1.07),C=g3((v-cb)/2.1);f.yaw=fb(fb(2.87,Math.PI*1.5,b),u,C),f.speed=Math.max(Math.hypot(f.x-l,f.z-g)/e,Math.sin(C*Math.PI)*.82,Math.sin(b*Math.PI)*.48);let w=g3(v/2.58)*Math.PI*.5;p.turnRate=(w-p.yaw)/e,p.yaw=w;let T=v>=sb&&v<cb;f.state=T?`pray`:`idle`,p.phase=T?(v-sb)/(cb-sb):void 0,p.state=T?`pray`:v<cb+.64?`talk`:`point`;let E=g3(_?(v-1.6)/1.1:v/2.6),D=_?0:g3((v-ub)/2.1)*(1-.9*g3((v-sb+.3)/2)),O=g3((v-cb-.28)/2.64),k=c.x+fb(1.33,-.18,E)-.34*D,A=fb(2.8,1.54,E)-.13*D,j=c.z+fb(5.28,2.65,E)-.3*D,M=Math.PI+O*(u-Math.PI),N=fb(j-f.z,4.4,O);n.position.set(fb(k,c.x,O)-Math.sin(M)*N,fb(A,3.3,O),f.z-Math.cos(M)*N),x.set(fb(c.x-.65,c.x+Math.sin(u),O),fb(1.12-.015*D,1.25,O),fb(c.z+.04,c.z+pb+Math.cos(u),O)),n.lookAt(x),n.fov=fb(fb(47,39,E),54,O),n.updateProjectionMatrix()},pose:function(){if(b&&v>=ub&&v<sb){let e=db(v);d.present(e),e>5.03&&d.prop.scale.multiplyScalar(1-g3((e-5.03)/.57))}},get navigating(){return b&&v>=lb}}}var hb=p6.filter(e=>[`N_CasaPatio`,`N_Mercado`,`C05`,`C06`,`E06`].includes(e.key)).map(e=>{let t=Math.round(Math.cos(e.yaw)),n=Math.round(Math.sin(e.yaw)),r=e.key===`C05`||e.key===`C06`||e.key===`E06`,i=e.key===`C05`?[.85,.79,.984,.997]:e.key===`C06`?[.75,.78,.774,.862]:[1,1,1,1],a=e.key===`N_Mercado`,o=n?e.d:e.w,s=n?e.w:e.d,c=o*i[0],l=s*i[1],u=e.x+(c-o)*.5,d=e.z+(l-s)*.5,f=(e,r)=>({x:u+t*c*e+n*l*r,z:d-n*c*e+t*l*r});return r?{...e,site:e,x:u,z:d,flat:r,market:a,c:t,s:n,w:c,d:l,worldWidth:c,worldDepth:l,local:f,top:e.h*i[3],terrace:e.h*i[2]}:{...e,site:e,flat:r,market:a,c:t,s:n,w:o,d:s,worldWidth:e.w,worldDepth:e.d,local:f,top:e.h*.97,terrace:e.h*(a?.88:.86)}}),gb=m6.filter(e=>!hb.some(t=>!t.market&&t.site.x===e.x&&t.site.z===e.z)),_b=.35;function vb(e,t,n,r=.5){return Math.abs(t-e.x)<=e.worldWidth*r&&Math.abs(n-e.z)<=e.worldDepth*r}var yb=hb.filter(e=>!e.market);function bb(e){let t=1/0;for(let n of yb)t=Math.min(t,Math.max(Math.abs(e.x-n.x)-n.worldWidth*.5,Math.abs(e.z-n.z)-n.worldDepth*.5));return t}function xb(e,t,n){if(e.flat){let r=Math.max(Math.abs(t),Math.abs(n));return e.terrace+(e.top-e.terrace)*e6((r-.437)/.036,0,1)}let r=e.market?.485:.021;if(!e.market&&n>r)return t>.316?e.terrace*e6((.324-n)/.303,0,1):n>.435?e.h*.49:t<-.435||t>.267?e.h*.44:e.h*.066;let i=Math.min(.49-Math.abs(t),.49+n,!e.market&&t>.302?1:r-n);return e.terrace+(e.top-e.terrace)*e6((.071-i)/.045,0,1)}function Sb(e,t,n=1/0){for(let r of hb)if(vb(r,e,t,.49)&&!(r.market&&n<r.terrace-.15))return xb(r,((e-r.x)*r.c-(t-r.z)*r.s)/r.w,((e-r.x)*r.s+(t-r.z)*r.c)/r.d);return 0}function Cb(e,t,n,r=_b){if(Math.abs(e)>18-r||t<-40+r||t>20-r)return!0;for(let i of gb)if(!(i.thin&&i.h===2.4&&n>2.45)&&e>i.l-r&&e<i.r+r&&t>i.t-r&&t<i.b+r)return!0;return!1}function wb(e,t,n,r,i=e.y){let a=(t,n,a,o)=>Cb(t,n,e.y)||Sb(t,n,i)>e.y+r?!1:Sb(t+a*.245,n+o*.245,i)<=e.y+Math.max(.57,r);t&&a(e.x+t,e.z,Math.sign(t),0)&&(e.x+=t),n&&a(e.x,e.z+n,0,Math.sign(n))&&(e.z+=n)}function Tb(e,t,n){let r=e.x,i=e.z,a=Sb(r,i,e.y);wb(e,t,n,.04),Math.abs(Sb(e.x,e.z,e.y)-a)>.045&&(e.x=r,e.z=i)}var Eb=hb.flatMap(e=>{function t(t,n,r,i,a){let o=e.c*r+e.s*i,s=-e.s*r+e.c*i,{x:c,z:l}=e.local(t,n),u=a*.5-.42,d=-s*c+o*l,f=o>0?-40:o<0?-20:-18,p=o>0?20:o<0?40:18;return{x:c,z:l,dx:o,dz:s,top:e.top,terrace:e.terrace,lo:Math.max(-u,f+.46-d),hi:Math.min(u,p-.46-d)}}let n=e.flat||e.market,r=n?.481:.02,i=(r-.481)/2;return[t(0,-.481,0,1,e.w*.962),t(-.481,i,1,0,e.d*(r+.481)),t(.481,i,-1,0,e.d*(r+.481)),t(n?0:-.09,r,0,-1,e.w*(n?.962:.78))]});function e8(e,t=0,n=0,r=e.y){let i=Math.hypot(t,n),a,o=1/0;for(let s of Eb){let{dx:c,dz:l,top:u,terrace:d}=s;if(u-r<1.78||u-r>3.04||s.lo>s.hi)continue;let f=(s.x-e.x)*c+(s.z-e.z)*l;if(f<.08||f>.91)continue;let p=i>.12?(t*c+n*l)/i:Math.sin(e.yaw)*c+Math.cos(e.yaw)*l;if(p<(i>.12?.23:-.12))continue;let m=(s.x-e.x)*l+(e.z-s.z)*c,h=e6(m,s.lo,s.hi);if(Math.abs(m-h)>.37)continue;let g=s.x-l*h,_=s.z+c*h;if(Cb(g-c*.41,_-l*.41,u-.86,.26))continue;let v=f+Math.abs(m-h)-p*.23;v>=o||(o=v,a={x:g,z:_,dx:c,dz:l,top:u,terrace:d,left:s.lo-h,right:s.hi-h})}return a}var t8=24,n8=class{grip;phase=0;floor=0;airborne=!1;takeoff=0;landingDrop=0;launched=!1;dropping=!1;#e=0;#t=0;#n=0;#r=!1;#i=0;#a=0;get elevated(){return this.grip?.onRoof??(this.airborne?this.takeoff:this.floor)>1.85}get onStreet(){return!this.grip&&!this.airborne&&this.floor===0}#o(e,t){this.launched=t>0,this.#e=Math.sqrt(48*t),this.#n=t?2*this.#e/t8:Math.sqrt(2*Math.max(.01,e.y-this.floor)/t8),this.#t=this.#a=this.#i=this.phase=0,this.takeoff=e.y,this.airborne=!0,this.#r=!t}update(e,t,n,r,i){this.landingDrop=0,this.launched=!1,this.#a=Math.max(0,this.#a-i),this.#i=r.jump?.18:Math.max(0,this.#i-i);let a=r.forward??-r.dz,o=r.strafe??r.dx;if(!this.grip&&this.#i&&(!this.airborne||this.#a)){let r=Math.hypot(t,n),i=r>.1?t/r:Math.sin(e.yaw),a=r>.1?n/r:Math.cos(e.yaw),o=e.x+i*1.52,s=e.z+a*1.52,c=yb.some(t=>!t.flat&&(vb(t,e.x,e.z)||vb(t,o,s)&&((o-t.x)*t.s+(s-t.z)*t.c)/t.d>.02));this.#o(e,this.elevated?1.05:c?1.46:.88)}if(!this.grip&&this.airborne&&!this.#r&&this.#e>-.5&&this.takeoff<1.05){let r=e8(e,t,n,this.takeoff);r&&e.y<r.top-1.34&&(this.grip=new S2(e,r,a),this.airborne=!1,this.#i=this.#e=this.#a=0)}if(this.grip){this.#i=0;let t=this.grip.update(e,a,r.jump&&!this.launched,i,o);this.phase=this.grip.phase*.59,t&&(this.grip=void 0,this.floor=Sb(e.x,e.z,e.y),t===`release`?(this.#o(e,0),this.dropping=!0,this.phase=.58):(this.phase=0,e.y=this.floor));return}let s=e.y;if(this.airborne){this.#t+=i,e.y+=this.#e*i-.5*t8*i*i,this.#e-=t8*i;let t=Math.min(1,this.#t/this.#n);this.phase=this.#r?.58+.34*t:Math.min(.92,t)}let c=Math.max(s,e.y);this.dropping||wb(e,t*i,n*i,this.airborne?.07:.24,c),this.floor=Sb(e.x,e.z,c),!this.airborne&&s-this.floor>.24&&(this.#o(e,0),this.#a=.13),(!this.airborne||this.#e<=0&&e.y<=this.floor+.001)&&(this.airborne&&(this.landingDrop=Math.max(.01,this.takeoff-this.floor)),e.y=this.floor,this.phase=this.#e=this.#t=this.#a=0,this.airborne=this.dropping=!1)}};function r8(e,t,n,r,i,a){if(t*a<=1||e<=0)return e*a;let o=(e+r)/(t+i),s=i*a<1?(e-n)/(t-i):1/0,c=Math.max(0,Math.min(e/t,o,s));return c+a*Math.max(0,e-c*t)}function i8(e,t,n,r){if(r<=0)return 0;let i=Math.max(e,-t);return i<=0?0:Math.min(4.05-6.5*(e>0?n:0),i*25.4,r*2.25)}function a8(e,t,n,r,i,a,o,s,c=.175){let l=s?4.1-3*o:0,u=Math.abs(r),d=Math.abs(i);if(l>0)for(let a of e){if(a.r-a.l<=1||a.b-a.t<=1)continue;let e=(r>=0?a.l-t:t-a.r)-c,o=(r>=0?a.r-t:t-a.l)+c,s=(i>=0?a.t-n:n-a.b)-c,f=(i>=0?a.b-n:n-a.t)+c,p=Math.min(l,i8(e,o,u,Math.min(-s,f))),m=Math.min(l,i8(s,f,d,Math.min(-e,o)));p>0&&e>0&&(u=Math.min(u,e/p)),m>0&&s>0&&(d=Math.min(d,s/m))}let f=Math.abs(r),p=Math.abs(i),m=l>0?Math.hypot(u,d):1;s&&(s.x=r>=0?u/m:-u/m,s.z=i>=0?d/m:-d/m);let h=u,g=d,_=4.15,v=a;for(let a of e){let e=o+1.78-a.h;if(e>1.7||t<a.l-v-1.6||t>a.r+v+1.6||n<a.t-v-1.6||n>a.b+v+1.6)continue;let s=(r>=0?a.l-t:t-a.r)-c,u=(r>=0?a.r-t:t-a.l)+c,d=(i>=0?a.t-n:n-a.b)-c,m=(i>=0?a.b-n:n-a.t)+c,y=Math.max(0,-u*_,-m*_,r8(s,h,d,m,g,_),r8(d,g,s,u,h,_));u<0&&(y=Math.max(y,Math.min(h*6.4-u*_,-u*6.2))),m<0&&(y=Math.max(y,Math.min(g*6.4-m*_,-m*6.2))),l>0&&a.r-a.l>1&&a.b-a.t>1&&(y=Math.max(y,Math.min(l,Math.max(i8(s,u,f,Math.min(-d,m)),i8(d,m,p,Math.min(-s,u)))))),v=Math.min(v,Math.max(y,e*3.32))}return v*m}var o8=m6.filter(e=>e.h>1.8&&!e.thin&&Math.max(e.r-e.l,e.b-e.t)>1.3),s8=hb.filter(e=>!e.market),c8=m6.filter(e=>s8.some(t=>t.site.x===e.x&&t.site.z===e.z)),l8=[...m6.filter(e=>e.h>=1.4&&!c8.includes(e)),...function(e,t,n){let r=1e3;return[{l:-1e3,r:-18,t:-1e3,b:r,h:r},{l:e,r,t:-1e3,b:r,h:r},{l:-18,r:e,t:-1e3,b:t,h:r},{l:-18,r:e,t:n,b:r,h:r}]}(18,-40,20)];for(let e of s8){let t=(t,n,r,i,a)=>{let o=e.local(t,n),s=e.local(r,i);l8.push({l:Math.min(o.x,s.x),r:Math.max(o.x,s.x),t:Math.min(o.z,s.z),b:Math.max(o.z,s.z),h:a})};if(e.flat)t(-.49,-.49,.49,.49,e.h);else{t(-.49,-.49,.49,.024,e.h);for(let n=0;n<6;n++){let r=e.terrace*(1-n/6);r>=1.4&&t(.27,.021+n*.0505,.49,.021+(n+1)*.0505,r)}}}var u8=p6.filter(e=>e.key===`N_CasaEsquina`).map(e=>{let t=Math.abs(Math.sin(e.yaw))>.5;return{x:e.x,z:e.z,w:e.w*(t?1:.58),d:e.d*(t?.58:1)}}),d8=e=>{let t=e6(e,0,1);return t*t*(3-2*t)};function f8(e){let t=e.x+18,n=18-e.x,r=e.z- -40,i=20-e.z;for(let a of o8){let o=Math.max(a.l-e.x,e.x-a.r,0),s=Math.max(a.t-e.z,e.z-a.b,0);if(!(o>4.4||s>4.4)){if(o>s){let r=o+s*1.6;e.x<a.l?n=Math.min(n,r):t=Math.min(t,r)}else if(s>0){let t=s+o*1.6;e.z<a.t?i=Math.min(i,t):r=Math.min(r,t)}}}let a=Math.min(t+n,r+i),o=Math.max(Math.min(t,n),Math.min(r,i));return Math.max(d8((4.05-a)/1.44),d8((1.96-o)/1.12))}function p8(e,t){return Math.max(Math.abs(e.x-t.x)-t.w*.5,Math.abs(e.z-t.z)-t.d*.5)}var m8={...a6,w:4.6,d:4};function h8(e,t,n,r){if(t.y<r)return!1;let i=t.x-e.x||1e-8,a=t.z-e.z||1e-8,o=Math.sign(i)*(.5*n.w+.33),s=Math.sign(a)*(.5*n.d+.33),c=Math.max(0,(n.x-o-e.x)/i,(n.z-s-e.z)/a),l=Math.min(1,(n.x+o-e.x)/i,(n.z+s-e.z)/a);return l>=c&&e.y+1.76+(t.y-e.y-1.76)*l>=r}function g8(e){let t,n=0,r=0,i=4.4,a=0,o=0,s=1,c=0;return(l,u,d)=>{let f=l.player,p=Math.sin(u.yaw),m=Math.cos(u.yaw),h=bb(f),g=h<=0,_=l.travel.elevated||!!f.grip,v=l!==t||Math.abs(n-f.x)+Math.abs(r-f.z)>2.4;t=l,n=f.x,r=f.z;let y=a8(l8,f.x,f.z,-p,-m,4.4,f.y),b=_||g?0:f8(f);if(!_&&!g)for(let e of u8)b=Math.max(b,d8((1.45-p8(f,e))/1.85));let x=(e,t,n)=>v?t:e+(t-e)*(1-Math.exp(-d*n));if(c=x(c,_||g?f.y:f.y*.45,14),a=x(a,b,b>a?9:5),h<6){let e=a8(c8,f.x,f.z,-p,-m,4.4,f.y,void 0,.01);y=Math.min(y,Math.max(e,4.4*d8(-h/1.48)))}let S=4.4-2.45*a;i=Math.min(y,x(i,Math.min(y,S),8.5));let C=1.55+c+u.height,w=C+(c+7.5-C)*a,T=c+1.76+d8((4.1-i)/3.45)*2.5;o=Math.max(T,x(o,Math.max(w,T),10));let E=e6(i/3.15,.48,1)*(1-a)+1.08*a;s=x(s,E,12),e.position.set(f.x-p*i,o,f.z-m*i),e.lookAt(f.x+p*s,1+s*.25+c,f.z+m*s)}}var _8=function(){if(window===parent||!new URLSearchParams(location.search).has(`historia`))return!1;try{return parent.location.origin===location.origin&&window.frameElement?.id===`chapter-frame`}catch{return!1}}(),v8=_8?parent:window;function y8(){_8?parent.location.reload():location.replace(new URL(`../`,location.href))}var b8=[0,1,2],x8=(e,t)=>!!(e&1<<t),S8=e=>(e&1)+(e>>1&1)+(e>>2&1);function C8(e,t,n){let r=4,i=1/0;for(let t of b8){if(x8(e,t))continue;let a=E3(n,n6[t]);a<i&&(r=t,i=a)}return r}var w8=[...n6,a6,o6],T8=`ABCDE`.slice(0,n6.length)+`ZP`;function E8(e,t,n,r){let a=t(Q(0,i.south)),o=n(Q(-18,0)),s=(i.south-i.north)*r,l=i.halfSpan*r;e.save(),e.fillStyle=`#73b9b3`,e.fillRect(a,o,s,36*r),e.fillStyle=`#499098`,e.fillRect(a+s*.22,o,s*.56,36*r),e.strokeStyle=`#90542d`,e.lineWidth=Math.max(1,r*.21),e.fillStyle=`#ffdda0`,e.fillRect(a,n(Q(0,0))-l,s,l*2);for(let t of[-l,l])e.strokeRect(a,n(Q(0,0))+t,s,.03*r);e.fillStyle=`#8c9b57`;for(let i of c)e.fillRect(t(i)-i.d*.5*r,n(i)-i.w*.5*r,i.d*r,i.w*r);e.restore()}function ex(e,n,r){return r<n6.length&&x8(e,r)?`done`:r===n?`focus`:r<n6.length?`pending`:t&&r===n6.length&&n===n6.length+1?`done`:`later`}function tx(e,t,n,r,i,a,o){let s=ex(a,o,i);if(s===`focus`&&cx(e,t,n,r*1.35,`#ffbc34`,`#81400c`,1),cx(e,t,n,r,{done:`#266148`,focus:`#632507`,pending:`#713b1a`,later:`#4e5654`}[s],`#fff3c9`,Math.max(.85,r*.13)),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold `+Math.ceil(r*1.36)+`px system-ui`,e.fillStyle=`#fff6d8`,e.fillText(T8[i],t,n),s===`done`){let i=t+r*.83,a=n-r*.82,o=Math.max(2.9,r*.49);cx(e,i,a,o,`#d7f8bd`,`#204736`,.9),e.beginPath(),e.moveTo(i-.52*o,a),e.lineTo(i-.11*o,a+.39*o),e.lineTo(i+.55*o,a-.4*o),e.lineWidth=Math.max(1.05,o*.32),e.strokeStyle=`#174532`,e.stroke()}}var nx=Math.PI,rx=[`N`,`NE`,`E`,`SE`,`S`,`SO`,`O`,`NO`],ix=(e,t)=>Math.atan2(e,-t),ax=e=>Math.atan2(Math.sin(e),Math.cos(e));function ox(e,t){let n=[Q(e.x,e.z)];if(!v6(e,.3))return n;for(let e=0;e<24;e++){let e=n[n.length-1],r=eb.next(e,t,`sentinel`);if(n.includes(r)||E3(e,r)<.001)break;if(n.push(r),r===t)return n}return n.slice(0,1)}function sx(e,t){let n=Math.min((e-16)/60,(t-10)/36);return{x:t=>e/2+(-10-t.z)*n,y:e=>t/2+e.x*n,scale:n}}function cx(e,t,n,r,i,a,o=1){e.beginPath(),e.arc(t,n,r,0,2*nx),e.fillStyle=i,e.fill(),e.lineWidth=o,e.strokeStyle=a,e.stroke()}function lx(e,n,r){let{x:i,y:a,scale:o}=sx(n,r),s=e.createRadialGradient(n*.48,r*.46,r*.13,n*.5,r*.5,n*.58);s.addColorStop(0,`#ffefc9`),s.addColorStop(.8,`#efd19a`),s.addColorStop(1,`#c38b4e`),e.fillStyle=s,e.fillRect(0,0,n,r),e.lineWidth=.6;for(let t=-40;t<=20;t+=5){e.strokeStyle=t%10?`#73411b27`:`#73411b54`;let o=i(Q(0,t)),s=a(Q(t,0));e.beginPath(),e.moveTo(o,0),e.lineTo(o,r),e.moveTo(0,s),e.lineTo(n,s),e.stroke()}t&&E8(e,i,a,o);for(let t of p6){if(t.key.startsWith(`P`))continue;let n=i(t),r=a(t),s=t.d*o,c=t.w*o;t.tree?cx(e,n,r,o*.86,`#90925b`,`#596034`,.5):t.key===`N_Fuente`?cx(e,n,r,s*.42,`#4e9f9e`,`#75532f`,.7):(e.fillStyle=t.key===`N_Mercado`||t.key===`E03`?`#ca7d48`:`#d6a165`,e.fillRect(n-s*.5,r-c*.5,s,c),e.lineWidth=.68,e.strokeStyle=`#976138`,e.strokeRect(n-s*.5,r-c*.5,s,c),e.fillStyle=`#ffedc5`,t.key===`N_CasaEsquina`?Math.abs(Math.cos(t.yaw))>.5?e.fillRect(n-s*.54,r-c*.16,s*1.08,c*.32):e.fillRect(n-s*.16,r-c*.54,s*.32,c*1.08):e.fillRect(n-s*.5+.5,r-c*.5+.5,s-1,1))}}function ux(e,n,r,i,a,o,s,c){let{x:l,y:u,scale:d}=sx(r,i),f=a.player,p=l(f),m=u(f);e.drawImage(n,0,0,r,i);let h=e6(d*2.7,5.7,8.5);if(c.length>1){e.beginPath(),e.moveTo(p,m);for(let t=1;t<c.length;t++)e.lineTo(l(c[t]),u(c[t]));e.strokeStyle=`#fff5d5`,e.lineWidth=2.9,e.stroke(),e.setLineDash([2.5,1.8]),e.strokeStyle=`#633951`,e.lineWidth=1.5,e.stroke(),e.setLineDash([])}for(let t of a.sentries)E3(f,t)>11||cx(e,l(t),u(t),h*.5,`#aa271c`,`#fff0ca`);for(let[n,a]of w8.entries()){if(!t&&n===n6.length)continue;let c=n===s?h*1.18:h,d=l(a),f=u(a);t&&n>=n6.length&&(f+=(n===n6.length?-1:1)*h*.76);let g=h+c+2;if(Math.hypot(d-p,f-m)<g){let e=f<m?-1:1;if(f=e6(m+e*g,c+2,i-c-2),Math.hypot(d-p,f-m)<g-.1){if(n>=n6.length)f=m-e*g;else{let e=(d<p?-1:1)*g;((d=p+e)<c+2||d>r-c-2)&&(d=p-e)}}}(f!==u(a)||d!==l(a))&&(e.beginPath(),e.moveTo(l(a),u(a)),e.lineTo(d,f),e.lineWidth=1,e.strokeStyle=`#6b3c18`,e.stroke()),tx(e,d,f,c,n,o,s)}e.save(),e.translate(p,m),e.rotate(nx-f.yaw),e.beginPath(),e.moveTo(h*1.24,0),e.lineTo(-h*.91,-h*.78),e.lineTo(-h*.54,0),e.lineTo(-h*.91,h*.78),e.closePath(),e.lineJoin=`round`,e.lineWidth=3.15,e.strokeStyle=`#042a48`,e.stroke(),e.lineWidth=1.45,e.strokeStyle=`white`,e.stroke(),e.fillStyle=`#008fdf`,e.fill(),e.restore()}function dx(e,t,n,r,i,a){e.clearRect(0,0,t,n);let o=t*.5,s=n*.665,c=n*.256,l=nx*.46,u=(o-c-12)/l;e.lineWidth=1,e.fillStyle=`#f6d893`,e.fillRect(0,s-.5,t,1),e.textAlign=`center`,e.textBaseline=`middle`,e.font=`bold `+Math.round(n*.33)+`px system-ui`;for(let r=0;r<48;r++){let a=o+ax(r*nx/24-i)*u;a<0||a>t||(e.fillStyle=r%6?`#ebd3a9aa`:`#fff0c1`,r%6==0&&a>10&&a<t-10&&e.fillText(rx[r/6],a,n*.22),e.fillRect(a-.54,s-(r%3?2:5),1.08,r%3?4:9))}e.fillStyle=`#fff2ca`,e.beginPath(),e.moveTo(o-4,n),e.lineTo(o,n-6),e.lineTo(o+4,n),e.fill();let d=o+e6(a,-l,l)*u;if(cx(e,d,s,c+1,`#edac3d`,`#673308`,1.25),cx(e,d,s,c-1,`#ffda79`,`#fff0ba`,.9),e.fillStyle=`#40200b`,e.font=`800 `+Math.round(c*1.37)+`px system-ui`,e.fillText(T8[r],d,s),Math.abs(a)>l){let t=Math.sign(a),n=d+(c+3)*t;e.beginPath(),e.moveTo(n,s-4),e.lineTo(n+4*t,s),e.lineTo(n,s+4),e.lineWidth=2.3,e.strokeStyle=`#ffcc65`,e.stroke()}}function fx(e,t){let n=document.getElementById(`goal`),r=document.getElementById(`nav`),i=document.getElementById(`letter`);n.parentElement.append(e),e.innerHTML=`<canvas aria-hidden="true"></canvas><span>Mapa<i>N ➜</i></span>`,e.setAttribute(`aria-label`,`Ampliar mapa`);let a=document.createElement(`canvas`);a.setAttribute(`aria-hidden`,`true`),n.prepend(a);let o=e.querySelector(`canvas`),s=document.createElement(`canvas`),c=o.getContext(`2d`),l=a.getContext(`2d`),u=s.getContext(`2d`),d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=-1,y=-1,b=(e,t,n)=>{let r=e6(devicePixelRatio,1,2);e.canvas.width=Math.round(t*r),e.canvas.height=Math.round(n*r),e.scale(r,r)};function x(){if(!o.clientWidth)return;let t=Math.max(e.getBoundingClientRect().right,i.getBoundingClientRect().right)+8,s=(r.clientWidth?r.getBoundingClientRect().left:innerWidth)-8,_=Math.min(e6(innerWidth*.33,175,366),Math.max(120,s-t));n.style.width=_+`px`,n.style.left=e6(innerWidth*.5,t+_/2,s-_/2)+`px`,d=o.clientWidth,f=o.clientHeight,p=a.clientWidth,m=a.clientHeight,b(u,d,f),b(c,d,f),b(l,p,m),lx(u,d,f),h=g=0}if(typeof ResizeObserver<`u`){let t=new ResizeObserver(x);for(let n of[e,i,r,document.body])t.observe(n)}window.addEventListener(`resize`,x);let S=new q,C=[],w=!1,T=1;return function(e,r,i){if(d||x(),!d)return;let a=performance.now(),o=t.player,u=w8[i];if((v!==i||y!==r)&&(v=i,y=r,g=_=h=0,C=[],n.classList.toggle(`map-suggestion`,i<n6.length)),a>=_&&(_=a+165,(!C.length||E3(o,C[0])>.001||w!==t.travel.onStreet)&&(C=t.travel.onStreet?ox(o,u):[Q(o.x,o.z)]),w=t.travel.onStreet),a>=h&&(h=a+65,ux(c,s,d,f,t,r,i,C)),a>=g){g=a+30,e.getWorldDirection(S);let{facing:t,relative:n}=function(e,t,n){let r=ix(t.x,t.z);return{facing:r,relative:ax(ix(n.x-e.x,n.z-e.z)-r)}}(o,S,C[1]??u);Math.abs(n)<nx-.05&&(T=n<0?-1:1),dx(l,p,m,i,t,E3(o,u)<1.55?0:T*Math.abs(n))}}}var px=(e,n,r)=>t?_(e,n,r,n6):C8(e,n,r),mx=n6.length,hx=[...r6,`Zaguán`,`Puerta`],gx=w8.map((e,t)=>t).filter(e=>t||e!==mx),_x=n6[2],vx=Q(0,-20.95),yx=[_x,vx,Q(-8.35,vx.z),Q(-8.35,-34.55),Q(-2.8,-34.55),o6],bx=[_x,vx,o6],xx=[_x,Q(0,-14.22),Q(4.3,-15.25),Q(8.5,-15.25),Q(8.5,-21.95),Q(12.8,-21.95),Q(12.8,-31.25),Q(8,-31.25),Q(8,-34.55),Q(2.8,-34.55),o6],Sx=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21V10a9 9 0 0 1 18 0v11M7 21V10a5 5 0 0 1 10 0v11M2 21H8M16 21H22M3 11H7M17 11H21"/></svg>`,Cx=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 5.5Q11 24 1.5 12Q11 0 22 18.5"/><circle cx="7" cy="12" r="1.1" fill="currentColor" stroke="none"/></svg>`,wx=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h12a2 2 0 0 1 0 4h-2M5 16V6a2 2 0 0 1 2-2M17 17V6a2 2 0 0 1 2-2M5 20a3 3 0 0 1-3-3v-1h11v1a2 2 0 1 0 4 0M5 20h10M9 9h5m-5 3h4"/></svg>`;function Tx(e,n,r,i){let a=e.getContext(`2d`);if(!a)return;let o=a,s=e.clientWidth,c=e.clientHeight;if(!s||!c)return;let l=e6(devicePixelRatio,1,2);e.width=Math.round(s*l),e.height=Math.round(c*l),o.scale(l,l);let u=e6(s*.029,9,22),d=Math.min((s-2*u)/60,(c-u)/36),f=d*60,p=d*2*18,m=(s-f)/2,h=(c-p)/2,g=e=>m+(20-e.z)*d,_=e=>c/2+e.x*d,v=`#fff2ca`,y=e6(d*1.52,8.5,20);o.lineJoin=o.lineCap=`round`;function b(e,t,n,r,i,a=``,s=1){o.fillStyle=i,o.fillRect(e,t,n,r),a&&(o.strokeStyle=a,o.lineWidth=s,o.strokeRect(e,t,n,r))}function x(e,t,n,r,i=``,a=1){o.beginPath(),o.arc(e,t,n,0,Math.PI*2),o.fillStyle=r,o.fill(),i&&(o.strokeStyle=i,o.lineWidth=a,o.stroke())}b(m,h,f,p,`#ffedc5`,`#804825`,3),o.save(),o.beginPath(),o.rect(m,h,f,p),o.clip();for(let e=0;e<3;e++)b(m+e*f/3,h,f/3,p,[`#f6deb1`,`#fbe9c6`,`#f2d3a2`][e]);t&&E8(o,g,_,d);for(let e of p6){if(e.key.startsWith(`P`))continue;let t=g(e),n=_(e),r=e.d*d,i=e.w*d;if(e.tree){let e=e6(Math.min(r,i)*.45,d*.46,d*1.35);x(t+e*.22,n+e*.33,e,`#51260e40`),x(t,n,e,`#637046`,`#515c2b`),x(t-e*.17,n-e*.17,e*.79,`#899253`),x(t-e*.32,n-e*.37,e*.39,`#b3af68`);continue}let a=e6(d*.11,.6,1.7);if(b(t-r*.5+d*.42,n-i*.5+d*.46,r,i,`#66330d37`),b(t-r*.5,n-i*.5,r,i,`#bd824a`,`#8d5832`,a),b(t-r*.5,n-i*.5,r*.92,i*.91,`#efc68b`,`#9d6633`,a),b(t-r*.41,n-i*.41,r*.74,i*.74,`#dfaf73`,`#b5814a`,a),b(t-r*.39,n-i*.39,r*.68,i*.68,`#edc48b`),e.key===`N_Fuente`)x(t,n,i*.4,`#388889`,v,a),x(t,n,i*.1,v);else if(e.key===`N_Mercado`||e.key===`E03`)for(let e=0;e<7;e++)b(t-r*.42,n-i*.42+i*.12*e,r*.8,i*.12,e%2?v:`#ac5435`);else if(e.key===`N_CasaEsquina`)Math.abs(Math.cos(e.yaw))>.5?b(t-r*.51,n-i*.18,r*1.02,i*.36,`#ffedc4`):b(t-r*.18,n-i*.51,r*.36,i*1.02,`#ffedc4`);else if(e.key===`N_CasaPatio`){o.save(),o.translate(t,n),o.rotate(-e.yaw);let s=Math.abs(Math.sin(e.yaw))>.5,c=s?r:i,l=s?i:r;b(-l*.44,-c*.43,l*.41,c*.75,`#bd8c57`),b(-l*.385,-c*.38,l*.35,c*.7,`#f8deb1`);for(let e=0;e<4;e++)b(-l*(.34-.085*e),c*.31,l*.074,c*.135,`#fff0c8`,`#ae814d`,a*.5);o.restore()}}for(let e of _6)b(g(e)-.45*d,_(e)-1.75*d,d,3.5*d,`#a27143`,`#82512c`);for(let e of l6)x(g(e),_(e),.34*d,`#855535`,v);o.setLineDash([2,4]),o.strokeStyle=`#97602c98`,o.lineWidth=1;for(let e of t?[]:[0,-19.9]){let t=g(Q(0,e));o.beginPath(),o.moveTo(t,h),o.lineTo(t,h+p),o.stroke()}o.setLineDash([]);let S=e6(d*.41,2,5.5);function C(e,t,n=[]){if(!(e.length<2)){o.beginPath();for(let[t,n]of e.entries())t===0?o.moveTo(g(n),_(n)):o.lineTo(g(n),_(n));o.strokeStyle=`#fff9e6d9`,o.lineWidth=S+2.2,o.stroke(),o.setLineDash(n.map(e=>e*S)),o.strokeStyle=t,o.lineWidth=S,o.stroke(),o.setLineDash([])}}t||(C(yx,`#265b9c`),C(bx,`#b04919`,[2.7,1.85]),C(xx,`#136c57`,[.35,1.72])),t&&C([a6,o6],`#583a5b`);let w=n.player;C(ox(w,w8[i]),`#6c425c`,[1.85,1.4]);for(let e of c6){let t=y*.75;x(g(e),_(e),t,`#fff4cf`,`#9d5d30`),x(g(e),_(e)+t*.14,t*.53,`#a34c29`),b(g(e)-t*.3,_(e)-t*.49,t*.6,t*.46,`#a34c29`),b(g(e)-t*.45,_(e)-t*.61,t*.9,t*.18,`#73361c`)}o.restore();let T=g(w),E=_(w);for(let e of gx){let t=w8[e],n=g(t),a=_(t),s=a;Math.hypot(n-T,a-E)<y*2.28&&(s+=y*(E<=a+.5?2.5:-2.5),b(n-1,a,2,s-a,`#59351f`)),tx(o,n,s,y,e,r,i)}o.save(),o.translate(T,E),o.rotate(Math.PI-w.yaw);let D=y*1.12;o.beginPath(),o.moveTo(D,0),o.lineTo(-D*.8,-D*.71),o.lineTo(-D*.43,0),o.lineTo(-D*.8,D*.71),o.closePath(),o.lineWidth=4,o.strokeStyle=`#142d39`,o.stroke(),o.lineWidth=2,o.strokeStyle=`#fffada`,o.stroke(),o.fillStyle=`#1294ca`,o.fill(),o.restore()}function Ex(e,n,r,i,a=`tychicus`){let o=document.createElement(`button`);o.id=`mapToggle`,o.type=`button`,o.title=`Ver mapa · M`,o.setAttribute(`aria-controls`,`districtMap`),o.setAttribute(`aria-expanded`,`false`);let s=fx(o,n),c=document.createElement(`section`);c.id=`districtMap`,c.hidden=!0,c.setAttribute(`role`,`dialog`),c.setAttribute(`aria-modal`,`true`),c.setAttribute(`aria-labelledby`,`districtMapTitle`),c.innerHTML=`
    <div class="map-frame">
      <figure>
        <div class="map-compass"><span><i>➤</i> ${f3[a]}</span><strong id="map-zone"></strong><span>N ➜</span></div>
        <canvas aria-label="El norte está a la derecha. La flecha azul representa a ${f3[a]}. La marca dorada indica el destino sugerido."></canvas>
        <figcaption><b>A la puerta</b><span>Azoteas</span><span>Calle</span><span>Patios</span></figcaption>
      </figure>
      <div class="map-notes">
        <header><h2 id="districtMapTitle">Mapa del barrio</h2><button id="mapClose" type="button" aria-label="Cerrar mapa">×</button></header>
        <ul>${gx.map(e=>`<li><b>`+T8[e]+`</b>`+hx[e]+`<span></span></li>`).join(``)}</ul>
        <p id="map-task"></p>
        <p class="map-clue">Dicen que las ánforas cantan al sentir la harina.</p>
      </div>
    </div>`,e.append(c);let l=e=>c.querySelector(e),u=l(`canvas`);t&&(l(`figcaption`).textContent=`Cruza el puente de piedra para llegar a la orilla norte.`,l(`.map-clue`).textContent=`Lanza harina a las ánforas para distraer a la patrulla.`);let d=l(`#mapClose`),f=c.querySelectorAll(`li`),p=0,m=px(0,!1,n.player);function h(){c.hidden||Tx(u,n,p,m)}function g(){r()&&c.hidden&&(i(),c.hidden=!1,o.setAttribute(`aria-expanded`,`true`),f.forEach((e,t)=>{let r=gx[t],i=ex(p,m,r);e.dataset.status=i,i===`focus`?e.setAttribute(`aria-current`,`true`):e.removeAttribute(`aria-current`),e.querySelector(`span`).textContent=i===`done`?r<mx?`✓ Recibido`:`✓ Repasado`:i===`later`?`Después`:Math.round(E3(n.player,w8[r]))+` m`}),l(`#map-zone`).textContent=i6(n.player),l(`#map-task`).textContent=m<mx?`Elige el orden. La marca dorada sugiere a quién visitar.`:t?m===mx?`Repasa ocho palabras en el zaguán.`:`Abre la puerta y completa las dos últimas palabras.`:`Lleva los tres fragmentos a la puerta y recita el pasaje completo.`,h(),d.focus({preventScroll:!0}))}function _(){c.hidden||(c.hidden=!0,o.setAttribute(`aria-expanded`,`false`),i(),o.focus({preventScroll:!0}))}o.onclick=g,d.onclick=_,c.onclick=e=>{e.target===c&&_()},window.addEventListener(`keydown`,e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;let t=oe(e)===`KeyM`;c.hidden?t&&!e.repeat&&r()&&(e.preventDefault(),g()):(t||e.code===`Escape`||e.key===`Tab`)&&(e.preventDefault(),e.stopImmediatePropagation(),!e.repeat&&e.key!==`Tab`&&_())},!0),window.addEventListener(`resize`,h),typeof ResizeObserver<`u`&&new ResizeObserver(h).observe(u);let v=document.getElementById(`marks`),y=document.createElement(`div`);y.id=`map-destination`,y.hidden=!0,y.setAttribute(`aria-hidden`,`true`),v.append(y);let b=document.getElementById(`goal`),x=document.getElementById(`alert`),S=new q,C=-1;return{update:function(e,r,i,a=px(r,i,n.player)){if(p=r,m=a,!c.hidden)return;s(e,p,m);let o=t&&m===mx,l=o?a6:o6,u=o?3.5:4.7;S.set(l.x,u+.1*Math.sin(n.time*2.5),l.z).project(e);let d=E3(n.player,l),f=e6(.5+S.x*.5,.1,.9)*innerWidth,h=e6((.5-S.y*.5)*le.height,t?26:Math.max(92,.086*innerHeight+62),le.height*.7),g=h<90;b.classList.toggle(`map-ahead`,g&&m>=mx&&Math.abs(S.x)<.12&&S.z>0&&S.z<1),S.z<=0||S.z>=1||Math.abs(S.x)>.96||!x.hidden||g||S.x<-.39&&h<innerHeight*.42||d<1.6||m<mx&&d>23?y.hidden||=!0:(C!==m&&(y.innerHTML=(t?o?wx:Sx:Cx)+(m<mx?``:`<span>`+hx[m]+`</span>`),y.classList.toggle(`map-landmark`,m<mx),C=m),y.hidden=!1,y.style.transform=`translate3d(`+f+`px,`+h+`px,0) translate(-50%,-50%)`)},close:_,get open(){return!c.hidden}}}var e5=`tm.es.patios.v1`,t5=e=>e?e5+`.preview`:e5;function n5(e=!1){try{let t=localStorage.getItem(t5(e));if(!t||t===`entry`)return;if(/^[1-4]$/.test(t)){let e=Number(t);return{mask:(1<<Math.min(3,e))-1,stop:Math.min(3,e)}}let{v:n,mask:r,stop:i}=JSON.parse(t);return n!==2||!Number.isInteger(r)||r<0||r>7||!Number.isInteger(i)||i<0||i>4||(i===4?r!==7:i===0?r!==0:!(r&1<<i-1))?void 0:{mask:r,stop:Math.min(3,i)}}catch{}}function r5(e,t=!1){try{localStorage.setItem(t5(t),JSON.stringify({v:2,mask:e.mask,stop:e.stop}))}catch{}}function i5(e=!1){try{localStorage.removeItem(t5(e))}catch{}}var a5=1.94,o5=1.45,s5=e=>Math.max(0,Math.min(1,e*6,(9-e)/1.5)),c5=(e,t)=>t<e.north?-1:+(t>e.south);function l5(e,t){let n=s5(t.age??1);if(!n)return!1;let r=Math.max(.25,.81*n),i=(t.x-e.x)/a5,a=(t.z-e.z)/o5;if(i*i+a*a>r*r)return!1;if((t.y??0)>2.4){let n=a4(t.x,t.z);if(n!==a4(e.x,e.z))return!1;if(n){if(c5(n,e.z)!==c5(n,t.z))return!1;let o=a/Math.cos(i4(n,t.z));return i*i+o*o<=r*r}}return!0}var u5=.7;function d5(e,t){return e<(t.airborne&&t.elevated&&t.floor===0?2.4:1.6)}function f5(e,t,n,r,i,a){let o=(e,n)=>{let r=1/0;for(let i of t)r=Math.min(r,(e-i.x)**2+(n-i.z)**2);return r},s=e.x,c=e.z,l=o(s,c);if(l>=.7**2)return;let u=5.8*i,d={...e},f=Math.atan2(e.z-r,e.x-n);for(let t=0;t<16;t++){let i=f+t*Math.PI/8;if(d.x=n,d.z=r,a(d,Math.cos(i)*u,Math.sin(i)*u),(d.x-n)**2+(d.z-r)**2>u*u+1e-8)continue;let s=o(d.x,d.z);s>l+1e-8&&(e.x=d.x,e.z=d.z,l=s)}if(l<.7**2)return;let p=e.x-s,m=e.z-c,h=0,g=1;for(let t=0;t<7;t++){let t=(h+g)*.5;d.x=n,d.z=r,a(d,s-n+t*p,c-r+t*m),(d.x-n)**2+(d.z-r)**2>u*u+1e-8||o(d.x,d.z)<.7**2?h=t:(g=t,e.x=d.x,e.z=d.z)}}function p5(e,t,n,r,i,a,o=u5,s=!0){let c=e.x-t.x,l=e.z-t.z,u=c*c+l*l;if(u>=o*o-1e-10)return;let d=Math.sqrt(u),f=e.x-n,p=e.z-r,m=Math.hypot(f,p),h=d>1e-6?c/d:m>1e-6?-f/m:1,g=d>1e-6?l/d:m>1e-6?-p/m:0,_=-(f*h+p*g);if(_>1e-4&&d>o*.65){let e=p*h-f*g,t=(e<-1e-6?-1:1)*Math.max(0,_*(s?.8:Math.abs(e)<1e-6?.12:0)-Math.abs(e))/o,n=1/Math.sqrt(1+t*t),r=(h-g*t)*n;g=(g+h*t)*n,h=r}let v=(n-t.x)**2+(r-t.z)**2;if(v<(o-.1)**2){let s=t.x+h*o-n,c=t.z+g*o-r,l=Math.min(1,Math.max(m,i*3.8)/(Math.hypot(s,c)||1));a(e,s*l-f,c*l-p)}else{let t=h*o-c,n=g*o-l,r=Math.min(1,(m+i*3.8)/(Math.hypot(t,n)||1));a(e,t*r,n*r)}let y=(e.x-t.x)**2+(e.z-t.z)**2;y<o*o-1e-7&&v>y+1e-7&&(e.x=n,e.z=r)}var m5=Object.freeze({sight:12,fov:115*Math.PI/180,alert:9,pursuit:6,catchDistance:1.4,suspicionSeconds:2,holdSeconds:3,showZero:.45,turnSeconds:1.2,escapeWindow:1.8,signalRange:12,flankWidth:1.35,coverStep:2.4,gateReaction:3,gateSpeed:2.4,inspectSpeed:1,chaseSpeed:3.6,firstStride:.22,loseSight:2.5,searchSeconds:7,calm:3,quietStep:3.2,walkStep:4.7,runStep:5.5,heavyDrop:1.4,dropSound:8,listenSeconds:3,listenPause:.35,listenCooldown:4});function h5(e){if(!(e>m5.sight))return e>=m5.alert?`far`:e>m5.pursuit?`middle`:`near`}function g5(e,t,n){return n>=m5.heavyDrop?m5.dropSound:n>0?m5.runStep:e<=.085?0:t?m5.quietStep:e>2.3?m5.runStep:m5.walkStep}var _5={sentinel:{range:m5.sight,fov:m5.fov,turn:260,acceleration:7},pharisee:{range:9,fov:2*Math.PI,interval:.35,turn:240,acceleration:6}},{calm:v5,loseSight:y5,firstStride:b5,listenSeconds:x5,listenPause:S5,listenCooldown:C5,holdSeconds:w5,showZero:T5,turnSeconds:E5,escapeWindow:e7,catchDistance:t7}=m5,n7=2.8,r7=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z),i7=(e,t)=>Math.atan2(t.x-e.x,t.z-e.z),a7=(e,t)=>{e.x=t.x,e.z=t.z},o7=1e-6,s7=class{gestures=new u2;kind;range;fov;#e;#t;#n={x:0,z:0};#r={x:0,z:0};#i={x:0,z:0};#a=[];#o=0;#s=0;#c=0;#l=0;#u=!1;#d=!1;#f;#p=0;#m=0;#h=0;#g=0;#_=0;#v=0;#y=0;#b=0;#x=0;#S=!1;#C=!1;#w=!1;#T=new WeakSet;#E=0;#D=!1;#O=0;#k=!1;#A=1.52;x=0;z=0;yaw=0;turnRate=0;speed=0;state=`patrol`;sees=!1;hiddenTime=0;constructor(e,t,n){if(!t.length)throw RangeError(`Patrol needs a starting post`);this.kind=e,this.range=_5[e].range,this.fov=_5[e].fov,this.#t=n,this.#e=t,this.reset()}get chasing(){return this.state===`chase`}gateOrigin(){let e=Math.max(this.#b,this.#_);this.state===`slipped`&&(e=Math.max(e,this.#s)),this.state===`investigate`&&(e=Math.max(e,Math.min(2,this.#s)));for(let t of this.#a)r7(this,t)<=3.2&&this.#t.clear(this,t)&&(e=Math.max(e,t.life+5));return{x:this.x,z:this.z,yaw:this.yaw,wait:e,delay:this.state===`slipped`?`slipped`:this.#b>0?`blinded`:`search`}}beginGate(e){this.#M(),a7(this,e),this.yaw=e.yaw,this.turnRate=0,this.#j(e.delay,e.wait)}approachGate(e,t,n){let r=this.x,i=this.z,a=this.yaw;return this.#s-=e,this.#l-=e,n>=0&&(n<m5.gateReaction?(this.state!==`search`&&this.#j(`search`),this.#I(i7(this,t),e)):r7(this,t)<=t7&&this.#N(t)?(this.#j(`caught`),this.sees=!1):(this.chasing||this.#j(`chase`),this.sees=this.inSight(t),this.#L(t,m5.gateSpeed,e))),this.speed=Math.hypot(this.x-r,this.z-i)/e,this.turnRate=(this.yaw-a)/e,this.gestures.update(this,e),this.state===`caught`}get onGateDuty(){return this.#D}get availableForDuty(){return this.canSee&&(this.state===`patrol`||this.state===`pause`||this.state===`support`)}returnToGate(e,t=!1){let n=this.state===`patrol`,r=0;for(let t=1;t<this.#e.length;t++)r7(this.#e[t],e)<r7(this.#e[r],e)&&(r=t);this.#A=n&&r===this.#o?1.1:1.52,(!n||t)&&this.#M(),this.#O=t?.76:0,this.#D=!0,this.#o!==r&&(this.#l=this.#E=0),this.#o=r}get slipProgress(){return this.state===`slipped`?Math.max(0,Math.min(1,1-this.#s/n7)):0}get listening(){return this.state===`listen`}get across(){return this.#d&&this.sees}get band(){return this.sees?this.#f:void 0}get suspicious(){return this.listening||this.state===`support`||this.kind===`sentinel`&&this.sees&&this.state===`search`}get report(){if(this.kind===`sentinel`&&this.sees&&!this.#m&&(this.chasing||this.state===`search`&&this.#p>=m5.suspicionSeconds-o7))return this.#n}get stillCount(){return this.#m>0?Math.ceil(this.#m-o7):this.#_>=e7-T5?0:null}get level(){switch(this.state){case`chase`:case`caught`:case`asking`:return`alert`;case`listen`:case`support`:case`investigate`:case`scan`:case`search`:case`approach`:return`suspicion`;default:return`patrol`}}get canSee(){return this.kind===`pharisee`?!this.#w&&this.#x<=0&&(this.state===`patrol`||this.state===`pause`||this.state===`approach`):this.state!==`slipped`&&this.state!==`blinded`&&this.state!==`caught`&&!this.#C&&this.#_<=0}reset(){this.gestures.reset();let e=this.#e[0];this.#o=+(this.#e.length>1&&!e.watch),a7(this,e),this.yaw=e.watch?.yaw??i7(this,this.#e[this.#o]),this.turnRate=0,this.#a.length=0,this.#T=new WeakSet,this.#b=this.#x=0,this.#h=0,this.#w=!1,this.#M()}#j(e,t=0){this.#k=!1,this.state=e,this.#s=t,this.#l=0,this.#y=this.yaw}#M(){this.#D=!1,this.#O=0,this.#E=0,this.#p=this.#m=this.#_=0,this.#S=this.#C=this.sees=!1,this.#u=!1,this.#f=void 0,this.#v=this.hiddenTime=this.#c=this.speed=0,this.#j(`patrol`)}inSight(e){let t=e.x-this.x,n=e.z-this.z,r=Math.hypot(t,n);return r>this.range||this.kind===`sentinel`&&t*Math.sin(this.yaw)+n*Math.cos(this.yaw)<r*Math.cos(this.fov*.5)?!1:this.#N(e)}#N(e){return this.#t.clearSight?.(this,e,this.kind)??this.#t.clear(this,e)}#P(e){this.#D=!1;let t=i7(this,e)-this.yaw;this.#g=Math.atan2(Math.sin(t),Math.cos(t)),this.#h=x5+C5,this.#j(`listen`,x5)}#F(e){if(this.#s<=o7){this.#M();return}let t=x5-this.#s;if(t<S5)return;if(t<.77){let n=.31*Math.sin((t-S5)*4.1);this.#I(this.#y-Math.sign(this.#g)*n,e);return}let n=t<1.48?-.63:t<2.3?.63:0;this.#I(this.#y+this.#g+Math.sign(this.#g)*n,e)}#I(e,t){let n=_5[this.kind].turn*Math.PI/180,r=Math.atan2(Math.sin(e-this.yaw),Math.cos(e-this.yaw)),i=this.level!==`patrol`,a=this.kind===`pharisee`?n*(i?.85:.65):i?n:n*.74,o=Math.max(-a,Math.min(a,r*(i?16:12))),s=(this.turnRate+(o-this.turnRate)*(1-Math.exp(-(i?24:19)*t)))*t;this.yaw+=s*r>=0&&Math.abs(s)>=Math.abs(r)?r:s}#L(e,t,n,r=.6){if(r7(this,e)<=r&&this.#t.clear(this,e))return!0;(this.#l<=0||r7(this,this.#r)<.06)&&(a7(this.#r,this.#t.next(this,e,this.kind)),this.#l=.25);let i=r7(this,this.#r);if(i<o7)return this.kind===`sentinel`&&this.#I(i7(this,e),n),!1;let a=i7(this,this.#r),o=a;if(this.kind===`sentinel`&&this.sees&&r7(this.#r,e)>r){let t=i7(this,e),n=Math.atan2(Math.sin(a-t),Math.cos(a-t)),r=this.fov*.35,i=n-Math.max(-r,Math.min(r,n));o=a-Math.max(-.62,Math.min(.62,i))}this.#I(o,n);let s=Math.max(0,Math.cos(this.yaw-a)),c=(this.speed+_5[this.kind].acceleration*n)*n,l=this.kind===`sentinel`?Math.min(i,t*n*s,c):Math.min(i,t*n,c,n*(.12+Math.sqrt(4*Math.max(0,i-r))))*Math.max(0,(s-.86)/.14);return this.#t.move(this,(this.#r.x-this.x)*l/i,(this.#r.z-this.z)*l/i,this.kind),!1}#R(e){let t=this.#e[this.#o];if(this.#D){if(!this.#L(t,this.#A,e,.16))return;if(this.#D=!1,this.#E=0,!t.watch){this.#o=(this.#o+1)%this.#e.length,this.#j(`pause`,2.4),this.#k=!0;return}}if(t.watch){if(!this.#L(t,1.1,e,.16))return;this.#E+=e,this.#I(t.watch.yaw+.23*Math.sin(this.#E*1.9),e),this.#E>=t.watch.seconds&&(this.#o=(this.#o+1)%this.#e.length,this.#E=this.#l=0)}else this.#e.length===1&&r7(this,t)<.6||(this.state===`pause`?(this.#k&&this.#I(-1.16+.42*Math.sin(this.#s*2.5),e),this.#t.lookAcross&&this.#s>1.75&&this.#e[(this.#o+this.#e.length-1)%this.#e.length].x<4.5&&this.#I(-Math.PI/2,e),this.#s<=0&&this.#j(`patrol`)):this.#L(t,this.kind===`sentinel`?1.1:1.5,e)&&(this.#o=(this.#o+1)%this.#e.length,this.#j(`pause`,this.kind===`pharisee`?.68:2.1)))}investigateNoise(e){this.kind!==`sentinel`||!this.canSee||r7(this,e)>18||(this.#M(),a7(this.#n,e),this.#j(`investigate`,4.7))}flour(e){this.kind===`sentinel`&&(this.#a.push({x:e.x,z:e.z,life:4,sample:.4}),this.state!==`caught`&&this.state!==`slipped`&&!this.#b&&r7(this,e)<=11&&(this.#M(),a7(this.#n,e),this.#j(`investigate`,5)),this.#z(e))}#z(e){r7(this,e)>3.2||!this.#t.clear(this,e)||this.state===`caught`||(this.#b=5,this.state!==`slipped`&&this.state!==`blinded`&&(this.#M(),this.#j(`blinded`)))}oil(e){this.kind===`sentinel`&&this.state!==`caught`&&!this.#T.has(e)&&l5(this,e)&&this.#t.clear(this,e)&&(this.#T.add(e),this.state!==`slipped`&&(this.#M(),this.#j(`slipped`,n7)))}#B(e){this.#b=Math.max(0,this.#b-e);for(let t=this.#a.length-1;t>=0;t--){let n=this.#a[t];n.life-=e,n.sample-=e,n.life<o7?this.#a.splice(t,1):n.sample<o7&&(this.#z(n),n.sample+=.4)}if(this.state===`slipped`||this.state===`caught`){if(this.#s>o7)return!0;this.#M(),this.#b>0&&this.#j(`blinded`)}if(this.state===`blinded`){if(this.#b>o7)return!0;this.#M()}return!1}#V(e,t){if(this.#m||(this.#m=w5,a7(this.#n,t)),this.#I(i7(this,t),e),this.#m-=e,this.#m>o7)return;this.#M(),this.#_=e7;let n;for(let e=0;e<this.#e.length;e++){let t=(this.#o+e)%this.#e.length,r=this.#e[t],i=this.#t.next(this,r,this.kind);if(r7(this,i)>.6&&Math.cos(i7(this,i)-this.yaw)<=.15){if(n??=t,r.watch&&r7(this,r)<4&&Math.cos(r.watch.yaw-this.yaw)>.5)continue;this.#o=t;return}}this.#o=n??this.#o}#H(e,t,n,r,i,a,o,s){if(this.#h=Math.max(0,this.#h-e),!this.#B(e)){if(this.#O>0){if(this.#O-=e,i||r7(this,t)>m5.catchDistance+1){this.#R(e);return}this.#O=0}if(this.#C)this.#s<=0&&this.#M();else if(this.#_>0){if(this.#_=Math.max(0,this.#_-e),this.#_+e>e7-E5){let e=Math.min(1,(e7-this.#_)/E5);this.yaw=this.#y+Math.PI*e*e*(3-2*e)}else this.#R(e)}else{if(this.#d=!i&&!!this.#t.lookAcross?.(this,t),this.#d)this.sees=!0;else if(i)this.sees=!1,this.chasing&&this.#j(`search`,v5),this.state===`search`&&(this.#s=Math.min(this.#s,v5));else if(this.#t.market?.(t)){if(this.sees=!1,this.state===`search`||this.chasing){this.#M(),this.#C=!0,this.#j(`search`,3);return}}else if(this.sees=this.inSight(t),!this.sees&&(this.state===`patrol`||this.state===`pause`||this.state===`support`)&&(this.#h<=o7||o>0)){let e=g5(r?0:a,n,o);e>0&&r7(this,t)<=e+o7&&this.#N(t)&&this.#P(t)}if(this.sees){this.#D=!1,this.hiddenTime=this.#v=0;let i=h5(r7(this,t)),a=this.#f=this.#d&&i===`near`?`middle`:i,o=this.#u&&!n;if((a!==`far`||this.#m>0)&&(this.#p=m5.suspicionSeconds),this.#u=n,!this.#d&&(a===`near`||a===`middle`&&o||this.chasing&&!(n&&a===`far`)))this.#m=0,a7(this.#n,t),this.chasing||this.#j(`chase`,b5);else{if(this.state!==`search`&&this.#j(`search`),this.#s=m5.searchSeconds,a===`far`&&n&&r&&(!this.#m||r7(this.#n,t)<=.05)){this.#V(e,t);return}this.#m=0,a7(this.#n,t),this.#p<m5.suspicionSeconds-o7?(this.#p+=e,this.#I(i7(this,t),e)):(this.#L(s?.post??this.#n,m5.inspectSpeed,e),a===`far`&&r7(this,t)<m5.alert&&(this.#f=`middle`));return}}else if(this.listening){this.#F(e);return}else if(this.state===`patrol`||this.state===`pause`||this.state===`support`){if(s&&!this.#D&&(!i||s.landing)&&!this.#t.market?.(t)){this.state!==`support`&&(this.#j(`support`),a7(this.#i,s.post),a7(this.#n,s.sighting)),this.#L(this.#i,m5.inspectSpeed,e,.18)&&this.#I(i7(this,this.#n),e);return}this.state===`support`&&this.#M()}else(this.state===`search`||this.chasing)&&(this.#u=!1,this.#p=this.#m=0,this.#v===0&&(this.#l=0),this.#v+=e,this.hiddenTime=n?this.hiddenTime+e:0,this.chasing&&(this.#v>=y5||r7(this,t)>18)&&this.#j(`search`,m5.searchSeconds),this.hiddenTime>=v5-o7||this.state===`search`&&this.#s<=0)&&this.#M();switch(this.state){case`chase`:if(this.#s<=o7&&this.sees&&r7(this,t)<=t7)return this.#j(`caught`,2.2),this.sees=!1,`caught`;this.sees&&r7(this,t)<=t7?this.#I(i7(this,t),e):this.#L(this.#n,m5.chaseSpeed,e);break;case`search`:this.#L(this.#n,2.05,e)&&(this.sees?this.#I(i7(this,t),e):this.#I(this.#y+.7*Math.sin(this.#v*2),e));break;case`investigate`:this.#s<=0?this.#j(`scan`,2.8):this.#s>4.1?this.#s<4.72&&this.#I(i7(this,this.#n),e):this.#L(this.#n,2.1,e)&&this.#j(`scan`,2.8);break;case`scan`:this.#s<=0?this.#M():this.#I(this.#y+.7*Math.sin((2.8-this.#s)*2.24),e);break;default:this.#R(e)}}}}answer(e){this.state===`asking`&&this.#j(e?`impressed`:`withdraw`,e?15:8)}#U(e,t,n,r){this.#w=n,this.#x=Math.max(0,this.#x-e);let i=this.#e[0];if(this.state===`asking`)return;if(this.state===`withdraw`||this.state===`impressed`){if(!this.#S){if(this.#s>0){!r&&!n&&r7(this,t)<4&&this.#N(t)&&this.#I(i7(this,t),e);return}this.#S=!0,this.#j(`withdraw`,6)}(this.#s<=0||this.#L(i,1.5,e))&&(this.#M(),this.#x=10);return}let a=!r&&(this.#t.market?.(i)?this.#t.market(t):r7(i,t)<=10);if(this.canSee&&a&&(this.#c<=0||this.state===`approach`)?(this.#c=_5.pharisee.interval,this.sees=this.inSight(t),this.sees&&(a7(this.#n,t),this.state!==`approach`&&this.#j(`approach`))):this.sees=!1,this.state!==`approach`)this.#R(e);else if(n||!a||!this.sees&&r7(this,t)>this.range*1.4)this.#j(`withdraw`,1);else if(this.sees&&r7(this,t)<=2.2)return this.#I(i7(this,t),e),this.#j(`asking`),this.sees=!1,`question`;else this.#L(this.#n,1.5,e)&&!this.sees&&this.#j(`withdraw`,1)}#W=[];avoid(e){this.#W=e}#G=(e,t,n)=>this.#t.move(e,t,n,this.kind);update(e,t,n,r,i=!1,a=!1,o=0,s=0,c,l=0){if(e<=0)return;this.#s-=e,this.#c-=e,this.#l-=e;let u=this.x,d=this.z,f=this.yaw,p=this.kind===`sentinel`?this.#H(e,t,n,i,a,o,s,c):this.#U(e,t,r,a);if(this.x!==u||this.z!==d){for(let t of this.#W)t!==this&&p5(this,t,u,d,e,this.#G,.68);l&&p5(this,t,u,d,e,this.#G,l)}return this.speed=Math.hypot(this.x-u,this.z-d)/e,this.turnRate=(this.yaw-f)/e,this.gestures.update(this,e),p}},c7=1.9,l7=t?[{left:-10.17,right:-4.83,top:-33.56,bottom:-28.04,y:2.29},{left:-10.17,right:-4.83,top:-26.69,bottom:-21.79,y:2.29}]:[{left:-9.75,right:-7,top:-33.56,bottom:-28.04,y:2.15},{left:-9.75,right:-7,top:-26.69,bottom:-21.79,y:2.2188}];function u7(e){return l7.find(t=>e.x>=t.left-.11&&e.x<=t.right+.11&&e.z>=t.top-.11&&e.z<=t.bottom+.11)}function d7(e){let t=l7[0];return Q(e6(e.x,t.left+.43,t.right-.26),e6(e.z,t.top+.42,t.bottom-.42))}var f7={clear:()=>!0,clearSight:(e,t)=>u7(t)===l7[0]||u7(t)===l7[1]&&E3(e,t)<=7,lookAcross:(e,t)=>u7(t)===l7[1]&&e.inSight(t),next:(e,t)=>d7(t),move:(e,t,n)=>Object.assign(e,d7(Q(e.x+t,e.z+n)))},p7=t?{...eb,market:e=>E6(e)||E3(e,a6)<1.9}:eb,m7=()=>[new s7(`sentinel`,tb[0],p7),new s7(`sentinel`,t?f6:[...f6.slice(1),Q(0,-10),Q(.55,-6.5),Q(0,-10),f6[0]],p7),...tb.slice(2).map((e,t)=>new s7(`pharisee`,e,{...eb,market:e=>nb(e,t)})),new s7(`sentinel`,d6,p7),new s7(`sentinel`,u6,f7)],h7={low:{dpr:1,pixels:921600,calls:50,triangles:4e4},medium:{dpr:1.25,pixels:1296e3,calls:55,triangles:5e4},high:{dpr:1.5,pixels:2073600,calls:60,triangles:6e4}};function g7(e,t,n){return e&&e<=4||t&&t<=4||n&&(!e||!t)?`low`:e&&e>=8&&t&&t>=8?`high`:`medium`}function _7(e,t,n,r,i=!1){let{dpr:a,pixels:o}=h7[e];return Math.min(r,a,Math.sqrt((i&&e===`high`?3686400:o)/Math.max(1,t*n)))}function v7(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function y7(e){let t=new Map,n=new Map,r=e.clone();return b7(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function b7(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)b7(e.children[r],t.children[r],n)}var x7=class extends hp{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new t9(e)}),this.register(function(e){return new n9(e)}),this.register(function(e){return new r9(e)}),this.register(function(e){return new f9(e)}),this.register(function(e){return new p9(e)}),this.register(function(e){return new m9(e)}),this.register(function(e){return new a9(e)}),this.register(function(e){return new o9(e)}),this.register(function(e){return new s9(e)}),this.register(function(e){return new c9(e)}),this.register(function(e){return new e9(e)}),this.register(function(e){return new l9(e)}),this.register(function(e){return new i9(e)}),this.register(function(e){return new d9(e)}),this.register(function(e){return new u9(e)}),this.register(function(e){return new T7(e)}),this.register(function(e){return new h9(e,w7.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new h9(e,w7.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new g9(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=hm.extractUrlBase(e);a=hm.resolveURL(t,this.path)}else a=hm.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new vp(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===_9){try{a[w7.KHR_BINARY_GLTF]=new b9(e)}catch(e){r&&r(e);return}i=JSON.parse(a[w7.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new yS(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case w7.KHR_MATERIALS_UNLIT:a[t]=new E7;break;case w7.KHR_DRACO_MESH_COMPRESSION:a[t]=new x9(i,this.dracoLoader);break;case w7.KHR_TEXTURE_TRANSFORM:a[t]=new S9;break;case w7.KHR_MESH_QUANTIZATION:a[t]=new C9;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function S7(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function C7(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var w7={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},T7=class{constructor(e){this.parser=e,this.name=w7.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new X(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],fr);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new mm(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new dm(s),o.distance=c;break;case`spot`:o=new lm(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),dS(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},E7=class{constructor(){this.name=w7.KHR_MATERIALS_UNLIT}getMaterialType(){return il}extendParams(e,t,n){let r=[];e.color=new X(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],fr),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,dr))}return Promise.all(r)}},e9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},t9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new gi(e,e)}return Promise.all(r)}},n9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},r9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_DISPERSION}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},i9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},a9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_SHEEN}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new X(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],fr)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,dr)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},o9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},s9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_VOLUME}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new X().setRGB(i[0],i[1],i[2],fr),Promise.all(r)}},c9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_IOR}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},l9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_SPECULAR}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new X().setRGB(i[0],i[1],i[2],fr),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,dr)),Promise.all(r)}},u9=class{constructor(e){this.parser=e,this.name=w7.EXT_MATERIALS_BUMP}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},d9=class{constructor(e){this.parser=e,this.name=w7.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return C7(this.parser,e,this.name)===null?null:uf}extendMaterialParams(e,t){let n=C7(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},f9=class{constructor(e){this.parser=e,this.name=w7.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},p9=class{constructor(e){this.parser=e,this.name=w7.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},m9=class{constructor(e){this.parser=e,this.name=w7.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},h9=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},g9=class{constructor(e){this.name=w7.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==eS.TRIANGLES&&e.mode!==eS.TRIANGLE_STRIP&&e.mode!==eS.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new Y,n=new q,a=new K,s=new q(1,1,1),c=new hu(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new su(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new hc,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new su(t.array,t.itemSize,t.normalized))}uo.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},_9=`glTF`,v9=12,y9={JSON:0x4e4f534a,BIN:5130562},b9=class{constructor(e){this.name=w7.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,v9),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_9)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-v9,i=new DataView(e,v9),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===y9.JSON){let r=new Uint8Array(e,v9+a,t);this.content=n.decode(r)}else if(r===y9.BIN){let n=v9+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},x9=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=w7.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=aS[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=aS[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=tS[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,fr,n)})})}},S9=class{constructor(){this.name=w7.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},C9=class{constructor(){this.name=w7.KHR_MESH_QUANTIZATION}},w9=class extends vf{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},T9=new K,E9=class extends w9{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return T9.fromArray(i).normalize().toArray(i),i}},eS={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},tS={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nS={9728:ve,9729:be,9984:B,9985:xe,9986:ye,9987:Se},rS={33071:ge,33648:_e,10497:he},iS={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},aS={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},oS={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},sS={CUBICSPLINE:void 0,LINEAR:nr,STEP:tr},cS={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function lS(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new lf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function uS(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function dS(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function fS(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function pS(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function mS(e){let t,n=e.extensions&&e.extensions[w7.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+hS(n.attributes):e.indices+`:`+hS(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+hS(e.targets[n]);return t}function hS(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function gS(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function _S(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var vS=new Y,yS=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new S7,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new xp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new _m(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new vp(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return uS(i,a,r),dS(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[w7.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(hm.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=iS[r.type],t=tS[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Es(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=iS[r.type],o=tS[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new gc(f,u/s),t.cache.add(n,c)),p=new yc(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Es(f,a,d);if(r.sparse!==void 0){let t=iS.SCALAR,n=tS[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Es(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=nS[n.magFilter]||1006,t.minFilter=nS[n.minFilter]||1008,t.wrapS=rS[n.wrapS]||1e3,t.wrapT=rS[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new aa(e);t.needsUpdate=!0,n(t)}),t.load(hm.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),dS(e,a),e.userData.mimeType=a.mimeType||_S(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[w7.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[w7.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[w7.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ld,Tc.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Su,Tc.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return lf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[w7.KHR_MATERIALS_UNLIT]){let e=r[w7.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new X(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],fr),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,dr)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||cS.OPAQUE;if(l===cS.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===cS.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==il&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new gi(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==il&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==il){let e=i.emissiveFactor;o.emissive=new X().setRGB(e[0],e[1],e[2],fr)}return i.emissiveTexture!==void 0&&a!==il&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,dr)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),dS(n,i),t.associations.set(n,{materials:e}),i.extensions&&uS(r,n,i),n})}createUniqueName(e){let t=ih.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[w7.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return xS(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=mS(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[w7.KHR_DRACO_MESH_COMPRESSION]?i(o):xS(new hc,o,t),o.mode===eS.TRIANGLE_STRIP?e=e.then(e=>v7(e,1)):o.mode===eS.TRIANGLE_FAN&&(e=e.then(e=>v7(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?lS(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===eS.TRIANGLES||u.mode===eS.TRIANGLE_STRIP||u.mode===eS.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new tu(l,f):new gl(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===eS.LINES)d=new sd(l,f);else if(u.mode===eS.LINE_STRIP)d=new rd(l,f);else if(u.mode===eS.LINE_LOOP)d=new cd(l,f);else if(u.mode===eS.POINTS)d=new md(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&pS(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),dS(d,i),u.extensions&&uS(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&uS(r,c[0],i),c[0];let l=new fo;i.extensions&&uS(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new sm(hi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new fm(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),dS(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new Y;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new ou(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new lp(i,void 0,l);return dS(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,vS)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new q().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new nu:t.length>1?new fo:t.length===1?t[0]:new uo)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),dS(o,i),i.extensions&&uS(n,o,i),i.matrix!==void 0){let e=new Y;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new fo;n.name&&(i.name=r.createUniqueName(n.name)),dS(i,n),n.extensions&&uS(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(y7(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Tc||e instanceof aa)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(oS[i.path]===oS.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),oS[i.path]){case oS.weights:c=ip;break;case oS.rotation:c=op;break;case oS.translation:case oS.scale:c=cp;break;default:c=n.itemSize===1?ip:cp}let u=r.interpolation===void 0?nr:sS[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+oS[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=gS(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof op?E9:w9)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function bS(e,t,n){let r=t.attributes,i=new cs;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new q(t[0],t[1],t[2]),new q(a[0],a[1],a[2])),e.normalized){let t=gS(tS[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new q,t=new q;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=gS(tS[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new sc;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function xS(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=aS[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Si.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Si.workingColorSpace}" not supported.`),dS(e,t),bS(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:fS(e,t.targets,n)})}var SS=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})(),CS={downloaded:0,reused:0,stored:!0,bytes:0},wS=()=>new Promise((e,t)=>{let n=indexedDB.open(`tm.es.patios.2`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`packs`),n.onerror=n.onblocked=()=>t(),n.onsuccess=()=>e(n.result)});function TS(e,t,n){return new Promise((r,i)=>{let a=e.transaction(`packs`,n?`readwrite`:`readonly`),o=a.objectStore(`packs`);if(n){o.put(n,t.key);let e=o.getAllKeys();e.onsuccess=()=>{for(let n of e.result)String(n).split(`-`)[0]===t.key.split(`-`)[0]&&n!==t.key&&o.delete(n)}}let s=n?null:o.get(t.key);a.oncomplete=()=>r(s?.result),a.onerror=a.onabort=()=>i()})}async function ES(e,n=`tychicus`){let r=[{key:`barrio-862b4955fbdf14eb.bin`,items:{"patios/ambiente/barrio.glb":[0,718096]},size:718096},{key:`gardens-779cdc54f6d12310.bin`,items:{"river/garden.glb":[0,1599780]},size:1599780},{key:`trepa-49d17403c9c1749f.bin`,items:{"alley/ledge.glb":[0,28288]},size:28288},{key:`rhoda-93f67a199034e21a.bin`,items:{"messengers/rhoda-fitted.glb":[0,173988],"messengers/rhoda-welcome.mp3":[173988,248084]},size:422072},{key:`personas-d333903eabcd46dc.bin`,items:{"models/tychicus.glb":[0,268636],"alley/watch.glb":[268636,154504],"alley/gaits.glb":[423140,50704],"alley/leap.glb":[473844,19648],"alley/sentry.glb":[493492,44164],"alley/pharisee.glb":[537656,258092],"alley/believer.glb":[795748,137192],"alley/villager.glb":[932940,132816],"guard-test/heavy.glb":[1065756,330860],"guard-test/motion.glb":[1396616,43956],"market/pharisee-elder.glb":[1440572,248616],"market/pharisee-motion.glb":[1689188,60748],"market/guide.glb":[1749936,64416],"market/gestures.glb":[1814352,33420],"patios/gente/creyente.glb":[1847772,201448],"patios/gente/creyente-c.glb":[2049220,197628],"patios/gente/lod.bin":[2246848,109295]},size:2356143},{key:`sonidos-8f96ef69347c5a82.bin`,items:{"patios/ambiente/bienvenida.mp3":[0,248084],"patios/ambiente/a.mp3":[248084,78164],"patios/ambiente/b.mp3":[326248,101564],"patios/ambiente/c.mp3":[427812,110564],"locales/questions.es.json":[538376,7683],"sfx/step-earth-1.mp3":[546059,3644],"sfx/step-earth-2.mp3":[549703,3644],"sfx/step-earth-3.mp3":[553347,3644],"sfx/step-earth-4.mp3":[556991,3644],"sfx/step-earth-5.mp3":[560635,3284],"sfx/step-earth-6.mp3":[563919,3284],"sfx/step-earth-7.mp3":[567203,3284],"sfx/step-earth-8.mp3":[570487,3284],"sfx/jump-1.mp3":[573771,3884],"sfx/land.mp3":[577655,3308],"sfx/guard-hear.mp3":[580963,10844],"sfx/guard-there.mp3":[591807,10364],"sfx/guard-wind.mp3":[602171,22364],"sfx/guard-what.mp3":[624535,9404],"sfx/guard-hey.mp3":[633939,6764],"sfx/flour-hit.mp3":[640703,5420],"sfx/flour-throw.mp3":[646123,3500],"sfx/oil-pour.mp3":[649623,7148],"sfx/oil-slip.mp3":[656771,10796],"sfx/fragment.mp3":[667567,10283],"sfx/delivered.mp3":[677850,21620],"sfx/ring.mp3":[699470,6992],"sfx/incorrect.mp3":[706462,11746],"ambience/bird1.mp3":[718208,13632],"ambience/bird2.mp3":[731840,27648],"ambience/wind.mp3":[759488,139008],"ambience/market.mp3":[898496,118272]},size:0xf83c0},{key:`musica-8d8ab10b892ae352.bin`,items:{"music/silver-moon.mp3":[0,2256812]},size:2256812}].filter(e=>(n===`rhoda`||!e.items[`messengers/rhoda-fitted.glb`])&&!e.items[t?`patios/ambiente/barrio.glb`:`river/garden.glb`]),i=await wS().catch(()=>void 0);CS.stored=!!i,CS.bytes=r.reduce((e,t)=>e+t.size,0);let a=new Map,o=async t=>{let n=i?await TS(i,t).catch(()=>void 0):void 0;if(n?.byteLength===t.size)CS.reused+=t.size;else{let e=await fetch(`./`+t.key);if(!e.ok)throw Error(t.key);if((n=await e.arrayBuffer()).byteLength!==t.size)throw Error(`Descarga incompleta de `+t.key);CS.downloaded+=t.size,i&&await TS(i,t,n).catch(()=>{CS.stored=!1})}for(let[e,[r,i]]of Object.entries(t.items))a.set(e,()=>n.slice(r,r+i));e((CS.reused+CS.downloaded)/CS.bytes)};try{await Promise.all(r.map(o))}finally{i?.close()}let s=async e=>{let t=a.get(e);if(!t)throw Error(`No se encontró `+e);return a.delete(e),t()},c=new x7().setMeshoptDecoder(SS),l=new Map;return{take:s,model:e=>(l.has(e)||l.set(e,s(e).then(e=>c.parseAsync(e,``))),l.get(e)),release:()=>l.clear()}}var eC=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),tC=(e,t,n)=>y6(e,t,n,.28);function nC(e,t,n,r=0){return{...t,y:0,speed:0,yaw:r,kind:e,id:n}}var rC=[t6,...n6.map(e=>Q(e.x,e.z+1.55)),a6],iC=class{player=nC(`player`,t6,`t`,Math.PI);patrols=m7();street=[this.patrols[0],this.patrols[1],this.patrols[4]];roof=this.patrols[5];sentries=[...this.street,this.roof];people=n6.map((e,t)=>nC([`believer`,`believerB`,`believerC`,`believer`,`believerB`][t],e,`b`+t));locals=rb.map((e,t)=>nC(t===2?`carrier`:`villager`,e[0],`v`+t));moving=this.patrols.map((e,t)=>nC([`heavy`,`guard`,`pharisee`,`elder`,`heavy`,`guard`][t],e,`g`+t,e.yaw));cast=[this.player,...this.people,...this.locals,...this.moving];#e=[...this.people,...this.locals,...this.patrols.filter(e=>e!==this.roof)];time=0;oil=0;flour=0;cooldown=0;quiet=0;blessing=0;waiting=-1;travel=new n8;#t=[1,1,1];#n=[0,.75,1.3];#r=0;aiming=!1;slicks=[];shots=[];constructor(e){e&&(this.sound=e);for(let e of this.patrols)e!==this.roof&&e.avoid(this.#e)}sound=()=>{};get nearby(){let e=this.player;return this.travel.onStreet?this.people.findIndex(t=>E3(e,t)<2.35&&x6(t,e)):-1}get alert(){return this.sentries.find(e=>e.chasing)??this.sentries.find(e=>e.stillCount!==null)??this.sentries.find(e=>e.sees)??this.sentries.find(e=>e.suspicious)}get gateBlocked(){return this.street.some(e=>e.chasing||e.sees)}get pursuit(){return this.sentries.some(e=>e.chasing)}answer(e){this.patrols[this.waiting]?.answer(e),this.quiet=20,this.waiting=-1}pray(){this.oil=this.flour=2,this.blessing=1.8}restart(e){let t=rC[e];Object.assign(this.player,t,{speed:0,yaw:Math.PI,y:0,state:`idle`,stealth:!1}),this.travel=new n8,this.player.grip=void 0,this.player.phase=this.player.floor=this.cooldown=this.blessing=0,this.aiming=!1,this.flour=this.oil=e>0?2:0,this.slicks.length=this.shots.length=0,this.waiting=-1,this.#r=0,this.quiet=3;for(let e of this.patrols)e.reset();this.sync()}get canPour(){return this.travel.onStreet||!(!this.travel.elevated||this.travel.airborne||this.travel.grip||!u7(this.player))}pour(){if(!this.oil||!this.canPour||this.cooldown>0)return;let e=this.player,t=this.travel.elevated,n=t?this.roof:this.street.find(e=>e.chasing),r=n?.chasing&&E3(n,e)>.01,i=r?Math.atan2(n.x-e.x,n.z-e.z):e.yaw+Math.PI,a=r?Math.min(1.15,E3(e,n)):.7,o=Math.sin(i),s=Math.cos(i),c=()=>Q(e.x+o*a,e.z+s*a);if(t)for(;a>0&&u7(c())!==u7(e);)a=Math.max(0,a-.1);else a*=b6(e,o*a,s*a,.08);this.oil--,this.cooldown=.55,this.slicks.push({...c(),age:0,y:t?u7(e).y:0}),this.sound(`oil-pour`)}aim(e,t){let n=this.player,r=Math.sin(e)*t,i=Math.cos(e)*t,a=b6(n,r,i,.31,this.travel.elevated?n.y+1:0);return Q(n.x+r*a,n.z+i*a)}launch(e){if(this.travel.grip||!this.flour||this.cooldown>0||E3(this.player,e)<.55||!v6(e,.29)&&!(this.travel.elevated&&u7(e)))return;this.flour--,this.cooldown=.48;let t=this.player;this.shots.push({...e,age:0,y:this.travel.elevated?u7(e)?.y??0:0,origin:{x:t.x,y:t.y,z:t.z}}),this.sound(`flour-throw`)}sync(){this.patrols.forEach((e,t)=>{let n=e===this.roof?l7[0].y:0;Object.assign(this.moving[t],{y:n,floor:n,x:e.x,z:e.z,yaw:e.yaw,speed:e.speed,turnRate:e.turnRate,state:e.state,phase:e.slipProgress})})}update(e,t){let n=this.player;this.time+=e,this.quiet=Math.max(0,this.quiet-e),this.cooldown=Math.max(0,this.cooldown-e),this.blessing=Math.max(0,this.blessing-e),this.#r-=e;let r=Math.hypot(t.dx,t.dz),i=(n.stealth?x4.StealthWalk:t.fast===!1&&!this.pursuit?x4.Walk:x4.Run)*(this.aiming?.6:1)/Math.max(1,r),a=n.x,o=n.z,s=this.travel;if((r>.003||t.aimYaw!==void 0)&&!s.grip&&!s.dropping){let r=eC(n.yaw,t.aimYaw??Math.atan2(t.dx,t.dz));n.yaw+=r*(1-Math.exp(-e*17))}(r>.003||t.jump||this.aiming||this.cooldown>0)&&(this.blessing=0),s.update(n,t.dx*i,t.dz*i,t,e);let c=!s.grip&&d5(n.y,s),l=!s.grip&&n.y>1.82&&n.y<l7[0].y+1.6&&u7(n)===l7[0];if(c&&s.airborne&&s.elevated)f5(n,this.#e,a,o,e,Tb);else if(c){for(let t of this.people)p5(n,t,a,o,e,Tb,.65,!1);for(let t of this.locals)p5(n,t,a,o,e,Tb,.65);for(let t of this.patrols)t!==this.roof&&p5(n,t,a,o,e,Tb)}l&&p5(n,this.roof,a,o,e,Tb),n.speed=Math.hypot(n.x-a,n.z-o)/e,n.grip=s.grip,n.floor=s.floor,n.phase=s.phase,n.state=s.airborne?`jump`:this.blessing>0?`pray`:`idle`,s.launched&&this.sound(`jump-1`),s.landingDrop&&this.sound(`land`,s.landingDrop>1.4?.34:.265);for(let t of this.shots){let n=t.age;if(t.age+=e,n<.48&&t.age>=.48){if(this.sound(`flour-hit`),t.y)this.roof.flour(t);else{let e=s6.find(e=>E3(e,t)<1.4);e&&(this.sound(`ring`),t.ring=!0);for(let n of this.street)n.flour(t),e&&n.investigateNoise(e)}}}this.shots[0]&&this.shots[0].age>1.92&&this.shots.shift();for(let t of this.slicks){t.age+=e;for(let e of t.y?[this.roof]:this.street){if(t.y&&u7(t)!==u7(e))continue;let n=e.state;e.oil(t),n!==`slipped`&&e.state===`slipped`&&this.sound(`oil-slip`)}}this.slicks[0]&&this.slicks[0].age>9&&this.slicks.shift();let u,d=this.street[2],f=this.street[1];if(E3(d,o6)>8&&E3(f,o6)>10){let e=d.availableForDuty?d:f;e.availableForDuty&&!e.onGateDuty&&e.returnToGate(o6)}let p=s.elevated?[]:this.street.map((e,t)=>{let n=t===0||t===2?f:d.report?d:this.street[0],r=n.report;if(!(!r||e.sees||!e.availableForDuty||E3(e,n)>12||!x6(e,n)))return{post:r.z<-17?Q(t===2?1:-1,-30.7):Q(+(t===0),t===0?2.45:-.7),sighting:{x:r.x,z:r.z}}});for(let i=0;i<this.patrols.length;i++){let a=this.patrols[i],o=a.suspicious||a.chasing,d=a===this.roof,f=a.kind===`pharisee`,m=d&&s.grip&&!s.elevated&&s.grip.state!==`reach`?s.grip.hands:void 0,h=d?!(s.elevated||m)||!u7(m??n):s.elevated||f&&(!s.onStreet||this.quiet>0||E6(n)),g=d?s.elevated&&!s.airborne&&!s.grip:s.onStreet,_=r<.04&&n.speed<.085&&!!g&&!t.jump&&!this.aiming&&!this.cooldown,v=a.update(e,m??n,!!n.stealth,this.pursuit,_,h,g?n.speed:0,g?s.landingDrop:0,p[i===4?2:f?-1:i],(d?l:c)?u5:0);if((a.suspicious||a.chasing)&&!o&&this.#r<=0&&(this.#r=5,this.sound(a.chasing?`guard-hey`:[`guard-hear`,`guard-wind`,`guard-there`,`guard-what`][Math.floor(this.time)%4],.64)),v){u=v,v===`question`&&(this.waiting=i);break}}this.sync();for(let[t,r]of this.people.entries()){let i=E3(n,r)<4.4,a=i?Math.atan2(n.x-r.x,n.z-r.z):.36*Math.sin(this.time*.72+t),o=e6(eC(r.yaw,a)*3,-2.1,2.1);r.yaw+=o*e,r.turnRate=o,r.state=this.blessing>0&&i?`pray`:i?`talk`:`idle`,r.phase=1-this.blessing/1.8}for(let[t,r]of this.locals.entries()){let i=rb[t];this.#n[t]=this.#n[t]-e;let a=this.#t[t],o=i[a];E3(r,o)<.18&&(this.#t[t]=(a+1)%i.length,this.#n[t]=1.7+.9*t);let s=eb.next(r,o,`pharisee`),l=eC(r.yaw,Math.atan2(s.x-r.x,s.z-r.z));r.turnRate=e6(l*5,-2,2),r.yaw+=r.turnRate*e;let u=this.#n[t]>0||c&&E3(r,n)<.79?0:Math.max(0,Math.cos(l))*.93;r.speed+=e6(u-r.speed,-4*e,3*e);let{x:d,z:f}=r;tC(r,Math.sin(r.yaw)*r.speed*e,Math.cos(r.yaw)*r.speed*e);for(let t of this.#e)t!==r&&p5(r,t,d,f,e,tC,.65);c&&p5(r,n,d,f,e,tC,.65),e>0&&(r.speed=Math.min(r.speed,Math.hypot(r.x-d,r.z-f)/e))}return u}},aC=new q(-.79,1.16,1.06).normalize();function oC(e,t,n=!1){return new sf({uniforms:{albedo:{value:e},sun:{value:aC},quality:{value:1},masonry:{value:+!!t},courier:{value:+!!n},cloth:{value:+(e.userData?.cloth===1)}},vertexShader:`
      #include <common>
      #include <skinning_pars_vertex>
      uniform float courier;
      uniform float cloth;
      varying vec2 texcoord;
      varying vec3 normalView;
      varying vec3 positionView;
      varying float ao;
      varying float faceMask;
      #ifdef USE_INSTANCING_COLOR
        varying vec3 tint;
      #endif
      void main() {
        #ifdef USE_INSTANCING_COLOR
          tint = instanceColor;
        #endif
        texcoord = uv;
        #include <beginnormal_vertex>
        #include <skinbase_vertex>
        #include <skinnormal_vertex>
        #include <defaultnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        #include <project_vertex>
        normalView = normalize(transformedNormal);
        positionView = mvPosition.xyz;
        ao = 1.;
        // Tychicus has a continuous, tailored atlas. The rest-pose mask
        // follows the hood and cheeks even during a mantle or a jump.
        faceMask = courier * (.53 + .40 * smoothstep(.40,.64,position.y));
        // Rest-space smoothing for the refitted robes and faces. The
        // sentinel has an explicit skin mask around the helmet instead.
        faceMask += cloth * (.35 + .52 * smoothstep(.44,.67,position.y));
        #ifdef USE_COLOR_ALPHA
          faceMask = 1. - color.a;
        #endif
        #ifdef USE_COLOR
          ao = color.r;
        #endif
      }`,fragmentShader:`
      uniform sampler2D albedo;
      uniform vec3 sun;
      uniform float quality;
      uniform float masonry;
      uniform float courier;
      uniform float cloth;
      #ifdef TREE_CLEARANCE
        uniform vec3 focus;
      #endif
      varying vec2 texcoord;
      varying vec3 normalView;
      varying vec3 positionView;
      varying float ao;
      varying float faceMask;
      #ifdef USE_INSTANCING_COLOR
        varying vec3 tint;
      #endif

      vec3 pigment() {
        vec3 dye = vec3(0.);
        if (courier + cloth + masonry < .5) {
          dye = texture2D(albedo,texcoord).rgb;
        } else {
          // A grazing triangle can select a mip wider than the island padding.
          // Keep the footprint inside each garment's dilated border, including
          // 512 px actors. Reuse the same trilinear lookup at every tier.
          vec2 dx = dFdx(texcoord), dy = dFdy(texcoord);
          float extent = max(dot(dx,dx),dot(dy,dy));
          // Jerusalem stone, pottery and timber have a minimum 17 px guard
          // on the shared sheet. Do not mix in adjacent dyes at long range.
          float limit = mix(mix(8., 5.5, cloth), 12., masonry) / 1024.;
          float zoom = min(1., limit * inversesqrt(max(extent,1.e-10)));
          dye = textureGrad(albedo,texcoord,dx * zoom,dy * zoom).rgb;
        }
        return dye;
      }

      float band(float threshold, float light) {
        float aa = clamp(fwidth(light), 0.018, 0.045);
        return smoothstep(threshold - aa, threshold + aa, light);
      }

      void main() {
        vec3 base = pigment();
        #ifdef USE_INSTANCING_COLOR
          base *= tint;
        #endif
        vec3 L = mat3(viewMatrix) * sun;
        vec3 N = normalize(normalView);
        vec3 V = normalize(-positionView);
        vec3 flatN = normalize(cross(dFdx(positionView), dFdy(positionView)));
        N = normalize(mix(N, flatN, mix(0.6,1.,masonry) * (1.-faceMask)));
        float light = dot(N,L);
        if (masonry > .5) {
          // Two almost coplanar stone triangles can straddle a cel threshold.
          // Stabilize only near-axial faces, keeping the arch and bevel facets.
          vec3 worldN = N * mat3(viewMatrix);
          vec3 axis = smoothstep(vec3(.944),vec3(.99),abs(worldN));
          light += dot(axis,sign(worldN)*sun-vec3(light));
        }
        vec3 shadow = mix(vec3(.50,.47,.58),vec3(.48,.435,.54),masonry);
        vec3 tone = mix(shadow, vec3(1.01,.92,.84), band(.14, light));
        tone = mix(tone, vec3(1.31,1.17,1.01), band(mix(.68,.565,masonry),light));
        #ifdef USE_COLOR_ALPHA
          // The web-only lip line follows the sentinel's original facial UVs.
          // Convert the unwrapped local patch to millimetres, taper at the corners.
          vec2 uvDelta = texcoord - vec2(.2616816,.1200600);
          vec2 mm = vec2(dot(uvDelta,vec2(-2017.,289.)),dot(uvDelta,vec2(286.,2010.)));
          float curve = .00494 * mm.x * mm.x;
          float aa = clamp(fwidth(mm.y), .2, 6.);
          float stroke = 1. - smoothstep(max(0.,1.4-.45*aa),1.4+.55*aa,abs(mm.y-curve));
          stroke *= (1.-smoothstep(12.,20.,abs(mm.x))) * faceMask;
          base *= mix(vec3(1.), vec3(.38,.19,.14), stroke);
          vec3 warm = mix(shadow + .10, vec3(1.0,.90,.82), smoothstep(.01,.27,light));
          warm = mix(warm,vec3(1.32,1.17,1.),smoothstep(.55,.81,light));
          tone = mix(tone,warm,faceMask);
        #endif
        if(courier+cloth>.5) {
          vec3 warm = mix(shadow+.052, vec3(1.,.918,.84), smoothstep(.01,.29,light));
          warm = mix(warm,vec3(1.30,1.165,1.016),smoothstep(.58,.81,light));
          tone = mix(tone,warm,faceMask);
        }
        vec3 color = base * tone;
        if(masonry > .5){
          float height = cameraPosition.y + dot(positionView,viewMatrix[1].xyz);
          color *= mix(vec3(.74,.67,.62),vec3(1.),smoothstep(-.18,1.4,height));
          // Sunlit dust behind the playable street separates nearby cover
          // from the skyline. No fullscreen pass and no extra texture reads.
          color = mix(color,vec3(.83,.64,.45),.28*smoothstep(12.,44.,-positionView.z));
        }
        if (quality > .5) {
          float edge = 1.0 - clamp(dot(N,V),0.0,1.0);
          float rim = smoothstep(.49,.86,edge) * smoothstep(.10,.64,light);
          // Matte indigo absorbs a grazing highlight. Keep the warm rim
          // off the shallow creases where it looked like bleached threads.
          rim *= mix(1.,.055 + .57*smoothstep(.03,.46,base.r),courier);
          rim *= 1. - .68*cloth;
          color += vec3(1.,.68,.29) * rim * (.045 + .064 * quality) * (1.-.92*masonry);
          color *= 1.-.18*(1.-masonry)*smoothstep(.68,.95,edge)*(1.-rim);
        }
        if (quality > 1.5) {
          float up = dot(N, viewMatrix[1].xyz);
          color += base * vec3(.08,.057,.032) * max(0.,-up);
          color += vec3(.006,.011,.021) * max(up,0.) * (1.0-band(.18,light));
        }
        #ifdef TREE_CLEARANCE
        // A crown can be above the player's head and still be behind
        // them. Use ground distance until the camera is almost overhead.
        // A fixed screen pattern softens only the foreground cutout.
        if (positionView.z > focus.z + .16) {
          vec3 up = viewMatrix[1].xyz;
          vec3 delta = positionView - focus;
          float horizontal = delta.z - dot(delta,up)*up.z;
          float front = mix(horizontal,delta.z,smoothstep(.80,.97,up.z));
          vec2 offset = positionView.xy - focus.xy * (positionView.z / focus.z);
          offset.y *= .70;
          float mask = 1.-smoothstep(.69,1.26,dot(offset,offset));
          float cover = max(mask,1.-smoothstep(1.05,1.64,-positionView.z));
          float fade = smoothstep(.045,.34,front)*cover;
          float pixel = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
          if (fade > pixel) discard;
        }
        #endif
        gl_FragColor = vec4(color * ao,1.);
        #include <colorspace_fragment>
      }`})}var sC={bag:[[0,-.116],[.087,-.099],[.113,-.058],[.108,.008],[.045,.078],[.038,.091],[.039,.111],[.072,.152],[0,.138]],jug:[[0,-.125],[.052,-.121],[.085,-.073],[.094,-.04],[.095,-.024],[.092,-.005],[.065,.047],[.028,.07],[.027,.12],[.043,.121],[.04,.14],[.024,.14],[.024,.095],[0,.094]]};function cC(e){let t=new Cd(sC[e].map(([e,t])=>new gi(e,t)),10),n=t.attributes.position,r=t.attributes.normal,i=n.clone(),a=new X;for(let t=0;t<n.count;t++){let o=n.getY(t),s=e===`bag`?o>.08&&o<.12?9579552:0xffe6b6:o<-.016&&o>-.05?0xf9bd57:0xbc5e25;a.setHex(s).multiplyScalar(Math.max(.31,.64+.35*r.getY(t)-.23*r.getX(t)+.08*r.getZ(t))),i.setXYZ(t,a.r,a.g,a.b)}t.setAttribute(`color`,i);let o=new gl(t,new il({vertexColors:!0}));return o.name=`Messenger `+e,o.visible=!1,o}function lC(e,t){if(!t.some(e=>e.name===`ThrowFlour`))return;function n(n){return t.find(e=>e.name===n).tracks.map(t=>{let n=e.getObjectByName(t.name.split(`.`)[0]),r=t.InterpolantFactoryMethodLinear(new Float32Array(4));return{joint:n,previous:new K,sample:r}})}let r=n(`Pray`),i=n(`ThrowFlour`),a=n(`PourOil`),o=cC(`bag`),s=cC(`jug`),c=e.getObjectByName(`RightHand`),l=new q,u=new K;e.add(o,s);let d,f=0,p=0;function m(){if(d)for(let{joint:e,previous:t}of d)e.quaternion.copy(t);d=void 0,o.visible=s.visible=!1}function h(e,t,n){d=e;for(let{joint:r,sample:i,previous:a}of e)a.copy(r.quaternion),u.fromArray(i.evaluate(t)).normalize(),r.quaternion.slerp(u,n)}function g(t,n,r){t.visible=n>.025,t.visible&&(c.getWorldPosition(t.position),c.getWorldQuaternion(u),t.position.add(l.set(0,.122,0).applyQuaternion(u)),e.worldToLocal(t.position),t.rotation.z=r,t.scale.setScalar(.81*n))}return{restore:m,pose:function(e,t,n,c=1/0,l=1/0){if(p+=(+!!t-p)*(1-Math.exp(-7*e)),f=n?Math.min(.43,f+e):0,p>.001&&!n&&c>.24&&l>.55)h(r,1.52,g3(p));else if(n){let e=g3(f/.18);h(i,.35+.51*g3(f/.43),e),g(o,e,-.13-.45*g3(f/.43))}else if(c<.24&&c<=l)h(i,.894+.66*g3(c/.24),1-g3((c-.085)/.155));else if(l<.55){let e=g3(l/.12)*g3((.55-l)/.135);h(a,.17+1.86*l/.55,e),g(s,e,.22+1.91*g3((l-.108)/.113)*g3((.44-l)/.113))}},interrupt(){f=p=0},dispose(){m();for(let e of[o,s])e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}}}var uC={guard:`alley/watch.glb`,heavy:`guard-test/heavy.glb`,pharisee:`alley/pharisee.glb`,elder:`market/pharisee-elder.glb`,believer:`alley/believer.glb`,villager:`alley/villager.glb`,believerB:`patios/gente/creyente.glb`,believerC:`patios/gente/creyente-c.glb`},dC={...uC,player:`models/tychicus.glb`,carrier:uC.believer},fC=`patios/gente/lod.bin`;async function pC(e,t){await SS.ready;let n=new DataView(e),r=0;function i(){let e=n.getUint32(r,!0);return r+=4,e}if(i()!==827605825)throw Error(`Datos de detalle incompatibles`);let a=new Map;for(let n of Object.values(uC)){let o=t.get(n),s=i(),c=i(),l=i();if(o&&(s!==o.attributes.position.count||c!==o.index.count))throw Error(`Vuelve a generar el detalle para `+n);let u=[];o&&u.push(o);for(let t=0;t<l;t++){let t=i(),n=i();if(o){let i=new Uint16Array(t);SS.decodeIndexBuffer(new Uint8Array(i.buffer),t,2,new Uint8Array(e,r,n));let a=new hc;for(let[e,t]of Object.entries(o.attributes))a.setAttribute(e,t);a.setIndex(new Es(i,1)),u.push(a)}r+=n}a.set(n,u)}if(r!==n.byteLength)throw Error(`Archivo de detalle incompleto`);return a}function mC(e,t,n,r,i){if(!i)return 0;let a=e.kind.startsWith(`believer`)||e.kind===`villager`||e.kind===`carrier`,o=t/(n===`high`?1.65:n===`medium`?1.24:1),s=(e,t)=>o<t+(r<=e?.45:-.45);return e.kind===`guard`||a?s(0,a?6:5)?0:s(1,10.5)?1:2:(e.kind!==`heavy`||n!==`low`)&&s(0,e.kind===`heavy`?3.4:4.5)?0:s(1,6.4)?1:s(2,10.8)?2:3}var hC={player:[`alley/gaits.glb`,`alley/leap.glb`,`alley/ledge.glb`],guard:[`alley/sentry.glb`,`market/gestures.glb`],heavy:[`guard-test/motion.glb`,`market/gestures.glb`],believer:[`market/guide.glb`],believerB:[],believerC:[],carrier:[`market/guide.glb`],villager:[],elder:[`market/pharisee-motion.glb`,`market/gestures.glb`],pharisee:[`market/pharisee-motion.glb`,`market/gestures.glb`]};function gC(e,t){return e===`player`&&t===`rhoda`?p3:dC[e]}function _C(e,t=`tychicus`){let n=new Set;for(let r of e){n.add(gC(r.kind,t));for(let e of hC[r.kind])n.add(e)}return[...n,fC]}_C(Object.keys(dC).map(e=>({kind:e})));var vC={player:my,guard:py,heavy:py,pharisee:1.74,elder:1.76,believer:1.73,believerB:1.65,believerC:1.76,villager:1.64,carrier:1.78},yC={low:0,medium:1,high:2},bC=[`#ffffff`,`#8acdee`,`#f78d75`,`#9fd791`];function xC(e,t,n){let r=[[0,0],[.09,0],[.1,.035],[.15,.12],[.15,.2],[.1,.26],[.062,.282],[.061,.32],[.081,.33],[.081,.35],[.053,.35],[.05,.29],[0,.27]],i=new Cd(r.map(([e,t])=>new gi(e,t)),10),{position:a}=i.attributes,o=new q,s=new X,c=[];for(let e=0;e<a.count;e++)o.fromBufferAttribute(a,e),s.set(e%r.length>=10?`#54311f`:o.y>.31||o.y<.03?`#f8cb7c`:`#b76638`),s.multiplyScalar(.8+.24*o.x/.15+.13*o.z/.15).toArray(c,e*3);i.setAttribute(`color`,new rc(c,3));let l=new gl(i,new il({vertexColors:!0}));l.visible=!1,e.add(l);let u=-1;return{jug:l,place(){if(n.updateMatrixWorld(!0),u<0){let e=-1/0;for(let n=0;n<t.geometry.attributes.position.count;n++)t.getVertexPosition(n,o).applyMatrix4(t.matrixWorld),o.y>e&&(e=o.y,u=n)}t.getVertexPosition(u,o).applyMatrix4(t.matrixWorld),l.position.set(o.x,o.y-.019,o.z)}}}function SC(e,t){let n=new hu(new wd(2.06,2.24).translate(.34,.44,0),new sf({transparent:!0,depthWrite:!1,uniforms:{sun:{value:aC}},vertexShader:`
      uniform vec3 sun;
      varying vec2 uvFoot;
      varying float castAmount;
      void main(){
        vec2 light=normalize(vec2(-sun.x,sun.z));
        uvFoot=vec2(dot(position.xy,vec2(light.y,-light.x)),dot(position.xy,light));
        vec4 p=vec4(position,1.);
        float base=modelMatrix[3].y;
        #ifdef USE_INSTANCING
          base=instanceMatrix[3].y;
          p=instanceMatrix*p;
        #endif
        castAmount=1.-step(.03,base);
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,fragmentShader:`
      varying vec2 uvFoot;
      varying float castAmount;
      void main(){
        float x=uvFoot.x,y=uvFoot.y;
        float d=dot(uvFoot,uvFoot);
        float contact=.29*(1.-smoothstep(.015,.39,d))+.28*(1.-smoothstep(.003,.084,d));
        float trail=.28*(1.-smoothstep(.25,1.,x*x*5.2+(y-.61)*(y-.61)*.90));
        float shade=contact+(1.-contact)*castAmount*trail;
        gl_FragColor=vec4(.20,.118,.123,shade);
      }`}),t);n.instanceMatrix.setUsage(_r),n.frustumCulled=!1,n.count=0,n.renderOrder=2,e.add(n);let r=new K().setFromAxisAngle(new q(1,0,0),-Math.PI/2),i=new q,a=new q,o=new Y;return{feet:n,add(e){let t=e.floor??(e.state===`jump`?0:e.y);i.set(e.x,t+(t>.01?.04:.012),e.z),a.setScalar((t>.01?.7:1)/Math.sqrt(1+Math.max(0,e.y-t))),n.setMatrixAt(n.count++,o.compose(i,r,a))}}}async function CC(e,t,n,r,i=`tychicus`){let a=new Map,o=new Map,[s]=await Promise.all([r(fC),Promise.all(_C(t,i).filter(e=>e!==fC).map(async e=>{let t=await n(e);a.set(e,t);let r=t.scene.getObjectByProperty(`isSkinnedMesh`,!0);r&&o.set(e,r.geometry)})),SS.ready]),c=await pC(s,o),l=e=>a.get(e),u=SC(e,t.length),d=new sc(new q,1.38),f=new Y,p=new yu,m=0,h=t.map((t,n)=>{let r=t.kind===`player`,a=gC(t.kind,i),o=l(a),s=y7(o.scene);s.name=`Patios-`+t.id,s.visible=!1;let u=s.getObjectByProperty(`isSkinnedMesh`,!0),d=oC(u.material.map,!1,r);u.material=d,u.frustumCulled=!1;let f=t.kind===`villager`?m++:t.kind===`carrier`?3:t.id===`b3`?1:t.id===`b4`?2:0;d.vertexColors=u.geometry.hasAttribute(`color`),function(e,t){t&&(e.uniforms.fabric={value:new X(bC[t%bC.length])},e.fragmentShader=`uniform vec3 fabric;
`+e.fragmentShader.replace(`vec3 base = pigment();`,`vec3 base = pigment();
    float linen = smoothstep(.10,.30,base.g) * smoothstep(.055,.185,base.b);
    base *= mix(vec3(1.),fabric,linen);`))}(d,f);let p=(vC[t.kind]-f%3*.038)/u.userData.walkBounds[4];s.scale.setScalar(p);let h=new sh(s),g=h.clipAction(o.animations[0]).play(),_=c.get(a)??[u.geometry],v=n*.61803398875%1;return{a:t,hero:r,root:s,mixer:h,mesh:u,material:d,variants:_,animate:l3(t,{root:s,mesh:u,scale:p,mixer:h,walk:g},o,l,v),jar:t.kind===`carrier`?xC(e,u,s):void 0,hands:r?lC(s,o.animations):void 0,yaw:t.yaw,elapsed:0,offset:0,level:0,tick:v/24}}),g,_={visible:0,triangles:0,poses:0};return{update:function(t,n,r,i){n.updateWorldMatrix(!0,!1),p.setFromProjectionMatrix(f.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse));let{feet:a}=u,o;a.count=_.visible=_.triangles=_.poses=0;for(let a of h){let{a:s,hero:c,root:l,mesh:f,variants:m,material:h,jar:v}=a,y=d.center.set(s.x,s.y+.92,s.z),b=c||p.intersectsSphere(d)&&(r!==`low`||y.distanceToSquared(n.position)<729)&&i(s),x=b&&!l.visible;if(x?e.add(l):!b&&l.visible&&l.removeFromParent(),l.visible=b,v&&(v.jug.visible=b),!b)continue;let S=y.distanceTo(n.position),C=mC(s,S,r,a.level,m.length-1);C!==a.level&&(f.geometry=m[C],a.level=C),h.uniforms.quality.value=yC[r],l.position.set(s.x,0,s.z),l.rotation.y=s.yaw;let w=c||S<5||s.state===`slipped`?60:S<11?[24,30,45][yC[r]]:[10,15,20][yC[r]];if(a.elapsed+=t,a.tick+=t,x||c||a.tick>=1/w||g!==r){let e=Math.min(a.elapsed,.17),t=s.yaw-a.yaw,n=s.turnRate??(e>0&&!x?Math.atan2(Math.sin(t),Math.cos(t))/e:0);a.hands?.restore();let r=a.animate(e,n);s.grip||s.state===`jump`?a.hands?.interrupt():a.hands?.pose(e,s.state===`pray`,!!s.aiming,s.flourAge,s.oilAge),c&&r&&(o=r),a.offset=l.position.y,a.elapsed=0,a.tick%=1/w,a.yaw=s.yaw,_.poses++}l.position.y=s.y+a.offset,v?.place(),s.grip||u.add(s),_.visible++,_.triangles+=f.geometry.index.count/3+(v?v.jug.geometry.index.count/3:0)+(s.grip?0:2)}return g=r,a.visible=a.count>0,a.instanceMatrix.needsUpdate=!0,o},stats:_,dispose:function(){for(let e of h)e.hands?.dispose(),e.mixer.stopAllAction(),e.mixer.uncacheRoot(e.root),e.material.dispose(),e.mesh.skeleton.dispose(),e.root.removeFromParent(),e.jar&&(e.jar.jug.removeFromParent(),e.jar.jug.geometry.dispose(),e.jar.jug.material.dispose());for(let e of c.values())for(let t of e.slice(1))t.dispose();let{feet:e}=u;e.removeFromParent(),e.geometry.dispose(),e.material.dispose(),e.dispose()},player:h[0].root,guide:h.find(e=>e.a.id===`b0`).root}}function wC(e,t){let n=0,r=0;for(let t of e){for(let{geometry:e}of t)n+=e.getAttribute(`position`).count;r+=Math.max(...t.map(e=>e.geometry.index.count))}let i=new Es(new Float32Array(n*3),3),a=new Es(new Int8Array(n*3),3,!0),o=new Es(new Uint16Array(n*2),2,!0),s=new Es(new Uint8Array(n*3),3,!0),c=n>65535?Uint32Array:Uint16Array,l=new Es(new c(r),1).setUsage(_r),u=new hc;u.setAttribute(`position`,i).setAttribute(`normal`,a).setAttribute(`uv`,o).setAttribute(`color`,s).setIndex(l);let d=0,f=new q,p=e.map(e=>{let t=new cs;return{levels:e.map(({geometry:e,matrix:n})=>{let r=new J().getNormalMatrix(n),l=e.getAttribute(`position`),u=e.getAttribute(`normal`),p=e.getAttribute(`color`),m=e.getAttribute(`uv`),h=new c(e.index.count);for(let t=0;t<h.length;t++)h[t]=d+e.index.getX(t);for(let e=0;e<l.count;e++,d++)f.fromBufferAttribute(l,e).applyMatrix4(n),i.setXYZ(d,f.x,f.y,f.z),t.expandByPoint(f),f.fromBufferAttribute(u,e).applyNormalMatrix(r),a.setXYZ(d,f.x,f.y,f.z),o.setXY(d,m.getX(e),m.getY(e)),s.setXYZ(d,p.getX(e),1,1);return h}),bounds:t,active:-1,previous:-1,high:!1}});u.computeBoundingBox(),u.computeBoundingSphere();let m=new gl(u,t);return m.name=`Jerusalem · street ornaments`,m.frustumCulled=!1,m.visible=!1,{mesh:m,items:p,commit:function(){if(!p.some(e=>e.previous!==e.active))return;let e=0;for(let t of p){if(t.previous=t.active,t.active<0)continue;let n=t.levels[t.active];l.array.set(n,e),e+=n.length}m.visible=e>0,u.setDrawRange(0,e),e&&(l.clearUpdateRanges(),l.addUpdateRange(0,e),l.needsUpdate=!0)}}}function TC(e=[]){let n=[];function r(e,t,r,i,a,o,s={}){n.push({key:e,x:t,z:r,w:i,d:a,h:o,yaw:0,tree:!1,...s})}for(let e of c6)r(`Anfora`,e.x,e.z,.99,.77,1.19);for(let e of l6)r(`Pilar`,e.x,e.z,.74,.74,3.37);if(t&&r(`Dosel`,a6.x,a6.z,m8.w,m8.d,3.85,{clearance:3.26}),r(`Porton`,o6.x,o6.z-1,5.83,1.72,5.48),t){for(let e of[-1,1])for(let t of[-3.35,-16.65])r(e>0?`Estandarte`:`Pendon`,e*17.84,t,.32,2.41,4.84,{yaw:-e*T3*.5});for(let[e,t]of c.entries()){let n=t.d>t.w,i=n?t.d:t.w,a=n?t.w:t.d;r([`Amapolas`,`Azucenas`,`Malvas`][e%3],t.x,t.z,t.w,t.d,.96,{yaw:(n?T3/2:0)+e%2*T3,stretch:[i/3.54,1,a/2.664]})}for(let t of e)r(t.key,t.x,t.z,1,1,1.45,{small:!0,y:t.y,yaw:t.yaw,stretch:[t.r,t.r,t.r]})}else{for(let[e,t]of _6.entries())r([`Fruta`,`Especias`,`Panes`][e],t.x,t.z,3.6,1.03,1.26,{yaw:e<2?T3:0}),e<2&&r(e?`ToldoAzul`:`ToldoRojo`,t.x,t.z-2.95,4.52,1,2.58,{clearance:2.05,yaw:T3});r(`Guirnalda`,0,-1.7,7.28,.09,4.82,{clearance:3.61})}return n}var EC=2*Math.PI,ew=-.29,tw=42;function nw(){let e=new Uint8Array(65536),t=503,n=Uint8Array.from({length:4096},()=>255*(t=t*16807%0x7fffffff)/0x7fffffff);function r(e,t,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=(e,t)=>n[e%r+t%r*64];return(1-s)*((1-o)*c(i,a)+o*c(i+1,a))+s*((1-o)*c(i,a+1)+o*c(i+1,a+1))}for(let t=0;t<64;t++)for(let n=0;n<256;n++){let i=4*(n+256*t),a=(n+.5)/256,o=(t+.5)/64,s=Math.max(Math.abs(Math.abs(a-.5)*tw-3.93)-.95,8*(1-o)-1.29),c=Math.min(s,8*Math.min(o,1-o)-.22);e[i]=Math.min(255,Math.max(0,128*c)),e[i+1]=.69*r(a*8,o*8,8)+.31*r(a*16,o*16,16),e[i+2]=.63*r(a*16,o*16,16)+.37*r(a*32,o*32,32),e[i+3]=r(a*4,o*4,4)}let i=new ru(e,256,64);i.magFilter=be,i.minFilter=Se,i.wrapS=i.wrapT=he,i.generateMipmaps=!0,i.needsUpdate=!0;let a={value:0},o=new sf({uniforms:{current:{value:i},clock:a},vertexShader:`
      varying vec2 p;
      void main(){
        p=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform sampler2D current;
      uniform float clock;
      varying vec2 p;
      void main(){
        vec4 bed=texture2D(current,p/vec2(${tw}.,8.)+.5);
        vec2 q=vec2(p.x-.54*clock,p.y+.4*(bed.g-.5));
        vec4 swell=texture2D(current,q*vec2(.085,.29));
        vec4 riffle=texture2D(current,vec2(q.x*.072-.017*clock,q.y*.58+.13*swell.g));
        float bank=bed.r+.18*(swell.b-.5);
        float light=.67*swell.g+.33*riffle.b;
        // Deep blue in the channel, sea glass in sunlit shallows.
        vec3 col=mix(vec3(.015,.206,.297),vec3(.118,.643,.478),
          1.-smoothstep(.15,1.08,bank+.35*(bed.a-.5)));
        col+=vec3(.021,.119,.122)*(swell.a+.36*smoothstep(.53,.56,light)-.46);
        col*=.67+.33*smoothstep(.0,.16,bank);
        float crest=.63*riffle.g+.37*swell.b;
        float width=clamp(fwidth(crest),.012,.11);
        float flash=smoothstep(.75-width,.75+width,crest);
        col+=vec3(.09,.18,.15)*smoothstep(.59,.67,crest);
        float foam=(1.-smoothstep(.015,.056,abs(bank-.063)))*smoothstep(.36,.6,riffle.g);
        col=mix(col,vec3(.84,.99,.84),.84*max(foam,flash));
        // Cool shade under the bridge, the mooring steps and the arches.
        float x=p.x+.27*(riffle.g-.5);
        float stairs=max(abs(abs(x)-3.93)-1.,2.52-p.y);
        float sun=smoothstep(-.06,.23,min(stairs,abs(x-.25)-2.36));
        col*=mix(vec3(.29,.44,.53),vec3(1.),sun);
        col*=1.-.91*smoothstep(15.95,19.5,abs(x));
        gl_FragColor=vec4(col,1.);
        #include <colorspace_fragment>
      }`}),s=new gl(new wd(tw,8),o);return s.geometry.computeBoundingBox(),s.geometry.computeBoundingSphere(),s.name=`River current`,s.rotation.x=-Math.PI*.5,s.position.set(0,ew,-10),{mesh:s,map:i,shore:function(t,n,r){let i=(t/tw+.5)*256-.5,a=(n+14)*64/8-.5;for(let t=Math.max(0,Math.floor(a)-20);t<Math.min(64,a+20);t++)for(let n=Math.max(0,Math.floor(i)-17);n<Math.min(256,i+17);n++){let o=4*(n+256*t),s=Math.hypot((n-i)*tw/256,(t-a)*10/64)-r*.81;e[o]=Math.min(e[o],Math.max(0,s*128))}},clock:a}}function rw(e,t,n){let r=e>0?179:407,i=()=>(r=r*16807%0x7fffffff)/0x7fffffff,a=[],o=[],s=[],c=new X;function l(e,t,n=1){let r=a.length/3;return a.push(...e),c.setHex(t).multiplyScalar(n*255),o.push(Math.min(255,Math.round(c.r)),Math.min(255,Math.round(c.g)),Math.min(255,Math.round(c.b))),r}function u(e,t,n,r,i,a=1){let o=l(e,i,a),c=l(t,i,a),u=l(n,i,a);s.push(o,c,u,o,u,l(r,i,a))}function d(e,t,n,r,i,a,o){let s=e-n*.5,c=s+n,l=t-r*.5,d=l+r;u([s,i,d],[c,i,d],[c,a,d],[s,a,d],o,.88),u([c,i,l],[s,i,l],[s,a,l],[c,a,l],o,.52),u([s,i,l],[s,i,d],[s,a,d],[s,a,l],o,.79),u([c,i,d],[c,i,l],[c,a,l],[c,a,d],o,.57),u([s,a,l],[s,a,d],[c,a,d],[c,a,l],o,1.13)}for(let r of[-1,1]){let a=-10+e*4,o=a-e*.14,c=e>0?5.38:2.48,f=19-c,p=Math.round(f/1.18);u([2.35*r,-.44,a],[c*r,-.44,a],[c*r,0,a],[2.35*r,0,a],0xb37951),d(r*(c+f*.5),o,f,.35,-.48,.305,0xb47750),d(r*(c+f*.5),o,f,.38,.16,.22,0xe0b57c);for(let e=0;e<p;e++)d(r*(c+(e+.5)*f/p),o,f/p-.019,.45,.304,.415+i()*.027,[0xe0b479,0xeac288,0xe4b37e][e%3]);for(let o=+(e>0);o<6;o++){let c=r*(3.44+o*2.55+i()*1.04+.84*Math.sin(o*1.89)*e),d=a-e*(.63+i()*.94),f=i()>.42?2:i()>.52?1:3;for(let t=0;t<f;t++){let a=c+r*t*.51,o=d+e*t*.27,f=t?.19+i()*.19:.34+i()*.36;n(a,o,f);let p=ew+f*(.21+.53*i()),m=i()*EC,h=(i()-.5)*.49,g=i()<.32,_=(e,t)=>{let n=m+e*EC/5;return[a+f*(t*Math.cos(n)+(1-t)*h),t===1?-.39:p+f*h*Math.sin(n),o+f*t*.78*Math.sin(n)]};for(let e=0;e<5;e++){let t=.62+.28*Math.sin(m+(e+.5)*EC/5);u(_(e,1),_(e+1,1),_(e+1,.63),_(e,.63),g?9996136:0xba9477,t);let n=g?0x9da55b:0xe5be8a;s.push(l(_(e,.63),n),l(_(e+1,.63),n),l([a,p+.078,o],g?0xb7bd67:0xe8cda3))}}t.push({key:`Eneas`,x:c-.48*r,y:-.3,z:d+e*.18,yaw:o*2.39,r:.71+.286*i()}),o%2==0&&t.push({key:`Nenufar`,x:c+.36*r,y:-.27699999999999997,z:d-e*(.91+.41*i()),yaw:o*1.72,r:.84+.29*i()})}}let f=new hc;return f.setAttribute(`position`,new rc(a,3)),f.setAttribute(`color`,new ec(o,3,!0)),f.setIndex(s),f.computeBoundingBox(),f.computeBoundingSphere(),f}function iw(e){let t=[],n=nw(),r=new il({vertexColors:!0,side:2}),i=[-1,1].map(e=>{let i=new gl(rw(e,t,n.shore),r);return i.name=e<0?`North garden`:`South garden`,i});return e.add(...i,n.mesh),{plants:t,update(e){n.clock.value=e},dispose(){e.remove(...i,n.mesh);for(let e of i)e.geometry.dispose();r.dispose(),n.mesh.geometry.dispose(),n.mesh.material.dispose(),n.map.dispose()}}}function aw(e){let t=e.geometry,n=t.getAttribute(`position`),r=t.index;e.updateMatrixWorld(!0);let i=new Map,a=new q,o=new q,s=new q;for(let t=0;t<r.count;t+=3){let c=r.getX(t),l=r.getX(t+1),u=r.getX(t+2);a.fromBufferAttribute(n,c).applyMatrix4(e.matrixWorld),o.fromBufferAttribute(n,l).applyMatrix4(e.matrixWorld),s.fromBufferAttribute(n,u).applyMatrix4(e.matrixWorld);let d=Math.floor((a.x+o.x+s.x)/21)+`,`+Math.floor((a.z+o.z+s.z)/21),f=i.get(d);f||(f={box:new cs,indices:[],visible:!1},i.set(d,f)),f.box.expandByPoint(a).expandByPoint(o).expandByPoint(s),f.indices.push(c,l,u)}let c=Array.from(i.values(),e=>({...e,indices:new Uint32Array(e.indices)}));r.setUsage(_r),e.frustumCulled=!1;let l=!0;return n=>{for(let e of c){let t=n.intersectsBox(e.box);e.visible!==t&&(e.visible=t,l=!0)}if(!l)return;l=!1;let i=0;for(let e of c)e.visible&&(r.array.set(e.indices,i),i+=e.indices.length);t.setDrawRange(0,i),e.visible=i!==0,i&&(r.clearUpdateRanges(),r.addUpdateRange(0,i),r.needsUpdate=!0)}}function ow(){let e=p6.find(e=>e.key===`N_Fuente`),t=.435,n=[-1.24,t,-1.24,-1.24,t,1.24,1.24,t,1.24,1.24,t,-1.24],r=[0,0,0,0],i=[0,1,2,0,2,3];for(let e=0;e<=8;e++){let t=e/8,a=-.98+.51*t,o=.875-.47*t*t,s=Math.atan2(.94*t,.51),c=.064/(1+t*.62);for(let l=0;l<6;l++){let u=l*Math.PI*2/6,d=Math.cos(u)*c,f=r.length,p=4+e*6+(l+1)%6;n.push(Math.sin(u)*c,o+d*Math.cos(s),a+d*Math.sin(s)),r.push(1+t),e<8&&i.push(f,p,f+6,p,p+6,f+6)}}let a=new hc;a.setAttribute(`position`,new rc(n,3)),a.setAttribute(`flow`,new rc(r,1)),a.setIndex(i),a.computeBoundingBox(),a.computeBoundingSphere();let o={value:0},s=new gl(a,new sf({side:2,uniforms:{clock:o,impact:{value:-.47}},vertexShader:`
      attribute float flow;
      varying vec3 v;
      void main(){
        v=vec3(position.x,position.z,flow);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      uniform float clock,impact;
      varying vec3 v;
      void main(){
        vec3 color;
        if(v.z<.5){
          vec2 offset=v.xy-vec2(0.,impact);
          float d=length(offset);
          float edge=max(abs(v.x),abs(v.y));
          float glint=sin(14.*d-4.*clock+.29*sin(7.*v.x+2.*clock));
          float light=smoothstep(.86,.99,glint)*(1.-smoothstep(.15,1.48,d));
          float sky=sin(5.*v.x+3.*v.y+clock)+sin(8.*v.y-1.36*clock);
          color=mix(vec3(.026,.208,.204),vec3(.143,.476,.39),.52+.19*sky);
          color*=1.-.52*smoothstep(.91,1.19,edge);
          color+=vec3(.22,.31,.25)*light+vec3(.61,.71,.58)*(1.-smoothstep(.04,.16,d));
          color+=vec3(.21,.25,.18)*smoothstep(1.7,1.95,sky);
        }else{
          float stream=.53+.21*sin(25.*v.z-clock*10.)+.24*cos(65.*v.x);
          color=mix(vec3(.054,.327,.352),vec3(.76,.94,.82),stream);
        }
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`}));return s.name=`Agua de la fuente`,s.position.set(e.x,0,e.z),s.scale.set(e.w/3.18,e.h/1.13,e.d/3.18),{mesh:s,clock:o}}var sw=0,cw=3,lw=7;function uw(e){return()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296}function dw(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`),n=uw(79),r=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)};r(0,0,512,256,`white`);for(let e=0;e<lw;e++){t.save(),t.translate(e%4*128,Math.floor(e/4)*128),t.beginPath(),t.rect(0,0,128,128),t.clip(),r(0,0,128,128,`#f8f6f1`);for(let e=0;e<10;e++)for(let t=-(e%2)*14;t<128;t+=28)r(t+1,e*13,27,12,n()<.48?`#ffffff49`:`#7547250c`),n()<.15&&r(t+2,e*13+1,26,10,`#8258440d`);let i=t.createLinearGradient(0,0,0,128);if(i.addColorStop(0,`#ffe9c900`),i.addColorStop(.6,`#84493809`),i.addColorStop(1,`#6a433033`),t.fillStyle=i,t.fillRect(0,0,128,128),e!==sw&&(r(0,10,128,6,`#96654872`),r(0,2,128,7,`#fffdf3`),e===2||e===5))for(let e=12;e<126;e+=21)r(e+3,19,7,9,`#7443314d`),r(e,16,6,6,`#84563e`);let a=(e,n,r,i,a)=>{t.fillStyle=a,t.beginPath(),t.arc(e,n+r/2,r/2,Math.PI,2*Math.PI),t.lineTo(e+r/2,n+i),t.lineTo(e-r/2,n+i),t.fill()};function o(t,n,i,o,s=!1){if(s)a(t,n-5,i+9,o+5,`#fffae4`),a(t,n,i,o,`#88593d`),a(t+1,n+1,i-4,o-1,`#4e342e`);else if(r(t-i/2-4,n-5,i+8,5,`#a47147`),r(t-i/2,n,i,o,`#644336`),r(t-i/2+3,n+3,i-3,o-3,`#462f27`),e===2||e===5)for(let e=6;e<o;e+=5)r(t-i/2+4,n+e,i-4,2,`#ac7753`);r(t-i/2-3,n+o+3,i+9,4,`#915d4388`),r(t-i/2-5,n+o,i+10,4,`#fff9e6`)}if(e===1||e===2)o(34,40,18,33,e===1),o(92,40,18,33,e===1);else if(e===cw){r(0,16,128,8,`#b57652`);for(let e=8;e<126;e+=16)r(e,16,8,7,`#f7d8ac`);for(let e of[30,64,98])o(e,39,16,49,!0);r(0,102,128,6,`#936446`),r(0,98,128,5,`#fffce7`)}else if(e===4)o(35,47,10,24),o(92,47,10,24);else if(e===5)o(65,35,25,48,!0),r(52,82,27,42,`#9b3b26`),r(53,110,25,4,`#efc88b`);else if(e===6)for(let e of[22,64,106])o(e,37,29,79,!0);t.restore()}let i=new _d(e);return i.colorSpace=dr,i}function fw(e=!1){let t=[],n=[],r=[],i=[],a=uw(572),o=(e,t)=>e+(t-e)*a(),s=0,c=(e,t,n)=>s===0?[e,t,n]:s===1?[-n,t,e]:[n,t,-e],l=new X(0xffdfb1),u=[0xf1ce9b,0xf5dfb9,0xe6b77d,0xf1c794,0xe1b88e,0xffe6bc];function d(e,t,n){return new X(e).multiplyScalar(t).lerp(l,n)}function f(e,a,o,s,l,u=lw,d=1){let f=t.length/3;for(let n of[e,a,o,s])t.push(...c(...n));for(let e of[d,d,1,1])for(let t of[l.r,l.g,l.b])n.push(Math.min(255,Math.round(t*e*255)));let p=u%4*128+3,m=Math.floor(u/4)*128+3;r.push(p/512,1-(m+122)/256,(p+122)/512,1-(m+122)/256,(p+122)/512,1-m/256,p/512,1-m/256),i.push(f,f+1,f+2,f,f+2,f+3)}let p=[[1,.45,.79],[.79,1,.45],[.45,.49,1]];function m(e,t,n,r,i,a,o,c,l=lw,u=lw){let m=e-n/2,h=e+n/2,g=t+r/2,_=t-r/2,v=e=>d(o,p[s][e],c),y=l===lw?1:.77;f([m,i,g],[h,i,g],[h,a,g],[m,a,g],v(0),l,y),f([h,i,g],[h,i,_],[h,a,_],[h,a,g],v(1),u,y),f([m,i,_],[m,i,g],[m,a,g],[m,a,_],v(2),u,y),f([m,a,g],[h,a,g],[h,a,_],[m,a,_],d(o,1.17,c))}function h(e,t,n,r,i){m(e,t,r,r,-.1,n-3.1,0xe6b889,i,4,4),m(e,t,r+.34,r+.34,n-3.1,n,0xffdb9e,i,cw,cw),m(e,t,r+.49,r+.49,n,n+.19,0xf6d8a8,i);let a=r*.45;for(let o of[-a,0,a])if(m(e+o,t+a,r*.19,.48,n+.19,n+.81,0xebc291,i),o!==a)for(let s of[-a,a])m(e+s,t+o,.48,r*.19,n+.19,n+.81,0xebc291,i)}function g(e,t,n,r){let i=o(.5,.78);for(let a=0;a<5;a++){let s=(n,r,i)=>{let a=n*2*Math.PI/5;return[e+r*Math.cos(a),i,t+r*Math.sin(a)]},c=s(a,i,n-3.3),l=s(a+1,i,n-3.3),u=d(4610113,o(.64,1.22),r);f(s(a+1,.32,n-5.8),s(a,.32,n-5.8),c,l,u,lw,.63),f(l,c,s(a,.04,n),s(a+1,.04,n),u,lw,.83)}}function _(e,t,n,r,i){for(let i of[-1,1])m(e+i*r*.46,t,.085,.085,n,n+1.23,7422501,.05);let a=e-r*.5,o=e+r*.5;f([a,n+1.18,t+.19],[o,n+1.18,t+.19],[o,n+1.48,t-1.6],[a,n+1.48,t-1.6],d(i,1.24,.04)),f([a,n+.95,t+.19],[o,n+.95,t+.19],[o,n+1.18,t+.19],[a,n+1.18,t+.19],d(i,.82,.04))}function v(e,t,n,r){let i=d(9724220,.84,.03);for(let r=0;r<5;r++){let a=(r,i)=>{let a=r*2*Math.PI/5,o=.19-.06*i;return[e+o*Math.cos(a)-.62*(1-i),n*i,t+o*Math.sin(a)]};f(a(r+1,0),a(r,0),a(r,1),a(r+1,1),i,lw,.58)}for(let i=0;i<10;i++){let a=i*Math.PI*.76+r,o=Math.sin(a),s=Math.cos(a),c=i%3==0,l=c?1.27:1.75+.42*Math.cos(i),u=(r,i,a)=>[e+o*r*l+s*i,n+a,t+s*r*l-o*i],p=c?1.14:.46+.22*Math.sin(i),m=c?.88:-.87+.34*Math.cos(i),h=u(0,0,0),g=u(1,0,m),_=u(.56,0,p+.1);for(let e of[-1,1]){let t=u(.56,e*.285,p-.1),n=e===1?8950850:6191421;f(h,_,g,t,d(n,.75,.03)),f(t,g,_,h,d(n,1,.04))}}}for(s=0;s<3;s++)for(let t=0;t<3;t++){let n=t===2,r=s===0,i=(r?_y:gy)+5.2+t*8.15,c=_y-1.6-t*1.35,l=r?-i:s===1?-i+2:-c,d=r?i:s===1?c:i-2,f=t*(r?2.36:2.05);for(let c=l;c<d-.6;){let l=o(3.55,6.65),d=c+l*.5,p=o(3.75,5.2);c+=l+o(.04,.65);let h=-i+o(-1.22,1.16),g=[.055,.2,.4][t],v=u[Math.floor(a()*u.length)],y=s===1?d:-d,b=r?0:Math.max(0,y-6)*.18,x=f+o(4.5,7.25)+(r?Math.min(1.45,Math.abs(d)/13):0)-b,S=e&&r&&Math.abs(d)<13?Math.min(x,t===0?6.24:t===1?8.21:x):x;if(n){m(d,h,l,p,-.2,S,v,g,sw,sw),a()>.56&&m(d+.4,h,l*.55,p-.5,S,S+o(1,2.4),v,g,4,sw);continue}let C=S-2.85,w=a()>.48?.25:1.04,T=[1,1,2,4,5,6][Math.floor(a()*6)];if(m(d,h,l,p,-.2,C,v,g,sw,sw),m(d,h+w*.43,l-w,p-w,C,S,v,g,T===6&&l>5.7?2:T,4),a()>.56){let e=l*.44;m(d-l*.14,h-.57,e,p*.52,S,S+1.79,v,g,4,sw)}else t===0&&(m(d,h+p*.5-.15,l-w,.21,S,S+.32,0xffdfac,g),l>5.3&&_(d-.28,h+.22,S,2.85,d<0?0xb05132:2652025))}}if(!e){s=0,h(-10.9,-25.1,11.65,3.8,.12),h(8.7,-23.9,10.3,3.65,.095),h(16.6,-34.2,14.4,4.2,.33),m(1,-34,11,5,0,9.3,0xf6cc96,.27,sw,sw);for(let e of[-2.6,1,4.6])m(e,-34,3.6,5,9.3,12.1,0xffe6bc,.25,6,6);m(1,-34,11.2,5.3,12.1,12.38,0xffdc99,.28),m(1,-35,5.9,3,12.38,13.1,0xffe6be,.3),s=1,h(1.6,-24,11.65,3.9,.13),h(-16.9,-29,12.3,3.7,.24),s=2,h(-4.3,-23.7,10.6,3.55,.14),h(11.9,-31,13.6,4,.28)}for(s=1;s<=2;s++){let t=s===1?1:-1;m(15.6*t,-22.3,5.2,4.3,.1,5.35,0xdbaf7d,.17,4,4),m(18*t,-27.1,4.6,4,.1,4.86,0xf3cb8b,.25,1,4),m(14.5*t,-27.6,3.9,4.3,.1,6.45,0xf3d494,.28,2,1),m(21.3*t,-31.6,4.4,4,.1,4.25,0xe7bf95,.32,4,4),e||g(18*t,-25.1,6.83,.12)}for(s=0;s<3;s++){let t=s===0?_y:gy;if(m(0,-t-12.6,s===0?72:31,24,-.35,1.9,0xc39a6f,.13),!e){v([-6.15,9.3,-1.45][s],-t-1.6,[7.64,6.1,6.8][s],s*.71);for(let e of[-10.6,4.8,11.4])g(e,-t-1.27,o(6.6,8.75),.057),e===4.8&&g(e+1.18,-t-1.62,6.8,.055)}}let y=new hc;return y.setIndex(i),y.setAttribute(`position`,new rc(t,3)),y.setAttribute(`uv`,new rc(r,2)),y.setAttribute(`tint`,new ec(n,3,!0)),y}function pw(e=!1){let t=new sf({uniforms:{atlas:{value:dw()}},vertexShader:`
      attribute vec3 tint;
      varying vec3 stone;
      varying vec2 tile;
      varying float mist;
      void main(){
        stone=tint;
        tile=uv;
        vec4 v=modelViewMatrix*vec4(position,1.);
        mist=.012+.275*smoothstep(12.,56.,length(v.xyz));
        gl_Position=projectionMatrix*v;
      }`,fragmentShader:`
      uniform sampler2D atlas;
      varying vec3 stone;
      varying vec2 tile;
      varying float mist;
      void main(){
        vec3 wall=texture2D(atlas,tile).rgb*stone;
        gl_FragColor=vec4(mix(wall,vec3(.93,.68,.49),mist),1.);
        #include <colorspace_fragment>
      }`}),n=new gl(fw(e),t);return n.name=`Jerusalem beyond the Fish Gate`,n}function mw(e,t,n,r,i){let a=127,o=()=>(a=a*16807%0x7fffffff)/0x7fffffff,s=t*2,c=r-n;e.save(),e.fillStyle=`#bd8959`,e.fillRect(-t,n,s,c);for(let a=n;a<r;){let n=.51+o()*.28;for(let r=-t-o();r<t;){let t=.68+o()*.84,s=r+.014,c=r+t-.014,l=a+.013,u=a+n-.014,d=(i(r,a)?74:68)+o()*6.7,f=.032+o()*.104,p=.03+o()*.095;if(e.fillStyle=`hsl(`+(32+o()*6)+` `+(54+o()*14)+`% `+d+`%)`,e.beginPath(),e.moveTo(s+f,l),e.lineTo(c-p,l),e.lineTo(c,l+p*.72),e.lineTo(c,u-f*.65),e.lineTo(c-f,u),e.lineTo(s+p,u),e.lineTo(s,u-p*.7),e.lineTo(s,l+f*.66),e.closePath(),e.fill(),e.beginPath(),e.moveTo(s,l+f*.66),e.lineTo(s+f,l),e.lineTo(c-p,l),e.lineTo(s+f+.05,l+.04),e.lineTo(s+.05,u-p*.7),e.fillStyle=`#fff4c992`,e.fill(),e.beginPath(),e.moveTo(s+p,u),e.lineTo(c-f,u),e.lineTo(c,u-f*.65),e.lineTo(c,l+p*.72),e.lineTo(c-.035,u-f*.79),e.lineTo(c-f-.03,u-.041),e.fillStyle=`#985d3564`,e.fill(),o()<.52){let r=l+n*(.22+o()*.37),i=s+t*(.15+o()*.38),a=t*(.12+o()*.24);e.fillStyle=o()<.52?`#fff1c434`:`#ac67311b`,e.beginPath(),e.moveTo(i-.07,r+.08),e.lineTo(i+.035,r),e.lineTo(i+a+.11,r+.015),e.lineTo(i+a,r+.08),e.lineTo(i+.05,r+.12),e.fill()}if(o()<.092){let n=s+(.17+o()*.57)*t,r=o()>.5?1:-1;e.beginPath(),e.moveTo(n,u),e.lineTo(n+.084*r,u-.14),e.lineTo(n+.048*r,u-.175),e.lineTo(n+.172*r,u-.33),e.lineTo(n+.075*r,u-.176),e.lineTo(n+.12*r,u-.14),e.lineTo(n+.05*r,u),e.fillStyle=`#88502f74`,e.fill()}r+=t}a+=n}for(let r=0;r<s*c*.053;r++){let r=o()*s-t,i=o()*c+n,a=.7+o()*2.2,l=o()>.28,u=e.createRadialGradient(r,i,0,r,i,a);u.addColorStop(0,l?`#ffe5aa59`:`#9c603322`),u.addColorStop(1,l?`#ffe5aa00`:`#9c603300`),e.fillStyle=u,e.fillRect(r-a,i-a,a*2,a*2)}for(let r=0;r<s*c*2;r++){let r=o()*s-t,i=o()*c+n;e.fillStyle=o()<.48?`#95532430`:`#fff7d477`,e.beginPath(),e.moveTo(r,i),e.lineTo(r+o()*.14,i-.041),e.lineTo(r+.038,i+.022),e.fill()}e.restore()}var hw=60,gw=-10,_w=1.875;function vw(e,t,n){if(!e||e.y>=2.35)return!1;let r=e.grip?.hands;return r&&Math.abs(r.x-n.x)<=n.w*.5&&Math.abs(r.z-n.z)<=n.d*.5?!1:h8(e,t,n,1.84)}function yw(e){let n=m6.filter(e=>!t||e.z!==-10).map(e=>({left:e.l,right:e.r,top:e.t,bottom:e.b})),r=document.createElement(`canvas`),i=r.width=1024,a=r.height=1536,o=r.getContext(`2d`),s=hw;if(o.scale(i/36,a/s),o.translate(18,40),mw(o,18,-40,20,(e,t)=>Math.abs(e+.6)<1.9||Math.abs(t-.72)<1.5||Math.abs(t-13)<1.8||Math.abs(t+8.84)<1.72||Math.abs(Math.abs(e+.6)-10.45)<1.44||Math.abs(t+21.15)<1.07||Math.abs(t-a6.z)<1.55||Math.abs(e-12.31)<1.73&&t<-21),t){o.save(),o.translate(a6.x,a6.z);for(let[e,t]of[[3.48,`#99532b`],[3.29,`#ffe7b0`],[3.15,`#2f7670`],[2.85,`#eec891`]])o.fillStyle=t,o.fillRect(-e*.5,-e*.5,e,e);for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++)o.save(),o.translate(e*.4,t*.4),o.rotate(T3/4),o.fillStyle=Math.abs(e)+Math.abs(t)===3?`#36776c`:e*t%2?`#a95b37`:`#ffedbc`,o.fillRect(-.132,-.132,.264,.264),o.restore();o.restore()}for(let e of c6)o.strokeStyle=`#a03c21`,o.lineWidth=.09,o.beginPath(),o.arc(e.x,e.z,.68,0,2*T3),o.stroke(),o.strokeStyle=`#ffe3b5`,o.lineWidth=.055,o.beginPath(),o.arc(e.x,e.z,.56,0,2*T3),o.stroke();for(let e=0;e<18;e++){let t=.04*(e+1);o.fillStyle=`#572b1807`;for(let e of n)o.fillRect(e.left-t,e.top-t,e.right-e.left+t*2,e.bottom-e.top+t*2);o.strokeStyle=`#572b1809`,o.lineWidth=t*2,o.strokeRect(-18,-40,36,s)}let c=document.createElement(`canvas`);c.width=i,c.height=a;let l=c.getContext(`2d`);l.scale(i/36,a/s),l.translate(18,40),l.fillStyle=`#513449`,l.fillRect(-18,-40,36,3.15),l.fillRect(-18,-40,2.4,s),t&&l.fillRect(a6.x-2,a6.z-1.6,4,3.2);for(let e of l6)l.fillRect(e.x-.32,e.z-.31,.64,.65);for(let e of c6)l.beginPath(),l.ellipse(e.x-.09,e.z+.14,.37,.45,.58,0,T3*2),l.fill();for(let e of _6)l.fillRect(e.x-1.6,e.z-1.3,3.8,1.5);let u=new q,d=new Float32Array(2*Math.max(...e.map(e=>e.geometry.getAttribute(`position`).count)));for(let{geometry:t,matrix:n}of e){let e=t.index;for(let e=0;e<t.getAttribute(`position`).count;e++)u.fromBufferAttribute(t.getAttribute(`position`),e).applyMatrix4(n),d[e*2]=u.x-u.y*aC.x/aC.y,d[e*2+1]=u.z-u.y*aC.z/aC.y;for(let t=0;t<e.count;t+=3){let n=e.getX(t)*2,r=e.getX(t+1)*2,i=e.getX(t+2)*2;l.beginPath(),l.moveTo(d[n],d[n+1]),l.lineTo(d[r],d[r+1]),l.lineTo(d[i],d[i+1]),l.closePath(),l.fill()}}o.setTransform(1,0,0,1,0,0),o.globalAlpha=.38,o.drawImage(c,0,0),c.width=c.height=1;let f=new _d(r);return f.colorSpace=dr,f}function bw(){let e=[],n=[],r=[],a=new X,o=[];function s(t,i,o=1){let s=e.length/3;a.setHex(i).multiplyScalar(o),e.push(...t);for(let e=0;e<4;e++)n.push(a.r,a.g,a.b);r.push(s,s+1,s+2,s+2,s+3,s)}function c(e,t,n,r,i,a,o){let c=e-r*.5,l=e+r*.5,u=n-a*.5,d=n+a*.5,f=t+i;s([c,t,d,l,t,d,l,f,d,c,f,d],o),s([l,t,u,c,t,u,c,f,u,l,f,u],o,.65),s([c,t,u,c,t,d,c,f,d,c,f,u],o,.83),s([l,t,d,l,t,u,l,f,u,l,f,d],o,.69),s([c,f,d,l,f,d,l,f,u,c,f,u],o,1.22),s([c,t,u,l,t,u,l,t,d,c,t,d],o,.57)}for(let e of[-1,1]){for(let n=-38;n<20;n+=4)if(t&&n>i.north&&n<i.south){let t=e*18.18;c(t,2.84,n,.95,.18,4,0xe7bd87),c(t,2.99,n,.88,.13,4,0xb37145),c(e*19.55,2.15,n,2.3,.55,4,7820609);for(let t of[n-1.7,n+1.7])c(e*19.51,-.47,t,2.27,2.66,.47,6636603);c(e*19.31,-.85,n,.28,3.41,4,4272948);for(let t=-1;t<=1;t++)c(e*19.04,-.42,n+t*.62,.1,2.52,.1,3156521)}else c(e*18.34,0,n,.7,2.7,4,0xcba06e),c(e*18.3,2.7,n,.9,.16,4,0xe5b881),c(e*18.23,0,n-1.7,.67,2.97,.6,0xe3b883);let n=e<0?-40:20;for(let t=-16;t<18;t+=4)c(t,0,n+e*.36,4,3.12,.73,0xdeae76),c(t,3.12,n+e*.36,4,.21,.97,0xebc288),(e>0||Math.abs(t-1.7)>2.7)&&c(t-1.7,0,n+e*.18,.56,3.67,.67,0xd3a677)}if(t){c(0,-.37,-10,4.58,.324,8.025,9463625);for(let e of[-1,1]){c(e*3.93,-.5,-6.84,1.86,.286,1.7,9925977);for(let t of[-6,-14]){let n=e*2.15;c(n,.88,t,.67,.104,.62,0x996c39),c(n,1.02,t,.68,.18,.62,1205097),c(n,1.2,t,.71,.047,.63,0xebbc67)}}}for(let t of p6){if(t.key!==`N_CasaEsquina`)continue;let n=Math.abs(Math.sin(t.yaw))>.5,r=n?t.d:t.w,i=n?t.w:t.d,a=r*(r>6?.245:.28),s=Math.round(i/.99),l=i/s,u=e.length/3;for(let e of[-1,1]){let o=e*(r*.51-a*.5),u=(e,r,i,a,s,l)=>c(t.x+(n?e:o),r,t.z+(n?o:e),n?s:i,a,n?i:s,l);u(0,1.781,a-.019,.11,i,0xa47049);for(let e=0;e<s;e++)u((e+.5)*l-i*.5,1.891,a,.102,l-.019,[0xe8c390,0xe2b883,0xeac999][e%3])}o.push({start:u,end:e.length/3,area:t,hidden:!1})}let l=new hc,u=new rc(e,3);return l.setAttribute(`position`,u),l.setAttribute(`color`,new rc(n,3)),l.setIndex(r),{mesh:new gl(l,new il({vertexColors:!0})),uncover:function(t,n){for(let r of o){let i=!vw(n,t.position,r.area);if(r.hidden!==i){r.hidden=i;for(let t=r.start;t<r.end;t++)u.setY(t,i?-1:e[3*t+1]);u.addUpdateRange(r.start*3,(r.end-r.start)*3),u.needsUpdate=!0}}}}}function xw(){let e=document.createElement(`canvas`);e.width=4,e.height=256;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,256);n.addColorStop(0,`#548fc8`),n.addColorStop(.57,`#9bcee2`),n.addColorStop(.88,`#f3d9ac`),n.addColorStop(1,`#ffdea3`),t.fillStyle=n,t.fillRect(0,0,4,256);let r=new _d(e);return r.colorSpace=dr,r}function Sw(e,n){e.background=xw();let r=pw();r.scale.set(1.47,1.05,1.37*hw/40),r.position.z=gw;let{mesh:a,uncover:o}=bw(),s=t?void 0:ow(),c=t?iw(e):void 0,l=TC(c?.plants);e.add(r,a),s&&e.add(s.mesh);let u=aw(r),d=aw(a);n.updateMatrixWorld(!0);let f=(e,r)=>n.getObjectByName(e+(t?r?`_0`:`_1`:r?`_alta`:`_baja`)),p=f(p6[0].key,!1),m=p.material.map,h=p.geometry.hasAttribute(`color`),g=oC(m,!0);g.vertexColors=h;let _=oC(m,!0);_.vertexColors=h,_.vertexShader=`attribute float roofLimit; varying float belowRoof;
`+_.vertexShader.replace(`positionView = mvPosition.xyz;`,`positionView = mvPosition.xyz; belowRoof = roofLimit - (instanceMatrix * vec4(transformed,1.)).y;`),_.fragmentShader=`varying float belowRoof;
`+_.fragmentShader.replace(`gl_FragColor = vec4(color * ao,1.);`,`if(belowRoof < 0.)discard; gl_FragColor = vec4(color * ao,1.);`);let v=oC(m,!0),y=new q;v.vertexColors=h,v.defines.TREE_CLEARANCE=1,v.uniforms.focus={value:y};let b=new Map,x=[];function S(t,n,r){let i=f(t,n),a=b.get(i.name);if(!a){let n=t===`N_Mercado`||t===`N_CasaEsquina`||t===`E03`,o=p6.filter(e=>e.key===t).length;n&&i.geometry.setAttribute(`roofLimit`,new su(new Float32Array(o),1)),a=new hu(i.geometry,n?_:r||t===`P05`?v:g,o),a.frustumCulled=!1,a.name=i.name,e.add(a),b.set(i.name,a)}return a}let C=new q(0,1,0),w=p6.map(e=>{let t=f(e.key,!0),n=new cs().setFromObject(t,!0).getSize(new q),r=Math.abs(Math.sin(e.yaw))>.5,i=new Y().compose(new q(e.x,e.y??0,e.z),new K().setFromAxisAngle(C,e.yaw),new q((r?e.d:e.w)/n.x,e.h/n.y,(r?e.w:e.d)/n.z)),a=[!1,!0].map(t=>{let n=f(e.key,t),r=new Y().multiplyMatrices(i,n.matrixWorld);return t||x.push({geometry:n.geometry,matrix:r}),{matrix:r,mesh:S(e.key,t,e.tree)}}),o=new cs;for(let{mesh:e,matrix:t}of a)e.geometry.boundingBox||e.geometry.computeBoundingBox(),o.union(e.geometry.boundingBox.clone().applyMatrix4(t));return{site:e,levels:a,bounds:o,high:!1}}),T=wC(l.map(e=>{let t=new Y().compose(new q(e.x,e.y??0,e.z),new K().setFromAxisAngle(C,e.yaw),new q(...e.stretch??[1,1,1]));return[!1,!0].map(n=>{let r=f(e.key,n),i={geometry:r.geometry,matrix:t.clone().multiply(r.matrixWorld)};return!n&&!e.small&&x.push(i),i})}),g);e.add(T.mesh);let E=yw(x),D=new il({map:E}),O=hw+.4;function k(t,n){let r=new wd(36.4,n-t),i=r.getAttribute(`uv`);for(let e=0;e<i.count;e++)i.setY(e,.5+(gw-n+i.getY(e)*(n-t))/O);let a=new gl(r,D);a.rotation.x=-T3/2,a.position.z=(t+n)/2,e.add(a)}t?(k(-40.2,i.north),k(i.south,20.2)):k(-40.2,20.2);let A=new yu,j=new Y,M={near:0,far:0},N=-1;return{update:function(e,n,r,i=0){s&&(s.clock.value=i),c?.update(i);let a=n===`low`?0:n===`medium`?1:2;a!==N&&(v.uniforms.quality.value=_.uniforms.quality.value=g.uniforms.quality.value=N=a,m.anisotropy=E.anisotropy=2**a,m.needsUpdate=E.needsUpdate=!0),r?y.set(r.x,r.y+1,r.z).applyMatrix4(e.matrixWorldInverse):y.set(0,0,1),o(e,r),A.setFromProjectionMatrix(j.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse)),u(A),d(A);for(let e of b.values())e.count=0;M.near=M.far=0;let f=e.position;for(let e=0;e<l.length;e++){let t=l[e],n=T.items[e];if(n.active=-1,!A.intersectsBox(n.bounds)||t.clearance&&r&&h8(r,f,t,t.clearance))continue;let i=n.bounds.distanceToPoint(f);t.small&&i>[14,20,28][a]||(n.high=i<[3.5,6.5,12][a]+(n.high?1.3:0),n.active=+!!n.high)}T.commit();for(let e of w){let n=e.site;if(!A.intersectsBox(e.bounds))continue;e.high=Math.hypot(Math.max(0,Math.abs(n.x-f.x)-n.w*.5),Math.max(0,Math.abs(n.z-f.z)-n.d*.5))<(t&&!n.tree&&!n.key.startsWith(`P`)?[7.5,13,22]:n.tree?[2,6,13]:[3,10,19])[a]+(e.high?1.3:0);let i=e.levels[+!!e.high],o=i.mesh.geometry.getAttribute(`roofLimit`);if(o){let e=vw(r,f,n)?_w:10;o.getX(i.mesh.count)!==e&&(o.setX(i.mesh.count,e),o.needsUpdate=!0)}i.mesh.setMatrixAt(i.mesh.count++,i.matrix),e.high?M.near++:M.far++}for(let e of b.values())e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0)},stats:M,dispose(){c?.dispose(),e.remove(T.mesh),T.mesh.geometry.dispose();for(let e of b.values())e.geometry.dispose(),e.dispose();for(let e of[a,r])e.geometry.dispose(),Array.isArray(e.material)||e.material.dispose();for(let e of[g,_,v,D])e.dispose();E.dispose(),m.dispose()},visible:(e,t)=>{let n=e.position,r=t.x-n.x,i=t.z-n.z;return Math.abs(r)+Math.abs(i)<4||b6(n,r,i,0,Math.max(n.y,t.y+1.6,2.2),!0)>.99}}}function Cw(e){let t=[];for(let n of e)for(let r of[n.left,n.right]){t.push({x:r,z:n.top},{x:r,z:n.bottom});for(let i of e)if(!(r<=i.left||r>=i.right))for(let e of[i.top,i.bottom])e>n.top&&e<n.bottom&&t.push({x:r,z:e})}return t}function ww(e,t,n){let r=Cw(e),i=t+3+2*r.length+10*e.length,a=[],o=new Float64Array(i),s=new Float64Array(i),c=1e-9;return{x:o,z:s,capacity:i,cast(i,l=1/0){let u=i.fov*.5,d=Math.sin(i.yaw),f=Math.cos(i.yaw),p=i.range*i.range;a.length=0;for(let e=0;e<=t;e++)a.push(u*(2*e/t-1));function m(e,t,n=!1){let r=Math.atan2(e*f-t*d,e*d+t*f);Math.abs(r)>=u||(n?a.push(Math.max(-u,r-c),Math.min(u,r+c)):a.push(r))}for(let e of r){let t=e.x-i.x,n=e.z-i.z;t*t+n*n<=p&&m(t,n,!0)}function h(e,t,n,r){if(e*e>p)return;let i=Math.sqrt(p-e*e);i>t&&i<n&&(r?m(e,i):m(i,e)),-i>t&&-i<n&&(r?m(e,-i):m(-i,e))}let g=l-i.z;g<i.range&&h(g,-1/0,1/0,!1);for(let t of e){let e=t.left-i.x,n=t.right-i.x,r=t.top-i.z,a=t.bottom-i.z;e>i.range||n<-i.range||r>i.range||a<-i.range||(h(e,r,a,!0),h(n,r,a,!0),h(r,e,n,!1),h(a,e,n,!1),g>r&&g<a&&(e*e+g*g<p&&m(e,g),n*n+g*g<p&&m(n,g)))}a.sort((e,t)=>e-t);for(let e=0;e<a.length;e++){let t=i.yaw+a[e],r=Math.sin(t),c=Math.cos(t),u=n(i,r,c,c>0?Math.max(0,Math.min(i.range,(l-i.z)/c)):i.range);o[e]=i.x+r*u,s[e]=i.z+c*u}return a.length}}}var Tw=`
  vec4 guardInk(float d,float margin,float pursuit,float alert,float emphasis){
    float aa=clamp(fwidth(margin)*.65,.006,.12);
    float feather=clamp(fwidth(d)*.7,.015,.25);
    vec2 zone=smoothstep(vec2(pursuit,alert)-feather,vec2(pursuit,alert)+feather,vec2(d));
    vec3 amber=vec3(1.,.675,.06),orange=vec3(.99,.31,.06),red=vec3(.79,.07,.155);
    vec3 ink=mix(mix(red,orange,zone.x),amber,zone.y);
    float bandEdge=min(abs(d-pursuit),abs(d-alert));
    float ring=1.-smoothstep(.0,.075+feather,bandEdge);
    float edge=1.-smoothstep(.0,.10+aa,margin);
    float stroke=max(edge,ring);
    float a=.31-.055*zone.y+.085*emphasis+.43*stroke;
    return vec4(ink,a*smoothstep(-aa,aa,margin));
  }`,Ew=[...m6.filter(e=>e.h>=1.3&&!e.thin).map(e=>({left:e.l,right:e.r,top:e.t,bottom:e.b})),{left:-18,right:18,top:-40,bottom:20}],eT=()=>ww(Ew,48,(e,t,n,r)=>b6(e,t*r,n*r,0,1.3,!0)*r);function tT(e){let n=eT(),r=9*n.capacity+6*l7.length+1440,a=e=>new Es(new Float32Array(r*e),e).setUsage(_r),o=a(3),s=a(4),c=a(1),l=new hc;l.setDrawRange(0,0),l.setAttribute(`position`,o),l.setAttribute(`payload`,s),l.setAttribute(`surfaceKind`,c);let u=n6.map(e=>new q(e.x,e.z,T6));t&&u.push(new q(a6.x,a6.z,c7));let d=new gl(l,new sf({transparent:!0,side:2,depthWrite:!1,forceSinglePass:!0,uniforms:{bands:{value:new q(m5.pursuit,m5.alert,m5.sight)},cutoff:{value:Math.cos(m5.fov*.5)},crossDeck:{value:7},quiet:{value:u}},defines:{REFUGES:u.length},vertexShader:`
      attribute vec4 payload;
      attribute float surfaceKind;
      varying vec4 pose;
      varying vec2 xz,area;
      void main(){
        pose=payload;
        if(surfaceKind>.5)pose.zw=vec2(sin(payload.z),cos(payload.z));
        xz=position.xz;
        area=vec2(surfaceKind,payload.w);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec4 pose;
      varying vec2 xz,area;
      uniform vec3 bands,quiet[REFUGES];
      uniform float cutoff,crossDeck;
      ${Tw}
      void main(){
        ${t?`if(xz.y>${i.north}.0&&xz.y<${i.south}.0&&abs(xz.x)>${i.passage})discard;`:``}
        if(area.x<.5){gl_FragColor=pose;return;}
        vec2 ray=xz-pose.xy;
        float d=length(ray);
        bool across=area.x>2.5;
        float margin=min((across?crossDeck:bands.z)-d,dot(ray,pose.zw)-cutoff*d);
        vec4 ink=guardInk(d,margin,across?-1.:bands.x,bands.y,area.y);
        if(area.x<1.5){
          for(int i=0;i<REFUGES;i++){
            vec2 offset=xz-quiet[i].xy;
            float radius=quiet[i].z;
            ink.a*=smoothstep(radius*radius,(radius+.12)*(radius+.12),dot(offset,offset));
          }
        }
        gl_FragColor=ink;
      }`}));d.name=`Court signals`,d.frustumCulled=!1,d.renderOrder=2,e.add(d);let f=0;return{guard:function(e,t){let r=e.chasing?1:e.suspicious?.65:0;function i(t,n,i=.028,a=1){o.setXYZ(f,t,i,n),s.setXYZW(f,e.x,e.z,e.yaw,r),c.setX(f++,a)}if(t)for(let[e,t]of l7.entries()){let n=t.y+.034,r=e+2;i(t.left,t.top,n,r),i(t.left,t.bottom,n,r),i(t.right,t.bottom,n,r),i(t.left,t.top,n,r),i(t.right,t.bottom,n,r),i(t.right,t.top,n,r)}else{let t=n.cast(e);for(let r=1;r<t;r++)i(e.x,e.z),i(n.x[r-1],n.z[r-1]),i(n.x[r],n.z[r])}},dot:function(e,t,n,r,i,a){function l(e,t){o.setXYZ(f,e,i,t),s.setXYZW(f,a.r,a.g,a.b,r),c.setX(f++,0)}for(let r=0;r<20;r++){let i=r*Math.PI/10,a=i+Math.PI/10;l(e,t),l(e+n*Math.cos(i),t+n*Math.sin(i)),l(e+n*Math.cos(a),t+n*Math.sin(a))}},flush(){if(d.visible=f>0,l.setDrawRange(0,f),f)for(let e of[o,s,c])e.clearUpdateRanges(),e.addUpdateRange(0,f*e.itemSize),e.needsUpdate=!0;f=0}}}var nT=e=>e*e*(3-2*e),rT=e=>Math.max(0,Math.min(1,e));function iT(){let e=new Uint8Array(65536),t=new Float32Array(16384),n=1709;for(let r=4;r<=128;r*=2){let i=new Float32Array(r*r);for(let e=0;e<i.length;e++)n=Math.imul(n,1664525)+0x3c6ef35f>>>0,i[e]=n/4294967296-.5;let a=.69*(4/r)**.68;for(let n=0;n<128;n++){let o=n*r/128,s=Math.floor(o),c=nT(o-s),l=s*r,u=(s+1)%r*r;for(let o=0;o<128;o++){let s=o*r/128,d=Math.floor(s),f=(d+1)%r,p=nT(s-d),m=i[l+d]*(1-p)+i[l+f]*p,h=i[u+d]*(1-p)+i[u+f]*p,g=n*128+o,_=m*(1-c)+h*c;t[g]=t[g]+_*a,r===8&&(e[4*g+2]=255*rT(.5+t[g]))}}}for(let n=0;n<t.length;n++){let r=n%128,i=n-r,a=t[(i+128)%16384+(r+128-1)%128]-t[(i+16384-128)%16384+(r+1)%128];e[4*n]=255*rT(.5+t[n]),e[4*n+1]=255*rT(.5+a*1.65),e[4*n+3]=255}let r=new ru(e,128,128);return r.wrapS=r.wrapT=he,r.magFilter=be,r.minFilter=Se,r.generateMipmaps=!0,r.needsUpdate=!0,r}var aT,oT=`Flour dust`,sT=`Olive oil`;function cT(e,t,n){for(let r of[oT,sT]){let i=t.getObjectByName(r);i&&e.compile(i,n,t)}}function lT(e,t,n,r,i,a){let o=new sf({transparent:!0,depthWrite:!1,vertexShader:i,fragmentShader:a,uniforms:{eddies:{value:aT??=iT()}}}),s=new hu(new wd(2,2),o,n);return s.name=t,s.count=0,s.frustumCulled=!1,s.visible=!1,s.renderOrder=r,s.instanceMatrix.setUsage(_r),e.add(s),s}function uT(e,t){return new su(new Float32Array(t*e),e).setUsage(_r)}function dT(e,t){e.clearUpdateRanges(),e.addUpdateRange(0,t*e.itemSize),e.needsUpdate=!0}var fT=Array.from({length:16},(e,t)=>{let n=t*2.39996,r=t%4!=0;return{x:Math.cos(n),z:Math.sin(n),phase:t*.731,range:r?.92+t*7%11*.102:.2+t%3*.09,lift:r?.37+t*5%9*.103:1.04+t%5*.15,size:r?.62+t%5*.072:1.02}});function pT(e,t,n=12){let r=n*83,i=lT(e,oT,r,5,`
    attribute vec4 grain;
    varying vec2 v;
    varying vec4 style;
    void main(){
      v=position.xy;
      vec4 center=modelViewMatrix*instanceMatrix[3];
      style=grain;
      style.x*=smoothstep(.15,.83,-center.z);
      center.xy+=v*vec2(instanceMatrix[0].x,instanceMatrix[1].y);
      gl_Position=projectionMatrix*center;
    }`,`
    uniform sampler2D eddies;
    varying vec2 v;
    varying vec4 style;
    void main(){
      float alpha=style.x;
      vec3 tint=vec3(1.,.975,.88);
      float r=dot(v,v);
      if(style.w<.5){
        vec2 uv=v*.42+vec2(style.y,style.y*.43-style.z*.14);
        vec3 n=texture2D(eddies,uv).rgb;
        float flecks=texture2D(eddies,uv*2.73+style.z*.105).r;
        float density=n.r*.77+flecks*.23;
        float edge=r+(density-.5)*.85;
        float body=(1.-smoothstep(.04,1.,r))*(1.-smoothstep(.28,.99,edge));
        alpha*=body*smoothstep(.03,.61,1.-density);
        float light=clamp(.65+.37*v.y-.15*v.x+(n.g-.5)*.55+(flecks-.5)*.36,0.,1.);
        tint=mix(vec3(.79,.63,.46),vec3(1.,.987,.936),light);
      }else if(style.w<1.5){
        alpha*=1.-smoothstep(.03,.95,r);
      }else{
        // A little tied pouch in flight, with a warm shaded underside.
        float s=sin(style.y),c=cos(style.y);
        vec2 q=mat2(c,s,-s,c)*v;
        float neck=smoothstep(.04,.51,q.y);
        float width=.74-.56*neck+.22*smoothstep(.55,.78,q.y);
        float d=length(vec2(q.x/width,(q.y+.13)*1.25));
        d=min(d,max(abs(q.x)/width,abs(q.y-.63)*4.7));
        alpha*=1.-smoothstep(.88,1.,d);
        tint=mix(vec3(.66,.38,.16),tint,smoothstep(-.86,.42,q.y-q.x*.53));
        tint*=1.-.56*(1.-smoothstep(.04,.09,abs(q.y-.49)));
      }
      gl_FragColor=vec4(tint,alpha);
    }`),a=uT(4,r);i.geometry.setAttribute(`grain`,a);let o=new Y;function s(e,t,n,s,c,l,u,d,f){if(l<.008||i.count>=r)return;let p=i.count++;o.makeScale(s,c,1).setPosition(e,t,n),i.setMatrixAt(p,o),a.setXYZW(p,l,u,d,f)}return{begin(){i.count=0},flight:function(e,t,n,r,i,a,o){s(e,t,n,.221,.221,1,r*9,0,2);for(let c=1;c<=7;c++){let l=c*.015;if(l+.02>r)break;let u=.026+c%3*.028;s(e-l*i+Math.sin(c*17)*l,t-l*a-6*l*l,n-l*o+Math.cos(c*13)*l,u,u,.66-c*.078,c,.2,1)}},impact:function(e,n,r,i,a=1){if(n<0||n>=r)return;let o=n/r,c=1-Math.exp(-5.4*n),l=1-Math.exp(-3.2*n),u=1-nT(rT((o-.12)/.88)),d=a*(.2+.67*c+.26*o),f=i===`low`?10:i===`medium`?13:16,p=i===`low`?2:i===`medium`?3:4,m=e.x*3.1+e.z*1.7,h=Math.cos(m),g=Math.sin(m);for(let r=0;r<f;r++){let i=fT[r],f=i.x*h-i.z*g,_=i.x*g+i.z*h,v=i.range*a,y=t&&e.y<=0?t(e,f,_,v*1.4):v*1.4,b=Math.min(y,v*c*(.88+.23*o));if(r<3){let t=Math.min(y,c*a*(.23+r*.18));s(e.x+f*t,e.y+.13*a,e.z+_*t,d*1.15,d*.38,u*.53,m+r*.27,n,0)}let x=a*(.09+i.lift*l*(1-.46*o*o)+.06*Math.sin(3*n+i.phase)),S=i.size*d;s(e.x+f*b,e.y+x,e.z+_*b,S,S*(.8+.16*l),u*(r%4==0?.97:.76),i.phase+m*.14,n,0);for(let t=0;t<p;t++){let i=r*4+t,o=n-i%7*.021;if(o<0)continue;let c=.08+o*(1.6+i*13%23*.215-4.9*o);if(c<0)continue;let l=Math.min(y,o*(1.15+i*17%19*.132)*a),d=l*.12*(t-1.5),p=a*(.013+i%4*.007);s(e.x+f*l-_*d,e.y+c*a,e.z+_*l+f*d,p,p*1.22,.95*u*rT(c*6),0,0,1)}}},end:function(){i.visible=i.count>0,i.visible&&(dT(i.instanceMatrix,i.count),dT(a,i.count))}}}function mT(e,t,n,r){let i=lT(e,sT,24,4,`
    attribute vec4 limits;
    attribute vec2 life;
    varying vec2 v,clock;
    varying vec4 margins;
    void main(){
      v=position.xy;
      clock=life;
      vec4 point=instanceMatrix*vec4(position,1.);
      margins=vec4(point.xz-limits.xy,limits.zw-point.xz);
      gl_Position=projectionMatrix*modelViewMatrix*point;
    }`,`
    uniform sampler2D eddies;
    varying vec2 v,clock;
    varying vec4 margins;
    void main(){
      vec2 edge=min(margins.xy,margins.zw);
      float trim=smoothstep(.0,.025,min(edge.x,edge.y));
      float age=clock.x;
      float impulse=1.-smoothstep(.0,1.42,age);
      vec2 uv=v*.57+vec2(clock.y,clock.y*.31);
      vec3 n=texture2D(eddies,uv).rgb;
      float r=length(v);
      float wobble=sin(dot(v,vec2(4.,-5.))+age*2.7)*(.009+.038*impulse);
      // Bound the lobes smoothly so even the spreading rim fits on the quad.
      float warp=(n.b-.5)*.32+(n.r-.5)*.088+wobble;
      float d=r+warp*inversesqrt(1.+80.*warp*warp);
      float aa=clamp(fwidth(d),.005,.04);
      float wet=1.-smoothstep(.811-aa,.833+aa,d);
      float front=age*1.35;
      float wave=sin(22.*(r-front)+n.b*2.)*impulse*(1.-smoothstep(.03,.54,abs(r-front)));
      // Offset the reflected streaks independently from the contact patch.
      vec2 drift=vec2(.032,-.023)*age;
      float reflection=texture2D(eddies,uv*1.42+drift).b;
      float ridge=v.y-.19*v.x+.18*(n.b-.5)+.25*(reflection-.5)+.065*wave;
      float light=smoothstep(.09,.46,ridge)*(.45+.55*reflection);
      float lip=smoothstep(.61,.8,d);
      float shade=clamp(.19+.55*light+.25*reflection+.18*wave+.2*lip,0.,1.);
      vec3 hue=mix(vec3(.24,.117,.037),vec3(.75,.49,.115),shade);
      hue=mix(hue,vec3(.85,.62,.22),lip*.46);
      float sun=smoothstep(-.05,.72,v.y-v.x+.38*reflection);
      float arc=(1.-smoothstep(.009,.026+aa,abs(d-.734-.021*wave)))*sun;
      float glint=1.-smoothstep(.015,.056+aa,abs(ridge-.335));
      glint*=smoothstep(.3,.62,reflection)*smoothstep(.02,.24,.8-d);
      float spark=smoothstep(.69,.93,wave)*(.23+.65*sun);
      float sheen=clamp(arc+.82*glint+spark,0.,1.);
      hue=mix(hue,vec3(1.,.927,.67),sheen);
      hue=mix(hue,vec3(.255,.117,.018),smoothstep(.792,.823,d)*.78);
      gl_FragColor=vec4(hue,trim*wet*(.75+.17*lip+.12*sheen));
    }`),a=uT(4,24),o=uT(2,24);i.geometry.setAttribute(`limits`,a),i.geometry.setAttribute(`life`,o);let s=new Y,c=new q;return e=>{if(i.count=Math.min(e.length,24),i.visible=i.count>0,i.visible){for(let l=0;l<i.count;l++){let u=e[l],d=s5(u.age);t(a,l,u),o.setXY(l,u.age,Math.sin(u.x*3.1+u.z*1.7)),s.makeRotationX(r?r(u):-Math.PI/2),s.scale(c.set(a5*d,o5*d,1)),i.setMatrixAt(l,s.setPosition(u.x,u.y+n,u.z))}dT(i.instanceMatrix,i.count),dT(a,i.count),dT(o,i.count)}}}var hT=`<path fill="currentColor" d="M15.2 4.7c0-1.6-2.2-1.8-2.8-.2L8.7 14.8c-.5 1.5-1.2 2.5-2.5 3.8l-1.4 1.3 6.6 5.3 2.4-2.5c1-1 1.4-2.1 1.4-3.7v-4.9c0-1.5-2.1-1.6-2.4 0L12 18l-1.5-.3.9-4.3c.4-1.7 2.1-2.4 3.8-1.9Z M3.7 21.3 10.6 27l-2.4 3L1 24.7Z"/>`,gT=`<svg viewBox="0 0 32 32" aria-hidden="true">`+hT+`<g transform="translate(32 0) scale(-1 1)">`+hT+`</g><path stroke-width="1.8" d="m6 5 1.8 2.6M2.6 11l3.2 1.2M26 5l-1.8 2.6M29.4 11l-3.2 1.2"/></svg>`;function _T(e,n){let r=tT(e),i=new X,a=(e,t,n,a,o)=>r.dot(e,t,n,a,o,i),o=[`?`,`?`,`?`,`?`,...n6.map((e,n)=>t?`✦`:`ABC`[n])].map(e=>{let r=document.createElement(`span`);return r.className=e===`?`?`guard-tag`:`saint`,!t&&e!==`?`?(r.className=`saint prayer-pin`,r.dataset.letter=e,r.ariaHidden=`true`,r.innerHTML=gT):r.textContent=e,n.append(r),r}),s=new q,c=``;function l(e,t,n,r){s.set(t.x,r,t.z).project(n);let i=s.z<1&&s.z>0&&Math.abs(s.x)<.98&&Math.abs(s.y)<.96&&(r>4||x6(n.position,t)),a=(.5-s.y*.5)*le.height,o=i&&Math.abs(s.x)*innerWidth*.5<Math.min(.18*innerWidth,195)&&a<Math.max(116,.086*innerHeight+85);o&&e.className===`guard-tag`&&c!==`!`&&(c=e.textContent||`?`),e.hidden=!i||o,e.hidden||(e.style.transform=`translate3d(`+(.5+s.x*.5)*innerWidth+`px,`+a+`px,0) translate(-50%,-50%)`)}function u(e,t,n,r,i){s.set(t.x,1.82,t.z).project(n);let a=innerWidth,o=le.height;if(s.z<=0||s.z>=1||Math.abs(s.x)>.97||Math.abs(s.y)>.99){e.hidden=!0;return}let c=e6((.5+s.x*.5)*a,22,a-22),l=(.5-s.y*.5)*o,u=e6(Math.min(.22*a,.38*o),107,207);if(e.hidden=c<u+33&&l<u*.65+71||l<42||(c<a*.22||c>a*.78)&&l>o*.71,e.hidden)return;let d=e6(innerHeight*.0835,30,39),f=Math.abs(c-a*.5)<Math.min(.18*a,198)?e6(innerHeight*.086,33,46)+37:61,p=l<f+d+14&&c<a-65,m=c+(p?d*.55+12:0),h=(p?Math.max(f+d*.5+7,l-3):l-d*.5-11)+2.4*Math.sin(r);e.classList.toggle(`distant`,i>10||!x6(n.position,t)),e.classList.toggle(`beside`,p),e.style.transform=`translate3d(`+m+`px,`+h+`px,0) translate(-50%,-50%)`}let d=pT(e,(e,t,n,r)=>b6(e,t*r,n*r)*r,5),f=mT(e,(e,t,n)=>{let r=n.y>0?u7(n):void 0;r?e.setXYZW(t,r.left,r.top,r.right,r.bottom):e.setXYZW(t,-18,-40,18,20)},.041);return(e,s,p,m,h=`medium`)=>{c=``,e.sentries.forEach((t,n)=>{let i=o[n];t.canSee?(t.suspicious||t.chasing?(i.textContent=t.chasing?`!`:`?`,l(i,t,s,2.25+(t===e.roof?l7[0].y:0))):i.hidden=!0,r.guard(t,t===e.roof)):i.hidden=!0}),e.people.forEach((n,r)=>{let i=o[r+e.sentries.length],a=Math.hypot(n.x-e.player.x,n.z-e.player.z);t?a<15?l(i,n,s,2.23+.065*Math.sin(e.time*3)):i.hidden=!0:u(i,n,s,e.time*2.7+r,a),i.classList.toggle(`found`,x8(m,r))}),f(e.slicks),d.begin();for(let t of e.shots){let e=e6(t.age/.48,0,1);if(e<1){let n=t.origin;d.flight(n.x*(1-e)+t.x*e,(n.y+1.2)*(1-e)+t.y*e+6.8*e*(1-e),n.z*(1-e)+t.z*e,t.age,(t.x-n.x)/.48,(t.y-n.y-1.2+6.8*(1-2*e))/.48,(t.z-n.z)/.48)}else{let e=t.age-.48;d.impact(t,e,1.44,h),t.ring&&(i.setHex(0xffc656,`srgb-linear`),a(t.x,t.z,e*4,.3*(1-e/1.44),.048))}}if(d.end(),p){let t=e.player,n=e.travel.elevated?u7(p)?.y??0:0;i.setHex(0xef6615,`srgb-linear`);for(let e=1;e<=16;e++){let r=e/16;a(t.x+(p.x-t.x)*r,t.z+(p.z-t.z)*r,.081,.98,(t.y+1.23)*(1-r)+n*r+6.8*r*(1-r)+.03)}a(p.x,p.z,.62,.94,n+.038),i.setHex(0xffdc76,`srgb-linear`),a(p.x,p.z,.43,.98,n+.054)}n.dataset.notice!==c&&(n.dataset.notice=c),r.flush()}}function vT(e){let t=[[-.79,-9.4],[-.04,-9.8],[3.18,10.8],[3.85,11.31]],n=[],r=[],i=(e,t,i,a,o)=>{let s=new X(t);for(let[t,c,l]of[i,a,o])n.push({x:t,y:c,z:l,bone:e}),r.push(s.r,s.g,s.b)},a=Math.PI*2;for(let e=0;e<t.length;e++){let t=e===1||e===2,n=t?`#aca49c`:`#716774`,r=t?`#fff5dc`:`#c3c4ca`,o=t?`#e7d8bb`:`#869293`,s=t?`#f7ead1`:`#59616d`,c=(e,t,n,r,i)=>[n*Math.cos(a*e/6),i+r*Math.sin(a*e/6),t],l=e=>c(e,-.024,.074,.08,.125),u=e=>c(e,.07,.057,.063,.151),d=e=>[.105*Math.cos(a*e/6),.01,.158*Math.sin(a*e/6)];for(let e=0;e<6;e++)i(`shadow`,`#947548`,[0,.01,0],d(e),d(e+1)),i(`body`,e<3?r:n,[0,.134,-.16],l(e),l(e+1)),i(`body`,e<3?r:n,l(e),l(e+1),u(e)),i(`body`,e<3?r:n,l(e+1),u(e+1),u(e)),i(`body`,o,[0,.15,.123],u(e+1),u(e));let f=[0,.289,.106],p=[0,.18,.108],m=[0,.229,.173],h=[0,.232,.053];for(let e of[-1,1]){let t=[e*.056,.235,.111];i(`head`,r,f,m,t),i(`head`,s,f,t,h),i(`head`,s,p,m,t),i(`head`,o,p,t,h),i(`head`,`#281c21`,[e*.048,.242,.117],[e*.049,.23,.119],[e*.038,.236,.14]),i(`head`,`#ca7028`,[0,.238,.15],[0,.211,.207],[e*.018,.22,.148]),i(`body`,o,[0,.222,.08],[e*.049,.137,.071],[0,.152,.113]),i(`foot`,`#ad5935`,[e*.029,.078,.016],[e*.026,.015,.008],[e*.038,.015,.039]),i(`foot`,`#ad5935`,[e*.037,.015,.008],[e*.014,.015,.051],[e*.046,.015,.055]),i(`body`,n,[0,.14,-.095],[e*.064,.135,-.231],[0,.126,-.25]),i(`body`,s,[0,.14,-.095],[e*.064,.135,-.231],[e*.042,.156,-.119]);let a=[e*.049,.152,.061],c=[e*.079,.189,-.02],l=[e*.076,.116,-.054],u=[e*.053,.145,-.169];i(`wing`,r,a,c,l),i(`wing`,n,c,l,u);for(let t=0;t<4;t++){let a=t=>[e*(.049-.006*t),.137+.007*t,-.174-.009*t];i(`wing`,t===1?n:r,c,a(t),a(t+1)),i(`wing`,s,a(t),[e*.03,.12,-.125],a(t+1))}}}let o=new hc,s=new Es(new Float32Array(n.length*3),3).setUsage(_r);o.setAttribute(`position`,s),o.setAttribute(`color`,new Es(new Float32Array(r),3)),o.boundingSphere=new sc(new q(1.7,1.8,.8),15.8);let c=new gl(o,new il({vertexColors:!0,side:2}));c.name=`Palomas de los patios`,e.add(c);let l=t.map(([e,t],n)=>({x:e,z:t,phase:n*2.174,flight:0,turn:0,lock:0,yaw:n*2.11})),u=n.length/l.length,d=e=>(e=Math.min(1,Math.max(0,e)))*e*(3-2*e),f=0;function p(e,t){f+=e;for(let r=0;r<l.length;r++){let i=l[r],o=f+i.phase,c=i.x-t.x,p=i.z-t.z;i.lock=Math.max(0,i.lock-e),!i.flight&&!i.lock&&c*c+p*p<2.6-r*.12&&(i.turn=Math.atan2(c,p),i.flight=.001);let m=3.45+r*.22;i.flight&&(i.flight+=e,i.flight>=m&&(i.flight=0,i.lock=2.3));let h=i.flight/m,g=d(Math.min(h,1-h)*7),_=g*Math.sin(o*35)*.91,v=(2.88+.2*r)*Math.sin(Math.PI*h)**.85,y=i.yaw+.2*Math.sin(o*2.31),b=i.turn+a*h,x=y+g*Math.atan2(Math.sin(b-y),Math.cos(b-y)),S=Math.sin(x),C=Math.cos(x),w=.92+.08*r,T=i.x+w*(Math.cos(i.turn)-Math.cos(b)),E=i.z+w*(Math.sin(b)-Math.sin(i.turn)),D=1.72*((1-g)*Math.max(0,Math.sin(o*3.1))**4*Math.max(0,Math.sin(o*6.2-1.6))*.99),O=Math.sin(D),k=Math.cos(D);for(let e=r*u;e<(r+1)*u;e++){let{x:t,y:r,z:i,bone:a}=n[e];if(a===`wing`){let e=Math.max(0,.1-i)*1.21*g;t+=Math.sign(t)*e*Math.cos(_),r+=e*Math.sin(_),i+=e*.37}else if(a===`head`){let e=r-.14,t=i-.075;r=.14+e*k-t*O,i=.075+t*k+e*O}else a===`foot`?(i-=g*.042,r+=g*.045):a===`shadow`&&(t*=1-g*.63,i*=1-g*.63);s.setXYZ(e,T+C*t+S*i,a===`shadow`?r:r+v,E+C*i-S*t)}}s.needsUpdate=!0}return p(0,{x:999,z:999}),p}var yT=[{place:`El olivo`,title:`La autoridad`,text:`Jesús vino donde ellos estaban y les dijo: “Se me ha entregado todo el poder del cielo y de la tierra.`,words:[`poder`,`cielo`,`tierra`],extra:`mar`},{place:`La casa del pez`,title:`El encargo`,text:`Así que vayan y hagan discípulos entre la gente de todas las naciones, bautizándolos en el nombre del Padre, del Hijo y del Espíritu Santo.`,words:[`discípulos`,`Padre`,`Hijo`,`Espíritu`],extra:`maestros`},{place:`La fuente`,title:`La promesa`,text:`Enséñenles a seguir todos los mandamientos que yo les he dado a ustedes. Recuerden, yo estoy siempre con ustedes hasta el fin del mundo”.`,words:[`mandamientos`,`siempre`,`mundo`],extra:`camino`}];function bT(e,t=Math.random){let n=yT[e],r=[...n.words,n.extra];for(let e=r.length-1;e>0;e--){let n=Math.floor(t()*(e+1));[r[e],r[n]]=[r[n],r[e]]}return r}function xT(e,t,n=``){let r=document.createElement(e);return r.className=`tm-`+t,r.textContent=n,r}function ST(e,t,n,r=`primary`){let i=document.createElement(`button`);return i.type=`button`,i.className=`tm-`+r,i.textContent=e,i.dataset.action=t,i.onclick=n,i}function CT(e,t){let n=yT[e],r=xT(`p`,`paper`),i=0;return n.words.forEach((e,a)=>{let o=n.text.indexOf(e,i);if(r.append(n.text.slice(i,o)),t===void 0||a<t)r.append(xT(`mark`,`highlight`,e));else{let e=xT(`span`,a===t?`blank tm-current`:`blank`,String(a+1));e.setAttribute(`aria-label`,`Hueco `+(a+1)),r.append(e)}i=o+e.length}),r.append(n.text.slice(i)),r}function wT(e,t,n,r=0){let i=new v(n),a=document.createElement(`div`);a.id=`patios-memory`,a.hidden=!0,a.setAttribute(`role`,`dialog`),a.setAttribute(`aria-modal`,`true`),a.setAttribute(`aria-labelledby`,`tm-title`);let o=xT(`div`,`card`);o.tabIndex=-1;let s=xT(`div`,`label`),c=xT(`h2`,`title`);c.id=`tm-title`;let l=xT(`div`,`body`),u=xT(`div`,`bar`);o.append(s,c,l,u),a.append(o),e.append(a);let d=Number.isInteger(r)&&r>=0&&r<=7?r:0,f=null;function p(){t.silence?.(),a.hidden=!0,f?.focus({preventScroll:!0}),f=null}for(let e of[`pointerdown`,`pointermove`,`pointerup`,`click`,`touchstart`,`touchend`,`keyup`])a.addEventListener(e,e=>e.stopPropagation());a.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.key===`Escape`){e.preventDefault();let t=a.querySelector(`[data-action=close],[data-action=back],[data-action=start],[data-action=explore],[data-action=home]`);e.repeat||t?.click()}else if(e.key===`Tab`){let t=[...a.querySelectorAll(`button:not(:disabled),a`)].filter(e=>!e.hidden),n=t.indexOf(document.activeElement);if(!t.length)return;e.preventDefault(),t[(n+(e.shiftKey?t.length-1:1))%t.length]?.focus()}else e.key!==`Enter`&&e.key!==` `&&e.preventDefault()});function m(e,n,r){t.silence?.(),a.hidden&&(f=document.activeElement instanceof HTMLElement?document.activeElement:null),a.hidden=!1,a.dataset.step=e,s.textContent=n,c.textContent=r,l.replaceChildren(),u.replaceChildren(),o.scrollTop=0,o.focus({preventScroll:!0})}function h(e){l.append(xT(`p`,`note`,e))}let g=()=>ST(`Cerrar`,`close`,p,`secondary`),_=e=>`Mateo 28:`+(18+e)+` · VBL`,y=e=>`ABC`[e];function b(){let e=[`A · Olivo`,`B · Casa del Pez`,`C · Fuente`];return`Por recoger · `+b8.filter(e=>!x8(d,e)).map(t=>e[t]).join(`  /  `)}function x(e){x8(d,e)||(d|=1<<e,t.collected(e),d===7&&t.complete())}function S(e){return ST(`Escuchar`,`listen`,()=>t.speak?.(e),`secondary`)}function C(e){m(`credits`,`Mateo 28:18–20`,`Versión Biblia Libre`),h(`© 2025 Jonathan Gallagher. Traducción de Jonathan Gallagher y Shelly Barrios de Avila. Colaboraron Gustavo Sanabria y Rebekah Põldaas. Publicada por Free Bible Ministry.`),h(`El texto y los ejercicios de la carta se comparten bajo CC BY-SA 4.0. Se resaltan u ocultan palabras para practicar. Se han añadido opciones de respuesta.`);let t=xT(`div`,`links`);for(let[e,n]of[[`Pasaje`,`https://ebible.org/spavbl/MAT28.htm#V18`],[`Créditos`,`https://ebible.org/spavbl/copyright.htm`],[`Licencia`,`https://creativecommons.org/licenses/by-sa/4.0/deed.es`]]){let r=document.createElement(`a`);r.target=`_blank`,r.rel=`noopener noreferrer`,r.href=n,r.textContent=e,t.append(r)}l.append(t),u.append(ST(`Volver`,`back`,e))}function w(e){let n=b8.filter(e=>x8(d,e));if(!n.length)m(`letter`,`La carta  ·  0 de 3`,`Elige a un creyente`),h(`Habla con cualquiera de los tres creyentes para recibir su fragmento.`);else{let r=e!==void 0&&n.includes(e)?e:n[0],i=n.indexOf(r),a=n[i-1],o=n[i+1];m(`letter`,y(r)+`  ·  `+_(r)+`  ·  `+n.length+` de 3`,yT[r].title),l.append(CT(r)),t.speak?.(r),u.append(S(r)),a!==void 0&&u.append(ST(`Anterior`,`prev`,()=>w(a),`secondary`)),o!==void 0&&u.append(ST(`Siguiente`,`next`,()=>w(o),`secondary`))}d!==7&&l.append(xT(`p`,`prompt`,b())),u.append(ST(`Créditos`,`credits`,()=>C(()=>w(e)),`link`),g())}function T(e){let n=x8(d,e),r=yT[e];m(`believer`,r.place+`  ·  `+_(e),`Hablar con el creyente`);let i=ST(`Orar juntos`,`pray`,()=>{i.disabled||(i.disabled=!0,t.pray(e),t.speak?.(`pray`),i.textContent=`✓ Oración completada`,i.append(xT(`span`,`detail`,`Harina y aceite repuestos`)))});i.append(xT(`span`,`detail`,`Recupera harina y aceite`));let a=ST(n?`✓ Versículo recogido`:`Recoger versículo`,`collect`,()=>{x8(d,e)||(x(e),m(`receive`,`Fragmento `+y(e)+`  ·  `+_(e)+`  ·  `+S8(d)+` de 3`,r.title),l.append(CT(e)),t.speak?.(e),h(d===7?`Ya tienes los tres fragmentos. Ve directo a la puerta para recitar el pasaje completo.`:b()),u.append(S(e),ST(d===7?`Ir a la puerta`:`Continuar`,`explore`,p)))},`collect`);a.disabled=n,a.append(xT(`span`,`detail`,`Fragmento `+y(e)+` · `+r.title)),l.append(i,a),u.append(g())}function E(){m(`won`,`Los patios del agua  ·  Nivel 2`,`¡Carta entregada!`),l.append(xT(`div`,`seal`,`10 / 10`)),h(`Los creyentes reciben tu carta y leen en voz alta la promesa de Jesús.`),l.append(xT(`p`,`paper`,`«Recuerden, yo estoy siempre con ustedes hasta el fin del mundo».`)),l.append(xT(`p`,`prompt`,_(2))),u.append(ST(`Menú principal`,`home`,()=>{p(),t.onHome?.()},`secondary`)),t.onNext&&u.append(ST(`Nivel III · Los jardines del río`,`next`,t.onNext)),t.onWin?.(),t.speak?.(`promise`)}function D(){if(d!==7){m(`locked`,`La carta  ·  `+S8(d)+` de 3`,`Faltan fragmentos`),h(b()),l.append(xT(`p`,`prompt`,`Busca las manos en oración. Recoge un versículo de cada creyente y vuelve a la puerta.`)),u.append(g());return}let e=0,n=0;function r(i){let a=bT(i),o=yT[i],s=`Si vuelves a fallar, tendrás que recitar el pasaje desde el principio.`,c=0;function d(){m(`gate`,`Puerta  ·  `+_(i)+`  ·  `+n+` de 10`,`Recita el pasaje`);let f=xT(`p`,`note`,e?s:`Juego en pausa. Elige en orden las palabras que faltan.`);e&&f.classList.add(`tm-retry`),f.setAttribute(`role`,`status`),l.append(CT(i,c),f);let p=xT(`div`,`choices`);for(let l of a){let a=ST(l,`word`,()=>{if(l!==o.words[c]){if(t.onMistake?.(),++e===2){m(`failed`,`Puerta  ·  Mateo 28:18–20`,`Dos palabras incorrectas`),h(`Conservas los tres fragmentos. Tómate tu tiempo y vuelve a recitar el pasaje.`),u.append(ST(`Reintentar`,`retry`,D));return}f.textContent=s,f.classList.add(`tm-retry`),a.classList.add(`tm-missed`)}else c++,n++,c<o.words.length?d():i===2?E():r(i===0?1:2)},`word`);a.dataset.word=l,a.disabled=o.words.slice(0,c).some(e=>e===l),p.append(a)}l.append(p),u.append(ST(`Leer pasaje`,`study`,()=>{m(`study`,_(i),o.title),l.append(CT(i)),t.speak?.(i),u.append(S(i),ST(`Volver al ejercicio`,`back`,d))},`secondary`))}d()}r(0)}return{intro:function(){x8(d,0)||(x(0),t.pray(0)),m(`intro`,`El olivo  ·  `+_(0)+`  ·  1 de 3`,`Primer fragmento recibido`),l.append(CT(0)),h(`Sigue las manos en oración. Recoge los otros dos versículos en el orden que quieras y ve directo a la puerta.`),l.append(xT(`p`,`prompt`,`La oración te dio 2 saquitos de harina y 2 frascos de aceite.`));let e=ST(`Continuar`,`start`,p);u.append(e),e.focus({preventScroll:!0}),t.speak?.(0)},talk:e=>{(e===0||e===1||e===2)&&T(e)},quiz:function(){let e=i.deal();if(!e.length){t.finishQuiz(!1);return}let n=0;function r(i){let a=e[i];m(`quiz`,`Un fariseo te pregunta  ·  `+(i+1)+` de `+e.length,`Elige una respuesta`),h(a.question),a.answers.forEach((o,s)=>{let c=ST(o,`answer`,()=>{let o=s===a.correctIndex;o?n++:t.onMistake?.(),m(`feedback`,a.reference,o?`Buena respuesta`:`Recuerda esto`),l.append(xT(`p`,`paper`,a.answers[a.correctIndex])),o||h(a.studyHint);let c=i+1===e.length;u.append(ST(c?`Continuar`:`Otra pregunta`,`next`,()=>{c?(p(),t.finishQuiz(n===e.length)):r(i+1)}))},`word`);c.dataset.answer=String(s),u.append(c)})}r(0)},gate:D,read:()=>w(),get open(){return!a.hidden},get progress(){return S8(d)},get mask(){return d}}}function TT(e){let t=16e3,n=e.createBuffer(1,8*t,t),r=n.getChannelData(0),i=3412;function a(){return((i=Math.imul(i,1664525)+0x3c6ef35f|0)>>>0)/4294967296}let o=0,s=0;for(let e=0;e<r.length;e++){let t=a()-.5;o+=.086*(t-o),s+=.51*(t-s),r[e]=(s-o)*(.32+.052*Math.sin(6*Math.PI*e/r.length))+.19*o}for(let e=0;e<380;e++){let e=Math.floor(r.length*a()),n=350+a()**2*1350,i=.008+.047*a()**2,o=58+a()*70;for(let a=0;a<1360;a++){let s=a/t,c=(e+a)%r.length;r[c]=r[c]+i*(1-Math.exp(-440*s))*Math.exp(-o*s)*Math.sin(2*Math.PI*n*s*(1+s*3.65))}}let c=e.createGain(),l=e.createBufferSource();l.buffer=n,l.loop=!0,c.gain.value=0,l.connect(c),c.connect(e.destination),l.start();let u=0;return t=>{let n=.2*Math.max(0,1-Math.max(0,Math.abs(t+10)-3.4)/10)**2;Math.abs(n-u)<.002&&n!==0||n===u||(c.gain.setTargetAtTime(n,e.currentTime,.11),u=n)}}var ET=[`bienvenida`,`a`,`b`,`c`].map(e=>`patios/ambiente/`+e+`.mp3`),eE={welcome:[0,0],0:[1,0],1:[2,0],2:[3,0],pray:[0,8.15,15.14],promise:[3,5.23]};function tE(e,t){let n,r=0,i=0,a=!1;function o(){++r,a=!1,n&&=(n.onended=null,n.stop(),n.disconnect(),void 0),t(!1)}return{say:async function(s,c){o();let l=r,[u,d,f]=eE[c];a=!0,t(!0);try{let p=await s.decodeAudioData(e[u].slice(0));if(l!==r)return;let m=s.createBufferSource();m.buffer=p,m.connect(s.destination),m.onended=()=>{m.disconnect(),l===r&&(n=void 0,t(!1))};let h=(f??p.duration)-d;if(h<=0||d>=p.duration){m.disconnect(),o();return}i=s.currentTime+(c===`promise`?.85:typeof c==`number`?.22:0);try{m.start(i,d,h)}catch(e){throw m.disconnect(),e}n=m,a=!1}catch{l===r&&o()}},stop:o,time:function(e){if(e?.state===`running`){if(a)return 0;if(n)return Math.max(0,e.currentTime-i)}}}}async function nE(e,n=`tychicus`){let r=[...S4,...C4,...`jump-1 land guard-hear guard-there guard-wind guard-what guard-hey flour-hit flour-throw oil-pour oil-slip fragment delivered ring incorrect`.split(` `)],i=[...r,`bird1`,`bird2`,`wind`,`market`],a,o=!0,s=!1,c=new Map,l=await Promise.all(i.map(t=>e((r.includes(t)?`sfx/`:`ambience/`)+t+`.mp3`))),u=new Audio,d=tE(await Promise.all(ET.map((t,r)=>e(!r&&n===`rhoda`?m3:t))),e=>{u.volume=e?.042:.18});u.loop=!0,u.src=URL.createObjectURL(new Blob([await e(`music/silver-moon.mp3`)],{type:`audio/mpeg`})),u.volume=.18;let f={fragment:.32,delivered:.39,ring:.48,incorrect:.39};function p(e,t=1,n=!1,r=1){let i=c.get(e);if(!a||!i||!n&&!o)return;let s=a.createBufferSource(),l=a.createGain();return l.gain.value=t*(f[e]??1),s.buffer=i,s.loop=n,s.playbackRate.value=r,s.connect(l),l.connect(a.destination),s.start(),l}let m,h=6,g;function _(){!o||!s||document.hidden||innerWidth<innerHeight?(u.pause(),a?.suspend().catch(()=>{})):(!a&&window.AudioContext&&(a=new AudioContext,t&&(g=TT(a)),Promise.all(l.map(async(e,t)=>{try{c.set(i[t],await a.decodeAudioData(e))}catch{}})).then(()=>{p(`wind`,.085,!0),m=p(`market`,0,!0),l.length=0})),a?.resume().catch(()=>{}),u.play().catch(()=>{}))}document.addEventListener(`visibilitychange`,_),matchMedia(`(orientation: portrait)`).addEventListener(`change`,_);let v=()=>{s&&a?.state===`suspended`&&_()};return window.addEventListener(`pointerup`,v),window.addEventListener(`keydown`,v),{play:p,speak:function(e){o&&a&&d.say(a,e)},release:d.stop,playback:()=>d.time(a),start:()=>{s=!0,_()},pause:()=>{s=!1,_()},toggle:()=>(o=!o,_(),o),update(e,t,n){g?.(n),m&&(m.gain.value=.18*Math.max(0,1-Math.hypot(t-10,n-15)/13)),e>h&&(h=e+8+Math.random()*10,p(Math.random()<.5?`bird1`:`bird2`,.14))}}}var rE={low:`Baja`,medium:`Media`,high:`Alta`},iE=[`low`,`medium`,`high`],aE={x:-.66,z:9},oE=60,sE=Math.round((aE.z-a6.z)*60/4.4),cE=90,lE=oE+2*sE+cE,uE=class{g=new iC;ticks=0;progress=0;peak={triangles:0,calls:0,actors:0};crossings=0;heap=0;view={yaw:Math.PI,height:1.8};intervals=[];resources=performance.getEntriesByType(`resource`).length;tier;constructor(e){this.tier=e,Object.assign(this.g.player,aE)}step(e){for(this.ticks>=oE&&this.intervals.push(e),this.progress=Math.min(lE,this.progress+Math.min(100,e)*.06);this.ticks<this.progress;){let e=this.ticks++-oE,t=e<0?0:e<sE?-1:e<sE+cE?0:1,n=i6(this.g.player),r=this.g.player,i=t<0?a6.z:aE.z,a=t?e6((aE.x-r.x)*2,-.5,.5):0,o=t?e6((i-r.z)*60/4.4,-1,1):0;this.g.update(1/60,{dx:a,dz:o,jump:!1}),i6(this.g.player)!==n&&this.crossings++;let s=Math.min(1,Math.max(0,(e-sE)/cE));this.view.yaw=Math.PI*(1+s*s*(3-2*s))}return this.ticks===lE}sample(e,t,n,r){this.ticks<oE||(r&&(this.heap=Math.max(this.heap,r)),this.peak.calls=Math.max(this.peak.calls,e),this.peak.triangles=Math.max(this.peak.triangles,t),this.peak.actors=Math.max(this.peak.actors,n))}report(e){let t=this.intervals.sort((e,t)=>e-t),n=t.length,r=t.reduce((e,t)=>e+t,0);return{tier:this.tier,jsPeakMiB:this.heap?+(this.heap/1048576).toFixed(1):void 0,frames:n,ms:Math.round(r),fps:+(1e3*n/r).toFixed(1),p95:+t[Math.ceil(n*.95)-1].toFixed(1),over50:t.filter(e=>e>50).length,dpr:e,...this.peak,crossings:this.crossings,requests:performance.getEntriesByType(`resource`).slice(this.resources).filter(e=>e.name.startsWith(`http`)).length}}},dE=navigator,fE=e=>(e/1048576).toFixed(1);function pE(e,t){let n=$(e);n.hidden===t&&(n.hidden=!t)}function mE(e,t){let n=$(e);n.textContent!==t&&(n.textContent=t)}var hE=t?`Los jardines del río`:`Los patios del agua`,gE=n6.length,_E=function(e=!1){let t=`tm.es.river.v1`+(e?`.preview`:``);function n(){try{let e=localStorage.getItem(t);if(!e||e===`entry`)return;let{mask:n,stop:r}=JSON.parse(e);return!Number.isInteger(n)||n<1||n>m||!h(n,0)||!Number.isInteger(r)||r<1||r>p.length+1||(r===p.length+1?n!==m:!h(n,r-1))?void 0:{mask:n,stop:r}}catch{}}function r(){try{return!!n()||localStorage.getItem(t)===`entry`}catch{return!1}}return{checkpoint:n,arrive:function(){try{r()||localStorage.setItem(t,`entry`)}catch{}},reached:r,save:function(e){try{localStorage.setItem(t,JSON.stringify(e))}catch{}},clear:function(){try{localStorage.removeItem(t)}catch{}}}}(n);t&&(document.body.dataset.chapter=`3`,document.title=hE+` · The Messenger`,document.querySelector(`#cover h1`).innerHTML=`Los jardines<br>del río`,document.querySelector(`#cover .kicker`).textContent=`NIVEL III  ◆  JERUSALÉN`,document.querySelector(`#welcome h2`).innerHTML=`<i>III</i> `+hE,document.querySelector(`#welcomeText small`).textContent=`Creyente del jardín`,document.querySelector(`#rotate strong`).textContent=hE),function(e,t=!1){let n=document.documentElement,r=matchMedia(`(pointer: coarse)`),i=matchMedia(`(pointer: fine)`),a=matchMedia(`(hover: hover)`),o=()=>ce({ua:navigator.userAgent,platform:navigator.platform,touches:navigator.maxTouchPoints,coarse:r.matches,fine:i.matches,hover:a.matches,shortEdge:Math.min(screen.width||innerWidth,screen.height||innerHeight)});de=o();let s=t?parent.document.documentElement.dataset.input:void 0,c=s===`keys`||s===`touch`?s:void 0,l=new Set;function u(){let e=function(e,t,n){return t===`auto`?n??(e===`desktop`?`keys`:`touch`):t}(de,L.layout,c);ue=e===`touch`;let t=fe()?`on`:`off`;(n.dataset.input!==e||n.dataset.device!==de||n.dataset.metrics!==t)&&(n.dataset.input=e,n.dataset.device=de,n.dataset.metrics=t,window.dispatchEvent(new Event(`tm-screen`)))}function d(){let e=o();de!==e&&(de=e,c=void 0),u()}let f={signal:e,capture:!0};for(let t of[r,i,a])t.addEventListener(`change`,d,{signal:e});window.addEventListener(`resize`,d,{signal:e}),window.addEventListener(`tm-controls`,u,{signal:e}),window.addEventListener(`pointerdown`,e=>{if(!e.target?.closest?.(`#controller,#interlude,#modal`)){if(e.pointerType===`touch`||e.pointerType===`pen`)l.add(e.pointerId),c=`touch`;else if(e.pointerType===`mouse`&&de===`desktop`&&!l.size&&!e.target?.closest?.(`.move-stick,#moves`))c=`keys`;else return;u()}},f);let p=e=>{l.delete(e.pointerId)};return window.addEventListener(`pointerup`,p,f),window.addEventListener(`pointercancel`,p,f),window.addEventListener(`blur`,()=>l.clear(),{signal:e}),window.addEventListener(`keydown`,e=>{if(e.repeat||e.metaKey||e.ctrlKey||e.altKey||l.size||document.querySelector(`#controller[open]`))return;let t=oe(e);(t.startsWith(`Arrow`)||Object.hasOwn(M,t))&&(c=`keys`,u())},f),u(),de}(void 0,_8),function(){let e=v8.document,t=v8.screen.orientation,n=[$(`full`),$(`rotateFull`)],r=$(`rotateHint`),i=()=>de===`desktop`?`Amplía la ventana o usa la pantalla completa para jugar en horizontal.`:`Gira el dispositivo para jugar en horizontal.`;function a(){let t=!!e.fullscreenElement,a=t?`Salir de pantalla completa`:`Pantalla completa`;for(let r of n)r.hidden=!e.fullscreenEnabled||!e.documentElement.requestFullscreen,r.setAttribute(`aria-label`,a),r.setAttribute(`aria-pressed`,String(t)),r.querySelector(`span`).textContent=a;r.textContent=de===`desktop`||t||n[0].hidden?i():`Toca para jugar en horizontal.`}async function o(){try{if(e.fullscreenElement){await e.exitFullscreen();return}await e.documentElement.requestFullscreen({navigationUI:`hide`}),await t?.lock?.(`landscape`)}catch{r.textContent=i()}}for(let e of n)e.onclick=o;e.addEventListener(`fullscreenchange`,a),window.addEventListener(`tm-screen`,a),a()}(),function(e){let t=document.createElement(`dialog`);t.id=`controller`,t.setAttribute(`aria-labelledby`,`control-title`),t.innerHTML=`
    <div class="cp-head">
      <h2 id="control-title">${u3}Controles</h2>
      <div class="cp-switch"><button aria-pressed="true" autofocus>Cámara</button><button aria-pressed="false">Teclado</button><button aria-pressed="false">Pantalla</button></div>
    </div>
    <div class="cp-body">
      <div class="cp-view">
        <label>Ratón<input name="mouse" type="range" min="25" max="200" step="5" aria-label="Sensibilidad del ratón"><output></output></label>
        <label>Pantalla táctil<input name="touch" type="range" min="25" max="200" step="5" aria-label="Sensibilidad táctil"><output></output></label>
        <div class="cp-toggles">
          <label><input name="invertX" type="checkbox">Invertir horizontal</label>
          <label><input name="invertY" type="checkbox">Invertir vertical</label>
          <label><input name="follow" type="checkbox">Seguir al personaje</label>
        </div>
        <p>Arrastra para mirar alrededor. Pulsa <b></b> para centrar la cámara. En modo Seguir, la cámara vuelve detrás de ti cuando caminas.</p>
      </div>
      <div class="cp-keys" hidden></div>
      <div class="cp-screen" hidden>
        <label>Controles en pantalla
          <select name="layout">
            <option value="auto">Automático</option>
            <option value="keys">Teclado y ratón</option>
            <option value="touch">Táctil</option>
          </select>
        </label>
        <p>En automático, toca la pantalla para mostrar el mando o usa las teclas de movimiento para ocultarlo.</p>
        <label><input type="checkbox" name="stats">Mostrar FPS y rendimiento</label>
      </div>
    </div>
    <p class="cp-status" role="status"></p>
    <div class="cp-actions"><button>Restablecer</button><button>Cancelar</button><button>Guardar</button></div>`,document.body.append(t);let n=t.querySelectorAll(`.cp-switch button`),r=t.querySelector(`.cp-view`),i=t.querySelector(`.cp-screen`),a=i.querySelector(`select`),o=i.querySelector(`input`),s=t.querySelector(`.cp-keys`),c=t.querySelector(`.cp-status`),l=t.querySelectorAll(`.cp-actions button`),u=new Map,d=ee(),f;function p(e,t){f=e,r.querySelector(`b`).textContent=R(d.keys.KeyR);for(let[e,t]of u)t.ariaPressed=String(e===f),t.querySelector(`kbd`).textContent=e===f?`…`:R(d.keys[e]);c.textContent=t??(e?`Pulsa una letra, un número, espacio o Mayús. Esc para cancelar.`:s.hidden?``:`Elige una acción y pulsa una tecla. Las flechas, Ctrl y Esc siguen disponibles.`)}for(let e of N){let t=document.createElement(`button`);t.type=`button`,t.append(M[e],document.createElement(`kbd`)),t.onclick=()=>p(e===f?void 0:e),u.set(e,t),s.append(t)}function m(e){let a=[r,s,i];n.forEach((t,n)=>{a[n].hidden=n!==e,t.ariaPressed=String(n===e)}),t.querySelector(`.cp-body`).scrollTop=0,p()}function h(){a.value=d.layout,a.onchange=()=>{d.layout=a.value},o.checked=fe(d.stats),o.onchange=()=>{d.stats=o.checked};for(let e of[`mouse`,`touch`]){let n=t.querySelector(`[name=`+e+`]`);n.value=String(d[e]);let r=()=>{d[e]=n.valueAsNumber;let t=(d[e]-Number(n.min))/(Number(n.max)-Number(n.min));n.style.setProperty(`--fill`,t*100+`%`),n.setAttribute(`aria-valuetext`,n.value+` %`),n.nextElementSibling.textContent=n.value+` %`};n.oninput=r,r()}for(let e of[`invertX`,`invertY`,`follow`]){let n=t.querySelector(`[name=`+e+`]`);n.checked=d[e],n.onchange=()=>{d[e]=n.checked}}p()}n.forEach((e,t)=>{e.onclick=()=>m(t)}),l[0].onclick=()=>{d=ee(),h(),p(void 0,`Ajustes iniciales recuperados. Pulsa Guardar para aplicarlos.`)},l[1].onclick=()=>t.close(),l[2].onclick=()=>{let e=te(d);d3(),window.dispatchEvent(new Event(`tm-controls`)),e?t.close():(l[1].textContent=`Cerrar`,p(void 0,`Cambios aplicados solo en esta sesión. El navegador no permite guardarlos.`))},t.oncancel=e=>{f&&(e.preventDefault(),p())},window.addEventListener(`keydown`,e=>{if(!t.open||(e.stopImmediatePropagation(),!f))return;if(e.key===`Tab`){p();return}if(e.preventDefault(),e.repeat)return;if(e.key===`Escape`){p();return}if(e.altKey||e.ctrlKey||e.metaKey)return;let n=ae(d,f,ie(e));if(n===!1){p(f,`Tecla reservada. Usa una letra, un número, espacio o Mayús.`);return}let r=n!==!0&&n!==f?` · `+M[n]+` → `+R(d.keys[n]):``;p(void 0,M[f]+` → `+R(d.keys[f])+r)},!0),window.addEventListener(`keyup`,e=>{t.open&&e.stopImmediatePropagation()},!0),document.querySelectorAll(`[data-controls]`).forEach(e=>{e.innerHTML=u3+`<span>Controles</span>`,e.setAttribute(`aria-label`,`Controles`),e.setAttribute(`aria-haspopup`,`dialog`),e.title=`Controles`,e.onclick=()=>{d=I(L),l[1].textContent=`Cancelar`,m(0),h(),t.showModal()}}),d3()}(),$(`home`).onclick=$(`backTitle`).onclick=y8,isSecureContext&&`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`,{scope:`./`}).catch(()=>{}),async function(){let e=new bo,i=new sm(54,1,.05,160),a=function(e,t,n){return n===`tablet`&&!e&&t&&t>4?`medium`:g7(e,t,n!==`desktop`)}(dE.deviceMemory,dE.hardwareConcurrency,de),o=$(`world`),s=new fy({canvas:o,antialias:function(e,t,n){return e===`high`&&!t&&n<=1.25}(a,de!==`desktop`,devicePixelRatio),powerPreference:`default`}),c=new URLSearchParams(location.search),l=c.get(`calidad`)??c.get(`quality`),u=h3(c.get(`messenger`));$(`pad`).setAttribute(`aria-label`,`Mover a `+f3[u]),iE.includes(l)&&(a=l);function d(){let e=Math.max(1,o.clientWidth),t=Math.max(1,o.clientHeight);le.height=t,s.setDrawingBufferSize(e,t,_7(a,e,t,devicePixelRatio||1,de===`desktop`)),i.aspect=e/t,i.updateProjectionMatrix(),mE(`tier`,rE[a])}window.addEventListener(`resize`,d),window.addEventListener(`tm-screen`,d),$(`tier`).onclick=()=>{a=function(e){return{low:`medium`,medium:`high`,high:`low`}[e]}(a),d()},d();let f=await ES(e=>mE(`loading`,`Preparando el barrio · `+Math.round(100*e)+` %`),u),p=new iC,m=p.cast.map(e=>({...e})),[h,v,y,b]=await Promise.all([f.model(t?r:`patios/ambiente/barrio.glb`),CC(e,m,f.model,f.take,u),nE(f.take,u),f.take(`locales/questions.es.json`)]);f.release(),document.body.dataset.messenger=u;let x=Sw(e,h.scene),S=vT(e),C=_T(e,$(`marks`));cT(s,e,i);let w=JSON.parse(new TextDecoder().decode(b)),T=t?_E.checkpoint():n5(n),E=t?_E.save:e=>r5(e,n),D=T?.mask?T:void 0,O=D?.stop??0,k=t&&O===gE+1,A,M;function N(){A=void 0,p.restart(O),R.reset(),R.view.yaw=Math.PI,R.view.height=1.75}function P(e){k||(O=e+1),E({mask:I.mask,stop:O})}let ee={pray(e,t=!1){p.pray(),t&&y.play(`fragment`),x8(I.mask,e)&&P(e)},collected(e){y.play(`fragment`),P(e)},finishQuiz:e=>p.answer(e),complete:()=>V(),onReview(){k=!0,O=gE+1,E({mask:I.mask,stop:O})},onFail:N,onMistake:()=>y.play(`incorrect`),onWin(){A=void 0,t?_E.clear():(_E.arrive(),i5(n)),y.play(`delivered`)},onHome:y8},F=t?j(document.body,ee,w,D?.mask??0):void 0,I=F??wT(document.body,{...ee,speak:y.speak,silence:y.release,onNext:function(){y.pause();let e=new URL(location.href);e.searchParams.set(`chapter`,`3`),e.searchParams.set(`messenger`,u),e.searchParams.set(`calidad`,a),location.replace(e)}},w,D?.mask??0);D&&mE(`enter`,k?`Continuar en el zaguán`:`Continuar · `+(t?g:S8)(D.mask)+`/`+gE+` fragmentos`),p.sound=y.play;let L=`intro`,te=()=>L===`play`&&!I.open&&!M?.open&&innerWidth>innerHeight&&!document.hidden,R=ib(p,te,he);M=Ex(document.body,p,te,R.reset,u),d3();let ne=g8(i),re=mb(e,i,p,v,()=>{me(`play`),R.view.yaw=p.player.yaw,I.intro(),p.blessing=0},u),ie,ae=!1,se=0,ce=[],fe=a;function me(e){L=e,document.body.dataset.mode=e,pE(`camera`,e===`play`),R.reset(),pE(`cover`,e===`intro`),pE(`play`,e===`play`),pE(`nav`,e===`intro`||e===`play`),pE(`pause`,e===`play`),pE(`running`,e===`trial`),pE(`home`,e!==`report`),pE(`configure`,e===`pause`),pE(`modal`,e===`pause`||e===`report`||e===`caught`),$(`table`).replaceChildren()}function he(e=!1){me(e?`caught`:`pause`),y.pause(),mE(`heading`,e?`Te han atrapado`:`Pausa`),mE(`desc`,e&&t&&!k?`Conservas tus fragmentos. Observa a la patrulla desde donde está un creyente o lanza harina para distraer a un guardia.`:e?k?`Conservas la carta. Desde el zaguán, distrae al guardia o espera a que se aleje antes de abrir la puerta.`:I.progress?`Conservas los fragmentos. Vuelve al último creyente que visitaste.`:`Busca al creyente junto al olivo.`:ge()),mE(`resume`,e?`Volver a intentarlo`:`Continuar`)}function ge(){return ue?`Mueve el joystick para caminar y empújalo a fondo para correr. Arrastra para mirar. Toca Libre o Seguir para cambiar de cámara. Salta junto a un borde para agarrarte. Mueve el joystick hacia arriba para subir, hacia los lados para avanzar o hacia abajo para soltarte. Mantén y desliza Harina para apuntar. Toca el minimapa para ampliarlo.`:`Muévete con `+function(){let e=[z(`KeyW`),z(`KeyA`),z(`KeyS`),z(`KeyD`)];return e.join(e.every(e=>e.length===1)?``:` / `)}()+` o las flechas. Arrastra para mirar. Cambia la cámara con `+z(`KeyV`)+` y céntrala con `+z(`KeyR`)+`. Salta junto a un borde para agarrarte. Usa ↑ para subir, ↓ para soltarte y ← → para desplazarte. Mantén `+z(`KeyF`)+` y mueve el ratón para apuntar.

`+z(`KeyM`)+` · Mapa   `+z(`KeyE`)+` · Interactuar   `+z(`ShiftLeft`)+` · Correr   `+z(`KeyC`)+` · Sigilo   `+z(`Space`)+` · Saltar   `+z(`KeyF`)+` · Harina   `+z(`KeyQ`)+` · Aceite   `+z(`KeyL`)+` · Carta`}for(let e of[`tm-controls`,`tm-screen`])window.addEventListener(e,()=>{L===`pause`&&mE(`desc`,ge())});window.addEventListener(`keydown`,e=>{L!==`pause`||e.altKey||e.ctrlKey||e.metaKey||e.repeat||(e.code===`Escape`||oe(e)===`KeyP`)&&(e.preventDefault(),e.stopImmediatePropagation(),$(`resume`).click())},!0),$(`resume`).onclick=()=>{L===`report`?me(`intro`):(L===`caught`&&N(),me(`play`),y.start())},$(`sound`).onclick=()=>{let e=y.toggle();$(`sound`).classList.toggle(`mute`,!e),$(`sound`).setAttribute(`aria-label`,e?`Silenciar`:`Activar sonido`)},$(`pause`).onclick=()=>he();function _e(){y.start(),D?(N(),me(`play`)):(me(`welcome`),t||y.speak(`welcome`),re.begin())}$(`enter`).onclick=_e;function ve(){if(p.travel.onStreet){if(E3(p.player,o6)<1.65)return`Puerta`;if(t&&E3(p.player,a6)<1.85)return`Zaguán`}}let B=!1;function ye(){B=!0,R.reset(),I.gate()}$(`talk`).onclick=()=>{if(!te())return;let e=p.nearby,n=ve();t&&n===`Puerta`&&p.gateBlocked||(R.reset(),e>=0?I.talk(e):n===`Puerta`&&!t?ye():n&&F&&(I.progress<gE||!k&&n===`Puerta`?F.locked(k):n===`Zaguán`?k?I.read():F.review():(A=void 0,I.gate(),A&&F.countdown(A.remaining))))},$(`talk`).onpointerdown=e=>{te()&&!e.isPrimary&&(e.preventDefault(),$(`talk`).click())},$(`letter`).onclick=()=>{te()&&(R.reset(),I.read())};let be=$(`supplies`);for(let e of[`flour`,`oil`,`stealth`]){let t=$(e),n=document.createElement(`span`);if(n.id=`stock-`+e,n.append(t.querySelector(`svg`).cloneNode(!0)),e===`stealth`)n.append(t.textContent);else{let r=document.createElement(`kbd`),i=()=>{r.textContent=t.dataset.key};window.addEventListener(`tm-controls`,i),i();let a=document.createElement(`b`);a.id=`qty-`+e,n.prepend(r),n.append(a)}be.append(n)}let xe=(e,t)=>{mE(`qty-`+e,String(t));let n=$(e);n.classList.toggle(`dim`,!t);let r=n.querySelector(`b`);r.textContent!==String(t)&&(r.textContent=String(t))},Se=()=>t?_(I.mask,k,p.player,n6):C8(I.mask,k,p.player),Ce={move:`Mover`,run:`Correr`,walk:`Caminar`,sneak:`Sigilo`,jump:`Saltar`,pullUp:`Trepar`};function V(e=Se()){let n=p.player,r=n6[e]??(t&&!k?a6:o6),i=ve();mE(`count`,I.progress+`/`+gE),mE(`pace`,pe(a3(n),!!n.stealth,Ce));let a=n.grip?.state===`hang`;mE(`jumpLabel`,a?`Subir`:`Saltar`),$(`jump`).classList.toggle(`active`,a),$(`jump`).title=(a?`Subir · `:`Saltar · `)+z(`Space`);let o=t&&i===`Puerta`&&p.gateBlocked;pE(`talk`,p.nearby>=0||!!i&&!o);let s=p.nearby;mE(`talk`,i===`Zaguán`?k?`Leer`:`Repasar`:i?`Abrir puerta`:t&&s>=0&&!x8(I.mask,s)?`Recibir `+`ABCDE`[s]:`Hablar`);let c=a?n.grip.hintRelease?ue?`Suelta el mando o toca Subir`:`Suelta la dirección o pulsa `+z(`Space`):`↑ Subir   ·   ↓ Soltar
← Moverte →`:!n.grip&&!p.travel.airborne&&!p.pursuit&&p.nearby<0&&e8(n)?`Salta para agarrarte`:``;if(pE(`ledge`,!!c),c&&mE(`ledge`,c),xe(`flour`,p.flour),xe(`oil`,p.oil),n.grip&&$(`flour`).classList.add(`dim`),p.canPour||$(`oil`).classList.add(`dim`),$(`stealth`).classList.toggle(`active`,!!n.stealth),!ue){pE(`stock-stealth`,!!n.stealth),$(`stock-flour`).classList.toggle(`aim`,p.aiming);for(let e of[`flour`,`oil`])$(`stock-`+e).classList.toggle(`depleted`,$(e).classList.contains(`dim`))}let l=t&&!k?`Zaguán`:`Puerta`,u=e<gE?p.nearby===e:i===l;pE(`bearing`,!u),mE(`target`,(r6[e]??l)+(u?``:` · `+Math.max(1,Math.round(E3(n,r)))+` m`)),u||($(`bearing`).style.transform=`rotate(`+(R.view.yaw-Math.atan2(r.x-n.x,r.z-n.z)-Math.PI/2)+`rad)`),mE(`zone`,i6(n));let d=p.alert;pE(`alert`,!!d),d&&mE(`alert`,o?`Pierde a la patrulla para abrir la puerta`:d.chasing?`¡Huye! Busca refugio`:d.stillCount===null?d.band===`far`?`Activa sigilo y quédate quieto`:d.band===`middle`?`Aléjate en sigilo`:`Han oído algo…`:`No te muevas · `+d.stillCount)}function we(e){a=iE[e],ie=new uE(a),ie.g.sound=y.play,me(`trial`),d()}$(`bench`).onclick=()=>{fe=a,ce=[],delete $(`table`).dataset.report,y.start(),ae=!0,we(0)};function Te(){y.pause(),ae=!1,ie=void 0,a=fe,me(`intro`),d()}$(`cancel`).onclick=Te;function H(){if(ce.push(ie.report(s.getPixelRatio())),ce.length<3){we(ce.length);return}Te(),me(`report`),mE(`heading`,hE),mE(`desc`,`Ida y vuelta por calidad. FPS medios, tiempo por fotograma (P95), máximos de dibujo y solicitudes de red.`);let e=document.createElement(`table`);e.innerHTML=`<tr><th>Calidad</th><th>FPS</th><th>P95</th><th>Llamadas</th><th>Triángulos</th><th>Red</th></tr>`;for(let t of ce){let n=e.insertRow();for(let e of[rE[t.tier],t.fps,t.p95+` ms`,t.calls,t.triangles,t.requests])n.insertCell().textContent=String(e)}$(`table`).append(e),$(`table`).dataset.report=JSON.stringify(ce),mE(`resume`,`Terminar`)}function Ee(e){let n=R.read();for(let r=e;r>1e-6;r-=1/60){let{x:e,z:i}=p.player,a=Math.min(r,1/60),o=p.update(a,n);if(R.track(a,n,e,i),n.jump=!1,o===`caught`){he(!0);break}if(o===`question`){R.reset(),I.quiz();break}if(!t){if(!B&&ve()===`Puerta`){ye();break}B&&E3(p.player,o6)>2&&(B=!1)}}}let U=()=>performance.memory?.usedJSHeapSize;mE(`cache`,(CS.reused===CS.bytes?`Local `:CS.stored?`Guardado `:`Red `)+fE(CS.bytes)+` MiB`),$(`cache`).dataset.budget=JSON.stringify(CS);let et=0,tt=0,nt=0,rt=!1,it=!1,at=0;document.addEventListener(`visibilitychange`,()=>{document.hidden&&(R.reset(),L===`play`&&!I.open&&!M.open&&he()),et=tt=nt=0}),window.addEventListener(`pagehide`,e=>{e.persisted||it||(it=!0,y.pause(),v.dispose(),x.dispose(),s.dispose())});function ot(n){if(it)return;if(document.hidden||innerWidth<innerHeight){et&&R.reset(),et=0,requestAnimationFrame(ot);return}let r=et?Math.max(0,n-et):0;et=n;let o=Math.max(1e-5,Math.min(.1,r/1e3)),c=!1;ie?(ae&&ie.ticks>=240&&(ae=!1,we(0)),c=ie.step(r),function(e){st.textContent!==e&&(st.textContent=e)}(ae?`Preparando la prueba…`:rE[a]+` · `+(ce.length+1)+`/3 · `+i6(ie.g.player))):A&&F?.timed?(A.advance(o),p.sync(),F.countdown(A.remaining)):te()&&!rt&&Ee(o),rt=I.open;let l=ie?.g??p,d=l.player,f=L===`intro`||L===`report`;if(t&&f){at+=o;let e=Math.sin(.15*at)*.058;i.position.set(-10.2+e*8,5.88+.29*Math.sin(.22*at),-6.82+e*7),i.lookAt(-.52,1.32,-13.1)}else f?(i.position.set(-10.22,1.33,19.05),i.lookAt(-12.82,1.06,14)):L===`welcome`?(re.update(o,y.playback()),pE(`play`,L!==`welcome`||re.navigating),!re.navigating&&$(`welcome`).hidden&&ne(l,R.view,o)):ne(l,ie?.view??R.view,o);i.updateMatrixWorld(!0),x.update(i,a,f?void 0:d,t?at+l.time:l.time);for(let e=0;e<m.length;e++)Object.assign(m[e],l.cast[e]);if(f&&(m[0].yaw=-.36),u===`rhoda`){let e=m[0];e.aiming=l.aiming,e.flourAge=l.shots.at(-1)?.age,e.oilAge=l.slicks.at(-1)?.age}let h=v.update(o,i,a,e=>x.visible(i,e));if(h&&(te()||ie||L===`welcome`)&&y.play(h.clip,h.gain*(L===`welcome`?.36:1),!1,h.pitch),L===`welcome`&&re.pose(),(se+=o)>=1/(a===`low`?20:a===`medium`?30:60)-2e-4&&(S(se,d),se=0),L===`welcome`&&re.navigating&&(mE(`target`,r6[1]+` · `+Math.round(E3(p.player,n6[1]))+` m`),M.update(i,1,!1,1)),L===`play`){C(l,i,R.spot(),I.mask,a);let e=Se();V(e),M.update(i,I.mask,k,e)}else ie&&C(l,i,void 0,0,a);y.update(l.time,d.x,d.z),s.render(e,i);let{calls:g,triangles:_}=s.info.render;if(tt||=n,nt++,n-tt>=500||!$(`draw`).textContent){n>tt&&nt>1&&mE(`fps`,Math.round(1e3*nt/(n-tt))+` FPS`),mE(`draw`,g+` llamadas`),mE(`tri`,_+` tri.`);let e=U();e&&mE(`heap`,`JS `+fE(e)+` MiB`),tt=n,nt=0}ie&&(ie.sample(g,_,v.stats.visible,U()),c&&H()),requestAnimationFrame(ot)}let st=$(`running`).querySelector(`span`);requestAnimationFrame(ot),pE(`loading`,!1),pE(`ready`,!0),_8?_e():me(`intro`)}().catch(e=>{console.error(e),mE(`loading`,`No se pudo abrir el barrio. Comprueba la conexión y vuelve a intentarlo.`);let t=document.createElement(`button`);t.textContent=`Reintentar`,t.onclick=()=>location.reload(),$(`loading`).append(t)});