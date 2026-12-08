(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=(r,i)=>{if(typeof r!=`object`||!r||e(r))return!1;let a=n(r);return(a===Object.prototype||a===null)&&typeof r[Symbol.toStringTag]!=`string`||!(i&&r instanceof i)&&t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({}),h=(e,t)=>r(e,t)&&!c(e);function g(t){let r=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_,Node:v}=r,y=new Set,b=[],x,S=e=>_.createElement(e),C=e=>r.requestAnimationFrame(e),w=t=>e(t)?t:[],T=(e,t,n)=>{let r=x;x=t;try{return e(n)}catch(e){return g({error:e}),n}finally{x=r}},E=0,D=!1,O=t=>{let{el:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.det=-1,!0):t.det!==-1&&(t.det??=E,t.det==E&&(D=!0))},k=new Set,A=!1,j=()=>{A||(A=!0,C(()=>r.setTimeout(M)))},M=()=>{A=!1,E++,D=!1,y.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];O(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&y.delete(e)}),D&&(A=!0,r.setTimeout(M,100))},N=0,P=!1,F=(e,t)=>{if(!b.length&&(P?C(I):queueMicrotask(I)),b.push([e,t,++N]),e.listeners)for(let t of e.listeners)t.dirty=!0},I=()=>{for(let e=0,t=b.length;e<t;){let n;for(let r=e;r<t;r++){let e=b[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)q(e.computed,e);t=b.length}let e=b;b=[];let t=k;k=new Set,P=!0;let n=new Map;for(let[t,r,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(n.has(e)||n.set(e,{state:t,ops:[]}),n.get(e).ops.push(r)):n.set(e,0));let r=(e,t)=>{try{re(e,t)}catch(e){g({error:e})}};for(let[e,i]of n){if(!i){r(e);continue}let{state:n,ops:a}=i;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?r(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?r(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&w(n.rawVal).length==e.el.children.length?r(e,[`setIndexes`,void 0,a,n.rawVal]):a.length==1&&f.includes(a[0][0])?r(e,a[0]):r(e,[`assign`,w(n.rawVal),t]))}P=!1,j()},L=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),y.add(t),t.bindings.push(e))},ee=(e,t)=>{for(let n of t)c(n)&&L(e,n)},R,z={g:{add:e=>L(R,e)}},te=(e,t,n)=>{let r=x,i=R;x=z,R=e;try{return t(n)}catch(e){return g({error:e}),n}finally{x=r,R=i}},ne=e=>{let t=x,n=R;x=z,R=e;try{return e.fn({element:e.el})}finally{x=t,R=n}};class B{constructor(e,t,n,r,i,a,o){this.op=N,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let re=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:c,key:l,prp:u}=e;if(t)return ae(r,c,t);if(l!==void 0)return le(r,l,u,i?ne(e):a?a({element:r})(...n.map(o)):n.val,!0);let d=i?ne(e):a?a({element:r,renderItem:c})(...n.map(o)):n.rawVal;if(d!==r){if(r.nodeType==3&&d!=null&&d!==!1&&typeof d!=`object`){r.data=d;return}let t=s(e.el=W(d)),n=s(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class V{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(t,n,r){let{s:i,d:o,p:s,t:u}=this;if(x?.g?.add(i),n===`_bauRaw`)return t;if(n===`_bauPath`)return s;let f=t[n],p=f?._bauPath;if(p?!s.length&&p[0]!==n:!c(f)&&a(f)){let e=l(f);t[n]=new Proxy(e,new V(i,o,[...s,n],u??e))}else if(e(t)&&d.includes(n)){let e=t[n];return(...r)=>{let a=e.apply(t,r);return F(i,[n,a,r,o,s]),a}}return Reflect.get(t,n,r)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),u=[...o,t],d=l(a);if(s&&l(d[u[0]])!==s){let e=d.findIndex?.(e=>l(e)===s);if(!(e>=0))return F(i),c;u[0]=``+e}let f=d;for(let e=0;e<u.length-1;e++)k.add(f=l(f[u[e]]));return F(i,[`setItem`,0,0,a,u]),c}}let ie=(e,t)=>new Proxy(t,new V(e,t)),ae=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=_.createDocumentFragment();for(let e=0;e<n.length;e++)i.appendChild(t(n[e],r+e));e.appendChild(i)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let d=[],f=i,p=[],m=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&f.has(l(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(p[r]=-1,t(e,r,i)):(d[s]=!0,p[r]=s,n[s])});if(p.every(e=>e<0)){e.replaceChildren(...m);return}n.forEach((e,t)=>d[t]||e.remove());let h=u(p);for(let e=m.length-1,t=null;e>=0;t=m[e--])h[e]||s(m[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,l(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class H{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&a(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return x?.g?.add(this),this.computed&&this.dirty&&q(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?ie(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;x?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&F(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&F(this))}}H.prototype.__isState=!0;let U=(e,t)=>new H(e,t),W=t=>{if(t==null||t===!1){let e=S(`span`);return e.style.display=`none`,e}if(typeof t==`object`){if(t.nodeType)return t;if(e(t)){let e=[];return G(e,t),e}}return _.createTextNode(t)},G=(t,n)=>{for(let r of n)e(r)?G(t,r):t.push(W(r))},K=[],q=(e,t)=>{let n=K.pop()??{g:new Set,s:new Set};t.val=T(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),K.push(n),t.dirty=!1},oe=(e,t)=>{let n=U(void 0,t);return n.computed=e,q(e,n),n},se=(t,n)=>{let r=n.rawVal,i=typeof r==`string`,a=i?_.createTextNode(r):W(r);L(new B(a,void 0,void 0,void 0,n),n),i||!e(a)?t.appendChild(a):t.append(...a)},J=(t,n)=>{if(e(n))return Y(t,n,0);if(n==null)return;if(typeof n==`object`&&n.nodeType)return t.appendChild(n);if(c(n))return se(t,n);if(!i(n))return t.appendChild(W(n));let r=me(n);e(r)?t.append(...r):t.appendChild(r)},Y=(e,t,n)=>{for(let r=n;r<t.length;r++)J(e,t[r])},X=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??X(n(e),t)),ce=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,le=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=ce(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},ue=(e,t,n,r,i)=>{let a,s;i==1?(s=n.val,a=new B(e,t,r,void 0,n),L(a,n)):i==2?(a=new B(e,t,r,n),s=te(a,n,{element:e})):(s=n.renderProp({element:e})(...n.deps.map(o)),a=new B(e,t,r,void 0,n.deps,n.renderProp),ee(a,n.deps)),le(e,t,r,s,!1)},Z=(e,t,n=1)=>C(()=>e.isConnected?t():n&&Z(e,t,n-1)),Q=new Map,$,de=(e,t)=>{$??=new r.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of Q)e.isConnected||(Q.delete(e),t({element:e}));Q.size||$.disconnect()}),Q.size||$.observe(e.ownerDocument,{childList:!0,subtree:!0}),Q.set(e,t)},fe=(e,t)=>new r.MutationObserver(n=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),pe=(e=``)=>new Proxy({},{get:(t,r)=>t[r]??=(()=>{let t=e?_.createElementNS(e,r):S(r),a=n(t),o=e||r.includes(`-`),s=Object.create(null);return function(){let n=arguments.length,l=arguments[0],u=n>0&&h(l,v),d=o?t.cloneNode(!1):S(r),f=!1,m=!1;if(u){for(let t in l){if(!Object.hasOwn(l,t))continue;let n=l[t];if(t[0]==`b`&&p.includes(t)){t==`bauUpdate`?d[t]=n:m=!0;continue}if(n==null)continue;let{isProp:r,autofocus:o,htmlClass:u,event:h}=s[t]??={isProp:!!X(a,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(f||=o,typeof n==`string`){r?d[t]=n:u?d.className=n:d.setAttribute(t,n);continue}if(typeof n==`function`&&r&&h&&!n.isDerived&&!(`renderProp`in n)){d[t]=n;continue}let g=c(n)?1:typeof n==`function`&&(!h||n.isDerived)&&i(n)?2:n.renderProp;g?ue(d,t,n,r,g):r?d[t]=n:d.setAttribute(t,ce(n))}m&&l.bauChildMutated&&fe(d,l.bauChildMutated)}let g=+!!u;if(n-g==1){let e=arguments[g];typeof e==`string`&&e||typeof e==`number`?d.textContent=e:J(d,e)}else n>g&&Y(d,arguments,g);return f&&d.autofocus&&d.focus&&Z(d,()=>d.focus()),m&&(l.bauCreated?.({element:d}),(l.bauMounted||l.bauUnmounted)&&Z(d,()=>{l.bauUnmounted&&de(d,l.bauUnmounted),l.bauMounted?.({element:d})})),d}})()}),me=e=>{let t=new B(void 0,void 0,void 0,e);return t.el=W(te(t,e,m))},he=({deps:e,element:t,render:n,renderItem:r})=>{let i=W(n({element:t,renderItem:r})(...e.map(o))),a=new B(i,void 0,void 0,void 0,e,n,r);return ee(a,e),i};return{tags:pe(),tagsNS:pe,state:U,bind:he,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t,i)=>{let a=W(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,he({deps:[e],render:({renderItem:e})=>n=>{let r=w(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:oe,stateSet:y}}var _=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},v=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},y=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function b(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=y(i,a),s=_(o);return!n.getElementById(s)&&v(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var x=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],S=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],C=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],w=e=>`var(--color-${e})`,T=e=>`var(--color-${e}-lightest)`,E=()=>x.map(([e])=>`
.outline.${e} {
  border: 1px solid var(--color-border);
  color: var(--font-color-base)
}
.soft.${e} {
  background-color: ${T(e)};
}
.solid.${e} {
  background-color: ${w(e)};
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
`),O=()=>x.flatMap(([e])=>[`--color-${e}-s: var(--color-${e}-dark-s);`,`--color-${e}-text: hsl(var(--color-${e}-h), var(--color-${e}-s), 70%);`]).join(`
`),k=e=>100-e*10,A=()=>Array(10).fill(``).map((e,t)=>`--color-gray-${t*100}: hsl(240, 5%, ${k(t)}%);`).join(`
`),j=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),M=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...S.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...C.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function N({createGlobalStyles:e},{colorPalette:t=x}={}){e`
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
  `}function P(e){let t=g(),n=b({target:window.document.getElementById(`bau-css`)});return N(n),{bau:t,...n,tr:e=>e,window,...e}}var F=[`days`,`hours`,`minutes`,`seconds`];function I(e){let{bau:t,css:n,keyframes:r}=e,{body:i,h1:a,div:o,small:s,img:c,a:l,footer:u,li:d,ul:f,main:p}=t.tags;return()=>{let e=F.reduce((e,n)=>(e[n]={current:t.state(`00`),old:t.state(`00`)},e),{});function m(){let t=new Date,n=new Date(t.getFullYear()+1,0,1).getTime()-t.getTime(),{days:r,hours:i,minutes:a,seconds:o}=e;r.old.val=r.current.val,r.current.val=`${Math.floor(n/1e3/60/60/24)}`,i.old.val=i.current.val,i.current.val=`${Math.floor(n/1e3/60/60)%24}`.padStart(2,`0`),a.old.val=a.current.val,a.current.val=`${Math.floor(n/1e3/60)%60}`.padStart(2,`0`),o.old.val=o.current.val,o.current.val=`${Math.floor(n/1e3)%60}`.padStart(2,`0`)}m(),setInterval(m,1e3);let h=r`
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
          `},o({class:`top`,"data-value":t},e),o({class:`bottom`,"data-value":e},t)),v=F.map(n=>{let r=_(e[n]);return t.derive(()=>{e[n].current.val,r.classList.remove(`animate`),r.offsetHeight,r.classList.add(`animate`)}),r}),y=()=>o({class:`countdown`},F.map((e,t)=>o({class:`time`},v[t],s(e)))),b=n`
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
          `},f([{name:`facebook`,href:`https://facebook.com`},{name:`instagram`,href:`https://instagram.com`},{name:`pinterest`,href:`https://pinterest.com`}].map(({name:e,href:t})=>d(l({href:t},c({src:`./assets/images/icon-${e}.svg`,alt:e})))))))}}var L=I(P());document.getElementsByTagName(`body`)[0].replaceWith(L());