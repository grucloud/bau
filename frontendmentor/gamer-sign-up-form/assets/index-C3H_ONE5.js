(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=r=>{if(typeof r!=`object`||!r||e(r))return!1;let i=n(r);return(i===Object.prototype||i===null)&&typeof r[Symbol.toStringTag]!=`string`||t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({});function h(t){let h=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_}=h,v=new Set,y=[],b,x=e=>_.createElement(e),S=e=>h.requestAnimationFrame(e),C=t=>e(t)?t:[],w=(e,t,n)=>{let r=b;b=t;try{return e(n)}catch(e){return g({error:e}),n}finally{b=r}},T=0,E=!1,D=t=>{let{element:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.detachedAt=-1,!0):t.detachedAt!==-1&&(t.detachedAt??=T,t.detachedAt==T&&(E=!0))},O=new Set,k=!1,A=()=>{k||(k=!0,S(()=>h.setTimeout(j)))},j=()=>{k=!1,T++,E=!1,v.forEach(e=>{let{bindings:t}=e,n=0;for(let e of t)D(e)&&(t[n++]=e);t.length=n,!n&&!e.computed&&v.delete(e)}),E&&(k=!0,h.setTimeout(j,100))},M=0,N=!1,P=(e,t)=>{!y.length&&(N?S(F):queueMicrotask(F)),y.push([e,t,++M]);for(let t of e.listeners)t.state.dirty=!0},F=()=>{let e=0,t=y.length;do{for(let n of new Set(y.slice(e,t).flatMap(([e])=>e.listeners)))K(n.computed,n.state);e=t,t=y.length}while(e<t);let n=y;y=[];let r=O;O=new Set,N=!0;let i=new Map;for(let[e,t,r]of n)for(let n of e.bindings)r<=n.since||(n.renderItem?(i.has(n)||i.set(n,{state:e,ops:[]}),i.get(n).ops.push(t)):i.set(n,t));let a=(e,t)=>{e.op=t;try{R(e)}catch(e){g({error:e})}};for(let[e,t]of i){if(!e.renderItem){a(e,t);continue}let{state:n,ops:i}=t;i=i.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),i.every(e=>e[0]==`setItem`&&e[4].length>1)?a(e,[`setItems`,void 0,i]):!r.size&&i.every(e=>e[0]==`setItem`&&e[4].length==1)&&C(n.rawVal).length==e.element.children.length?a(e,[`setIndexes`,void 0,i,n.rawVal]):i.length==1&&f.includes(i[0][0])?a(e,i[0]):a(e,[`assign`,C(n.rawVal),r])}N=!1,A()},I=(e,t)=>{c(t)&&e.dep!==t&&!e.depSet?.has(t)&&(e.dep===void 0?e.dep=t:(e.depSet??=new Set).add(t),v.add(t),t.bindings.push(e))},L=e=>{let t=b;b=e.tracker??={g:{add:t=>I(e,t)}};try{return e.renderInferred({element:e.element})}finally{b=t}},R=e=>{let{deps:t,element:n,renderInferred:r,render:i,renderItem:a,isAttribute:c,op:l=[]}=e,[u,d,f,p]=l;if(u&&a)V(n,f,(...e)=>W(a(...e)),d,p,a.key)[u]?.call();else{let l=r?L(e):i({element:n,renderItem:a})(...t.map(o));if(l!==n&&!c){let t=s(e.element=W(l)),r=s(n);if(r.length==1)r[0].replaceWith(...t);else{let e=new Set(t);r[0].before(...t);for(let t of r)e.has(t)||t.remove()}}}},z=(e,t,n=[],r)=>({get(i,o,s){if(b?.g?.add(e),o===`_bauRaw`)return i;if(o===`_bauPath`)return n;let u=i[o],f=u?._bauPath;if(f?!n.length&&f[0]!==o:!c(u)&&a(u)){let a=l(u);i[o]=new Proxy(a,z(e,t,[...n,o],r??a))}else if(d.includes(o)&&Array.isArray(i)){let r=i[o];return(...a)=>{let s=r.apply(i,a);return P(e,[o,s,a,t,n]),s}}return Reflect.get(i,o,s)},set(i,a,o,s){let c=Reflect.set(i,a,o,s),u=[...n,a],d=l(t);if(r&&l(d[u[0]])!==r){let t=d.findIndex?.(e=>l(e)===r);if(!(t>=0))return P(e),c;u[0]=``+t}let f=d;for(let e of u.slice(0,-1))O.add(f=l(f[e]));return P(e,[`setItem`,c,{prop:a,value:o},t,u]),c}}),B=(e,t)=>new Proxy(t,z(e,t)),V=(e,t,n,r,i,a)=>{let o=(e,t,r)=>e.bauUpdate?e.bauUpdate(e,t):e.replaceWith(n(t,r)),s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n);return{assign:()=>{if(!r.length)return e.textContent=``;let i=[...e.children],o=new Map;i.forEach((e,t)=>{let n=e._bauKey;o.has(n)?o.get(n).push(t):o.set(n,[t])});let c=[],d=t,f=[],p=Array.from(r,(e,t)=>{let r=a(e),s=o.get(r)?.shift();return s!=null&&d.has(l(e))&&(i[s].bauUpdate?i[s].bauUpdate(i[s],e):s=void 0),s==null?(f[t]=-1,n(e,t)):(c[s]=!0,f[t]=s,i[s])});if(f.every(e=>e<0))return e.textContent=``,e.append(...p);i.forEach((e,t)=>c[t]||e.remove());let m=u(f);for(let e=p.length-1,t=null;e>=0;t=p[e--])m[e]||s(p[e],t)},setIndexes:()=>{let r=[...new Set(t.map(e=>+e[4][0]))].sort((e,t)=>e-t),o=r.map(t=>e.children[t]),c=new Map(o.map(e=>[e._bauKey,e])),l=new Set(o),u=o.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});r.forEach((e,t)=>{let r=a(i[e]),o=c.get(r);c.delete(r),l.delete(o),s(o??n(i[e],e),u[t])});for(let e of l)e.remove()},setItems:()=>{let n=new Map;for(let[,,,e,[r]]of t)n.set(+r,e[r]);let r=[...n.keys()].sort((e,t)=>e-t),i=e.firstElementChild,a=0;for(let e of r){for(;i&&a<e;a++)i=i.nextElementSibling;if(!i)break;let t=i.nextElementSibling;o(i,n.get(e),e),i=t,a++}},push:()=>{for(let r=0;r<t.length;r++)e.appendChild(n(t[r],i.length-t.length+r))},unshift:()=>e.prepend(...t.map((e,t)=>n(e,t))),pop:()=>e.lastChild?.remove(),shift:()=>e.firstChild?.remove(),splice:()=>{let{length:i}=e.children,[a,,...o]=t;a=a<0?Math.max(i+a,0):Math.min(a,i);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let t=o.map((e,t)=>n(e,a+t));c?c.before(...t):e.append(...t)}}}};class H{constructor(e,t){this.name=t?.name,this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=void 0,this.bindings=[],this.listeners=[],this.dirty=!1,this.computed=void 0}get val(){return b?.g?.add(this),this.computed&&this.dirty&&K(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?B(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;b?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=B(this,e),P(this,[`assign`,e])):e!==t&&(this.valProxy=e,this.bindings.length+this.listeners.length&&P(this))}}H.prototype.__isState=!0;let U=(e,t)=>new H(e,t),W=t=>{if(t==null||t===!1){let e=x(`span`);return e.style.display=`none`,e}if(t.nodeType)return t;if(e(t)){let e=[];return G(e,t),e}return _.createTextNode(t)},G=(t,n)=>{for(let r of n)e(r)?G(t,r):t.push(W(r))},K=(e,t)=>{let n={g:new Set,s:new Set};t.val=w(e,n,t.rawVal);let r={computed:e,state:t};for(let e of n.g)e===t||n.s.has(e)||e.listeners.some(e=>e.state===t)||e.listeners.push(r);t.dirty=!1},q=(e,t)=>{let n=U(void 0,t);return n.computed=e,K(e,n),n},J=()=>e=>e,Y=(t,n,r=0)=>{for(let a=r;a<n.length;a++){let r=n[a];if(e(r))Y(t,r);else if(r!=null){let n=c(r)?$({deps:[r],render:J}):i(r)?ce(r):W(r);e(n)?t.append(...n):t.appendChild(n)}}},X={},Z=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??Z(n(e),t)),ee=(e,t,r)=>{let i=X[e]??={};return i[t]??=Z(n(r),t)?.set??0},te=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,ne=(e,t,n,r,i)=>{let a=!1,o=r?n=>n!==void 0&&(e[t]=n):n=>{n=te(n),n==null?a&&e.removeAttribute(t):a&&e.getAttribute(t)===``+n||e.setAttribute(t,n),a=!0};i==1?$({deps:[n],render:()=>()=>(o(n.val),e)},!0):i==2?ce(()=>(o(n({element:e})),e),!0):$({deps:n.deps,render:()=>(...t)=>(o(n.renderProp({element:e})(...t)),e)},!0)},Q=(e,t,n=1)=>S(()=>e.isConnected?t():n&&Q(e,t,n-1)),re=(e,t)=>new h.MutationObserver((n,r)=>{n.some(t=>[...t.removedNodes].some(t=>t.contains(e)))&&(r.disconnect(),t?.({element:e}))}).observe(e.ownerDocument,{childList:!0,subtree:!0}),ie=(e,t)=>new h.MutationObserver((n,r)=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),ae=e=>new Proxy(function(t,...n){let a=!c(n[0])&&r(n[0]),o=a?n[0]:m,s=e?_.createElementNS(e,t):x(t),l=!1;for(let e in o){if(!Object.hasOwn(o,e))continue;let n=o[e];if(e==`bauUpdate`&&(s[e]=n),n==null||p.includes(e))continue;l||=e.length==9&&e.toLowerCase()==`autofocus`;let r=ee(t,e,s),a=c(n)?1:i(n)&&(!e.startsWith(`on`)||n.isDerived)?2:n.renderProp?3:0;a?ne(s,e,n,r,a):r?s[e]=n:s.setAttribute(e,te(n))}return o.bauChildMutated&&ie(s,o.bauChildMutated),Y(s,n,+!!a),l&&s.autofocus&&s.focus&&Q(s,()=>s.focus()),o.bauCreated?.({element:s}),(o.bauMounted||o.bauUnmounted)&&Q(s,()=>{re(s,o.bauUnmounted),o.bauMounted?.({element:s})}),s},{get:(e,t)=>e.bind(void 0,t)}),oe=(e,t,n,r)=>{e.since=M,e.element=W(n),e.isAttribute=r;for(let n of t)I(e,n);return e.element},se=[],ce=(e,t)=>{let n=se.pop()??{g:new Set},r=w(e,n,{}),i=oe({renderInferred:e},n.g,r,t);return n.g.clear(),se.push(n),i},$=({deps:e,element:t,render:n,renderItem:r},i)=>oe({deps:e,render:n,renderItem:r},e,n({element:t,renderItem:r})(...e.map(o)),i);return{tags:ae(),tagsNS:ae,state:U,bind:$,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t)=>{let i=W(n(e,t));return i._bauKey=r(e),i};return i.key=r,$({deps:[e],render:({renderItem:e})=>n=>{for(let[r,i]of C(n).entries())t.appendChild(e(i,r));return t},renderItem:i})},derive:q,stateSet:v}}var g=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},_=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},v=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function y(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=v(i,a),s=g(o);return!n.getElementById(s)&&_(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var b=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],x=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],S=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],C=e=>`var(--color-${e})`,w=e=>`var(--color-${e}-lightest)`,T=()=>b.map(([e])=>`
.outline.${e} {
  border: 1px solid var(--color-border);
  color: var(--font-color-base)
}
.soft.${e} {
  background-color: ${w(e)};
}
.solid.${e} {
  background-color: ${C(e)};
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
`),D=()=>b.flatMap(([e])=>[`--color-${e}-s: var(--color-${e}-dark-s);`,`--color-${e}-text: hsl(var(--color-${e}-h), var(--color-${e}-s), 70%);`]).join(`
`),O=e=>100-e*10,k=()=>Array(10).fill(``).map((e,t)=>`--color-gray-${t*100}: hsl(240, 5%, ${O(t)}%);`).join(`
`),A=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),j=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...x.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...S.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function M({createGlobalStyles:e},{colorPalette:t=b}={}){e`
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
      background-color: var(--background-color);
    }
    /* One focus ring for the keyboard, around the element */
    :focus-visible {
      outline: 2px solid var(--color-focus);
      outline-offset: 2px;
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
  `}function N(e){let t=h(),n=y({target:window.document.getElementById(`bau-css`)});return M(n),{bau:t,...n,tr:e=>e,window,...e}}var P=(e,t)=>({code:e,message:t}),F=({callsign:e})=>{let t=e.trim();if(!t)return P(`Missing`,`Enter a callsign`);if(t.length<3)return P(`Too short`,`Use at least 3 characters`);if(t.length>20)return P(`Too long`,`Use 20 characters or fewer`);if(!/^[A-Za-z0-9_-]+$/.test(t))return P(`Bad character`,`Use letters, numbers, _ or - only`)},I=({email:e})=>{let t=e.trim();if(!t)return P(`Missing`,`Enter your email`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))return P(`Malformed`,`Enter a valid email, like you@example.com`)},L=({password:e})=>{if(!e)return P(`Missing`,`Enter a password`);if(e.length<8)return P(`Too short`,`Use at least 8 characters`)},R=({password:e,confirm:t})=>{if(!t)return P(`Missing`,`Confirm your password`);if(t!==e)return P(`Mismatch`,`Passwords don't match`)},z=({terms:e})=>{if(!e)return P(`Required`,`Accept the terms to continue`)},B=[``,`Weak`,`Fair`,`Good`,`Strong`],V=e=>{if(!e)return 0;if(e.length<8)return 1;let t=[e.length>=8,e.length>=12,/[a-z]/.test(e)&&/[A-Z]/.test(e),/\d/.test(e),/[^A-Za-z0-9]/.test(e)].filter(Boolean).length;return Math.min(t,4)},H=1500,U=e=>`/bau/frontendmentor/gamer-sign-up-form/assets/images/${e}`,W=[{name:`callsign`,label:`Callsign`,validate:F},{name:`email`,label:`Email`,validate:I},{name:`password`,label:`Password`,validate:L},{name:`confirm`,label:`Confirm`,validate:R},{name:`terms`,label:`Terms`,validate:z}];function G(e){let{bau:t,css:n}=e,{main:r,div:i,section:a,header:o,h1:s,h2:c,p:l,span:u,strong:d,img:f,form:p,fieldset:m,label:h,input:g,button:_,a:v,ul:y,li:b}=t.tags,x=n`
    min-height: 100vh;
    width: min(100%, 40rem);
    margin-inline: auto;
    padding: 2rem 1rem 3rem;
    display: grid;
    align-content: start;

    /* Brand column */
    .brand-bar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      img {
        display: block;
      }
    }
    .ready {
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-400);
      &.complete {
        color: var(--lime-500);
      }
    }
    h1 {
      margin-top: 2.25rem;
      font: 800 2.25rem / 2.5rem var(--font-display);
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: var(--neutral-100);
    }
    .slashes {
      color: var(--lime-500);
    }
    h1 .slashes {
      margin-right: 0.25em;
    }
    .tagline {
      margin-top: 0.75rem;
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-300);
    }

    /* Operator ID: a one-line strip on mobile and tablet */
    .readout {
      margin-top: 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid var(--neutral-700);
      display: grid;
      grid-template-columns: auto 1fr;
      grid-template-areas: "label operator";
      gap: 1rem;
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-400);
      .readout-label {
        grid-area: label;
      }
      .ready,
      ul {
        display: none;
      }
    }
    .operator {
      grid-area: operator;
      justify-self: end;
      overflow-wrap: anywhere;
      text-transform: none;
      color: var(--neutral-100);
      &.unassigned {
        text-transform: uppercase;
        color: var(--neutral-400);
      }
    }
    .rows {
      grid-area: rows;
      list-style: none;
      margin-top: 1rem;
      li {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        line-height: 1.5rem;
      }
      .leader {
        flex: 1;
        border-bottom: 1px dotted var(--neutral-700);
      }
      [data-tone="ok"],
      [data-tone="locked"] {
        color: var(--neutral-100);
      }
      [data-tone="fault"] {
        color: var(--red-400);
      }
    }

    /* The panel holds the form, then the success message */
    .panel {
      position: relative;
      margin-top: 2rem;
      padding: 2rem 1.25rem;
      background-color: var(--neutral-900);
      border: 1px solid var(--neutral-800);
      display: grid;
      > * {
        grid-area: 1 / 1;
        min-width: 0;
      }
      &::before,
      &::after {
        content: "";
        position: absolute;
        width: 1.5rem;
        height: 1.5rem;
        border: 0 solid var(--lime-500);
        pointer-events: none;
      }
      &::before {
        top: -1px;
        left: -1px;
        border-top-width: 2px;
        border-left-width: 2px;
      }
      &::after {
        bottom: -1px;
        right: -1px;
        border-bottom-width: 2px;
        border-right-width: 2px;
      }
      &.done form {
        display: none;
      }
    }

    form {
      display: flex;
      flex-direction: column;
    }
    .panel-header {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      padding-bottom: 1rem;
      margin-bottom: 1.5rem;
      border-bottom: 1px solid var(--neutral-700);
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-500);
      h2 {
        font: inherit;
        color: var(--neutral-100);
      }
      .long {
        display: none;
      }
    }
    fieldset {
      border: none;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
    }

    /* Text fields */
    .field > label {
      display: block;
      margin-bottom: 0.5rem;
      font-size: 0.75rem;
      line-height: 1rem;
      letter-spacing: 0.16em;
      text-transform: uppercase;
      color: var(--neutral-300);
      .prompt {
        margin-right: 0.5rem;
        color: var(--lime-500);
      }
    }
    .control {
      position: relative;
      input {
        display: block;
        width: 100%;
        height: 3rem;
        padding: 0 3rem 0 1rem;
        background-color: var(--navy-950);
        border: 1px solid var(--neutral-600);
        border-radius: 0;
        color: var(--neutral-50);
        font: 400 1rem / 1.5rem var(--font-mono);
        &[type="password"] {
          letter-spacing: 0.16em;
        }
        &::placeholder {
          color: var(--neutral-500);
          letter-spacing: normal;
        }
        &:hover {
          border-color: var(--neutral-400);
        }
        &:focus {
          outline: none;
        }
        &:focus-visible {
          border-color: var(--lime-500);
          outline: 2px solid var(--lime-500);
          outline-offset: 2px;
        }
      }
      &.revealable input {
        padding-right: 5.5rem;
      }
    }
    .field.invalid .control input:not(:focus-visible) {
      border-color: var(--red-400);
    }
    .adornments {
      position: absolute;
      top: 0;
      bottom: 0;
      right: 0;
      display: flex;
      align-items: center;
      gap: 0.25rem;
      padding-right: 0.25rem;
      pointer-events: none;
      .valid {
        display: block;
      }
      .valid:only-child {
        margin-right: 0.75rem;
      }
    }
    .reveal {
      pointer-events: auto;
      width: 2.5rem;
      height: 2.5rem;
      display: grid;
      place-items: center;
      background: none;
      border: none;
      cursor: pointer;
      opacity: 0.85;
      &:hover {
        opacity: 1;
      }
      &:focus-visible {
        outline: 2px solid var(--lime-500);
      }
      &:disabled {
        cursor: not-allowed;
        opacity: 0.5;
      }
    }

    /* Password strength */
    .meter {
      margin-top: 0.5rem;
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.25rem;
      span {
        height: 4px;
        background-color: var(--neutral-700);
        transition: background-color 0.2s;
      }
    }
    [data-strength="1"] .meter span:nth-child(-n + 1) {
      background-color: var(--red-400);
    }
    [data-strength="2"] .meter span:nth-child(-n + 2) {
      background-color: var(--amber-400);
    }
    [data-strength="3"] .meter span:nth-child(-n + 3),
    [data-strength="4"] .meter span {
      background-color: var(--lime-500);
    }
    .strength {
      flex-shrink: 0;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }
    [data-strength="1"] .strength {
      color: var(--red-400);
    }
    [data-strength="2"] .strength {
      color: var(--amber-400);
    }
    [data-strength="3"] .strength,
    [data-strength="4"] .strength {
      color: var(--lime-500);
    }

    /* Hint, error and strength under a field */
    .messages {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
      font-size: 0.75rem;
      line-height: 1rem;
      color: var(--neutral-400);
      > * {
        margin-top: 0.5rem;
      }
    }
    .error {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
      color: var(--red-400);
      img {
        flex-shrink: 0;
      }
    }

    /* Terms */
    .terms .check {
      display: flex;
      align-items: flex-start;
      gap: 0.75rem;
      color: var(--neutral-300);
      input {
        flex-shrink: 0;
        appearance: none;
        width: 1.5rem;
        height: 1.5rem;
        background: var(--navy-950) center no-repeat;
        border: 1px solid var(--neutral-600);
        cursor: pointer;
        &:hover {
          border-color: var(--neutral-400);
        }
        &:checked {
          background-color: var(--lime-500);
          background-image: url("${U(`icon-tick-16.svg`)}");
          border-color: var(--lime-500);
        }
        &:focus-visible {
          outline: 2px solid var(--lime-500);
          outline-offset: 2px;
        }
      }
    }
    .terms.invalid .check input {
      border-color: var(--red-400);
    }
    .terms .messages > * {
      margin-top: 0.75rem;
    }

    a {
      white-space: nowrap;
      color: var(--lime-500);
      text-decoration: underline dotted var(--lime-alpha-60);
      text-underline-offset: 4px;
      &:hover {
        color: var(--neutral-50);
        text-decoration-color: var(--neutral-300);
      }
      &:focus-visible {
        outline: 2px solid var(--lime-500);
        outline-offset: 2px;
      }
    }

    .button {
      width: 100%;
      min-height: 3rem;
      padding: 0 1rem;
      display: flex;
      justify-content: center;
      align-items: center;
      background-color: var(--lime-500);
      border: 1px solid var(--lime-500);
      border-radius: 0;
      color: var(--navy-950);
      font: 700 0.875rem / 1.5rem var(--font-mono);
      letter-spacing: 0.16em;
      text-transform: uppercase;
      text-decoration: none;
      cursor: pointer;
      transition:
        background-color 0.15s,
        border-color 0.15s,
        box-shadow 0.15s;
      &:hover {
        color: var(--navy-950);
        background-color: var(--neutral-50);
        border-color: var(--neutral-50);
        box-shadow: 4px 4px 0 var(--lime-700);
      }
      &:focus-visible {
        outline: 2px solid var(--lime-500);
        outline-offset: 2px;
      }
      &.busy {
        background-color: transparent;
        border-color: var(--lime-500);
        color: var(--lime-500);
        box-shadow: none;
        cursor: progress;
      }
    }
    .cursor {
      animation: blink 1s steps(1) infinite;
    }
    @keyframes blink {
      50% {
        opacity: 0;
      }
    }
    form > .button {
      margin-top: 1.5rem;
    }
    .login {
      margin-top: 1.5rem;
      text-align: center;
      color: var(--neutral-300);
    }

    /* Success */
    .success {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      > img {
        margin: -1rem 0 -1rem -1rem;
      }
      h2 {
        margin-top: 0.75rem;
        font: 800 1.5rem / 2rem var(--font-display);
        letter-spacing: 0.04em;
        text-transform: uppercase;
        color: var(--neutral-100);
        &:focus {
          outline: none;
        }
      }
      p {
        margin-top: 1rem;
        color: var(--neutral-300);
        overflow-wrap: anywhere;
      }
      strong {
        font-weight: 400;
        color: var(--lime-500);
      }
      .button {
        margin-top: 2rem;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .cursor {
        animation: none;
      }
      .meter span,
      .button {
        transition: none;
      }
    }

    @media (min-width: 40rem) {
      padding-block: 3rem;
      h1 {
        font-size: 2.5rem;
        line-height: 3rem;
      }
      .panel {
        padding: 2.5rem;
      }
      .panel-header {
        .long {
          display: inline;
        }
        .short {
          display: none;
        }
      }
    }

    /* Desktop: brand column on the left, the panel on the right */
    @media (min-width: 75rem) {
      width: auto;
      grid-template-columns: minmax(0, 35rem) 30rem;
      justify-content: center;
      align-items: center;
      align-content: center;
      column-gap: 5rem;
      padding: 5.5rem 2rem;
      .brand-bar .ready {
        display: none;
      }
      h1 {
        margin-top: 5rem;
        font-size: 4.5rem;
        line-height: 5rem;
      }
      .tagline {
        margin-top: 1.5rem;
      }
      .readout {
        margin-top: 4rem;
        padding-top: 1.5rem;
        grid-template-columns: 1fr auto;
        grid-template-areas:
          "label ready"
          "operator operator"
          "rows rows";
        gap: 0;
        .ready {
          display: block;
          grid-area: ready;
        }
        ul {
          display: block;
        }
      }
      .operator {
        justify-self: start;
        margin-top: 0.5rem;
        font: 800 1.5rem / 2rem var(--font-display);
        letter-spacing: 0.04em;
      }
      .panel {
        margin-top: 0;
        &.done form {
          display: flex;
          visibility: hidden;
        }
      }
      .success {
        align-self: center;
      }
    }
  `;return function(){let e={callsign:t.state(``),email:t.state(``),password:t.state(``),confirm:t.state(``),terms:t.state(!1)},n=Object.fromEntries(W.map(({name:e})=>[e,t.state(!1)])),S={password:t.state(!1),confirm:t.state(!1)},C=t.state(`idle`),w=t.state(``),T=()=>({callsign:e.callsign.val,email:e.email.val,password:e.password.val,confirm:e.confirm.val,terms:e.terms.val}),E=Object.fromEntries(W.map(({name:e,validate:t})=>[e,t])),D=e=>E[e](T()),O=e=>n[e].val?D(e):void 0,k=e=>(e==`terms`||n[e].val)&&!D(e),A=()=>W.filter(({name:e})=>k(e)).length,j=()=>F(T())?void 0:e.callsign.val.trim(),M=()=>V(e.password.val),N=e=>{w.val=``,setTimeout(()=>w.val=e,100)},P=e=>!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches&&e.animate([0,-8,8,-6,6,-3,0].map(e=>({transform:`translateX(${e}px)`})),{duration:400,easing:`ease-out`}),I=()=>u({class:()=>[`ready`,(C.val==`success`||A()==W.length)&&`complete`]},()=>C.val==`success`?`Provisioned`:`${A()}/${W.length} ready`),L=e=>{if(C.val==`success`)return{tone:`locked`,text:`Locked`};if(k(e))return{tone:`ok`,text:`OK`};let t=O(e);return t?{tone:`fault`,text:t.code}:{tone:`pending`,text:e==`terms`?`Required`:`Pending`}},R=()=>a({class:`readout`,"aria-label":`Operator ID`},u({class:`readout-label`,"aria-hidden":`true`},`Operator ID`),I(),l({class:()=>[`operator`,!j()&&`unassigned`]},()=>j()??`Unassigned`),y({class:`rows`},W.map(({name:e,label:t})=>b(u(t),u({class:`leader`,"aria-hidden":`true`}),u({"data-tone":()=>L(e).tone},()=>L(e).text))))),z=e=>l({id:`${e}-error`,class:`error`},f({src:U(`icon-alert.svg`),alt:``,width:16,height:16}),O(e)?.message),G=({name:t,text:r,type:a,hint:o,...s})=>{let c=t==`password`,d=t==`password`||t==`confirm`?S[t]:void 0,p=()=>[O(t)?`${t}-error`:o?`${t}-hint`:``,c&&M()?`password-strength`:``].filter(Boolean).join(` `);return i({class:()=>[`field`,O(t)&&`invalid`],...c&&{"data-strength":()=>String(M())}},h({for:t},u({class:`prompt`,"aria-hidden":`true`},`>`),r),i({class:[`control`,d&&`revealable`]},g({id:t,name:t,type:()=>d?.val?`text`:a,required:!0,spellcheck:!1,"aria-invalid":()=>String(!!O(t)),"aria-describedby":p,oninput:n=>{e[t].val=n.target.value},onblur:e=>{e.target.value!=``&&(n[t].val=!0)},...s}),i({class:`adornments`},()=>k(t)?f({class:`valid`,src:U(`icon-tick-20.svg`),alt:``,width:20,height:20}):``,d?_({type:`button`,class:`reveal`,"aria-label":`Show ${r.toLowerCase()}`,"aria-controls":t,"aria-pressed":()=>String(d.val),onclick:()=>{d.val=!d.val}},()=>f({src:U(d.val?`icon-eye-off.svg`:`icon-eye.svg`),alt:``,width:20,height:20})):void 0)),c?i({class:`meter`,"aria-hidden":`true`},u(),u(),u(),u()):void 0,i({class:`messages`},()=>O(t)?z(t):o?l({id:`${t}-hint`},o):``,c?u({id:`password-strength`,class:`strength`},()=>M()?u(u({class:`visually-hidden`},`Strength: `),B[M()]):``):void 0))},K=()=>i({class:()=>[`terms`,O(`terms`)&&`invalid`]},i({class:`check`},g({id:`terms`,name:`terms`,type:`checkbox`,required:!0,"aria-invalid":()=>String(!!O(`terms`)),"aria-describedby":()=>O(`terms`)?`terms-error`:``,onchange:t=>{e.terms.val=t.target.checked,n.terms.val=!1}}),h({for:`terms`},`I accept the `,v({href:`#`},`Terms`),` and `,v({href:`#`},`Privacy Policy`),`.`)),i({class:`messages`},()=>O(`terms`)?z(`terms`):``)),q=e=>{if(e.preventDefault(),C.val!=`idle`)return;let t=e.currentTarget;W.forEach(({name:e})=>n[e].val=!0);let r=W.filter(({name:e})=>D(e));r.length?(t.elements.namedItem(r[0].name).focus(),N(r.length==1?`1 field needs attention`:`${r.length} fields need attention`),P(X)):(S.password.val=!1,S.confirm.val=!1,C.val=`submitting`,N(`Transmitting`),setTimeout(()=>{C.val=`success`},H))},J=()=>p({novalidate:!0,onsubmit:q,"aria-labelledby":`form-title`},o({class:`panel-header`},c({id:`form-title`},`New operator`),l(u({class:`long`},`All fields required`),u({class:`short`},`All required`))),m({disabled:()=>C.val!=`idle`},G({name:`callsign`,text:`Callsign`,type:`text`,placeholder:`e.g. Vortex_07`,hint:`3–20 characters: letters, numbers, _ or -`,autocomplete:`username`,autocapitalize:`none`}),G({name:`email`,text:`Email`,type:`email`,placeholder:`you@example.com`,autocomplete:`email`}),G({name:`password`,text:`Password`,type:`password`,hint:`At least 8 characters`,autocomplete:`new-password`}),G({name:`confirm`,text:`Confirm password`,type:`password`,autocomplete:`new-password`}),K()),_({type:`submit`,class:()=>[`button`,C.val==`submitting`&&`busy`],"aria-disabled":()=>String(C.val!=`idle`)},()=>C.val==`submitting`?u(`Transmitting`,u({class:`cursor`},`_`)):u(`Initialize account`)),l({class:`login`},`Already an operator? `,v({href:`#`},`Log in`))),Y=()=>a({class:`success`,"aria-labelledby":`success-title`},f({src:U(`icon-hex-check.svg`),alt:``,width:78,height:72}),c({id:`success-title`,tabindex:`-1`,bauMounted:({element:e})=>e.focus()},u({class:`slashes`,"aria-hidden":`true`},`//`),` Handshake complete`),l(`Operator `,d(e.callsign.val.trim()),` provisioned. Your account is ready.`),v({class:`button`,href:`#`},`Continue to log in`)),X=i({class:()=>[`panel`,C.val==`success`&&`done`]},J(),()=>C.val==`success`?Y():``);return r({class:x},i({class:`brand`},i({class:`brand-bar`},f({src:U(`logo.svg`),alt:`NEONCORE`,width:169,height:32}),I()),s(u({class:`slashes`,"aria-hidden":`true`},`//`),`Join the nexus`),l({class:`tagline`},`Initialize your NEONCORE identity`),R()),X,l({role:`status`,class:`visually-hidden`},w))}}var K=G(N());document.getElementById(`app`)?.replaceChildren(K());