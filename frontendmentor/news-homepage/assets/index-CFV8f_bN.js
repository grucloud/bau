(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=(r,i)=>{if(typeof r!=`object`||!r||e(r))return!1;let a=n(r);return(a===Object.prototype||a===null)&&typeof r[Symbol.toStringTag]!=`string`||!(i&&r instanceof i)&&t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({}),h=(e,t)=>r(e,t)&&!c(e);function g(t){let r=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_,Node:v}=r,y,b=new Set,x=[],S,C=e=>_.createElement(e),w=e=>r.requestAnimationFrame(e),T=t=>e(t)?t:[],E=(e,t,n)=>{let r=S;S=t;try{return e(n)}catch(e){return g({error:e}),n}finally{S=r}},D=0,O=!1,k=t=>{let{el:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.det=-1,!0):t.det!==-1&&(t.det??=D,t.det==D&&(O=!0))},A=new Set,j=!1,ee=()=>{j||(j=!0,w(()=>r.setTimeout(M)))},M=()=>{j=!1,D++,O=!1,b.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];k(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&b.delete(e)}),O&&(j=!0,r.setTimeout(M,100))},N=0,P=!1,F=(e,t)=>{if(!x.length&&(P?w(I):queueMicrotask(I)),x.push([e,t,++N]),e.listeners)for(let t of e.listeners)t.dirty=!0},I=()=>{for(let e=0,t=x.length;e<t;){let n;for(let r=e;r<t;r++){let e=x[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)J(e.computed,e);t=x.length}let e=x;x=[];let t=A;A=new Set,P=!0;let n=new Map;for(let[t,r,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(n.has(e)||n.set(e,{state:t,ops:[]}),n.get(e).ops.push(r)):n.set(e,0));let r=(e,t)=>{try{ne(e,t)}catch(e){g({error:e})}};for(let[e,i]of n){if(!i){r(e);continue}let{state:n,ops:a}=i;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?r(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?r(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(n.rawVal).length==e.el.children.length?r(e,[`setIndexes`,void 0,a,n.rawVal]):a.length==1&&f.includes(a[0][0])?r(e,a[0]):r(e,[`assign`,T(n.rawVal),t]))}P=!1,ee()},L=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),b.add(t),t.bindings.push(e))},R=(e,t)=>{for(let n of t)c(n)&&L(e,n)},z,B={g:{add:e=>L(z,e)}},V=(e,t,n)=>{let r=S,i=z;S=B,z=e;try{return t(n)}catch(e){return g({error:e}),n}finally{S=r,z=i}},te=e=>{let t=S,n=z;S=B,z=e;try{return e.fn({element:e.el})}finally{S=t,z=n}};class H{constructor(e,t,n,r,i,a,o){this.op=N,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let ne=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:c,key:l,prp:u}=e;if(t)return ae(r,c,t);if(l!==void 0)return X(r,l,u,i?te(e):a?a({element:r})(...n.map(o)):n.val,!0);let d=i?te(e):a?a({element:r,renderItem:c})(...n.map(o)):n.rawVal;if(d!==r){if(r.nodeType==3&&d!=null&&d!==!1&&typeof d!=`object`){r.data=d;return}let t=s(e.el=G(d)),n=s(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class re{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(t,n,r){let{s:i,d:o,p:s,t:u}=this;if(S?.g?.add(i),n===`_bauRaw`)return t;if(n===`_bauPath`)return s;let f=t[n],p=f?._bauPath;if(p?!s.length&&p[0]!==n:!c(f)&&a(f)){let e=l(f);t[n]=new Proxy(e,new re(i,o,[...s,n],u??e))}else if(e(t)&&d.includes(n)){let e=t[n];return(...r)=>{let a=e.apply(t,r);return F(i,[n,a,r,o,s]),a}}return Reflect.get(t,n,r)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),u=[...o,t],d=l(a);if(s&&l(d[u[0]])!==s){let e=d.findIndex?.(e=>l(e)===s);if(!(e>=0))return F(i),c;u[0]=``+e}let f=d;for(let e=0;e<u.length-1;e++)A.add(f=l(f[u[e]]));return F(i,[`setItem`,0,0,a,u]),c}}let ie=(e,t)=>new Proxy(t,new re(e,t)),ae=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let d=[],f=i,p=[],m=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&f.has(l(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(p[r]=-1,t(e,r,i)):(d[s]=!0,p[r]=s,n[s])});if(p.every(e=>e<0)){e.replaceChildren(...m);return}n.forEach((e,t)=>d[t]||e.remove());let h=u(p);for(let e=m.length-1,t=null;e>=0;t=m[e--])h[e]||s(m[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,l(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class U{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&a(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return S?.g?.add(this),this.computed&&this.dirty&&J(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?ie(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;S?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&F(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&F(this))}}U.prototype.__isState=!0;let W=(e,t)=>new U(e,t),G=t=>{if(t==null||t===!1){let e=C(`span`);return e.style.display=`none`,e}if(typeof t==`object`){if(t.nodeType)return t;if(e(t)){let e=[];return K(e,t),e}}return _.createTextNode(t)},K=(t,n)=>{for(let r of n)e(r)?K(t,r):t.push(G(r))},q=[],J=(e,t)=>{let n=q.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),q.push(n),t.dirty=!1},oe=(e,t)=>{let n=W(void 0,t);return n.computed=e,J(e,n),n},Y=(e,t)=>L(new H(e,void 0,void 0,void 0,t),t),se=(t,n)=>{let r=n.rawVal,i=typeof r==`string`,a=i?_.createTextNode(r):G(r);Y(a,n),i||!e(a)?t.appendChild(a):t.append(...a)},ce=(t,n)=>{if(e(n))return le(t,n,0);if(n==null)return;if(typeof n==`object`&&n.nodeType)return t.appendChild(n);if(c(n))return se(t,n);if(!i(n))return t.appendChild(G(n));let r=_e(n);e(r)?t.append(...r):t.appendChild(r)},le=(e,t,n)=>{for(let r=n;r<t.length;r++)ce(e,t[r])},ue=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??ue(n(e),t)),de=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,X=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=de(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},fe=(e,t)=>c(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&i(e)?2:0),pe=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new H(e,t,r,void 0,n),L(a,n);else if(i==2)a=new H(e,t,r,n),s=V(a,n,{element:e});else{if(i===y)return y(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(o)),a=new H(e,t,r,void 0,n.deps,n.renderProp),R(a,n.deps)}X(e,t,r,s,!1)},Z=(e,t,n=1)=>w(()=>e.isConnected?t():n&&Z(e,t,n-1)),Q=new Map,$,me=(e,t)=>{$??=new r.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of Q)e.isConnected||(Q.delete(e),t({element:e}));Q.size||$.disconnect()}),Q.size||$.observe(e.ownerDocument,{childList:!0,subtree:!0}),Q.set(e,t)},he=(e,t)=>new r.MutationObserver(n=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),ge=(e=``)=>new Proxy({},{get:(t,r)=>r!=`then`&&(t[r]??=(()=>{let t=e?_.createElementNS(e,r):C(r),i=n(t),a=e||r.includes(`-`),o=Object.create(null);return function(){let n=arguments.length,s=arguments[0],c=n>0&&h(s,v),l=a?t.cloneNode(!1):C(r),u=!1,d=!1;if(c){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&p.includes(t)){t==`bauUpdate`?l[t]=n:d=!0;continue}if(n==null)continue;let{isProp:r,autofocus:a,htmlClass:c,event:f}=o[t]??={isProp:!!ue(i,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(u||=a,typeof n==`string`){r?l[t]=n:c?l.className=n:l.setAttribute(t,n);continue}if(typeof n==`function`&&r&&f&&!n.isDerived&&!(`renderProp`in n)){l[t]=n;continue}let m=fe(n,f);m?pe(l,t,n,r,m):r?l[t]=n:l.setAttribute(t,de(n))}d&&s.bauChildMutated&&he(l,s.bauChildMutated)}let f=+!!c;if(n-f==1){let e=arguments[f];typeof e==`string`&&e||typeof e==`number`?l.textContent=e:ce(l,e)}else n>f&&le(l,arguments,f);return u&&l.autofocus&&l.focus&&Z(l,()=>l.focus()),d&&(s.bauCreated?.({element:l}),(s.bauMounted||s.bauUnmounted)&&Z(l,()=>{s.bauUnmounted&&me(l,s.bauUnmounted),s.bauMounted?.({element:l})})),l}})())}),_e=e=>{let t=new H(void 0,void 0,void 0,e);return t.el=G(V(t,e,m))},ve=({deps:e,element:t,render:n,renderItem:r})=>{let i=G(n({element:t,renderItem:r})(...e.map(o))),a=new H(i,void 0,void 0,void 0,e,n,r);return R(a,e),i},ye={tags:ge(),tagsNS:ge,state:W,bind:ve,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t,i)=>{let a=G(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ve({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:oe,stateSet:b};if(t?.templateFactory){let e=t.templateFactory({document:_,isState:c,subscribeChild:Y,getPropKind:fe,bindProp:pe,writeProp:X});y=e.prepareProp,ye.template=e.template}return ye}var _=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},v=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},y=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function b(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=y(i,a),s=_(o);return!n.getElementById(s)&&v(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var x=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],S=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],C=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],w=e=>`var(--color-${e})`,T=()=>x.map(([e])=>`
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
  `}function M(e){let t=g(),n=b({target:window.document.getElementById(`bau-css`)});return ee(n),{bau:t,...n,tr:e=>e,window,...e}}var N=[`Home`,`New`,`Popular`,`Trending`,`Categories`],P=[{title:`Hydrogen VS Electric Cars`,description:`Will hydrogen-fueled cars ever catch up to EVs?`},{title:`The Downsides of AI Artistry`,description:`What are the possible adverse effects of on-demand AI image generation?`},{title:`Is VC Funding Drying Up?`,description:`Private funding by VC firms is down 50% YOY. We take a look at what that means.`}],F=[{image:`./assets/images/image-retro-pcs.jpg`,title:`Reviving Retro PCs`,description:`What happens when old PCs are given modern upgrades?`},{image:`./assets/images/image-top-laptops.jpg`,title:`Top 10 Laptops of 2022`,description:`Our best picks for various needs and budgets.`},{image:`./assets/images/image-gaming-growth.jpg`,title:`The Growth of Gaming`,description:`How the pandemic has sparked fresh opportunities.`}],I=`(max-width: 767px)`;function L(e){let{bau:t,css:n,window:r}=e,{article:i,nav:a,ul:o,ol:s,li:c,header:l,section:u,aside:d,div:f,h1:p,h2:m,h3:h,p:g,a:_,img:v,picture:y,source:b,button:x,span:S}=t.tags,C=t.state(!1),w=()=>{C.val=!0},T=()=>{C.val=!1},E=e=>e.key==`Escape`&&T(),D=n`
    display: grid;
    grid-template-columns: 2fr 1fr;
    grid-template-areas:
      "header header"
      "hero new"
      "articles articles";
    gap: 2rem;
    max-width: 1110px;
    margin-inline: auto;
    padding: 4rem 1rem;
    color: var(--dark-grayish-blue);

    a {
      text-decoration: none;
      transition: color 0.2s;
    }

    > header {
      grid-area: header;
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.5rem;
      .menu-open,
      .menu-close,
      .overlay {
        display: none;
      }
      .menu-open,
      .menu-close {
        background: none;
        border: none;
        cursor: pointer;
      }
      .main-nav ul {
        list-style: none;
        display: flex;
        gap: 2.5rem;
        a {
          color: var(--dark-grayish-blue);
          &:hover,
          &:focus-visible {
            color: var(--soft-orange);
          }
        }
      }
    }

    .hero {
      grid-area: hero;
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      picture {
        grid-column: 1 / -1;
      }
      img {
        display: block;
        width: 100%;
        height: auto;
      }
      h1 {
        color: var(--very-dark-blue);
        font-size: 3.5rem;
        font-weight: 800;
        line-height: 1;
      }
      .hero-text {
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 1.5rem;
        line-height: 1.6;
      }
      .read-more {
        align-self: flex-start;
        padding: 0.9rem 2.2rem;
        background-color: var(--soft-red);
        color: var(--very-dark-blue);
        font-size: 0.85rem;
        font-weight: 700;
        letter-spacing: 0.25rem;
        text-transform: uppercase;
        transition: background-color 0.2s, color 0.2s;
        &:hover,
        &:focus-visible {
          background-color: var(--very-dark-blue);
          color: var(--off-white);
        }
      }
    }

    .new {
      grid-area: new;
      padding: 1.5rem;
      background-color: var(--very-dark-blue);
      h2 {
        color: var(--soft-orange);
        font-size: 2.5rem;
        font-weight: 700;
      }
      ul {
        list-style: none;
      }
      li {
        padding-block: 1.8rem;
        border-bottom: 1px solid var(--dark-grayish-blue);
        &:last-child {
          border-bottom: none;
          padding-bottom: 0.5rem;
        }
      }
      h3 {
        margin-bottom: 0.5rem;
        font-size: 1.25rem;
        font-weight: 800;
        a {
          color: var(--off-white);
          &:hover,
          &:focus-visible {
            color: var(--soft-orange);
          }
        }
      }
      p {
        color: var(--grayish-blue);
        line-height: 1.6;
      }
    }

    .top-articles {
      grid-area: articles;
      list-style: none;
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 2rem;
      margin-top: 2rem;
      > li {
        display: grid;
        grid-template-columns: 100px 1fr;
        gap: 1.5rem;
      }
      img {
        display: block;
        width: 100px;
        height: 127px;
        object-fit: cover;
      }
      .number {
        display: block;
        color: var(--soft-red);
        font-size: 2rem;
        font-weight: 700;
      }
      h3 {
        margin-block: 0.5rem;
        font-size: 1.1rem;
        font-weight: 800;
        a {
          color: var(--very-dark-blue);
          &:hover,
          &:focus-visible {
            color: var(--soft-red);
          }
        }
      }
      p {
        line-height: 1.6;
      }
    }

    @media ${I} {
      grid-template-columns: 1fr;
      grid-template-areas:
        "header"
        "hero"
        "new"
        "articles";
      padding: 1.5rem 1rem 4rem;

      > header {
        margin-bottom: 0;
        .menu-open,
        .menu-close {
          display: block;
        }
        .overlay {
          display: block;
          position: fixed;
          inset: 0;
          z-index: 10;
          background-color: hsl(240 100% 5% / 0.5);
          opacity: 0;
          pointer-events: none;
          transition: opacity 0.3s;
          &.open {
            opacity: 1;
            pointer-events: auto;
          }
        }
        .main-nav {
          position: fixed;
          top: 0;
          right: 0;
          z-index: 20;
          display: flex;
          flex-direction: column;
          width: 68%;
          height: 100vh;
          padding: 1.75rem 1.5rem;
          background-color: var(--off-white);
          /* Hidden off-screen, and out of the tab order, when closed */
          transform: translateX(100%);
          visibility: hidden;
          transition: transform 0.3s, visibility 0.3s;
          &.open {
            transform: none;
            visibility: visible;
          }
          .menu-close {
            align-self: flex-end;
          }
          ul {
            flex-direction: column;
            gap: 1.5rem;
            margin-top: 5.5rem;
            a {
              color: var(--very-dark-blue);
              font-size: 1.1rem;
            }
          }
        }
      }

      .hero {
        grid-template-columns: 1fr;
        gap: 1.25rem;
        h1 {
          font-size: 2.5rem;
        }
      }

      .new h2 {
        font-size: 2rem;
      }

      .top-articles {
        grid-template-columns: 1fr;
        margin-top: 1.5rem;
      }
    }
  `,O=()=>l(_({href:`#`,class:`logo`},v({src:`./assets/images/logo.svg`,alt:`W. home`,width:65,height:40})),x({type:`button`,class:`menu-open`,"aria-label":`Open menu`,"aria-controls":`main-nav`,"aria-expanded":()=>String(C.val),onclick:w},v({src:`./assets/images/icon-menu.svg`,alt:``})),f({class:()=>[`overlay`,C.val&&`open`],onclick:T}),a({id:`main-nav`,"aria-label":`Main`,class:()=>[`main-nav`,C.val&&`open`]},x({type:`button`,class:`menu-close`,"aria-label":`Close menu`,onclick:T},v({src:`./assets/images/icon-menu-close.svg`,alt:``})),o(N.map(e=>c(_({href:`#${e.toLowerCase()}`,onclick:T},e)))))),k=()=>u({class:`hero`},y(b({media:I,srcset:`./assets/images/image-web-3-mobile.jpg`}),v({src:`./assets/images/image-web-3-desktop.jpg`,alt:``,width:1460,height:600})),p(`The Bright Future of Web 3.0?`),f({class:`hero-text`},g(`We dive into the next evolution of the web that claims to put the power of the platforms back into the hands of the people. But is it really fulfilling its promise?`),_({href:`#`,class:`read-more`},`Read more`))),A=()=>d({class:`new`,"aria-labelledby":`new-title`},m({id:`new-title`},`New`),o(P.map(({title:e,description:t})=>c(h(_({href:`#`},e)),g(t))))),j=()=>s({class:`top-articles`,"aria-label":`Top articles`},F.map(({image:e,title:t,description:n},r)=>c(v({src:e,alt:``,width:100,height:127}),f(S({class:`number`},String(r+1).padStart(2,`0`)),h(_({href:`#`},t)),g(n)))));return{NewsHomepage:()=>i({class:D,bauMounted:()=>r.addEventListener(`keydown`,E),bauUnmounted:()=>r.removeEventListener(`keydown`,E)},O(),k(),A(),j())}}var{App:R}=(e=>{let{bau:t}=e,{main:n}=t.tags,{NewsHomepage:r}=L(e);function i(){return n(r())}return{App:i}})(M());document.getElementById(`app`)?.replaceChildren(R());