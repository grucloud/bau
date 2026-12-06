(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=r=>{if(typeof r!=`object`||!r||e(r))return!1;let i=n(r);return(i===Object.prototype||i===null)&&typeof r[Symbol.toStringTag]!=`string`||t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({});function h(t){let h=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_}=h,v=new Set,y=[],b,x=e=>_.createElement(e),S=e=>h.requestAnimationFrame(e),C=t=>e(t)?t:[],w=(e,t,n)=>{let r=b;b=t;try{return e(n)}catch(e){return g({error:e}),n}finally{b=r}},T=0,E=!1,D=t=>{let{element:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.detachedAt=-1,!0):t.detachedAt!==-1&&(t.detachedAt??=T,t.detachedAt==T&&(E=!0))},O=new Set,k=!1,ee=()=>{k||(k=!0,S(()=>h.setTimeout(te)))},te=()=>{k=!1,T++,E=!1,v.forEach(e=>{let{bindings:t}=e,n=0;for(let e of t)D(e)&&(t[n++]=e);t.length=n,!n&&!e.computed&&v.delete(e)}),E&&(k=!0,h.setTimeout(te,100))},ne=0,A=!1,j=(e,t)=>{!y.length&&(A?S(re):queueMicrotask(re)),y.push([e,t,++ne]);for(let t of e.listeners)t.state.dirty=!0},re=()=>{let e=0,t=y.length;do{for(let n of new Set(y.slice(e,t).flatMap(([e])=>e.listeners)))R(n.computed,n.state);e=t,t=y.length}while(e<t);let n=y;y=[];let r=O;O=new Set,A=!0;let i=new Map;for(let[e,t,r]of n)for(let n of e.bindings)r<=n.since||(n.renderItem?(i.has(n)||i.set(n,{state:e,ops:[]}),i.get(n).ops.push(t)):i.set(n,t));let a=(e,t)=>{e.op=t;try{P(e)}catch(e){g({error:e})}};for(let[e,t]of i){if(!e.renderItem){a(e,t);continue}let{state:n,ops:i}=t;i=i.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),i.every(e=>e[0]==`setItem`&&e[4].length>1)?a(e,[`setItems`,void 0,i]):!r.size&&i.every(e=>e[0]==`setItem`&&e[4].length==1)&&C(n.rawVal).length==e.element.children.length?a(e,[`setIndexes`,void 0,i,n.rawVal]):i.length==1&&f.includes(i[0][0])?a(e,i[0]):a(e,[`assign`,C(n.rawVal),r])}A=!1,ee()},M=(e,t)=>{c(t)&&e.dep!==t&&!e.depSet?.has(t)&&(e.dep===void 0?e.dep=t:(e.depSet??=new Set).add(t),v.add(t),t.bindings.push(e))},N=e=>{let t=b;b=e.tracker??={g:{add:t=>M(e,t)}};try{return e.renderInferred({element:e.element})}finally{b=t}},P=e=>{let{deps:t,element:n,renderInferred:r,render:i,renderItem:a,isAttribute:c,op:l=[]}=e,[u,d,f,p]=l;if(u&&a)ie(n,f,(...e)=>L(a(...e)),d,p,a.key)[u]?.call();else{let l=r?N(e):i({element:n,renderItem:a})(...t.map(o));if(l!==n&&!c){let t=s(e.element=L(l)),r=s(n);if(r.length==1)r[0].replaceWith(...t);else{let e=new Set(t);r[0].before(...t);for(let t of r)e.has(t)||t.remove()}}}},F=(e,t,n=[],r)=>({get(i,o,s){if(b?.g?.add(e),o===`_bauRaw`)return i;if(o===`_bauPath`)return n;let u=i[o],f=u?._bauPath;if(f?!n.length&&f[0]!==o:!c(u)&&a(u)){let a=l(u);i[o]=new Proxy(a,F(e,t,[...n,o],r??a))}else if(d.includes(o)&&Array.isArray(i)){let r=i[o];return(...a)=>{let s=r.apply(i,a);return j(e,[o,s,a,t,n]),s}}return Reflect.get(i,o,s)},set(i,a,o,s){let c=Reflect.set(i,a,o,s),u=[...n,a],d=l(t);if(r&&l(d[u[0]])!==r){let t=d.findIndex?.(e=>l(e)===r);if(!(t>=0))return j(e),c;u[0]=``+t}let f=d;for(let e of u.slice(0,-1))O.add(f=l(f[e]));return j(e,[`setItem`,c,{prop:a,value:o},t,u]),c}}),I=(e,t)=>new Proxy(t,F(e,t)),ie=(e,t,n,r,i,a)=>{let o=(e,t,r)=>e.bauUpdate?e.bauUpdate(e,t):e.replaceWith(n(t,r)),s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n);return{assign:()=>{if(!r.length)return e.textContent=``;let i=[...e.children],o=new Map;i.forEach((e,t)=>{let n=e._bauKey;o.has(n)?o.get(n).push(t):o.set(n,[t])});let c=[],d=t,f=[],p=Array.from(r,(e,t)=>{let r=a(e),s=o.get(r)?.shift();return s!=null&&d.has(l(e))&&(i[s].bauUpdate?i[s].bauUpdate(i[s],e):s=void 0),s==null?(f[t]=-1,n(e,t)):(c[s]=!0,f[t]=s,i[s])});if(f.every(e=>e<0))return e.textContent=``,e.append(...p);i.forEach((e,t)=>c[t]||e.remove());let m=u(f);for(let e=p.length-1,t=null;e>=0;t=p[e--])m[e]||s(p[e],t)},setIndexes:()=>{let r=[...new Set(t.map(e=>+e[4][0]))].sort((e,t)=>e-t),o=r.map(t=>e.children[t]),c=new Map(o.map(e=>[e._bauKey,e])),l=new Set(o),u=o.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});r.forEach((e,t)=>{let r=a(i[e]),o=c.get(r);c.delete(r),l.delete(o),s(o??n(i[e],e),u[t])});for(let e of l)e.remove()},setItems:()=>{let n=new Map;for(let[,,,e,[r]]of t)n.set(+r,e[r]);let r=[...n.keys()].sort((e,t)=>e-t),i=e.firstElementChild,a=0;for(let e of r){for(;i&&a<e;a++)i=i.nextElementSibling;if(!i)break;let t=i.nextElementSibling;o(i,n.get(e),e),i=t,a++}},push:()=>{for(let r=0;r<t.length;r++)e.appendChild(n(t[r],i.length-t.length+r))},unshift:()=>e.prepend(...t.map((e,t)=>n(e,t))),pop:()=>e.lastChild?.remove(),shift:()=>e.firstChild?.remove(),splice:()=>{let{length:i}=e.children,[a,,...o]=t;a=a<0?Math.max(i+a,0):Math.min(a,i);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let t=o.map((e,t)=>n(e,a+t));c?c.before(...t):e.append(...t)}}}};class ae{constructor(e,t){this.name=t?.name,this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=void 0,this.bindings=[],this.listeners=[],this.dirty=!1,this.computed=void 0}get val(){return b?.g?.add(this),this.computed&&this.dirty&&R(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?I(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;b?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=I(this,e),j(this,[`assign`,e])):e!==t&&(this.valProxy=e,this.bindings.length+this.listeners.length&&j(this))}}ae.prototype.__isState=!0;let oe=(e,t)=>new ae(e,t),L=t=>{if(t==null||t===!1){let e=x(`span`);return e.style.display=`none`,e}if(t.nodeType)return t;if(e(t)){let e=[];return se(e,t),e}return _.createTextNode(t)},se=(t,n)=>{for(let r of n)e(r)?se(t,r):t.push(L(r))},R=(e,t)=>{let n={g:new Set,s:new Set};t.val=w(e,n,t.rawVal);let r={computed:e,state:t};for(let e of n.g)e===t||n.s.has(e)||e.listeners.some(e=>e.state===t)||e.listeners.push(r);t.dirty=!1},z=(e,t)=>{let n=oe(void 0,t);return n.computed=e,R(e,n),n},B=()=>e=>e,ce=(t,n,r=0)=>{for(let a=r;a<n.length;a++){let r=n[a];if(e(r))ce(t,r);else if(r!=null){let n=c(r)?Q({deps:[r],render:B}):i(r)?Z(r):L(r);e(n)?t.append(...n):t.appendChild(n)}}},V={},H=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??H(n(e),t)),U=(e,t,r)=>{let i=V[e]??={};return i[t]??=H(n(r),t)?.set??0},W=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,G=(e,t,n,r,i)=>{let a=!1,o=r?n=>n!==void 0&&(e[t]=n):n=>{n=W(n),n==null?a&&e.removeAttribute(t):a&&e.getAttribute(t)===``+n||e.setAttribute(t,n),a=!0};i==1?Q({deps:[n],render:()=>()=>(o(n.val),e)},!0):i==2?Z(()=>(o(n({element:e})),e),!0):Q({deps:n.deps,render:()=>(...t)=>(o(n.renderProp({element:e})(...t)),e)},!0)},K=(e,t,n=1)=>S(()=>e.isConnected?t():n&&K(e,t,n-1)),le=(e,t)=>new h.MutationObserver((n,r)=>{n.some(t=>[...t.removedNodes].some(t=>t.contains(e)))&&(r.disconnect(),t?.({element:e}))}).observe(e.ownerDocument,{childList:!0,subtree:!0}),q=(e,t)=>new h.MutationObserver((n,r)=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),J=e=>new Proxy(function(t,...n){let a=!c(n[0])&&r(n[0]),o=a?n[0]:m,s=e?_.createElementNS(e,t):x(t),l=!1;for(let e in o){if(!Object.hasOwn(o,e))continue;let n=o[e];if(e==`bauUpdate`&&(s[e]=n),n==null||p.includes(e))continue;l||=e.length==9&&e.toLowerCase()==`autofocus`;let r=U(t,e,s),a=c(n)?1:i(n)&&(!e.startsWith(`on`)||n.isDerived)?2:n.renderProp?3:0;a?G(s,e,n,r,a):r?s[e]=n:s.setAttribute(e,W(n))}return o.bauChildMutated&&q(s,o.bauChildMutated),ce(s,n,+!!a),l&&s.autofocus&&s.focus&&K(s,()=>s.focus()),o.bauCreated?.({element:s}),(o.bauMounted||o.bauUnmounted)&&K(s,()=>{le(s,o.bauUnmounted),o.bauMounted?.({element:s})}),s},{get:(e,t)=>e.bind(void 0,t)}),Y=(e,t,n,r)=>{e.since=ne,e.element=L(n),e.isAttribute=r;for(let n of t)M(e,n);return e.element},X=[],Z=(e,t)=>{let n=X.pop()??{g:new Set},r=w(e,n,{}),i=Y({renderInferred:e},n.g,r,t);return n.g.clear(),X.push(n),i},Q=({deps:e,element:t,render:n,renderItem:r},i)=>Y({deps:e,render:n,renderItem:r},e,n({element:t,renderItem:r})(...e.map(o)),i);return{tags:J(),tagsNS:J,state:oe,bind:Q,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t)=>{let i=L(n(e,t));return i._bauKey=r(e),i};return i.key=r,Q({deps:[e],render:({renderItem:e})=>n=>{for(let[r,i]of C(n).entries())t.appendChild(e(i,r));return t},renderItem:i})},derive:z,stateSet:v}}var g=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},_=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},v=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function y(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=v(i,a),s=g(o);return!n.getElementById(s)&&_(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var b=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],x=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],S=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],C=e=>`var(--color-${e})`,w=e=>`var(--color-${e}-lightest)`,T=()=>b.map(([e])=>`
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
`),ee=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),te=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...x.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...S.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function ne({createGlobalStyles:e},{colorPalette:t=b}={}){e`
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
      ${t.map(([e,t])=>te([e,t])).join(`
`)}
      ${k()}
      ${ee({})}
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
      --brightness-hover-reverse: 70% ${ee({dark:!0})};
    }
  `}function A(e){let t=h(),n=y({target:window.document.getElementById(`bau-css`)});return ne(n),{bau:t,...n,tr:e=>e,window,...e}}var j=[`first`,`second`,`third`];function re(e){let{bau:t,css:n,window:r}=e,{section:i,span:a,input:o,div:s,label:c}=t.tags,l=n`
    display: flex;
    align-items: flex-end;
    gap: 0.4rem;

    > span {
      font-size: 0.6rem;
      text-transform: uppercase;
      letter-spacing: 0.1rem;
    }

    & label {
      font-size: 0.6rem;
      cursor: pointer;
    }

    & input {
      cursor: pointer;
      appearance: none;
      width: 1.2rem;
      height: 1.2rem;
    }

    .label-container {
      display: flex;
      justify-content: space-around;
    }
    .input-container {
      display: flex;
      position: relative;
      margin-inline: 0.2rem;
      background: var(--secondary-background-color);
      border-radius: 1rem;
      &::before {
        position: absolute;
        content: "";
        left: 5%;
        top: 50%;
        transform: translateY(-50%);
        height: 0.6rem;
        width: 0.6rem;
        border-radius: 50%;
        background-color: var(--ternary-background-color);
        transition: all 0.5s;
      }
      &:has(input[id="second"]:checked) {
        &::before {
          left: 50%;
          transform: translate(-50%, -50%);
        }
      }
      &:has(input[id="third"]:checked) {
        &::before {
          left: 95%;
          transform: translate(-100%, -50%);
        }
      }
    }
  `,u=e=>{r.document.documentElement.setAttribute(`data-theme`,e.target.id)};return()=>i({class:l,onclick:u},a(`Theme`),s(s({class:`label-container`},j.map((e,t)=>c({htmlFor:e},t+1))),s({class:`input-container`},j.map(e=>o({type:`radio`,name:`themeRadio`,id:e,oninput:u})))))}var M={NUMERIC:`NUMERIC`,OPERATOR:`OPERATOR`},N={INIT:`INIT`,COLLECT_DIGIT:`COLLECT_DIGIT`,COLLECT_OPERATOR:`COLLECT_OPERATOR`},P=e=>{let t=Number(e);return t>=0&&t<=9},F=e=>e==`.`,I=e=>e==`-`,ie=e=>[`*`,`/`,`+`,`-`,`=`].includes(e),ae=e=>e==`DEL`,oe=e=>e==`RESET`,L=()=>{let e=``,t=t=>{e=t;let n=N.INIT,r=N.INIT,i=[],a=``,o=e=>i.unshift(e),s=e=>{i.length>0&&(i[0]=e)},c=e=>{a=a.concat(e)},l=()=>{a=``};return t.split(``).forEach(e=>{switch(r=``,n){case N.INIT:P(e)||F(e)||I(e)?r=N.COLLECT_DIGIT:ie(e)&&(r=N.COLLECT_OPERATOR);break;case N.COLLECT_DIGIT:P(e)||F(e)&&!a.includes(`.`)?(c(e),s({value:a,type:M.NUMERIC})):ie(e)&&(r=N.COLLECT_OPERATOR);break;case N.COLLECT_OPERATOR:(P(e)||F(e)||I(e))&&(r=N.COLLECT_DIGIT);break;default:throw Error(`Invalid State`)}switch(r){case N.INIT:l();break;case N.COLLECT_DIGIT:c(e),o({value:a,type:M.NUMERIC});break;case N.COLLECT_OPERATOR:l(),o({value:e,type:M.OPERATOR})}r&&(n=r)}),i.reverse()},n=()=>{e=``};return{reset:n,parseFormula:t,evKey:r=>(oe(r)?n():ae(r)?e=e.slice(0,-1):(P(r)||F(r)||ie(r))&&(e=e.concat(r)),t(e))}},se=/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i,R=Math.ceil,z=Math.floor,B=`[BigNumber Error] `,ce=B+`Number primitive has more than 15 significant digits: `,V=1e14,H=14,U=0x1fffffffffffff,W=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13],G=1e7,K=1e9;function le(e){var t,n,r,i=v.prototype={constructor:v,toString:null,valueOf:null},a=new v(1),o=20,s=4,c=-7,l=21,u=-1e7,d=1e7,f=!1,p=1,m=0,h={prefix:``,groupSize:3,secondaryGroupSize:0,groupSeparator:`,`,decimalSeparator:`.`,fractionGroupSize:0,fractionGroupSeparator:`\xA0`,suffix:``},g=`0123456789abcdefghijklmnopqrstuvwxyz`,_=!0;function v(e,t){var i,a,c,l,f,p,m,h,y=this;if(!(y instanceof v))return new v(e,t);if(t==null){if(e&&e._isBigNumber===!0){y.s=e.s,!e.c||e.e>d?y.c=y.e=null:e.e<u?y.c=[y.e=0]:(y.e=e.e,y.c=e.c.slice());return}if((p=typeof e==`number`)&&e*0==0){if(y.s=1/e<0?(e=-e,-1):1,e===~~e){for(l=0,f=e;f>=10;f/=10,l++);l>d?y.c=y.e=null:(y.e=l,y.c=[e]);return}h=String(e)}else{if(!se.test(h=String(e)))return r(y,h,p);y.s=h.charCodeAt(0)==45?(h=h.slice(1),-1):1}(l=h.indexOf(`.`))>-1&&(h=h.replace(`.`,``)),(f=h.search(/e/i))>0?(l<0&&(l=f),l+=+h.slice(f+1),h=h.substring(0,f)):l<0&&(l=h.length)}else{if(X(t,2,g.length,`Base`),t==10&&_)return y=new v(e),S(y,o+y.e+1,s);if(h=String(e),p=typeof e==`number`){if(e*0!=0)return r(y,h,p,t);if(y.s=1/e<0?(h=h.slice(1),-1):1,v.DEBUG&&h.replace(/^0\.0*|\./,``).length>15)throw Error(ce+e)}else y.s=h.charCodeAt(0)===45?(h=h.slice(1),-1):1;for(i=g.slice(0,t),l=f=0,m=h.length;f<m;f++)if(i.indexOf(a=h.charAt(f))<0){if(a==`.`){if(f>l){l=m;continue}}else if(!c&&(h==h.toUpperCase()&&(h=h.toLowerCase())||h==h.toLowerCase()&&(h=h.toUpperCase()))){c=!0,f=-1,l=0;continue}return r(y,String(e),p,t)}p=!1,h=n(h,t,10,y.s),(l=h.indexOf(`.`))>-1?h=h.replace(`.`,``):l=h.length}for(f=0;h.charCodeAt(f)===48;f++);for(m=h.length;h.charCodeAt(--m)===48;);if(h=h.slice(f,++m)){if(m-=f,p&&v.DEBUG&&m>15&&(e>U||e!==z(e)))throw Error(ce+y.s*e);if((l=l-f-1)>d)y.c=y.e=null;else if(l<u)y.c=[y.e=0];else{if(y.e=l,y.c=[],f=(l+1)%H,l<0&&(f+=H),f<m){for(f&&y.c.push(+h.slice(0,f)),m-=H;f<m;)y.c.push(+h.slice(f,f+=H));f=H-(h=h.slice(f)).length}else f-=m;for(;f--;h+=`0`);y.c.push(+h)}}else y.c=[y.e=0]}v.clone=le,v.ROUND_UP=0,v.ROUND_DOWN=1,v.ROUND_CEIL=2,v.ROUND_FLOOR=3,v.ROUND_HALF_UP=4,v.ROUND_HALF_DOWN=5,v.ROUND_HALF_EVEN=6,v.ROUND_HALF_CEIL=7,v.ROUND_HALF_FLOOR=8,v.EUCLID=9,v.config=v.set=function(e){var t,n;if(e!=null){if(typeof e==`object`){if(e.hasOwnProperty(t=`DECIMAL_PLACES`)&&(n=e[t],X(n,0,K,t),o=n),e.hasOwnProperty(t=`ROUNDING_MODE`)&&(n=e[t],X(n,0,8,t),s=n),e.hasOwnProperty(t=`EXPONENTIAL_AT`)&&(n=e[t],n&&n.pop?(X(n[0],-K,0,t),X(n[1],0,K,t),c=n[0],l=n[1]):(X(n,-K,K,t),c=-(l=n<0?-n:n))),e.hasOwnProperty(t=`RANGE`)){if(n=e[t],n&&n.pop)X(n[0],-K,-1,t),X(n[1],1,K,t),u=n[0],d=n[1];else if(X(n,-K,K,t),n)u=-(d=n<0?-n:n);else throw Error(B+t+` cannot be zero: `+n)}if(e.hasOwnProperty(t=`CRYPTO`)){if(n=e[t],n===!!n){if(n){if(typeof crypto<`u`&&crypto&&(crypto.getRandomValues||crypto.randomBytes))f=n;else throw f=!n,Error(B+`crypto unavailable`)}else f=n}else throw Error(B+t+` not true or false: `+n)}if(e.hasOwnProperty(t=`MODULO_MODE`)&&(n=e[t],X(n,0,9,t),p=n),e.hasOwnProperty(t=`POW_PRECISION`)&&(n=e[t],X(n,0,K,t),m=n),e.hasOwnProperty(t=`FORMAT`)){if(n=e[t],typeof n==`object`)h=n;else throw Error(B+t+` not an object: `+n)}if(e.hasOwnProperty(t=`ALPHABET`)){if(n=e[t],typeof n==`string`&&!/^.?$|[+\-.\s]|(.).*\1/.test(n))_=n.slice(0,10)==`0123456789`,g=n;else throw Error(B+t+` invalid: `+n)}}else throw Error(B+`Object expected: `+e)}return{DECIMAL_PLACES:o,ROUNDING_MODE:s,EXPONENTIAL_AT:[c,l],RANGE:[u,d],CRYPTO:f,MODULO_MODE:p,POW_PRECISION:m,FORMAT:h,ALPHABET:g}},v.isBigNumber=function(e){if(!e||e._isBigNumber!==!0)return!1;if(!v.DEBUG)return!0;var t,n,r=e.c,i=e.e,a=e.s;e:if({}.toString.call(r)==`[object Array]`){if((a===1||a===-1)&&i>=-K&&i<=K&&i===z(i)){if(r[0]===0){if(i===0&&r.length===1)return!0;break e}if(t=(i+1)%H,t<1&&(t+=H),String(r[0]).length==t){for(t=0;t<r.length;t++)if(n=r[t],n<0||n>=V||n!==z(n))break e;if(n!==0)return!0}}}else if(r===null&&i===null&&(a===null||a===1||a===-1))return!0;throw Error(B+`Invalid BigNumber: `+e)},v.maximum=v.max=function(){return b(arguments,-1)},v.minimum=v.min=function(){return b(arguments,1)},v.random=(function(){var e=0x20000000000000,t=Math.random()*e&2097151?function(){return z(Math.random()*e)}:function(){return(Math.random()*0x40000000|0)*8388608+(Math.random()*8388608|0)};return function(e){var n,r,i,s,c,l=0,u=[],d=new v(a);if(e==null?e=o:X(e,0,K),s=R(e/H),f){if(crypto.getRandomValues){for(n=crypto.getRandomValues(new Uint32Array(s*=2));l<s;)c=n[l]*131072+(n[l+1]>>>11),c>=9e15?(r=crypto.getRandomValues(new Uint32Array(2)),n[l]=r[0],n[l+1]=r[1]):(u.push(c%1e14),l+=2);l=s/2}else if(crypto.randomBytes){for(n=crypto.randomBytes(s*=7);l<s;)c=(n[l]&31)*0x1000000000000+n[l+1]*0x10000000000+n[l+2]*4294967296+n[l+3]*16777216+(n[l+4]<<16)+(n[l+5]<<8)+n[l+6],c>=9e15?crypto.randomBytes(7).copy(n,l):(u.push(c%1e14),l+=7);l=s/7}else throw f=!1,Error(B+`crypto unavailable`)}if(!f)for(;l<s;)c=t(),c<9e15&&(u[l++]=c%1e14);for(s=u[--l],e%=H,s&&e&&(c=W[H-e],u[l]=z(s/c)*c);u[l]===0;u.pop(),l--);if(l<0)u=[i=0];else{for(i=-1;u[0]===0;u.splice(0,1),i-=H);for(l=1,c=u[0];c>=10;c/=10,l++);l<H&&(i-=H-l)}return d.e=i,d.c=u,d}})(),v.sum=function(){for(var e=1,t=arguments,n=new v(t[0]);e<t.length;)n=n.plus(t[e++]);return n},n=(function(){var e=`0123456789`;function n(e,t,n,r){for(var i,a=[0],o,s=0,c=e.length;s<c;){for(o=a.length;o--;a[o]*=t);for(a[0]+=r.indexOf(e.charAt(s++)),i=0;i<a.length;i++)a[i]>n-1&&(a[i+1]??(a[i+1]=0),a[i+1]+=a[i]/n|0,a[i]%=n)}return a.reverse()}return function(r,i,a,c,l){var u,d,f,p,h,_,y,b,x=r.indexOf(`.`),S=o,C=s;for(x>=0&&(p=m,m=0,r=r.replace(`.`,``),b=new v(i),_=b.pow(r.length-x),m=p,b.c=n($(J(_.c),_.e,`0`),10,a,e),b.e=b.c.length),y=n(r,i,a,l?(u=g,e):(u=e,g)),f=p=y.length;y[--p]==0;y.pop());if(!y[0])return u.charAt(0);if(x<0?--f:(_.c=y,_.e=f,_.s=c,_=t(_,b,S,C,a),y=_.c,h=_.r,f=_.e),d=f+S+1,x=y[d],p=a/2,h=h||d<0||y[d+1]!=null,h=C<4?(x!=null||h)&&(C==0||C==(_.s<0?3:2)):x>p||x==p&&(C==4||h||C==6&&y[d-1]&1||C==(_.s<0?8:7)),d<1||!y[0])r=h?$(u.charAt(1),-S,u.charAt(0)):u.charAt(0);else{if(y.length=d,h)for(--a;++y[--d]>a;)y[d]=0,d||(++f,y=[1].concat(y));for(p=y.length;!y[--p];);for(x=0,r=``;x<=p;r+=u.charAt(y[x++]));r=$(r,f,u.charAt(0))}return r}})(),t=(function(){function e(e,t,n){var r,i,a,o,s=0,c=e.length,l=t%G,u=t/G|0;for(e=e.slice();c--;)a=e[c]%G,o=e[c]/G|0,r=u*a+o*l,i=l*a+r%G*G+s,s=(i/n|0)+(r/G|0)+u*o,e[c]=i%n;return s&&(e=[s].concat(e)),e}function t(e,t,n,r){var i,a;if(n!=r)a=n>r?1:-1;else for(i=a=0;i<n;i++)if(e[i]!=t[i]){a=e[i]>t[i]?1:-1;break}return a}function n(e,t,n,r){for(var i=0;n--;)e[n]-=i,i=+(e[n]<t[n]),e[n]=i*r+e[n]-t[n];for(;!e[0]&&e.length>1;e.splice(0,1));}return function(r,i,a,o,s){var c,l,u,d,f,p,m,h,g,_,y,b,x,C,w,T,E,D=r.s==i.s?1:-1,O=r.c,k=i.c;if(!O||!O[0]||!k||!k[0])return new v(!r.s||!i.s||(O?k&&O[0]==k[0]:!k)?NaN:O&&O[0]==0||!k?D*0:D/0);for(h=new v(D),g=h.c=[],l=r.e-i.e,D=a+l+1,s||(s=V,l=q(r.e/H)-q(i.e/H),D=D/H|0),u=0;k[u]==(O[u]||0);u++);if(k[u]>(O[u]||0)&&l--,D<0)g.push(1),d=!0;else{for(C=O.length,T=k.length,u=0,D+=2,f=z(s/(k[0]+1)),f>1&&(k=e(k,f,s),O=e(O,f,s),T=k.length,C=O.length),x=T,_=O.slice(0,T),y=_.length;y<T;_[y++]=0);E=k.slice(),E=[0].concat(E),w=k[0],k[1]>=s/2&&w++;do{if(f=0,c=t(k,_,T,y),c<0){if(b=_[0],T!=y&&(b=b*s+(_[1]||0)),f=z(b/w),f>1)for(f>=s&&(f=s-1),p=e(k,f,s),m=p.length,y=_.length;t(p,_,m,y)==1;)f--,n(p,T<m?E:k,m,s),m=p.length,c=1;else f==0&&(c=f=1),p=k.slice(),m=p.length;if(m<y&&(p=[0].concat(p)),n(_,p,y,s),y=_.length,c==-1)for(;t(k,_,T,y)<1;)f++,n(_,T<y?E:k,y,s),y=_.length}else c===0&&(f++,_=[0]);g[u++]=f,_[0]?_[y++]=O[x]||0:(_=[O[x]],y=1)}while((x++<C||_[0]!=null)&&D--);d=_[0]!=null,g[0]||g.splice(0,1)}if(s==V){for(u=1,D=g[0];D>=10;D/=10,u++);S(h,a+(h.e=u+l*H-1)+1,o,d)}else h.e=l,h.r=+d;return h}})();function y(e,t,n,r){var i,a,o,u,d;if(n==null?n=s:X(n,0,8),!e.c)return e.toString();if(i=e.c[0],o=e.e,t==null)d=J(e.c),d=r==1||r==2&&(o<=c||o>=l)?Q(d,o):$(d,o,`0`);else if(e=S(new v(e),t,n),a=e.e,d=J(e.c),u=d.length,r==1||r==2&&(t<=a||a<=c)){for(;u<t;d+=`0`,u++);d=Q(d,a)}else if(t-=o,d=$(d,a,`0`),a+1>u){if(--t>0)for(d+=`.`;t--;d+=`0`);}else if(t+=a-u,t>0)for(a+1==u&&(d+=`.`);t--;d+=`0`);return e.s<0&&i?`-`+d:d}function b(e,t){for(var n,r,i=1,a=new v(e[0]);i<e.length;i++)r=new v(e[i]),(!r.s||(n=Y(a,r))===t||n===0&&a.s===t)&&(a=r);return a}function x(e,t,n){for(var r=1,i=t.length;!t[--i];t.pop());for(i=t[0];i>=10;i/=10,r++);return(n=r+n*H-1)>d?e.c=e.e=null:n<u?e.c=[e.e=0]:(e.e=n,e.c=t),e}r=(function(){var e=/^(-?)0([xbo])(?=\w[\w.]*$)/i,t=/^([^.]+)\.$/,n=/^\.([^.]+)$/,r=/^-?(Infinity|NaN)$/,i=/^\s*\+(?=[\w.])|^\s+|\s+$/g;return function(a,o,s,c){var l,u=s?o:o.replace(i,``);if(r.test(u))a.s=isNaN(u)?null:u<0?-1:1;else{if(!s&&(u=u.replace(e,function(e,t,n){return l=(n=n.toLowerCase())==`x`?16:n==`b`?2:8,!c||c==l?t:e}),c&&(l=c,u=u.replace(t,`$1`).replace(n,`0.$1`)),o!=u))return new v(u,l);if(v.DEBUG)throw Error(B+`Not a`+(c?` base `+c:``)+` number: `+o);a.s=null}a.c=a.e=null}})();function S(e,t,n,r){var i,a,o,s,c,l,f,p=e.c,m=W;if(p){e:{for(i=1,s=p[0];s>=10;s/=10,i++);if(a=t-i,a<0)a+=H,o=t,c=p[l=0],f=z(c/m[i-o-1]%10);else if(l=R((a+1)/H),l>=p.length){if(r){for(;p.length<=l;p.push(0));c=f=0,i=1,a%=H,o=a-H+1}else break e}else{for(c=s=p[l],i=1;s>=10;s/=10,i++);a%=H,o=a-H+i,f=o<0?0:z(c/m[i-o-1]%10)}if(r=r||t<0||p[l+1]!=null||(o<0?c:c%m[i-o-1]),r=n<4?(f||r)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||r||n==6&&(a>0?o>0?c/m[i-o]:0:p[l-1])%10&1||n==(e.s<0?8:7)),t<1||!p[0])return p.length=0,r?(t-=e.e+1,p[0]=m[(H-t%H)%H],e.e=-t||0):p[0]=e.e=0,e;if(a==0?(p.length=l,s=1,l--):(p.length=l+1,s=m[H-a],p[l]=o>0?z(c/m[i-o]%m[o])*s:0),r)for(;;)if(l==0){for(a=1,o=p[0];o>=10;o/=10,a++);for(o=p[0]+=s,s=1;o>=10;o/=10,s++);a!=s&&(e.e++,p[0]==V&&(p[0]=1));break}else{if(p[l]+=s,p[l]!=V)break;p[l--]=0,s=1}for(a=p.length;p[--a]===0;p.pop());}e.e>d?e.c=e.e=null:e.e<u&&(e.c=[e.e=0])}return e}function C(e){var t,n=e.e;return n===null?e.toString():(t=J(e.c),t=n<=c||n>=l?Q(t,n):$(t,n,`0`),e.s<0?`-`+t:t)}return i.absoluteValue=i.abs=function(){var e=new v(this);return e.s<0&&(e.s=1),e},i.comparedTo=function(e,t){return Y(this,new v(e,t))},i.decimalPlaces=i.dp=function(e,t){var n,r,i,a=this;if(e!=null)return X(e,0,K),t==null?t=s:X(t,0,8),S(new v(a),e+a.e+1,t);if(!(n=a.c))return null;if(r=((i=n.length-1)-q(this.e/H))*H,i=n[i])for(;i%10==0;i/=10,r--);return r<0&&(r=0),r},i.dividedBy=i.div=function(e,n){return t(this,new v(e,n),o,s)},i.dividedToIntegerBy=i.idiv=function(e,n){return t(this,new v(e,n),0,1)},i.exponentiatedBy=i.pow=function(e,t){var n,r,i,o,c,l,u,d,f,p=this;if(e=new v(e),e.c&&!e.isInteger())throw Error(B+`Exponent not an integer: `+C(e));if(t!=null&&(t=new v(t)),l=e.e>14,!p.c||!p.c[0]||p.c[0]==1&&!p.e&&p.c.length==1||!e.c||!e.c[0])return f=new v((+C(p))**(l?e.s*(2-Z(e)):+C(e))),t?f.mod(t):f;if(u=e.s<0,t){if(t.c?!t.c[0]:!t.s)return new v(NaN);r=!u&&p.isInteger()&&t.isInteger(),r&&(p=p.mod(t))}else if(e.e>9&&(p.e>0||p.e<-1||(p.e==0?p.c[0]>1||l&&p.c[1]>=24e7:p.c[0]<8e13||l&&p.c[0]<=9999975e7)))return o=p.s<0&&Z(e)?-0:0,p.e>-1&&(o=1/o),new v(u?1/o:o);else m&&(o=R(m/H+2));for(l?(n=new v(.5),u&&(e.s=1),d=Z(e)):(i=Math.abs(+C(e)),d=i%2),f=new v(a);;){if(d){if(f=f.times(p),!f.c)break;o?f.c.length>o&&(f.c.length=o):r&&(f=f.mod(t))}if(i){if(i=z(i/2),i===0)break;d=i%2}else if(e=e.times(n),S(e,e.e+1,1),e.e>14)d=Z(e);else{if(i=+C(e),i===0)break;d=i%2}p=p.times(p),o?p.c&&p.c.length>o&&(p.c.length=o):r&&(p=p.mod(t))}return r?f:(u&&(f=a.div(f)),t?f.mod(t):o?S(f,m,s,c):f)},i.integerValue=function(e){var t=new v(this);return e==null?e=s:X(e,0,8),S(t,t.e+1,e)},i.isEqualTo=i.eq=function(e,t){return Y(this,new v(e,t))===0},i.isFinite=function(){return!!this.c},i.isGreaterThan=i.gt=function(e,t){return Y(this,new v(e,t))>0},i.isGreaterThanOrEqualTo=i.gte=function(e,t){return(t=Y(this,new v(e,t)))===1||t===0},i.isInteger=function(){return!!this.c&&q(this.e/H)>this.c.length-2},i.isLessThan=i.lt=function(e,t){return Y(this,new v(e,t))<0},i.isLessThanOrEqualTo=i.lte=function(e,t){return(t=Y(this,new v(e,t)))===-1||t===0},i.isNaN=function(){return!this.s},i.isNegative=function(){return this.s<0},i.isPositive=function(){return this.s>0},i.isZero=function(){return!!this.c&&this.c[0]==0},i.minus=function(e,t){var n,r,i,a,o=this,c=o.s;if(e=new v(e,t),t=e.s,!c||!t)return new v(NaN);if(c!=t)return e.s=-t,o.plus(e);var l=o.e/H,u=e.e/H,d=o.c,f=e.c;if(!l||!u){if(!d||!f)return d?(e.s=-t,e):new v(f?o:NaN);if(!d[0]||!f[0])return f[0]?(e.s=-t,e):new v(d[0]?o:s==3?-0:0)}if(l=q(l),u=q(u),d=d.slice(),c=l-u){for((a=c<0)?(c=-c,i=d):(u=l,i=f),i.reverse(),t=c;t--;i.push(0));i.reverse()}else for(r=(a=(c=d.length)<(t=f.length))?c:t,c=t=0;t<r;t++)if(d[t]!=f[t]){a=d[t]<f[t];break}if(a&&(i=d,d=f,f=i,e.s=-e.s),t=(r=f.length)-(n=d.length),t>0)for(;t--;d[n++]=0);for(t=V-1;r>c;){if(d[--r]<f[r]){for(n=r;n&&!d[--n];d[n]=t);--d[n],d[r]+=V}d[r]-=f[r]}for(;d[0]==0;d.splice(0,1),--u);return d[0]?x(e,d,u):(e.s=s==3?-1:1,e.c=[e.e=0],e)},i.modulo=i.mod=function(e,n){var r,i,a=this;return e=new v(e,n),!a.c||!e.s||e.c&&!e.c[0]?new v(NaN):!e.c||a.c&&!a.c[0]?new v(a):(p==9?(i=e.s,e.s=1,r=t(a,e,0,3),e.s=i,r.s*=i):r=t(a,e,0,p),e=a.minus(r.times(e)),!e.c[0]&&p==1&&(e.s=a.s),e)},i.multipliedBy=i.times=function(e,t){var n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_=this,y=_.c,b=(e=new v(e,t)).c;if(!y||!b||!y[0]||!b[0])return!_.s||!e.s||y&&!y[0]&&!b||b&&!b[0]&&!y?e.c=e.e=e.s=null:(e.s*=_.s,!y||!b?e.c=e.e=null:(e.c=[0],e.e=0)),e;for(r=q(_.e/H)+q(e.e/H),e.s*=_.s,c=y.length,d=b.length,c<d&&(m=y,y=b,b=m,i=c,c=d,d=i),i=c+d,m=[];i--;m.push(0));for(h=V,g=G,i=d;--i>=0;){for(n=0,f=b[i]%g,p=b[i]/g|0,o=c,a=i+o;a>i;)l=y[--o]%g,u=y[o]/g|0,s=p*l+u*f,l=f*l+s%g*g+m[a]+n,n=(l/h|0)+(s/g|0)+p*u,m[a--]=l%h;m[a]=n}return n?++r:m.splice(0,1),x(e,m,r)},i.negated=function(){var e=new v(this);return e.s=-e.s||null,e},i.plus=function(e,t){var n,r=this,i=r.s;if(e=new v(e,t),t=e.s,!i||!t)return new v(NaN);if(i!=t)return e.s=-t,r.minus(e);var a=r.e/H,o=e.e/H,s=r.c,c=e.c;if(!a||!o){if(!s||!c)return new v(i/0);if(!s[0]||!c[0])return c[0]?e:new v(s[0]?r:i*0)}if(a=q(a),o=q(o),s=s.slice(),i=a-o){for(i>0?(o=a,n=c):(i=-i,n=s),n.reverse();i--;n.push(0));n.reverse()}for(i=s.length,t=c.length,i-t<0&&(n=c,c=s,s=n,t=i),i=0;t;)i=(s[--t]=s[t]+c[t]+i)/V|0,s[t]=V===s[t]?0:s[t]%V;return i&&(s=[i].concat(s),++o),x(e,s,o)},i.precision=i.sd=function(e,t){var n,r,i,a=this;if(e!=null&&e!==!!e)return X(e,1,K),t==null?t=s:X(t,0,8),S(new v(a),e,t);if(!(n=a.c))return null;if(i=n.length-1,r=i*H+1,i=n[i]){for(;i%10==0;i/=10,r--);for(i=n[0];i>=10;i/=10,r++);}return e&&a.e+1>r&&(r=a.e+1),r},i.shiftedBy=function(e){return X(e,-U,U),this.times(`1e`+e)},i.squareRoot=i.sqrt=function(){var e,n,r,i,a,c=this,l=c.c,u=c.s,d=c.e,f=o+4,p=new v(`0.5`);if(u!==1||!l||!l[0])return new v(!u||u<0&&(!l||l[0])?NaN:l?c:1/0);if(u=Math.sqrt(+C(c)),u==0||u==1/0?(n=J(l),(n.length+d)%2==0&&(n+=`0`),u=Math.sqrt(+n),d=q((d+1)/2)-(d<0||d%2),u==1/0?n=`5e`+d:(n=u.toExponential(),n=n.slice(0,n.indexOf(`e`)+1)+d),r=new v(n)):r=new v(u+``),r.c[0]){for(d=r.e,u=d+f,u<3&&(u=0);;)if(a=r,r=p.times(a.plus(t(c,a,f,1))),J(a.c).slice(0,u)===(n=J(r.c)).slice(0,u)){if(r.e<d&&--u,n=n.slice(u-3,u+1),n==`9999`||!i&&n==`4999`){if(!i&&(S(a,a.e+o+2,0),a.times(a).eq(c))){r=a;break}f+=4,u+=4,i=1}else{(!+n||!+n.slice(1)&&n.charAt(0)==`5`)&&(S(r,r.e+o+2,1),e=!r.times(r).eq(c));break}}}return S(r,r.e+o+1,s,e)},i.toExponential=function(e,t){return e!=null&&(X(e,0,K),e++),y(this,e,t,1)},i.toFixed=function(e,t){return e!=null&&(X(e,0,K),e=e+this.e+1),y(this,e,t)},i.toFormat=function(e,t,n){var r,i=this;if(n==null)e!=null&&t&&typeof t==`object`?(n=t,t=null):e&&typeof e==`object`?(n=e,e=t=null):n=h;else if(typeof n!=`object`)throw Error(B+`Argument not an object: `+n);if(r=i.toFixed(e,t),i.c){var a,o=r.split(`.`),s=+n.groupSize,c=+n.secondaryGroupSize,l=n.groupSeparator||``,u=o[0],d=o[1],f=i.s<0,p=f?u.slice(1):u,m=p.length;if(c&&(a=s,s=c,c=a,m-=a),s>0&&m>0){for(a=m%s||s,u=p.substr(0,a);a<m;a+=s)u+=l+p.substr(a,s);c>0&&(u+=l+p.slice(a)),f&&(u=`-`+u)}r=d?u+(n.decimalSeparator||``)+((c=+n.fractionGroupSize)?d.replace(RegExp(`\\d{`+c+`}\\B`,`g`),`$&`+(n.fractionGroupSeparator||``)):d):u}return(n.prefix||``)+r+(n.suffix||``)},i.toFraction=function(e){var n,r,i,o,c,l,u,f,p,m,h,g,_=this,y=_.c;if(e!=null&&(u=new v(e),!u.isInteger()&&(u.c||u.s!==1)||u.lt(a)))throw Error(B+`Argument `+(u.isInteger()?`out of range: `:`not an integer: `)+C(u));if(!y)return new v(_);for(n=new v(a),p=r=new v(a),i=f=new v(a),g=J(y),c=n.e=g.length-_.e-1,n.c[0]=W[(l=c%H)<0?H+l:l],e=!e||u.comparedTo(n)>0?c>0?n:p:u,l=d,d=1/0,u=new v(g),f.c[0]=0;m=t(u,n,0,1),o=r.plus(m.times(i)),o.comparedTo(e)!=1;)r=i,i=o,p=f.plus(m.times(o=p)),f=o,n=u.minus(m.times(o=n)),u=o;return o=t(e.minus(r),i,0,1),f=f.plus(o.times(p)),r=r.plus(o.times(i)),f.s=p.s=_.s,c*=2,h=t(p,i,c,s).minus(_).abs().comparedTo(t(f,r,c,s).minus(_).abs())<1?[p,i]:[f,r],d=l,h},i.toNumber=function(){return+C(this)},i.toPrecision=function(e,t){return e!=null&&X(e,1,K),y(this,e,t,2)},i.toString=function(e){var t,r=this,i=r.s,a=r.e;return a===null?i?(t=`Infinity`,i<0&&(t=`-`+t)):t=`NaN`:(e==null?t=a<=c||a>=l?Q(J(r.c),a):$(J(r.c),a,`0`):e===10&&_?(r=S(new v(r),o+a+1,s),t=$(J(r.c),r.e,`0`)):(X(e,2,g.length,`Base`),t=n($(J(r.c),a,`0`),10,e,i,!0)),i<0&&r.c[0]&&(t=`-`+t)),t},i.valueOf=i.toJSON=function(){return C(this)},i._isBigNumber=!0,i[Symbol.toStringTag]=`BigNumber`,i[Symbol.for(`nodejs.util.inspect.custom`)]=i.valueOf,e!=null&&v.set(e),v}function q(e){var t=e|0;return e>0||e===t?t:t-1}function J(e){for(var t,n,r=1,i=e.length,a=e[0]+``;r<i;){for(t=e[r++]+``,n=H-t.length;n--;t=`0`+t);a+=t}for(i=a.length;a.charCodeAt(--i)===48;);return a.slice(0,i+1||1)}function Y(e,t){var n,r,i=e.c,a=t.c,o=e.s,s=t.s,c=e.e,l=t.e;if(!o||!s)return null;if(n=i&&!i[0],r=a&&!a[0],n||r)return n?r?0:-s:o;if(o!=s)return o;if(n=o<0,r=c==l,!i||!a)return r?0:!i^n?1:-1;if(!r)return c>l^n?1:-1;for(s=(c=i.length)<(l=a.length)?c:l,o=0;o<s;o++)if(i[o]!=a[o])return i[o]>a[o]^n?1:-1;return c==l?0:c>l^n?1:-1}function X(e,t,n,r){if(e<t||e>n||e!==z(e))throw Error(B+(r||`Argument`)+(typeof e==`number`?e<t||e>n?` out of range: `:` not an integer: `:` not a primitive number: `)+String(e))}function Z(e){var t=e.c.length-1;return q(e.e/H)==t&&e.c[t]%2!=0}function Q(e,t){return(e.length>1?e.charAt(0)+`.`+e.slice(1):e)+(t<0?`e`:`e+`)+t}function $(e,t,n){var r,i;if(t<0){for(i=n+`.`;++t;i+=n);e=i+e}else if(r=e.length,++t>r){for(i=n,t-=r;--t;i+=n);e+=i}else t<r&&(e=e.slice(0,t)+`.`+e.slice(t));return e}var ue=le(),de={"/":4,"*":3,"+":2,"-":2},fe=e=>de[e.value],pe=e=>{let t=[],n=[];for(e.forEach(e=>{if(e.type==M.NUMERIC)t.push(e);else if(e.type==M.OPERATOR){for(;n.length>0;){let r=n[0];if(fe(r)>=fe(e))n.shift(),t.push(r);else break}n.unshift(e)}});n.length>0;){let e=n.shift();e&&t.push(e)}return t},me=e=>{let t=[],n;e.every(e=>{if(e.type==M.NUMERIC)t.unshift(ue(e.value));else if(e.type==M.OPERATOR){let r=e.value,i=t.shift();if(!i)return n=`missing operand`,!1;let a=t.shift();if(!a)return n=`missing operand`,!1;let o;switch(r){case`*`:o=a.times(i);break;case`/`:o=a.dividedBy(i);break;case`+`:o=a.plus(i);break;case`-`:o=a.minus(i)}o&&t.unshift(o)}return!0});let r;return t.length==1&&(r=t[0]),{results:t,error:n,resultValue:r}},he=`US`,ge=[[`7`],[`8`],[`9`],[`DEL`,`del`],[`4`],[`5`],[`6`],[`+`,`add`],[`1`],[`2`],[`3`],[`-`,`minus`],[`.`,`dot`],[`0`],[`/`,`divide`],[`*`,`multiply`],[`RESET`,`reset`],[`=`,`equal`]],_e=e=>{let t=new Intl.NumberFormat(he,{maximumFractionDigits:20}).format(Number(e));return t.length<e.length?e:t};function ve(e){let{bau:t,css:n,window:r}=e,{h1:i,article:a,header:o,section:s,button:c,div:l}=t.tags,u=t.state([]),d=t.derive(()=>pe(u.val)),f=t.derive(()=>{let e=me(d.val).resultValue;if(e&&!e.isNaN())return _e(e.toString())}),p=t.derive(()=>u.val.reduce((e,{value:t})=>ue(t).isNaN()?e.concat(t):e.concat(_e(t)),``)),m=n`
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 0.3rem;
    padding-inline: 1.5rem;
    padding-block: 1rem;
    color: var(--color-text);
    min-height: 100vh;
    > header {
      display: flex;
      justify-content: space-between;
      gap: 1rem;
    }
    > section {
      background-color: var(--secondary-background-color);
      padding: 1rem;
      border-radius: 0.5rem;
    }
    .keypad {
      display: grid;
      gap: 1rem;
      grid-template-columns: repeat(4, 1fr);
      & button {
        font-size: 1.8rem;
        font-weight: 700;
        border: none;
        padding-inline: 1rem;
        padding-block: 0.7rem;
        cursor: pointer;
        border-radius: 0.5rem;
        background: var(--buttons-background-color);
        color: var(--buttons-color-text);
        box-shadow: inset 0px -4px 0px var(--buttons-box-shadow);
        transition: all 0.1s ease-out;
        &:hover {
          background: var(--buttons-background-color-active);
        }
        &:active {
          transform: translateY(1px);
          box-shadow: inset 0px -1px 0px var(--buttons-box-shadow);
        }
      }
      .key-del,
      .key-reset {
        background-color: var(--buttons-secondary-background-color);
        box-shadow: inset 0px -4px 0px var(--buttons-secondary-box-shadow);
        color: #ffffff;
        font-size: 1.2rem;
        &:hover {
          background: var(--buttons-secondary-background-color-active);
        }
      }
      .key-reset {
        grid-column: 1 / span 2;
      }
      .key-equal {
        grid-column: 3 / span 2;
        background-color: var(--ternary-background-color);
        &:hover {
          background: var(--ternary-background-color-active);
        }
        box-shadow: inset 0px -4px 0px var(--buttons-ternary-box-shadow);
        color: #ffffff;
      }
    }
    .display {
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      justify-content: flex-end;
      .operand-previous {
        font-size: 1.2rem;
        height: 2rem;
        color: var(--color-text-secondary);
      }
      .operand-current {
        font-size: 1.7rem;
        height: 2rem;
      }
    }
  `,h=L(),g=()=>{f.val!=null&&(h.reset(),u.val=h.parseFormula(f.val))},_=e=>()=>{e[0]==`=`?g():u.val=h.evKey(e[0])},v=e=>{e.key==`Backspace`?u.val=h.evKey(`DEL`):e.key==`Escape`?(h.reset(),u.val=[]):e.key==`=`?g():u.val=h.evKey(e.key)},y=re(e),b=e=>e[1]??e[0];function x(e,t){let n=document.createElement(`span`);n.style.position=`fixed`,n.style.visibility=`hidden`,n.style.fontSize=`${t}px`,n.innerText=e,document.body.appendChild(n);let r=Math.round(n.getBoundingClientRect().width);return n.remove(),r}let S=(e,t=20)=>{let n=t;if(!e.val)return n;let r=document.getElementsByClassName(`display`)[0];if(!r)return n;let i=r.getBoundingClientRect().width;for(;n>8&&x(e.val,n)+50>i;)n--;return n},C=t.derive(()=>S(p,22)),w=t.derive(()=>S(f,18));return()=>a({class:m,bauMounted:()=>{r.document.body.addEventListener(`keydown`,v)},bauUnmounted:()=>{r.document.removeEventListener(`keydown`,v)}},o(i(`Calc`),y()),s({class:`display`},l({style:()=>`font-size: ${w.val}px`,class:`operand-previous`},f),l({style:()=>`font-size: ${C.val}px`,class:`operand-current`},p)),s({class:`keypad`},ge.map(e=>c({type:`button`,class:`key-${b(e)}`,onclick:_(e)},e[0]))))}var ye=(e=>{let{bau:t}=e,{main:n}=t.tags,r=ve(e);return function(){return n(r())}})(A());document.getElementById(`app`)?.replaceChildren(ye());