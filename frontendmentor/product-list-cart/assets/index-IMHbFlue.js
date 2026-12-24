(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=(r,i)=>{if(typeof r!=`object`||!r||e(r))return!1;let a=n(r);return(a===Object.prototype||a===null)&&typeof r[Symbol.toStringTag]!=`string`||!(i&&r instanceof i)&&t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({}),h=(e,t)=>r(e,t)&&!c(e);function g(t){let r=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_,Node:v}=r,y,b=new Set,x=[],S,C=e=>_.createElement(e),w=e=>r.requestAnimationFrame(e),T=t=>e(t)?t:[],E=(e,t,n)=>{let r=S;S=t;try{return e(n)}catch(e){return g({error:e}),n}finally{S=r}},D=0,O=!1,k=t=>{let{el:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.det=-1,!0):t.det!==-1&&(t.det??=D,t.det==D&&(O=!0))},A=new Set,j=!1,ee=()=>{j||(j=!0,w(()=>r.setTimeout(M)))},M=()=>{j=!1,D++,O=!1,b.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];k(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&b.delete(e)}),O&&(j=!0,r.setTimeout(M,100))},te=0,N=!1,P=(e,t)=>{if(!x.length&&(N?w(F):queueMicrotask(F)),x.push([e,t,++te]),e.listeners)for(let t of e.listeners)t.dirty=!0},F=()=>{for(let e=0,t=x.length;e<t;){let n;for(let r=e;r<t;r++){let e=x[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)re(e.computed,e);t=x.length}let e=x;x=[];let t=A;A=new Set,N=!0;let n=new Map;for(let[t,r,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(n.has(e)||n.set(e,{state:t,ops:[]}),n.get(e).ops.push(r)):n.set(e,0));let r=(e,t)=>{try{ne(e,t)}catch(e){g({error:e})}};for(let[e,i]of n){if(!i){r(e);continue}let{state:n,ops:a}=i;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?r(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?r(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(n.rawVal).length==e.el.children.length?r(e,[`setIndexes`,void 0,a,n.rawVal]):a.length==1&&f.includes(a[0][0])?r(e,a[0]):r(e,[`assign`,T(n.rawVal),t]))}N=!1,ee()},I=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),b.add(t),t.bindings.push(e))},L=(e,t)=>{for(let n of t)c(n)&&I(e,n)},R,z={g:{add:e=>I(R,e)}},B=(e,t,n)=>{let r=S,i=R;S=z,R=e;try{return t(n)}catch(e){return g({error:e}),n}finally{S=r,R=i}},V=e=>{let t=S,n=R;S=z,R=e;try{return e.fn({element:e.el})}finally{S=t,R=n}};class H{constructor(e,t,n,r,i,a,o){this.op=te,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let ne=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:c,key:l,prp:u}=e;if(t)return G(r,c,t);if(l!==void 0)return le(r,l,u,i?V(e):a?a({element:r})(...n.map(o)):n.val,!0);let d=i?V(e):a?a({element:r,renderItem:c})(...n.map(o)):n.rawVal;if(d!==r){if(r.nodeType==3&&d!=null&&d!==!1&&typeof d!=`object`){r.data=d;return}let t=s(e.el=J(d)),n=s(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class U{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(t,n,r){let{s:i,d:o,p:s,t:u}=this;if(S?.g?.add(i),n===`_bauRaw`)return t;if(n===`_bauPath`)return s;let f=t[n],p=f?._bauPath;if(p?!s.length&&p[0]!==n:!c(f)&&a(f)){let e=l(f);t[n]=new Proxy(e,new U(i,o,[...s,n],u??e))}else if(e(t)&&d.includes(n)){let e=t[n];return(...r)=>{let a=e.apply(t,r);return P(i,[n,a,r,o,s]),a}}return Reflect.get(t,n,r)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),u=[...o,t],d=l(a);if(s&&l(d[u[0]])!==s){let e=d.findIndex?.(e=>l(e)===s);if(!(e>=0))return P(i),c;u[0]=``+e}let f=d;for(let e=0;e<u.length-1;e++)A.add(f=l(f[u[e]]));return P(i,[`setItem`,0,0,a,u]),c}}let W=(e,t)=>new Proxy(t,new U(e,t)),G=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let d=[],f=i,p=[],m=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&f.has(l(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(p[r]=-1,t(e,r,i)):(d[s]=!0,p[r]=s,n[s])});if(p.every(e=>e<0)){e.replaceChildren(...m);return}n.forEach((e,t)=>d[t]||e.remove());let h=u(p);for(let e=m.length-1,t=null;e>=0;t=m[e--])h[e]||s(m[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,l(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class K{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&a(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return S?.g?.add(this),this.computed&&this.dirty&&re(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?W(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;S?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&P(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&P(this))}}K.prototype.__isState=!0;let q=(e,t)=>new K(e,t),J=t=>{if(t==null||t===!1){let e=C(`span`);return e.style.display=`none`,e}if(typeof t==`object`){if(t.nodeType)return t;if(e(t)){let e=[];return Y(e,t),e}}return _.createTextNode(t)},Y=(t,n)=>{for(let r of n)e(r)?Y(t,r):t.push(J(r))},X=[],re=(e,t)=>{let n=X.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),X.push(n),t.dirty=!1},ie=(e,t)=>{let n=q(void 0,t);return n.computed=e,re(e,n),n},ae=(e,t)=>I(new H(e,void 0,void 0,void 0,t),t),Z=(t,n)=>{let r=n.rawVal,i=typeof r==`string`,a=i?_.createTextNode(r):J(r);ae(a,n),i||!e(a)?t.appendChild(a):t.append(...a)},oe=(t,n)=>{if(e(n))return Q(t,n,0);if(n==null)return;if(typeof n==`object`&&n.nodeType)return t.appendChild(n);if(c(n))return Z(t,n);if(!i(n))return t.appendChild(J(n));let r=_e(n);e(r)?t.append(...r):t.appendChild(r)},Q=(e,t,n)=>{for(let r=n;r<t.length;r++)oe(e,t[r])},se=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??se(n(e),t)),ce=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,le=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=ce(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},ue=(e,t)=>c(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&i(e)?2:0),de=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new H(e,t,r,void 0,n),I(a,n);else if(i==2)a=new H(e,t,r,n),s=B(a,n,{element:e});else{if(i===y)return y(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(o)),a=new H(e,t,r,void 0,n.deps,n.renderProp),L(a,n.deps)}le(e,t,r,s,!1)},fe=(e,t,n=1)=>w(()=>e.isConnected?t():n&&fe(e,t,n-1)),$=new Map,pe,me=(e,t)=>{pe??=new r.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of $)e.isConnected||($.delete(e),t({element:e}));$.size||pe.disconnect()}),$.size||pe.observe(e.ownerDocument,{childList:!0,subtree:!0}),$.set(e,t)},he=(e,t)=>new r.MutationObserver(n=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),ge=(e=``)=>new Proxy({},{get:(t,r)=>r!=`then`&&(t[r]??=(()=>{let t=e?_.createElementNS(e,r):C(r),i=n(t),a=e||r.includes(`-`),o=Object.create(null);return function(){let n=arguments.length,s=arguments[0],c=n>0&&h(s,v),l=a?t.cloneNode(!1):C(r),u=!1,d=!1;if(c){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&p.includes(t)){t==`bauUpdate`?l[t]=n:d=!0;continue}if(n==null)continue;let{isProp:r,autofocus:a,htmlClass:c,event:f}=o[t]??={isProp:!!se(i,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(u||=a,typeof n==`string`){r?l[t]=n:c?l.className=n:l.setAttribute(t,n);continue}if(typeof n==`function`&&r&&f&&!n.isDerived&&!(`renderProp`in n)){l[t]=n;continue}let m=ue(n,f);m?de(l,t,n,r,m):r?l[t]=n:l.setAttribute(t,ce(n))}d&&s.bauChildMutated&&he(l,s.bauChildMutated)}let f=+!!c;if(n-f==1){let e=arguments[f];typeof e==`string`&&e||typeof e==`number`?l.textContent=e:oe(l,e)}else n>f&&Q(l,arguments,f);return u&&l.autofocus&&l.focus&&fe(l,()=>l.focus()),d&&(s.bauCreated?.({element:l}),(s.bauMounted||s.bauUnmounted)&&fe(l,()=>{s.bauUnmounted&&me(l,s.bauUnmounted),s.bauMounted?.({element:l})})),l}})())}),_e=e=>{let t=new H(void 0,void 0,void 0,e);return t.el=J(B(t,e,m))},ve=({deps:e,element:t,render:n,renderItem:r})=>{let i=J(n({element:t,renderItem:r})(...e.map(o))),a=new H(i,void 0,void 0,void 0,e,n,r);return L(a,e),i},ye={tags:ge(),tagsNS:ge,state:q,bind:ve,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t,i)=>{let a=J(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ve({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:ie,stateSet:b};if(t?.templateFactory){let e=t.templateFactory({document:_,isState:c,subscribeChild:ae,getPropKind:ue,bindProp:de,writeProp:le});y=e.prepareProp,ye.template=e.template}return ye}var _=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},v=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},y=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function b(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=y(i,a),s=_(o);return!n.getElementById(s)&&v(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var x=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],S=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],C=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],w=e=>`var(--color-${e})`,T=()=>x.map(([e])=>`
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
  background-color: ${w(e)};
}
`).join(`
`),E=e=>e.map(([e])=>`
.${e} {
  --accent: var(--color-${e});
  --accent-text: var(--color-${e}-text);
  /* The edge of a field: gray for neutral, else the color */
  --accent-border: ${e==`neutral`?`var(--color-border)`:`var(--color-${e}-text)`};
  --accent-light: var(--color-${e}-light);
  --accent-lightest: var(--color-${e}-lightest);
}
`).join(`
`),D=()=>x.flatMap(([e])=>[`--color-${e}-s: var(--color-${e}-dark-s);`,`--color-${e}-text: hsl(var(--color-${e}-h), var(--color-${e}-s), 70%);`]).join(`
`),O=e=>100-e*10,k=()=>Array(10).fill(``).map((e,t)=>`--color-gray-${t*100}: hsl(240, 5%, ${O(t)}%);`).join(`
`),A=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),j=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...S.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...C.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function ee({createGlobalStyles:e},{colorPalette:t=x}={}){e`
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
      ${t.map(([e,t])=>j([e,t])).join(`
`)}
      ${k()}
      ${A({})}
      ${T()}
      ${E(t)}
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
      ${D()}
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
      --brightness-hover-reverse: 70% ${A({dark:!0})};
    }
  `}function M(e){let t=g(),n=b({target:window.document.getElementById(`bau-css`)});return ee(n),{bau:t,...n,tr:e=>e,window,...e}}var te=/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i,N=Math.ceil,P=Math.floor,F=`[BigNumber Error] `,I=F+`Number primitive has more than 15 significant digits: `,L=1e14,R=14,z=0x1fffffffffffff,B=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13],V=1e7,H=1e9;function ne(e){var t,n,r,i=v.prototype={constructor:v,toString:null,valueOf:null},a=new v(1),o=20,s=4,c=-7,l=21,u=-1e7,d=1e7,f=!1,p=1,m=0,h={prefix:``,groupSize:3,secondaryGroupSize:0,groupSeparator:`,`,decimalSeparator:`.`,fractionGroupSize:0,fractionGroupSeparator:`\xA0`,suffix:``},g=`0123456789abcdefghijklmnopqrstuvwxyz`,_=!0;function v(e,t){var i,a,c,l,f,p,m,h,y=this;if(!(y instanceof v))return new v(e,t);if(t==null){if(e&&e._isBigNumber===!0){y.s=e.s,!e.c||e.e>d?y.c=y.e=null:e.e<u?y.c=[y.e=0]:(y.e=e.e,y.c=e.c.slice());return}if((p=typeof e==`number`)&&e*0==0){if(y.s=1/e<0?(e=-e,-1):1,e===~~e){for(l=0,f=e;f>=10;f/=10,l++);l>d?y.c=y.e=null:(y.e=l,y.c=[e]);return}h=String(e)}else{if(!te.test(h=String(e)))return r(y,h,p);y.s=h.charCodeAt(0)==45?(h=h.slice(1),-1):1}(l=h.indexOf(`.`))>-1&&(h=h.replace(`.`,``)),(f=h.search(/e/i))>0?(l<0&&(l=f),l+=+h.slice(f+1),h=h.substring(0,f)):l<0&&(l=h.length)}else{if(K(t,2,g.length,`Base`),t==10&&_)return y=new v(e),S(y,o+y.e+1,s);if(h=String(e),p=typeof e==`number`){if(e*0!=0)return r(y,h,p,t);if(y.s=1/e<0?(h=h.slice(1),-1):1,v.DEBUG&&h.replace(/^0\.0*|\./,``).length>15)throw Error(I+e)}else y.s=h.charCodeAt(0)===45?(h=h.slice(1),-1):1;for(i=g.slice(0,t),l=f=0,m=h.length;f<m;f++)if(i.indexOf(a=h.charAt(f))<0){if(a==`.`){if(f>l){l=m;continue}}else if(!c&&(h==h.toUpperCase()&&(h=h.toLowerCase())||h==h.toLowerCase()&&(h=h.toUpperCase()))){c=!0,f=-1,l=0;continue}return r(y,String(e),p,t)}p=!1,h=n(h,t,10,y.s),(l=h.indexOf(`.`))>-1?h=h.replace(`.`,``):l=h.length}for(f=0;h.charCodeAt(f)===48;f++);for(m=h.length;h.charCodeAt(--m)===48;);if(h=h.slice(f,++m)){if(m-=f,p&&v.DEBUG&&m>15&&(e>z||e!==P(e)))throw Error(I+y.s*e);if((l=l-f-1)>d)y.c=y.e=null;else if(l<u)y.c=[y.e=0];else{if(y.e=l,y.c=[],f=(l+1)%R,l<0&&(f+=R),f<m){for(f&&y.c.push(+h.slice(0,f)),m-=R;f<m;)y.c.push(+h.slice(f,f+=R));f=R-(h=h.slice(f)).length}else f-=m;for(;f--;h+=`0`);y.c.push(+h)}}else y.c=[y.e=0]}v.clone=ne,v.ROUND_UP=0,v.ROUND_DOWN=1,v.ROUND_CEIL=2,v.ROUND_FLOOR=3,v.ROUND_HALF_UP=4,v.ROUND_HALF_DOWN=5,v.ROUND_HALF_EVEN=6,v.ROUND_HALF_CEIL=7,v.ROUND_HALF_FLOOR=8,v.EUCLID=9,v.config=v.set=function(e){var t,n;if(e!=null){if(typeof e==`object`){if(e.hasOwnProperty(t=`DECIMAL_PLACES`)&&(n=e[t],K(n,0,H,t),o=n),e.hasOwnProperty(t=`ROUNDING_MODE`)&&(n=e[t],K(n,0,8,t),s=n),e.hasOwnProperty(t=`EXPONENTIAL_AT`)&&(n=e[t],n&&n.pop?(K(n[0],-H,0,t),K(n[1],0,H,t),c=n[0],l=n[1]):(K(n,-H,H,t),c=-(l=n<0?-n:n))),e.hasOwnProperty(t=`RANGE`)){if(n=e[t],n&&n.pop)K(n[0],-H,-1,t),K(n[1],1,H,t),u=n[0],d=n[1];else if(K(n,-H,H,t),n)u=-(d=n<0?-n:n);else throw Error(F+t+` cannot be zero: `+n)}if(e.hasOwnProperty(t=`CRYPTO`)){if(n=e[t],n===!!n){if(n){if(typeof crypto<`u`&&crypto&&(crypto.getRandomValues||crypto.randomBytes))f=n;else throw f=!n,Error(F+`crypto unavailable`)}else f=n}else throw Error(F+t+` not true or false: `+n)}if(e.hasOwnProperty(t=`MODULO_MODE`)&&(n=e[t],K(n,0,9,t),p=n),e.hasOwnProperty(t=`POW_PRECISION`)&&(n=e[t],K(n,0,H,t),m=n),e.hasOwnProperty(t=`FORMAT`)){if(n=e[t],typeof n==`object`)h=n;else throw Error(F+t+` not an object: `+n)}if(e.hasOwnProperty(t=`ALPHABET`)){if(n=e[t],typeof n==`string`&&!/^.?$|[+\-.\s]|(.).*\1/.test(n))_=n.slice(0,10)==`0123456789`,g=n;else throw Error(F+t+` invalid: `+n)}}else throw Error(F+`Object expected: `+e)}return{DECIMAL_PLACES:o,ROUNDING_MODE:s,EXPONENTIAL_AT:[c,l],RANGE:[u,d],CRYPTO:f,MODULO_MODE:p,POW_PRECISION:m,FORMAT:h,ALPHABET:g}},v.isBigNumber=function(e){if(!e||e._isBigNumber!==!0)return!1;if(!v.DEBUG)return!0;var t,n,r=e.c,i=e.e,a=e.s;e:if({}.toString.call(r)==`[object Array]`){if((a===1||a===-1)&&i>=-H&&i<=H&&i===P(i)){if(r[0]===0){if(i===0&&r.length===1)return!0;break e}if(t=(i+1)%R,t<1&&(t+=R),String(r[0]).length==t){for(t=0;t<r.length;t++)if(n=r[t],n<0||n>=L||n!==P(n))break e;if(n!==0)return!0}}}else if(r===null&&i===null&&(a===null||a===1||a===-1))return!0;throw Error(F+`Invalid BigNumber: `+e)},v.maximum=v.max=function(){return b(arguments,-1)},v.minimum=v.min=function(){return b(arguments,1)},v.random=(function(){var e=0x20000000000000,t=Math.random()*e&2097151?function(){return P(Math.random()*e)}:function(){return(Math.random()*0x40000000|0)*8388608+(Math.random()*8388608|0)};return function(e){var n,r,i,s,c,l=0,u=[],d=new v(a);if(e==null?e=o:K(e,0,H),s=N(e/R),f){if(crypto.getRandomValues){for(n=crypto.getRandomValues(new Uint32Array(s*=2));l<s;)c=n[l]*131072+(n[l+1]>>>11),c>=9e15?(r=crypto.getRandomValues(new Uint32Array(2)),n[l]=r[0],n[l+1]=r[1]):(u.push(c%1e14),l+=2);l=s/2}else if(crypto.randomBytes){for(n=crypto.randomBytes(s*=7);l<s;)c=(n[l]&31)*0x1000000000000+n[l+1]*0x10000000000+n[l+2]*4294967296+n[l+3]*16777216+(n[l+4]<<16)+(n[l+5]<<8)+n[l+6],c>=9e15?crypto.randomBytes(7).copy(n,l):(u.push(c%1e14),l+=7);l=s/7}else throw f=!1,Error(F+`crypto unavailable`)}if(!f)for(;l<s;)c=t(),c<9e15&&(u[l++]=c%1e14);for(s=u[--l],e%=R,s&&e&&(c=B[R-e],u[l]=P(s/c)*c);u[l]===0;u.pop(),l--);if(l<0)u=[i=0];else{for(i=-1;u[0]===0;u.splice(0,1),i-=R);for(l=1,c=u[0];c>=10;c/=10,l++);l<R&&(i-=R-l)}return d.e=i,d.c=u,d}})(),v.sum=function(){for(var e=1,t=arguments,n=new v(t[0]);e<t.length;)n=n.plus(t[e++]);return n},n=(function(){var e=`0123456789`;function n(e,t,n,r){for(var i,a=[0],o,s=0,c=e.length;s<c;){for(o=a.length;o--;a[o]*=t);for(a[0]+=r.indexOf(e.charAt(s++)),i=0;i<a.length;i++)a[i]>n-1&&(a[i+1]??(a[i+1]=0),a[i+1]+=a[i]/n|0,a[i]%=n)}return a.reverse()}return function(r,i,a,c,l){var u,d,f,p,h,_,y,b,x=r.indexOf(`.`),S=o,C=s;for(x>=0&&(p=m,m=0,r=r.replace(`.`,``),b=new v(i),_=b.pow(r.length-x),m=p,b.c=n(Y(W(_.c),_.e,`0`),10,a,e),b.e=b.c.length),y=n(r,i,a,l?(u=g,e):(u=e,g)),f=p=y.length;y[--p]==0;y.pop());if(!y[0])return u.charAt(0);if(x<0?--f:(_.c=y,_.e=f,_.s=c,_=t(_,b,S,C,a),y=_.c,h=_.r,f=_.e),d=f+S+1,x=y[d],p=a/2,h=h||d<0||y[d+1]!=null,h=C<4?(x!=null||h)&&(C==0||C==(_.s<0?3:2)):x>p||x==p&&(C==4||h||C==6&&y[d-1]&1||C==(_.s<0?8:7)),d<1||!y[0])r=h?Y(u.charAt(1),-S,u.charAt(0)):u.charAt(0);else{if(y.length=d,h)for(--a;++y[--d]>a;)y[d]=0,d||(++f,y=[1].concat(y));for(p=y.length;!y[--p];);for(x=0,r=``;x<=p;r+=u.charAt(y[x++]));r=Y(r,f,u.charAt(0))}return r}})(),t=(function(){function e(e,t,n){var r,i,a,o,s=0,c=e.length,l=t%V,u=t/V|0;for(e=e.slice();c--;)a=e[c]%V,o=e[c]/V|0,r=u*a+o*l,i=l*a+r%V*V+s,s=(i/n|0)+(r/V|0)+u*o,e[c]=i%n;return s&&(e=[s].concat(e)),e}function t(e,t,n,r){var i,a;if(n!=r)a=n>r?1:-1;else for(i=a=0;i<n;i++)if(e[i]!=t[i]){a=e[i]>t[i]?1:-1;break}return a}function n(e,t,n,r){for(var i=0;n--;)e[n]-=i,i=+(e[n]<t[n]),e[n]=i*r+e[n]-t[n];for(;!e[0]&&e.length>1;e.splice(0,1));}return function(r,i,a,o,s){var c,l,u,d,f,p,m,h,g,_,y,b,x,C,w,T,E,D=r.s==i.s?1:-1,O=r.c,k=i.c;if(!O||!O[0]||!k||!k[0])return new v(!r.s||!i.s||(O?k&&O[0]==k[0]:!k)?NaN:O&&O[0]==0||!k?D*0:D/0);for(h=new v(D),g=h.c=[],l=r.e-i.e,D=a+l+1,s||(s=L,l=U(r.e/R)-U(i.e/R),D=D/R|0),u=0;k[u]==(O[u]||0);u++);if(k[u]>(O[u]||0)&&l--,D<0)g.push(1),d=!0;else{for(C=O.length,T=k.length,u=0,D+=2,f=P(s/(k[0]+1)),f>1&&(k=e(k,f,s),O=e(O,f,s),T=k.length,C=O.length),x=T,_=O.slice(0,T),y=_.length;y<T;_[y++]=0);E=k.slice(),E=[0].concat(E),w=k[0],k[1]>=s/2&&w++;do{if(f=0,c=t(k,_,T,y),c<0){if(b=_[0],T!=y&&(b=b*s+(_[1]||0)),f=P(b/w),f>1)for(f>=s&&(f=s-1),p=e(k,f,s),m=p.length,y=_.length;t(p,_,m,y)==1;)f--,n(p,T<m?E:k,m,s),m=p.length,c=1;else f==0&&(c=f=1),p=k.slice(),m=p.length;if(m<y&&(p=[0].concat(p)),n(_,p,y,s),y=_.length,c==-1)for(;t(k,_,T,y)<1;)f++,n(_,T<y?E:k,y,s),y=_.length}else c===0&&(f++,_=[0]);g[u++]=f,_[0]?_[y++]=O[x]||0:(_=[O[x]],y=1)}while((x++<C||_[0]!=null)&&D--);d=_[0]!=null,g[0]||g.splice(0,1)}if(s==L){for(u=1,D=g[0];D>=10;D/=10,u++);S(h,a+(h.e=u+l*R-1)+1,o,d)}else h.e=l,h.r=+d;return h}})();function y(e,t,n,r){var i,a,o,u,d;if(n==null?n=s:K(n,0,8),!e.c)return e.toString();if(i=e.c[0],o=e.e,t==null)d=W(e.c),d=r==1||r==2&&(o<=c||o>=l)?J(d,o):Y(d,o,`0`);else if(e=S(new v(e),t,n),a=e.e,d=W(e.c),u=d.length,r==1||r==2&&(t<=a||a<=c)){for(;u<t;d+=`0`,u++);d=J(d,a)}else if(t-=o,d=Y(d,a,`0`),a+1>u){if(--t>0)for(d+=`.`;t--;d+=`0`);}else if(t+=a-u,t>0)for(a+1==u&&(d+=`.`);t--;d+=`0`);return e.s<0&&i?`-`+d:d}function b(e,t){for(var n,r,i=1,a=new v(e[0]);i<e.length;i++)r=new v(e[i]),(!r.s||(n=G(a,r))===t||n===0&&a.s===t)&&(a=r);return a}function x(e,t,n){for(var r=1,i=t.length;!t[--i];t.pop());for(i=t[0];i>=10;i/=10,r++);return(n=r+n*R-1)>d?e.c=e.e=null:n<u?e.c=[e.e=0]:(e.e=n,e.c=t),e}r=(function(){var e=/^(-?)0([xbo])(?=\w[\w.]*$)/i,t=/^([^.]+)\.$/,n=/^\.([^.]+)$/,r=/^-?(Infinity|NaN)$/,i=/^\s*\+(?=[\w.])|^\s+|\s+$/g;return function(a,o,s,c){var l,u=s?o:o.replace(i,``);if(r.test(u))a.s=isNaN(u)?null:u<0?-1:1;else{if(!s&&(u=u.replace(e,function(e,t,n){return l=(n=n.toLowerCase())==`x`?16:n==`b`?2:8,!c||c==l?t:e}),c&&(l=c,u=u.replace(t,`$1`).replace(n,`0.$1`)),o!=u))return new v(u,l);if(v.DEBUG)throw Error(F+`Not a`+(c?` base `+c:``)+` number: `+o);a.s=null}a.c=a.e=null}})();function S(e,t,n,r){var i,a,o,s,c,l,f,p=e.c,m=B;if(p){e:{for(i=1,s=p[0];s>=10;s/=10,i++);if(a=t-i,a<0)a+=R,o=t,c=p[l=0],f=P(c/m[i-o-1]%10);else if(l=N((a+1)/R),l>=p.length){if(r){for(;p.length<=l;p.push(0));c=f=0,i=1,a%=R,o=a-R+1}else break e}else{for(c=s=p[l],i=1;s>=10;s/=10,i++);a%=R,o=a-R+i,f=o<0?0:P(c/m[i-o-1]%10)}if(r=r||t<0||p[l+1]!=null||(o<0?c:c%m[i-o-1]),r=n<4?(f||r)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||r||n==6&&(a>0?o>0?c/m[i-o]:0:p[l-1])%10&1||n==(e.s<0?8:7)),t<1||!p[0])return p.length=0,r?(t-=e.e+1,p[0]=m[(R-t%R)%R],e.e=-t||0):p[0]=e.e=0,e;if(a==0?(p.length=l,s=1,l--):(p.length=l+1,s=m[R-a],p[l]=o>0?P(c/m[i-o]%m[o])*s:0),r)for(;;)if(l==0){for(a=1,o=p[0];o>=10;o/=10,a++);for(o=p[0]+=s,s=1;o>=10;o/=10,s++);a!=s&&(e.e++,p[0]==L&&(p[0]=1));break}else{if(p[l]+=s,p[l]!=L)break;p[l--]=0,s=1}for(a=p.length;p[--a]===0;p.pop());}e.e>d?e.c=e.e=null:e.e<u&&(e.c=[e.e=0])}return e}function C(e){var t,n=e.e;return n===null?e.toString():(t=W(e.c),t=n<=c||n>=l?J(t,n):Y(t,n,`0`),e.s<0?`-`+t:t)}return i.absoluteValue=i.abs=function(){var e=new v(this);return e.s<0&&(e.s=1),e},i.comparedTo=function(e,t){return G(this,new v(e,t))},i.decimalPlaces=i.dp=function(e,t){var n,r,i,a=this;if(e!=null)return K(e,0,H),t==null?t=s:K(t,0,8),S(new v(a),e+a.e+1,t);if(!(n=a.c))return null;if(r=((i=n.length-1)-U(this.e/R))*R,i=n[i])for(;i%10==0;i/=10,r--);return r<0&&(r=0),r},i.dividedBy=i.div=function(e,n){return t(this,new v(e,n),o,s)},i.dividedToIntegerBy=i.idiv=function(e,n){return t(this,new v(e,n),0,1)},i.exponentiatedBy=i.pow=function(e,t){var n,r,i,o,c,l,u,d,f,p=this;if(e=new v(e),e.c&&!e.isInteger())throw Error(F+`Exponent not an integer: `+C(e));if(t!=null&&(t=new v(t)),l=e.e>14,!p.c||!p.c[0]||p.c[0]==1&&!p.e&&p.c.length==1||!e.c||!e.c[0])return f=new v((+C(p))**(l?e.s*(2-q(e)):+C(e))),t?f.mod(t):f;if(u=e.s<0,t){if(t.c?!t.c[0]:!t.s)return new v(NaN);r=!u&&p.isInteger()&&t.isInteger(),r&&(p=p.mod(t))}else if(e.e>9&&(p.e>0||p.e<-1||(p.e==0?p.c[0]>1||l&&p.c[1]>=24e7:p.c[0]<8e13||l&&p.c[0]<=9999975e7)))return o=p.s<0&&q(e)?-0:0,p.e>-1&&(o=1/o),new v(u?1/o:o);else m&&(o=N(m/R+2));for(l?(n=new v(.5),u&&(e.s=1),d=q(e)):(i=Math.abs(+C(e)),d=i%2),f=new v(a);;){if(d){if(f=f.times(p),!f.c)break;o?f.c.length>o&&(f.c.length=o):r&&(f=f.mod(t))}if(i){if(i=P(i/2),i===0)break;d=i%2}else if(e=e.times(n),S(e,e.e+1,1),e.e>14)d=q(e);else{if(i=+C(e),i===0)break;d=i%2}p=p.times(p),o?p.c&&p.c.length>o&&(p.c.length=o):r&&(p=p.mod(t))}return r?f:(u&&(f=a.div(f)),t?f.mod(t):o?S(f,m,s,c):f)},i.integerValue=function(e){var t=new v(this);return e==null?e=s:K(e,0,8),S(t,t.e+1,e)},i.isEqualTo=i.eq=function(e,t){return G(this,new v(e,t))===0},i.isFinite=function(){return!!this.c},i.isGreaterThan=i.gt=function(e,t){return G(this,new v(e,t))>0},i.isGreaterThanOrEqualTo=i.gte=function(e,t){return(t=G(this,new v(e,t)))===1||t===0},i.isInteger=function(){return!!this.c&&U(this.e/R)>this.c.length-2},i.isLessThan=i.lt=function(e,t){return G(this,new v(e,t))<0},i.isLessThanOrEqualTo=i.lte=function(e,t){return(t=G(this,new v(e,t)))===-1||t===0},i.isNaN=function(){return!this.s},i.isNegative=function(){return this.s<0},i.isPositive=function(){return this.s>0},i.isZero=function(){return!!this.c&&this.c[0]==0},i.minus=function(e,t){var n,r,i,a,o=this,c=o.s;if(e=new v(e,t),t=e.s,!c||!t)return new v(NaN);if(c!=t)return e.s=-t,o.plus(e);var l=o.e/R,u=e.e/R,d=o.c,f=e.c;if(!l||!u){if(!d||!f)return d?(e.s=-t,e):new v(f?o:NaN);if(!d[0]||!f[0])return f[0]?(e.s=-t,e):new v(d[0]?o:s==3?-0:0)}if(l=U(l),u=U(u),d=d.slice(),c=l-u){for((a=c<0)?(c=-c,i=d):(u=l,i=f),i.reverse(),t=c;t--;i.push(0));i.reverse()}else for(r=(a=(c=d.length)<(t=f.length))?c:t,c=t=0;t<r;t++)if(d[t]!=f[t]){a=d[t]<f[t];break}if(a&&(i=d,d=f,f=i,e.s=-e.s),t=(r=f.length)-(n=d.length),t>0)for(;t--;d[n++]=0);for(t=L-1;r>c;){if(d[--r]<f[r]){for(n=r;n&&!d[--n];d[n]=t);--d[n],d[r]+=L}d[r]-=f[r]}for(;d[0]==0;d.splice(0,1),--u);return d[0]?x(e,d,u):(e.s=s==3?-1:1,e.c=[e.e=0],e)},i.modulo=i.mod=function(e,n){var r,i,a=this;return e=new v(e,n),!a.c||!e.s||e.c&&!e.c[0]?new v(NaN):!e.c||a.c&&!a.c[0]?new v(a):(p==9?(i=e.s,e.s=1,r=t(a,e,0,3),e.s=i,r.s*=i):r=t(a,e,0,p),e=a.minus(r.times(e)),!e.c[0]&&p==1&&(e.s=a.s),e)},i.multipliedBy=i.times=function(e,t){var n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_=this,y=_.c,b=(e=new v(e,t)).c;if(!y||!b||!y[0]||!b[0])return!_.s||!e.s||y&&!y[0]&&!b||b&&!b[0]&&!y?e.c=e.e=e.s=null:(e.s*=_.s,!y||!b?e.c=e.e=null:(e.c=[0],e.e=0)),e;for(r=U(_.e/R)+U(e.e/R),e.s*=_.s,c=y.length,d=b.length,c<d&&(m=y,y=b,b=m,i=c,c=d,d=i),i=c+d,m=[];i--;m.push(0));for(h=L,g=V,i=d;--i>=0;){for(n=0,f=b[i]%g,p=b[i]/g|0,o=c,a=i+o;a>i;)l=y[--o]%g,u=y[o]/g|0,s=p*l+u*f,l=f*l+s%g*g+m[a]+n,n=(l/h|0)+(s/g|0)+p*u,m[a--]=l%h;m[a]=n}return n?++r:m.splice(0,1),x(e,m,r)},i.negated=function(){var e=new v(this);return e.s=-e.s||null,e},i.plus=function(e,t){var n,r=this,i=r.s;if(e=new v(e,t),t=e.s,!i||!t)return new v(NaN);if(i!=t)return e.s=-t,r.minus(e);var a=r.e/R,o=e.e/R,s=r.c,c=e.c;if(!a||!o){if(!s||!c)return new v(i/0);if(!s[0]||!c[0])return c[0]?e:new v(s[0]?r:i*0)}if(a=U(a),o=U(o),s=s.slice(),i=a-o){for(i>0?(o=a,n=c):(i=-i,n=s),n.reverse();i--;n.push(0));n.reverse()}for(i=s.length,t=c.length,i-t<0&&(n=c,c=s,s=n,t=i),i=0;t;)i=(s[--t]=s[t]+c[t]+i)/L|0,s[t]=L===s[t]?0:s[t]%L;return i&&(s=[i].concat(s),++o),x(e,s,o)},i.precision=i.sd=function(e,t){var n,r,i,a=this;if(e!=null&&e!==!!e)return K(e,1,H),t==null?t=s:K(t,0,8),S(new v(a),e,t);if(!(n=a.c))return null;if(i=n.length-1,r=i*R+1,i=n[i]){for(;i%10==0;i/=10,r--);for(i=n[0];i>=10;i/=10,r++);}return e&&a.e+1>r&&(r=a.e+1),r},i.shiftedBy=function(e){return K(e,-z,z),this.times(`1e`+e)},i.squareRoot=i.sqrt=function(){var e,n,r,i,a,c=this,l=c.c,u=c.s,d=c.e,f=o+4,p=new v(`0.5`);if(u!==1||!l||!l[0])return new v(!u||u<0&&(!l||l[0])?NaN:l?c:1/0);if(u=Math.sqrt(+C(c)),u==0||u==1/0?(n=W(l),(n.length+d)%2==0&&(n+=`0`),u=Math.sqrt(+n),d=U((d+1)/2)-(d<0||d%2),u==1/0?n=`5e`+d:(n=u.toExponential(),n=n.slice(0,n.indexOf(`e`)+1)+d),r=new v(n)):r=new v(u+``),r.c[0]){for(d=r.e,u=d+f,u<3&&(u=0);;)if(a=r,r=p.times(a.plus(t(c,a,f,1))),W(a.c).slice(0,u)===(n=W(r.c)).slice(0,u)){if(r.e<d&&--u,n=n.slice(u-3,u+1),n==`9999`||!i&&n==`4999`){if(!i&&(S(a,a.e+o+2,0),a.times(a).eq(c))){r=a;break}f+=4,u+=4,i=1}else{(!+n||!+n.slice(1)&&n.charAt(0)==`5`)&&(S(r,r.e+o+2,1),e=!r.times(r).eq(c));break}}}return S(r,r.e+o+1,s,e)},i.toExponential=function(e,t){return e!=null&&(K(e,0,H),e++),y(this,e,t,1)},i.toFixed=function(e,t){return e!=null&&(K(e,0,H),e=e+this.e+1),y(this,e,t)},i.toFormat=function(e,t,n){var r,i=this;if(n==null)e!=null&&t&&typeof t==`object`?(n=t,t=null):e&&typeof e==`object`?(n=e,e=t=null):n=h;else if(typeof n!=`object`)throw Error(F+`Argument not an object: `+n);if(r=i.toFixed(e,t),i.c){var a,o=r.split(`.`),s=+n.groupSize,c=+n.secondaryGroupSize,l=n.groupSeparator||``,u=o[0],d=o[1],f=i.s<0,p=f?u.slice(1):u,m=p.length;if(c&&(a=s,s=c,c=a,m-=a),s>0&&m>0){for(a=m%s||s,u=p.substr(0,a);a<m;a+=s)u+=l+p.substr(a,s);c>0&&(u+=l+p.slice(a)),f&&(u=`-`+u)}r=d?u+(n.decimalSeparator||``)+((c=+n.fractionGroupSize)?d.replace(RegExp(`\\d{`+c+`}\\B`,`g`),`$&`+(n.fractionGroupSeparator||``)):d):u}return(n.prefix||``)+r+(n.suffix||``)},i.toFraction=function(e){var n,r,i,o,c,l,u,f,p,m,h,g,_=this,y=_.c;if(e!=null&&(u=new v(e),!u.isInteger()&&(u.c||u.s!==1)||u.lt(a)))throw Error(F+`Argument `+(u.isInteger()?`out of range: `:`not an integer: `)+C(u));if(!y)return new v(_);for(n=new v(a),p=r=new v(a),i=f=new v(a),g=W(y),c=n.e=g.length-_.e-1,n.c[0]=B[(l=c%R)<0?R+l:l],e=!e||u.comparedTo(n)>0?c>0?n:p:u,l=d,d=1/0,u=new v(g),f.c[0]=0;m=t(u,n,0,1),o=r.plus(m.times(i)),o.comparedTo(e)!=1;)r=i,i=o,p=f.plus(m.times(o=p)),f=o,n=u.minus(m.times(o=n)),u=o;return o=t(e.minus(r),i,0,1),f=f.plus(o.times(p)),r=r.plus(o.times(i)),f.s=p.s=_.s,c*=2,h=t(p,i,c,s).minus(_).abs().comparedTo(t(f,r,c,s).minus(_).abs())<1?[p,i]:[f,r],d=l,h},i.toNumber=function(){return+C(this)},i.toPrecision=function(e,t){return e!=null&&K(e,1,H),y(this,e,t,2)},i.toString=function(e){var t,r=this,i=r.s,a=r.e;return a===null?i?(t=`Infinity`,i<0&&(t=`-`+t)):t=`NaN`:(e==null?t=a<=c||a>=l?J(W(r.c),a):Y(W(r.c),a,`0`):e===10&&_?(r=S(new v(r),o+a+1,s),t=Y(W(r.c),r.e,`0`)):(K(e,2,g.length,`Base`),t=n(Y(W(r.c),a,`0`),10,e,i,!0)),i<0&&r.c[0]&&(t=`-`+t)),t},i.valueOf=i.toJSON=function(){return C(this)},i._isBigNumber=!0,i[Symbol.toStringTag]=`BigNumber`,i[Symbol.for(`nodejs.util.inspect.custom`)]=i.valueOf,e!=null&&v.set(e),v}function U(e){var t=e|0;return e>0||e===t?t:t-1}function W(e){for(var t,n,r=1,i=e.length,a=e[0]+``;r<i;){for(t=e[r++]+``,n=R-t.length;n--;t=`0`+t);a+=t}for(i=a.length;a.charCodeAt(--i)===48;);return a.slice(0,i+1||1)}function G(e,t){var n,r,i=e.c,a=t.c,o=e.s,s=t.s,c=e.e,l=t.e;if(!o||!s)return null;if(n=i&&!i[0],r=a&&!a[0],n||r)return n?r?0:-s:o;if(o!=s)return o;if(n=o<0,r=c==l,!i||!a)return r?0:!i^n?1:-1;if(!r)return c>l^n?1:-1;for(s=(c=i.length)<(l=a.length)?c:l,o=0;o<s;o++)if(i[o]!=a[o])return i[o]>a[o]^n?1:-1;return c==l?0:c>l^n?1:-1}function K(e,t,n,r){if(e<t||e>n||e!==P(e))throw Error(F+(r||`Argument`)+(typeof e==`number`?e<t||e>n?` out of range: `:` not an integer: `:` not a primitive number: `)+String(e))}function q(e){var t=e.c.length-1;return U(e.e/R)==t&&e.c[t]%2!=0}function J(e,t){return(e.length>1?e.charAt(0)+`.`+e.slice(1):e)+(t<0?`e`:`e+`)+t}function Y(e,t,n){var r,i;if(t<0){for(i=n+`.`;++t;i+=n);e=i+e}else if(r=e.length,++t>r){for(i=n,t-=r;--t;i+=n);e+=i}else t<r&&(e=e.slice(0,t)+`.`+e.slice(t));return e}var X=ne(),re=[{image:{thumbnail:`./assets/images/image-waffle-thumbnail.jpg`,mobile:`./assets/images/image-waffle-mobile.jpg`,tablet:`./assets/images/image-waffle-tablet.jpg`,desktop:`./assets/images/image-waffle-desktop.jpg`},name:`Waffle with Berries`,category:`Waffle`,price:6.5},{image:{thumbnail:`./assets/images/image-creme-brulee-thumbnail.jpg`,mobile:`./assets/images/image-creme-brulee-mobile.jpg`,tablet:`./assets/images/image-creme-brulee-tablet.jpg`,desktop:`./assets/images/image-creme-brulee-desktop.jpg`},name:`Vanilla Bean Crème Brûlée`,category:`Crème Brûlée`,price:7},{image:{thumbnail:`./assets/images/image-macaron-thumbnail.jpg`,mobile:`./assets/images/image-macaron-mobile.jpg`,tablet:`./assets/images/image-macaron-tablet.jpg`,desktop:`./assets/images/image-macaron-desktop.jpg`},name:`Macaron Mix of Five`,category:`Macaron`,price:8},{image:{thumbnail:`./assets/images/image-tiramisu-thumbnail.jpg`,mobile:`./assets/images/image-tiramisu-mobile.jpg`,tablet:`./assets/images/image-tiramisu-tablet.jpg`,desktop:`./assets/images/image-tiramisu-desktop.jpg`},name:`Classic Tiramisu`,category:`Tiramisu`,price:5.5},{image:{thumbnail:`./assets/images/image-baklava-thumbnail.jpg`,mobile:`./assets/images/image-baklava-mobile.jpg`,tablet:`./assets/images/image-baklava-tablet.jpg`,desktop:`./assets/images/image-baklava-desktop.jpg`},name:`Pistachio Baklava`,category:`Baklava`,price:4},{image:{thumbnail:`./assets/images/image-meringue-thumbnail.jpg`,mobile:`./assets/images/image-meringue-mobile.jpg`,tablet:`./assets/images/image-meringue-tablet.jpg`,desktop:`./assets/images/image-meringue-desktop.jpg`},name:`Lemon Meringue Pie`,category:`Pie`,price:5},{image:{thumbnail:`./assets/images/image-cake-thumbnail.jpg`,mobile:`./assets/images/image-cake-mobile.jpg`,tablet:`./assets/images/image-cake-tablet.jpg`,desktop:`./assets/images/image-cake-desktop.jpg`},name:`Red Velvet Cake`,category:`Cake`,price:4.5},{image:{thumbnail:`./assets/images/image-brownie-thumbnail.jpg`,mobile:`./assets/images/image-brownie-mobile.jpg`,tablet:`./assets/images/image-brownie-tablet.jpg`,desktop:`./assets/images/image-brownie-desktop.jpg`},name:`Salted Caramel Brownie`,category:`Brownie`,price:4.5},{image:{thumbnail:`./assets/images/image-panna-cotta-thumbnail.jpg`,mobile:`./assets/images/image-panna-cotta-mobile.jpg`,tablet:`./assets/images/image-panna-cotta-tablet.jpg`,desktop:`./assets/images/image-panna-cotta-desktop.jpg`},name:`Vanilla Panna Cotta`,category:`Panna Cotta`,price:6.5}],ie=`en-US`,ae=`USD`,Z=e=>new Intl.NumberFormat(ie,{style:`currency`,currency:ae}).format(e),oe=({price:e,quantity:t})=>Z(X(e).times(t).toNumber()),Q=`(max-width: 599px)`,se=`(max-width: 1023px)`;function ce(e){let{bau:t,css:n}=e,{h1:r,h2:i,div:a,p:o,ul:s,li:c,article:l,section:u,span:d,picture:f,button:p,img:m,source:h,strong:g,dialog:_,form:v}=t.tags,y=t.state([]),b=t.derive(()=>Z(y.val.reduce((e,{price:t,quantity:n})=>e.plus(X(t).times(X(n))),X(0)).toNumber())),x=t.derive(()=>y.val.reduce((e,{quantity:t})=>e+t,0)),S=e=>()=>{let t=y.val.find(({name:t})=>t==e.name);t?t.quantity++:y.val.push({name:e.name,price:e.price,quantity:1,thumbnail:e.image.thumbnail})},C=e=>()=>{let t=y.val.findIndex(({name:t})=>t==e.name);t>=0&&y.val.splice(t,1)},w=e=>()=>{let t=y.val.findIndex(({name:t})=>t==e.name);if(t>=0){let e=y.val[t];e.quantity<=1?y.val.splice(t,1):e.quantity--}},T=()=>document.getElementById(`confirm-dialog`),E=()=>T().showModal(),D=e=>{e.preventDefault(),y.val=[],T().close()},O=n`
    display: grid;
    grid-template-columns: 1fr 384px;
    align-items: start;
    gap: 2rem;
    width: 100%;
    max-width: 1216px;
    margin: 0 auto;
    padding: 5.5rem 1.5rem;
    color: var(--rose-900);

    button {
      font: inherit;
      cursor: pointer;
    }

    .primary {
      width: 100%;
      padding: 1rem;
      border: none;
      border-radius: 999px;
      background-color: var(--red);
      color: white;
      font-size: 1rem;
      font-weight: 600;
      transition: background-color 0.2s;
      &:hover,
      &:focus-visible {
        background-color: hsl(14, 86%, 30%);
      }
    }

    @media ${se} {
      grid-template-columns: 1fr;
      padding: 2.5rem 2.5rem;
    }
    @media ${Q} {
      padding: 1.5rem;
    }
  `,k=({item:e,hasQuantity:r,cartByItem:i})=>{let o=t.derive(()=>i?.val?.quantity);return a({class:n`
          position: absolute;
          left: 50%;
          bottom: 0;
          transform: translate(-50%, 50%);
          width: 160px;
          height: 44px;

          .add-to-cart,
          .quantity-selector {
            width: 100%;
            height: 100%;
            border-radius: 999px;
          }
          .add-to-cart {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            border: 1px solid var(--rose-400);
            background-color: white;
            color: var(--rose-900);
            font-size: 0.875rem;
            font-weight: 600;
            transition: color 0.2s, border-color 0.2s;
            &:hover,
            &:focus-visible {
              color: var(--red);
              border-color: var(--red);
            }
          }
          .quantity-selector {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-inline: 0.75rem;
            background-color: var(--red);
            color: white;
            font-size: 0.875rem;
            font-weight: 600;
            > button {
              display: grid;
              place-items: center;
              width: 20px;
              height: 20px;
              padding: 0;
              border: 1px solid white;
              border-radius: 50%;
              background: none;
              transition: background-color 0.2s;
              & img {
                width: 10px;
                height: 10px;
              }
              &:hover,
              &:focus-visible {
                background-color: white;
                & img {
                  /* Icons turn red on a white background */
                  filter: brightness(0) saturate(100%) invert(26%) sepia(90%)
                    saturate(2190%) hue-rotate(5deg) brightness(93%)
                    contrast(96%);
                }
              }
            }
          }
        `},()=>r.val?a({class:`quantity-selector`},p({type:`button`,onclick:w(e),"aria-label":`decrement quantity`},m({src:`./assets/images/icon-decrement-quantity.svg`,alt:``})),a({class:`quantity`},o),p({type:`button`,onclick:S(e),"aria-label":`increment quantity`},m({src:`./assets/images/icon-increment-quantity.svg`,alt:``}))):p({type:`button`,class:`add-to-cart`,onclick:S(e),"aria-label":`add to cart`},m({src:`./assets/images/icon-add-to-cart.svg`,alt:``}),`Add to Cart`))},A=e=>{let{name:n,category:r,price:o,image:s}=e,c=t.derive(()=>y.val.find(({name:t})=>t==e.name)),l=t.derive(()=>!!c.val);return a({class:`item`},a({class:`item-picture`},f(h({srcset:s.mobile,media:Q}),h({srcset:s.tablet,media:se}),m({class:()=>[`item-img`,l.val&&`active`],src:s.desktop,alt:n})),k({item:e,hasQuantity:l,cartByItem:c})),a({class:`category`},r),i({class:`name`},n),a({class:`price`},Z(o)))},j=()=>u({class:n`
          & h1 {
            margin-bottom: 2rem;
            font-size: 2.5rem;
            font-weight: 700;
          }
          .item-container {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem 1.5rem;
          }
          .item-picture {
            position: relative;
            margin-bottom: 2.4rem;
          }
          .item-img {
            display: block;
            width: 100%;
            aspect-ratio: 1;
            object-fit: cover;
            border: 2px solid transparent;
            border-radius: 0.5rem;
            &.active {
              border-color: var(--red);
            }
          }
          .category {
            color: var(--rose-500);
            font-size: 0.875rem;
          }
          .name {
            margin-block: 0.25rem;
            font-size: 1rem;
            font-weight: 600;
          }
          .price {
            color: var(--red);
            font-size: 1rem;
            font-weight: 600;
          }
          @media ${Q} {
            .item-container {
              grid-template-columns: 1fr;
              gap: 1.5rem;
            }
            .item-img {
              aspect-ratio: 327 / 212;
            }
          }
        `},r(`Desserts`),a({class:`item-container`},re.map(A))),ee=()=>u({class:n`
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          padding: 1.5rem;
          border-radius: 0.75rem;
          background-color: white;
          & h1 {
            color: var(--red);
            font-size: 1.5rem;
            font-weight: 700;
          }
          .cart-empty {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 1rem;
            padding-block: 1rem;
            & p {
              color: var(--rose-500);
              font-size: 0.875rem;
              font-weight: 600;
              text-align: center;
            }
          }
          .cart-inner {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
          }
          ul {
            padding: 0;
            list-style: none;
            > li {
              display: flex;
              align-items: center;
              justify-content: space-between;
              gap: 1rem;
              padding-block: 1rem;
              border-bottom: 1px solid var(--rose-100);
              &:first-child {
                padding-top: 0;
              }
            }
            .name {
              margin-bottom: 0.5rem;
              font-size: 0.875rem;
              font-weight: 600;
            }
            .details {
              display: flex;
              gap: 0.5rem;
              font-size: 0.875rem;
            }
            .quantity {
              color: var(--red);
              font-weight: 600;
              margin-right: 0.5rem;
            }
            .price {
              color: var(--rose-500);
            }
            .price-total {
              color: var(--rose-500);
              font-weight: 600;
            }
            .remove {
              display: grid;
              place-items: center;
              flex-shrink: 0;
              width: 20px;
              height: 20px;
              padding: 0;
              border: 1px solid var(--rose-400);
              border-radius: 50%;
              background: none;
              transition: border-color 0.2s;
              & img {
                width: 10px;
                height: 10px;
              }
              &:hover,
              &:focus-visible {
                border-color: var(--rose-900);
                & img {
                  filter: brightness(0);
                }
              }
            }
          }
          .order-total-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            font-size: 0.875rem;
            .order-value {
              font-size: 1.5rem;
              font-weight: 700;
            }
          }
          .carbon-neutral {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 0.5rem;
            padding: 1rem;
            border-radius: 0.5rem;
            background-color: var(--rose-50);
            font-size: 0.875rem;
          }
        `},r(`Your Cart (`,x,`)`),()=>y.val.length==0&&a({class:`cart-empty`},m({src:`./assets/images/illustration-empty-cart.svg`,alt:``}),o(`Your added items will appear here`)),a({class:()=>y.val.length==0?`hide`:`cart-inner`},t.loop(y,s(),e=>c(a(a({class:`name`},e.name),a({class:`details`},d({class:`quantity`},e.quantity,`x`),d({class:`price`},`@ `,Z(e.price)),d({class:`price-total`},oe(e)))),p({type:`button`,class:`remove`,"aria-label":`Remove ${e.name}`,onclick:C(e)},m({src:`./assets/images/icon-remove-item.svg`,alt:``})))),a({class:`order-total-container`},d({class:`order-total-key`},`Order Total`),d({class:`order-value`},b)),o({class:`carbon-neutral`},m({src:`./assets/images/icon-carbon-neutral.svg`,alt:``}),d(`This is a `,g(`carbon-neutral`),` delivery`)),p({type:`button`,class:`primary`,onclick:E},`Confirm Order`))),M=()=>_({id:`confirm-dialog`,"aria-labelledby":`confirm-dialog-title`,class:n`
          /* Centered: the global "* { margin: 0 }" removes the default */
          margin: auto;
          width: min(592px, calc(100% - 2rem));
          padding: 2.5rem;
          border: none;
          border-radius: 0.75rem;
          color: var(--rose-900);
          &::backdrop {
            background-color: hsl(0 0% 0% / 0.5);
          }
          & h1 {
            margin-top: 1.5rem;
            font-size: 2.5rem;
            font-weight: 700;
            line-height: 1.2;
          }
          & > form > p {
            margin-block: 0.5rem 2rem;
            color: var(--rose-500);
          }
          .order {
            margin-bottom: 2rem;
            padding: 1.5rem;
            border-radius: 0.5rem;
            background-color: var(--rose-50);
          }
          ul {
            padding: 0;
            list-style: none;
            > li {
              display: flex;
              align-items: center;
              gap: 1rem;
              padding-block: 1rem;
              border-bottom: 1px solid var(--rose-100);
              &:first-child {
                padding-top: 0;
              }
              > img {
                width: 48px;
                height: 48px;
                border-radius: 0.25rem;
              }
            }
            .content {
              flex-grow: 1;
              min-width: 0;
            }
            .name {
              margin-bottom: 0.5rem;
              overflow: hidden;
              font-size: 0.875rem;
              font-weight: 600;
              text-overflow: ellipsis;
              white-space: nowrap;
            }
            .details {
              display: flex;
              gap: 1rem;
              font-size: 0.875rem;
            }
            .quantity {
              color: var(--red);
              font-weight: 600;
            }
            .price {
              color: var(--rose-500);
            }
            .price-total {
              font-weight: 600;
            }
          }
          .order-total-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding-top: 1.5rem;
            font-size: 0.875rem;
            .order-value {
              font-size: 1.5rem;
              font-weight: 700;
            }
          }
          /* A sheet from the bottom of the screen on mobile */
          @media ${Q} {
            width: 100%;
            max-width: 100%;
            max-height: 90vh;
            margin: auto 0 0;
            padding: 1.5rem;
            border-radius: 0.75rem 0.75rem 0 0;
          }
        `},v(m({src:`./assets/images/icon-order-confirmed.svg`,alt:``,width:48,height:48}),r({id:`confirm-dialog-title`},`Order Confirmed`),o(`We hope you enjoy your food!`),a({class:`order`},t.loop(y,s(),e=>c(m({src:e.thumbnail,alt:``}),a({class:`content`},a({class:`name`},e.name),a({class:`details`},d({class:`quantity`},e.quantity,`x`),d({class:`price`},`@ `,Z(e.price)))),a({class:`price-total`},oe(e)))),a({class:`order-total-container`},d({class:`order-total-key`},`Order Total`),d({class:`order-value`},b))),p({type:`submit`,class:`primary`,onclick:D},`Start New Order`)));return{ProductListCart:()=>l({class:O},j(),ee(),M())}}var{App:le}=(e=>{let{bau:t}=e,{main:n}=t.tags,{ProductListCart:r}=ce(e);function i(){return n(r())}return{App:i}})(M());document.getElementById(`app`)?.replaceChildren(le());