(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=r=>{if(typeof r!=`object`||!r||e(r))return!1;let i=n(r);return(i===Object.prototype||i===null)&&typeof r[Symbol.toStringTag]!=`string`||t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({});function h(t){let h=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_}=h,v=new Set,y=[],b,x=e=>_.createElement(e),S=e=>h.requestAnimationFrame(e),C=t=>e(t)?t:[],w=(e,t,n)=>{let r=b;b=t;try{return e(n)}catch(e){return g({error:e}),n}finally{b=r}},T=0,E=!1,D=t=>{let{element:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.detachedAt=-1,!0):t.detachedAt!==-1&&(t.detachedAt??=T,t.detachedAt==T&&(E=!0))},O=new Set,k=!1,A=()=>{k||(k=!0,S(()=>h.setTimeout(j)))},j=()=>{k=!1,T++,E=!1,v.forEach(e=>{let{bindings:t}=e,n=0;for(let e of t)D(e)&&(t[n++]=e);t.length=n,!n&&!e.computed&&v.delete(e)}),E&&(k=!0,h.setTimeout(j,100))},M=0,N=!1,P=(e,t)=>{!y.length&&(N?S(F):queueMicrotask(F)),y.push([e,t,++M]);for(let t of e.listeners)t.state.dirty=!0},F=()=>{let e=0,t=y.length;do{for(let n of new Set(y.slice(e,t).flatMap(([e])=>e.listeners)))W(n.computed,n.state);e=t,t=y.length}while(e<t);let n=y;y=[];let r=O;O=new Set,N=!0;let i=new Map;for(let[e,t,r]of n)for(let n of e.bindings)r<=n.since||(n.renderItem?(i.has(n)||i.set(n,{state:e,ops:[]}),i.get(n).ops.push(t)):i.set(n,t));let a=(e,t)=>{e.op=t;try{te(e)}catch(e){g({error:e})}};for(let[e,t]of i){if(!e.renderItem){a(e,t);continue}let{state:n,ops:i}=t;i=i.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),i.every(e=>e[0]==`setItem`&&e[4].length>1)?a(e,[`setItems`,void 0,i]):!r.size&&i.every(e=>e[0]==`setItem`&&e[4].length==1)&&C(n.rawVal).length==e.element.children.length?a(e,[`setIndexes`,void 0,i,n.rawVal]):i.length==1&&f.includes(i[0][0])?a(e,i[0]):a(e,[`assign`,C(n.rawVal),r])}N=!1,A()},I=(e,t)=>{c(t)&&e.dep!==t&&!e.depSet?.has(t)&&(e.dep===void 0?e.dep=t:(e.depSet??=new Set).add(t),v.add(t),t.bindings.push(e))},ee=e=>{let t=b;b=e.tracker??={g:{add:t=>I(e,t)}};try{return e.renderInferred({element:e.element})}finally{b=t}},te=e=>{let{deps:t,element:n,renderInferred:r,render:i,renderItem:a,isAttribute:c,op:l=[]}=e,[u,d,f,p]=l;if(u&&a)z(n,f,(...e)=>H(a(...e)),d,p,a.key)[u]?.call();else{let l=r?ee(e):i({element:n,renderItem:a})(...t.map(o));if(l!==n&&!c){let t=s(e.element=H(l)),r=s(n);if(r.length==1)r[0].replaceWith(...t);else{let e=new Set(t);r[0].before(...t);for(let t of r)e.has(t)||t.remove()}}}},L=(e,t,n=[],r)=>({get(i,o,s){if(b?.g?.add(e),o===`_bauRaw`)return i;if(o===`_bauPath`)return n;let u=i[o],f=u?._bauPath;if(f?!n.length&&f[0]!==o:!c(u)&&a(u)){let a=l(u);i[o]=new Proxy(a,L(e,t,[...n,o],r??a))}else if(d.includes(o)&&Array.isArray(i)){let r=i[o];return(...a)=>{let s=r.apply(i,a);return P(e,[o,s,a,t,n]),s}}return Reflect.get(i,o,s)},set(i,a,o,s){let c=Reflect.set(i,a,o,s),u=[...n,a],d=l(t);if(r&&l(d[u[0]])!==r){let t=d.findIndex?.(e=>l(e)===r);if(!(t>=0))return P(e),c;u[0]=``+t}let f=d;for(let e of u.slice(0,-1))O.add(f=l(f[e]));return P(e,[`setItem`,c,{prop:a,value:o},t,u]),c}}),R=(e,t)=>new Proxy(t,L(e,t)),z=(e,t,n,r,i,a)=>{let o=(e,t,r)=>e.bauUpdate?e.bauUpdate(e,t):e.replaceWith(n(t,r)),s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n);return{assign:()=>{if(!r.length)return e.textContent=``;let i=[...e.children],o=new Map;i.forEach((e,t)=>{let n=e._bauKey;o.has(n)?o.get(n).push(t):o.set(n,[t])});let c=[],d=t,f=[],p=Array.from(r,(e,t)=>{let r=a(e),s=o.get(r)?.shift();return s!=null&&d.has(l(e))&&(i[s].bauUpdate?i[s].bauUpdate(i[s],e):s=void 0),s==null?(f[t]=-1,n(e,t)):(c[s]=!0,f[t]=s,i[s])});if(f.every(e=>e<0))return e.textContent=``,e.append(...p);i.forEach((e,t)=>c[t]||e.remove());let m=u(f);for(let e=p.length-1,t=null;e>=0;t=p[e--])m[e]||s(p[e],t)},setIndexes:()=>{let r=[...new Set(t.map(e=>+e[4][0]))].sort((e,t)=>e-t),o=r.map(t=>e.children[t]),c=new Map(o.map(e=>[e._bauKey,e])),l=new Set(o),u=o.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});r.forEach((e,t)=>{let r=a(i[e]),o=c.get(r);c.delete(r),l.delete(o),s(o??n(i[e],e),u[t])});for(let e of l)e.remove()},setItems:()=>{let n=new Map;for(let[,,,e,[r]]of t)n.set(+r,e[r]);let r=[...n.keys()].sort((e,t)=>e-t),i=e.firstElementChild,a=0;for(let e of r){for(;i&&a<e;a++)i=i.nextElementSibling;if(!i)break;let t=i.nextElementSibling;o(i,n.get(e),e),i=t,a++}},push:()=>{for(let r=0;r<t.length;r++)e.appendChild(n(t[r],i.length-t.length+r))},unshift:()=>e.prepend(...t.map((e,t)=>n(e,t))),pop:()=>e.lastChild?.remove(),shift:()=>e.firstChild?.remove(),splice:()=>{let{length:i}=e.children,[a,,...o]=t;a=a<0?Math.max(i+a,0):Math.min(a,i);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let t=o.map((e,t)=>n(e,a+t));c?c.before(...t):e.append(...t)}}}};class B{constructor(e,t){this.name=t?.name,this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=void 0,this.bindings=[],this.listeners=[],this.dirty=!1,this.computed=void 0}get val(){return b?.g?.add(this),this.computed&&this.dirty&&W(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?R(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;b?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=R(this,e),P(this,[`assign`,e])):e!==t&&(this.valProxy=e,this.bindings.length+this.listeners.length&&P(this))}}B.prototype.__isState=!0;let V=(e,t)=>new B(e,t),H=t=>{if(t==null||t===!1){let e=x(`span`);return e.style.display=`none`,e}if(t.nodeType)return t;if(e(t)){let e=[];return U(e,t),e}return _.createTextNode(t)},U=(t,n)=>{for(let r of n)e(r)?U(t,r):t.push(H(r))},W=(e,t)=>{let n={g:new Set,s:new Set};t.val=w(e,n,t.rawVal);let r={computed:e,state:t};for(let e of n.g)e===t||n.s.has(e)||e.listeners.some(e=>e.state===t)||e.listeners.push(r);t.dirty=!1},ne=(e,t)=>{let n=V(void 0,t);return n.computed=e,W(e,n),n},re=()=>e=>e,G=(t,n,r=0)=>{for(let a=r;a<n.length;a++){let r=n[a];if(e(r))G(t,r);else if(r!=null){let n=c(r)?$({deps:[r],render:re}):i(r)?Q(r):H(r);e(n)?t.append(...n):t.appendChild(n)}}},ie={},K=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??K(n(e),t)),ae=(e,t,r)=>{let i=ie[e]??={};return i[t]??=K(n(r),t)?.set??0},q=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,oe=(e,t,n,r,i)=>{let a=!1,o=r?n=>n!==void 0&&(e[t]=n):n=>{n=q(n),n==null?a&&e.removeAttribute(t):a&&e.getAttribute(t)===``+n||e.setAttribute(t,n),a=!0};i==1?$({deps:[n],render:()=>()=>(o(n.val),e)},!0):i==2?Q(()=>(o(n({element:e})),e),!0):$({deps:n.deps,render:()=>(...t)=>(o(n.renderProp({element:e})(...t)),e)},!0)},J=(e,t,n=1)=>S(()=>e.isConnected?t():n&&J(e,t,n-1)),se=(e,t)=>new h.MutationObserver((n,r)=>{n.some(t=>[...t.removedNodes].some(t=>t.contains(e)))&&(r.disconnect(),t?.({element:e}))}).observe(e.ownerDocument,{childList:!0,subtree:!0}),ce=(e,t)=>new h.MutationObserver((n,r)=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),Y=e=>new Proxy(function(t,...n){let a=!c(n[0])&&r(n[0]),o=a?n[0]:m,s=e?_.createElementNS(e,t):x(t),l=!1;for(let e in o){if(!Object.hasOwn(o,e))continue;let n=o[e];if(e==`bauUpdate`&&(s[e]=n),n==null||p.includes(e))continue;l||=e.length==9&&e.toLowerCase()==`autofocus`;let r=ae(t,e,s),a=c(n)?1:i(n)&&(!e.startsWith(`on`)||n.isDerived)?2:n.renderProp?3:0;a?oe(s,e,n,r,a):r?s[e]=n:s.setAttribute(e,q(n))}return o.bauChildMutated&&ce(s,o.bauChildMutated),G(s,n,+!!a),l&&s.autofocus&&s.focus&&J(s,()=>s.focus()),o.bauCreated?.({element:s}),(o.bauMounted||o.bauUnmounted)&&J(s,()=>{se(s,o.bauUnmounted),o.bauMounted?.({element:s})}),s},{get:(e,t)=>e.bind(void 0,t)}),X=(e,t,n,r)=>{e.since=M,e.element=H(n),e.isAttribute=r;for(let n of t)I(e,n);return e.element},Z=[],Q=(e,t)=>{let n=Z.pop()??{g:new Set},r=w(e,n,{}),i=X({renderInferred:e},n.g,r,t);return n.g.clear(),Z.push(n),i},$=({deps:e,element:t,render:n,renderItem:r},i)=>X({deps:e,render:n,renderItem:r},e,n({element:t,renderItem:r})(...e.map(o)),i);return{tags:Y(),tagsNS:Y,state:V,bind:$,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t)=>{let i=H(n(e,t));return i._bauKey=r(e),i};return i.key=r,$({deps:[e],render:({renderItem:e})=>n=>{for(let[r,i]of C(n).entries())t.appendChild(e(i,r));return t},renderItem:i})},derive:ne,stateSet:v}}var g=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},_=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},v=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function y(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=v(i,a),s=g(o);return!n.getElementById(s)&&_(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var b=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],x=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],S=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],C=e=>`var(--color-${e})`,w=e=>`var(--color-${e}-lightest)`,T=()=>b.map(([e])=>`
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
  `}function N(e){let t=h(),n=y({target:window.document.getElementById(`bau-css`)});return M(n),{bau:t,...n,tr:e=>e,window,...e}}var P=[`days`,`hours`,`minutes`,`seconds`];function F(e){let{bau:t,css:n,keyframes:r}=e,{body:i,h1:a,div:o,small:s,img:c,a:l,footer:u,li:d,ul:f,main:p}=t.tags;return()=>{let e=P.reduce((e,n)=>(e[n]={current:t.state(`00`),old:t.state(`00`)},e),{});function m(){let t=new Date,n=new Date(t.getFullYear()+1,0,1).getTime()-t.getTime(),{days:r,hours:i,minutes:a,seconds:o}=e;r.old.val=r.current.val,r.current.val=`${Math.floor(n/1e3/60/60/24)}`,i.old.val=i.current.val,i.current.val=`${Math.floor(n/1e3/60/60)%24}`.padStart(2,`0`),a.old.val=a.current.val,a.current.val=`${Math.floor(n/1e3/60)%60}`.padStart(2,`0`),o.old.val=o.current.val,o.current.val=`${Math.floor(n/1e3)%60}`.padStart(2,`0`)}m(),setInterval(m,1e3);let h=r`
      0% {
        transform: rotateX(0deg);
      }
      100% {
        transform: rotateX(90deg);
      }
    `,g=r`
      0% ,
      50% {
        transform: rotateX(90deg);
      }
      100% {
        transform: rotateX(0deg);
      }
    `,_=({current:e,old:t})=>o({class:n`
            --radius: 10px;
            --duration: 0.5s;
            --box-shadow: 0.5px 7px #191924;
            position: relative;

            border-radius: var(--radius);
            perspective: 500px;
            color: var(--soft-red);
            width: 6rem;
            font-size: 50px;

            @media (max-width: 500px) {
              width: 5rem;
              font-size: 40px;
            }

            .top,
            .top:before,
            .bottom,
            .bottom:before {
              font-weight: 700;
              border-bottom: 1px solid rgba(0, 0, 0, 0.1);
              width: 100%;
              left: 0%;
              text-align: center;
            }

            .top {
              position: relative;
              overflow: hidden;
              border-radius: var(--radius) var(--radius) 0 0;
              z-index: 1;
              background-color: var(--card-background-color);
              filter: brightness(70%);
              height: 50%;
              &:before {
                z-index: 1;
                position: absolute;
                height: 100%;
                content: attr(data-value);
                background-color: var(--card-background-color);
                border-top: 1px solid rgba(0, 0, 0, 0.4);
                box-shadow: var(--box-shadow);
              }
            }

            .bottom {
              overflow: hidden;
              z-index: 0;
              position: absolute;
              top: 0%;
              background-color: var(--card-background-color);
              border-radius: var(--radius);
              box-shadow: var(--box-shadow);

              &:before {
                z-index: 1;
                position: absolute;
                content: attr(data-value);
                background-color: var(--card-background-color);
                box-shadow: var(--box-shadow);
              }
            }

            &.animate .top:before {
              animation: ${h} var(--duration);
              transform-origin: bottom;
              transform-style: preserve-3d;
              animation-fill-mode: both;
            }
            &.animate .bottom:before {
              animation: ${g} var(--duration);
              transform-origin: center;
              transform-style: preserve-3d;
              animation-fill-mode: both;
            }
          `},o({class:`top`,"data-value":t},e),o({class:`bottom`,"data-value":e},t)),v=P.map(n=>{let r=_(e[n]);return t.derive(()=>{e[n].current.val,r.classList.remove(`animate`),r.offsetHeight,r.classList.add(`animate`)}),r}),y=()=>o({class:`countdown`},P.map((e,t)=>o({class:`time`},v[t],s(e)))),b=n`
      background-image: url("./assets/images/bg-stars.svg");
      background-color: var(--very-dark-black-blue);
      color: white;
      height: 100vh;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      align-items: center;
      justify-content: space-between;
      & main {
        flex-grow: 1;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        gap: 5rem;
      }
      & h1 {
        font-size: 1.5rem;
        text-transform: uppercase;
        letter-spacing: 0.3rem;
        text-align: center;
      }
      .countdown {
        display: flex;
        .time {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 1.5rem;
          margin: 1rem;
          @media (max-width: 500px) {
            gap: 0.5rem;
            margin: 0.5rem;
          }
          & small {
            color: var(--grayish-blue);
            text-transform: uppercase;
            font-weight: 700;
            letter-spacing: 0.25rem;
            @media (max-width: 500px) {
              font-size: 0.6rem;
            }
          }
        }
      }
    `;return i({class:b},p(a(`We're launching soon`),y()),u({class:n`
            background-image: url("./assets/images/pattern-hills.svg");
            width: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 10rem;
            > ul {
              list-style: none;
              display: inline-flex;
              gap: 1.5rem;
              > li {
                /** https://angel-rs.github.io/css-color-filter-generator/ */
                &:hover {
                  filter: brightness(0) saturate(100%) invert(56%) sepia(64%)
                    saturate(1729%) hue-rotate(307deg) brightness(95%)
                    contrast(108%);
                }
              }
            }
          `},f([{name:`facebook`,href:`https://facebook.com`},{name:`instagram`,href:`https://instagram.com`},{name:`pinterest`,href:`https://pinterest.com`}].map(({name:e,href:t})=>d(l({href:t},c({src:`./assets/images/icon-${e}.svg`,alt:e})))))))}}var I=F(N());document.getElementsByTagName(`body`)[0].replaceWith(I());