(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=r=>{if(typeof r!=`object`||!r||e(r))return!1;let i=n(r);return(i===Object.prototype||i===null)&&typeof r[Symbol.toStringTag]!=`string`||t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({});function h(t){let h=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_}=h,v=new Set,y=[],b,x=e=>_.createElement(e),S=e=>h.requestAnimationFrame(e),C=t=>e(t)?t:[],w=(e,t,n)=>{let r=b;b=t;try{return e(n)}catch(e){return g({error:e}),n}finally{b=r}},T=0,E=!1,D=t=>{let{element:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.detachedAt=-1,!0):t.detachedAt!==-1&&(t.detachedAt??=T,t.detachedAt==T&&(E=!0))},O=new Set,k=!1,A=()=>{k||(k=!0,S(()=>h.setTimeout(j)))},j=()=>{k=!1,T++,E=!1,v.forEach(e=>{let{bindings:t}=e,n=0;for(let e of t)D(e)&&(t[n++]=e);t.length=n,!n&&!e.computed&&v.delete(e)}),E&&(k=!0,h.setTimeout(j,100))},M=0,N=!1,P=(e,t)=>{!y.length&&(N?S(F):queueMicrotask(F)),y.push([e,t,++M]);for(let t of e.listeners)t.state.dirty=!0},F=()=>{let e=0,t=y.length;do{for(let n of new Set(y.slice(e,t).flatMap(([e])=>e.listeners)))W(n.computed,n.state);e=t,t=y.length}while(e<t);let n=y;y=[];let r=O;O=new Set,N=!0;let i=new Map;for(let[e,t,r]of n)for(let n of e.bindings)r<=n.since||(n.renderItem?(i.has(n)||i.set(n,{state:e,ops:[]}),i.get(n).ops.push(t)):i.set(n,t));let a=(e,t)=>{e.op=t;try{ee(e)}catch(e){g({error:e})}};for(let[e,t]of i){if(!e.renderItem){a(e,t);continue}let{state:n,ops:i}=t;i=i.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),i.every(e=>e[0]==`setItem`&&e[4].length>1)?a(e,[`setItems`,void 0,i]):!r.size&&i.every(e=>e[0]==`setItem`&&e[4].length==1)&&C(n.rawVal).length==e.element.children.length?a(e,[`setIndexes`,void 0,i,n.rawVal]):i.length==1&&f.includes(i[0][0])?a(e,i[0]):a(e,[`assign`,C(n.rawVal),r])}N=!1,A()},I=(e,t)=>{c(t)&&e.dep!==t&&!e.depSet?.has(t)&&(e.dep===void 0?e.dep=t:(e.depSet??=new Set).add(t),v.add(t),t.bindings.push(e))},L=e=>{let t=b;b=e.tracker??={g:{add:t=>I(e,t)}};try{return e.renderInferred({element:e.element})}finally{b=t}},ee=e=>{let{deps:t,element:n,renderInferred:r,render:i,renderItem:a,isAttribute:c,op:l=[]}=e,[u,d,f,p]=l;if(u&&a)te(n,f,(...e)=>H(a(...e)),d,p,a.key)[u]?.call();else{let l=r?L(e):i({element:n,renderItem:a})(...t.map(o));if(l!==n&&!c){let t=s(e.element=H(l)),r=s(n);if(r.length==1)r[0].replaceWith(...t);else{let e=new Set(t);r[0].before(...t);for(let t of r)e.has(t)||t.remove()}}}},R=(e,t,n=[],r)=>({get(i,o,s){if(b?.g?.add(e),o===`_bauRaw`)return i;if(o===`_bauPath`)return n;let u=i[o],f=u?._bauPath;if(f?!n.length&&f[0]!==o:!c(u)&&a(u)){let a=l(u);i[o]=new Proxy(a,R(e,t,[...n,o],r??a))}else if(d.includes(o)&&Array.isArray(i)){let r=i[o];return(...a)=>{let s=r.apply(i,a);return P(e,[o,s,a,t,n]),s}}return Reflect.get(i,o,s)},set(i,a,o,s){let c=Reflect.set(i,a,o,s),u=[...n,a],d=l(t);if(r&&l(d[u[0]])!==r){let t=d.findIndex?.(e=>l(e)===r);if(!(t>=0))return P(e),c;u[0]=``+t}let f=d;for(let e of u.slice(0,-1))O.add(f=l(f[e]));return P(e,[`setItem`,c,{prop:a,value:o},t,u]),c}}),z=(e,t)=>new Proxy(t,R(e,t)),te=(e,t,n,r,i,a)=>{let o=(e,t,r)=>e.bauUpdate?e.bauUpdate(e,t):e.replaceWith(n(t,r)),s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n);return{assign:()=>{if(!r.length)return e.textContent=``;let i=[...e.children],o=new Map;i.forEach((e,t)=>{let n=e._bauKey;o.has(n)?o.get(n).push(t):o.set(n,[t])});let c=[],d=t,f=[],p=Array.from(r,(e,t)=>{let r=a(e),s=o.get(r)?.shift();return s!=null&&d.has(l(e))&&(i[s].bauUpdate?i[s].bauUpdate(i[s],e):s=void 0),s==null?(f[t]=-1,n(e,t)):(c[s]=!0,f[t]=s,i[s])});if(f.every(e=>e<0))return e.textContent=``,e.append(...p);i.forEach((e,t)=>c[t]||e.remove());let m=u(f);for(let e=p.length-1,t=null;e>=0;t=p[e--])m[e]||s(p[e],t)},setIndexes:()=>{let r=[...new Set(t.map(e=>+e[4][0]))].sort((e,t)=>e-t),o=r.map(t=>e.children[t]),c=new Map(o.map(e=>[e._bauKey,e])),l=new Set(o),u=o.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});r.forEach((e,t)=>{let r=a(i[e]),o=c.get(r);c.delete(r),l.delete(o),s(o??n(i[e],e),u[t])});for(let e of l)e.remove()},setItems:()=>{let n=new Map;for(let[,,,e,[r]]of t)n.set(+r,e[r]);let r=[...n.keys()].sort((e,t)=>e-t),i=e.firstElementChild,a=0;for(let e of r){for(;i&&a<e;a++)i=i.nextElementSibling;if(!i)break;let t=i.nextElementSibling;o(i,n.get(e),e),i=t,a++}},push:()=>{for(let r=0;r<t.length;r++)e.appendChild(n(t[r],i.length-t.length+r))},unshift:()=>e.prepend(...t.map((e,t)=>n(e,t))),pop:()=>e.lastChild?.remove(),shift:()=>e.firstChild?.remove(),splice:()=>{let{length:i}=e.children,[a,,...o]=t;a=a<0?Math.max(i+a,0):Math.min(a,i);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let t=o.map((e,t)=>n(e,a+t));c?c.before(...t):e.append(...t)}}}};class B{constructor(e,t){this.name=t?.name,this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=void 0,this.bindings=[],this.listeners=[],this.dirty=!1,this.computed=void 0}get val(){return b?.g?.add(this),this.computed&&this.dirty&&W(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?z(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;b?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=z(this,e),P(this,[`assign`,e])):e!==t&&(this.valProxy=e,this.bindings.length+this.listeners.length&&P(this))}}B.prototype.__isState=!0;let V=(e,t)=>new B(e,t),H=t=>{if(t==null||t===!1){let e=x(`span`);return e.style.display=`none`,e}if(t.nodeType)return t;if(e(t)){let e=[];return U(e,t),e}return _.createTextNode(t)},U=(t,n)=>{for(let r of n)e(r)?U(t,r):t.push(H(r))},W=(e,t)=>{let n={g:new Set,s:new Set};t.val=w(e,n,t.rawVal);let r={computed:e,state:t};for(let e of n.g)e===t||n.s.has(e)||e.listeners.some(e=>e.state===t)||e.listeners.push(r);t.dirty=!1},ne=(e,t)=>{let n=V(void 0,t);return n.computed=e,W(e,n),n},re=()=>e=>e,G=(t,n,r=0)=>{for(let a=r;a<n.length;a++){let r=n[a];if(e(r))G(t,r);else if(r!=null){let n=c(r)?$({deps:[r],render:re}):i(r)?Q(r):H(r);e(n)?t.append(...n):t.appendChild(n)}}},ie={},K=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??K(n(e),t)),ae=(e,t,r)=>{let i=ie[e]??={};return i[t]??=K(n(r),t)?.set??0},q=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,oe=(e,t,n,r,i)=>{let a=!1,o=r?n=>n!==void 0&&(e[t]=n):n=>{n=q(n),n==null?a&&e.removeAttribute(t):a&&e.getAttribute(t)===``+n||e.setAttribute(t,n),a=!0};i==1?$({deps:[n],render:()=>()=>(o(n.val),e)},!0):i==2?Q(()=>(o(n({element:e})),e),!0):$({deps:n.deps,render:()=>(...t)=>(o(n.renderProp({element:e})(...t)),e)},!0)},J=(e,t,n=1)=>S(()=>e.isConnected?t():n&&J(e,t,n-1)),se=(e,t)=>new h.MutationObserver((n,r)=>{n.some(t=>[...t.removedNodes].some(t=>t.contains(e)))&&(r.disconnect(),t?.({element:e}))}).observe(e.ownerDocument,{childList:!0,subtree:!0}),ce=(e,t)=>new h.MutationObserver((n,r)=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),Y=e=>new Proxy(function(t,...n){let a=!c(n[0])&&r(n[0]),o=a?n[0]:m,s=e?_.createElementNS(e,t):x(t),l=!1;for(let e in o){if(!Object.hasOwn(o,e))continue;let n=o[e];if(e==`bauUpdate`&&(s[e]=n),n==null||p.includes(e))continue;l||=e.length==9&&e.toLowerCase()==`autofocus`;let r=ae(t,e,s),a=c(n)?1:i(n)&&(!e.startsWith(`on`)||n.isDerived)?2:n.renderProp?3:0;a?oe(s,e,n,r,a):r?s[e]=n:s.setAttribute(e,q(n))}return o.bauChildMutated&&ce(s,o.bauChildMutated),G(s,n,+!!a),l&&s.autofocus&&s.focus&&J(s,()=>s.focus()),o.bauCreated?.({element:s}),(o.bauMounted||o.bauUnmounted)&&J(s,()=>{se(s,o.bauUnmounted),o.bauMounted?.({element:s})}),s},{get:(e,t)=>e.bind(void 0,t)}),X=(e,t,n,r)=>{e.since=M,e.element=H(n),e.isAttribute=r;for(let n of t)I(e,n);return e.element},Z=[],Q=(e,t)=>{let n=Z.pop()??{g:new Set},r=w(e,n,{}),i=X({renderInferred:e},n.g,r,t);return n.g.clear(),Z.push(n),i},$=({deps:e,element:t,render:n,renderItem:r},i)=>X({deps:e,render:n,renderItem:r},e,n({element:t,renderItem:r})(...e.map(o)),i);return{tags:Y(),tagsNS:Y,state:V,bind:$,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t)=>{let i=H(n(e,t));return i._bauKey=r(e),i};return i.key=r,$({deps:[e],render:({renderItem:e})=>n=>{for(let[r,i]of C(n).entries())t.appendChild(e(i,r));return t},renderItem:i})},derive:ne,stateSet:v}}var g=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},_=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},v=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function y(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=v(i,a),s=g(o);return!n.getElementById(s)&&_(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var b=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],x=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],S=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],C=e=>`var(--color-${e})`,w=e=>`var(--color-${e}-lightest)`,T=()=>b.map(([e])=>`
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
  `}function N(e){let t=h(),n=y({target:window.document.getElementById(`bau-css`)});return M(n),{bau:t,...n,tr:e=>e,window,...e}}var P=[{id:1,company:`Photosnap`,logo:`./assets/images/photosnap.svg`,new:!0,featured:!0,position:`Senior Frontend Developer`,role:`Frontend`,level:`Senior`,postedAt:`1d ago`,contract:`Full Time`,location:`USA Only`,languages:[`HTML`,`CSS`,`JavaScript`],tools:[]},{id:2,company:`Manage`,logo:`./assets/images/manage.svg`,new:!0,featured:!0,position:`Fullstack Developer`,role:`Fullstack`,level:`Midweight`,postedAt:`1d ago`,contract:`Part Time`,location:`Remote`,languages:[`Python`],tools:[`React`]},{id:3,company:`Account`,logo:`./assets/images/account.svg`,new:!0,featured:!1,position:`Junior Frontend Developer`,role:`Frontend`,level:`Junior`,postedAt:`2d ago`,contract:`Part Time`,location:`USA Only`,languages:[`JavaScript`],tools:[`React`,`Sass`]},{id:4,company:`MyHome`,logo:`./assets/images/myhome.svg`,new:!1,featured:!1,position:`Junior Frontend Developer`,role:`Frontend`,level:`Junior`,postedAt:`5d ago`,contract:`Contract`,location:`USA Only`,languages:[`CSS`,`JavaScript`],tools:[]},{id:5,company:`Loop Studios`,logo:`./assets/images/loop-studios.svg`,new:!1,featured:!1,position:`Software Engineer`,role:`FullStack`,level:`Midweight`,postedAt:`1w ago`,contract:`Full Time`,location:`Worldwide`,languages:[`JavaScript`],tools:[`Ruby`,`Sass`]},{id:6,company:`FaceIt`,logo:`./assets/images/faceit.svg`,new:!1,featured:!1,position:`Junior Backend Developer`,role:`Backend`,level:`Junior`,postedAt:`2w ago`,contract:`Full Time`,location:`UK Only`,languages:[`Ruby`],tools:[`RoR`]},{id:7,company:`Shortly`,logo:`./assets/images/shortly.svg`,new:!1,featured:!1,position:`Junior Developer`,role:`Frontend`,level:`Junior`,postedAt:`2w ago`,contract:`Full Time`,location:`Worldwide`,languages:[`HTML`,`JavaScript`],tools:[`Sass`]},{id:8,company:`Insure`,logo:`./assets/images/insure.svg`,new:!1,featured:!1,position:`Junior Frontend Developer`,role:`Frontend`,level:`Junior`,postedAt:`2w ago`,contract:`Full Time`,location:`USA Only`,languages:[`JavaScript`],tools:[`Vue`,`Sass`]},{id:9,company:`Eyecam Co.`,logo:`./assets/images/eyecam-co.svg`,new:!1,featured:!1,position:`Full Stack Engineer`,role:`Fullstack`,level:`Midweight`,postedAt:`3w ago`,contract:`Full Time`,location:`Worldwide`,languages:[`JavaScript`,`Python`],tools:[`Django`]},{id:10,company:`The Air Filter Company`,logo:`./assets/images/the-air-filter-company.svg`,new:!1,featured:!1,position:`Front-end Dev`,role:`Frontend`,level:`Junior`,postedAt:`1mo ago`,contract:`Part Time`,location:`Worldwide`,languages:[`JavaScript`],tools:[`React`,`Sass`]}];function F(e){let{bau:t,css:n}=e,{form:r,ul:i,li:a,img:o,strong:s,span:c,p:l,div:u,section:d,button:f}=t.tags,p=n`
    padding: 1rem;
    max-width: 1000px;
    margin: auto;

    > ul.job-list {
      list-style: none;
      padding: 0;
      margin: 0;

      > li {
        display: flex;
        box-shadow: var(--shadow);
        flex-direction: row;
        background-color: white;
        border-radius: 0.3rem;
        margin-block: 1rem;
        &.featured::before {
          content: "";
          width: 5px;
          background-color: var(--color-primary);
        }
        margin-block: 2.5rem;
        .container {
          flex-grow: 1;
          padding: 1rem;
          display: flex;
          justify-content: flex-start;
          flex-wrap: wrap;
          align-items: center;
          gap: 1rem;
          position: relative;

          @media (max-width: 600px) {
            padding-top: 2.5rem;
            img {
              top: -25px;
              position: absolute;
              width: 50px;
              height: 50px;
            }
          }

          .company {
            color: var(--color-primary);
          }
          .badge {
            display: inline-flex;
            align-items: center;
            font-weight: 700;
            border-radius: 0.8rem;
            color: var(--font-color-primary);
            padding-inline: 0.5rem;
            padding-block: 0.3rem 0.1rem;
            font-size: 0.7rem;
            text-transform: uppercase;
          }
          .badge-new {
            background-color: var(--color-primary);
          }
          .badge-featured {
            background-color: black;
          }
        }
      }
    }
    @media (max-width: 600px) {
    }
  `,m=t.state([]),h=t.derive(()=>m.val.length>0),g=e=>()=>{m.val.findIndex(t=>t===e)==-1&&m.val.push(e)},_=()=>m.val=[],v=e=>()=>{let t=m.val.findIndex(t=>t===e);t>=0&&m.val.splice(t,1)},y=t.state(P),b=t.derive(()=>m.val.length>0?y.val.filter(e=>m.val.every(t=>[...e.tools,...e.languages].includes(t))):y.val),x=()=>f({class:n`
          background: none;
          border: none;
          color: var(--color-primary);
          cursor: pointer;
          font-size: 0.9rem;
          &:hover {
            text-decoration: underline;
            font-weight: bold;
          }
        `,type:`button`,onclick:_},`Clear`),S=()=>()=>d({style:()=>`visibility:${h.val?`visible`:`hidden`}`,class:n`
          margin-top: -50px;
          min-height: 70px;
          background-color: white;
          padding: 1rem;
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: space-between;
          > ul {
            list-style: none;
            display: inline-flex;
            flex-wrap: wrap;
            gap: 1rem;
            > li {
              font-weight: bold;
              display: inline-flex;
              align-items: center;
              color: var(--color-primary);
              background-color: var(--background-color);
              border-radius: 0.4rem;
              overflow: hidden;
              & span {
                padding-inline: 0.7rem;
              }
              & button {
                padding-block: 0.6rem;
                background: none;
                border: none;
                background-color: var(--color-primary);
                transition: all 0.3s;
                & span {
                  filter: brightness(0) saturate(100%) invert(95%) sepia(0%)
                    saturate(18%) hue-rotate(328deg) brightness(104%)
                    contrast(107%);
                }
                cursor: pointer;
                &:hover {
                  background-color: black;
                }
              }
            }
          }
        `},t.loop(m,i(),e=>a(c(e),f({type:`button`,onclick:v(e)},c(`❌`)))),x()),C=e=>i({class:n`
          flex-grow: 1;
          list-style: none;
          display: inline-flex;
          justify-content: flex-end;
          flex-wrap: wrap;
          @media (max-width: 600px) {
            justify-content: flex-start;
            border-top: 1px solid var(--color-emphasis-300);
            padding-top: 1rem;
          }
          align-items: center;
          gap: 1rem;
          > li {
            & button {
              border-radius: 0.5rem;
              padding-inline: 0.7rem;
              padding-block: 0.4rem;
              font-weight: bold;
              cursor: pointer;
              border: none;
              background-color: var(--background-color);
              color: var(--color-primary);
              transition: all 0.3s;
              &:hover {
                background-color: var(--color-primary);
                color: var(--font-color-primary);
              }
            }
          }
        `},[...e.tools,...e.languages].map(e=>a(f({type:`button`,onclick:g(e)},e)))),w=e=>e.new?c({class:[`badge`,`badge-new`]},`New!`):``,T=e=>e.featured?c({class:[`badge`,`badge-featured`]},`Featured`):``,E=e=>a({id:e.id,class:e.featured?`featured`:``},u({class:`container`},o({src:e.logo,alt:``,width:88,height:88}),u({class:n`
              display: grid;
              gap: 0.7rem;
            `},u({class:n`
                display: inline-flex;
                gap: 0.7rem;
                align-items: center;
              `},c({class:`company`},e.company),w(e),T(e)),l(s(e.position)),l({class:n`
                color: var(--font-color-secondary);
              `},[e.postedAt,e.contract,e.location].join(` • `))),C(e)));return()=>r({class:p},S(),t.loop(b,i({class:`job-list`}),E))}function I(e){let{bau:t,css:n}=e,{header:r}=t.tags,i=n`
    height: 156px;
    background: url("./assets/images/bg-header-desktop.svg");
    background-color: var(--color-primary);
  `;return function(){return r({class:i})}}var L=(e=>{let{bau:t}=e,{main:n,div:r}=t.tags,i=I(e),a=F(e);return function(){return r(i(),n(a()))}})(N());document.getElementById(`app`)?.replaceChildren(L());