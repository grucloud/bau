(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=(r,i)=>{if(typeof r!=`object`||!r||e(r))return!1;let a=n(r);return(a===Object.prototype||a===null)&&typeof r[Symbol.toStringTag]!=`string`||!(i&&r instanceof i)&&t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({}),h=(e,t)=>r(e,t)&&!c(e);function g(t){let r=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_,Node:v}=r,y,b=new Set,x=[],S,C=e=>_.createElement(e),w=e=>r.requestAnimationFrame(e),T=t=>e(t)?t:[],E=(e,t,n)=>{let r=S;S=t;try{return e(n)}catch(e){return g({error:e}),n}finally{S=r}},D=0,O=!1,k=t=>{let{el:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.det=-1,!0):t.det!==-1&&(t.det??=D,t.det==D&&(O=!0))},A=new Set,j=!1,ee=()=>{j||(j=!0,w(()=>r.setTimeout(M)))},M=()=>{j=!1,D++,O=!1,b.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];k(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&b.delete(e)}),O&&(j=!0,r.setTimeout(M,100))},te=0,N=!1,P=(e,t)=>{if(!x.length&&(N?w(ne):queueMicrotask(ne)),x.push([e,t,++te]),e.listeners)for(let t of e.listeners)t.dirty=!0},ne=()=>{for(let e=0,t=x.length;e<t;){let n;for(let r=e;r<t;r++){let e=x[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)K(e.computed,e);t=x.length}let e=x;x=[];let t=A;A=new Set,N=!0;let n=new Map;for(let[t,r,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(n.has(e)||n.set(e,{state:t,ops:[]}),n.get(e).ops.push(r)):n.set(e,0));let r=(e,t)=>{try{ae(e,t)}catch(e){g({error:e})}};for(let[e,i]of n){if(!i){r(e);continue}let{state:n,ops:a}=i;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?r(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?r(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(n.rawVal).length==e.el.children.length?r(e,[`setIndexes`,void 0,a,n.rawVal]):a.length==1&&f.includes(a[0][0])?r(e,a[0]):r(e,[`assign`,T(n.rawVal),t]))}N=!1,ee()},F=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),b.add(t),t.bindings.push(e))},I=(e,t)=>{for(let n of t)c(n)&&F(e,n)},L,re={g:{add:e=>F(L,e)}},R=(e,t,n)=>{let r=S,i=L;S=re,L=e;try{return t(n)}catch(e){return g({error:e}),n}finally{S=r,L=i}},ie=e=>{let t=S,n=L;S=re,L=e;try{return e.fn({element:e.el})}finally{S=t,L=n}};class z{constructor(e,t,n,r,i,a,o){this.op=te,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let ae=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:c,key:l,prp:u}=e;if(t)return oe(r,c,t);if(l!==void 0)return Q(r,l,u,i?ie(e):a?a({element:r})(...n.map(o)):n.val,!0);let d=i?ie(e):a?a({element:r,renderItem:c})(...n.map(o)):n.rawVal;if(d!==r){if(r.nodeType==3&&d!=null&&d!==!1&&typeof d!=`object`){r.data=d;return}let t=s(e.el=W(d)),n=s(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class B{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(t,n,r){let{s:i,d:o,p:s,t:u}=this;if(S?.g?.add(i),n===`_bauRaw`)return t;if(n===`_bauPath`)return s;let f=t[n],p=f?._bauPath;if(p?!s.length&&p[0]!==n:!c(f)&&a(f)){let e=l(f);t[n]=new Proxy(e,new B(i,o,[...s,n],u??e))}else if(e(t)&&d.includes(n)){let e=t[n];return(...r)=>{let a=e.apply(t,r);return P(i,[n,a,r,o,s]),a}}return Reflect.get(t,n,r)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),u=[...o,t],d=l(a);if(s&&l(d[u[0]])!==s){let e=d.findIndex?.(e=>l(e)===s);if(!(e>=0))return P(i),c;u[0]=``+e}let f=d;for(let e=0;e<u.length-1;e++)A.add(f=l(f[u[e]]));return P(i,[`setItem`,0,0,a,u]),c}}let V=(e,t)=>new Proxy(t,new B(e,t)),oe=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let d=[],f=i,p=[],m=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&f.has(l(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(p[r]=-1,t(e,r,i)):(d[s]=!0,p[r]=s,n[s])});if(p.every(e=>e<0)){e.replaceChildren(...m);return}n.forEach((e,t)=>d[t]||e.remove());let h=u(p);for(let e=m.length-1,t=null;e>=0;t=m[e--])h[e]||s(m[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,l(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class H{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&a(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return S?.g?.add(this),this.computed&&this.dirty&&K(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?V(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;S?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&P(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&P(this))}}H.prototype.__isState=!0;let U=(e,t)=>new H(e,t),W=t=>{if(t==null||t===!1){let e=C(`span`);return e.style.display=`none`,e}if(typeof t==`object`){if(t.nodeType)return t;if(e(t)){let e=[];return se(e,t),e}}return _.createTextNode(t)},se=(t,n)=>{for(let r of n)e(r)?se(t,r):t.push(W(r))},G=[],K=(e,t)=>{let n=G.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),G.push(n),t.dirty=!1},ce=(e,t)=>{let n=U(void 0,t);return n.computed=e,K(e,n),n},q=(e,t)=>F(new z(e,void 0,void 0,void 0,t),t),J=(t,n)=>{let r=n.rawVal,i=typeof r==`string`,a=i?_.createTextNode(r):W(r);q(a,n),i||!e(a)?t.appendChild(a):t.append(...a)},Y=(t,n)=>{if(e(n))return X(t,n,0);if(n==null)return;if(typeof n==`object`&&n.nodeType)return t.appendChild(n);if(c(n))return J(t,n);if(!i(n))return t.appendChild(W(n));let r=_e(n);e(r)?t.append(...r):t.appendChild(r)},X=(e,t,n)=>{for(let r=n;r<t.length;r++)Y(e,t[r])},Z=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??Z(n(e),t)),le=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,Q=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=le(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},ue=(e,t)=>c(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&i(e)?2:0),de=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new z(e,t,r,void 0,n),F(a,n);else if(i==2)a=new z(e,t,r,n),s=R(a,n,{element:e});else{if(i===y)return y(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(o)),a=new z(e,t,r,void 0,n.deps,n.renderProp),I(a,n.deps)}Q(e,t,r,s,!1)},fe=(e,t,n=1)=>w(()=>e.isConnected?t():n&&fe(e,t,n-1)),$=new Map,pe,me=(e,t)=>{pe??=new r.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of $)e.isConnected||($.delete(e),t({element:e}));$.size||pe.disconnect()}),$.size||pe.observe(e.ownerDocument,{childList:!0,subtree:!0}),$.set(e,t)},he=(e,t)=>new r.MutationObserver(n=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),ge=(e=``)=>new Proxy({},{get:(t,r)=>r!=`then`&&(t[r]??=(()=>{let t=e?_.createElementNS(e,r):C(r),i=n(t),a=e||r.includes(`-`),o=Object.create(null);return function(){let n=arguments.length,s=arguments[0],c=n>0&&h(s,v),l=a?t.cloneNode(!1):C(r),u=!1,d=!1;if(c){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&p.includes(t)){t==`bauUpdate`?l[t]=n:d=!0;continue}if(n==null)continue;let{isProp:r,autofocus:a,htmlClass:c,event:f}=o[t]??={isProp:!!Z(i,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(u||=a,typeof n==`string`){r?l[t]=n:c?l.className=n:l.setAttribute(t,n);continue}if(typeof n==`function`&&r&&f&&!n.isDerived&&!(`renderProp`in n)){l[t]=n;continue}let m=ue(n,f);m?de(l,t,n,r,m):r?l[t]=n:l.setAttribute(t,le(n))}d&&s.bauChildMutated&&he(l,s.bauChildMutated)}let f=+!!c;if(n-f==1){let e=arguments[f];typeof e==`string`&&e||typeof e==`number`?l.textContent=e:Y(l,e)}else n>f&&X(l,arguments,f);return u&&l.autofocus&&l.focus&&fe(l,()=>l.focus()),d&&(s.bauCreated?.({element:l}),(s.bauMounted||s.bauUnmounted)&&fe(l,()=>{s.bauUnmounted&&me(l,s.bauUnmounted),s.bauMounted?.({element:l})})),l}})())}),_e=e=>{let t=new z(void 0,void 0,void 0,e);return t.el=W(R(t,e,m))},ve=({deps:e,element:t,render:n,renderItem:r})=>{let i=W(n({element:t,renderItem:r})(...e.map(o))),a=new z(i,void 0,void 0,void 0,e,n,r);return I(a,e),i},ye={tags:ge(),tagsNS:ge,state:U,bind:ve,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t,i)=>{let a=W(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ve({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:ce,stateSet:b};if(t?.templateFactory){let e=t.templateFactory({document:_,isState:c,subscribeChild:q,getPropKind:ue,bindProp:de,writeProp:Q});y=e.prepareProp,ye.template=e.template}return ye}var _=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},v=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},y=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function b(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=y(i,a),s=_(o);return!n.getElementById(s)&&v(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var x=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],S=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],C=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],w=e=>`var(--color-${e})`,T=()=>x.map(([e])=>`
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
  `}function M(e){let t=g(),n=b({target:window.document.getElementById(`bau-css`)});return ee(n),{bau:t,...n,tr:e=>e,window,...e}}var te=({parents:e=[],routes:t})=>t.flatMap(t=>{let n=[...e,t];return[...t.action||t.redirect&&!t.children?[{chain:n,regex:N(n)}]:[],...t.children?te({parents:n,routes:t.children}):[]]}),N=e=>{let t=e.map(({path:e})=>e instanceof RegExp?e.source:e).filter(Boolean).map(e=>String.raw`\/${e}`).join(``);return RegExp(`^${t||String.raw`\/`}$`)},P=/^[\0-\x20]*[a-z][a-z\d+.-]*:/i,ne=(e,t)=>{let{defaultPrevented:n,button:r,metaKey:i,ctrlKey:a,shiftKey:o,altKey:s}=e;if(n||r||i||a||o||s)return!1;let c=t.getAttribute(`href`),{target:l,origin:u,pathname:d,search:f,hash:p}=t,{location:m}=window;return!!c&&!P.test(c)&&(!l||l==`_self`)&&!t.hasAttribute(`download`)&&u==m.origin&&!(p&&d==m.pathname&&f==m.search)};function F({context:e,base:t=``,container:n,routes:r}){let{bau:i,window:a}=e,{document:o,history:s}=a,c,l=e=>{for(let{chain:t,regex:n}of c??[]){let r=e.match(n);if(r)return{chain:t,match:r}}},u=e=>{let t=l(e);if(!t)throw Error(`No route for ${e}`);return t},d=({chain:e,search:t})=>e.reduce((e,t)=>t.search?{...e,...t.search(e)}:e,Object.fromEntries(new URLSearchParams(t))),f=({chain:e,match:t},n)=>e.at(-1).action({match:t,search:n}),p=[],m={leave:new Set,show:new Set,error:new Set},h=(e,t)=>(m[e].add(t),()=>m[e].delete(t)),g=e=>{if(!m.error.size)throw e;for(let t of m.error)t({error:e,to:M.val})},_=e=>{let t=f(e,M.val.search),n=e.chain.filter(e=>e.layout),r=0;for(;p[r]&&p[r].route===n[r];)r++;let a=t.component(),o=[];for(let e=n.length-1;e>=r;e--){let t=i.state(a);a=n[e].layout({outlet:t}),o.unshift({route:n[e],outlet:t})}return{result:t,depth:r,child:a,created:o}},v=i.state();i.derive(()=>{let e=v.val?.();e&&(o.title=e)});let y=i.state(),b=new Map,x=e=>{for(let t of o.head.querySelectorAll(`meta[name]`))if(t.name==e)return t},S=(e,t)=>{let n=x(e);if(t==null)return n?.remove();n||(n=o.createElement(`meta`),n.name=e,o.head.append(n)),n.content=t},C=(e={})=>{for(let t in e)e[t]!=null&&!b.has(t)&&b.set(t,x(t)?.content??null);for(let[t,n]of b)S(t,e[t]??n)};i.derive(()=>C(y.val?.()));let w,T=e=>{let t=E,r=M.val;if(w){for(let e of m.leave)if(e({from:w,to:r}),t!=E)return}let i=[...L];L.clear();let a;try{a=_(e)}catch(e){for(let e of i)L.add(e);return g(e)}let{result:s,depth:c,child:l,created:u}=a;c?p[c-1].outlet.val=l:n.replaceChildren(l),p=[...p.slice(0,c),...u],v.val=s.title;let d=s.title?.();d&&(o.title=d),y.val=s.meta,C(s.meta?.());let f={from:w,to:r,route:s};w=r;for(let e of m.show)if(e(f),t!=E)return},E=0,D=({found:e,index:t,render:n})=>{for(;t<e.chain.length;t++){let{redirect:r}=e.chain[t],i;try{i=typeof r==`function`?r({match:e.match,search:M.val.search}):r}catch(e){return g(e)}if(i?.then){let r=t+1;return i.then(t=>n==E&&(t?z(t):D({found:e,index:r,render:n})),e=>n==E&&g(e))}if(i)return z(i)}T(e)},O=()=>{let e=++E,t=l(N);if(!t)return g(Error(`No route for ${N}`));D({found:t,index:0,render:e})},k=e=>e==t||e.startsWith(`${t}/`),A=e=>(k(e)?e.slice(t.length):e)||`/`,j=e=>e[0]==`/`?t+e:e,ee=()=>{let{search:e,hash:t}=a.location,n=A(a.location.pathname),{_bauIndex:r,...i}=s.state??{};return{pathname:n,search:d({chain:l(n)?.chain??[],search:e}),hash:t,state:i}},M=i.state(ee()),N=M.val.pathname,P=s.state?._bauIndex??0;s.replaceState({...s.state,_bauIndex:P},``);let F=()=>{M.val=ee(),N!=M.val.pathname&&(N=M.val.pathname,O())},I=({url:e,replace:t=!1,state:n={},resetScroll:r=!0})=>{let i=a.location.pathname;t||=new URL(e,a.location.href).href==a.location.href,t||P++,s[t?`replaceState`:`pushState`]({...n,_bauIndex:P},``,e),r&&a.location.pathname!=i&&a.scrollTo({top:0,left:0}),F()},L=new Set,re=()=>{for(let{when:e,confirm:t}of L)if(e())return t();return!0},R=({when:e,confirm:t=()=>a.confirm(`Leave this page? Your changes will be lost.`)})=>{let n={when:e,confirm:t};return L.add(n),()=>L.delete(n)};a.addEventListener(`beforeunload`,e=>{for(let{when:t}of L)if(t())return e.preventDefault()});let ie=e=>{let t=new URL(e.url,a.location.href).pathname==a.location.pathname||re();t?.then?t.then(t=>t&&I(e)):t&&I(e)},z=e=>I({url:j(e),replace:!0}),ae=(e,{search:t,...n}={})=>{let r=j(e);if(t){let e=typeof t==`function`?t(M.val.search):t,n=new URLSearchParams;for(let[t,r]of Object.entries(e))r==null||n.set(t,r);let i=String(n);r=`${r||a.location.pathname}${i&&`?`}${i}`}ie({...n,url:r})},B;a.addEventListener(`popstate`,()=>{let e=s.state?._bauIndex;e??(e=P+1,s.replaceState({...s.state,_bauIndex:e},``));let t=P-e;if(P=e,B==`skip`)return B=void 0;let n=B==`pass`||A(a.location.pathname)==N||re();if(B=void 0,n===!0)return F();B=`skip`,s.go(t),n?.then?.(e=>{e&&(B=`pass`,s.go(-t))})}),o.addEventListener(`click`,e=>{let t=e.target.closest?.(`a`);t&&ne(e,t)&&k(t.pathname)&&(e.preventDefault(),ie({url:t.getAttribute(`href`)}))});let V=new WeakSet,oe=e=>{let t=e.target.closest?.(`a`);if(t?.origin==a.location.origin&&k(t.pathname))for(let e of l(A(t.pathname))?.chain??[])e.preload&&!V.has(e)&&(V.add(e),e.preload())};o.addEventListener(`pointerover`,oe),o.addEventListener(`focusin`,oe);let H={resolve:({pathname:e,search:t=``})=>{let n=u(e);return f(n,d({chain:n.chain,search:t}))},navigate:ae,location:M,block:R,refresh:()=>O(),on:h};return e.router=H,c=te({routes:r()}),M.val=ee(),O(),H}var I=[{text:`Collection`,href:`collection`},{text:`Men`,href:`men`},{text:`Women`,href:`women`},{text:`About`,href:`about`},{text:`Contact`,href:`contact`}],L=e=>{let{bau:t,css:n}=e,{a:r,ul:i,li:a,nav:o}=t.tags,s=n`
    & ul {
      display: flex;
      list-style: none;
      > li {
        & a {
          text-decoration: none;
        }
      }
    }
  `;return{NavLink:e=>o({class:s,...e},i(I.map(({text:e,href:t})=>a(r({href:t},e)))))}},re=`dialog-cart`,R=`drawer`,ie=(e,{cartState:t})=>{let{bau:n,css:r}=e,{header:i,div:a,img:o,button:s,span:c,dialog:l,form:u}=n.tags,{svg:d,use:f}=n.tagsNS(`http://www.w3.org/2000/svg`),p=n.derive(()=>t.val.reduce((e,{quantity:t})=>e+=t,0)),{NavLink:m}=L(e),h=()=>l({id:R,onclick:({target:e,currentTarget:t})=>{e==t&&e.close()},class:r`
          padding: 1rem;
          min-width: 200px;
          & > form {
            & > nav {
              margin-block: 2rem;
              & > ul {
                gap: 1rem;
                flex-direction: column;
                > li {
                  padding-bottom: 0.3rem;
                  & a {
                    color: var(--font-color-base);
                    font-weight: bold;
                    font-size: 1rem;
                  }
                }
              }
            }
          }
        `},u(i(s({type:`button`,"aria-label":`Close menu`,onclick:_(R)},`❌`)),m({onclick:_(R)}))),g=r`
    position: sticky;
    align-self: start;
    top: 0;
    z-index: 2;
    display: flex;
    align-items: stretch;
    background-color: var(--background-color);
    padding-inline: 1rem;
    border-bottom: 1px solid var(--color-emphasis-200);
    gap: 2rem;
    & .header-left {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      & button.burger {
        display: none;
        padding: 1rem;
        @media (max-width: 600px) {
          display: inline-flex;
        }
      }
      flex-grow: 0;
    }
    & > nav {
      display: flex;
      @media (max-width: 600px) {
        display: none;
      }
      align-items: stretch;
      & ul {
        align-items: stretch;
        gap: 1.5rem;
        padding: 0;

        > li {
          display: flex;
          align-items: center;
          position: relative;
          &::after {
            content: "";
            transition: all 0.4s;
            background-color: transparent;
            position: absolute;
            bottom: 0;
            left: 0;
            height: 4px;
            width: 100%;
          }
          &:hover {
            &::after {
              content: "";
              background-color: var(--color-primary);
            }
          }
          > a {
            color: var(--color-emphasis-700);
            &:hover {
              font-weight: bolder;
            }
            font-size: 0.9rem;
          }
        }
      }
    }

    .header-right {
      flex-grow: 1;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      gap: 2rem;
      margin-block: 1rem;
      & button[aria-label="cart"] {
        position: relative;
        color: var(--color-emphasis-700);
      }
      & img.avatar {
        transition: all 0.2s;
        &:hover {
          outline: 3px solid var(--color-primary);
        }
        border-radius: 100%;
      }
    }
  `,_=e=>()=>{let t=document.getElementById(e);t.open?t.close():t.showModal()};return{Header:()=>[h(),i({class:g},a({class:`header-left`},s({"aria-label":`menu`,class:`burger`,onclick:_(R)},o({src:`/bau/frontendmentor/e-commerce-product-page/assets/images/icon-menu.svg`,alt:`Menu`,width:15,height:15})),o({class:`logo`,src:`/bau/frontendmentor/e-commerce-product-page/assets/images/logo.svg`,alt:`sneakers`,width:138,height:20})),m({}),a({class:`header-right`},s({"aria-label":`cart`,onclick:_(re)},d({width:22,height:20,viewBox:`0 0 22 22`,fill:`currentColor`},f({href:`/bau/frontendmentor/e-commerce-product-page/assets/images/icon-cart.svg#cart`})),()=>p.val>0&&c({class:[`badge`,`solid`]},p)),s(o({class:`avatar`,src:`/bau/frontendmentor/e-commerce-product-page/assets/images/image-avatar.png`,alt:`Your profile`,width:55,height:55}))))]}},z=/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i,ae=Math.ceil,B=Math.floor,V=`[BigNumber Error] `,oe=V+`Number primitive has more than 15 significant digits: `,H=1e14,U=14,W=0x1fffffffffffff,se=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13],G=1e7,K=1e9;function ce(e){var t,n,r,i=v.prototype={constructor:v,toString:null,valueOf:null},a=new v(1),o=20,s=4,c=-7,l=21,u=-1e7,d=1e7,f=!1,p=1,m=0,h={prefix:``,groupSize:3,secondaryGroupSize:0,groupSeparator:`,`,decimalSeparator:`.`,fractionGroupSize:0,fractionGroupSeparator:`\xA0`,suffix:``},g=`0123456789abcdefghijklmnopqrstuvwxyz`,_=!0;function v(e,t){var i,a,c,l,f,p,m,h,y=this;if(!(y instanceof v))return new v(e,t);if(t==null){if(e&&e._isBigNumber===!0){y.s=e.s,!e.c||e.e>d?y.c=y.e=null:e.e<u?y.c=[y.e=0]:(y.e=e.e,y.c=e.c.slice());return}if((p=typeof e==`number`)&&e*0==0){if(y.s=1/e<0?(e=-e,-1):1,e===~~e){for(l=0,f=e;f>=10;f/=10,l++);l>d?y.c=y.e=null:(y.e=l,y.c=[e]);return}h=String(e)}else{if(!z.test(h=String(e)))return r(y,h,p);y.s=h.charCodeAt(0)==45?(h=h.slice(1),-1):1}(l=h.indexOf(`.`))>-1&&(h=h.replace(`.`,``)),(f=h.search(/e/i))>0?(l<0&&(l=f),l+=+h.slice(f+1),h=h.substring(0,f)):l<0&&(l=h.length)}else{if(X(t,2,g.length,`Base`),t==10&&_)return y=new v(e),S(y,o+y.e+1,s);if(h=String(e),p=typeof e==`number`){if(e*0!=0)return r(y,h,p,t);if(y.s=1/e<0?(h=h.slice(1),-1):1,v.DEBUG&&h.replace(/^0\.0*|\./,``).length>15)throw Error(oe+e)}else y.s=h.charCodeAt(0)===45?(h=h.slice(1),-1):1;for(i=g.slice(0,t),l=f=0,m=h.length;f<m;f++)if(i.indexOf(a=h.charAt(f))<0){if(a==`.`){if(f>l){l=m;continue}}else if(!c&&(h==h.toUpperCase()&&(h=h.toLowerCase())||h==h.toLowerCase()&&(h=h.toUpperCase()))){c=!0,f=-1,l=0;continue}return r(y,String(e),p,t)}p=!1,h=n(h,t,10,y.s),(l=h.indexOf(`.`))>-1?h=h.replace(`.`,``):l=h.length}for(f=0;h.charCodeAt(f)===48;f++);for(m=h.length;h.charCodeAt(--m)===48;);if(h=h.slice(f,++m)){if(m-=f,p&&v.DEBUG&&m>15&&(e>W||e!==B(e)))throw Error(oe+y.s*e);if((l=l-f-1)>d)y.c=y.e=null;else if(l<u)y.c=[y.e=0];else{if(y.e=l,y.c=[],f=(l+1)%U,l<0&&(f+=U),f<m){for(f&&y.c.push(+h.slice(0,f)),m-=U;f<m;)y.c.push(+h.slice(f,f+=U));f=U-(h=h.slice(f)).length}else f-=m;for(;f--;h+=`0`);y.c.push(+h)}}else y.c=[y.e=0]}v.clone=ce,v.ROUND_UP=0,v.ROUND_DOWN=1,v.ROUND_CEIL=2,v.ROUND_FLOOR=3,v.ROUND_HALF_UP=4,v.ROUND_HALF_DOWN=5,v.ROUND_HALF_EVEN=6,v.ROUND_HALF_CEIL=7,v.ROUND_HALF_FLOOR=8,v.EUCLID=9,v.config=v.set=function(e){var t,n;if(e!=null){if(typeof e==`object`){if(e.hasOwnProperty(t=`DECIMAL_PLACES`)&&(n=e[t],X(n,0,K,t),o=n),e.hasOwnProperty(t=`ROUNDING_MODE`)&&(n=e[t],X(n,0,8,t),s=n),e.hasOwnProperty(t=`EXPONENTIAL_AT`)&&(n=e[t],n&&n.pop?(X(n[0],-K,0,t),X(n[1],0,K,t),c=n[0],l=n[1]):(X(n,-K,K,t),c=-(l=n<0?-n:n))),e.hasOwnProperty(t=`RANGE`)){if(n=e[t],n&&n.pop)X(n[0],-K,-1,t),X(n[1],1,K,t),u=n[0],d=n[1];else if(X(n,-K,K,t),n)u=-(d=n<0?-n:n);else throw Error(V+t+` cannot be zero: `+n)}if(e.hasOwnProperty(t=`CRYPTO`)){if(n=e[t],n===!!n){if(n){if(typeof crypto<`u`&&crypto&&(crypto.getRandomValues||crypto.randomBytes))f=n;else throw f=!n,Error(V+`crypto unavailable`)}else f=n}else throw Error(V+t+` not true or false: `+n)}if(e.hasOwnProperty(t=`MODULO_MODE`)&&(n=e[t],X(n,0,9,t),p=n),e.hasOwnProperty(t=`POW_PRECISION`)&&(n=e[t],X(n,0,K,t),m=n),e.hasOwnProperty(t=`FORMAT`)){if(n=e[t],typeof n==`object`)h=n;else throw Error(V+t+` not an object: `+n)}if(e.hasOwnProperty(t=`ALPHABET`)){if(n=e[t],typeof n==`string`&&!/^.?$|[+\-.\s]|(.).*\1/.test(n))_=n.slice(0,10)==`0123456789`,g=n;else throw Error(V+t+` invalid: `+n)}}else throw Error(V+`Object expected: `+e)}return{DECIMAL_PLACES:o,ROUNDING_MODE:s,EXPONENTIAL_AT:[c,l],RANGE:[u,d],CRYPTO:f,MODULO_MODE:p,POW_PRECISION:m,FORMAT:h,ALPHABET:g}},v.isBigNumber=function(e){if(!e||e._isBigNumber!==!0)return!1;if(!v.DEBUG)return!0;var t,n,r=e.c,i=e.e,a=e.s;e:if({}.toString.call(r)==`[object Array]`){if((a===1||a===-1)&&i>=-K&&i<=K&&i===B(i)){if(r[0]===0){if(i===0&&r.length===1)return!0;break e}if(t=(i+1)%U,t<1&&(t+=U),String(r[0]).length==t){for(t=0;t<r.length;t++)if(n=r[t],n<0||n>=H||n!==B(n))break e;if(n!==0)return!0}}}else if(r===null&&i===null&&(a===null||a===1||a===-1))return!0;throw Error(V+`Invalid BigNumber: `+e)},v.maximum=v.max=function(){return b(arguments,-1)},v.minimum=v.min=function(){return b(arguments,1)},v.random=(function(){var e=0x20000000000000,t=Math.random()*e&2097151?function(){return B(Math.random()*e)}:function(){return(Math.random()*0x40000000|0)*8388608+(Math.random()*8388608|0)};return function(e){var n,r,i,s,c,l=0,u=[],d=new v(a);if(e==null?e=o:X(e,0,K),s=ae(e/U),f){if(crypto.getRandomValues){for(n=crypto.getRandomValues(new Uint32Array(s*=2));l<s;)c=n[l]*131072+(n[l+1]>>>11),c>=9e15?(r=crypto.getRandomValues(new Uint32Array(2)),n[l]=r[0],n[l+1]=r[1]):(u.push(c%1e14),l+=2);l=s/2}else if(crypto.randomBytes){for(n=crypto.randomBytes(s*=7);l<s;)c=(n[l]&31)*0x1000000000000+n[l+1]*0x10000000000+n[l+2]*4294967296+n[l+3]*16777216+(n[l+4]<<16)+(n[l+5]<<8)+n[l+6],c>=9e15?crypto.randomBytes(7).copy(n,l):(u.push(c%1e14),l+=7);l=s/7}else throw f=!1,Error(V+`crypto unavailable`)}if(!f)for(;l<s;)c=t(),c<9e15&&(u[l++]=c%1e14);for(s=u[--l],e%=U,s&&e&&(c=se[U-e],u[l]=B(s/c)*c);u[l]===0;u.pop(),l--);if(l<0)u=[i=0];else{for(i=-1;u[0]===0;u.splice(0,1),i-=U);for(l=1,c=u[0];c>=10;c/=10,l++);l<U&&(i-=U-l)}return d.e=i,d.c=u,d}})(),v.sum=function(){for(var e=1,t=arguments,n=new v(t[0]);e<t.length;)n=n.plus(t[e++]);return n},n=(function(){var e=`0123456789`;function n(e,t,n,r){for(var i,a=[0],o,s=0,c=e.length;s<c;){for(o=a.length;o--;a[o]*=t);for(a[0]+=r.indexOf(e.charAt(s++)),i=0;i<a.length;i++)a[i]>n-1&&(a[i+1]??(a[i+1]=0),a[i+1]+=a[i]/n|0,a[i]%=n)}return a.reverse()}return function(r,i,a,c,l){var u,d,f,p,h,_,y,b,x=r.indexOf(`.`),S=o,C=s;for(x>=0&&(p=m,m=0,r=r.replace(`.`,``),b=new v(i),_=b.pow(r.length-x),m=p,b.c=n(Q(J(_.c),_.e,`0`),10,a,e),b.e=b.c.length),y=n(r,i,a,l?(u=g,e):(u=e,g)),f=p=y.length;y[--p]==0;y.pop());if(!y[0])return u.charAt(0);if(x<0?--f:(_.c=y,_.e=f,_.s=c,_=t(_,b,S,C,a),y=_.c,h=_.r,f=_.e),d=f+S+1,x=y[d],p=a/2,h=h||d<0||y[d+1]!=null,h=C<4?(x!=null||h)&&(C==0||C==(_.s<0?3:2)):x>p||x==p&&(C==4||h||C==6&&y[d-1]&1||C==(_.s<0?8:7)),d<1||!y[0])r=h?Q(u.charAt(1),-S,u.charAt(0)):u.charAt(0);else{if(y.length=d,h)for(--a;++y[--d]>a;)y[d]=0,d||(++f,y=[1].concat(y));for(p=y.length;!y[--p];);for(x=0,r=``;x<=p;r+=u.charAt(y[x++]));r=Q(r,f,u.charAt(0))}return r}})(),t=(function(){function e(e,t,n){var r,i,a,o,s=0,c=e.length,l=t%G,u=t/G|0;for(e=e.slice();c--;)a=e[c]%G,o=e[c]/G|0,r=u*a+o*l,i=l*a+r%G*G+s,s=(i/n|0)+(r/G|0)+u*o,e[c]=i%n;return s&&(e=[s].concat(e)),e}function t(e,t,n,r){var i,a;if(n!=r)a=n>r?1:-1;else for(i=a=0;i<n;i++)if(e[i]!=t[i]){a=e[i]>t[i]?1:-1;break}return a}function n(e,t,n,r){for(var i=0;n--;)e[n]-=i,i=+(e[n]<t[n]),e[n]=i*r+e[n]-t[n];for(;!e[0]&&e.length>1;e.splice(0,1));}return function(r,i,a,o,s){var c,l,u,d,f,p,m,h,g,_,y,b,x,C,w,T,E,D=r.s==i.s?1:-1,O=r.c,k=i.c;if(!O||!O[0]||!k||!k[0])return new v(!r.s||!i.s||(O?k&&O[0]==k[0]:!k)?NaN:O&&O[0]==0||!k?D*0:D/0);for(h=new v(D),g=h.c=[],l=r.e-i.e,D=a+l+1,s||(s=H,l=q(r.e/U)-q(i.e/U),D=D/U|0),u=0;k[u]==(O[u]||0);u++);if(k[u]>(O[u]||0)&&l--,D<0)g.push(1),d=!0;else{for(C=O.length,T=k.length,u=0,D+=2,f=B(s/(k[0]+1)),f>1&&(k=e(k,f,s),O=e(O,f,s),T=k.length,C=O.length),x=T,_=O.slice(0,T),y=_.length;y<T;_[y++]=0);E=k.slice(),E=[0].concat(E),w=k[0],k[1]>=s/2&&w++;do{if(f=0,c=t(k,_,T,y),c<0){if(b=_[0],T!=y&&(b=b*s+(_[1]||0)),f=B(b/w),f>1)for(f>=s&&(f=s-1),p=e(k,f,s),m=p.length,y=_.length;t(p,_,m,y)==1;)f--,n(p,T<m?E:k,m,s),m=p.length,c=1;else f==0&&(c=f=1),p=k.slice(),m=p.length;if(m<y&&(p=[0].concat(p)),n(_,p,y,s),y=_.length,c==-1)for(;t(k,_,T,y)<1;)f++,n(_,T<y?E:k,y,s),y=_.length}else c===0&&(f++,_=[0]);g[u++]=f,_[0]?_[y++]=O[x]||0:(_=[O[x]],y=1)}while((x++<C||_[0]!=null)&&D--);d=_[0]!=null,g[0]||g.splice(0,1)}if(s==H){for(u=1,D=g[0];D>=10;D/=10,u++);S(h,a+(h.e=u+l*U-1)+1,o,d)}else h.e=l,h.r=+d;return h}})();function y(e,t,n,r){var i,a,o,u,d;if(n==null?n=s:X(n,0,8),!e.c)return e.toString();if(i=e.c[0],o=e.e,t==null)d=J(e.c),d=r==1||r==2&&(o<=c||o>=l)?le(d,o):Q(d,o,`0`);else if(e=S(new v(e),t,n),a=e.e,d=J(e.c),u=d.length,r==1||r==2&&(t<=a||a<=c)){for(;u<t;d+=`0`,u++);d=le(d,a)}else if(t-=o,d=Q(d,a,`0`),a+1>u){if(--t>0)for(d+=`.`;t--;d+=`0`);}else if(t+=a-u,t>0)for(a+1==u&&(d+=`.`);t--;d+=`0`);return e.s<0&&i?`-`+d:d}function b(e,t){for(var n,r,i=1,a=new v(e[0]);i<e.length;i++)r=new v(e[i]),(!r.s||(n=Y(a,r))===t||n===0&&a.s===t)&&(a=r);return a}function x(e,t,n){for(var r=1,i=t.length;!t[--i];t.pop());for(i=t[0];i>=10;i/=10,r++);return(n=r+n*U-1)>d?e.c=e.e=null:n<u?e.c=[e.e=0]:(e.e=n,e.c=t),e}r=(function(){var e=/^(-?)0([xbo])(?=\w[\w.]*$)/i,t=/^([^.]+)\.$/,n=/^\.([^.]+)$/,r=/^-?(Infinity|NaN)$/,i=/^\s*\+(?=[\w.])|^\s+|\s+$/g;return function(a,o,s,c){var l,u=s?o:o.replace(i,``);if(r.test(u))a.s=isNaN(u)?null:u<0?-1:1;else{if(!s&&(u=u.replace(e,function(e,t,n){return l=(n=n.toLowerCase())==`x`?16:n==`b`?2:8,!c||c==l?t:e}),c&&(l=c,u=u.replace(t,`$1`).replace(n,`0.$1`)),o!=u))return new v(u,l);if(v.DEBUG)throw Error(V+`Not a`+(c?` base `+c:``)+` number: `+o);a.s=null}a.c=a.e=null}})();function S(e,t,n,r){var i,a,o,s,c,l,f,p=e.c,m=se;if(p){e:{for(i=1,s=p[0];s>=10;s/=10,i++);if(a=t-i,a<0)a+=U,o=t,c=p[l=0],f=B(c/m[i-o-1]%10);else if(l=ae((a+1)/U),l>=p.length){if(r){for(;p.length<=l;p.push(0));c=f=0,i=1,a%=U,o=a-U+1}else break e}else{for(c=s=p[l],i=1;s>=10;s/=10,i++);a%=U,o=a-U+i,f=o<0?0:B(c/m[i-o-1]%10)}if(r=r||t<0||p[l+1]!=null||(o<0?c:c%m[i-o-1]),r=n<4?(f||r)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||r||n==6&&(a>0?o>0?c/m[i-o]:0:p[l-1])%10&1||n==(e.s<0?8:7)),t<1||!p[0])return p.length=0,r?(t-=e.e+1,p[0]=m[(U-t%U)%U],e.e=-t||0):p[0]=e.e=0,e;if(a==0?(p.length=l,s=1,l--):(p.length=l+1,s=m[U-a],p[l]=o>0?B(c/m[i-o]%m[o])*s:0),r)for(;;)if(l==0){for(a=1,o=p[0];o>=10;o/=10,a++);for(o=p[0]+=s,s=1;o>=10;o/=10,s++);a!=s&&(e.e++,p[0]==H&&(p[0]=1));break}else{if(p[l]+=s,p[l]!=H)break;p[l--]=0,s=1}for(a=p.length;p[--a]===0;p.pop());}e.e>d?e.c=e.e=null:e.e<u&&(e.c=[e.e=0])}return e}function C(e){var t,n=e.e;return n===null?e.toString():(t=J(e.c),t=n<=c||n>=l?le(t,n):Q(t,n,`0`),e.s<0?`-`+t:t)}return i.absoluteValue=i.abs=function(){var e=new v(this);return e.s<0&&(e.s=1),e},i.comparedTo=function(e,t){return Y(this,new v(e,t))},i.decimalPlaces=i.dp=function(e,t){var n,r,i,a=this;if(e!=null)return X(e,0,K),t==null?t=s:X(t,0,8),S(new v(a),e+a.e+1,t);if(!(n=a.c))return null;if(r=((i=n.length-1)-q(this.e/U))*U,i=n[i])for(;i%10==0;i/=10,r--);return r<0&&(r=0),r},i.dividedBy=i.div=function(e,n){return t(this,new v(e,n),o,s)},i.dividedToIntegerBy=i.idiv=function(e,n){return t(this,new v(e,n),0,1)},i.exponentiatedBy=i.pow=function(e,t){var n,r,i,o,c,l,u,d,f,p=this;if(e=new v(e),e.c&&!e.isInteger())throw Error(V+`Exponent not an integer: `+C(e));if(t!=null&&(t=new v(t)),l=e.e>14,!p.c||!p.c[0]||p.c[0]==1&&!p.e&&p.c.length==1||!e.c||!e.c[0])return f=new v((+C(p))**(l?e.s*(2-Z(e)):+C(e))),t?f.mod(t):f;if(u=e.s<0,t){if(t.c?!t.c[0]:!t.s)return new v(NaN);r=!u&&p.isInteger()&&t.isInteger(),r&&(p=p.mod(t))}else if(e.e>9&&(p.e>0||p.e<-1||(p.e==0?p.c[0]>1||l&&p.c[1]>=24e7:p.c[0]<8e13||l&&p.c[0]<=9999975e7)))return o=p.s<0&&Z(e)?-0:0,p.e>-1&&(o=1/o),new v(u?1/o:o);else m&&(o=ae(m/U+2));for(l?(n=new v(.5),u&&(e.s=1),d=Z(e)):(i=Math.abs(+C(e)),d=i%2),f=new v(a);;){if(d){if(f=f.times(p),!f.c)break;o?f.c.length>o&&(f.c.length=o):r&&(f=f.mod(t))}if(i){if(i=B(i/2),i===0)break;d=i%2}else if(e=e.times(n),S(e,e.e+1,1),e.e>14)d=Z(e);else{if(i=+C(e),i===0)break;d=i%2}p=p.times(p),o?p.c&&p.c.length>o&&(p.c.length=o):r&&(p=p.mod(t))}return r?f:(u&&(f=a.div(f)),t?f.mod(t):o?S(f,m,s,c):f)},i.integerValue=function(e){var t=new v(this);return e==null?e=s:X(e,0,8),S(t,t.e+1,e)},i.isEqualTo=i.eq=function(e,t){return Y(this,new v(e,t))===0},i.isFinite=function(){return!!this.c},i.isGreaterThan=i.gt=function(e,t){return Y(this,new v(e,t))>0},i.isGreaterThanOrEqualTo=i.gte=function(e,t){return(t=Y(this,new v(e,t)))===1||t===0},i.isInteger=function(){return!!this.c&&q(this.e/U)>this.c.length-2},i.isLessThan=i.lt=function(e,t){return Y(this,new v(e,t))<0},i.isLessThanOrEqualTo=i.lte=function(e,t){return(t=Y(this,new v(e,t)))===-1||t===0},i.isNaN=function(){return!this.s},i.isNegative=function(){return this.s<0},i.isPositive=function(){return this.s>0},i.isZero=function(){return!!this.c&&this.c[0]==0},i.minus=function(e,t){var n,r,i,a,o=this,c=o.s;if(e=new v(e,t),t=e.s,!c||!t)return new v(NaN);if(c!=t)return e.s=-t,o.plus(e);var l=o.e/U,u=e.e/U,d=o.c,f=e.c;if(!l||!u){if(!d||!f)return d?(e.s=-t,e):new v(f?o:NaN);if(!d[0]||!f[0])return f[0]?(e.s=-t,e):new v(d[0]?o:s==3?-0:0)}if(l=q(l),u=q(u),d=d.slice(),c=l-u){for((a=c<0)?(c=-c,i=d):(u=l,i=f),i.reverse(),t=c;t--;i.push(0));i.reverse()}else for(r=(a=(c=d.length)<(t=f.length))?c:t,c=t=0;t<r;t++)if(d[t]!=f[t]){a=d[t]<f[t];break}if(a&&(i=d,d=f,f=i,e.s=-e.s),t=(r=f.length)-(n=d.length),t>0)for(;t--;d[n++]=0);for(t=H-1;r>c;){if(d[--r]<f[r]){for(n=r;n&&!d[--n];d[n]=t);--d[n],d[r]+=H}d[r]-=f[r]}for(;d[0]==0;d.splice(0,1),--u);return d[0]?x(e,d,u):(e.s=s==3?-1:1,e.c=[e.e=0],e)},i.modulo=i.mod=function(e,n){var r,i,a=this;return e=new v(e,n),!a.c||!e.s||e.c&&!e.c[0]?new v(NaN):!e.c||a.c&&!a.c[0]?new v(a):(p==9?(i=e.s,e.s=1,r=t(a,e,0,3),e.s=i,r.s*=i):r=t(a,e,0,p),e=a.minus(r.times(e)),!e.c[0]&&p==1&&(e.s=a.s),e)},i.multipliedBy=i.times=function(e,t){var n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_=this,y=_.c,b=(e=new v(e,t)).c;if(!y||!b||!y[0]||!b[0])return!_.s||!e.s||y&&!y[0]&&!b||b&&!b[0]&&!y?e.c=e.e=e.s=null:(e.s*=_.s,!y||!b?e.c=e.e=null:(e.c=[0],e.e=0)),e;for(r=q(_.e/U)+q(e.e/U),e.s*=_.s,c=y.length,d=b.length,c<d&&(m=y,y=b,b=m,i=c,c=d,d=i),i=c+d,m=[];i--;m.push(0));for(h=H,g=G,i=d;--i>=0;){for(n=0,f=b[i]%g,p=b[i]/g|0,o=c,a=i+o;a>i;)l=y[--o]%g,u=y[o]/g|0,s=p*l+u*f,l=f*l+s%g*g+m[a]+n,n=(l/h|0)+(s/g|0)+p*u,m[a--]=l%h;m[a]=n}return n?++r:m.splice(0,1),x(e,m,r)},i.negated=function(){var e=new v(this);return e.s=-e.s||null,e},i.plus=function(e,t){var n,r=this,i=r.s;if(e=new v(e,t),t=e.s,!i||!t)return new v(NaN);if(i!=t)return e.s=-t,r.minus(e);var a=r.e/U,o=e.e/U,s=r.c,c=e.c;if(!a||!o){if(!s||!c)return new v(i/0);if(!s[0]||!c[0])return c[0]?e:new v(s[0]?r:i*0)}if(a=q(a),o=q(o),s=s.slice(),i=a-o){for(i>0?(o=a,n=c):(i=-i,n=s),n.reverse();i--;n.push(0));n.reverse()}for(i=s.length,t=c.length,i-t<0&&(n=c,c=s,s=n,t=i),i=0;t;)i=(s[--t]=s[t]+c[t]+i)/H|0,s[t]=H===s[t]?0:s[t]%H;return i&&(s=[i].concat(s),++o),x(e,s,o)},i.precision=i.sd=function(e,t){var n,r,i,a=this;if(e!=null&&e!==!!e)return X(e,1,K),t==null?t=s:X(t,0,8),S(new v(a),e,t);if(!(n=a.c))return null;if(i=n.length-1,r=i*U+1,i=n[i]){for(;i%10==0;i/=10,r--);for(i=n[0];i>=10;i/=10,r++);}return e&&a.e+1>r&&(r=a.e+1),r},i.shiftedBy=function(e){return X(e,-W,W),this.times(`1e`+e)},i.squareRoot=i.sqrt=function(){var e,n,r,i,a,c=this,l=c.c,u=c.s,d=c.e,f=o+4,p=new v(`0.5`);if(u!==1||!l||!l[0])return new v(!u||u<0&&(!l||l[0])?NaN:l?c:1/0);if(u=Math.sqrt(+C(c)),u==0||u==1/0?(n=J(l),(n.length+d)%2==0&&(n+=`0`),u=Math.sqrt(+n),d=q((d+1)/2)-(d<0||d%2),u==1/0?n=`5e`+d:(n=u.toExponential(),n=n.slice(0,n.indexOf(`e`)+1)+d),r=new v(n)):r=new v(u+``),r.c[0]){for(d=r.e,u=d+f,u<3&&(u=0);;)if(a=r,r=p.times(a.plus(t(c,a,f,1))),J(a.c).slice(0,u)===(n=J(r.c)).slice(0,u)){if(r.e<d&&--u,n=n.slice(u-3,u+1),n==`9999`||!i&&n==`4999`){if(!i&&(S(a,a.e+o+2,0),a.times(a).eq(c))){r=a;break}f+=4,u+=4,i=1}else{(!+n||!+n.slice(1)&&n.charAt(0)==`5`)&&(S(r,r.e+o+2,1),e=!r.times(r).eq(c));break}}}return S(r,r.e+o+1,s,e)},i.toExponential=function(e,t){return e!=null&&(X(e,0,K),e++),y(this,e,t,1)},i.toFixed=function(e,t){return e!=null&&(X(e,0,K),e=e+this.e+1),y(this,e,t)},i.toFormat=function(e,t,n){var r,i=this;if(n==null)e!=null&&t&&typeof t==`object`?(n=t,t=null):e&&typeof e==`object`?(n=e,e=t=null):n=h;else if(typeof n!=`object`)throw Error(V+`Argument not an object: `+n);if(r=i.toFixed(e,t),i.c){var a,o=r.split(`.`),s=+n.groupSize,c=+n.secondaryGroupSize,l=n.groupSeparator||``,u=o[0],d=o[1],f=i.s<0,p=f?u.slice(1):u,m=p.length;if(c&&(a=s,s=c,c=a,m-=a),s>0&&m>0){for(a=m%s||s,u=p.substr(0,a);a<m;a+=s)u+=l+p.substr(a,s);c>0&&(u+=l+p.slice(a)),f&&(u=`-`+u)}r=d?u+(n.decimalSeparator||``)+((c=+n.fractionGroupSize)?d.replace(RegExp(`\\d{`+c+`}\\B`,`g`),`$&`+(n.fractionGroupSeparator||``)):d):u}return(n.prefix||``)+r+(n.suffix||``)},i.toFraction=function(e){var n,r,i,o,c,l,u,f,p,m,h,g,_=this,y=_.c;if(e!=null&&(u=new v(e),!u.isInteger()&&(u.c||u.s!==1)||u.lt(a)))throw Error(V+`Argument `+(u.isInteger()?`out of range: `:`not an integer: `)+C(u));if(!y)return new v(_);for(n=new v(a),p=r=new v(a),i=f=new v(a),g=J(y),c=n.e=g.length-_.e-1,n.c[0]=se[(l=c%U)<0?U+l:l],e=!e||u.comparedTo(n)>0?c>0?n:p:u,l=d,d=1/0,u=new v(g),f.c[0]=0;m=t(u,n,0,1),o=r.plus(m.times(i)),o.comparedTo(e)!=1;)r=i,i=o,p=f.plus(m.times(o=p)),f=o,n=u.minus(m.times(o=n)),u=o;return o=t(e.minus(r),i,0,1),f=f.plus(o.times(p)),r=r.plus(o.times(i)),f.s=p.s=_.s,c*=2,h=t(p,i,c,s).minus(_).abs().comparedTo(t(f,r,c,s).minus(_).abs())<1?[p,i]:[f,r],d=l,h},i.toNumber=function(){return+C(this)},i.toPrecision=function(e,t){return e!=null&&X(e,1,K),y(this,e,t,2)},i.toString=function(e){var t,r=this,i=r.s,a=r.e;return a===null?i?(t=`Infinity`,i<0&&(t=`-`+t)):t=`NaN`:(e==null?t=a<=c||a>=l?le(J(r.c),a):Q(J(r.c),a,`0`):e===10&&_?(r=S(new v(r),o+a+1,s),t=Q(J(r.c),r.e,`0`)):(X(e,2,g.length,`Base`),t=n(Q(J(r.c),a,`0`),10,e,i,!0)),i<0&&r.c[0]&&(t=`-`+t)),t},i.valueOf=i.toJSON=function(){return C(this)},i._isBigNumber=!0,i[Symbol.toStringTag]=`BigNumber`,i[Symbol.for(`nodejs.util.inspect.custom`)]=i.valueOf,e!=null&&v.set(e),v}function q(e){var t=e|0;return e>0||e===t?t:t-1}function J(e){for(var t,n,r=1,i=e.length,a=e[0]+``;r<i;){for(t=e[r++]+``,n=U-t.length;n--;t=`0`+t);a+=t}for(i=a.length;a.charCodeAt(--i)===48;);return a.slice(0,i+1||1)}function Y(e,t){var n,r,i=e.c,a=t.c,o=e.s,s=t.s,c=e.e,l=t.e;if(!o||!s)return null;if(n=i&&!i[0],r=a&&!a[0],n||r)return n?r?0:-s:o;if(o!=s)return o;if(n=o<0,r=c==l,!i||!a)return r?0:!i^n?1:-1;if(!r)return c>l^n?1:-1;for(s=(c=i.length)<(l=a.length)?c:l,o=0;o<s;o++)if(i[o]!=a[o])return i[o]>a[o]^n?1:-1;return c==l?0:c>l^n?1:-1}function X(e,t,n,r){if(e<t||e>n||e!==B(e))throw Error(V+(r||`Argument`)+(typeof e==`number`?e<t||e>n?` out of range: `:` not an integer: `:` not a primitive number: `)+String(e))}function Z(e){var t=e.c.length-1;return q(e.e/U)==t&&e.c[t]%2!=0}function le(e,t){return(e.length>1?e.charAt(0)+`.`+e.slice(1):e)+(t<0?`e`:`e+`)+t}function Q(e,t,n){var r,i;if(t<0){for(i=n+`.`;++t;i+=n);e=i+e}else if(r=e.length,++t>r){for(i=n,t-=r;--t;i+=n);e+=i}else t<r&&(e=e.slice(0,t)+`.`+e.slice(t));return e}var ue=ce(),de=`en-US`,fe=`USD`,$=e=>new Intl.NumberFormat(de,{style:`currency`,currency:fe}).format(e);function pe(e,{cartState:t}){let{bau:n,css:r}=e,{div:i,dialog:a,ul:o,li:s,span:c,button:l,img:u,header:d,footer:f,h1:p,form:m}=n.tags,h=n.derive(()=>t.val.length==0),g=e=>()=>{let n=t.val.findIndex(({name:t})=>t==e.name);n>=0&&t.val.splice(n,1)},_=r`
    margin: auto;
    z-index: 10;
    box-shadow: var(--shadow-m);
    border: none;
    border-radius: 0.5rem;

    & > form {
      min-height: 200px;
      min-width: 250px;

      display: flex;
      flex-direction: column;
      gap: 1rem;
      padding: 1rem;
      & > header {
        border-bottom: 1px solid var(--color-emphasis-200);
        h1 {
          font-size: 1rem;
          line-height: 3rem;
        }
      }
      .cart-empty {
        flex-grow: 1;
        display: flex;
        align-items: center;
        justify-content: center;
        color: var(--font-color-secondary);
        font-weight: bold;
        font-size: 0.9rem;
      }
      .inner-cart {
        display: grid;
        gap: 1rem;
      }
      & ul {
        > li {
          display: flex;
          align-items: center;
          list-style: none;
          justify-content: space-between;
          gap: 1rem;
          .name {
            font-size: 1rem;
            font-weight: 00;
          }
          .quantity {
          }
          .price {
          }
          .price-total {
            font-weight: 600;
          }
          & button {
            border: none;
            display: flex;
            padding-inline: 1rem;
          }
        }
      }
    }
  `,v=e=>{e.preventDefault(),t.val=[],document.getElementById(`dialog-cart`).close()};return{Cart:()=>a({id:`dialog-cart`,class:_,onclick:({target:e,currentTarget:t})=>{e==t&&e.close()}},m(d(p(`Cart`)),()=>h.val?i({class:`cart-empty`},`Your cart is empty`):i({class:`inner-cart`},n.loop(t,o(),e=>s(u({src:e.thumbnail,width:48,height:48,alt:``}),i(i({class:`name`},e.name),i(c({class:`price`},$(e.price)),c({class:`quantity`},` x `,e.quantity,` `),c({class:`price-total`},$(ue(e.price).times(e.quantity).toNumber())))),l({type:`button`,"aria-label":`Remove ${e.name}`,onclick:g(e)},u({src:`/bau/frontendmentor/e-commerce-product-page/assets/images/icon-delete.svg`,alt:``})))),f(l({class:[`primary`,`solid`],type:`submit`,onclick:v},`Confirm Order`)))))}}var me=(e,{cartState:t})=>{let{bau:n,css:r}=e,{div:i}=n.tags,{Header:a}=ie(e,{cartState:t}),{Cart:o}=pe(e,{cartState:t});function s({outlet:e}){return i({class:r`
          display: grid;
          margin: auto;
          max-width: 1000px;
          min-height: 100vh;
        `},a(),o(),i({style:`flex-grow: 1`},()=>e.val))}return{LayoutDefault:s}};function he(e,{}){let{bau:t,css:n}=e,{svg:r,use:i}=t.tagsNS(`http://www.w3.org/2000/svg`),{section:a,img:o,ul:s,li:c,button:l,div:u,dialog:d,header:f}=t.tags,p=t.state(0),m=n`
    --img-width: min(100vw, 440px);

    &.fullscreen {
      --img-width: min(100vw, 450px);
      padding-inline: 3rem;

      & .track {
        & .control {
          display: block;
        }
        & .control-previous {
          transform: translate(-50%, -50%);
        }
        & .control-next {
          transform: translate(50%, -50%);
        }
      }
    }

    & ul {
      list-style: none;
      display: flex;
    }
    & .track {
      position: relative;
      & .control {
        z-index: 1;
        position: absolute;
        padding: 0.5rem;
        cursor: pointer;
        & button {
          background-color: var(--color-emphasis-100);
          width: 3rem;
          height: 3rem;
          font-size: xx-large;
          border-radius: 100%;
          display: grid;
          place-content: center;
          transition: all 0.2s;
          color: var(--color-emphasis-900);
          &:hover {
            color: var(--color-primary);
          }
        }
        @media (min-width: 600px) {
          display: none;
        }
      }
      & .control-previous {
        top: 50%;
        transform: translateY(-50%);
      }
      & .control-next {
        top: 50%;
        transform: translate(-0%, -50%);
        right: 0;
      }

      & .track-inner {
        margin-block: 1rem;

        margin-inline: auto;
        @media (max-width: 600px) {
          margin: 0;
        }
        width: var(--img-width);
        height: var(--img-width);
        overflow: hidden;

        & ul {
          cursor: pointer;
          margin: 0;
          transition: all var(--transition-slow);
          > li {
            & img {
              object-fit: contain;
              border-radius: 0.7rem;
              @media (max-width: 600px) {
                border-radius: 0;
              }
              display: block;
              width: var(--img-width);
              height: var(--img-width);
            }
          }
        }
      }
    }
    & ul.thumbnail {
      display: grid;
      max-width: 550px;
      margin: auto;
      width: var(--img-width);

      @media (max-width: 600px) {
        display: none;
      }
      grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
      place-items: center;
      > li {
        &.active {
          & button {
            outline: 3px solid var(--color-primary);
          }
        }
        & button {
          border-radius: 0.7rem;
          overflow: hidden;
          transition: all 0.2s;
          & img {
            &:hover {
              filter: opacity(50%);
            }
          }
        }
      }
    }
  `;function h({images:e=[]}){let t=()=>{p.val<=0?p.val=e.length-1:p.val--},h=()=>{p.val>=e.length-1?p.val=0:p.val++},g=e=>()=>{p.val=e},_=()=>{document.getElementById(`dialog-carousel`).showModal()},v=()=>{document.getElementById(`dialog-carousel`).close()},y=({images:e,fullscreen:n=!1})=>a({class:[`carousel`,m,n&&`fullscreen`]},u({class:`track`},u({class:[`control`,`control-previous`],onclick:t},l({type:`button`,"aria-label":`Previous picture`},r({width:12,height:18,viewBox:`0 0 12 18`},i({href:`/bau/frontendmentor/e-commerce-product-page/assets/images/icon-previous.svg#previous`})))),u({class:[`control`,`control-next`],onclick:h},l({type:`button`,"aria-label":`Next picture`},r({width:13,height:18,viewBox:`0 0 13 18`},i({href:`/bau/frontendmentor/e-commerce-product-page/assets/images/icon-next.svg#next`})))),u({class:`track-inner`},s({style:()=>`transform: translateX(${-100*p.val}%);`,onclick:_},e.map(({desktop:e,alt:t})=>c(o({src:e,alt:t,width:440,height:440})))))),s({class:`thumbnail`},e.map(({thumbnail:e,alt:t},n)=>c({class:()=>n==p.val&&`active`},l({type:`button`,"aria-label":`Show picture ${n+1}`,"aria-current":()=>String(n==p.val),onclick:g(n)},o({src:e,alt:t,width:91,height:91}))))));return[y({images:e}),d({id:`dialog-carousel`,class:n`
            border: none;
            background: none;
            padding: 0;
            inset: 0;
            margin: auto;
            border-radius: 1rem;
            z-index: 10;
            & header {
              display: flex;
              justify-content: flex-end;
              & button[role="close"] {
                padding-right: 3rem;
              }
            }
          `},f(l({type:`button`,"aria-label":`Close`,onclick:v},`❌`)),y({images:e,fullscreen:!0}))]}return{Carousel:h}}function ge(e,{quantityState:t}){let{bau:n,css:r}=e,{div:i,button:a}=n.tags,o=()=>{t.val+=1},s=()=>{t.val<=0||--t.val},c=r`
    display: inline-flex;
    justify-content: space-between;
    border-radius: 0.4rem;
    background-color: var(--color-gray-50);
    align-items: center;
    & img {
      display: block;
    }
    .quantity {
      font-weight: bold;
      min-width: 1rem;
      text-align: center;
      color: var(--font-color);
    }
    & button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 2rem;
      padding-inline: 2rem;
      padding-block: 1rem;
      font-size: large;
      color: transparent;
      transition: all 0.3s;
      text-shadow: 0 0 0 var(--color-primary);
      &:hover {
        text-shadow: 0 0 0 var(--color-primary-darker);
      }
    }
  `;return{QuantitySelector:()=>i({class:c},a({onclick:s,"aria-label":`decrement quantity`},`➖`),i({class:`quantity`},t),a({onclick:o,"aria-label":`increment quantity`},`➕`))}}function _e(e,{cartState:t}){let{bau:n,css:r}=e,{h1:i,h2:a,p:o,div:s,button:c,span:l,section:u}=n.tags,{svg:d,use:f}=n.tagsNS(`http://www.w3.org/2000/svg`),p=n.state(0),{QuantitySelector:m}=ge(e,{quantityState:p}),h=e=>()=>{if(p.val<=0)return;let n=t.val.find(({name:t})=>t==e.name);n?n.quantity+=p.val:t.val.push({name:e.name,price:e.price,quantity:p.val,thumbnail:e.imageInfo[0].thumbnail}),p.val=0},g=r`
    margin: auto;
    padding-inline: 1rem;
    max-width: min(100vw, 500px);
    & h1 {
      letter-spacing: 0.1rem;
      text-transform: uppercase;
      font-size: small;
      color: var(--color-emphasis-600);
      line-height: 3rem;
    }
    & h2 {
      font-size: 2.7rem;
      line-height: 3rem;
    }
    > p {
      margin-block: 1rem;
      color: var(--font-color-secondary);
      font-size: 1em;
      line-height: 1.64em;
      letter-spacing: 0.1px;
    }
    .price-container {
      display: flex;
      flex-direction: column;

      @media (max-width: 600px) {
        flex-direction: row;
        align-items: center;
        justify-content: space-between;
      }

      .price-current {
        display: flex;
        gap: 1rem;
        align-items: center;
        .price {
          font-size: x-large;
          font-weight: bold;
          letter-spacing: 0.8px;
        }
        .discount {
          font-weight: bold;
          background-color: var(--color-content);
          color: var(--color-content-inverse);
          padding-inline: 0.7rem;
          border-radius: 0.4rem;
        }
      }
      .price-old {
        font-weight: bold;
        text-decoration: line-through;
        color: var(--color-emphasis-600);
      }
    }

    .cart-action {
      display: flex;
      flex-wrap: wrap;
      @media (max-width: 600px) {
        flex-direction: column;
        align-items: stretch;
      }
      gap: 1rem;
      & button.add-to-cart {
        display: inline-flex;
        justify-content: center;
        align-items: center;
        gap: 1rem;
        font-size: inherit;
        font-weight: 500;
        padding-block: 0.5rem;
        min-width: 15rem;
        border-radius: 0.4rem;
        color: var(--font-color);
        background-color: var(--color-primary);
      }
    }
  `;return{ProductCard:e=>{let{brand:t,name:n,description:r,price:p,discount:_,priceOld:v}=e;return u({class:g},i(t),a(n),o(r),s({class:`price-container`},o({class:`price-current`},l({class:`price`},$(p)),l({class:`discount`},`${_}%`)),o({class:`price-old`},$(v))),o({class:`cart-action`},m(),c({class:`add-to-cart`,onclick:h(e)},d({width:16,height:16,viewBox:`0 0 22 22`,fill:`currentColor`},f({href:`/bau/frontendmentor/e-commerce-product-page/assets/images/icon-cart.svg#cart`})),`Add to cart`)))}}}var ve=[,,,,].fill(``).map((e,t)=>({thumbnail:`/bau/frontendmentor/e-commerce-product-page/assets/images/image-product-${t+1}-thumbnail.jpg`,desktop:`/bau/frontendmentor/e-commerce-product-page/assets/images/image-product-${t+1}.jpg`,alt:`Fall Limited Edition Sneakers, picture ${t+1}`})),ye={brand:`Sneaker Company`,name:`Fall Limited Edition Sneakers`,description:`These low-profile sneakers are your perfect casual wear companion. Featuring a durable rubber outer sole, they’ll withstand everything the weather can offer.`,imageInfo:ve,price:125,priceOld:250,discount:50};function be(e,{cartState:t}){let{bau:n,css:r}=e,{article:i}=n.tags,{Carousel:a}=he(e,{}),{ProductCard:o}=_e(e,{cartState:t}),s=r`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
  `;return{ProductPage:()=>i({class:s},a({images:ve}),o(ye))}}var xe=(e,{cartState:t,LayoutDefault:n})=>{let{bau:r}=e,{div:i}=r.tags,{ProductPage:a}=be(e,{cartState:t});return[{path:``,layout:n,children:[{path:``,action:()=>({title:()=>`Product - E-commerce Product Page`,component:()=>a()})},{path:`.*`,action:()=>({title:()=>`Page Not Found - E-commerce Product Page`,component:()=>i(`Not Found`)})}]}]},Se={base:`/bau/frontendmentor/e-commerce-product-page`},Ce=M({config:Se}),{bau:we}=Ce,Te=we.state([]);F({context:Ce,base:Se.base,container:document.getElementById(`app`),routes:()=>xe(Ce,{cartState:Te,LayoutDefault:me(Ce,{cartState:Te}).LayoutDefault})});