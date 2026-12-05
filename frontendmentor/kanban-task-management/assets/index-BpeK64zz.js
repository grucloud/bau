(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=(e,t)=>({...e,paths:[...t,e.path]}),t=({paths:n=[],routes:r})=>r.flatMap(({children:r,...i})=>{let a=e(i,n);return r?[a,...t({paths:[...n,i.path],routes:r})]:a}),n=({paths:e})=>{let t=e.map(e=>e instanceof RegExp?e.source:e).map(e=>String.raw`\/${e}`).join(``);return RegExp(`^${t}$`)},r=({routes:e=[],notFoundRoute:r})=>{let i=t({routes:e}).map(e=>({...e,regex:n(e)}));return{resolve:({pathname:e})=>{let t=i.find(({regex:t})=>t.test(e));return t?t.action({match:e.match(t.regex)}):r}}},i=/^[\0-\x20]*[a-z][a-z\d+.-]*:/i,a=(e,t)=>{let{defaultPrevented:n,button:r,metaKey:a,ctrlKey:o,shiftKey:s,altKey:c}=e;if(n||r||a||o||s||c)return!1;let l=t.getAttribute(`href`),{target:u,origin:d,pathname:f,search:p,hash:m}=t,{location:h}=window;return!!l&&!i.test(l)&&(!u||u==`_self`)&&!t.hasAttribute(`download`)&&d==h.origin&&!(m&&f==h.pathname&&p==h.search)};function o({routes:e,notFoundRoute:t,onLocationChange:n}){let i=window.location.pathname,o=()=>{i!=window.location.pathname&&(i=window.location.pathname,n({router:s}))},s=r({routes:e,notFoundRoute:t});window.addEventListener(`popstate`,o);let c=e=>new Proxy(e,{apply:(e,t,n)=>{e.apply(t,n),o()}});return window.history.pushState=c(window.history.pushState),window.history.replaceState=c(window.history.replaceState),document.addEventListener(`click`,e=>{let t=e.target.closest?.(`a`);if(!t||!a(e,t))return;let n=t.getAttribute(`href`);history.pushState({},null,n),n[0]!=`?`&&window.scrollTo({top:0,left:0}),e.preventDefault()}),n({router:s}),s}var s=Array.isArray,c=e=>Object.prototype.toString.call(e).slice(8,-1),l=Object.getPrototypeOf,u=e=>{if(typeof e!=`object`||!e||s(e))return!1;let t=l(e);return(t===Object.prototype||t===null)&&typeof e[Symbol.toStringTag]!=`string`||c(e)==`Object`},d=e=>typeof e==`function`&&(l(e)===Function.prototype||c(e)==`Function`),f=e=>s(e)||u(e),p=e=>h(e)?e.rawVal:e,m=e=>s(e)?e:[e],h=e=>e?.__isState,g=e=>e?._bauRaw??e,_=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},v=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],y=v.slice(0,5),b=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],ee=Object.freeze({}),x=e=>!h(e[0])&&u(e[0])?[e[0],e.slice(1)]:[{},e];function te(e){let t=e?.window??window,{document:n}=t,r=new Set,i=[],a,o=e=>n.createElement(e),c=e=>t.requestAnimationFrame(e),x=e=>s(e)?e:[],te=(e,t,n)=>{let r=a;a=t;try{return e(n)}catch(e){return console.error(e),n}finally{a=r}},S=0,C=!1,ne=e=>{let{element:t}=e;return(s(t)?t[0]:t)?.isConnected?(e.detachedAt=-1,!0):e.detachedAt!==-1&&(e.detachedAt??=S,e.detachedAt==S&&(C=!0))},w=new Set,T=!1,re=()=>{T||(T=!0,c(()=>t.setTimeout(E)))},E=()=>{T=!1,S++,C=!1,r.forEach(e=>{let{bindings:t}=e,n=0;for(let e of t)ne(e)&&(t[n++]=e);t.length=n,!n&&!e.computed&&r.delete(e)}),C&&(T=!0,t.setTimeout(E,100))},ie=0,D=!1,O=(e,t)=>{!i.length&&(D?c(k):queueMicrotask(k)),i.push([e,t,++ie]);for(let t of e.listeners)t.state.dirty=!0},k=()=>{let e=0,t=i.length;do{for(let n of new Set(i.slice(e,t).flatMap(([e])=>e.listeners)))L(n.computed,n.state);e=t,t=i.length}while(e<t);let n=i;i=[];let r=w;w=new Set,D=!0;let a=new Map;for(let[e,t,r]of n)for(let n of e.bindings)r<=n.since||(n.renderItem?(a.has(n)||a.set(n,{state:e,ops:[]}),a.get(n).ops.push(t)):a.set(n,t));let o=(e,t)=>{e.op=t;try{oe(e)}catch(e){console.error(e)}};for(let[e,t]of a){if(!e.renderItem){o(e,t);continue}let{state:n,ops:i}=t;i=i.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),i.every(e=>e[0]==`setItem`&&e[4].length>1)?o(e,[`setItems`,void 0,i]):!r.size&&i.every(e=>e[0]==`setItem`&&e[4].length==1)&&x(n.rawVal).length==e.element.children.length?o(e,[`setIndexes`,void 0,i,n.rawVal]):i.length==1&&y.includes(i[0][0])?o(e,i[0]):o(e,[`assign`,x(n.rawVal),r])}D=!1,re()},A=(e,t)=>{h(t)&&e.dep!==t&&!e.depSet?.has(t)&&(e.dep===void 0?e.dep=t:(e.depSet??=new Set).add(t),r.add(t),t.bindings.push(e))},ae=e=>{let t=a;a=e.tracker??={g:{add:t=>A(e,t)}};try{return e.renderInferred({element:e.element})}finally{a=t}},oe=e=>{let{deps:t,element:n,renderInferred:r,render:i,renderItem:a,isAttribute:o,op:s=[]}=e,[c,l,u,d]=s;if(c&&a)se(n,u,(...e)=>F(a(...e)),l,d,a.key)[c]?.call();else{let s=r?ae(e):i({element:n,renderItem:a})(...t.map(p));if(s!==n&&!o){let t=m(e.element=F(s)),r=m(n);if(r.length==1)r[0].replaceWith(...t);else{let e=new Set(t);r[0].before(...t);for(let t of r)e.has(t)||t.remove()}}}},j=(e,t,n=[],r)=>({get(i,o,s){if(a?.g?.add(e),o===`_bauRaw`)return i;if(o===`_bauPath`)return n;let c=i[o],l=c?._bauPath;if(l?!n.length&&l[0]!==o:!h(c)&&f(c)){let a=g(c);i[o]=new Proxy(a,j(e,t,[...n,o],r??a))}else if(v.includes(o)){let r=i[o];return(...a)=>{let s=r.apply(i,a);return O(e,[o,s,a,t,n]),s}}return Reflect.get(i,o,s)},set(i,a,o,s){let c=Reflect.set(i,a,o,s),l=[...n,a],u=g(t);if(r&&g(u[l[0]])!==r){let t=u.findIndex?.(e=>g(e)===r);if(!(t>=0))return O(e),c;l[0]=``+t}let d=u;for(let e of l.slice(0,-1))w.add(d=g(d[e]));return O(e,[`setItem`,c,{prop:a,value:o},t,l]),c}}),M=(e,t)=>new Proxy(t,j(e,t)),se=(e,t,n,r,i,a)=>{let o=(e,t,r)=>e.bauUpdate?e.bauUpdate(e,t):e.replaceWith(n(t,r)),s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n);return{assign:()=>{if(!r.length)return e.textContent=``;let i=[...e.children],o=new Map;i.forEach((e,t)=>{let n=e._bauKey;o.has(n)?o.get(n).push(t):o.set(n,[t])});let c=[],l=t,u=[],d=Array.from(r,(e,t)=>{let r=a(e),s=o.get(r)?.shift();return s!=null&&l.has(g(e))&&(i[s].bauUpdate?i[s].bauUpdate(i[s],e):s=void 0),s==null?(u[t]=-1,n(e,t)):(c[s]=!0,u[t]=s,i[s])});if(u.every(e=>e<0))return e.textContent=``,e.append(...d);i.forEach((e,t)=>c[t]||e.remove());let f=_(u);for(let e=d.length-1,t=null;e>=0;t=d[e--])f[e]||s(d[e],t)},setIndexes:()=>{let r=[...new Set(t.map(e=>+e[4][0]))].sort((e,t)=>e-t),o=r.map(t=>e.children[t]),c=new Map(o.map(e=>[e._bauKey,e])),l=new Set(o),u=o.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});r.forEach((e,t)=>{let r=a(i[e]),o=c.get(r);c.delete(r),l.delete(o),s(o??n(i[e],e),u[t])});for(let e of l)e.remove()},setItems:()=>{let n=new Map;for(let[,,,e,[r]]of t)n.set(+r,e[r]);let r=[...n.keys()].sort((e,t)=>e-t),i=e.firstElementChild,a=0;for(let e of r){for(;i&&a<e;a++)i=i.nextElementSibling;if(!i)break;let t=i.nextElementSibling;o(i,n.get(e),e),i=t,a++}},push:()=>{for(let r=0;r<t.length;r++)e.appendChild(n(t[r],i.length-t.length+r))},unshift:()=>e.prepend(...t.map((e,t)=>n(e,t))),pop:()=>e.lastChild?.remove(),shift:()=>e.firstChild?.remove(),splice:()=>{let{length:i}=e.children,[a,,...o]=t;a=a<0?Math.max(i+a,0):Math.min(a,i);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let t=o.map((e,t)=>n(e,a+t));c?c.before(...t):e.append(...t)}}}};class N{constructor(e,t){this.name=t?.name,this.onUpdate=t?.onUpdate,this.initVal=e,this.rawVal=e,this.valProxy=void 0,this.bindings=[],this.listeners=[],this.dirty=!1,this.computed=void 0}get val(){return a?.g?.add(this),this.computed&&this.dirty&&L(this.computed,this),this.valProxy===void 0?this.valProxy=f(this.initVal)?M(this,this.initVal):this.initVal:this.valProxy}set val(e){let t=this.rawVal;a?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,f(e)?(this.valProxy=M(this,e),O(this,[`assign`,e])):e!==t&&(this.valProxy=e,this.bindings.length+this.listeners.length&&O(this))}}N.prototype.__isState=!0;let P=(e,t)=>new N(e,t),F=e=>{if(e==null||e===!1){let e=o(`span`);return e.style.display=`none`,e}if(e.nodeType)return e;if(s(e)){let t=[];return I(t,e),t}return n.createTextNode(e)},I=(e,t)=>{for(let n of t)s(n)?I(e,n):e.push(F(n))},L=(e,t)=>{let n={g:new Set,s:new Set};t.val=te(e,n);let r={computed:e,state:t};for(let e of n.g)e===t||n.s.has(e)||e.listeners.some(e=>e.state===t)||e.listeners.push(r);t.dirty=!1},ce=(e,t)=>{let n=P(void 0,t);return n.computed=e,L(e,n),n},le=()=>e=>e,R=(e,t,n=0)=>{for(let r=n;r<t.length;r++){let n=t[r];if(s(n))R(e,n);else if(n!=null){let t=h(n)?Y({deps:[n],render:le}):d(n)?J(n):F(n);s(t)?e.append(...t):e.appendChild(t)}}},z={},B=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??B(l(e),t)),ue=(e,t,n)=>{let r=z[e]??={};return r[t]??=B(l(n),t)?.set??0},V=e=>s(e)?e.flat(1/0).filter(e=>e).join(` `):e,H=(e,t,n,r,i)=>{let a=!1,o=r?n=>n!==void 0&&(e[t]=n):n=>{n=V(n),n==null?a&&e.removeAttribute(t):a&&e.getAttribute(t)===``+n||e.setAttribute(t,n),a=!0};i==1?Y({deps:[n],render:()=>()=>(o(n.val),e)},!0):i==2?J(()=>(o(n({element:e})),e),!0):Y({deps:n.deps,render:()=>(...t)=>(o(n.renderProp({element:e})(...t)),e)},!0)},U=(e,t,n=1)=>c(()=>e.isConnected?t():n&&U(e,t,n-1)),de=(e,n)=>new t.MutationObserver((t,r)=>{t.some(t=>[...t.removedNodes].some(t=>t.contains(e)))&&(r.disconnect(),n?.({element:e}))}).observe(e.ownerDocument,{childList:!0,subtree:!0}),W=(e,n)=>new t.MutationObserver((t,r)=>t.forEach(t=>n({record:t,element:e}))).observe(e,{childList:!0}),G=e=>new Proxy(function(t,...r){let i=!h(r[0])&&u(r[0]),a=i?r[0]:ee,s=e?n.createElementNS(e,t):o(t),c=!1;for(let e in a){if(!Object.hasOwn(a,e))continue;let n=a[e];if(e==`bauUpdate`&&(s[e]=n),n==null||b.includes(e))continue;c||=e.length==9&&e.toLowerCase()==`autofocus`;let r=ue(t,e,s),i=h(n)?1:d(n)&&(!e.startsWith(`on`)||n.isDerived)?2:n.renderProp?3:0;i?H(s,e,n,r,i):r?s[e]=n:s.setAttribute(e,V(n))}return a.bauChildMutated&&W(s,a.bauChildMutated),R(s,r,+!!i),c&&s.autofocus&&s.focus&&U(s,()=>s.focus()),a.bauCreated?.({element:s}),(a.bauMounted||a.bauUnmounted)&&U(s,()=>{de(s,a.bauUnmounted),a.bauMounted?.({element:s})}),s},{get:(e,t)=>e.bind(void 0,t)}),K=(e,t,n,r)=>{e.since=ie,e.element=F(n),e.isAttribute=r;for(let n of t)A(e,n);return e.element},q=[],J=(e,t)=>{let n=q.pop()??{g:new Set},r=te(e,n,{}),i=K({renderInferred:e},n.g,r,t);return n.g.clear(),q.push(n),i},Y=({deps:e,element:t,render:n,renderItem:r},i)=>K({deps:e,render:n,renderItem:r},e,n({element:t,renderItem:r})(...e.map(p)),i);return{tags:G(),tagsNS:G,state:P,bind:Y,loop:(e,t,n,{key:r=g}={})=>{let i=(e,t)=>{let i=F(n(e,t));return i._bauKey=r(e),i};return i.key=r,Y({deps:[e],render:({renderItem:e})=>n=>{for(let[r,i]of x(n).entries())t.appendChild(e(i,r));return t},renderItem:i})},derive:ce,stateSet:r}}var S=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},C=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},ne=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function w(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=ne(i,a),s=S(o);return!n.getElementById(s)&&C(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var T=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],re=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],E=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],ie=e=>`var(--color-${e})`,D=e=>`var(--color-${e}-lightest)`,O=()=>T.map(([e])=>`
.outline.${e} {
  border: 1px solid var(--color-border);
  color: var(--font-color-base)
}
.soft.${e} {
  background-color: ${D(e)};
}
.solid.${e} {
  background-color: ${ie(e)};
}
`).join(`
`),k=e=>e.map(([e])=>`
.${e} {
  --accent: var(--color-${e});
  --accent-text: var(--color-${e}-text);
  /* The edge of a field: gray for neutral, else the color */
  --accent-border: ${e==`neutral`?`var(--color-border)`:`var(--color-${e}-text)`};
  --accent-light: var(--color-${e}-light);
  --accent-lightest: var(--color-${e}-lightest);
}
`).join(`
`),A=()=>T.flatMap(([e])=>[`--color-${e}-s: var(--color-${e}-dark-s);`,`--color-${e}-text: hsl(var(--color-${e}-h), var(--color-${e}-s), 70%);`]).join(`
`),ae=e=>100-e*10,oe=()=>Array(10).fill(``).map((e,t)=>`--color-gray-${t*100}: hsl(240, 5%, ${ae(t)}%);`).join(`
`),j=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),M=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...re.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...E.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function se({createGlobalStyles:e},{colorPalette:t=T}={}){e`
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
      ${oe()}
      ${j({})}
      ${O()}
      ${k(t)}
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
      ${A()}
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
  `}function N(e){let t=te(),n=w({target:window.document.getElementById(`bau-css`)});return se(n),{bau:t,...n,tr:e=>e,window,...e}}var P=({context:e,LayoutDefault:t})=>{let{bau:n,window:r,config:i,stores:a}=e,o=n.state(void 0),s;return({router:e})=>{let n=r.location.pathname.replace(i.base,``)||`/`,{title:c,component:l,Layout:u=t}=e.resolve({pathname:n});s!=u&&(s=u,r.document.getElementById(`app`)?.replaceChildren(u({componentState:o}))),o.val=l({}),a.router.pathname.val=n,r.document.title=`${c} · Kanban`}},F=`:is(${[`neutral`,`primary`,`success`,`danger`,`warning`].map(e=>`.${e}`).join(`, `)})`,I={sm:12,md:16,lg:24};function L(e,t={}){let{bau:n,css:r,keyframes:i}=e,{svg:a,circle:o}=n.tagsNS(`http://www.w3.org/2000/svg`),s=r`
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
    &${F} {
      background-color: transparent;
    }
    &:is(.plain, .outline)${F} .path {
      stroke: var(--accent-text);
    }
    &.outline${F} {
      border: none;
    }
    &.solid${F} {
      background-color: transparent;
      & .path {
        stroke: var(--font-color-inverse);
      }
    }
  `;return function({size:e=t.size??`md`,color:n=t.color??`primary`,variant:r=t.variant??`outline`,visibility:i=!0,...c}={}){return a({"aria-label":`Loading`,...c,class:{deps:[i],renderProp:()=>e=>[`spinner`,s,n,r,e==0?``:`visibility`,t.class,c.class]},role:`progressbar`,width:I[e],height:I[e],viewBox:`0 0 50 50`},o({class:`path`,cx:`25`,cy:`25`,r:`20`,fill:`none`,"stroke-width":`5`}))}}function ce(e,t={}){let{bau:n,css:r}=e,i=r`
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
    &.outline${F} {
      border: 1px solid var(--color-border-subtle);
      box-shadow: var(--shadow-s);
      color: var(--accent-text);
    }
    &.plain${F} {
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
  `;return function(...e){let[{size:r=t.size??`md`,variant:a=t.variant??`none`,color:o=t.color??`none`,href:s,...c},l]=x(e);return(s?n.tags.a:n.tags.button)({...!s&&{type:`button`},...c,class:[`button`,a,r,o,i,t.class,c.class],href:s},l)}}var le={danger:`⚠`,warning:`⚠`,success:`✔`,primary:`ⓘ`,neutral:`ⓘ`};function R(e,t={}){let{bau:n,css:r}=e,{div:i,span:a}=n.tags,o=r`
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
      &:is(.plain, .outline)${F} .icon {
        color: var(--accent-text);
      }
      &.outline${F} {
        border: 1px solid var(--accent-border);
      }
    }
  `,s=ce(e),c=({onclick:e})=>s({"aria-label":`Close`,onclick:e,class:`button-close`},`✖`);return function(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:s=t.color??`neutral`,onRemove:l,...u},d]=x(e);return i({...u,class:[`alert`,`alert-${r}`,t.class,r,s,n,o,u.class],role:`alert`},a({class:`icon`,"aria-hidden":`true`},le[s]),i({class:`content`},d),l&&c({onclick:l}))}}function z(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,a=L(e,{size:`lg`}),o=R(e,{color:`danger`}),s=()=>i({class:r`
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        `},a({visibility:!0})),c=e=>o(e.message);return function({getModule:r,loading:a=t.loading??s,error:o=t.error??c,props:l={}}){let u=n.state(void 0),d=n.state(!1);return r().then(t=>{u.val=t.default(e)(l)}).catch(e=>{d.val=e.message}),i({"aria-busy":()=>!u.val&&!d.val},()=>d.val?o({message:d.val}):u.val??a())}}var B=`modulepreload`,ue=function(e){return`/bau/frontendmentor/kanban-task-management/`+e},V={},H={},U=function(e){return e.pathname.endsWith(`.css`)},de=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},W=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=ue(t,n);let r=s(t),i=U(r);return de(V,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?H[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:B,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete H[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(H[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},G=({context:e})=>{let{board:t}=e.stores,n=z(e);return[{path:``,action:()=>({title:t.boards.val[0]?.name??`Kanban`,component:()=>n({getModule:()=>W(()=>import(`./pageBoard-Cr_4hJ1g.js`),[])})})},{path:`board`,action:()=>({title:`Page not found`,component:()=>n({getModule:()=>W(()=>import(`./pageNotFound-DmWXk5dK.js`),[])})}),children:[{path:`(?<boardId>[^/]+)`,action:({match:e})=>{let r=decodeURIComponent(e.groups.boardId);return{title:t.getBoard(r)?.name??`Board not found`,component:()=>n({getModule:()=>W(()=>import(`./pageBoard-Cr_4hJ1g.js`),[]),props:{boardId:r}})}}}]}]},K=({context:e})=>{let t=z(e);return{title:`Page not found`,component:()=>t({getModule:()=>W(()=>import(`./pageNotFound-DmWXk5dK.js`),[])})}},q={boards:[{id:`product-launch`,name:`Product Launch`,columns:[{id:`todo`,name:`Todo`,tasks:[{id:`t-pricing-page`,title:`Design the pricing page`,description:`Three plans, a monthly / yearly switch and a comparison table. Check the copy with marketing before the hand-off.`,subtasks:[{id:`s1`,title:`Wireframe`,isCompleted:!0},{id:`s2`,title:`High fidelity mockup`,isCompleted:!1},{id:`s3`,title:`Review with marketing`,isCompleted:!1}]},{id:`t-onboarding-email`,title:`Write the onboarding emails`,description:`A welcome email, a tips email on day 3 and a check-in on day 7.`,subtasks:[{id:`s1`,title:`Welcome email`,isCompleted:!1},{id:`s2`,title:`Day 3 tips`,isCompleted:!1},{id:`s3`,title:`Day 7 check-in`,isCompleted:!1}]},{id:`t-analytics`,title:`Set up product analytics`,description:``,subtasks:[{id:`s1`,title:`Pick the events to track`,isCompleted:!1},{id:`s2`,title:`Add the tracking calls`,isCompleted:!1}]}]},{id:`doing`,name:`Doing`,tasks:[{id:`t-signup-flow`,title:`Build the sign up flow`,description:`Email and password, with a confirmation link. Social sign in comes later.`,subtasks:[{id:`s1`,title:`Sign up form`,isCompleted:!0},{id:`s2`,title:`Confirmation email`,isCompleted:!0},{id:`s3`,title:`Error states`,isCompleted:!1}]},{id:`t-landing-copy`,title:`Finish the landing page copy`,description:``,subtasks:[{id:`s1`,title:`Hero`,isCompleted:!0},{id:`s2`,title:`Features`,isCompleted:!1}]}]},{id:`done`,name:`Done`,tasks:[{id:`t-brand`,title:`Choose the brand colors`,description:``,subtasks:[{id:`s1`,title:`Moodboard`,isCompleted:!0},{id:`s2`,title:`Contrast check`,isCompleted:!0}]},{id:`t-domain`,title:`Buy the domain name`,description:``,subtasks:[]}]}]},{id:`marketing-plan`,name:`Marketing Plan`,columns:[{id:`ideas`,name:`Ideas`,tasks:[{id:`t-podcast`,title:`Pitch three podcasts`,description:`Shows our customers listen to: ask in the next survey.`,subtasks:[{id:`s1`,title:`Shortlist the shows`,isCompleted:!1},{id:`s2`,title:`Write the pitch`,isCompleted:!1}]},{id:`t-case-study`,title:`Write a customer case study`,description:``,subtasks:[]}]},{id:`planned`,name:`Planned`,tasks:[{id:`t-launch-post`,title:`Launch blog post`,description:`The story of the product, with screenshots and a short video.`,subtasks:[{id:`s1`,title:`Outline`,isCompleted:!0},{id:`s2`,title:`Draft`,isCompleted:!1},{id:`s3`,title:`Screenshots`,isCompleted:!1}]}]},{id:`published`,name:`Published`,tasks:[]}]},{id:`roadmap`,name:`Roadmap`,columns:[{id:`now`,name:`Now`,tasks:[{id:`t-teams`,title:`Teams and invitations`,description:``,subtasks:[{id:`s1`,title:`Invite by email`,isCompleted:!1},{id:`s2`,title:`Roles`,isCompleted:!1}]}]},{id:`next`,name:`Next`,tasks:[{id:`t-mobile`,title:`Mobile app`,description:``,subtasks:[]}]},{id:`later`,name:`Later`,tasks:[]}]}]},J=`kanban:v1`,Y=()=>Math.random().toString(36).slice(2,10),fe=e=>e.toLowerCase().normalize(`NFKD`).replace(/[̀-ͯ]/g,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`board`,pe=(e,t)=>e.trim().toLowerCase()==t.trim().toLowerCase();function me(e){let{bau:t,window:n}=e,r=t.state((()=>{try{let e=n.localStorage.getItem(J);if(e)return JSON.parse(e).boards}catch{}return structuredClone(q.boards)})()),i=()=>{try{n.localStorage.setItem(J,JSON.stringify({boards:r.val}))}catch{}},a=e=>{r.val=e,i()},o=(e,t)=>a(r.val.map(n=>n.id==e?t(n):n)),s=(e,t,n)=>({...e,columns:e.columns.map(e=>({...e,tasks:e.tasks.map(e=>e.id==t?n(e):e)}))}),c=e=>r.val.find(t=>t.id==e),l=(e,t)=>r.val.some(n=>n.id!=t&&pe(n.name,e)),u=(e,t=[])=>e.map(({id:e,name:n})=>{let r=t.find(t=>t.id==e);return r?{...r,name:n.trim()}:{id:Y(),name:n.trim(),tasks:[]}}),d=({name:e,columns:t})=>{let n=fe(e),i=n;for(let e=2;c(i);e++)i=`${n}-${e}`;return a([...r.val,{id:i,name:e.trim(),columns:u(t)}]),i},f=(e,{name:t,columns:n})=>o(e,e=>({...e,name:t.trim(),columns:u(n,e.columns)})),p=e=>a(r.val.filter(t=>t.id!=e)),m=(e,t)=>{for(let n of e.columns){let e=n.tasks.find(({id:e})=>e==t);if(e)return{task:e,column:n}}},h=(e,t=[])=>e.map(({id:e,title:n})=>{let r=t.find(t=>t.id==e);return{id:r?.id??Y(),title:n.trim(),isCompleted:r?.isCompleted??!1}}),g=(e,{title:t,description:n,subtasks:r,columnId:i})=>{let a={id:Y(),title:t.trim(),description:n.trim(),subtasks:h(r)};return o(e,e=>({...e,columns:e.columns.map(e=>e.id==i?{...e,tasks:[...e.tasks,a]}:e)})),a.id},_=(e,t,{title:n,description:r,subtasks:i,columnId:a})=>{o(e,e=>{let o=s(e,t,e=>({...e,title:n.trim(),description:r.trim(),subtasks:h(i,e.subtasks)}));return b(o,t,a)})},v=(e,t)=>o(e,e=>({...e,columns:e.columns.map(e=>({...e,tasks:e.tasks.filter(({id:e})=>e!=t)}))})),y=(e,t,n,r)=>o(e,e=>s(e,t,e=>({...e,subtasks:e.subtasks.map(e=>e.id==n?{...e,isCompleted:r}:e)}))),b=(e,t,n,r)=>{let i=m(e,t);if(!i||i.column.id==n&&r==null)return e;let a=e.columns.map(e=>({...e,tasks:e.tasks.filter(({id:e})=>e!=t)}));return{...e,columns:a.map(e=>{if(e.id!=n)return e;let t=[...e.tasks];return t.splice(r??t.length,0,i.task),{...e,tasks:t}})}};return{boards:r,getBoard:c,nameUsed:l,addBoard:d,updateBoard:f,deleteBoard:p,findTask:m,addTask:g,updateTask:_,deleteTask:v,setSubtask:y,moveTask:(e,t,n,r)=>o(e,e=>b(e,t,n,r))}}function he(e){let{window:t,bau:n,config:r}=e;return{pathname:n.state(t.location.pathname.replace(r.base,``)||`/`)}}function ge(e,t={}){let{bau:n,css:r,window:i}=e,{dialog:a,div:o}=n.tags,s=r`
    margin: auto;
    padding: 1rem;
    box-shadow: var(--shadow-s);
    background-color: var(--background-color);
    border-radius: var(--global-radius);
    min-width: 400px;
    border: 0px;
    overflow: hidden;

    &,
    &::backdrop {
      transition: display 0.3s allow-discrete, overlay 0.3s allow-discrete,
        opacity 0.3s;
      opacity: 0;
    }
    &[open],
    &[open]::backdrop {
      opacity: 1;
      @starting-style {
        opacity: 0;
      }
    }

    > form {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      height: 100%;
      max-height: 96vh;
      max-width: 96vw;
      & > header {
        display: flex;
        flex-direction: row;
        align-items: center;
        justify-content: flex-start;
        gap: 1rem;
      }
      & > main,
      > section,
      > article {
        overflow-y: auto;
        flex-grow: 1;
      }
      & > footer {
        display: flex;
        justify-content: flex-end;
        gap: 1rem;
      }
    }
    &.sm {
      max-height: 50vh;
      max-width: 50vw;
    }
    &.lg {
      height: 96vh;
      width: 96vw;
    }
    &.modal:is(.plain, .outline, .soft)${F} {
      color: inherit;
    }
  `;return function(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...c},l]=x(e),u=()=>p.id||`modal`,d=()=>new URLSearchParams(i.location.search).get(`modal`)==u(),f=()=>{d()&&!p.open?p.showModal():!d()&&p.open&&p.close()},p=a({...c,bauMounted:()=>{f(),i.addEventListener(`popstate`,f)},bauUnmounted:()=>{i.removeEventListener(`popstate`,f)},class:[`modal`,s,o,r,n,t?.class,c?.class]},l);return new MutationObserver(e=>{if(!e.some(({attributeName:e})=>e==`open`)||p.open==d())return;let t=new URLSearchParams(i.location.search);p.open?t.set(`modal`,u()):t.delete(`modal`);let n=t.toString();i.history.pushState(``,``,n?`?${n}`:i.location.pathname+i.location.hash)}).observe(p,{attributes:!0}),p}}var _e=(e,t,n)=>{t.val=n,queueMicrotask(()=>e.showModal())},X=e=>e.currentTarget.closest(`dialog`)?.close();function Z(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,a=ge(e,{class:[r`
    &.modal {
      position: fixed;
      inset: 0;
      margin: auto;
      width: min(30rem, calc(100% - 2rem));
      min-width: 0;
      overflow: auto;
      max-height: calc(100% - 2rem);
      padding: 0;
      border: none;
      border-radius: var(--radius);
      background-color: var(--surface);
      color: var(--text);
      box-shadow: var(--shadow);
      &::backdrop {
        background-color: var(--backdrop);
      }
      & > .dialog-body {
        display: flex;
        flex-direction: column;
        gap: 1.5rem;
        padding: 1.5rem;
        @media (min-width: 40rem) {
          padding: 2rem;
        }
      }
      /* A menu under the mobile header, its items edge to edge */
      &.flush {
        margin-top: 5rem;
        width: min(16.5rem, calc(100% - 2rem));
        & > .dialog-body {
          padding: 1rem 0;
        }
      }
      /* The title, and its actions like a menu */
      & header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
      }
      /* The buttons: stacked on a phone, side by side on a larger screen */
      & footer {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        @media (min-width: 40rem) {
          flex-direction: row;
          & > * {
            flex: 1;
          }
        }
      }
      & h2 {
        font-size: 1.125rem;
        font-weight: 700;
        line-height: 1.3;
      }
    }
  `,t.class]});return function(...e){let[t,n]=x(e);return a({id:`dialog`,...t,onclick:e=>{let t=e.currentTarget;e.target==t&&t.close()}},i({class:`dialog-body`},n))}}var ve=(e,t)=>{for(let[e,n]of t)e.setCustomValidity(n(e.value));let n=e.checkValidity();return t.find(([e])=>!e.validity.valid)?.[0].focus(),n};function ye(e){let{bau:t}=e,{div:n,span:r}=t.tags;return function({id:e,control:i}){let a=t.state(``);return n({class:`input-wrap`},i({id:e,"aria-invalid":()=>String(!!a.val),"aria-describedby":`${e}-error`,oninvalid:e=>{e.preventDefault(),a.val=e.target.validationMessage},oninput:e=>{e.target.setCustomValidity(``),a.val=``}}),r({class:`input-error`,id:`${e}-error`},a))}}var be={board:`<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M15 4v9"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,more:`<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>`,chevronDown:`<path d="m6 9 6 6 6-6"/>`,cross:`<path d="M6 6l12 12M18 6 6 18"/>`,eyeOff:`<path d="M3 3l18 18M10.6 5.1A9.8 9.8 0 0 1 12 5c5 0 8.5 4.5 9.5 7a13 13 0 0 1-3 4.2M6.6 6.6C4.4 8 3 10.2 2.5 12c1 2.5 4.5 7 9.5 7 1.8 0 3.4-.6 4.7-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2"/>`,eye:`<path d="M2.5 12C3.5 9.5 7 5 12 5s8.5 4.5 9.5 7c-1 2.5-4.5 7-9.5 7s-8.5-4.5-9.5-7Z"/><circle cx="12" cy="12" r="3"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,moon:`<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>`};function Q(e,t=16){let n=document.createElement(`template`);return n.innerHTML=`<svg class="icon" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${be[e]}</svg>`,n.content.firstElementChild}var xe=0,Se=(e,t)=>{let n=e.elements.namedItem(t);return n?n instanceof RadioNodeList?[...n]:[n]:[]};function Ce(e){let{bau:t,css:n}=e,{div:r,input:i,button:a,ul:o,li:s,p:c}=t.tags,l=ye(e),u=n`
    display: flex;
    flex-direction: column;
    gap: 0.75rem;
    & li {
      display: flex;
      align-items: flex-start;
      gap: 0.5rem;
    }
    & .icon-button {
      flex-shrink: 0;
      &:hover {
        color: var(--danger);
        background: none;
      }
    }
  `;return function({label:e,name:n,addLabel:d,itemLabel:f,items:p,placeholders:m}){let h=`list-field-${++xe}`,g=t.state(p),_=0,v=!1,y=e=>Se(e.currentTarget.form,n).map(e=>({id:e.dataset.id||void 0,value:e.value})),b=e=>{v=!1,g.val=[...y(e),{value:``,focus:!0}]},ee=(e,t)=>{let n=y(e).filter((e,n)=>n!=t),r=n[Math.min(t,n.length-1)];r&&(r.focus=!0),v=!r,g.val=n},x=({id:e,value:t,autofocus:r=!1,focus:o=!1},c)=>s(l({id:`${h}-${++_}`,control:a=>i({...a,name:n,"data-id":e??``,"aria-label":`${f} ${c+1}`,class:`input`,type:`text`,value:t,placeholder:m[c%m.length],autofocus:r,bauMounted:o?({element:e})=>e.focus():void 0})}),a({type:`button`,class:`icon-button`,"aria-label":`Remove ${f.toLowerCase()} ${c+1}`,onclick:e=>ee(e,c)},Q(`cross`,16)));return r({class:`field`},c({class:`field-label`,id:h},e),()=>r({style:`display: contents`},o({class:u,role:`list`,"aria-labelledby":h},g.val.map(x)),a({type:`button`,class:`btn btn-secondary btn-block`,onclick:b,bauMounted:({element:e})=>v&&e.focus()},Q(`plus`,12),d)))}}var we=0;function Te(e){let{bau:t}=e,{div:n,label:r,input:i,textarea:a}=t.tags,o=ye(e);return function({label:e,multiline:t=!1,...s}){let c=`text-field-${++we}`;return n({class:`field`},r({for:c},e),o({id:c,control:e=>t?a({...e,class:`input`,...s}):i({...e,class:`input`,type:`text`,...s})}))}}function Ee(e){let{bau:t,stores:n,navigate:r}=e,{form:i,h2:a,button:o,div:s,header:c,footer:l}=t.tags,{board:u}=n,d=Z(e),f=Te(e),p=Ce(e),m=({board:e,addColumn:t=!1})=>i({method:`dialog`,novalidate:!0,onsubmit:t=>{let n=t.currentTarget,{boardName:i}=n.elements,a=Se(n,`column`);if(!ve(n,[[i,t=>t.trim()?u.nameUsed(t,e?.id)?`Already used`:``:`Can't be empty`],...a.map((e,t)=>[e,e=>e.trim()?a.slice(0,t).some(t=>pe(t.value,e))?`Already used`:``:`Can't be empty`])]))return t.preventDefault();let o={name:i.value,columns:a.map(e=>({id:e.dataset.id||void 0,name:e.value}))};e?u.updateBoard(e.id,o):r(`/board/${u.addBoard(o)}`)},style:`display: contents`},c(a(e?`Edit Board`:`Add New Board`)),f({label:`Board Name`,name:`boardName`,value:e?.name,placeholder:`e.g. Web Design`,autofocus:!t}),p({label:`Board Columns`,name:`column`,addLabel:`Add New Column`,itemLabel:`Column`,items:e?[...e.columns.map(({id:e,name:t})=>({id:e,value:t})),...t?[{value:``,autofocus:!0}]:[]]:[{value:`Todo`},{value:`Doing`}],placeholders:[`e.g. Todo`,`e.g. Doing`,`e.g. Done`]}),l(o({type:`submit`,class:`btn btn-primary btn-block`},e?`Save Changes`:`Create New Board`)));return function({content:e}){return d({id:`board-form`,"aria-label":()=>e.val?.board?`Edit Board`:`Add New Board`},t.bind({deps:[e],render:()=>e=>e?m(e):s()}))}}function De(e){let{bau:t,css:n,window:r}=e,{div:i,button:a}=t.tags,o=t.state(r.document.documentElement.dataset.theme),s=n`
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    min-height: 3rem;
    border-radius: var(--radius);
    background-color: var(--bg);
    color: var(--muted);
    & [role="switch"] {
      position: relative;
      width: 2.5rem;
      height: 1.25rem;
      padding: 0;
      border: none;
      border-radius: 999px;
      background-color: var(--accent);
      cursor: pointer;
      &:hover {
        background-color: var(--accent-hover);
      }
      &::after {
        content: "";
        position: absolute;
        top: 3px;
        left: 3px;
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background-color: #fff;
        transition: translate 0.2s;
      }
      &[aria-checked="true"]::after {
        translate: 1.25rem 0;
      }
    }
  `,c=()=>{o.val=o.val==`dark`?`light`:`dark`,r.document.documentElement.dataset.theme=o.val;try{r.localStorage.setItem(`kanban:theme`,o.val)}catch{}};return function(){return i({class:s},Q(`sun`,18),a({type:`button`,role:`switch`,"aria-label":`Dark theme`,"aria-checked":()=>String(o.val==`dark`),onclick:c}),Q(`moon`,16))}}function Oe(e){let{bau:t,css:n,config:r,stores:i}=e,{nav:a,h2:o,ul:s,li:c,a:l,button:u,div:d}=t.tags,{board:f,router:p}=i,m=De(e),h=n`
    display: flex;
    flex-direction: column;
    gap: 1rem;
    min-height: 0;
    & h2 {
      padding: 0 1.5rem 0 2rem;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.2em;
      color: var(--muted);
      text-transform: uppercase;
    }
    & nav {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      min-height: 0;
    }
    & ul {
      overflow-y: auto;
    }
    & a,
    & .new-board {
      display: flex;
      align-items: center;
      gap: 1rem;
      width: calc(100% - 1.5rem);
      min-height: 3rem;
      padding: 0 1.5rem 0 2rem;
      border: none;
      border-radius: 0 999px 999px 0;
      background: none;
      color: var(--muted);
      font-size: 0.9375rem;
      font-weight: 700;
      text-decoration: none;
      cursor: pointer;
      &:hover {
        background-color: var(--accent-subtle);
        color: var(--accent);
      }
    }
    & a[aria-current="page"] {
      background-color: var(--accent);
      color: #fff;
    }
    & .new-board {
      color: var(--accent);
    }
    & .theme {
      margin: auto 1.5rem 0;
    }
  `,g=()=>{let e=p.pathname.val.match(/^\/board\/([^/]+)/);return e?decodeURIComponent(e[1]):f.boards.val[0]?.id};return function({onCreateBoard:e}){return d({class:h},a({"aria-labelledby":`boards-title`},o({id:`boards-title`},()=>`All boards (${f.boards.val.length})`),()=>s({role:`list`,"aria-label":`Boards`},f.boards.val.map(e=>c(l({href:`${r.base}/board/${encodeURIComponent(e.id)}`,"aria-current":()=>g()==e.id?`page`:`false`,onclick:X},Q(`board`,16),e.name)))),u({type:`button`,class:`new-board`,onclick:t=>{X(t),e()}},Q(`board`,16),`+ Create New Board`)),d({class:`theme`},m()))}}function ke(e){let{bau:t,css:n,config:r}=e,{a:i,span:a}=t.tags,o=n`
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    color: var(--text);
    text-decoration: none;
    font-size: 1.5rem;
    font-weight: 800;
    letter-spacing: -0.02em;
    & .mark {
      display: inline-flex;
      align-items: flex-start;
      gap: 3px;
      height: 25px;
      & i {
        width: 6px;
        border-radius: 2px;
        background-color: var(--accent);
      }
      & i:nth-child(1) {
        height: 25px;
      }
      & i:nth-child(2) {
        height: 17px;
        opacity: 0.75;
      }
      & i:nth-child(3) {
        height: 11px;
        opacity: 0.5;
      }
    }
  `,s=()=>a({class:`mark`,"aria-hidden":`true`},t.tags.i(),t.tags.i(),t.tags.i());return function({markOnly:e=!1}={}){return i({class:o,href:`${r.base}/`,"aria-label":e?`Kanban, home`:void 0},s(),e?``:`kanban`)}}function Ae(e){let{bau:t,css:n}=e,{div:r,aside:i,main:a,button:o}=t.tags,s=Oe(e),c=Z(e,{class:`flush`}),l=Ee(e),u=ke(e),d=t.state(!1),f=n`
    display: grid;
    grid-template-columns: 1fr;
    height: 100vh;
    height: 100dvh;
    & > aside {
      display: none;
    }
    & > main {
      min-width: 0;
      min-height: 0;
    }
    @media (min-width: 40rem) {
      grid-template-columns: var(--sidebar-width) 1fr;
      &.sidebar-hidden {
        grid-template-columns: 1fr;
        & > aside {
          display: none;
        }
      }
      & > aside {
        display: flex;
        flex-direction: column;
        gap: 2rem;
        min-height: 0;
        padding-bottom: 2rem;
        border-right: 1px solid var(--line);
        background-color: var(--surface);
      }
    }
    & .logo {
      display: flex;
      align-items: center;
      height: var(--header-height);
      padding: 0 2rem;
      flex-shrink: 0;
    }
    & .sidebar-nav {
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      & > * {
        flex: 1;
      }
    }
    & .hide-sidebar {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      width: calc(100% - 1.5rem);
      min-height: 3rem;
      padding: 0 1.5rem 0 2rem;
      border: none;
      border-radius: 0 999px 999px 0;
      background: none;
      color: var(--muted);
      font-size: 0.9375rem;
      font-weight: 700;
      cursor: pointer;
      &:hover {
        background-color: var(--accent-subtle);
        color: var(--accent);
      }
    }
    & .show-sidebar {
      display: none;
    }
    @media (min-width: 40rem) {
      &.sidebar-hidden .show-sidebar {
        display: grid;
        place-items: center;
        position: fixed;
        left: 0;
        bottom: 2rem;
        z-index: 10;
        width: 3.5rem;
        height: 3rem;
        border: none;
        border-radius: 0 999px 999px 0;
        background-color: var(--accent);
        color: #fff;
        cursor: pointer;
        &:hover {
          background-color: var(--accent-hover);
        }
      }
    }
  `,p=t.state(void 0),m=l({content:p}),h=()=>_e(m,p,{}),g=c({id:`boards-menu`,"aria-label":`Boards`},s({onCreateBoard:h}));e.openBoardsMenu=()=>g.showModal();let _=!1,v=({element:e})=>_&&e.focus(),y=e=>{_=!0,d.val=e};return function({componentState:e}){return r({class:()=>[f,d.val?`sidebar-hidden`:``]},i({"aria-label":`Sidebar`},r({class:`logo`},u()),r({class:`sidebar-nav`},s({onCreateBoard:h})),()=>d.val?r():o({type:`button`,class:`hide-sidebar`,bauMounted:v,onclick:()=>y(!0)},Q(`eyeOff`,18),`Hide Sidebar`)),a({id:`main`},()=>e.val??r()),()=>d.val?o({type:`button`,class:`show-sidebar`,"aria-label":`Show Sidebar`,bauMounted:v,onclick:()=>y(!1)},Q(`eye`,18)):r(),g,m)}}var je={base:`/bau/frontendmentor/kanban-task-management/`.replace(/\/$/,``)},$=N({config:je});$.stores={board:me($),router:he($)},$.navigate=e=>window.history.pushState({},``,`${je.base}${e}`),o({routes:G({context:$}),notFoundRoute:K({context:$}),onLocationChange:P({context:$,LayoutDefault:Ae($)})});export{Se as a,X as c,Ce as i,Z as l,Ee as n,Q as o,Te as r,ve as s,ke as t,_e as u};