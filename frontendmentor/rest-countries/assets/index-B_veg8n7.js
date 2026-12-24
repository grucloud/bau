(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=(r,i)=>{if(typeof r!=`object`||!r||e(r))return!1;let a=n(r);return(a===Object.prototype||a===null)&&typeof r[Symbol.toStringTag]!=`string`||!(i&&r instanceof i)&&t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({}),h=(e,t)=>r(e,t)&&!c(e),g=e=>h(e[0])?[e[0],e.slice(1)]:[{},e];function _(t){let r=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_,Node:v}=r,y,b=new Set,x=[],S,C=e=>_.createElement(e),w=e=>r.requestAnimationFrame(e),T=t=>e(t)?t:[],E=(e,t,n)=>{let r=S;S=t;try{return e(n)}catch(e){return g({error:e}),n}finally{S=r}},D=0,O=!1,k=t=>{let{el:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.det=-1,!0):t.det!==-1&&(t.det??=D,t.det==D&&(O=!0))},A=new Set,j=!1,M=()=>{j||(j=!0,w(()=>r.setTimeout(N)))},N=()=>{j=!1,D++,O=!1,b.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];k(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&b.delete(e)}),O&&(j=!0,r.setTimeout(N,100))},P=0,F=!1,I=(e,t)=>{if(!x.length&&(F?w(L):queueMicrotask(L)),x.push([e,t,++P]),e.listeners)for(let t of e.listeners)t.dirty=!0},L=()=>{for(let e=0,t=x.length;e<t;){let n;for(let r=e;r<t;r++){let e=x[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)re(e.computed,e);t=x.length}let e=x;x=[];let t=A;A=new Set,F=!0;let n=new Map;for(let[t,r,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(n.has(e)||n.set(e,{state:t,ops:[]}),n.get(e).ops.push(r)):n.set(e,0));let r=(e,t)=>{try{G(e,t)}catch(e){g({error:e})}};for(let[e,i]of n){if(!i){r(e);continue}let{state:n,ops:a}=i;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?r(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?r(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(n.rawVal).length==e.el.children.length?r(e,[`setIndexes`,void 0,a,n.rawVal]):a.length==1&&f.includes(a[0][0])?r(e,a[0]):r(e,[`assign`,T(n.rawVal),t]))}F=!1,M()},R=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),b.add(t),t.bindings.push(e))},z=(e,t)=>{for(let n of t)c(n)&&R(e,n)},B,V={g:{add:e=>R(B,e)}},H=(e,t,n)=>{let r=S,i=B;S=V,B=e;try{return t(n)}catch(e){return g({error:e}),n}finally{S=r,B=i}},U=e=>{let t=S,n=B;S=V,B=e;try{return e.fn({element:e.el})}finally{S=t,B=n}};class W{constructor(e,t,n,r,i,a,o){this.op=P,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let G=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:c,key:l,prp:u}=e;if(t)return J(r,c,t);if(l!==void 0)return ue(r,l,u,i?U(e):a?a({element:r})(...n.map(o)):n.val,!0);let d=i?U(e):a?a({element:r,renderItem:c})(...n.map(o)):n.rawVal;if(d!==r){if(r.nodeType==3&&d!=null&&d!==!1&&typeof d!=`object`){r.data=d;return}let t=s(e.el=X(d)),n=s(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class K{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(t,n,r){let{s:i,d:o,p:s,t:u}=this;if(S?.g?.add(i),n===`_bauRaw`)return t;if(n===`_bauPath`)return s;let f=t[n],p=f?._bauPath;if(p?!s.length&&p[0]!==n:!c(f)&&a(f)){let e=l(f);t[n]=new Proxy(e,new K(i,o,[...s,n],u??e))}else if(e(t)&&d.includes(n)){let e=t[n];return(...r)=>{let a=e.apply(t,r);return I(i,[n,a,r,o,s]),a}}return Reflect.get(t,n,r)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),u=[...o,t],d=l(a);if(s&&l(d[u[0]])!==s){let e=d.findIndex?.(e=>l(e)===s);if(!(e>=0))return I(i),c;u[0]=``+e}let f=d;for(let e=0;e<u.length-1;e++)A.add(f=l(f[u[e]]));return I(i,[`setItem`,0,0,a,u]),c}}let q=(e,t)=>new Proxy(t,new K(e,t)),J=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let d=[],f=i,p=[],m=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&f.has(l(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(p[r]=-1,t(e,r,i)):(d[s]=!0,p[r]=s,n[s])});if(p.every(e=>e<0)){e.replaceChildren(...m);return}n.forEach((e,t)=>d[t]||e.remove());let h=u(p);for(let e=m.length-1,t=null;e>=0;t=m[e--])h[e]||s(m[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,l(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class Y{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&a(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return S?.g?.add(this),this.computed&&this.dirty&&re(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?q(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;S?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&I(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&I(this))}}Y.prototype.__isState=!0;let ee=(e,t)=>new Y(e,t),X=t=>{if(t==null||t===!1){let e=C(`span`);return e.style.display=`none`,e}if(typeof t==`object`){if(t.nodeType)return t;if(e(t)){let e=[];return te(e,t),e}}return _.createTextNode(t)},te=(t,n)=>{for(let r of n)e(r)?te(t,r):t.push(X(r))},ne=[],re=(e,t)=>{let n=ne.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),ne.push(n),t.dirty=!1},ie=(e,t)=>{let n=ee(void 0,t);return n.computed=e,re(e,n),n},ae=(e,t)=>R(new W(e,void 0,void 0,void 0,t),t),oe=(t,n)=>{let r=n.rawVal,i=typeof r==`string`,a=i?_.createTextNode(r):X(r);ae(a,n),i||!e(a)?t.appendChild(a):t.append(...a)},Z=(t,n)=>{if(e(n))return se(t,n,0);if(n==null)return;if(typeof n==`object`&&n.nodeType)return t.appendChild(n);if(c(n))return oe(t,n);if(!i(n))return t.appendChild(X(n));let r=_e(n);e(r)?t.append(...r):t.appendChild(r)},se=(e,t,n)=>{for(let r=n;r<t.length;r++)Z(e,t[r])},ce=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??ce(n(e),t)),le=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,ue=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=le(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},de=(e,t)=>c(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&i(e)?2:0),fe=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new W(e,t,r,void 0,n),R(a,n);else if(i==2)a=new W(e,t,r,n),s=H(a,n,{element:e});else{if(i===y)return y(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(o)),a=new W(e,t,r,void 0,n.deps,n.renderProp),z(a,n.deps)}ue(e,t,r,s,!1)},Q=(e,t,n=1)=>w(()=>e.isConnected?t():n&&Q(e,t,n-1)),$=new Map,pe,me=(e,t)=>{pe??=new r.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of $)e.isConnected||($.delete(e),t({element:e}));$.size||pe.disconnect()}),$.size||pe.observe(e.ownerDocument,{childList:!0,subtree:!0}),$.set(e,t)},he=(e,t)=>new r.MutationObserver(n=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),ge=(e=``)=>new Proxy({},{get:(t,r)=>r!=`then`&&(t[r]??=(()=>{let t=e?_.createElementNS(e,r):C(r),i=n(t),a=e||r.includes(`-`),o=Object.create(null);return function(){let n=arguments.length,s=arguments[0],c=n>0&&h(s,v),l=a?t.cloneNode(!1):C(r),u=!1,d=!1;if(c){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&p.includes(t)){t==`bauUpdate`?l[t]=n:d=!0;continue}if(n==null)continue;let{isProp:r,autofocus:a,htmlClass:c,event:f}=o[t]??={isProp:!!ce(i,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(u||=a,typeof n==`string`){r?l[t]=n:c?l.className=n:l.setAttribute(t,n);continue}if(typeof n==`function`&&r&&f&&!n.isDerived&&!(`renderProp`in n)){l[t]=n;continue}let m=de(n,f);m?fe(l,t,n,r,m):r?l[t]=n:l.setAttribute(t,le(n))}d&&s.bauChildMutated&&he(l,s.bauChildMutated)}let f=+!!c;if(n-f==1){let e=arguments[f];typeof e==`string`&&e||typeof e==`number`?l.textContent=e:Z(l,e)}else n>f&&se(l,arguments,f);return u&&l.autofocus&&l.focus&&Q(l,()=>l.focus()),d&&(s.bauCreated?.({element:l}),(s.bauMounted||s.bauUnmounted)&&Q(l,()=>{s.bauUnmounted&&me(l,s.bauUnmounted),s.bauMounted?.({element:l})})),l}})())}),_e=e=>{let t=new W(void 0,void 0,void 0,e);return t.el=X(H(t,e,m))},ve=({deps:e,element:t,render:n,renderItem:r})=>{let i=X(n({element:t,renderItem:r})(...e.map(o))),a=new W(i,void 0,void 0,void 0,e,n,r);return z(a,e),i},ye={tags:ge(),tagsNS:ge,state:ee,bind:ve,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t,i)=>{let a=X(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ve({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:ie,stateSet:b};if(t?.templateFactory){let e=t.templateFactory({document:_,isState:c,subscribeChild:ae,getPropKind:de,bindProp:fe,writeProp:ue});y=e.prepareProp,ye.template=e.template}return ye}var v=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},y=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},b=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function x(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=b(i,a),s=v(o);return!n.getElementById(s)&&y(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var S=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],C=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],w=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],T=e=>`var(--color-${e})`,E=()=>S.map(([e])=>`
.outline.${e} {
  border: 1px solid var(--color-border);
  color: var(--font-color-base)
}
/* A tint of the color on the background, light whatever the color: its lightest
   shade, a multiple of its lightness, stays dark for a dark color such as neutral */
.soft.${e} {
  background-color: color-mix(in srgb, var(--color-${e}) 15%, var(--background-color));
}
.solid.${e} {
  background-color: ${T(e)};
}
`).join(`
`),D=e=>e.map(([e])=>`
.${e} {
  --accent: var(--color-${e});
  --accent-text: var(--color-${e}-text);
  /* The edge of a field: gray for neutral, else the color */
  --accent-border: ${e==`neutral`?`var(--color-border)`:`var(--color-${e}-text)`};
  --accent-light: var(--color-${e}-light);
  --accent-lightest: var(--color-${e}-lightest);
}
`).join(`
`),O=()=>S.flatMap(([e])=>[`--color-${e}-s: var(--color-${e}-dark-s);`,`--color-${e}-text: hsl(var(--color-${e}-h), var(--color-${e}-s), 70%);`]).join(`
`),k=e=>100-e*10,A=()=>Array(10).fill(``).map((e,t)=>`--color-gray-${t*100}: hsl(240, 5%, ${k(t)}%);`).join(`
`),j=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),M=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...C.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...w.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function N({createGlobalStyles:e},{colorPalette:t=S}={}){e`
    * {
      margin: 0;
      padding: 0;
    }
   
    :root {
      --color-scheme: light;
      --contrast-background-value: 90%;
      --contrast-foreground-value: 70%;
      --contrast-background-dark-value: 70%;
      --contrast-foreground-dark-value: 90%;
      --color-white: #fff;
      --color-black: #000;
      ${t.map(([e,t])=>M([e,t])).join(`
`)}
      ${A()}
      ${j({})}
      ${E()}
      ${D(t)}
      --color-content: hsl(240, 10%, 4%);
      --color-content-inverse: hsl(0, 0%, 98%);
      --color-content-secondary: hsl(240, 4%, 46%);
      /* The edge of the fields, 3:1 at least on the background */
      --color-border: hsl(240, 5%, 58%);
      /* The edge of a card or a button, its text tells it */
      --color-border-subtle: hsl(240, 6%, 90%);
      --color-hover: hsl(240, 5%, 96%);
      --color-focus: var(--color-content);
      --background-color: var(--color-white);
      --global-border-width: 1px;
      --global-radius: 0.375rem;
      --font-color: var(--color-content);
      --font-color-base: var(--color-content);
      --font-color-disabled: var(--color-emphasis-600);
      --font-color-inverse: var(--color-content-inverse);
      --font-color-secondary: var(--color-content-secondary);
      --font-color-inverse-secondary: hsl(0, 0%, 85%);
      --font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto,
        "Helvetica Neue", Arial, sans-serif;
      --font-family-monospace: Consolas, monospace;
      --font-weight-light: 300;
      --font-weight-normal: 400;
      --font-weight-semibold: 500;
      --font-weight-bold: 700;
      --global-spacing: 1rem;
      --spacing-vertical: var(--global-spacing);
      --spacing-horizontal: var(--global-spacing);
      --transition-fast: 200ms;
      --transition-slow: 400ms;
      /* Barely there */
      --shadow-s: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
      --shadow-m: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1);
      --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
        0 4px 6px -4px rgba(0, 0, 0, 0.1);
      --font-size-base: 100%;
      --line-height-base: 1.65;
      --link-color: var(--color-primary);
      --brightness-hover-always: 110%;
      --brightness-active-always: 120%;
      --brightness-hover: 95%;
      --brightness-hover-reverse: 140%;
      --brightness-active: 90%;
      .plain {
        background-color: var(--background-color);
      }
      .outline {
        background-color: var(--background-color);
      }
      .solid {
        color: var(--font-color-inverse);
      }
      .sm {
        font-size: 0.8rem;
      }
      .md {
        font-size: 1rem;
      }
      .lg {
        font-size: 1.2rem;
      }
    }
    :root {
      font-family: var(--font-family);
      color-scheme: var(--color-scheme);
      color: var(--color-content);
      font: var(--font-size-base) / var(--line-height-base) var(--font-family);
    }
    body {
      background-color: var(--background-color);
    }
    /* One focus ring for the keyboard, around the element */
    :focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
    }
    /* Text fields: the ring on their border, inside their box, so a
       parent with overflow and no padding does not clip it */
    input:not([type="checkbox"], [type="radio"], [type="range"]):focus-visible,
    textarea:focus-visible,
    select:focus-visible {
      outline-offset: -1px;
    }
    html:has(dialog[open]) {
      overflow: hidden;
    }
    html[data-theme="dark"] {
      ${O()}
      --color-scheme: dark;
      --background-color: hsl(240, 10%, 4%);
      --color-border: hsl(240, 5%, 42%);
      --color-border-subtle: hsl(240, 4%, 18%);
      --color-hover: hsl(240, 4%, 14%);
      /* A neutral fill seen on the dark background */
      --color-neutral-l: 26%;
      /* The primary color, light enough to be read on the dark background */
      --link-color: hsl(var(--color-primary-h), var(--color-primary-s), 70%);
      --hover-overlay: rgba(255, 255, 255, 0.05);
      --color-content: hsl(0, 0%, 98%);
      --color-content-secondary: hsl(240, 5%, 65%);
      --brightness-hover-always: 115%;
      --brightness-active-always: 120%;
      --brightness-active: 140%;
      --brightness-hover: 125%;
      --brightness-hover-reverse: 70% ${j({dark:!0})};
    }
  `}function P(e){let t=_(),n=x({target:window.document.getElementById(`bau-css`)});return N(n),{bau:t,...n,tr:e=>e,window,...e}}var F=({parents:e=[],routes:t})=>t.flatMap(t=>{let n=[...e,t];return[...t.action||t.redirect&&!t.children?[{chain:n,regex:I(n)}]:[],...t.children?F({parents:n,routes:t.children}):[]]}),I=e=>{let t=e.map(({path:e})=>e instanceof RegExp?e.source:e).filter(Boolean).map(e=>String.raw`\/${e}`).join(``);return RegExp(`^${t||String.raw`\/`}$`)},L=/^[\0-\x20]*[a-z][a-z\d+.-]*:/i,R=(e,t)=>{let{defaultPrevented:n,button:r,metaKey:i,ctrlKey:a,shiftKey:o,altKey:s}=e;if(n||r||i||a||o||s)return!1;let c=t.getAttribute(`href`),{target:l,origin:u,pathname:d,search:f,hash:p}=t,{location:m}=window;return!!c&&!L.test(c)&&(!l||l==`_self`)&&!t.hasAttribute(`download`)&&u==m.origin&&!(p&&d==m.pathname&&f==m.search)};function z({context:e,base:t=``,container:n,routes:r}){let{bau:i,window:a}=e,{document:o,history:s}=a,c,l=e=>{for(let{chain:t,regex:n}of c??[]){let r=e.match(n);if(r)return{chain:t,match:r}}},u=e=>{let t=l(e);if(!t)throw Error(`No route for ${e}`);return t},d=({chain:e,search:t})=>e.reduce((e,t)=>t.search?{...e,...t.search(e)}:e,Object.fromEntries(new URLSearchParams(t))),f=({chain:e,match:t},n)=>e.at(-1).action({match:t,search:n}),p=[],m={leave:new Set,show:new Set,error:new Set},h=(e,t)=>(m[e].add(t),()=>m[e].delete(t)),g=e=>{if(!m.error.size)throw e;for(let t of m.error)t({error:e,to:N.val})},_=e=>{let t=f(e,N.val.search),n=e.chain.filter(e=>e.layout),r=0;for(;p[r]&&p[r].route===n[r];)r++;let a=t.component(),o=[];for(let e=n.length-1;e>=r;e--){let t=i.state(a);a=n[e].layout({outlet:t}),o.unshift({route:n[e],outlet:t})}return{result:t,depth:r,child:a,created:o}},v=i.state();i.derive(()=>{let e=v.val?.();e&&(o.title=e)});let y=i.state(),b=new Map,x=e=>{for(let t of o.head.querySelectorAll(`meta[name]`))if(t.name==e)return t},S=(e,t)=>{let n=x(e);if(t==null)return n?.remove();n||(n=o.createElement(`meta`),n.name=e,o.head.append(n)),n.content=t},C=(e={})=>{for(let t in e)e[t]!=null&&!b.has(t)&&b.set(t,x(t)?.content??null);for(let[t,n]of b)S(t,e[t]??n)};i.derive(()=>C(y.val?.()));let w,T=e=>{let t=E,r=N.val;if(w){for(let e of m.leave)if(e({from:w,to:r}),t!=E)return}let i=[...B];B.clear();let a;try{a=_(e)}catch(e){for(let e of i)B.add(e);return g(e)}let{result:s,depth:c,child:l,created:u}=a;c?p[c-1].outlet.val=l:n.replaceChildren(l),p=[...p.slice(0,c),...u],v.val=s.title;let d=s.title?.();d&&(o.title=d),y.val=s.meta,C(s.meta?.());let f={from:w,to:r,route:s};w=r;for(let e of m.show)if(e(f),t!=E)return},E=0,D=({found:e,index:t,render:n})=>{for(;t<e.chain.length;t++){let{redirect:r}=e.chain[t],i;try{i=typeof r==`function`?r({match:e.match,search:N.val.search}):r}catch(e){return g(e)}if(i?.then){let r=t+1;return i.then(t=>n==E&&(t?W(t):D({found:e,index:r,render:n})),e=>n==E&&g(e))}if(i)return W(i)}T(e)},O=()=>{let e=++E,t=l(P);if(!t)return g(Error(`No route for ${P}`));D({found:t,index:0,render:e})},k=e=>e==t||e.startsWith(`${t}/`),A=e=>(k(e)?e.slice(t.length):e)||`/`,j=e=>e[0]==`/`?t+e:e,M=()=>{let{search:e,hash:t}=a.location,n=A(a.location.pathname),{_bauIndex:r,...i}=s.state??{};return{pathname:n,search:d({chain:l(n)?.chain??[],search:e}),hash:t,state:i}},N=i.state(M()),P=N.val.pathname,I=s.state?._bauIndex??0;s.replaceState({...s.state,_bauIndex:I},``);let L=()=>{N.val=M(),P!=N.val.pathname&&(P=N.val.pathname,O())},z=({url:e,replace:t=!1,state:n={},resetScroll:r=!0})=>{let i=a.location.pathname;t||=new URL(e,a.location.href).href==a.location.href,t||I++,s[t?`replaceState`:`pushState`]({...n,_bauIndex:I},``,e),r&&a.location.pathname!=i&&a.scrollTo({top:0,left:0}),L()},B=new Set,V=()=>{for(let{when:e,confirm:t}of B)if(e())return t();return!0},H=({when:e,confirm:t=()=>a.confirm(`Leave this page? Your changes will be lost.`)})=>{let n={when:e,confirm:t};return B.add(n),()=>B.delete(n)};a.addEventListener(`beforeunload`,e=>{for(let{when:t}of B)if(t())return e.preventDefault()});let U=e=>{let t=new URL(e.url,a.location.href).pathname==a.location.pathname||V();t?.then?t.then(t=>t&&z(e)):t&&z(e)},W=e=>z({url:j(e),replace:!0}),G=(e,{search:t,...n}={})=>{let r=j(e);if(t){let e=typeof t==`function`?t(N.val.search):t,n=new URLSearchParams;for(let[t,r]of Object.entries(e))r==null||n.set(t,r);let i=String(n);r=`${r||a.location.pathname}${i&&`?`}${i}`}U({...n,url:r})},K;a.addEventListener(`popstate`,()=>{let e=s.state?._bauIndex;e??(e=I+1,s.replaceState({...s.state,_bauIndex:e},``));let t=I-e;if(I=e,K==`skip`)return K=void 0;let n=K==`pass`||A(a.location.pathname)==P||V();if(K=void 0,n===!0)return L();K=`skip`,s.go(t),n?.then?.(e=>{e&&(K=`pass`,s.go(-t))})}),o.addEventListener(`click`,e=>{let t=e.target.closest?.(`a`);t&&R(e,t)&&k(t.pathname)&&(e.preventDefault(),U({url:t.getAttribute(`href`)}))});let q=new WeakSet,J=e=>{let t=e.target.closest?.(`a`);if(t?.origin==a.location.origin&&k(t.pathname))for(let e of l(A(t.pathname))?.chain??[])e.preload&&!q.has(e)&&(q.add(e),e.preload())};o.addEventListener(`pointerover`,J),o.addEventListener(`focusin`,J);let Y={resolve:({pathname:e,search:t=``})=>{let n=u(e);return f(n,d({chain:n.chain,search:t}))},navigate:G,location:N,block:H,refresh:()=>O(),on:h};return e.router=Y,c=F({routes:r()}),N.val=M(),O(),Y}var B=`:is(${[`neutral`,`primary`,`success`,`danger`,`warning`].map(e=>`.${e}`).join(`, `)})`;function V(e,t={}){let{bau:n,css:r,window:i}=e,{input:a}=n.tags,o=t.storageKey??`theme`,s=()=>{try{return i.localStorage.getItem(o)}catch{return null}},c=e=>{i.document.documentElement.setAttribute(`data-theme`,e);for(let t of i.document.getElementsByName(`theme-switch`))t.checked=e==`dark`;try{i.localStorage.setItem(o,e)}catch{}};c(s()??(i.matchMedia?.(`(prefers-color-scheme: dark)`).matches?`dark`:`light`));let l=r`
    position: relative;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    border-radius: var(--global-radius);
    appearance: none;
    transition: all var(--transition-fast);
    &::after {
      content: "\u2600";
      font-size: x-large;
      transition: all var(--transition-fast);
    }
    &:checked::after {
      content: "\u263D";
    }
    &:hover {
      cursor: pointer;
      filter: brightness(var(--brightness-hover));
    }
    &:hover.solid {
      filter: brightness(var(--brightness-hover-always));
    }
    &.sm {
      /* WCAG 2.5.8, the size of a target */
      width: max(24px, 1.7rem);
      height: max(24px, 1.7rem);
    }
    &.sm::after {
      font-size: 1rem;
    }
    &.md {
      width: 2rem;
      height: 2rem;
    }
    &.md::after {
      font-size: 1.5rem;
    }
    &.lg {
      width: 3rem;
      height: 3rem;
    }
    &.lg::after {
      font-size: 2.3rem;
    }
    &.theme-switch.outline${B} {
      color: var(--accent-text);
    }
  `;function u(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,onclick:s,...u},d]=g(e);return a({role:`switch`,"aria-label":`Dark theme`,title:`Switch Theme`,name:`theme-switch`,...u,class:[`theme-switch`,o,r,n,l,t?.class,u.class],type:`checkbox`,checked:i.document.documentElement.getAttribute(`data-theme`)==`dark`,onclick:e=>{c(e.target.checked?`dark`:`light`),s?.(e)}},d)}return{ThemeSwitch:u}}var H=e=>{let{bau:t,css:n}=e,{header:r,h1:i,label:a}=t.tags,{ThemeSwitch:o}=V(e),s=n`
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: var(--header-background-color);
    padding-inline: 3rem;
    padding-block: 1rem;
    box-shadow: 0 0 3px 3px rgb(0 0 0 / 3%);
    & h1 {
      font-size: 1.5rem;
    }
    & label {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      cursor: pointer;
      &::after {
        font-size: small;
        content: "Dark Mode";
      }
      &:has(> input:checked) {
        &::after {
          content: "Light Mode";
        }
      }
    }
  `;return{Header:()=>r({class:s},i(`Where in the world?`),a(o()))}},U=e=>{let{bau:t,css:n}=e,{div:r}=t.tags,{Header:i}=H(e);function a({outlet:e}){return r({class:n`
          display: flex;
          min-width: 100vw;
          min-height: 100vh;
          flex-direction: column;
        `},i(),r({style:`flex-grow: 1`},()=>e.val))}return{LayoutDefault:a}};function W(e,t={}){let{bau:n,css:r}=e,{input:i}=n.tags,a=r`
    display: inline-block;
    box-shadow: var(--shadow-s);
    border-radius: var(--global-radius);
    box-sizing: border-box;
    color: inherit;
    transition: background-color var(--transition-fast) ease-in-out;
    /* Readable, WCAG 1.4.3; on solid, the inverse one */
    &::placeholder {
      color: var(--font-color-secondary);
    }
    &.input:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    &.sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.75rem;
    }
    &.md {
      padding: 0.5rem 0.75rem;
      font-size: 0.875rem;
    }
    &.lg {
      padding: 0.625rem 1rem;
      font-size: 1rem;
    }
    &.input${B} {
      border: 1px solid transparent;
    }
    /* The edge of the field, seen on the background, WCAG 1.4.11; the
       focus ring is the global one */
    &.input.plain${B}:focus {
      border-color: var(--accent-border);
    }
    &.input.outline${B} {
      border-color: var(--accent-border);
    }
    &.input.solid${B} {
      &::placeholder {
        color: var(--font-color-inverse-secondary);
      }
      &:hover {
        background-color: var(--accent-light);
      }
    }
  `;function o(e){let{variant:n=t.variant??`outline`,color:r=t.color??`neutral`,size:o=t.size??`md`,...s}=e;return i({type:`text`,...s,class:[`input`,t.class,o,r,n,a,e.class]})}return{Input:o}}var G=e=>`url('data:image/svg+xml,<svg fill="${encodeURIComponent(e)}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>')`;function K(e,t={}){let{css:n}=e,r=n`
    &.inputSearch {
      background-image: ${G(`hsl(0, 0%, 50%)`)};
      background-repeat: no-repeat;
      &.solid {
        background-image: ${G(`hsl(0, 0%, 85%)`)};
      }
      &.input.sm {
        background-size: 0.75rem;
        background-position: 0.5rem center;
        padding-left: 1.75rem;
      }
      &.input.md {
        background-size: 0.875rem;
        background-position: 0.75rem center;
        padding-left: 2.125rem;
      }
      &.input.lg {
        background-size: 1rem;
        background-position: 1rem center;
        padding-left: 2.5rem;
      }
    }
  `,{Input:i}=W(e,t);function a(e){return i({type:`search`,...e,class:[`inputSearch`,r,e.class]})}return{InputSearch:a}}function q(e,t){let{bau:n,css:r,window:i}=e,{dialog:a}=n.tags,o=r`
    width: fit-content;
    margin: 0;
    background: var(--background-color);
    border: none;
    box-shadow: var(--shadow-m);
    padding: 0rem;
    margin: 0rem;
    /* Fade in and out. "overlay" and "display" keep the dialog on screen
       while it fades out, after close() has already made the page usable */
    transition: opacity 0.3s ease-in-out, overlay 0.3s allow-discrete,
      display 0.3s allow-discrete;
    opacity: 0;
    &[open] {
      opacity: 1;
      @starting-style {
        opacity: 0;
      }
    }
  `,s,c,l=()=>{s.showModal();let e=c.getBoundingClientRect(),t=s.getBoundingClientRect();e.x<i.innerWidth/2?s.style.left=e.left+`px`:s.style.left=e.right-t.width+`px`,e.y<i.innerHeight/2?(s.style.top=e.top+e.height+`px`,s.style.height=Math.min(s.scrollHeight,i.innerHeight-e.top-e.height)+`px`):(s.style.top=Math.max(0,e.top-t.height)+`px`,s.scrollHeight>e.top&&(s.style.height=e.top+`px`))},u=()=>s.close();function d(...e){let[{contentEl:n,triggerEl:r,onClose:i,...l}]=g(e),u=a({...l,class:[`popover`,o,t?.class,l?.class],onclick:e=>{e.target===u&&u.close()},onclose:()=>i?.call()},n);return s=u,c=r,u}return{Popover:d,open:l,close:u}}function J(e,t={}){let{bau:n,css:r}=e,i=r`
    color: inherit;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    border: none;
    border-radius: var(--global-radius);
    font-weight: var(--font-weight-semibold);
    text-align: center;
    text-decoration: none;
    overflow: hidden;
    box-sizing: border-box;
    user-select: none;
    transition: all var(--transition-slow);
    /* A subtle edge and the text of the color, or a fill */
    &.outline${B} {
      border: 1px solid var(--color-border-subtle);
      box-shadow: var(--shadow-s);
      color: var(--accent-text);
    }
    &.plain${B} {
      color: var(--accent-text);
    }
    &:hover {
      cursor: pointer;
    }
    &:is(.plain, .outline):hover {
      background-color: var(--color-hover);
    }
    &.solid:hover {
      opacity: 0.9;
    }
    &.button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
      pointer-events: none;
    }
    &.sm {
      padding: 0.25rem 0.75rem;
      font-size: 0.75rem;
      /* WCAG 2.5.8, the size of a target */
      min-width: 1.75rem;
      min-height: 1.75rem;
    }
    &.md {
      padding: 0.5rem 1rem;
      font-size: 0.875rem;
      min-width: 2.25rem;
      min-height: 2.25rem;
    }
    &.lg {
      padding: 0.5rem 2rem;
      font-size: 1rem;
      min-width: 2.5rem;
      min-height: 2.5rem;
    }
    & i {
      font-style: normal;
    }
  `;function a(...e){let[{size:r=t.size??`md`,variant:a=t.variant??`none`,color:o=t.color??`none`,href:s,...c},l]=g(e);return(s?n.tags.a:n.tags.button)({...!s&&{type:`button`},...c,class:[`button`,a,r,o,i,t.class,c.class],href:s},l)}return{Button:a}}function Y(e,t={}){let{bau:n,css:r}=e,{ul:i}=n.tags,a=r`
    display: flex;
    flex-direction: column;
    list-style: none;
    padding: 0;
    margin: 0 0;
    &.solid {
      & li:hover {
        filter: brightness(var(--brightness-hover-always));
      }
      & li.active {
        filter: brightness(var(--brightness-active-always));
      }
    }
    & > li {
      padding: 0.4rem;
      cursor: pointer;
      background-color: inherit;
      transition: all var(--transition-slow) ease-out;
      display: flex;
      align-items: center;
      &:hover {
        filter: brightness(var(--brightness-hover));
      }
      &.active {
        filter: brightness(var(--brightness-active));
      }
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...s},c]=g(e);return i({...s,class:[`list`,a,o,r,n,t?.class,s.class]},c)}return{List:o}}var ee=0;function X(e){let{bau:t}=e,{li:n}=t.tags,{Button:r}=J(e),{List:i}=Y(e);function a({role:a,label:o,items:s,Item:c,itemProps:l,onClickItem:u,activeOnOpen:d,listProps:f,buttonProps:p,buttonChildren:m,color:h,variant:g,size:_}){let{Popover:v,...y}=q(e),b=t.state(0),x=t.state(!1),S=`${a}-${++ee}`,C=e=>`${S}-item-${e}`,w=()=>{d&&(b.val=d()),y.open(),O.focus(),x.val=!0},T=y.close,E=()=>s.length-1,D=e=>{if(!A.open){(e.key==`ArrowDown`||e.key==`ArrowUp`)&&(e.preventDefault(),w());return}let t=b.val,n={ArrowDown:()=>t<E()?t+1:0,ArrowUp:()=>t<=0?E():t-1,Home:()=>0,End:E};if(n[e.key])b.val=n[e.key](),O.children[b.val].scrollIntoView({block:`nearest`});else if(e.key==`Enter`||e.key==` `){let e=O.children[t];(e.firstElementChild??e).click()}else if(e.key==`Escape`)T();else return;e.preventDefault()},O=i({id:`${S}-list`,role:a,tabindex:`-1`,"aria-label":o,"aria-activedescendant":()=>C(b.val),class:[h,g],...f},s.map((e,t)=>n({id:C(t),class:()=>[b.val==t&&`active`],onclick:e=>{b.val=t,u(t),e.preventDefault()},...l(t)},c(e)))),k=r({type:`button`,"aria-haspopup":a,"aria-controls":`${S}-list`,"aria-expanded":()=>String(x.val),onclick:e=>{A.open?T():w(),e.preventDefault()},color:h,variant:g,size:_,...p},m),A=v({"aria-label":o,triggerEl:k,contentEl:O,onClose:()=>x.val=!1});return{buttonEl:k,popoverEl:A,onkeydown:D,close:T}}return{PopupList:a}}var te={sm:12,md:16,lg:24};function ne(e,t={}){let{bau:n,css:r,keyframes:i}=e,{svg:a,circle:o}=n.tagsNS(`http://www.w3.org/2000/svg`),s=r`
    visibility: hidden;
    opacity: 0;
    transition: all var(--transition-slow) ease-in-out;
    &.visibility {
      visibility: visible;
      opacity: 1;
    }
    animation: ${i`
    100% {
      transform: rotate(360deg);
    }
  `} 2s linear infinite;
    & .path {
      stroke-linecap: round;
      animation: ${i`
0% {
  stroke-dasharray: 1, 150;
  stroke-dashoffset: 0;
}
50% {
  stroke-dasharray: 90, 150;
  stroke-dashoffset: -35;
}
100% {
  stroke-dasharray: 90, 150;
  stroke-dashoffset: -124;
}
  `} 1.5s ease-in-out infinite;
    }
    &${B} {
      background-color: transparent;
    }
    &:is(.plain, .outline)${B} .path {
      stroke: var(--accent-text);
    }
    &.outline${B} {
      border: none;
    }
    &.solid${B} {
      background-color: transparent;
      & .path {
        stroke: var(--font-color-inverse);
      }
    }
  `;function c({size:e=t.size??`md`,color:n=t.color??`primary`,variant:r=t.variant??`outline`,visibility:i=!0,...c}={}){return a({"aria-label":`Loading`,...c,class:{deps:[i],renderProp:()=>e=>[`spinner`,s,n,r,e==0?``:`visibility`,t.class,c.class]},role:`progressbar`,width:te[e],height:te[e],viewBox:`0 0 50 50`},o({class:`path`,cx:`25`,cy:`25`,r:`20`,fill:`none`,"stroke-width":`5`}))}return{Spinner:c}}function re(e,t={}){let{bau:n,css:r}=e,{div:i,select:a,option:o}=n.tags,{PopupList:s}=X(e),c=r`
    & select {
      width: 0;
      height: 0;
      opacity: 0;
      border: 0;
    }
    & dialog {
      outline: none;
    }
    & button {
      &.lg {
        padding: 0.8rem;
      }
      box-shadow: var(--shadow-s);

      &::after {
        content: "\u25BC";
      }
      &.loading::after {
        display: none;
      }
    }
    & button.plain {
      color: var(--font-color-secondary);
    }
    & button.plain${B}::after {
      color: var(--font-color-secondary);
    }
    & button.outline${B}::after {
      color: var(--accent-text);
    }
  `;function l({size:r=t.size??`md`,variant:l=t.variant??`outline`,color:u=t.color??`neutral`,label:d,Option:f,options:p,defaultOption:m,getOptionLabel:h,getOptionValue:g,onSelect:_=()=>{},loading:v,name:y,required:b,value:x,oninvalid:S,...C}){let{Spinner:w}=ne(e,{variant:l,color:u,size:r}),T=n.state(m?p.findIndex(e=>g(e)==g(m)):-1),{buttonEl:E,popoverEl:D,onkeydown:O,close:k}=s({role:`listbox`,label:d,items:p,Item:f,itemProps:e=>({role:`option`,"aria-selected":()=>String(T.val==e)}),onClickItem:e=>{let t=p[e];A.value=g(t),A.setCustomValidity(``),T.val=e,k(),_(t)},activeOnOpen:()=>Math.max(T.val,0),buttonProps:{role:`combobox`,"aria-label":d,class:v==1&&`loading`,disabled:v},buttonChildren:[()=>T.val<0?d:h(p[T.val]),()=>v==1&&w({visibility:v})],color:u,variant:l,size:r}),A=a({name:y,required:b,oninvalid:S,"aria-label":d,tabindex:`-1`,"aria-hidden":`true`},o({value:``},`--Select Category--`),p.map(e=>o({value:g(e)},h(e))));return A.value=m?g(m):x,i({...C,class:[`select`,u,r,c,t.class,C.class],onkeydown:O},A,E,D)}return{Select:l}}function ie(e){let{bau:t,css:n}=e,{span:r,div:i}=t.tags,{Select:a}=re(e,{color:`neutral`,variant:`plain`}),o=[{label:`All`},{label:`Africa`},{label:`Americas`},{label:`Asia`},{label:`Europe`},{label:`Oceania`}],s=e=>i({class:n`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},r(e.label),r(e.code)),c=n``;return{SelectRegion:e=>a({name:`region`,class:c,options:o,Option:s,getOptionValue:({label:e})=>e,getOptionLabel:({label:e})=>e,label:`Filter by region`,...e})}}function ae(e,t={}){let{bau:n,css:r,keyframes:i}=e,{div:a}=n.tags,o=r`
    background-color: var(--color-emphasis-200);
    position: relative;
    overflow: hidden;
    &::after {
      animation: 2s linear 0.5s infinite normal none running ${i`
    0% {
      transform: translateX(-100%);
    }
    50% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(100%);
    }
  `};
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.4),
        transparent
      );
      content: "";
      position: absolute;
      transform: translateX(-100%);
      inset: 0px;
    }
  `;function s(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:i=t.color??`neutral`,...s},c]=g(e);return a({...s,class:[`skeleton`,n,o,t?.class,s?.class]},c)}return{Skeleton:s}}var oe={danger:`⚠`,warning:`⚠`,success:`✔`,primary:`ⓘ`,neutral:`ⓘ`};function Z(e,t={}){let{bau:n,css:r}=e,{div:i,span:a}=n.tags,o=r`
    display: inline-flex;
    max-width: 600px;
    justify-content: flex-start;
    align-items: center;
    font-weight: var(--font-weight-semibold);
    box-shadow: var(--shadow-m);
    border-radius: var(--global-radius);
    &.sm {
      & .icon {
        font-size: 1.3rem;
      }
    }
    &.lg {
      & .icon {
        font-size: 2.5rem;
      }
    }
    & .icon {
      padding: 0 0.5rem;
      font-size: 2rem;
    }
    & .content {
      padding: 0 0.5rem;
      display: flex;
      flex-grow: 1;
      flex-direction: column;
      align-items: flex-start;
      justify-content: space-around;
    }
    & .button-close {
      margin: 1rem;
      /* On the color of the alert: its text color, no background of its own */
      background: none;
      color: inherit;
    }
    &.alert {
      &:is(.plain, .outline)${B} .icon {
        color: var(--accent-text);
      }
      &.outline${B} {
        border: 1px solid var(--accent-border);
      }
    }
  `,{Button:s}=J(e),c=({onclick:e})=>s({"aria-label":`Close`,onclick:e,class:`button-close`},`✖`);function l(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:s=t.color??`neutral`,onRemove:l,...u},d]=g(e);return i({...u,class:[`alert`,`alert-${r}`,t.class,r,s,n,o,u.class],role:`alert`},a({class:`icon`,"aria-hidden":`true`},oe[s]),i({class:`content`},d),l&&c({onclick:l}))}return{Alert:l}}function se(e,{store:t}){let{bau:n,css:r}=e,{a:i,ul:a,li:o,div:s,p:c,img:l,h1:u,figure:d,figcaption:f,strong:p}=n.tags,{getAll:m}=t,{Skeleton:h}=ae(e),{Alert:g}=Z(e,{color:`danger`,variant:`outline`}),_=r`
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2rem;
    > li {
      box-shadow: var(--shadow-s);
      overflow: hidden;
      width: 13rem;
      min-height: 10rem;
      border-radius: 1rem 1rem 0 0;
      transition: transform 0.2s;
      &:hover {
        transform: translateY(4px);
      }
      &:has(> a:focus) {
        outline: 2px solid var(--color-primary);
      }
      > a {
        text-decoration: none;
        color: var(--color);
        outline: none;
      }
      & figure {
        > figcaption {
          padding: 1rem;
          > h1 {
            font-size: 1rem;
          }
          > p {
            font-size: 0.7rem;
            line-height: 1.6rem;
          }
        }
        > img {
          height: 10rem;
          object-fit: cover;
          width: 100%;
        }
      }
    }
  `,v=()=>a({class:_},Array(16).fill(``).map(()=>o(h({class:r`
              width: 100%;
              height: 15rem;
            `})))),y=({name:e,flag:t,population:n,region:r,capital:a})=>o(i({href:e,tabindex:`0`},d(l({class:`flag-picture`,src:t,alt:e}),f(u(e),c(p(`Population: `),n.toLocaleString(`en-US`)),c(p(`Region: `),r),c(p(`Capital: `),a)))));return{Countries:({data:e})=>s(()=>m.loading.val&&v(),()=>m.error.val&&g(m.error.val),a({class:_},e.map(e=>y(e))))}}function ce(e,{store:t}){let{bau:n,css:r}=e,{article:i,p:a,form:o}=n.tags,{InputSearch:s}=K(e,{size:`lg`,color:`neutral`,variant:`plain`}),c=n.state(``),l=n.state(``),u=n.derive(()=>{let e=t.getAll.data.val;return c.val&&(e=e.filter(({name:e})=>e.toLowerCase().includes(c.val.toLowerCase()))),l.val&&(e=e.filter(({region:e})=>e==l.val)),e}),{SelectRegion:d}=ie(e),{Countries:f}=se(e,{store:t}),p=r`
    padding-inline: 3rem;
    padding-block: 2rem;
    > p {
      margin-block: 1rem;
    }
    .search {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      flex-wrap: wrap;
      gap: 1rem;
    }
  `;return{RestCountries:()=>i({class:p},o(a({class:`search`},s({name:`country`,placeholder:`Search for a country`,size:24,value:c.val,oninput:e=>c.val=e.target.value}),d({defaultOption:{label:l.val},onSelect:e=>{e.label==`All`?l.val=``:l.val=e.label}}))),a(()=>f({data:u.val})))}}function le(e,{store:t}){let{bau:n,css:r,window:i}=e,{h1:a,article:o,div:s,img:c,figure:l,figcaption:u,strong:d,p:f,section:p,a:m,span:h,ul:g,li:_}=n.tags,{getByName:v,findBorder:y}=t;n.derive(()=>{let e=v.data.val[0];e?.borders?.length&&y.run(e.borders).catch(()=>{})});let{Skeleton:b}=ae(e),{Alert:x}=Z(e,{color:`danger`,variant:`outline`}),{Alert:S}=Z(e,{size:`sm`,color:`danger`,variant:`outline`}),C=r`
    margin-block: 2rem;
    > figure {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      > img {
        width: 100%;
        margin: auto;
      }
      > figcaption {
        padding: 1rem;
        .country-detail {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          font-size: smaller;
          line-height: 2rem;
        }
      }
    }
  `,w=()=>b({class:r`
        width: 80%;
        height: 1.5rem;
        margin-block: 0.6rem;
      `}),T=()=>o({class:C},l(b({class:r`
            width: 100%;
            height: 15rem;
          `}),u(w(),f({class:`country-detail`},p([,,,,].fill(``).map(()=>f(w()))),p([,,,].fill(``).map(()=>f(w()))))))),E=()=>s({class:r`
          display: inline-flex;
          align-items: flex-start;
          gap: 1rem;
          > ul {
            list-style: none;
            display: inline-flex;
            flex-wrap: wrap;
            flex-direction: row;
            gap: 0.5rem;
            > li {
              padding-inline: 0.6rem;
              box-shadow: var(--shadow-s);
              & a {
                text-decoration: none;
                font-size: 0.75rem;
                text-wrap: nowrap;
              }
            }
          }
        `},d(`Borders:`),()=>y.loading.val&&g([,,,].fill(``).map(()=>_(b({class:r`
                  width: 4rem;
                  height: 1.5rem;
                `})))),()=>y.error.val&&S(y.error.val),()=>g(y.data.val.map(({name:e})=>_(m({href:e.common},e.common))))),D=({name:e,nativeName:t,flag:n,population:r,region:i,subregion:s,capital:m,currencies:h,languages:g,topLevelDomain:_})=>o({class:C},l(c({class:`flag-picture`,src:n,alt:e}),u(a(e),f({class:`country-detail`},p(f(d(`Native Name: `),t),f(d(`Population: `),r.toLocaleString(`en-US`)),f(d(`Region: `),i),f(d(`Sub Region: `),s),f(d(`Capital: `),m)),p(f(d(`Top Level Domain: `),_.join(`, `)),f(d(`Currencies: `),h.map(({name:e})=>e).join(`, `)),f(d(`Languages: `),g.map(({name:e})=>e).join(`, `)))),f(E())))),O=()=>m({class:r`
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          padding-inline: 1rem;
          border-radius: 0.5rem;
          gap: 0.5rem;
          box-shadow: var(--shadow-s);
          span {
            font-size: 1.7rem;
          }
        `,onclick:()=>{i.history.back()}},h(`←`),`BACK`);return{Country:({})=>s({class:r`
          padding: 2rem;
          > p {
            margin-bottom: 1rem;
          }
        `},f(O()),f(()=>v.error.val&&x(v.error.val)),()=>v.loading.val&&T(),()=>v.data.val[0]&&D(v.data.val[0]))}}function ue(e){let{bau:t}=e;function n(e,n){let r=t.state(!1),i=t.state(!1),a=t.state(n?.initialState??``),o=t.state(``);return{loading:r,data:a,error:o,completed:i,run:async(...t)=>{if(!r.val)try{o.val=``,r.val=!0,i.val=!1;let n=await e(...t);return a.val=n,i.val=!0,r.val=!1,n}catch(e){throw o.val=e.message,i.val=!0,r.val=!1,e}},reset:async()=>{o.val=``,r.val=!1,i.val=!1,a.val=n?.initialState??``}}}return{UseQuery:n}}function de(e){let{UseQuery:t}=ue(e),n=async({url:e})=>{console.log(e);let t=await fetch(e,{method:`get`,headers:{"Content-Type":`application/json`}});if(t.ok)return await t.json();throw Error(t.statusText||String(t.status))};return{getAll:t(()=>n({url:`https://restcountries.com/v2/all?fields=name,capital,flag,population,region`}),{initialState:[]}),getByName:t(({name:e})=>n({url:`https://restcountries.com/v2/name/${e}`})),findBorder:t(e=>n({url:`https://restcountries.com/v3.1/alpha?codes=${e.join(`,`)}&fields=name,`}),{initialState:[]})}}var fe=({context:e,LayoutDefault:t})=>{let n=de(e),{Country:r}=le(e,{store:n}),{RestCountries:i}=ce(e,{store:n});return[{path:``,layout:t,children:[{path:``,action:e=>(n.getAll.data.val.length==0&&n.getAll.run().catch(()=>{}),{routerContext:e,title:()=>`Countries - Rest Countries`,component:()=>i()})},{path:`(?<country>.[^/]+)`,action:({match:{groups:e}})=>{n.getByName.reset(),n.findBorder.reset();let t=decodeURIComponent(e.country);return n.getByName.run({name:t}).catch(()=>{}),{title:()=>`${t} - Rest Countries`,component:()=>r(e)}}}]}]},Q={base:`/bau/frontendmentor/rest-countries`},$=P({config:Q});z({context:$,base:Q.base,container:document.getElementById(`app`),routes:()=>fe({context:$,LayoutDefault:U($).LayoutDefault})});