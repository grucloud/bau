const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pageAllItems-ChFAqEis.js","assets/empty-CLaLAxTj.js","assets/pageDigest-CEPVJuDh.js","assets/pageSaved-BDa2T98R.js","assets/pageCategory-B90FlDgY.js","assets/pageNotFound-DhtTDFNu.js","assets/pageFeedView-DFFs7eDY.js","assets/pageSearch-BUHU3Ivp.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=(e,t)=>({...e,paths:[...t,e.path]}),t=({paths:n=[],routes:r})=>r.flatMap(({children:r,...i})=>{let a=e(i,n);return r?[a,...t({paths:[...n,i.path],routes:r})]:a}),n=({paths:e})=>{let t=e.map(e=>e instanceof RegExp?e.source:e).map(e=>String.raw`\/${e}`).join(``);return RegExp(`^${t}$`)},r=({routes:e=[],notFoundRoute:r})=>{let i=t({routes:e}).map(e=>({...e,regex:n(e)}));return{resolve:({pathname:e})=>{let t=i.find(({regex:t})=>t.test(e));return t?t.action({match:e.match(t.regex)}):r}}},i=/^[\0-\x20]*[a-z][a-z\d+.-]*:/i,a=(e,t)=>{let{defaultPrevented:n,button:r,metaKey:a,ctrlKey:o,shiftKey:s,altKey:c}=e;if(n||r||a||o||s||c)return!1;let l=t.getAttribute(`href`),{target:u,origin:d,pathname:f,search:p,hash:m}=t,{location:h}=window;return!!l&&!i.test(l)&&(!u||u==`_self`)&&!t.hasAttribute(`download`)&&d==h.origin&&!(m&&f==h.pathname&&p==h.search)};function o({routes:e,notFoundRoute:t,onLocationChange:n}){let i=window.location.pathname,o=()=>{i!=window.location.pathname&&(i=window.location.pathname,n({router:s}))},s=r({routes:e,notFoundRoute:t});window.addEventListener(`popstate`,o);let c=e=>new Proxy(e,{apply:(e,t,n)=>{e.apply(t,n),o()}});return window.history.pushState=c(window.history.pushState),window.history.replaceState=c(window.history.replaceState),document.addEventListener(`click`,e=>{let t=e.target.closest?.(`a`);if(!t||!a(e,t))return;let n=t.getAttribute(`href`);history.pushState({},null,n),n[0]!=`?`&&window.scrollTo({top:0,left:0}),e.preventDefault()}),n({router:s}),s}var s=Array.isArray,c=e=>Object.prototype.toString.call(e).slice(8,-1),l=Object.getPrototypeOf,u=e=>{if(typeof e!=`object`||!e||s(e))return!1;let t=l(e);return(t===Object.prototype||t===null)&&typeof e[Symbol.toStringTag]!=`string`||c(e)==`Object`},d=e=>typeof e==`function`&&(l(e)===Function.prototype||c(e)==`Function`),f=e=>s(e)||u(e),p=e=>h(e)?e.rawVal:e,m=e=>s(e)?e:[e],h=e=>e?.__isState,g=e=>e?._bauRaw??e,_=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},v=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],y=v.slice(0,5),b=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],x=Object.freeze({}),S=e=>!h(e[0])&&u(e[0])?[e[0],e.slice(1)]:[{},e];function C(e){let t=e?.window??window,{document:n}=t,r=new Set,i=[],a,o=e=>n.createElement(e),c=e=>t.requestAnimationFrame(e),S=e=>s(e)?e:[],C=(e,t,n)=>{let r=a;a=t;try{return e(n)}catch(e){return console.error(e),n}finally{a=r}},w=0,T=!1,E=e=>{let{element:t}=e;return(s(t)?t[0]:t)?.isConnected?(e.detachedAt=-1,!0):e.detachedAt!==-1&&(e.detachedAt??=w,e.detachedAt==w&&(T=!0))},D=new Set,O=!1,ee=()=>{O||(O=!0,c(()=>t.setTimeout(k)))},k=()=>{O=!1,w++,T=!1,r.forEach(e=>{let{bindings:t}=e,n=0;for(let e of t)E(e)&&(t[n++]=e);t.length=n,!n&&!e.computed&&r.delete(e)}),T&&(O=!0,t.setTimeout(k,100))},A=0,j=!1,M=(e,t)=>{!i.length&&(j?c(te):queueMicrotask(te)),i.push([e,t,++A]);for(let t of e.listeners)t.state.dirty=!0},te=()=>{let e=0,t=i.length;do{for(let n of new Set(i.slice(e,t).flatMap(([e])=>e.listeners)))B(n.computed,n.state);e=t,t=i.length}while(e<t);let n=i;i=[];let r=D;D=new Set,j=!0;let a=new Map;for(let[e,t,r]of n)for(let n of e.bindings)r<=n.since||(n.renderItem?(a.has(n)||a.set(n,{state:e,ops:[]}),a.get(n).ops.push(t)):a.set(n,t));let o=(e,t)=>{e.op=t;try{P(e)}catch(e){console.error(e)}};for(let[e,t]of a){if(!e.renderItem){o(e,t);continue}let{state:n,ops:i}=t;i=i.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),i.every(e=>e[0]==`setItem`&&e[4].length>1)?o(e,[`setItems`,void 0,i]):!r.size&&i.every(e=>e[0]==`setItem`&&e[4].length==1)&&S(n.rawVal).length==e.element.children.length?o(e,[`setIndexes`,void 0,i,n.rawVal]):i.length==1&&y.includes(i[0][0])?o(e,i[0]):o(e,[`assign`,S(n.rawVal),r])}j=!1,ee()},N=(e,t)=>{h(t)&&e.dep!==t&&!e.depSet?.has(t)&&(e.dep===void 0?e.dep=t:(e.depSet??=new Set).add(t),r.add(t),t.bindings.push(e))},ne=e=>{let t=a;a=e.tracker??={g:{add:t=>N(e,t)}};try{return e.renderInferred({element:e.element})}finally{a=t}},P=e=>{let{deps:t,element:n,renderInferred:r,render:i,renderItem:a,isAttribute:o,op:s=[]}=e,[c,l,u,d]=s;if(c&&a)ie(n,u,(...e)=>R(a(...e)),l,d,a.key)[c]?.call();else{let s=r?ne(e):i({element:n,renderItem:a})(...t.map(p));if(s!==n&&!o){let t=m(e.element=R(s)),r=m(n);if(r.length==1)r[0].replaceWith(...t);else{let e=new Set(t);r[0].before(...t);for(let t of r)e.has(t)||t.remove()}}}},F=(e,t,n=[],r)=>({get(i,o,s){if(a?.g?.add(e),o===`_bauRaw`)return i;if(o===`_bauPath`)return n;let c=i[o],l=c?._bauPath;if(l?!n.length&&l[0]!==o:!h(c)&&f(c)){let a=g(c);i[o]=new Proxy(a,F(e,t,[...n,o],r??a))}else if(v.includes(o)){let r=i[o];return(...a)=>{let s=r.apply(i,a);return M(e,[o,s,a,t,n]),s}}return Reflect.get(i,o,s)},set(i,a,o,s){let c=Reflect.set(i,a,o,s),l=[...n,a],u=g(t);if(r&&g(u[l[0]])!==r){let t=u.findIndex?.(e=>g(e)===r);if(!(t>=0))return M(e),c;l[0]=``+t}let d=u;for(let e of l.slice(0,-1))D.add(d=g(d[e]));return M(e,[`setItem`,c,{prop:a,value:o},t,l]),c}}),re=(e,t)=>new Proxy(t,F(e,t)),ie=(e,t,n,r,i,a)=>{let o=(e,t,r)=>e.bauUpdate?e.bauUpdate(e,t):e.replaceWith(n(t,r)),s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n);return{assign:()=>{if(!r.length)return e.textContent=``;let i=[...e.children],o=new Map;i.forEach((e,t)=>{let n=e._bauKey;o.has(n)?o.get(n).push(t):o.set(n,[t])});let c=[],l=t,u=[],d=Array.from(r,(e,t)=>{let r=a(e),s=o.get(r)?.shift();return s!=null&&l.has(g(e))&&(i[s].bauUpdate?i[s].bauUpdate(i[s],e):s=void 0),s==null?(u[t]=-1,n(e,t)):(c[s]=!0,u[t]=s,i[s])});if(u.every(e=>e<0))return e.textContent=``,e.append(...d);i.forEach((e,t)=>c[t]||e.remove());let f=_(u);for(let e=d.length-1,t=null;e>=0;t=d[e--])f[e]||s(d[e],t)},setIndexes:()=>{let r=[...new Set(t.map(e=>+e[4][0]))].sort((e,t)=>e-t),o=r.map(t=>e.children[t]),c=new Map(o.map(e=>[e._bauKey,e])),l=new Set(o),u=o.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});r.forEach((e,t)=>{let r=a(i[e]),o=c.get(r);c.delete(r),l.delete(o),s(o??n(i[e],e),u[t])});for(let e of l)e.remove()},setItems:()=>{let n=new Map;for(let[,,,e,[r]]of t)n.set(+r,e[r]);let r=[...n.keys()].sort((e,t)=>e-t),i=e.firstElementChild,a=0;for(let e of r){for(;i&&a<e;a++)i=i.nextElementSibling;if(!i)break;let t=i.nextElementSibling;o(i,n.get(e),e),i=t,a++}},push:()=>{for(let r=0;r<t.length;r++)e.appendChild(n(t[r],i.length-t.length+r))},unshift:()=>e.prepend(...t.map((e,t)=>n(e,t))),pop:()=>e.lastChild?.remove(),shift:()=>e.firstChild?.remove(),splice:()=>{let{length:i}=e.children,[a,,...o]=t;a=a<0?Math.max(i+a,0):Math.min(a,i);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let t=o.map((e,t)=>n(e,a+t));c?c.before(...t):e.append(...t)}}}};class I{constructor(e,t){this.name=t?.name,this.onUpdate=t?.onUpdate,this.initVal=e,this.rawVal=e,this.valProxy=void 0,this.bindings=[],this.listeners=[],this.dirty=!1,this.computed=void 0}get val(){return a?.g?.add(this),this.computed&&this.dirty&&B(this.computed,this),this.valProxy===void 0?this.valProxy=f(this.initVal)?re(this,this.initVal):this.initVal:this.valProxy}set val(e){let t=this.rawVal;a?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,f(e)?(this.valProxy=re(this,e),M(this,[`assign`,e])):e!==t&&(this.valProxy=e,this.bindings.length+this.listeners.length&&M(this))}}I.prototype.__isState=!0;let L=(e,t)=>new I(e,t),R=e=>{if(e==null||e===!1){let e=o(`span`);return e.style.display=`none`,e}if(e.nodeType)return e;if(s(e)){let t=[];return z(t,e),t}return n.createTextNode(e)},z=(e,t)=>{for(let n of t)s(n)?z(e,n):e.push(R(n))},B=(e,t)=>{let n={g:new Set,s:new Set};t.val=C(e,n);let r={computed:e,state:t};for(let e of n.g)e===t||n.s.has(e)||e.listeners.some(e=>e.state===t)||e.listeners.push(r);t.dirty=!1},V=(e,t)=>{let n=L(void 0,t);return n.computed=e,B(e,n),n},H=()=>e=>e,U=(e,t,n=0)=>{for(let r=n;r<t.length;r++){let n=t[r];if(s(n))U(e,n);else if(n!=null){let t=h(n)?J({deps:[n],render:H}):d(n)?fe(n):R(n);s(t)?e.append(...t):e.appendChild(t)}}},W={},G=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??G(l(e),t)),K=(e,t,n)=>{let r=W[e]??={};return r[t]??=G(l(n),t)?.set??0},q=e=>s(e)?e.flat(1/0).filter(e=>e).join(` `):e,ae=(e,t,n,r,i)=>{let a=!1,o=r?n=>n!==void 0&&(e[t]=n):n=>{n=q(n),n==null?a&&e.removeAttribute(t):a&&e.getAttribute(t)===``+n||e.setAttribute(t,n),a=!0};i==1?J({deps:[n],render:()=>()=>(o(n.val),e)},!0):i==2?fe(()=>(o(n({element:e})),e),!0):J({deps:n.deps,render:()=>(...t)=>(o(n.renderProp({element:e})(...t)),e)},!0)},oe=(e,t,n=1)=>c(()=>e.isConnected?t():n&&oe(e,t,n-1)),se=(e,n)=>new t.MutationObserver((t,r)=>{t.some(t=>[...t.removedNodes].some(t=>t.contains(e)))&&(r.disconnect(),n?.({element:e}))}).observe(e.ownerDocument,{childList:!0,subtree:!0}),ce=(e,n)=>new t.MutationObserver((t,r)=>t.forEach(t=>n({record:t,element:e}))).observe(e,{childList:!0}),le=e=>new Proxy(function(t,...r){let i=!h(r[0])&&u(r[0]),a=i?r[0]:x,s=e?n.createElementNS(e,t):o(t),c=!1;for(let e in a){if(!Object.hasOwn(a,e))continue;let n=a[e];if(e==`bauUpdate`&&(s[e]=n),n==null||b.includes(e))continue;c||=e.length==9&&e.toLowerCase()==`autofocus`;let r=K(t,e,s),i=h(n)?1:d(n)&&(!e.startsWith(`on`)||n.isDerived)?2:n.renderProp?3:0;i?ae(s,e,n,r,i):r?s[e]=n:s.setAttribute(e,q(n))}return a.bauChildMutated&&ce(s,a.bauChildMutated),U(s,r,+!!i),c&&s.autofocus&&s.focus&&oe(s,()=>s.focus()),a.bauCreated?.({element:s}),(a.bauMounted||a.bauUnmounted)&&oe(s,()=>{se(s,a.bauUnmounted),a.bauMounted?.({element:s})}),s},{get:(e,t)=>e.bind(void 0,t)}),ue=(e,t,n,r)=>{e.since=A,e.element=R(n),e.isAttribute=r;for(let n of t)N(e,n);return e.element},de=[],fe=(e,t)=>{let n=de.pop()??{g:new Set},r=C(e,n,{}),i=ue({renderInferred:e},n.g,r,t);return n.g.clear(),de.push(n),i},J=({deps:e,element:t,render:n,renderItem:r},i)=>ue({deps:e,render:n,renderItem:r},e,n({element:t,renderItem:r})(...e.map(p)),i);return{tags:le(),tagsNS:le,state:L,bind:J,loop:(e,t,n,{key:r=g}={})=>{let i=(e,t)=>{let i=R(n(e,t));return i._bauKey=r(e),i};return i.key=r,J({deps:[e],render:({renderItem:e})=>n=>{for(let[r,i]of S(n).entries())t.appendChild(e(i,r));return t},renderItem:i})},derive:V,stateSet:r}}var w=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},T=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},E=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function D(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=E(i,a),s=w(o);return!n.getElementById(s)&&T(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var O=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],ee=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],k=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],A=e=>`var(--color-${e})`,j=e=>`var(--color-${e}-lightest)`,M=()=>O.map(([e])=>`
.outline.${e} {
  border: 1px solid var(--color-border);
  color: var(--font-color-base)
}
.soft.${e} {
  background-color: ${j(e)};
}
.solid.${e} {
  background-color: ${A(e)};
}
`).join(`
`),te=e=>e.map(([e])=>`
.${e} {
  --accent: var(--color-${e});
  --accent-text: var(--color-${e}-text);
  /* The edge of a field: gray for neutral, else the color */
  --accent-border: ${e==`neutral`?`var(--color-border)`:`var(--color-${e}-text)`};
  --accent-light: var(--color-${e}-light);
  --accent-lightest: var(--color-${e}-lightest);
}
`).join(`
`),N=()=>O.flatMap(([e])=>[`--color-${e}-s: var(--color-${e}-dark-s);`,`--color-${e}-text: hsl(var(--color-${e}-h), var(--color-${e}-s), 70%);`]).join(`
`),ne=e=>100-e*10,P=()=>Array(10).fill(``).map((e,t)=>`--color-gray-${t*100}: hsl(240, 5%, ${ne(t)}%);`).join(`
`),F=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),re=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...ee.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...k.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function ie({createGlobalStyles:e},{colorPalette:t=O}={}){e`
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
      ${t.map(([e,t])=>re([e,t])).join(`
`)}
      ${P()}
      ${F({})}
      ${M()}
      ${te(t)}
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
      ${N()}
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
      --brightness-hover-reverse: 70% ${F({dark:!0})};
    }
  `}function I(e){let t=C(),n=D({target:window.document.getElementById(`bau-css`)});return ie(n),{bau:t,...n,tr:e=>e,window,...e}}var L=class extends Error{constructor(e){super(e),this.name=`FeedParseError`}},R=280,z=e=>e.localName.toLowerCase().split(`:`).pop(),B=(e,t)=>e?[...e.children].filter(e=>z(e)==t.toLowerCase()):[],V=(e,...t)=>{for(let n of t){let t=B(e,n)[0];if(t)return t}},H=e=>e?.textContent?.trim()??``,U=new DOMParser,W=e=>(U.parseFromString(e,`text/html`).body.textContent??``).replace(/\s+/g,` `).trim(),G=e=>{let t=e;for(let e=0;e<2&&/[<&]/.test(t);e++)t=W(t);return t.replace(/\s+/g,` `).trim()},K=(e,t)=>e.length<=t?e:`${e.slice(0,t).replace(/\s+\S*$/,``)}…`,q=(e,t)=>{if(!e)return``;try{return new URL(e.trim(),t||void 0).href}catch{return``}},ae={UT:`+0000`,UTC:`+0000`,GMT:`+0000`,Z:`+0000`,EST:`-0500`,EDT:`-0400`,CST:`-0600`,CDT:`-0500`,MST:`-0700`,MDT:`-0600`,PST:`-0800`,PDT:`-0700`,CET:`+0100`,CEST:`+0200`,BST:`+0100`,IST:`+0530`,JST:`+0900`,AEST:`+1000`},oe=`jan feb mar apr may jun jul aug sep oct nov dec`.split(` `),se=e=>{if(!e)return;let t=e.trim().replace(/\s*\([^)]*\)\s*$/,``);if(!t)return;let n=t.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?\s*(Z|[+-]\d{2}:?\d{2})?)?$/i);if(n){let[,e,t,r,i=`00`,a=`00`,o=`00`,s]=n,c=s?s.toUpperCase()==`Z`?`Z`:s.replace(/^([+-]\d{2})(\d{2})$/,`$1:$2`):`Z`,l=Date.parse(`${e}-${t}-${r}T${i}:${a}:${o}${c}`);return isNaN(l)?void 0:l}let r=t.match(/^(?:[a-z]+,?\s+)?(\d{1,2})\s+([a-z]+)\.?\s+(\d{2,4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?\s*([a-z]+|[+-]\d{4}|[+-]\d{2}:\d{2})?$/i);if(r){let[,e,t,n,i=`0`,a=`0`,o=`0`,s=`GMT`]=r,c=oe.indexOf(t.slice(0,3).toLowerCase());if(c<0)return;let l=Number(n);l<100&&(l+=l<50?2e3:1900);let u=ae[s.toUpperCase()]??(/^[+-]\d{2}:?\d{2}$/.test(s)?s.replace(`:`,``):`+0000`),d=(u[0]==`-`?-1:1)*(Number(u.slice(1,3))*60+Number(u.slice(3,5)));return Date.UTC(l,c,Number(e),Number(i),Number(a),Number(o))-d*6e4}let i=Date.parse(t);return isNaN(i)?void 0:i},ce=e=>U.parseFromString(`<textarea>${e}</textarea>`,`text/html`).querySelector(`textarea`)?.value??e,le=new Set([`amp`,`lt`,`gt`,`quot`,`apos`]),ue=e=>e.replace(/&(?!(?:#\d+|#x[\da-f]+|[a-z][\w.-]*);)/gi,`&amp;`).replace(/&([a-z][\w.-]*);/gi,(e,t)=>{if(le.has(t))return e;let n=ce(e);return n==e||!n?`&amp;${t};`:`&#${n.codePointAt(0)};`}).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,``),de=e=>{let t=new DOMParser().parseFromString(e,`application/xml`);return t.getElementsByTagName(`parsererror`).length?void 0:t},fe=e=>{switch(z(e)){case`rss`:return`rss2`;case`feed`:return`atom`;case`rdf`:return`rdf`}},J=e=>G(e?.textContent??``),pe=e=>{if(!e)return``;if(e.getAttribute(`type`)==`xhtml`){let t=V(e,`div`)??e,n=new XMLSerializer;return[...t.childNodes].map(e=>n.serializeToString(e)).join(``).replace(/ xmlns(:\w+)?="[^"]*"/g,``)}return e.getAttribute(`type`)==`text`?(e.textContent??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).split(/\n{2,}/).map(e=>`<p>${e}</p>`).join(``):e.textContent?.trim()??``},me=(e,t)=>{let n=B(e,`link`);return q((n.find(e=>(e.getAttribute(`rel`)??`alternate`)==`alternate`)??n[0])?.getAttribute(`href`)??``,t)},he=(e,t)=>{let n=e.match(/<img[^>]+src\s*=\s*["']([^"']+)["']/i)?.[1];return n?q(n.replace(/&amp;/g,`&`),t):void 0},ge=(e,t)=>{let n=V(e,`thumbnail`)?.getAttribute(`url`);if(n)return q(n,t);for(let n of B(e,`content`)){let e=n.getAttribute(`url`);if(e&&(n.getAttribute(`medium`)==`image`||/^image\//.test(n.getAttribute(`type`)??``)))return q(e,t)}for(let n of B(e,`enclosure`)){let e=n.getAttribute(`url`);if(e&&/^image\//.test(n.getAttribute(`type`)??``))return q(e,t)}},_e=e=>G(e.match(/\(([^)]+)\)/)?.[1]??e)||void 0,ve=(e,t)=>{let n=W(e),r=t?W(t):``,i=K(n||r,R);return t?{summary:i,content:r.length>i.length+20||/<(img|pre|ul|ol|table|h\d)\b/i.test(t)?t:void 0}:{summary:i,content:n.length>R?e:void 0}},ye=(e,t)=>{let n=H(V(e,`link`)),r=V(e,`guid`),i=H(r),a=r&&r.getAttribute(`isPermaLink`)!=`false`&&/^https?:/.test(i),o=q(n||(a?i:``),t),s=V(e,`description`)?.textContent??``,c=V(e,`encoded`)?.textContent??``,{summary:l,content:u}=ve(s,c),d=G(V(e,`title`)?.textContent??``);return{guid:i||o||d,title:d||K(l,80)||`Untitled`,link:o,author:_e(H(V(e,`creator`,`author`))),published:se(H(V(e,`pubDate`,`date`,`published`,`updated`))),summary:l,content:u,image:ge(e,t)??he(c||s,t)}},be=(e,t)=>{let n=me(e,t),r=pe(V(e,`summary`)),i=pe(V(e,`content`)),{summary:a,content:o}=ve(r,i),s=J(V(e,`title`)),c=H(V(V(e,`author`),`name`));return{guid:H(V(e,`id`))||n||s,title:s||K(a,80)||`Untitled`,link:n,author:c?G(c):void 0,published:se(H(V(e,`published`,`updated`,`issued`,`modified`))),summary:a,content:o,image:ge(e,t)??he(i||r,t)}},xe=(e,t,n)=>{let r=e.documentElement,i=r&&fe(r);if(!i)throw new L(r&&z(r)==`html`?`This is a web page, not a feed`:`This is not an RSS or Atom feed`);if(i==`atom`){let e=me(r,t),a=e||t;return{format:i,title:J(V(r,`title`)),description:J(V(r,`subtitle`,`tagline`)),siteUrl:e,items:B(r,`entry`).map(e=>be(e,a)),partial:n}}let a=V(r,`channel`),o=q(H(V(a,`link`)),t),s=o||t,c=B(i==`rss2`?a:r,`item`);return{format:i,title:G(V(a,`title`)?.textContent??``),description:G(V(a,`description`)?.textContent??``),siteUrl:o,items:c.map(e=>ye(e,s)),partial:n}},Se=(e,t)=>{let n=e.replace(/^﻿/,``).trimStart().replace(/^<\?xml([^>]*?)\s+encoding\s*=\s*["'][^"']*["']/i,`<?xml$1`),r=de(n)??de(ue(n));if(r)return xe(r,t,!1);if(/^\s*<!doctype html|^\s*<html/i.test(n))throw new L(`This is a web page, not a feed`);let i=U.parseFromString(ue(n),`text/html`).body.firstElementChild;if(i&&fe(i)){let e=document.implementation.createDocument(null,null);e.appendChild(e.importNode(i,!0));let n=xe(e,t,!0);if(n.items.length)return n}throw new L(`The feed is malformed and could not be read`)},Ce=(e,t)=>{let n=U.parseFromString(e,`text/html`).querySelector(`link[rel~="alternate"][type*="rss"], link[rel~="alternate"][type*="atom"], link[rel~="alternate"][type*="rdf"]`)?.getAttribute(`href`);return n&&q(n,t)||void 0},we=4,Te=6e4,Ee=36e5,De=(e,t)=>{let n=new URLSearchParams({url:e});return t?.etag&&n.set(`etag`,t.etag),t?.lastModified&&n.set(`lastModified`,t.lastModified),`/bau/frontendmentor/feed-reader/api/feed?${n}`},Oe=(e,t,n)=>{switch(e){case`timeout`:return{kind:e,permanent:!1,message:`The feed took too long to answer`};case`network`:return{kind:e,permanent:!1,message:n||`The feed's server could not be reached`};case`parse`:return{kind:e,permanent:!0,message:n||`This is not an RSS or Atom feed`};case`invalid`:return{kind:e,permanent:!0,message:n||`This is not a valid feed URL`};case`http`:return t==404||t==410?{kind:e,status:t,permanent:!0,message:`Feed not found (${t}): it may have moved or been removed`}:t==401||t==403?{kind:e,status:t,permanent:!0,message:`Access denied (${t})`}:t==429?{kind:e,status:t,permanent:!1,message:`Too many requests (429): the server asks to slow down`}:{kind:e,status:t,permanent:!1,message:t&&t>=500?`The feed's server had an error (${t})`:n||`Unexpected answer (${t})`}}},ke=async(e,t,{discover:n=!1,signal:r}={})=>{let i;try{let n=await fetch(De(e,t),{signal:r});if(!n.ok)throw Error(`${n.status}`);i=await n.json()}catch(e){if(r?.aborted)throw e;return{ok:!1,error:Oe(`network`,void 0,`The feed service is not available`)}}if(!i.ok){let{kind:e,status:t,message:n}=i.error;return{ok:!1,error:Oe(e,t,n)}}if(i.notModified)return{ok:!0,envelope:i};try{return{ok:!0,envelope:i,feed:Se(i.body,i.url)}}catch(e){let t=n?Ce(i.body,i.url):void 0;return t&&t!=i.url?ke(t,void 0,{signal:r}):{ok:!1,error:Oe(`parse`,void 0,e instanceof L?e.message:void 0)}}},Ae=e=>{let t=[],n=0,r=new Map,i=new Map,a=async t=>{let n=e.getFeed(t);if(!n)return 0;let r=new AbortController;i.set(t,r),e.setFetching(t,!0);let a;try{a=await ke(n.url,n,{signal:r.signal})}catch(e){if(r.signal.aborted)return 0;throw e}finally{i.delete(t),e.setFetching(t,!1)}let o=e.getFeed(t);if(!o)return 0;let s=Date.now();if(!a.ok){let n=o.failures+1;return e.updateFeed(t,{lastAttempt:s,failures:n,error:{...a.error,time:s},nextRetry:a.error.permanent?void 0:s+Math.min(Te*2**(n-1),Ee)}),0}let{envelope:c,feed:l}=a,u=0;return l&&(u=e.mergeItems(t,l.items)),e.updateFeed(t,{lastAttempt:s,lastFetched:s,failures:0,error:void 0,nextRetry:void 0,etag:c.etag,lastModified:c.lastModified,...c.permanentRedirect&&{url:c.url},...l&&{title:l.title||o.title,description:l.description||o.description,siteUrl:l.siteUrl||o.siteUrl,format:l.format}}),u},o=e=>{for(let t of r.get(e)??[])t();r.delete(e)},s=()=>{for(;n<we&&t.length;){let e=t.shift();n++,a(e).catch(()=>0).then(t=>{n--,o(e),c+=t,s()})}},c=0,l=e=>{i.get(e)?.abort();let n=t.indexOf(e);n>=0&&(t.splice(n,1),o(e))},u=n=>new Promise(i=>{r.set(n,[...r.get(n)??[],i]),!t.includes(n)&&!e.isFetching(n)&&t.push(n),s()}),d=async(t=e.feeds.map(e=>e.id))=>(c=0,await Promise.all(t.map(u)),c),f=()=>{let t=Date.now(),n=e.prefs.autoRefresh*6e4,r=e.feeds.filter(e=>e.error&&(!e.lastFetched||e.error.time>=e.lastFetched)?!e.error.permanent&&(e.nextRetry??0)<=t:n>0&&t-(e.lastAttempt??0)>=n);r.length&&d(r.map(e=>e.id))},p;return{refresh:u,refreshAll:d,cancel:l,start:()=>{let t=Date.now(),n=Math.max(e.prefs.autoRefresh,15)*6e4,r=e.feeds.filter(e=>!e.lastFetched||t-(e.lastAttempt??0)>=n);r.length&&d(r.map(e=>e.id)),p=setInterval(f,3e4)},stop:()=>{clearInterval(p);for(let e of[...t])l(e);for(let e of i.values())e.abort()}}},je=({context:e,LayoutDefault:t})=>{let{bau:n,window:r,config:i,stores:a}=e,o=n.state(void 0),s=a.router.pathname,c,l=!0;return({router:e})=>{let n=r.location.pathname.replace(i.base,``)||`/`,{title:a,component:u,Layout:d=t}=e.resolve({pathname:n});c!=d&&(c=d,document.getElementById(`app`)?.replaceChildren(d({componentState:o})));let f=u({});o.val=f,s.val=n,document.title=`${a} · Frontpage`;let p=r.history.state?.keepFocus;if(!l&&!p){r.scrollTo(0,0);let e=60,t=()=>{let n=f.querySelector(`#view-title`);n?n.focus({preventScroll:!0}):--e&&requestAnimationFrame(t)};requestAnimationFrame(t)}l=!1}};function Me(e){let{bau:t,window:n}=e,{div:r}=t.tags,i=t.state(``);return n.document.body.append(r({class:`visually-hidden`,role:`status`,"aria-live":`polite`},i)),function(e){i.val=``,setTimeout(()=>i.val=e,50)}}var Y=`:is(${[`neutral`,`primary`,`success`,`danger`,`warning`].map(e=>`.${e}`).join(`, `)})`,Ne={sm:12,md:16,lg:24};function Pe(e,t={}){let{bau:n,css:r,keyframes:i}=e,{svg:a,circle:o}=n.tagsNS(`http://www.w3.org/2000/svg`),s=r`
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
    &${Y} {
      background-color: transparent;
    }
    &:is(.plain, .outline)${Y} .path {
      stroke: var(--accent-text);
    }
    &.outline${Y} {
      border: none;
    }
    &.solid${Y} {
      background-color: transparent;
      & .path {
        stroke: var(--font-color-inverse);
      }
    }
  `;return function({size:e=t.size??`md`,color:n=t.color??`primary`,variant:r=t.variant??`outline`,visibility:i=!0,...c}={}){return a({"aria-label":`Loading`,...c,class:{deps:[i],renderProp:()=>e=>[`spinner`,s,n,r,e==0?``:`visibility`,t.class,c.class]},role:`progressbar`,width:Ne[e],height:Ne[e],viewBox:`0 0 50 50`},o({class:`path`,cx:`25`,cy:`25`,r:`20`,fill:`none`,"stroke-width":`5`}))}}function Fe(e,t={}){let{bau:n,css:r}=e,i=r`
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
    &.outline${Y} {
      border: 1px solid var(--color-border-subtle);
      box-shadow: var(--shadow-s);
      color: var(--accent-text);
    }
    &.plain${Y} {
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
  `;return function(...e){let[{size:r=t.size??`md`,variant:a=t.variant??`none`,color:o=t.color??`none`,href:s,...c},l]=S(e);return(s?n.tags.a:n.tags.button)({...!s&&{type:`button`},...c,class:[`button`,a,r,o,i,t.class,c.class],href:s},l)}}var Ie={danger:`⚠`,warning:`⚠`,success:`✔`,primary:`ⓘ`,neutral:`ⓘ`};function Le(e,t={}){let{bau:n,css:r}=e,{div:i,span:a}=n.tags,o=r`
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
      &:is(.plain, .outline)${Y} .icon {
        color: var(--accent-text);
      }
      &.outline${Y} {
        border: 1px solid var(--accent-border);
      }
    }
  `,s=Fe(e),c=({onclick:e})=>s({"aria-label":`Close`,onclick:e,class:`button-close`},`✖`);return function(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:s=t.color??`neutral`,onRemove:l,...u},d]=S(e);return i({...u,class:[`alert`,`alert-${r}`,t.class,r,s,n,o,u.class],role:`alert`},a({class:`icon`,"aria-hidden":`true`},Ie[s]),i({class:`content`},d),l&&c({onclick:l}))}}function Re(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,a=Pe(e,{size:`lg`}),o=Le(e,{color:`danger`}),s=()=>i({class:r`
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        `},a({visibility:!0})),c=e=>o(e.message);return function({getModule:r,loading:a=t.loading??s,error:o=t.error??c,props:l={}}){let u=n.state(void 0),d=n.state(!1);return r().then(t=>{u.val=t.default(e)(l)}).catch(e=>{d.val=e.message}),i({"aria-busy":()=>!u.val&&!d.val},()=>d.val?o({message:d.val}):u.val??a())}}var ze={title:`Frontpage Sample Feeds`,description:`Curated feeds for the 'Try as Guest' experience and development testing. Includes edge cases documented in data/README.md.`,generated:`2026-02-12`,categories:[{name:`Frontend`,feeds:[{title:`CSS-Tricks`,feedUrl:`https://css-tricks.com/feed/`,siteUrl:`https://css-tricks.com/`,description:`Tips, Tricks, and Techniques on using Cascading Style Sheets.`,format:`rss2`},{title:`Smashing Magazine`,feedUrl:`https://www.smashingmagazine.com/feed/`,siteUrl:`https://www.smashingmagazine.com/`,description:`For web designers and developers.`,format:`rss2`},{title:`Josh W. Comeau`,feedUrl:`https://www.joshwcomeau.com/rss.xml`,siteUrl:`https://www.joshwcomeau.com/`,description:`Friendly tutorials for developers.`,format:`rss2`},{title:`Kent C. Dodds`,feedUrl:`https://kentcdodds.com/blog/rss.xml`,siteUrl:`https://kentcdodds.com/`,description:`Helping people make the world a better place through quality software.`,format:`rss2`},{title:`web.dev`,feedUrl:`https://web.dev/feed.xml`,siteUrl:`https://web.dev/`,description:`Building a better web, together.`,format:`atom`,notes:`Atom format feed`},{title:`MDN Blog`,feedUrl:`https://developer.mozilla.org/en-US/blog/rss.xml`,siteUrl:`https://developer.mozilla.org/en-US/blog/`,description:`The MDN Web Docs blog.`,format:`rss2`}]},{name:`Design`,feeds:[{title:`Sidebar.io`,feedUrl:`https://sidebar.io/feed.xml`,siteUrl:`https://sidebar.io/`,description:`The five best design links, every day.`,format:`atom`,notes:`High frequency — posts daily`},{title:`Nielsen Norman Group`,feedUrl:`https://www.nngroup.com/feed/rss/`,siteUrl:`https://www.nngroup.com/`,description:`Evidence-based user experience research, training, and consulting.`,format:`rss2`},{title:`Figma Blog`,feedUrl:`https://www.figma.com/blog/feed/`,siteUrl:`https://www.figma.com/blog/`,description:`Stories about how products are designed at Figma and beyond.`,format:`rss2`},{title:`A List Apart`,feedUrl:`https://alistapart.com/main/feed/`,siteUrl:`https://alistapart.com/`,description:`For people who make websites.`,format:`rss2`,notes:`Infrequent publishing — may appear stale`},{title:`UX Collective`,feedUrl:`https://uxdesign.cc/feed`,siteUrl:`https://uxdesign.cc/`,description:`Curated stories on user experience, usability, and product design.`,format:`rss2`,notes:`Medium-based feed — may contain Medium-specific markup`}]},{name:`Backend & DevOps`,feeds:[{title:`Cloudflare Blog`,feedUrl:`https://blog.cloudflare.com/rss/`,siteUrl:`https://blog.cloudflare.com/`,description:`The Cloudflare Blog.`,format:`rss2`,notes:`Rich HTML content with images and code blocks`},{title:`Vercel Blog`,feedUrl:`https://vercel.com/atom`,siteUrl:`https://vercel.com/blog`,description:`Updates from Vercel.`,format:`atom`,notes:`Atom format — test Atom parsing alongside RSS`},{title:`The GitHub Blog`,feedUrl:`https://github.blog/feed/`,siteUrl:`https://github.blog/`,description:`Updates, ideas, and inspiration from GitHub.`,format:`rss2`},{title:`Netlify Blog`,feedUrl:`https://www.netlify.com/blog/index.xml`,siteUrl:`https://www.netlify.com/blog/`,description:`News and posts from Netlify.`,format:`rss2`}]},{name:`General Tech`,feeds:[{title:`The Pragmatic Engineer`,feedUrl:`https://blog.pragmaticengineer.com/rss/`,siteUrl:`https://blog.pragmaticengineer.com/`,description:`Observations across the software engineering industry.`,format:`rss2`,notes:`Some items may be paywalled — feed provides excerpt only`},{title:`Hacker News Best`,feedUrl:`https://hnrss.org/best`,siteUrl:`https://news.ycombinator.com/`,description:`Best stories on Hacker News.`,format:`rss2`,notes:`Very high volume — 100+ items. Good for testing pagination/virtualization. Descriptions often contain HTML.`}]},{name:`AI & ML`,feeds:[{title:`Simon Willison's Weblog`,feedUrl:`https://simonwillison.net/atom/everything/`,siteUrl:`https://simonwillison.net/`,description:`Simon Willison's weblog, covering AI, Python, and web development.`,format:`atom`,notes:`Atom format with full HTML content. Very prolific — many items.`},{title:`Hugging Face Blog`,feedUrl:`https://huggingface.co/blog/feed.xml`,siteUrl:`https://huggingface.co/blog`,description:`The latest news from Hugging Face.`,format:`atom`}]}],edgeCases:[{title:`Defunct Tech Blog (dead feed)`,feedUrl:`https://example.com/this-feed-does-not-exist.xml`,siteUrl:`https://example.com/`,description:`Intentionally dead URL for testing error handling.`,format:`unknown`,edgeCase:`dead_url`},{title:`Duplicate — Simon Willison`,feedUrl:`https://simonwillison.net/atom/everything/`,siteUrl:`https://simonwillison.net/`,description:`Duplicate of the Simon Willison feed in the AI category.`,format:`atom`,edgeCase:`duplicate`}]},Be=`frontpage:v1`,Ve=200,He=1e5,Ue=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)},We=e=>{try{let t=new URL(e.trim());return t.hash=``,t.href}catch{return e.trim()}},Ge=e=>`f${Ue(We(e).toLowerCase())}`,X=e=>e.published??e.fetchedAt,Ke=(e,t)=>X(t)-X(e),qe=e=>e.customTitle||e.title||new URL(e.url).host,Je=()=>ze.categories.flatMap(e=>e.feeds.map(t=>({url:t.feedUrl,title:t.title,siteUrl:t.siteUrl,description:t.description,category:e.name}))),Ye=()=>ze.categories.map(({name:e})=>e);function Xe(e){let{bau:t}=e,n=t.state(0),r=t.state(0),i=t.state(0),a=t.state(0),o=t.state([]),s=[],c=[],l=new Map,u=new Set,d=new Map,f={layout:`list`,unreadOnly:!1,autoRefresh:30,savedSort:`saved`,recentSearches:[]},p,m=()=>{clearTimeout(p),p=setTimeout(g,300)},h=e=>{let t=new Set,n={};for(let[r,i]of l)n[r]=i.map(n=>(t.add(n.id),e?n:{...n,content:void 0}));let r={feeds:s,categories:c,items:n,read:[...u].filter(e=>t.has(e)),saved:[...d.values()],prefs:f,visit:_};return JSON.stringify(r)},g=()=>{try{localStorage.setItem(Be,h(!0))}catch{try{localStorage.setItem(Be,h(!1))}catch{}}},_=Date.now(),v=()=>{let e;try{let t=localStorage.getItem(Be);e=t?JSON.parse(t):void 0}catch{e=void 0}if(!e)c=Ye(),s=Je().map(e=>y(e));else{s=e.feeds??[],c=e.categories??[];for(let[t,n]of Object.entries(e.items??{}))l.set(t,n);for(let t of e.read??[])u.add(t);for(let t of e.saved??[])d.set(t.item.id,t);Object.assign(f,e.prefs),f.lastVisit=e.visit}},y=({url:e,title:t=``,siteUrl:n=``,description:r=``,category:i=``})=>({id:Ge(e),url:We(e),title:t,siteUrl:n,description:r,category:i,addedAt:Date.now(),failures:0}),b=e=>s.find(t=>t.id==e),x=e=>!!b(Ge(e)),S=e=>!b(e.id)&&(e.category&&!c.includes(e.category)&&(c=[...c,e.category]),s=[...s,e],R(),!0),C=(e,t)=>{s=s.map(n=>n.id==e?{...n,...t}:n),R()},w=e=>{s=s.filter(t=>t.id!=e);for(let t of l.get(e)??[])u.delete(t.id);l.delete(e),R(),z(),V()},T=e=>{if(e.error&&(!e.lastFetched||e.error.time>=e.lastFetched))return`error`;if(!e.lastFetched)return`pending`;let t=Math.max(0,...(l.get(e.id)??[]).map(X));return Date.now()-t>2592e6?`stale`:`active`},E=e=>{let t=e.trim();return!t||c.includes(t)?!1:(c=[...c,t],R(),!0)},D=(e,t)=>{let n=t.trim();return!n||n!=e&&c.includes(n)?!1:(c=c.map(t=>t==e?n:t),s=s.map(t=>t.category==e?{...t,category:n}:t),R(),V(),!0)},O=e=>{c=c.filter(t=>t!=e),s=s.map(t=>t.category==e?{...t,category:``}:t),R(),V()},ee=(e,t)=>{let n=c.indexOf(e),r=n+t;if(n<0||r<0||r>=c.length)return;let i=[...c];i.splice(n,1),i.splice(r,0,e),c=i,R()},k=(e,t)=>{let n=Date.now(),r=new Map((l.get(e)??[]).map(e=>[e.id,e])),i=new Map;for(let a of t){let t=`${e}:${Ue(a.guid)}`;if(i.has(t))continue;let o=r.get(t);i.set(t,{...a,content:a.content&&a.content.length>He?void 0:a.content,id:t,feedId:e,fetchedAt:o?.fetchedAt??n,published:a.published??o?.published})}for(let[e,t]of r)i.has(e)||i.set(e,t);let a=[...i.values()].sort((e,t)=>X(t)-X(e)).slice(0,Ve),o=a.filter(e=>!r.has(e.id)).length;return l.set(e,a),z(),o},A=e=>l.get(e)??[],j=()=>s.flatMap(e=>A(e.id)),M=e=>e.flatMap(e=>A(e)).sort(Ke),te=e=>A(e.split(`:`)[0]).find(t=>t.id==e)??d.get(e)?.item,N=e=>u.has(e),ne=(e,t)=>{for(let n of e)t?u.add(n):u.delete(n);B()},P=e=>d.has(e),F=e=>(d.has(e.id)?d.delete(e.id):d.set(e.id,{item:e,savedAt:Date.now()}),B(),d.has(e.id)),re=()=>[...d.values()],ie=e=>{Object.assign(f,e),R(),V()},I=e=>{let t=e.trim();t&&(f.recentSearches=[t,...f.recentSearches.filter(e=>e!=t)].slice(0,5),m())},L={feeds:0,items:0,marks:0,list:0},R=()=>{n.val=++L.feeds,m()},z=()=>{r.val=++L.items,m()},B=()=>{i.val=++L.marks,m()},V=()=>{a.val=++L.list},H=[],U=(e,t)=>{H=H.filter(t=>t!=e),t&&H.push(e),o.val=[...H]},W=e=>H.includes(e),G=t.derive(()=>(n.val,[c.join(`
`),s.map(e=>`${e.id}:${e.category}`).join(`,`)].join(`|`))),K=t.derive(()=>{n.val,r.val,i.val;let e=new Map,t=new Map,a=0,o=0;for(let n of s){let r=A(n.id),i=r.filter(e=>!u.has(e.id)).length;e.set(n.id,{total:r.length,unread:i});let s=t.get(n.category)??{total:0,unread:0};s.total+=r.length,s.unread+=i,t.set(n.category,s),a+=i,o+=r.length}return{byFeed:e,byCategory:t,unread:a,total:o,saved:d.size}});return v(),n.val=++L.feeds,{feedsRev:n,itemsRev:r,marksRev:i,listRev:a,fetching:o,counts:K,structure:G,prefs:f,get feeds(){return s},get categories(){return c},newFeed:y,getFeed:b,hasFeed:x,addFeed:S,updateFeed:C,removeFeed:w,health:T,addCategory:E,renameCategory:D,deleteCategory:O,moveCategory:ee,mergeItems:k,feedItems:A,allItems:j,itemsOfFeeds:M,findItem:te,isRead:N,setRead:ne,isSaved:P,toggleSaved:F,savedItems:re,setPrefs:ie,addRecentSearch:I,invalidateList:V,setFetching:U,isFetching:W,saveNow:g}}var Ze=`modulepreload`,Qe=function(e){return`/bau/frontendmentor/feed-reader/`+e},$e={},et={},tt=function(e){return e.pathname.endsWith(`.css`)},nt=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Z=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Qe(t,n);let r=s(t),i=tt(r);return nt($e,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?et[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Ze,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete et[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(et[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},rt=(e={})=>Object.fromEntries(Object.entries(e).map(([e,t=``])=>{try{return[e,decodeURIComponent(t)]}catch{return[e,t]}})),it=({context:e,LayoutLanding:t})=>{let{data:n}=e.stores,r=Re(e);return[{path:``,action:()=>({title:`Your front page for tech content`,component:()=>r({getModule:()=>Z(()=>import(`./pageLanding-DwU4Cabe.js`),[])}),Layout:t})},{path:`all`,action:()=>({title:`All items`,component:()=>r({getModule:()=>Z(()=>import(`./pageAllItems-ChFAqEis.js`),__vite__mapDeps([0,1]))})})},{path:`digest`,action:()=>({title:`Digest`,component:()=>r({getModule:()=>Z(()=>import(`./pageDigest-CEPVJuDh.js`),__vite__mapDeps([2,1]))})})},{path:`saved`,action:()=>({title:`Saved`,component:()=>r({getModule:()=>Z(()=>import(`./pageSaved-BDa2T98R.js`),__vite__mapDeps([3,1]))})})},{path:`feeds`,action:()=>({title:`Feeds`,component:()=>r({getModule:()=>Z(()=>import(`./pageManage-DRHe_0bX.js`),[])})})},{path:`category`,action:()=>({title:`Uncategorized`,component:()=>r({getModule:()=>Z(()=>import(`./pageCategory-B90FlDgY.js`),__vite__mapDeps([4,1]))})}),children:[{path:`(?<category>[^/]+)`,action:({match:e})=>{let t=rt(e.groups);return{title:t.category,component:()=>r({getModule:()=>Z(()=>import(`./pageCategory-B90FlDgY.js`),__vite__mapDeps([4,1])),props:t})}}}]},{path:`feed`,action:()=>({title:`Not found`,component:()=>r({getModule:()=>Z(()=>import(`./pageNotFound-DhtTDFNu.js`),__vite__mapDeps([5,1]))})}),children:[{path:`(?<feedId>[^/]+)`,action:({match:e})=>{let t=rt(e.groups),i=n.getFeed(t.feedId);return{title:i?qe(i):`Feed`,component:()=>r({getModule:()=>Z(()=>import(`./pageFeedView-DFFs7eDY.js`),__vite__mapDeps([6,1,5])),props:t})}}}]},{path:`item`,action:()=>({title:`Not found`,component:()=>r({getModule:()=>Z(()=>import(`./pageNotFound-DhtTDFNu.js`),__vite__mapDeps([5,1]))})}),children:[{path:`(?<itemId>[^/]+)`,action:({match:e})=>{let t=rt(e.groups);return{title:n.findItem(t.itemId)?.title??`Article`,component:()=>r({getModule:()=>Z(()=>import(`./pageReader-DEjEYZSP.js`),[]),props:t})}}}]},{path:`search`,action:()=>({title:`Search`,component:()=>r({getModule:()=>Z(()=>import(`./pageSearch-BUHU3Ivp.js`),__vite__mapDeps([7,1]))})}),children:[{path:`(?<query>[^/]+)`,action:({match:e})=>{let t=rt(e.groups);return{title:`Search: ${t.query}`,component:()=>r({getModule:()=>Z(()=>import(`./pageSearch-BUHU3Ivp.js`),__vite__mapDeps([7,1])),props:t})}}}]}]},at=({context:e})=>{let t=Re(e);return{title:`Not found`,component:()=>t({getModule:()=>Z(()=>import(`./pageNotFound-DhtTDFNu.js`),__vite__mapDeps([5,1]))})}};function ot(e){let{bau:t,config:n}=e;return{last:t.state({href:`${n.base}/all`,title:`All items`,ids:[]})}}function st(e){let{window:t,bau:n,config:r}=e;return{pathname:n.state(t.location.pathname.replace(r.base,``)||`/`)}}function ct(e){let{bau:t,css:n,window:r}=e,{div:i,span:a,button:o}=t.tags,s=t.state(void 0),c,l=e=>{clearTimeout(c),s.val=e,c=setTimeout(()=>s.val=void 0,6e3)},u=()=>{clearTimeout(c),s.val=void 0},d=n`
  .toast {
    position: fixed;
    left: 50%;
    bottom: var(--space-6);
    z-index: 50;
    translate: -50% 0;
    display: flex;
    align-items: center;
    gap: var(--space-4);
    padding: var(--space-3) var(--space-4);
    border-radius: var(--radius-lg);
    background-color: var(--color-text-primary);
    color: var(--color-bg-primary);
    box-shadow: var(--shadow-lg);
    font-size: var(--text-sm);
    animation: toast-in 0.2s ease-out;
    button {
      border: none;
      background: none;
      color: inherit;
      font-weight: var(--font-semibold);
      text-decoration: underline;
      cursor: pointer;
    }
  }
  @keyframes toast-in {
    from {
      opacity: 0;
      translate: -50% 0.5rem;
    }
  }
  `;return r.document.body.append(i({class:d},()=>{let e=s.val;return e?i({class:`toast`},a(e.message),e.action?o({type:`button`,onclick:()=>{e.action?.(),u()}},e.actionLabel):void 0):i()})),{showToast:l,hideToast:u}}var lt=[[`year`,31536e3],[`month`,2592e3],[`week`,604800],[`day`,86400],[`hour`,3600],[`minute`,60]],ut=new Intl.RelativeTimeFormat(`en`,{numeric:`auto`,style:`short`}),dt=(e,t=Date.now())=>{if(!e)return`no date`;let n=Math.round((e-t)/1e3);if(Math.abs(n)>=86400&&Math.abs(n)<604800){let n=e=>{let t=new Date(e);return Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())};return ut.format(Math.round((n(e)-n(t))/864e5),`day`)}for(let[e,t]of lt)if(Math.abs(n)>=t)return ut.format(Math.trunc(n/t),e);return`just now`},ft=e=>e?new Date(e).toLocaleString(`en`,{dateStyle:`full`,timeStyle:`short`}):`No publication date`,pt=(e,t=Date.now())=>{let n=new Date(e);n.setHours(0,0,0,0);let r=new Date(t);r.setHours(0,0,0,0);let i=Math.round((r.getTime()-n.getTime())/864e5);return i<=0?`Today`:i==1?`Yesterday`:n.toLocaleDateString(`en`,{weekday:`long`,month:`long`,day:`numeric`,...n.getFullYear()!=r.getFullYear()&&{year:`numeric`}})},mt=e=>e>99?`99+`:String(e),Q=(e,t,n=`${t}s`)=>`${e} ${e==1?t:n}`,ht=(e,t)=>{let n=t.filter(Boolean);if(!n.length)return[{text:e,match:!1}];let r=RegExp(`(${n.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`|`)})`,`gi`);return e.split(r).filter(Boolean).map(e=>({text:e,match:n.some(t=>t.toLowerCase()==e.toLowerCase())}))},gt=e=>e.toLowerCase().split(/\s+/).map(e=>e.trim()).filter(Boolean),_t=[`#2563eb`,`#dc2626`,`#7c3aed`,`#0891b2`,`#ea580c`,`#16a34a`,`#db2777`,`#4f46e5`,`#0d9488`,`#b45309`],vt=e=>{let t=0;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;return _t[t%_t.length]},yt={rss:`M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 19h.01`,search:`M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4`,refresh:`M20 11a8 8 0 0 0-14.7-4.3L4 8M4 4v4h4M4 13a8 8 0 0 0 14.7 4.3L20 16M20 20v-4h-4`,plus:`M12 5v14M5 12h14`,bookmark:`M6 3h12v18l-6-4-6 4z`,check:`M5 12l5 5L20 7`,checkAll:`M2 12l5 5L17 7M12 17l1 0L23 7`,external:`M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5`,left:`M15 18l-6-6 6-6`,right:`M9 18l6-6-6-6`,up:`M18 15l-6-6-6 6`,down:`M6 9l6 6 6-6`,menu:`M4 6h16M4 12h16M4 18h16`,close:`M6 6l12 12M18 6L6 18`,alert:`M12 3L2 20h20zM12 10v4M12 17h.01`,clock:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2`,ok:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12l3 3 5-6`,list:`M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01`,compact:`M3 5h18M3 9h18M3 13h18M3 17h18M3 21h18`,cards:`M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z`,inbox:`M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6z`,digest:`M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM19 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1z`,settings:`M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4`,upload:`M12 15V3M7 8l5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4`,download:`M12 3v12M7 10l5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4`,trash:`M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3`,edit:`M4 20h4L19 9l-4-4L4 16zM13 7l4 4`,keyboard:`M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10`,dot:`M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z`,folder:`M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z`};function bt(e){let{svg:t,path:n}=e.bau.tagsNS(`http://www.w3.org/2000/svg`);return function(e,{size:r=18,filled:i=!1}={}){return t({class:`icon`,width:r,height:r,viewBox:`0 0 24 24`,fill:i?`currentColor`:`none`,stroke:`currentColor`,"stroke-width":1.75,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`,focusable:`false`},n({d:yt[e]}))}}var xt=40,St=e=>{let{bau:t,config:n,announce:r,stores:i}=e,{data:a}=i,o=bt(e),{li:s,article:c,div:l,span:u,h3:d,a:f,p,img:m,time:h,button:g,mark:_}=t.tags,v=(e,t=`sm`)=>{let n=e?qe(e):`?`;return u({class:[`monogram`,t],style:`background-color: ${vt(e?.id??n)}`,"aria-hidden":`true`},n.replace(/^(the|a)\s+/i,``).charAt(0).toUpperCase())},y=(e,t)=>ht(e,t).map(e=>e.match?_(e.text):e.text),b=e=>(a.marksRev.val,a.isRead(e)),x=e=>(a.marksRev.val,a.isSaved(e)),S=(e,{label:t=!1}={})=>g({type:`button`,class:[`btn`,t?``:`btn-ghost btn-icon`,`save`],"aria-pressed":()=>String(x(e.id)),"aria-label":t?void 0:`Save “${e.title}”`,title:()=>x(e.id)?`Remove from saved`:`Save for later`,onclick:()=>{let t=a.toggleSaved(e);r(t?`Saved`:`Removed from saved`)}},()=>o(`bookmark`,{filled:x(e.id)}),t?u(()=>x(e.id)?`Saved`:`Save`):void 0),C=(e,{label:t=!1}={})=>g({type:`button`,class:[`btn`,t?``:`btn-ghost btn-icon`,`mark-read`],"aria-pressed":()=>String(b(e.id)),"aria-label":t?void 0:`Mark “${e.title}” as read`,title:()=>b(e.id)?`Mark as unread`:`Mark as read`,onclick:()=>a.setRead([e.id],!a.isRead(e.id))},o(`check`),t?u(()=>b(e.id)?`Mark as unread`:`Mark as read`):void 0);return{Monogram:v,Highlighted:y,SaveButton:S,ReadButton:C,ItemRow:(e,{layout:t,showCategory:r,terms:i})=>{let g=a.getFeed(e.feedId),_=g?qe(g):`Unsubscribed feed`,x=`title-${e.id.replace(/[^\w-]/g,`-`)}`,w=X(e);return s({class:()=>[`item`,b(e.id)?`read`:`unread`],"data-id":e.id},c({"aria-labelledby":x},t==`cards`&&e.image?m({class:`thumbnail`,src:e.image,alt:``,loading:`lazy`,decoding:`async`,referrerpolicy:`no-referrer`,onerror:e=>e.target.remove()}):void 0,l({class:`meta`},u({class:`unread-dot`,"aria-hidden":`true`}),v(g),u({class:`source`},_),u({"aria-hidden":`true`},`·`),h({datetime:new Date(w).toISOString(),title:ft(e.published)},dt(e.published??e.fetchedAt)),r&&g?.category?u({class:`tag`},g.category):void 0),d({class:`title`},f({id:x,href:`${n.base}/item/${encodeURIComponent(e.id)}`},u({class:`text`},y(e.title,i)),u({class:`visually-hidden`},()=>b(e.id)?``:`, unread`))),t!=`compact`&&e.summary?p({class:`excerpt`},y(e.summary,i)):void 0,l({class:`actions`},S(e),C(e),e.link?f({class:`btn btn-ghost btn-icon`,href:e.link,target:`_blank`,rel:`noopener noreferrer`,title:`Open on ${_}`,"aria-label":`Open “${e.title}” on ${_} (new tab)`,onclick:()=>a.setRead([e.id],!0)},o(`external`)):void 0)))}}};function Ct(e){let{bau:t,css:n,window:r,refresher:i,announce:a,showToast:o,stores:s}=e,{data:c,list:l}=s,u=bt(e),{section:d,header:f,div:p,h1:m,h2:h,ul:g,span:_,button:v}=t.tags,{ItemRow:y}=St(e),b=n`
    .list-header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      padding: var(--space-5) var(--space-6) var(--space-4);
      border-bottom: 1px solid var(--color-border-subtle);
      h1 {
        display: flex;
        align-items: baseline;
        gap: var(--space-3);
        font-size: var(--text-xl);
        font-weight: var(--font-semibold);
        line-height: var(--leading-snug);
        &:focus {
          outline: none;
        }
      }
      .count {
        font-size: var(--text-sm);
        font-weight: var(--font-regular);
        color: var(--color-text-tertiary);
      }
    }
    .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-2);
    }
    .segmented {
      display: inline-flex;
      border: 1px solid var(--color-border);
      border-radius: var(--radius-md);
      overflow: hidden;
      .btn {
        border: none;
        border-radius: 0;
        min-height: 2.125rem;
      }
      .btn + .btn {
        border-left: 1px solid var(--color-border);
      }
    }
    .intro {
      padding: var(--space-4) var(--space-6) 0;
    }
    .new-items {
      display: flex;
      justify-content: center;
      padding: var(--space-2);
      background-color: var(--color-accent-subtle);
      border-bottom: 1px solid var(--color-border-subtle);
      button {
        display: inline-flex;
        align-items: center;
        gap: var(--space-2);
        border: none;
        background: none;
        color: var(--color-accent);
        font-size: var(--text-sm);
        font-weight: var(--font-medium);
        cursor: pointer;
      }
    }
    .day {
      padding: var(--space-5) var(--space-6) var(--space-1);
      font-size: var(--text-xs);
      font-weight: var(--font-semibold);
      letter-spacing: 0.06em;
      text-transform: uppercase;
      color: var(--color-text-tertiary);
    }
    .items {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .item {
      position: relative;
      content-visibility: auto;
      contain-intrinsic-size: auto 7rem;
      border-bottom: 1px solid var(--color-border-subtle);
      transition: background-color 0.15s;
      article {
        display: grid;
        grid-template-columns: 1fr auto;
        column-gap: var(--space-3);
        padding: var(--space-4) var(--space-6) var(--space-4) var(--space-8);
      }
      &:hover,
      &:focus-within {
        background-color: var(--color-bg-secondary);
      }
      &:focus-within {
        box-shadow: inset 3px 0 0 var(--color-accent);
      }
    }
    .meta {
      grid-column: 1;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--text-xs);
      color: var(--color-text-tertiary);
      .source {
        font-weight: var(--font-medium);
        color: var(--color-text-secondary);
      }
    }
    .unread-dot {
      position: absolute;
      left: var(--space-3);
      top: 1.45rem;
      width: 0.5rem;
      height: 0.5rem;
      border-radius: var(--radius-full);
      background-color: var(--color-unread-indicator);
      transition: opacity 0.2s, transform 0.2s;
    }
    .tag {
      padding: 0 var(--space-2);
      border-radius: var(--radius-sm);
      background-color: var(--color-bg-tertiary);
      color: var(--color-text-secondary);
      font-size: var(--text-xs);
    }
    .title {
      grid-column: 1;
      margin-top: var(--space-1);
      font-size: var(--text-base);
      font-weight: var(--font-semibold);
      line-height: var(--leading-normal);
      a {
        color: var(--color-text-primary);
        text-decoration: none;
        &:hover {
          color: var(--color-accent);
          text-decoration: underline;
        }
      }
    }
    .excerpt {
      grid-column: 1;
      margin-top: var(--space-1);
      font-size: var(--text-sm);
      line-height: var(--leading-relaxed);
      color: var(--color-text-secondary);
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
    mark {
      background-color: color-mix(in srgb, var(--color-warning) 30%, transparent);
      color: inherit;
      border-radius: 2px;
    }
    .actions {
      grid-column: 2;
      grid-row: 1 / span 3;
      display: flex;
      align-items: flex-start;
      gap: var(--space-1);
      opacity: 0;
      transition: opacity 0.15s;
      .btn[aria-pressed="true"] {
        border-color: transparent;
        background: none;
      }
    }
    .item:hover .actions,
    .item:focus-within .actions,
    .actions:has([aria-pressed="true"]) {
      opacity: 1;
    }
    .item.read {
      .unread-dot {
        opacity: 0;
        transform: scale(0);
      }
      .title a {
        font-weight: var(--font-medium);
        color: var(--color-text-secondary);
      }
      .excerpt {
        color: var(--color-text-tertiary);
      }
    }

    /* Compact: one line per item */
    &.compact {
      .item article {
        grid-template-columns: auto 1fr auto;
        align-items: center;
        padding-block: var(--space-2);
      }
      .item {
        contain-intrinsic-size: auto 2.5rem;
      }
      .unread-dot {
        top: 50%;
        translate: 0 -50%;
      }
      .meta {
        grid-column: 1;
        flex-wrap: nowrap;
        width: 13rem;
        .tag,
        .source + span {
          display: none;
        }
        .source {
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
          max-width: 7rem;
        }
      }
      .title {
        grid-column: 2;
        margin: 0;
        font-size: var(--text-sm);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .actions {
        grid-column: 3;
        grid-row: 1;
      }
    }

    /* Cards: a grid, with the image of the item */
    &.cards {
      .items {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(16rem, 1fr));
        gap: var(--space-4);
        padding: var(--space-2) var(--space-6) var(--space-4);
      }
      .item {
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background-color: var(--color-surface);
        overflow: hidden;
        contain-intrinsic-size: auto 18rem;
        &:hover,
        &:focus-within {
          box-shadow: var(--shadow-md);
        }
        article {
          height: 100%;
          grid-template-columns: 1fr auto;
          grid-template-rows: auto auto auto 1fr;
          padding: 0 var(--space-4) var(--space-4);
        }
      }
      .thumbnail {
        grid-column: 1 / -1;
        justify-self: stretch;
        width: auto;
        max-width: none;
        margin: 0 calc(-1 * var(--space-4)) var(--space-3);
        aspect-ratio: 16 / 9;
        object-fit: cover;
        background-color: var(--color-bg-tertiary);
      }
      .item article > .meta:first-child {
        margin-top: var(--space-4);
      }
      .unread-dot {
        position: static;
      }
      .excerpt {
        -webkit-line-clamp: 3;
      }
      .actions {
        grid-column: 1 / -1;
        grid-row: auto;
        align-self: end;
        margin-top: var(--space-3);
        opacity: 1;
      }
    }

    .more {
      display: flex;
      justify-content: center;
      padding: var(--space-6);
    }
    .empty {
      display: grid;
      justify-items: center;
      gap: var(--space-3);
      max-width: 28rem;
      margin: var(--space-16) auto;
      padding: 0 var(--space-6);
      text-align: center;
      color: var(--color-text-secondary);
      .icon {
        color: var(--color-text-tertiary);
      }
      h2 {
        font-size: var(--text-lg);
        font-weight: var(--font-semibold);
        color: var(--color-text-primary);
      }
    }
    .skeleton {
      padding: var(--space-4) var(--space-6) var(--space-4) var(--space-8);
      border-bottom: 1px solid var(--color-border-subtle);
      span {
        display: block;
        height: 0.75rem;
        margin-top: var(--space-2);
        border-radius: var(--radius-sm);
        background: linear-gradient(90deg, var(--color-bg-tertiary), var(--color-bg-secondary), var(--color-bg-tertiary));
        background-size: 200% 100%;
        animation: shimmer 1.4s infinite;
      }
      span:nth-child(1) {
        width: 30%;
      }
      span:nth-child(2) {
        width: 70%;
        height: 1rem;
      }
      span:nth-child(3) {
        width: 90%;
      }
    }
    @keyframes shimmer {
      to {
        background-position: -200% 0;
      }
    }

    @media (max-width: 40rem) {
      .list-header,
      .intro,
      .day {
        padding-inline: var(--space-4);
      }
      .item article {
        padding-inline: var(--space-8) var(--space-4);
      }
      .item article {
        grid-template-columns: 1fr;
      }
      .actions {
        grid-column: 1;
        grid-row: auto;
        margin: var(--space-2) 0 0 calc(-1 * var(--space-2));
        opacity: 1;
      }
      &.compact .item article {
        grid-template-columns: auto 1fr;
      }
      &.compact .actions {
        display: none;
      }
      &.compact .meta {
        width: auto;
        .source {
          display: none;
        }
      }
      &.cards .items {
        padding-inline: var(--space-4);
      }
    }
  `,x=[{layout:`list`,label:`List`,icon:`list`},{layout:`compact`,label:`Compact`,icon:`compact`},{layout:`cards`,label:`Cards`,icon:`cards`}],S=()=>p({"aria-hidden":`true`},[1,2,3,4,5].map(()=>p({class:`skeleton`},_(),_(),_())));function C({title:e,getItems:n,intro:s,empty:C,showCategory:w=!0,terms:T=[],feedIds:E,groupByDay:D=!0}){let O=[],ee=new Set,k=new Set,A=0,j=t.state(0),M=t.state(xt),te=r.location.pathname,N=()=>{let e=n();return c.prefs.unreadOnly?e.filter(e=>!c.isRead(e.id)):e},ne=()=>{let e=c.fetching.val;if(!E)return e.length>0&&!c.allItems().length;let t=E();return t.some(t=>e.includes(t))&&!c.itemsOfFeeds(t).length},P=()=>{M.val=xt,j.val=++A},F=``,re=()=>{let t=`${c.listRev.val}:${j.val}`;t!=F&&(F=t,O=N(),ee=new Set(O.map(e=>e.id)),k=new Set(c.feeds.filter(e=>c.feedItems(e.id).length).map(e=>e.id)),l.last.val={href:te,title:e,ids:O.map(e=>e.id)})},ie=()=>{let e=N().map(e=>e.id).filter(e=>!c.isRead(e));if(!e.length){a(`Nothing to mark: everything is read`);return}c.setRead(e,!0);let t=`Marked ${Q(e.length,`item`)} as read`;a(t),o({message:t,actionLabel:`Undo`,action:()=>{c.setRead(e,!1),a(`Undone`)}})},I=t.state(!1),L=async()=>{if(!E)return;I.val=!0,a(`Refreshing…`);let e=await i.refreshAll(E());I.val=!1,a(e?`Refresh complete: ${Q(e,`new item`)}`:`Refresh complete: no new items`)},R=(e,t)=>{if(!D)return g({class:`items`,role:`list`},e.map(e=>y(e,{layout:t,showCategory:w,terms:T})));let n=[];for(let t of e){let e=pt(X(t)),r=n[n.length-1];r?.label==e?r.items.push(t):n.push({label:e,items:[t]})}return n.map(({label:e,items:n})=>d({"aria-label":e},h({class:`day`},e),g({class:`items`,role:`list`},n.map(e=>y(e,{layout:t,showCategory:w,terms:T})))))},z=()=>{re();let e=M.val;if(!O.length)return p(()=>ne()?S():C());let t=c.prefs.layout;return p({class:`list`},R(O.slice(0,e),t),O.length>e?p({class:`more`},v({type:`button`,class:`btn`,onclick:()=>{let t=e;M.val=e+xt,requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll(`main .item .title a`)[t]?.focus()))}},`Show more (${O.length-e} left)`)):void 0)},B=()=>{c.itemsRev.val,re();let e=N().filter(e=>!ee.has(e.id));if(!e.length)return p();if(!O.length||e.some(e=>!k.has(e.feedId)))return queueMicrotask(P),p();let t=e.length;return p({class:`new-items`},v({type:`button`,onclick:()=>{P(),a(`Showing ${Q(t,`new item`)}`)}},u(`up`,{size:16}),`${Q(t,`new item`)} — show`))},V=()=>(c.marksRev.val,c.itemsRev.val,n().filter(e=>!c.isRead(e.id)).length);return d({class:()=>(c.listRev.val,[b,c.prefs.layout]),"aria-labelledby":`view-title`},f({class:`list-header`},m({id:`view-title`,tabindex:`-1`},e,_({class:`count`},()=>`${mt(V())} unread`)),p({class:`toolbar`},p({class:`segmented`,role:`group`,"aria-label":`Layout`},x.map(({layout:e,label:t,icon:n})=>v({type:`button`,class:`btn btn-icon`,title:`${t} layout`,"aria-label":t,"aria-pressed":()=>(c.listRev.val,String(c.prefs.layout==e)),onclick:()=>{c.setPrefs({layout:e}),a(`${t} layout`)}},u(n)))),v({type:`button`,class:`btn`,"aria-pressed":()=>(c.listRev.val,String(c.prefs.unreadOnly)),onclick:()=>c.setPrefs({unreadOnly:!c.prefs.unreadOnly})},`Unread only`),E?v({type:`button`,class:`btn`,disabled:()=>I.val,onclick:L},()=>u(`refresh`,{size:16}),()=>I.val?`Refreshing…`:`Refresh`):void 0,v({type:`button`,class:`btn`,onclick:ie},u(`checkAll`,{size:16}),`Mark all as read`))),s?p({class:`intro`},s):void 0,B,z)}return{ItemList:C,listClass:b}}function wt(e){let{bau:t,css:n,window:r,config:i,refresher:a,announce:o,showToast:s,stores:c}=e,{data:l,router:u}=c,d=t.state(!1),f=bt(e),{div:p,header:m,a:h,nav:g,ul:_,li:v,span:y,button:b,form:x,label:S,input:C,kbd:w,aside:T,main:E,h2:D,p:O,dialog:ee,table:k,tbody:A,tr:j,th:M,td:te}=t.tags,{Monogram:N}=St(e),ne=n`
    --topbar-height: 3.5rem;
    min-height: 100vh;
    .skip-link {
      position: absolute;
      left: var(--space-2);
      top: -10rem;
      z-index: 100;
      padding: var(--space-2) var(--space-3);
      border-radius: var(--radius-md);
      background-color: var(--color-accent);
      color: #fff;
      &:focus {
        top: var(--space-2);
      }
    }
    .topbar {
      position: sticky;
      top: 0;
      z-index: 20;
      display: flex;
      align-items: center;
      gap: var(--space-3);
      height: var(--topbar-height);
      padding: 0 var(--space-4);
      border-bottom: 1px solid var(--color-border);
      background-color: color-mix(in srgb, var(--color-bg-primary) 92%, transparent);
      backdrop-filter: blur(8px);
    }
    .logo {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      color: var(--color-text-primary);
      font-weight: var(--font-bold);
      font-size: 1.125rem;
      text-decoration: none;
      .mark {
        display: grid;
        place-items: center;
        width: 1.75rem;
        height: 1.75rem;
        border-radius: var(--radius-md);
        background-color: var(--color-accent);
        color: #fff;
      }
    }
    .menu-button {
      display: none;
    }
    .search {
      position: relative;
      flex: 1;
      max-width: 26rem;
      margin-left: auto;
      .icon {
        position: absolute;
        left: var(--space-3);
        top: 50%;
        translate: 0 -50%;
        color: var(--color-text-tertiary);
        pointer-events: none;
      }
      input {
        width: 100%;
        padding-left: 2.25rem;
        padding-right: 2rem;
        background-color: var(--color-bg-secondary);
      }
      kbd {
        position: absolute;
        right: var(--space-2);
        top: 50%;
        translate: 0 -50%;
        padding: 0 0.35rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-sm);
        font: var(--text-xs) var(--font-mono);
        color: var(--color-text-tertiary);
      }
    }
    .topbar-actions {
      display: flex;
      gap: var(--space-2);
    }
    .layout {
      display: grid;
      grid-template-columns: var(--sidebar-width) minmax(0, 1fr);
    }
    .sidebar {
      position: sticky;
      top: var(--topbar-height);
      height: calc(100vh - var(--topbar-height));
      overflow-y: auto;
      padding: var(--space-3);
      border-right: 1px solid var(--color-border);
      background-color: var(--color-bg-secondary);
      font-size: var(--text-sm);
      h2 {
        margin: var(--space-5) var(--space-3) var(--space-2);
        font-size: var(--text-xs);
        font-weight: var(--font-semibold);
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: var(--color-text-tertiary);
      }
      ul {
        list-style: none;
        margin: 0;
        padding: 0;
      }
      .feeds {
        margin-left: var(--space-4);
      }
    }
    .nav-link {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      min-height: 2rem;
      padding: var(--space-1) var(--space-3);
      border-radius: var(--radius-md);
      color: var(--color-text-secondary);
      text-decoration: none;
      .label {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .count {
        font-size: var(--text-xs);
        color: var(--color-text-tertiary);
        font-variant-numeric: tabular-nums;
      }
      .warn {
        color: var(--color-error);
      }
      &:hover {
        background-color: var(--color-bg-tertiary);
        color: var(--color-text-primary);
      }
      &[aria-current="page"] {
        background-color: var(--color-accent-subtle);
        color: var(--color-accent);
        font-weight: var(--font-medium);
        .count {
          color: var(--color-accent);
        }
      }
      &.category {
        font-weight: var(--font-medium);
        color: var(--color-text-primary);
      }
      .dot {
        width: 0.5rem;
        height: 0.5rem;
        border-radius: var(--radius-full);
      }
    }
    .sidebar-footer {
      margin-top: var(--space-5);
      padding: var(--space-3);
      border-top: 1px solid var(--color-border);
      font-size: var(--text-xs);
      color: var(--color-text-tertiary);
      a {
        display: flex;
        align-items: center;
        gap: var(--space-2);
        color: var(--color-text-secondary);
        text-decoration: none;
        &:hover {
          color: var(--color-accent);
        }
      }
      .ok {
        color: var(--color-success);
      }
      .error {
        color: var(--color-error);
      }
      p {
        margin-top: var(--space-2);
      }
    }
    .backdrop {
      display: none;
    }
    main {
      min-width: 0;
      &:focus {
        outline: none;
      }
    }
    .feed-intro {
      font-size: var(--text-sm);
      color: var(--color-text-secondary);
      .status {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-2);
        margin-top: var(--space-1);
        color: var(--color-text-tertiary);
        &.active .icon {
          color: var(--color-success);
        }
        &.stale .icon {
          color: var(--color-warning);
        }
        &.error {
          color: var(--color-error);
        }
      }
    }
    .filters {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-3);
      .field {
        min-width: 12rem;
      }
    }
    .recent ul {
      list-style: none;
      padding: 0;
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: var(--space-2);
      margin-top: var(--space-2);
    }
    .plain-header {
      padding: var(--space-5) var(--space-6) var(--space-4);
      h1 {
        font-size: var(--text-xl);
        &:focus {
          outline: none;
        }
      }
    }
    dialog {
      width: min(32rem, calc(100% - 2rem));
      padding: var(--space-6);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background-color: var(--color-surface);
      color: var(--color-text-primary);
      box-shadow: var(--shadow-lg);
      &::backdrop {
        background-color: rgb(0 0 0 / 0.4);
      }
      h2 {
        font-size: var(--text-lg);
        font-weight: var(--font-semibold);
      }
      table {
        width: 100%;
        margin-top: var(--space-4);
        border-collapse: collapse;
        font-size: var(--text-sm);
      }
      th {
        text-align: left;
        font-weight: var(--font-regular);
        padding: var(--space-1) 0;
      }
      td {
        color: var(--color-text-secondary);
      }
      kbd {
        display: inline-block;
        min-width: 1.5rem;
        padding: 0 0.35rem;
        border: 1px solid var(--color-border);
        border-bottom-width: 2px;
        border-radius: var(--radius-sm);
        font: var(--text-xs) var(--font-mono);
        text-align: center;
      }
      .close {
        position: absolute;
        top: var(--space-3);
        right: var(--space-3);
      }
    }

    @media (max-width: 64rem) {
      .menu-button {
        display: inline-flex;
      }
      .layout {
        grid-template-columns: minmax(0, 1fr);
      }
      .sidebar {
        position: fixed;
        z-index: 40;
        top: 0;
        left: 0;
        height: 100vh;
        width: min(var(--sidebar-width), 85vw);
        translate: -100% 0;
        visibility: hidden;
        transition:
          translate 0.2s ease-out,
          visibility 0.2s;
        box-shadow: var(--shadow-lg);
      }
      &.nav-open .sidebar {
        translate: 0 0;
        visibility: visible;
      }
      &.nav-open .backdrop {
        display: block;
        position: fixed;
        inset: 0;
        z-index: 30;
        border: none;
        background-color: rgb(0 0 0 / 0.35);
      }
    }
    @media (max-width: 40rem) {
      .topbar {
        gap: var(--space-2);
        padding: 0 var(--space-2);
      }
      .logo .name {
        display: none;
      }
      .search kbd {
        display: none;
      }
      .topbar-actions .label {
        display: none;
      }
    }
  `,P=(e,{icon:t,label:n,count:r,extra:a,className:o=``})=>h({class:[`nav-link`,o],href:`${i.base}${e}`,"aria-current":()=>u.pathname.val==e?`page`:`false`},t,y({class:`label`},n),a?y(a):void 0,r?y({class:`count`},r):void 0),F=()=>l.counts.val,re=()=>T({id:`sidebar`,class:`sidebar`,"aria-label":`Navigation`,onclick:e=>{e.target.closest(`a`)&&(d.val=!1)}},g({"aria-label":`Main`},_({role:`list`},v(P(`/all`,{icon:f(`inbox`),label:`All items`,count:()=>mt(F().unread)})),v(P(`/digest`,{icon:f(`digest`),label:`Digest`})),v(P(`/saved`,{icon:f(`bookmark`),label:`Saved`,count:()=>mt(F().saved)})),v(P(`/feeds`,{icon:f(`settings`),label:`Manage feeds`,extra:()=>{l.feedsRev.val;let e=l.feeds.filter(e=>l.health(e)==`error`).length;return e?y({class:`warn`,title:`${Q(e,`feed`)} with errors`},f(`alert`,{size:14}),y({class:`visually-hidden`},`, ${Q(e,`feed`)} with errors`)):``}})))),g({"aria-labelledby":`categories-heading`},D({id:`categories-heading`},`Categories`),()=>{l.feedsRev.val;let e=[...l.categories,``].map(e=>({category:e,feeds:l.feeds.filter(t=>t.category==e)})).filter(({category:e,feeds:t})=>e||t.length);return _({role:`list`},e.map(({category:e,feeds:t})=>v(P(e?`/category/${encodeURIComponent(e)}`:`/category`,{className:`category`,icon:y({class:`dot`,style:`background-color: ${I(e)}`,"aria-hidden":`true`}),label:e||`Uncategorized`,count:()=>mt(F().byCategory.get(e)?.unread??0)}),t.length?_({class:`feeds`,role:`list`},t.map(e=>v(P(`/feed/${encodeURIComponent(e.id)}`,{icon:N(e),label:qe(e),extra:()=>{l.feedsRev.val;let t=l.getFeed(e.id);return t&&l.health(t)==`error`?y({class:`warn`,title:t.error?.message},f(`alert`,{size:12}),y({class:`visually-hidden`},`, fetch error`)):``},count:()=>mt(F().byFeed.get(e.id)?.unread??0)})))):void 0)))}),p({class:`sidebar-footer`},()=>{l.feedsRev.val;let e=l.feeds.filter(e=>l.health(e)==`error`).length,t=Math.max(0,...l.feeds.map(e=>e.lastFetched??0));return p(h({href:`${i.base}/feeds`},e?y({class:`error`},f(`alert`,{size:16})):y({class:`ok`},f(`ok`,{size:16})),e?`${Q(e,`feed`)} with errors`:`All feeds healthy`),O(t?`Updated ${dt(t)}`:`Not updated yet`))})),ie=[`#3b82f6`,`#ec4899`,`#f59e0b`,`#6366f1`,`#a855f7`,`#14b8a6`,`#ef4444`,`#84cc16`],I=e=>{let t=l.categories.indexOf(e);return t<0?`#94a3b8`:ie[t%ie.length]},L,R=()=>x({class:`search`,role:`search`,onsubmit:e=>{e.preventDefault();let t=e.currentTarget.elements.namedItem(`q`).value.trim();clearTimeout(L),l.addRecentSearch(t);let n=t?`${i.base}/search/${encodeURIComponent(t)}`:`${i.base}/search`;r.location.pathname!=n&&r.history.pushState(null,``,n)}},S({for:`search-input`,class:`visually-hidden`},`Search articles`),f(`search`,{size:16}),C({id:`search-input`,name:`q`,class:`input`,type:`search`,placeholder:`Search articles…`,autocomplete:`off`,oninput:e=>{let t=e.target.value;clearTimeout(L),L=setTimeout(()=>{let e=t.trim(),n=e?`${i.base}/search/${encodeURIComponent(e)}`:`${i.base}/search`;if(r.location.pathname==n)return;let a=r.location.pathname.startsWith(`${i.base}/search`);r.history[a?`replaceState`:`pushState`]({keepFocus:!0},``,n)},200)}}),w({"aria-hidden":`true`},`/`)),z=async()=>{o(`Refreshing all feeds…`);let e=await a.refreshAll(),t=l.feeds.filter(e=>l.health(e)==`error`).length,n=`Refresh complete: ${Q(e,`new item`)}${t?`, ${Q(t,`feed`)} with errors`:``}`;o(n),s({message:n})},B=()=>m({class:`topbar`},b({type:`button`,class:`btn btn-ghost btn-icon menu-button`,"aria-label":`Menu`,"aria-controls":`sidebar`,"aria-expanded":()=>String(d.val),onclick:()=>d.val=!d.val},f(`menu`)),h({class:`logo`,href:`${i.base}/`},y({class:`mark`},f(`rss`,{size:16})),y({class:`name`},`Frontpage`)),R(),p({class:`topbar-actions`},b({type:`button`,class:`btn`,"aria-label":`Refresh all feeds`,disabled:()=>l.fetching.val.length>0,onclick:z},()=>y({class:l.fetching.val.length?`spin`:``,style:`display: inline-flex`},f(`refresh`,{size:16})),y({class:`label`,"aria-hidden":`true`},`Refresh`)),h({class:`btn btn-icon`,href:`${i.base}/feeds`,title:`Add a feed`,"aria-label":`Add a feed`},f(`plus`,{size:16})),b({type:`button`,class:`btn btn-icon`,title:`Keyboard shortcuts (?)`,"aria-label":`Keyboard shortcuts`,onclick:()=>V.showModal()},f(`keyboard`,{size:16})))),V=ee({"aria-labelledby":`shortcuts-title`},D({id:`shortcuts-title`},`Keyboard shortcuts`),b({type:`button`,class:`btn btn-ghost btn-icon close`,"aria-label":`Close`,onclick:()=>V.close()},f(`close`)),k(A([[[`j`],`Next item`],[[`k`],`Previous item`],[[`o`,`Enter`],`Open the selected item`],[[`s`],`Save or unsave the selected item`],[[`m`],`Mark the selected item read or unread`],[[`g`,`h`],`Go to all items`],[[`g`,`d`],`Go to the digest`],[[`g`,`s`],`Go to saved items`],[[`g`,`f`],`Go to the feeds page`],[[`/`],`Search`],[[`?`],`Show this help`]].map(([e,t])=>j(M({scope:`row`},e.map((t,n)=>[n?e[0]==`g`?` then `:` or `:``,w(t)])),te(t)))))),H=()=>[...document.querySelectorAll(`main .item[data-id]`)],U,W=()=>document.activeElement?.closest(`main [data-id]`)||(U?document.querySelector(`main [data-id="${CSS.escape(U)}"]`):null),G=e=>{U=e.dataset.id,e.querySelector(`.title a`)?.focus({preventScroll:!0}),e.scrollIntoView({block:`nearest`})},K=e=>{if(document.querySelector(`main .pager`)){document.querySelector(`main a[rel="${e>0?`next`:`prev`}"][href]`)?.click();return}let t=H();if(!t.length)return;let n=W(),r=n?t.indexOf(n):-1,i=t[Math.min(Math.max(r+e,0),t.length-1)]??t[0];G(r<0?t[0]:i)},q=()=>{let e=W()?.dataset.id;return e?l.findItem(e):void 0},ae=!1,oe,se=e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||V.open)return;let t=e.target;if(t.closest(`input, textarea, select, [contenteditable]`))e.key==`Escape`&&t.id==`search-input`&&t.blur();else if(e.key==`Escape`&&d.val)d.val=!1,document.querySelector(`.menu-button`)?.focus();else if(ae){ae=!1,clearTimeout(oe);let t={h:`/all`,d:`/digest`,s:`/saved`,f:`/feeds`}[e.key];if(t){e.preventDefault();let n=`${i.base}${t}`;r.location.pathname!=n&&r.history.pushState(null,``,n)}}else{switch(e.key){case`j`:K(1);break;case`k`:K(-1);break;case`o`:{let e=W()?.querySelector(`.title a`);if(e)e.click();else return;break}case`s`:{let e=q();if(!e)return;o(l.toggleSaved(e)?`Saved`:`Removed from saved`);break}case`m`:{let e=q();if(!e)return;let t=!l.isRead(e.id);l.setRead([e.id],t),o(t?`Marked as read`:`Marked as unread`);break}case`/`:document.getElementById(`search-input`)?.focus();break;case`?`:V.showModal();break;case`g`:ae=!0,oe=setTimeout(()=>ae=!1,1500);break;default:return}e.preventDefault()}};return function({componentState:e}){return r.document.addEventListener(`keydown`,se),a.start(),p({class:()=>[ne,d.val?`nav-open`:``],bauUnmounted:()=>{r.document.removeEventListener(`keydown`,se),a.stop()}},h({class:`skip-link`,href:`#main`,onclick:e=>{e.preventDefault(),document.getElementById(`main`)?.focus()}},`Skip to content`),B(),p({class:`layout`},re(),b({type:`button`,class:`backdrop`,"aria-label":`Close the menu`,tabindex:`-1`,onclick:()=>d.val=!1}),E({id:`main`,tabindex:`-1`},()=>(U=void 0,e.val??p()))),V)}}var $=I({config:{base:`/bau/frontendmentor/feed-reader/`.replace(/\/$/,``)}});$.stores={data:Xe($),router:st($),list:ot($)},$.refresher=Ae($.stores.data),$.announce=Me($);var{showToast:Tt,hideToast:Et}=ct($);$.showToast=Tt,$.hideToast=Et,o({routes:it({context:$,LayoutLanding:({componentState:e})=>$.bau.tags.div(()=>e.val??``)}),notFoundRoute:at({context:$}),onLocationChange:je({context:$,LayoutDefault:wt($)})}),window.addEventListener(`pagehide`,()=>$.stores.data.saveNow());export{Q as a,Ke as c,X as d,We as f,ke as h,ft as i,Ge as l,Je as m,St as n,dt as o,Ye as p,bt as r,gt as s,Ct as t,qe as u};