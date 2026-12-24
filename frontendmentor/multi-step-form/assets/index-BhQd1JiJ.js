(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=(r,i)=>{if(typeof r!=`object`||!r||e(r))return!1;let a=n(r);return(a===Object.prototype||a===null)&&typeof r[Symbol.toStringTag]!=`string`||!(i&&r instanceof i)&&t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({}),h=(e,t)=>r(e,t)&&!c(e);function g(t){let r=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_,Node:v}=r,y,b=new Set,x=[],S,C=e=>_.createElement(e),w=e=>r.requestAnimationFrame(e),T=t=>e(t)?t:[],E=(e,t,n)=>{let r=S;S=t;try{return e(n)}catch(e){return g({error:e}),n}finally{S=r}},D=0,O=!1,k=t=>{let{el:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.det=-1,!0):t.det!==-1&&(t.det??=D,t.det==D&&(O=!0))},A=new Set,j=!1,ee=()=>{j||(j=!0,w(()=>r.setTimeout(te)))},te=()=>{j=!1,D++,O=!1,b.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];k(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&b.delete(e)}),O&&(j=!0,r.setTimeout(te,100))},ne=0,M=!1,N=(e,t)=>{if(!x.length&&(M?w(re):queueMicrotask(re)),x.push([e,t,++ne]),e.listeners)for(let t of e.listeners)t.dirty=!0},re=()=>{for(let e=0,t=x.length;e<t;){let n;for(let r=e;r<t;r++){let e=x[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)K(e.computed,e);t=x.length}let e=x;x=[];let t=A;A=new Set,M=!0;let n=new Map;for(let[t,r,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(n.has(e)||n.set(e,{state:t,ops:[]}),n.get(e).ops.push(r)):n.set(e,0));let r=(e,t)=>{try{z(e,t)}catch(e){g({error:e})}};for(let[e,i]of n){if(!i){r(e);continue}let{state:n,ops:a}=i;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?r(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?r(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(n.rawVal).length==e.el.children.length?r(e,[`setIndexes`,void 0,a,n.rawVal]):a.length==1&&f.includes(a[0][0])?r(e,a[0]):r(e,[`assign`,T(n.rawVal),t]))}M=!1,ee()},P=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),b.add(t),t.bindings.push(e))},F=(e,t)=>{for(let n of t)c(n)&&P(e,n)},I,ie={g:{add:e=>P(I,e)}},ae=(e,t,n)=>{let r=S,i=I;S=ie,I=e;try{return t(n)}catch(e){return g({error:e}),n}finally{S=r,I=i}},L=e=>{let t=S,n=I;S=ie,I=e;try{return e.fn({element:e.el})}finally{S=t,I=n}};class R{constructor(e,t,n,r,i,a,o){this.op=ne,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let z=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:c,key:l,prp:u}=e;if(t)return V(r,c,t);if(l!==void 0)return ce(r,l,u,i?L(e):a?a({element:r})(...n.map(o)):n.val,!0);let d=i?L(e):a?a({element:r,renderItem:c})(...n.map(o)):n.rawVal;if(d!==r){if(r.nodeType==3&&d!=null&&d!==!1&&typeof d!=`object`){r.data=d;return}let t=s(e.el=W(d)),n=s(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class oe{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(t,n,r){let{s:i,d:o,p:s,t:u}=this;if(S?.g?.add(i),n===`_bauRaw`)return t;if(n===`_bauPath`)return s;let f=t[n],p=f?._bauPath;if(p?!s.length&&p[0]!==n:!c(f)&&a(f)){let e=l(f);t[n]=new Proxy(e,new oe(i,o,[...s,n],u??e))}else if(e(t)&&d.includes(n)){let e=t[n];return(...r)=>{let a=e.apply(t,r);return N(i,[n,a,r,o,s]),a}}return Reflect.get(t,n,r)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),u=[...o,t],d=l(a);if(s&&l(d[u[0]])!==s){let e=d.findIndex?.(e=>l(e)===s);if(!(e>=0))return N(i),c;u[0]=``+e}let f=d;for(let e=0;e<u.length-1;e++)A.add(f=l(f[u[e]]));return N(i,[`setItem`,0,0,a,u]),c}}let B=(e,t)=>new Proxy(t,new oe(e,t)),V=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let d=[],f=i,p=[],m=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&f.has(l(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(p[r]=-1,t(e,r,i)):(d[s]=!0,p[r]=s,n[s])});if(p.every(e=>e<0)){e.replaceChildren(...m);return}n.forEach((e,t)=>d[t]||e.remove());let h=u(p);for(let e=m.length-1,t=null;e>=0;t=m[e--])h[e]||s(m[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,l(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class H{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&a(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return S?.g?.add(this),this.computed&&this.dirty&&K(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?B(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;S?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&N(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&N(this))}}H.prototype.__isState=!0;let U=(e,t)=>new H(e,t),W=t=>{if(t==null||t===!1){let e=C(`span`);return e.style.display=`none`,e}if(typeof t==`object`){if(t.nodeType)return t;if(e(t)){let e=[];return G(e,t),e}}return _.createTextNode(t)},G=(t,n)=>{for(let r of n)e(r)?G(t,r):t.push(W(r))},se=[],K=(e,t)=>{let n=se.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),se.push(n),t.dirty=!1},q=(e,t)=>{let n=U(void 0,t);return n.computed=e,K(e,n),n},J=(e,t)=>P(new R(e,void 0,void 0,void 0,t),t),Y=(t,n)=>{let r=n.rawVal,i=typeof r==`string`,a=i?_.createTextNode(r):W(r);J(a,n),i||!e(a)?t.appendChild(a):t.append(...a)},X=(t,n)=>{if(e(n))return Z(t,n,0);if(n==null)return;if(typeof n==`object`&&n.nodeType)return t.appendChild(n);if(c(n))return Y(t,n);if(!i(n))return t.appendChild(W(n));let r=_e(n);e(r)?t.append(...r):t.appendChild(r)},Z=(e,t,n)=>{for(let r=n;r<t.length;r++)X(e,t[r])},Q=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??Q(n(e),t)),$=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,ce=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=$(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},le=(e,t)=>c(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&i(e)?2:0),ue=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new R(e,t,r,void 0,n),P(a,n);else if(i==2)a=new R(e,t,r,n),s=ae(a,n,{element:e});else{if(i===y)return y(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(o)),a=new R(e,t,r,void 0,n.deps,n.renderProp),F(a,n.deps)}ce(e,t,r,s,!1)},de=(e,t,n=1)=>w(()=>e.isConnected?t():n&&de(e,t,n-1)),fe=new Map,pe,me=(e,t)=>{pe??=new r.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of fe)e.isConnected||(fe.delete(e),t({element:e}));fe.size||pe.disconnect()}),fe.size||pe.observe(e.ownerDocument,{childList:!0,subtree:!0}),fe.set(e,t)},he=(e,t)=>new r.MutationObserver(n=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),ge=(e=``)=>new Proxy({},{get:(t,r)=>r!=`then`&&(t[r]??=(()=>{let t=e?_.createElementNS(e,r):C(r),i=n(t),a=e||r.includes(`-`),o=Object.create(null);return function(){let n=arguments.length,s=arguments[0],c=n>0&&h(s,v),l=a?t.cloneNode(!1):C(r),u=!1,d=!1;if(c){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&p.includes(t)){t==`bauUpdate`?l[t]=n:d=!0;continue}if(n==null)continue;let{isProp:r,autofocus:a,htmlClass:c,event:f}=o[t]??={isProp:!!Q(i,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(u||=a,typeof n==`string`){r?l[t]=n:c?l.className=n:l.setAttribute(t,n);continue}if(typeof n==`function`&&r&&f&&!n.isDerived&&!(`renderProp`in n)){l[t]=n;continue}let m=le(n,f);m?ue(l,t,n,r,m):r?l[t]=n:l.setAttribute(t,$(n))}d&&s.bauChildMutated&&he(l,s.bauChildMutated)}let f=+!!c;if(n-f==1){let e=arguments[f];typeof e==`string`&&e||typeof e==`number`?l.textContent=e:X(l,e)}else n>f&&Z(l,arguments,f);return u&&l.autofocus&&l.focus&&de(l,()=>l.focus()),d&&(s.bauCreated?.({element:l}),(s.bauMounted||s.bauUnmounted)&&de(l,()=>{s.bauUnmounted&&me(l,s.bauUnmounted),s.bauMounted?.({element:l})})),l}})())}),_e=e=>{let t=new R(void 0,void 0,void 0,e);return t.el=W(ae(t,e,m))},ve=({deps:e,element:t,render:n,renderItem:r})=>{let i=W(n({element:t,renderItem:r})(...e.map(o))),a=new R(i,void 0,void 0,void 0,e,n,r);return F(a,e),i},ye={tags:ge(),tagsNS:ge,state:U,bind:ve,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t,i)=>{let a=W(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ve({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:q,stateSet:b};if(t?.templateFactory){let e=t.templateFactory({document:_,isState:c,subscribeChild:J,getPropKind:le,bindProp:ue,writeProp:ce});y=e.prepareProp,ye.template=e.template}return ye}var _=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},v=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},y=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function b(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=y(i,a),s=_(o);return!n.getElementById(s)&&v(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var x=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],S=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],C=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],w=e=>`var(--color-${e})`,T=()=>x.map(([e])=>`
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
  `}function te(e){let t=g(),n=b({target:window.document.getElementById(`bau-css`)});return ee(n),{bau:t,...n,tr:e=>e,window,...e}}function ne(e){let{bau:t,css:n}=e,{form:r,h1:i,input:a,label:o,button:s,p:c,footer:l}=t.tags,u=n`
    display: flex;
    flex-direction: column;
    & p {
      font-size: 0.9rem;
    }
  `;return{StepYourInfo:({onsubmit:e})=>r({class:u,onsubmit:e},i(`Personal Info`),c(`Please provide your name, email address, and phone number.`),o(`Name`,a({type:`text`,name:`name`,placeholder:`e.g Stephen King`,required:!0})),o(`Email Address`,a({type:`email`,name:`email`,required:!0,placeholder:`e.g stephenking@lorem.com`})),o(`Phone Number`,a({type:`text`,required:!0,name:`phone`,pattern:String.raw`\d*`,minLength:6,placeholder:`e.g. 1234567890`})),l(s({type:`submit`},`Next`)))}}var M=[{name:`Arcade`,pricePerMonth:`9`,image:`./assets/images/icon-arcade.svg`},{name:`Advanced`,pricePerMonth:`12`,image:`./assets/images/icon-advanced.svg`},{name:`Pro`,pricePerMonth:`15`,image:`./assets/images/icon-pro.svg`}];function N(e){let{bau:t,css:n}=e,{form:r,button:i,h1:a,p:o,input:s,footer:c,div:l,label:u,strong:d,small:f,img:p}=t.tags,m=n``,h=t.state(!1),g=e=>{h.val=e.target.checked},_=()=>l({class:n`
          display: grid;
          gap: 1rem;
          grid-template-columns: repeat(3, 1fr);
          @media (max-width: 800px) {
            grid-template-columns: 1fr;
            grid-template-rows: repeat(3, 1fr);
          }
          > label {
            flex-basis: 1;
            padding: 1rem;
            display: flex;
            flex-wrap: wrap;
            gap: 1rem;
            & input {
              width: 0px;
            }
            & p {
              line-height: 1.2rem;
            }
            & small {
              color: var(--font-color-secondary);
            }
          }
        `},M.map(({name:e,image:t,pricePerMonth:n})=>u(s({type:`radio`,name:`plan`,value:e,required:!0}),p({src:t,alt:``}),()=>l(o(d(e)),o(f(h.val?`$${Number(n)*10}/year`:`$${n}/mo`)),o(f(h.val&&`2 months free`)))))),v=()=>u({class:n`
          font-weight: 400;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: var(--background-color-body);
          transition: all 0.3s;
          padding: 1rem;
          font-weight: bold;
          font-size: 0.9rem;
          &::before {
            content: "Monthly";
            color: var(--color-emphasis-900);
          }
          &::after {
            content: "Yearly";
            color: var(--color-emphasis-500);
          }
          &:has(input:checked) {
            &::before {
              color: var(--color-emphasis-500);
            }
            &::after {
              color: var(--color-emphasis-900);
            }
          }
          & input {
            margin-inline: 0.7rem;
          }
        `},s({type:`checkbox`,name:`yearly`,role:`switch`,onchange:g}));return{StepSelectPlan:({onsubmit:e,onPrevious:t})=>r({class:m,onsubmit:e},a(`Select your plan`),o(`You have the option of monthly or yearly billing.`),_(),v(),c(i({type:`submit`},`Next Step`),i({type:`button`,class:`plain`,onclick:t},`Go back`)))}}var re=`en-US`,P=`USD`,F=e=>new Intl.NumberFormat(re,{style:`currency`,currency:P,maximumFractionDigits:0}).format(e),I=[{name:`Online service`,description:`Access to multiplayer games`,pricePerMonth:`1`},{name:`Larger storage`,description:`Extra 1TB of cloud save`,pricePerMonth:`2`},{name:`Customizable profile`,description:`Custom theme on your profile`,pricePerMonth:`3`}];function ie(e){let{bau:t,css:n}=e,{form:r,h1:i,button:a,footer:o,p:s,div:c,label:l,input:u,strong:d,small:f,span:p}=t.tags,m=n``,h=()=>c({class:n`
          display: grid;
          gap: 1rem;
          & label {
            border: 1px solid var(--color-emphasis-200);
            border-radius: 0.5rem;
            padding-inline: 1rem;
            padding-block: 0.5rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 1rem;
            cursor: pointer;
            & .info {
              flex-grow: 1;
            }
            & .price {
              font-weight: bold;
              font-size: 0.8rem;
              color: var(--Purplish);
            }
          }
        `},I.map(({name:e,description:t,pricePerMonth:n})=>l(u({type:`checkbox`,role:`checkbox`,name:`addons`,value:e}),p({class:`info`},s(d(e)),f(t)),c({class:`price`},`+`,F(Number(n)),`/mo`))));return{StepAddOns:({onsubmit:e,onPrevious:t})=>r({class:m,onsubmit:e},i(`Pick add-ons`),s(`Add-ons help enhance your gaming experience.`),h(),o(a({type:`submit`},`Next`),a({type:`button`,class:`plain`,onclick:t},`Go back`)))}}var ae=/^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i,L=Math.ceil,R=Math.floor,z=`[BigNumber Error] `,oe=z+`Number primitive has more than 15 significant digits: `,B=1e14,V=14,H=0x1fffffffffffff,U=[1,10,100,1e3,1e4,1e5,1e6,1e7,1e8,1e9,1e10,1e11,1e12,1e13],W=1e7,G=1e9;function se(e){var t,n,r,i=v.prototype={constructor:v,toString:null,valueOf:null},a=new v(1),o=20,s=4,c=-7,l=21,u=-1e7,d=1e7,f=!1,p=1,m=0,h={prefix:``,groupSize:3,secondaryGroupSize:0,groupSeparator:`,`,decimalSeparator:`.`,fractionGroupSize:0,fractionGroupSeparator:`\xA0`,suffix:``},g=`0123456789abcdefghijklmnopqrstuvwxyz`,_=!0;function v(e,t){var i,a,c,l,f,p,m,h,y=this;if(!(y instanceof v))return new v(e,t);if(t==null){if(e&&e._isBigNumber===!0){y.s=e.s,!e.c||e.e>d?y.c=y.e=null:e.e<u?y.c=[y.e=0]:(y.e=e.e,y.c=e.c.slice());return}if((p=typeof e==`number`)&&e*0==0){if(y.s=1/e<0?(e=-e,-1):1,e===~~e){for(l=0,f=e;f>=10;f/=10,l++);l>d?y.c=y.e=null:(y.e=l,y.c=[e]);return}h=String(e)}else{if(!ae.test(h=String(e)))return r(y,h,p);y.s=h.charCodeAt(0)==45?(h=h.slice(1),-1):1}(l=h.indexOf(`.`))>-1&&(h=h.replace(`.`,``)),(f=h.search(/e/i))>0?(l<0&&(l=f),l+=+h.slice(f+1),h=h.substring(0,f)):l<0&&(l=h.length)}else{if(Y(t,2,g.length,`Base`),t==10&&_)return y=new v(e),S(y,o+y.e+1,s);if(h=String(e),p=typeof e==`number`){if(e*0!=0)return r(y,h,p,t);if(y.s=1/e<0?(h=h.slice(1),-1):1,v.DEBUG&&h.replace(/^0\.0*|\./,``).length>15)throw Error(oe+e)}else y.s=h.charCodeAt(0)===45?(h=h.slice(1),-1):1;for(i=g.slice(0,t),l=f=0,m=h.length;f<m;f++)if(i.indexOf(a=h.charAt(f))<0){if(a==`.`){if(f>l){l=m;continue}}else if(!c&&(h==h.toUpperCase()&&(h=h.toLowerCase())||h==h.toLowerCase()&&(h=h.toUpperCase()))){c=!0,f=-1,l=0;continue}return r(y,String(e),p,t)}p=!1,h=n(h,t,10,y.s),(l=h.indexOf(`.`))>-1?h=h.replace(`.`,``):l=h.length}for(f=0;h.charCodeAt(f)===48;f++);for(m=h.length;h.charCodeAt(--m)===48;);if(h=h.slice(f,++m)){if(m-=f,p&&v.DEBUG&&m>15&&(e>H||e!==R(e)))throw Error(oe+y.s*e);if((l=l-f-1)>d)y.c=y.e=null;else if(l<u)y.c=[y.e=0];else{if(y.e=l,y.c=[],f=(l+1)%V,l<0&&(f+=V),f<m){for(f&&y.c.push(+h.slice(0,f)),m-=V;f<m;)y.c.push(+h.slice(f,f+=V));f=V-(h=h.slice(f)).length}else f-=m;for(;f--;h+=`0`);y.c.push(+h)}}else y.c=[y.e=0]}v.clone=se,v.ROUND_UP=0,v.ROUND_DOWN=1,v.ROUND_CEIL=2,v.ROUND_FLOOR=3,v.ROUND_HALF_UP=4,v.ROUND_HALF_DOWN=5,v.ROUND_HALF_EVEN=6,v.ROUND_HALF_CEIL=7,v.ROUND_HALF_FLOOR=8,v.EUCLID=9,v.config=v.set=function(e){var t,n;if(e!=null){if(typeof e==`object`){if(e.hasOwnProperty(t=`DECIMAL_PLACES`)&&(n=e[t],Y(n,0,G,t),o=n),e.hasOwnProperty(t=`ROUNDING_MODE`)&&(n=e[t],Y(n,0,8,t),s=n),e.hasOwnProperty(t=`EXPONENTIAL_AT`)&&(n=e[t],n&&n.pop?(Y(n[0],-G,0,t),Y(n[1],0,G,t),c=n[0],l=n[1]):(Y(n,-G,G,t),c=-(l=n<0?-n:n))),e.hasOwnProperty(t=`RANGE`)){if(n=e[t],n&&n.pop)Y(n[0],-G,-1,t),Y(n[1],1,G,t),u=n[0],d=n[1];else if(Y(n,-G,G,t),n)u=-(d=n<0?-n:n);else throw Error(z+t+` cannot be zero: `+n)}if(e.hasOwnProperty(t=`CRYPTO`)){if(n=e[t],n===!!n){if(n){if(typeof crypto<`u`&&crypto&&(crypto.getRandomValues||crypto.randomBytes))f=n;else throw f=!n,Error(z+`crypto unavailable`)}else f=n}else throw Error(z+t+` not true or false: `+n)}if(e.hasOwnProperty(t=`MODULO_MODE`)&&(n=e[t],Y(n,0,9,t),p=n),e.hasOwnProperty(t=`POW_PRECISION`)&&(n=e[t],Y(n,0,G,t),m=n),e.hasOwnProperty(t=`FORMAT`)){if(n=e[t],typeof n==`object`)h=n;else throw Error(z+t+` not an object: `+n)}if(e.hasOwnProperty(t=`ALPHABET`)){if(n=e[t],typeof n==`string`&&!/^.?$|[+\-.\s]|(.).*\1/.test(n))_=n.slice(0,10)==`0123456789`,g=n;else throw Error(z+t+` invalid: `+n)}}else throw Error(z+`Object expected: `+e)}return{DECIMAL_PLACES:o,ROUNDING_MODE:s,EXPONENTIAL_AT:[c,l],RANGE:[u,d],CRYPTO:f,MODULO_MODE:p,POW_PRECISION:m,FORMAT:h,ALPHABET:g}},v.isBigNumber=function(e){if(!e||e._isBigNumber!==!0)return!1;if(!v.DEBUG)return!0;var t,n,r=e.c,i=e.e,a=e.s;e:if({}.toString.call(r)==`[object Array]`){if((a===1||a===-1)&&i>=-G&&i<=G&&i===R(i)){if(r[0]===0){if(i===0&&r.length===1)return!0;break e}if(t=(i+1)%V,t<1&&(t+=V),String(r[0]).length==t){for(t=0;t<r.length;t++)if(n=r[t],n<0||n>=B||n!==R(n))break e;if(n!==0)return!0}}}else if(r===null&&i===null&&(a===null||a===1||a===-1))return!0;throw Error(z+`Invalid BigNumber: `+e)},v.maximum=v.max=function(){return b(arguments,-1)},v.minimum=v.min=function(){return b(arguments,1)},v.random=(function(){var e=0x20000000000000,t=Math.random()*e&2097151?function(){return R(Math.random()*e)}:function(){return(Math.random()*0x40000000|0)*8388608+(Math.random()*8388608|0)};return function(e){var n,r,i,s,c,l=0,u=[],d=new v(a);if(e==null?e=o:Y(e,0,G),s=L(e/V),f){if(crypto.getRandomValues){for(n=crypto.getRandomValues(new Uint32Array(s*=2));l<s;)c=n[l]*131072+(n[l+1]>>>11),c>=9e15?(r=crypto.getRandomValues(new Uint32Array(2)),n[l]=r[0],n[l+1]=r[1]):(u.push(c%1e14),l+=2);l=s/2}else if(crypto.randomBytes){for(n=crypto.randomBytes(s*=7);l<s;)c=(n[l]&31)*0x1000000000000+n[l+1]*0x10000000000+n[l+2]*4294967296+n[l+3]*16777216+(n[l+4]<<16)+(n[l+5]<<8)+n[l+6],c>=9e15?crypto.randomBytes(7).copy(n,l):(u.push(c%1e14),l+=7);l=s/7}else throw f=!1,Error(z+`crypto unavailable`)}if(!f)for(;l<s;)c=t(),c<9e15&&(u[l++]=c%1e14);for(s=u[--l],e%=V,s&&e&&(c=U[V-e],u[l]=R(s/c)*c);u[l]===0;u.pop(),l--);if(l<0)u=[i=0];else{for(i=-1;u[0]===0;u.splice(0,1),i-=V);for(l=1,c=u[0];c>=10;c/=10,l++);l<V&&(i-=V-l)}return d.e=i,d.c=u,d}})(),v.sum=function(){for(var e=1,t=arguments,n=new v(t[0]);e<t.length;)n=n.plus(t[e++]);return n},n=(function(){var e=`0123456789`;function n(e,t,n,r){for(var i,a=[0],o,s=0,c=e.length;s<c;){for(o=a.length;o--;a[o]*=t);for(a[0]+=r.indexOf(e.charAt(s++)),i=0;i<a.length;i++)a[i]>n-1&&(a[i+1]??(a[i+1]=0),a[i+1]+=a[i]/n|0,a[i]%=n)}return a.reverse()}return function(r,i,a,c,l){var u,d,f,p,h,_,y,b,x=r.indexOf(`.`),S=o,C=s;for(x>=0&&(p=m,m=0,r=r.replace(`.`,``),b=new v(i),_=b.pow(r.length-x),m=p,b.c=n(Q(q(_.c),_.e,`0`),10,a,e),b.e=b.c.length),y=n(r,i,a,l?(u=g,e):(u=e,g)),f=p=y.length;y[--p]==0;y.pop());if(!y[0])return u.charAt(0);if(x<0?--f:(_.c=y,_.e=f,_.s=c,_=t(_,b,S,C,a),y=_.c,h=_.r,f=_.e),d=f+S+1,x=y[d],p=a/2,h=h||d<0||y[d+1]!=null,h=C<4?(x!=null||h)&&(C==0||C==(_.s<0?3:2)):x>p||x==p&&(C==4||h||C==6&&y[d-1]&1||C==(_.s<0?8:7)),d<1||!y[0])r=h?Q(u.charAt(1),-S,u.charAt(0)):u.charAt(0);else{if(y.length=d,h)for(--a;++y[--d]>a;)y[d]=0,d||(++f,y=[1].concat(y));for(p=y.length;!y[--p];);for(x=0,r=``;x<=p;r+=u.charAt(y[x++]));r=Q(r,f,u.charAt(0))}return r}})(),t=(function(){function e(e,t,n){var r,i,a,o,s=0,c=e.length,l=t%W,u=t/W|0;for(e=e.slice();c--;)a=e[c]%W,o=e[c]/W|0,r=u*a+o*l,i=l*a+r%W*W+s,s=(i/n|0)+(r/W|0)+u*o,e[c]=i%n;return s&&(e=[s].concat(e)),e}function t(e,t,n,r){var i,a;if(n!=r)a=n>r?1:-1;else for(i=a=0;i<n;i++)if(e[i]!=t[i]){a=e[i]>t[i]?1:-1;break}return a}function n(e,t,n,r){for(var i=0;n--;)e[n]-=i,i=+(e[n]<t[n]),e[n]=i*r+e[n]-t[n];for(;!e[0]&&e.length>1;e.splice(0,1));}return function(r,i,a,o,s){var c,l,u,d,f,p,m,h,g,_,y,b,x,C,w,T,E,D=r.s==i.s?1:-1,O=r.c,k=i.c;if(!O||!O[0]||!k||!k[0])return new v(!r.s||!i.s||(O?k&&O[0]==k[0]:!k)?NaN:O&&O[0]==0||!k?D*0:D/0);for(h=new v(D),g=h.c=[],l=r.e-i.e,D=a+l+1,s||(s=B,l=K(r.e/V)-K(i.e/V),D=D/V|0),u=0;k[u]==(O[u]||0);u++);if(k[u]>(O[u]||0)&&l--,D<0)g.push(1),d=!0;else{for(C=O.length,T=k.length,u=0,D+=2,f=R(s/(k[0]+1)),f>1&&(k=e(k,f,s),O=e(O,f,s),T=k.length,C=O.length),x=T,_=O.slice(0,T),y=_.length;y<T;_[y++]=0);E=k.slice(),E=[0].concat(E),w=k[0],k[1]>=s/2&&w++;do{if(f=0,c=t(k,_,T,y),c<0){if(b=_[0],T!=y&&(b=b*s+(_[1]||0)),f=R(b/w),f>1)for(f>=s&&(f=s-1),p=e(k,f,s),m=p.length,y=_.length;t(p,_,m,y)==1;)f--,n(p,T<m?E:k,m,s),m=p.length,c=1;else f==0&&(c=f=1),p=k.slice(),m=p.length;if(m<y&&(p=[0].concat(p)),n(_,p,y,s),y=_.length,c==-1)for(;t(k,_,T,y)<1;)f++,n(_,T<y?E:k,y,s),y=_.length}else c===0&&(f++,_=[0]);g[u++]=f,_[0]?_[y++]=O[x]||0:(_=[O[x]],y=1)}while((x++<C||_[0]!=null)&&D--);d=_[0]!=null,g[0]||g.splice(0,1)}if(s==B){for(u=1,D=g[0];D>=10;D/=10,u++);S(h,a+(h.e=u+l*V-1)+1,o,d)}else h.e=l,h.r=+d;return h}})();function y(e,t,n,r){var i,a,o,u,d;if(n==null?n=s:Y(n,0,8),!e.c)return e.toString();if(i=e.c[0],o=e.e,t==null)d=q(e.c),d=r==1||r==2&&(o<=c||o>=l)?Z(d,o):Q(d,o,`0`);else if(e=S(new v(e),t,n),a=e.e,d=q(e.c),u=d.length,r==1||r==2&&(t<=a||a<=c)){for(;u<t;d+=`0`,u++);d=Z(d,a)}else if(t-=o,d=Q(d,a,`0`),a+1>u){if(--t>0)for(d+=`.`;t--;d+=`0`);}else if(t+=a-u,t>0)for(a+1==u&&(d+=`.`);t--;d+=`0`);return e.s<0&&i?`-`+d:d}function b(e,t){for(var n,r,i=1,a=new v(e[0]);i<e.length;i++)r=new v(e[i]),(!r.s||(n=J(a,r))===t||n===0&&a.s===t)&&(a=r);return a}function x(e,t,n){for(var r=1,i=t.length;!t[--i];t.pop());for(i=t[0];i>=10;i/=10,r++);return(n=r+n*V-1)>d?e.c=e.e=null:n<u?e.c=[e.e=0]:(e.e=n,e.c=t),e}r=(function(){var e=/^(-?)0([xbo])(?=\w[\w.]*$)/i,t=/^([^.]+)\.$/,n=/^\.([^.]+)$/,r=/^-?(Infinity|NaN)$/,i=/^\s*\+(?=[\w.])|^\s+|\s+$/g;return function(a,o,s,c){var l,u=s?o:o.replace(i,``);if(r.test(u))a.s=isNaN(u)?null:u<0?-1:1;else{if(!s&&(u=u.replace(e,function(e,t,n){return l=(n=n.toLowerCase())==`x`?16:n==`b`?2:8,!c||c==l?t:e}),c&&(l=c,u=u.replace(t,`$1`).replace(n,`0.$1`)),o!=u))return new v(u,l);if(v.DEBUG)throw Error(z+`Not a`+(c?` base `+c:``)+` number: `+o);a.s=null}a.c=a.e=null}})();function S(e,t,n,r){var i,a,o,s,c,l,f,p=e.c,m=U;if(p){e:{for(i=1,s=p[0];s>=10;s/=10,i++);if(a=t-i,a<0)a+=V,o=t,c=p[l=0],f=R(c/m[i-o-1]%10);else if(l=L((a+1)/V),l>=p.length){if(r){for(;p.length<=l;p.push(0));c=f=0,i=1,a%=V,o=a-V+1}else break e}else{for(c=s=p[l],i=1;s>=10;s/=10,i++);a%=V,o=a-V+i,f=o<0?0:R(c/m[i-o-1]%10)}if(r=r||t<0||p[l+1]!=null||(o<0?c:c%m[i-o-1]),r=n<4?(f||r)&&(n==0||n==(e.s<0?3:2)):f>5||f==5&&(n==4||r||n==6&&(a>0?o>0?c/m[i-o]:0:p[l-1])%10&1||n==(e.s<0?8:7)),t<1||!p[0])return p.length=0,r?(t-=e.e+1,p[0]=m[(V-t%V)%V],e.e=-t||0):p[0]=e.e=0,e;if(a==0?(p.length=l,s=1,l--):(p.length=l+1,s=m[V-a],p[l]=o>0?R(c/m[i-o]%m[o])*s:0),r)for(;;)if(l==0){for(a=1,o=p[0];o>=10;o/=10,a++);for(o=p[0]+=s,s=1;o>=10;o/=10,s++);a!=s&&(e.e++,p[0]==B&&(p[0]=1));break}else{if(p[l]+=s,p[l]!=B)break;p[l--]=0,s=1}for(a=p.length;p[--a]===0;p.pop());}e.e>d?e.c=e.e=null:e.e<u&&(e.c=[e.e=0])}return e}function C(e){var t,n=e.e;return n===null?e.toString():(t=q(e.c),t=n<=c||n>=l?Z(t,n):Q(t,n,`0`),e.s<0?`-`+t:t)}return i.absoluteValue=i.abs=function(){var e=new v(this);return e.s<0&&(e.s=1),e},i.comparedTo=function(e,t){return J(this,new v(e,t))},i.decimalPlaces=i.dp=function(e,t){var n,r,i,a=this;if(e!=null)return Y(e,0,G),t==null?t=s:Y(t,0,8),S(new v(a),e+a.e+1,t);if(!(n=a.c))return null;if(r=((i=n.length-1)-K(this.e/V))*V,i=n[i])for(;i%10==0;i/=10,r--);return r<0&&(r=0),r},i.dividedBy=i.div=function(e,n){return t(this,new v(e,n),o,s)},i.dividedToIntegerBy=i.idiv=function(e,n){return t(this,new v(e,n),0,1)},i.exponentiatedBy=i.pow=function(e,t){var n,r,i,o,c,l,u,d,f,p=this;if(e=new v(e),e.c&&!e.isInteger())throw Error(z+`Exponent not an integer: `+C(e));if(t!=null&&(t=new v(t)),l=e.e>14,!p.c||!p.c[0]||p.c[0]==1&&!p.e&&p.c.length==1||!e.c||!e.c[0])return f=new v((+C(p))**(l?e.s*(2-X(e)):+C(e))),t?f.mod(t):f;if(u=e.s<0,t){if(t.c?!t.c[0]:!t.s)return new v(NaN);r=!u&&p.isInteger()&&t.isInteger(),r&&(p=p.mod(t))}else if(e.e>9&&(p.e>0||p.e<-1||(p.e==0?p.c[0]>1||l&&p.c[1]>=24e7:p.c[0]<8e13||l&&p.c[0]<=9999975e7)))return o=p.s<0&&X(e)?-0:0,p.e>-1&&(o=1/o),new v(u?1/o:o);else m&&(o=L(m/V+2));for(l?(n=new v(.5),u&&(e.s=1),d=X(e)):(i=Math.abs(+C(e)),d=i%2),f=new v(a);;){if(d){if(f=f.times(p),!f.c)break;o?f.c.length>o&&(f.c.length=o):r&&(f=f.mod(t))}if(i){if(i=R(i/2),i===0)break;d=i%2}else if(e=e.times(n),S(e,e.e+1,1),e.e>14)d=X(e);else{if(i=+C(e),i===0)break;d=i%2}p=p.times(p),o?p.c&&p.c.length>o&&(p.c.length=o):r&&(p=p.mod(t))}return r?f:(u&&(f=a.div(f)),t?f.mod(t):o?S(f,m,s,c):f)},i.integerValue=function(e){var t=new v(this);return e==null?e=s:Y(e,0,8),S(t,t.e+1,e)},i.isEqualTo=i.eq=function(e,t){return J(this,new v(e,t))===0},i.isFinite=function(){return!!this.c},i.isGreaterThan=i.gt=function(e,t){return J(this,new v(e,t))>0},i.isGreaterThanOrEqualTo=i.gte=function(e,t){return(t=J(this,new v(e,t)))===1||t===0},i.isInteger=function(){return!!this.c&&K(this.e/V)>this.c.length-2},i.isLessThan=i.lt=function(e,t){return J(this,new v(e,t))<0},i.isLessThanOrEqualTo=i.lte=function(e,t){return(t=J(this,new v(e,t)))===-1||t===0},i.isNaN=function(){return!this.s},i.isNegative=function(){return this.s<0},i.isPositive=function(){return this.s>0},i.isZero=function(){return!!this.c&&this.c[0]==0},i.minus=function(e,t){var n,r,i,a,o=this,c=o.s;if(e=new v(e,t),t=e.s,!c||!t)return new v(NaN);if(c!=t)return e.s=-t,o.plus(e);var l=o.e/V,u=e.e/V,d=o.c,f=e.c;if(!l||!u){if(!d||!f)return d?(e.s=-t,e):new v(f?o:NaN);if(!d[0]||!f[0])return f[0]?(e.s=-t,e):new v(d[0]?o:s==3?-0:0)}if(l=K(l),u=K(u),d=d.slice(),c=l-u){for((a=c<0)?(c=-c,i=d):(u=l,i=f),i.reverse(),t=c;t--;i.push(0));i.reverse()}else for(r=(a=(c=d.length)<(t=f.length))?c:t,c=t=0;t<r;t++)if(d[t]!=f[t]){a=d[t]<f[t];break}if(a&&(i=d,d=f,f=i,e.s=-e.s),t=(r=f.length)-(n=d.length),t>0)for(;t--;d[n++]=0);for(t=B-1;r>c;){if(d[--r]<f[r]){for(n=r;n&&!d[--n];d[n]=t);--d[n],d[r]+=B}d[r]-=f[r]}for(;d[0]==0;d.splice(0,1),--u);return d[0]?x(e,d,u):(e.s=s==3?-1:1,e.c=[e.e=0],e)},i.modulo=i.mod=function(e,n){var r,i,a=this;return e=new v(e,n),!a.c||!e.s||e.c&&!e.c[0]?new v(NaN):!e.c||a.c&&!a.c[0]?new v(a):(p==9?(i=e.s,e.s=1,r=t(a,e,0,3),e.s=i,r.s*=i):r=t(a,e,0,p),e=a.minus(r.times(e)),!e.c[0]&&p==1&&(e.s=a.s),e)},i.multipliedBy=i.times=function(e,t){var n,r,i,a,o,s,c,l,u,d,f,p,m,h,g,_=this,y=_.c,b=(e=new v(e,t)).c;if(!y||!b||!y[0]||!b[0])return!_.s||!e.s||y&&!y[0]&&!b||b&&!b[0]&&!y?e.c=e.e=e.s=null:(e.s*=_.s,!y||!b?e.c=e.e=null:(e.c=[0],e.e=0)),e;for(r=K(_.e/V)+K(e.e/V),e.s*=_.s,c=y.length,d=b.length,c<d&&(m=y,y=b,b=m,i=c,c=d,d=i),i=c+d,m=[];i--;m.push(0));for(h=B,g=W,i=d;--i>=0;){for(n=0,f=b[i]%g,p=b[i]/g|0,o=c,a=i+o;a>i;)l=y[--o]%g,u=y[o]/g|0,s=p*l+u*f,l=f*l+s%g*g+m[a]+n,n=(l/h|0)+(s/g|0)+p*u,m[a--]=l%h;m[a]=n}return n?++r:m.splice(0,1),x(e,m,r)},i.negated=function(){var e=new v(this);return e.s=-e.s||null,e},i.plus=function(e,t){var n,r=this,i=r.s;if(e=new v(e,t),t=e.s,!i||!t)return new v(NaN);if(i!=t)return e.s=-t,r.minus(e);var a=r.e/V,o=e.e/V,s=r.c,c=e.c;if(!a||!o){if(!s||!c)return new v(i/0);if(!s[0]||!c[0])return c[0]?e:new v(s[0]?r:i*0)}if(a=K(a),o=K(o),s=s.slice(),i=a-o){for(i>0?(o=a,n=c):(i=-i,n=s),n.reverse();i--;n.push(0));n.reverse()}for(i=s.length,t=c.length,i-t<0&&(n=c,c=s,s=n,t=i),i=0;t;)i=(s[--t]=s[t]+c[t]+i)/B|0,s[t]=B===s[t]?0:s[t]%B;return i&&(s=[i].concat(s),++o),x(e,s,o)},i.precision=i.sd=function(e,t){var n,r,i,a=this;if(e!=null&&e!==!!e)return Y(e,1,G),t==null?t=s:Y(t,0,8),S(new v(a),e,t);if(!(n=a.c))return null;if(i=n.length-1,r=i*V+1,i=n[i]){for(;i%10==0;i/=10,r--);for(i=n[0];i>=10;i/=10,r++);}return e&&a.e+1>r&&(r=a.e+1),r},i.shiftedBy=function(e){return Y(e,-H,H),this.times(`1e`+e)},i.squareRoot=i.sqrt=function(){var e,n,r,i,a,c=this,l=c.c,u=c.s,d=c.e,f=o+4,p=new v(`0.5`);if(u!==1||!l||!l[0])return new v(!u||u<0&&(!l||l[0])?NaN:l?c:1/0);if(u=Math.sqrt(+C(c)),u==0||u==1/0?(n=q(l),(n.length+d)%2==0&&(n+=`0`),u=Math.sqrt(+n),d=K((d+1)/2)-(d<0||d%2),u==1/0?n=`5e`+d:(n=u.toExponential(),n=n.slice(0,n.indexOf(`e`)+1)+d),r=new v(n)):r=new v(u+``),r.c[0]){for(d=r.e,u=d+f,u<3&&(u=0);;)if(a=r,r=p.times(a.plus(t(c,a,f,1))),q(a.c).slice(0,u)===(n=q(r.c)).slice(0,u)){if(r.e<d&&--u,n=n.slice(u-3,u+1),n==`9999`||!i&&n==`4999`){if(!i&&(S(a,a.e+o+2,0),a.times(a).eq(c))){r=a;break}f+=4,u+=4,i=1}else{(!+n||!+n.slice(1)&&n.charAt(0)==`5`)&&(S(r,r.e+o+2,1),e=!r.times(r).eq(c));break}}}return S(r,r.e+o+1,s,e)},i.toExponential=function(e,t){return e!=null&&(Y(e,0,G),e++),y(this,e,t,1)},i.toFixed=function(e,t){return e!=null&&(Y(e,0,G),e=e+this.e+1),y(this,e,t)},i.toFormat=function(e,t,n){var r,i=this;if(n==null)e!=null&&t&&typeof t==`object`?(n=t,t=null):e&&typeof e==`object`?(n=e,e=t=null):n=h;else if(typeof n!=`object`)throw Error(z+`Argument not an object: `+n);if(r=i.toFixed(e,t),i.c){var a,o=r.split(`.`),s=+n.groupSize,c=+n.secondaryGroupSize,l=n.groupSeparator||``,u=o[0],d=o[1],f=i.s<0,p=f?u.slice(1):u,m=p.length;if(c&&(a=s,s=c,c=a,m-=a),s>0&&m>0){for(a=m%s||s,u=p.substr(0,a);a<m;a+=s)u+=l+p.substr(a,s);c>0&&(u+=l+p.slice(a)),f&&(u=`-`+u)}r=d?u+(n.decimalSeparator||``)+((c=+n.fractionGroupSize)?d.replace(RegExp(`\\d{`+c+`}\\B`,`g`),`$&`+(n.fractionGroupSeparator||``)):d):u}return(n.prefix||``)+r+(n.suffix||``)},i.toFraction=function(e){var n,r,i,o,c,l,u,f,p,m,h,g,_=this,y=_.c;if(e!=null&&(u=new v(e),!u.isInteger()&&(u.c||u.s!==1)||u.lt(a)))throw Error(z+`Argument `+(u.isInteger()?`out of range: `:`not an integer: `)+C(u));if(!y)return new v(_);for(n=new v(a),p=r=new v(a),i=f=new v(a),g=q(y),c=n.e=g.length-_.e-1,n.c[0]=U[(l=c%V)<0?V+l:l],e=!e||u.comparedTo(n)>0?c>0?n:p:u,l=d,d=1/0,u=new v(g),f.c[0]=0;m=t(u,n,0,1),o=r.plus(m.times(i)),o.comparedTo(e)!=1;)r=i,i=o,p=f.plus(m.times(o=p)),f=o,n=u.minus(m.times(o=n)),u=o;return o=t(e.minus(r),i,0,1),f=f.plus(o.times(p)),r=r.plus(o.times(i)),f.s=p.s=_.s,c*=2,h=t(p,i,c,s).minus(_).abs().comparedTo(t(f,r,c,s).minus(_).abs())<1?[p,i]:[f,r],d=l,h},i.toNumber=function(){return+C(this)},i.toPrecision=function(e,t){return e!=null&&Y(e,1,G),y(this,e,t,2)},i.toString=function(e){var t,r=this,i=r.s,a=r.e;return a===null?i?(t=`Infinity`,i<0&&(t=`-`+t)):t=`NaN`:(e==null?t=a<=c||a>=l?Z(q(r.c),a):Q(q(r.c),a,`0`):e===10&&_?(r=S(new v(r),o+a+1,s),t=Q(q(r.c),r.e,`0`)):(Y(e,2,g.length,`Base`),t=n(Q(q(r.c),a,`0`),10,e,i,!0)),i<0&&r.c[0]&&(t=`-`+t)),t},i.valueOf=i.toJSON=function(){return C(this)},i._isBigNumber=!0,i[Symbol.toStringTag]=`BigNumber`,i[Symbol.for(`nodejs.util.inspect.custom`)]=i.valueOf,e!=null&&v.set(e),v}function K(e){var t=e|0;return e>0||e===t?t:t-1}function q(e){for(var t,n,r=1,i=e.length,a=e[0]+``;r<i;){for(t=e[r++]+``,n=V-t.length;n--;t=`0`+t);a+=t}for(i=a.length;a.charCodeAt(--i)===48;);return a.slice(0,i+1||1)}function J(e,t){var n,r,i=e.c,a=t.c,o=e.s,s=t.s,c=e.e,l=t.e;if(!o||!s)return null;if(n=i&&!i[0],r=a&&!a[0],n||r)return n?r?0:-s:o;if(o!=s)return o;if(n=o<0,r=c==l,!i||!a)return r?0:!i^n?1:-1;if(!r)return c>l^n?1:-1;for(s=(c=i.length)<(l=a.length)?c:l,o=0;o<s;o++)if(i[o]!=a[o])return i[o]>a[o]^n?1:-1;return c==l?0:c>l^n?1:-1}function Y(e,t,n,r){if(e<t||e>n||e!==R(e))throw Error(z+(r||`Argument`)+(typeof e==`number`?e<t||e>n?` out of range: `:` not an integer: `:` not a primitive number: `)+String(e))}function X(e){var t=e.c.length-1;return K(e.e/V)==t&&e.c[t]%2!=0}function Z(e,t){return(e.length>1?e.charAt(0)+`.`+e.slice(1):e)+(t<0?`e`:`e+`)+t}function Q(e,t,n){var r,i;if(t<0){for(i=n+`.`;++t;i+=n);e=i+e}else if(r=e.length,++t>r){for(i=n,t-=r;--t;i+=n);e+=i}else t<r&&(e=e.slice(0,t)+`.`+e.slice(t));return e}var $=se();function ce(e,{plan:t,isPerYear:n,addons:r}){let{bau:i,css:a}=e,{form:o,h1:s,p:c,img:l,button:u,footer:d,table:f,tbody:p,thead:m,th:h,tr:g,td:_,a:v,small:y,strong:b}=i.tags,x=e=>n.val?`${F($(e).times(10).toNumber())}/year`:`${F(Number(e))}/mo`,S=i.derive(()=>{let e=r.val.reduce((e,{pricePerMonth:t})=>e.plus(t),$(0)),n=$(t.val.pricePerMonth).plus(e).toString();return x(n)}),C=a`
    padding: 2rem;
    > table {
      & a {
        color: var(--font-color-secondary);
        font-weight: 400;
        font-size: 0.85rem;
      }
      background-color: var(--background-color-body);
      border-collapse: collapse;
      & th,
      & td {
        padding-inline: 1rem;
        padding-block: 0.5rem;
      }
      & td {
        text-align: right;
      }
      & thead {
        border-bottom: 1px solid var(--color-emphasis-100);
        & td {
          font-weight: bold;
        }
      }
      & tbody {
        padding: 0.5rem;
        & th {
          color: var(--font-color-secondary);
          font-weight: 400;
          font-size: 0.9rem;
        }
        & td {
          font-size: 0.8rem;
        }
      }
    }
    .total {
      padding-inline: 1rem;
      padding-block: 0.5rem;
      display: flex;
      justify-content: space-between;
    }
  `,w=e=>{e.preventDefault(),D.val=!0},T=({onPrevious:e,onChangePlan:a})=>o({class:C},s(`Finishing up`),c(`Double-check everything looks OK before confirming.`),f(()=>m(h(c(t.val.name,` (`,()=>n.val?`Yearly`:`Monthly`,`)`),v({href:`#?step=2`,onclick:a},`change`)),_(x(t.val.pricePerMonth))),i.loop(r,p(),({name:e,pricePerMonth:t})=>g(h(e),_(x(t))))),c({class:`total`},y(`Total (`,()=>n.val?`per year`:`per month`,`)`),b(S)),d(u({type:`submit`,onclick:w},`Confirm`),u({type:`button`,class:`plain`,onclick:e},`Go back`))),E=()=>o({class:a`
          align-items: center;
          padding: 2rem;
        `},l({src:`./assets/images/icon-thank-you.svg`,height:50,width:50}),s(`Thank you!`),c(`Thanks for confirming your subscription!We hope you have fun using our platform. If you ever need support, please feel free to email us at support@loremgaming.com.`)),D=i.state(!1);return{StepSummary:({onPrevious:e,onChangePlan:t})=>()=>D.val?E():T({onPrevious:e,onChangePlan:t})}}function le(e){let{bau:t,css:n}=e,{article:r,div:i,header:a,ul:o,li:s}=t.tags,c=t.state(1),l=t.state(M[0]),u=t.state(!1),d=t.state([]),{StepYourInfo:f}=ne(e),{StepSelectPlan:p}=N(e),{StepAddOns:m}=ie(e),{StepSummary:h}=ce(e,{plan:l,isPerYear:u,addons:d}),g=n`
    max-width: 1000px;
    min-height: 500px;
    background-color: var(--background-color);
    display: flex;
    margin: 1rem;
    gap: 0.6rem;
    border-radius: 0.6rem;
    padding: 1rem;
    @media (max-width: 600px) {
      flex-direction: column;
      padding: 0rem;
      margin: 0rem;
      border-radius: 0px;
    }
    & header {
      background-image: url("./assets/images/bg-sidebar-desktop.svg");
      background-size: cover;
      flex-shrink: 0;
      min-height: 10rem;
      @media (max-width: 600px) {
        background-image: url("./assets/images/bg-sidebar-mobile.svg");
      }
      > ul {
        display: flex;
        flex-direction: column;
        @media (max-width: 600px) {
          flex-direction: row;
          justify-content: space-around;
        }
        gap: 1rem;
        padding-inline: 2rem;
        padding-block: 2.4rem;

        > li {
          &.active {
            .step-number {
              background-color: var(--pastel-blue);
              color: var(--font-color);
            }
          }
          display: flex;
          align-items: center;
          gap: 1rem;
          color: var(--font-color-inverse);

          .step-number {
            font-weight: bold;
            padding: 1rem;
            border: 1px solid var(--pastel-blue);
            border-radius: 100%;
            width: 2rem;
            height: 2rem;
            display: grid;
            place-content: center;
          }
          .step-labels {
            @media (max-width: 600px) {
              display: none;
            }
            .step-label {
              text-transform: uppercase;
              font-size: smaller;
              color: var(--font-color-inverse-secondary);
              font-size: 0.875rem;
            }
            .label {
              text-transform: uppercase;
              font-weight: 500;
              font-size: 0.875rem;
            }
          }
        }
      }
    }
    & ul.content {
      @media (max-width: 600px) {
        margin-top: -5rem;
      }
      background-color: var(--background-color);
      margin-inline: 2rem;
      border-radius: 0.6rem;

      > li {
        display: none;
        height: 100%;
        &.active {
          display: flex;
        }
        & form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          height: 100%;
          padding-inline: 1.5rem;
          padding-block: 2rem;
          max-width: 500px;

          & h1 + p,
          small {
            color: var(--font-color-secondary);
          }
        }
      }
    }
    & footer {
      display: flex;
      flex-direction: row-reverse;
      justify-content: space-between;
      flex-grow: 1;
      align-items: flex-end;
    }
  `,_=e=>c.val==e,v=({index:e,label:t})=>s({class:()=>_(e)&&`active`},i({class:`step-number`},e),i({class:`step-labels`},i({class:`step-label`},`Step `,e),i({class:`label`},t))),y=()=>{c.val++},b=()=>{c.val--},x=e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));console.log(t),y()},S=e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget)),n=M.find(({name:e})=>e==String(t.plan));n&&(l.val=n),u.val=!!t.yearly,y()},C=e=>{e.preventDefault();let t=[...e.currentTarget.querySelectorAll(`input[name="addons"]:checked`)].map(({value:e})=>e);d.val=I.filter(({name:e})=>t.includes(e)),y()},w=()=>{c.val=2},T=[{label:`Your Info`,Content:()=>f({onsubmit:x})},{label:`Select Plan`,Content:({})=>p({onsubmit:S,onPrevious:b})},{label:`Add on`,Content:({})=>m({onsubmit:C,onPrevious:b})},{label:`Summary`,Content:({})=>h({onPrevious:b,onChangePlan:w})}];return{MultiStepForm:()=>r({class:g},a(o(T.map(({label:e},t)=>v({index:t+1,label:e})))),o({class:`content`},T.map(({Content:e},t)=>s({class:()=>_(t+1)&&`active`},e({})))))}}var{App:ue}=(e=>{let{bau:t}=e,{main:n}=t.tags,{MultiStepForm:r}=le(e);function i(){return n(r())}return{App:i}})(te());document.getElementById(`app`)?.replaceChildren(ue());