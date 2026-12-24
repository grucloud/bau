(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=(r,i)=>{if(typeof r!=`object`||!r||e(r))return!1;let a=n(r);return(a===Object.prototype||a===null)&&typeof r[Symbol.toStringTag]!=`string`||!(i&&r instanceof i)&&t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({}),h=(e,t)=>r(e,t)&&!c(e);function g(t){let r=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_,Node:v}=r,y,b=new Set,x=[],S,C=e=>_.createElement(e),w=e=>r.requestAnimationFrame(e),T=t=>e(t)?t:[],E=(e,t,n)=>{let r=S;S=t;try{return e(n)}catch(e){return g({error:e}),n}finally{S=r}},D=0,O=!1,k=t=>{let{el:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.det=-1,!0):t.det!==-1&&(t.det??=D,t.det==D&&(O=!0))},A=new Set,j=!1,M=()=>{j||(j=!0,w(()=>r.setTimeout(N)))},N=()=>{j=!1,D++,O=!1,b.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];k(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&b.delete(e)}),O&&(j=!0,r.setTimeout(N,100))},P=0,F=!1,I=(e,t)=>{if(!x.length&&(F?w(L):queueMicrotask(L)),x.push([e,t,++P]),e.listeners)for(let t of e.listeners)t.dirty=!0},L=()=>{for(let e=0,t=x.length;e<t;){let n;for(let r=e;r<t;r++){let e=x[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)X(e.computed,e);t=x.length}let e=x;x=[];let t=A;A=new Set,F=!0;let n=new Map;for(let[t,r,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(n.has(e)||n.set(e,{state:t,ops:[]}),n.get(e).ops.push(r)):n.set(e,0));let r=(e,t)=>{try{G(e,t)}catch(e){g({error:e})}};for(let[e,i]of n){if(!i){r(e);continue}let{state:n,ops:a}=i;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?r(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?r(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(n.rawVal).length==e.el.children.length?r(e,[`setIndexes`,void 0,a,n.rawVal]):a.length==1&&f.includes(a[0][0])?r(e,a[0]):r(e,[`assign`,T(n.rawVal),t]))}F=!1,M()},R=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),b.add(t),t.bindings.push(e))},z=(e,t)=>{for(let n of t)c(n)&&R(e,n)},B,V={g:{add:e=>R(B,e)}},H=(e,t,n)=>{let r=S,i=B;S=V,B=e;try{return t(n)}catch(e){return g({error:e}),n}finally{S=r,B=i}},U=e=>{let t=S,n=B;S=V,B=e;try{return e.fn({element:e.el})}finally{S=t,B=n}};class W{constructor(e,t,n,r,i,a,o){this.op=P,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let G=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:c,key:l,prp:u}=e;if(t)return te(r,c,t);if(l!==void 0)return Z(r,l,u,i?U(e):a?a({element:r})(...n.map(o)):n.val,!0);let d=i?U(e):a?a({element:r,renderItem:c})(...n.map(o)):n.rawVal;if(d!==r){if(r.nodeType==3&&d!=null&&d!==!1&&typeof d!=`object`){r.data=d;return}let t=s(e.el=Y(d)),n=s(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class K{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(t,n,r){let{s:i,d:o,p:s,t:u}=this;if(S?.g?.add(i),n===`_bauRaw`)return t;if(n===`_bauPath`)return s;let f=t[n],p=f?._bauPath;if(p?!s.length&&p[0]!==n:!c(f)&&a(f)){let e=l(f);t[n]=new Proxy(e,new K(i,o,[...s,n],u??e))}else if(e(t)&&d.includes(n)){let e=t[n];return(...r)=>{let a=e.apply(t,r);return I(i,[n,a,r,o,s]),a}}return Reflect.get(t,n,r)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),u=[...o,t],d=l(a);if(s&&l(d[u[0]])!==s){let e=d.findIndex?.(e=>l(e)===s);if(!(e>=0))return I(i),c;u[0]=``+e}let f=d;for(let e=0;e<u.length-1;e++)A.add(f=l(f[u[e]]));return I(i,[`setItem`,0,0,a,u]),c}}let ee=(e,t)=>new Proxy(t,new K(e,t)),te=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let d=[],f=i,p=[],m=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&f.has(l(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(p[r]=-1,t(e,r,i)):(d[s]=!0,p[r]=s,n[s])});if(p.every(e=>e<0)){e.replaceChildren(...m);return}n.forEach((e,t)=>d[t]||e.remove());let h=u(p);for(let e=m.length-1,t=null;e>=0;t=m[e--])h[e]||s(m[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,l(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class q{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&a(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return S?.g?.add(this),this.computed&&this.dirty&&X(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?ee(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;S?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&I(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&I(this))}}q.prototype.__isState=!0;let J=(e,t)=>new q(e,t),Y=t=>{if(t==null||t===!1){let e=C(`span`);return e.style.display=`none`,e}if(typeof t==`object`){if(t.nodeType)return t;if(e(t)){let e=[];return ne(e,t),e}}return _.createTextNode(t)},ne=(t,n)=>{for(let r of n)e(r)?ne(t,r):t.push(Y(r))},re=[],X=(e,t)=>{let n=re.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),re.push(n),t.dirty=!1},ie=(e,t)=>{let n=J(void 0,t);return n.computed=e,X(e,n),n},ae=(e,t)=>R(new W(e,void 0,void 0,void 0,t),t),oe=(t,n)=>{let r=n.rawVal,i=typeof r==`string`,a=i?_.createTextNode(r):Y(r);ae(a,n),i||!e(a)?t.appendChild(a):t.append(...a)},se=(t,n)=>{if(e(n))return ce(t,n,0);if(n==null)return;if(typeof n==`object`&&n.nodeType)return t.appendChild(n);if(c(n))return oe(t,n);if(!i(n))return t.appendChild(Y(n));let r=_e(n);e(r)?t.append(...r):t.appendChild(r)},ce=(e,t,n)=>{for(let r=n;r<t.length;r++)se(e,t[r])},le=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??le(n(e),t)),ue=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,Z=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=ue(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},de=(e,t)=>c(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&i(e)?2:0),fe=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new W(e,t,r,void 0,n),R(a,n);else if(i==2)a=new W(e,t,r,n),s=H(a,n,{element:e});else{if(i===y)return y(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(o)),a=new W(e,t,r,void 0,n.deps,n.renderProp),z(a,n.deps)}Z(e,t,r,s,!1)},Q=(e,t,n=1)=>w(()=>e.isConnected?t():n&&Q(e,t,n-1)),$=new Map,pe,me=(e,t)=>{pe??=new r.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of $)e.isConnected||($.delete(e),t({element:e}));$.size||pe.disconnect()}),$.size||pe.observe(e.ownerDocument,{childList:!0,subtree:!0}),$.set(e,t)},he=(e,t)=>new r.MutationObserver(n=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),ge=(e=``)=>new Proxy({},{get:(t,r)=>r!=`then`&&(t[r]??=(()=>{let t=e?_.createElementNS(e,r):C(r),i=n(t),a=e||r.includes(`-`),o=Object.create(null);return function(){let n=arguments.length,s=arguments[0],c=n>0&&h(s,v),l=a?t.cloneNode(!1):C(r),u=!1,d=!1;if(c){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&p.includes(t)){t==`bauUpdate`?l[t]=n:d=!0;continue}if(n==null)continue;let{isProp:r,autofocus:a,htmlClass:c,event:f}=o[t]??={isProp:!!le(i,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(u||=a,typeof n==`string`){r?l[t]=n:c?l.className=n:l.setAttribute(t,n);continue}if(typeof n==`function`&&r&&f&&!n.isDerived&&!(`renderProp`in n)){l[t]=n;continue}let m=de(n,f);m?fe(l,t,n,r,m):r?l[t]=n:l.setAttribute(t,ue(n))}d&&s.bauChildMutated&&he(l,s.bauChildMutated)}let f=+!!c;if(n-f==1){let e=arguments[f];typeof e==`string`&&e||typeof e==`number`?l.textContent=e:se(l,e)}else n>f&&ce(l,arguments,f);return u&&l.autofocus&&l.focus&&Q(l,()=>l.focus()),d&&(s.bauCreated?.({element:l}),(s.bauMounted||s.bauUnmounted)&&Q(l,()=>{s.bauUnmounted&&me(l,s.bauUnmounted),s.bauMounted?.({element:l})})),l}})())}),_e=e=>{let t=new W(void 0,void 0,void 0,e);return t.el=Y(H(t,e,m))},ve=({deps:e,element:t,render:n,renderItem:r})=>{let i=Y(n({element:t,renderItem:r})(...e.map(o))),a=new W(i,void 0,void 0,void 0,e,n,r);return z(a,e),i},ye={tags:ge(),tagsNS:ge,state:J,bind:ve,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t,i)=>{let a=Y(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ve({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:ie,stateSet:b};if(t?.templateFactory){let e=t.templateFactory({document:_,isState:c,subscribeChild:ae,getPropKind:de,bindProp:fe,writeProp:Z});y=e.prepareProp,ye.template=e.template}return ye}var _=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},v=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},y=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function b(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=y(i,a),s=_(o);return!n.getElementById(s)&&v(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var x=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],S=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],C=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],w=e=>`var(--color-${e})`,T=()=>x.map(([e])=>`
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
`);function M({createGlobalStyles:e},{colorPalette:t=x}={}){e`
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
  `}function N(e){let t=g(),n=b({target:window.document.getElementById(`bau-css`)});return M(n),{bau:t,...n,tr:e=>e,window,...e}}var P=(e,t)=>({code:e,message:t}),F=({callsign:e})=>{let t=e.trim();if(!t)return P(`Missing`,`Enter a callsign`);if(t.length<3)return P(`Too short`,`Use at least 3 characters`);if(t.length>20)return P(`Too long`,`Use 20 characters or fewer`);if(!/^[A-Za-z0-9_-]+$/.test(t))return P(`Bad character`,`Use letters, numbers, _ or - only`)},I=({email:e})=>{let t=e.trim();if(!t)return P(`Missing`,`Enter your email`);if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t))return P(`Malformed`,`Enter a valid email, like you@example.com`)},L=({password:e})=>{if(!e)return P(`Missing`,`Enter a password`);if(e.length<8)return P(`Too short`,`Use at least 8 characters`)},R=({password:e,confirm:t})=>{if(!t)return P(`Missing`,`Confirm your password`);if(t!==e)return P(`Mismatch`,`Passwords don't match`)},z=({terms:e})=>{if(!e)return P(`Required`,`Accept the terms to continue`)},B=[``,`Weak`,`Fair`,`Good`,`Strong`],V=e=>{if(!e)return 0;if(e.length<8)return 1;let t=[e.length>=8,e.length>=12,/[a-z]/.test(e)&&/[A-Z]/.test(e),/\d/.test(e),/[^A-Za-z0-9]/.test(e)].filter(Boolean).length;return Math.min(t,4)},H=1500,U=e=>`/bau/frontendmentor/gamer-sign-up-form/assets/images/${e}`,W=[{name:`callsign`,label:`Callsign`,validate:F},{name:`email`,label:`Email`,validate:I},{name:`password`,label:`Password`,validate:L},{name:`confirm`,label:`Confirm`,validate:R},{name:`terms`,label:`Terms`,validate:z}];function G(e){let{bau:t,css:n}=e,{main:r,div:i,section:a,header:o,h1:s,h2:c,p:l,span:u,strong:d,img:f,form:p,fieldset:m,label:h,input:g,button:_,a:v,ul:y,li:b}=t.tags,x=n`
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
  `;function S(){let e={callsign:t.state(``),email:t.state(``),password:t.state(``),confirm:t.state(``),terms:t.state(!1)},n=Object.fromEntries(W.map(({name:e})=>[e,t.state(!1)])),S={password:t.state(!1),confirm:t.state(!1)},C=t.state(`idle`),w=t.state(``),T=()=>({callsign:e.callsign.val,email:e.email.val,password:e.password.val,confirm:e.confirm.val,terms:e.terms.val}),E=Object.fromEntries(W.map(({name:e,validate:t})=>[e,t])),D=e=>E[e](T()),O=e=>n[e].val?D(e):void 0,k=e=>(e==`terms`||n[e].val)&&!D(e),A=()=>W.filter(({name:e})=>k(e)).length,j=()=>F(T())?void 0:e.callsign.val.trim(),M=()=>V(e.password.val),N=e=>{w.val=``,setTimeout(()=>w.val=e,100)},P=e=>!window.matchMedia(`(prefers-reduced-motion: reduce)`).matches&&e.animate([0,-8,8,-6,6,-3,0].map(e=>({transform:`translateX(${e}px)`})),{duration:400,easing:`ease-out`}),I=()=>u({class:()=>[`ready`,(C.val==`success`||A()==W.length)&&`complete`]},()=>C.val==`success`?`Provisioned`:`${A()}/${W.length} ready`),L=e=>{if(C.val==`success`)return{tone:`locked`,text:`Locked`};if(k(e))return{tone:`ok`,text:`OK`};let t=O(e);return t?{tone:`fault`,text:t.code}:{tone:`pending`,text:e==`terms`?`Required`:`Pending`}},R=()=>a({class:`readout`,"aria-label":`Operator ID`},u({class:`readout-label`,"aria-hidden":`true`},`Operator ID`),I(),l({class:()=>[`operator`,!j()&&`unassigned`]},()=>j()??`Unassigned`),y({class:`rows`},W.map(({name:e,label:t})=>b(u(t),u({class:`leader`,"aria-hidden":`true`}),u({"data-tone":()=>L(e).tone},()=>L(e).text))))),z=e=>l({id:`${e}-error`,class:`error`},f({src:U(`icon-alert.svg`),alt:``,width:16,height:16}),O(e)?.message),G=({name:t,text:r,type:a,hint:o,...s})=>{let c=t==`password`,d=t==`password`||t==`confirm`?S[t]:void 0,p=()=>[O(t)?`${t}-error`:o?`${t}-hint`:``,c&&M()?`password-strength`:``].filter(Boolean).join(` `);return i({class:()=>[`field`,O(t)&&`invalid`],...c&&{"data-strength":()=>String(M())}},h({for:t},u({class:`prompt`,"aria-hidden":`true`},`>`),r),i({class:[`control`,d&&`revealable`]},g({id:t,name:t,type:()=>d?.val?`text`:a,required:!0,spellcheck:!1,"aria-invalid":()=>String(!!O(t)),"aria-describedby":p,oninput:n=>{e[t].val=n.target.value},onblur:e=>{e.target.value!=``&&(n[t].val=!0)},...s}),i({class:`adornments`},()=>k(t)?f({class:`valid`,src:U(`icon-tick-20.svg`),alt:``,width:20,height:20}):``,d?_({type:`button`,class:`reveal`,"aria-label":`Show ${r.toLowerCase()}`,"aria-controls":t,"aria-pressed":()=>String(d.val),onclick:()=>{d.val=!d.val}},()=>f({src:U(d.val?`icon-eye-off.svg`:`icon-eye.svg`),alt:``,width:20,height:20})):void 0)),c?i({class:`meter`,"aria-hidden":`true`},u(),u(),u(),u()):void 0,i({class:`messages`},()=>O(t)?z(t):o?l({id:`${t}-hint`},o):``,c?u({id:`password-strength`,class:`strength`},()=>M()?u(u({class:`visually-hidden`},`Strength: `),B[M()]):``):void 0))},K=()=>i({class:()=>[`terms`,O(`terms`)&&`invalid`]},i({class:`check`},g({id:`terms`,name:`terms`,type:`checkbox`,required:!0,"aria-invalid":()=>String(!!O(`terms`)),"aria-describedby":()=>O(`terms`)?`terms-error`:``,onchange:t=>{e.terms.val=t.target.checked,n.terms.val=!1}}),h({for:`terms`},`I accept the `,v({href:`#`},`Terms`),` and `,v({href:`#`},`Privacy Policy`),`.`)),i({class:`messages`},()=>O(`terms`)?z(`terms`):``)),ee=e=>{if(e.preventDefault(),C.val!=`idle`)return;let t=e.currentTarget;W.forEach(({name:e})=>n[e].val=!0);let r=W.filter(({name:e})=>D(e));r.length?(t.elements.namedItem(r[0].name).focus(),N(r.length==1?`1 field needs attention`:`${r.length} fields need attention`),P(J)):(S.password.val=!1,S.confirm.val=!1,C.val=`submitting`,N(`Transmitting`),setTimeout(()=>{C.val=`success`},H))},te=()=>p({novalidate:!0,onsubmit:ee,"aria-labelledby":`form-title`},o({class:`panel-header`},c({id:`form-title`},`New operator`),l(u({class:`long`},`All fields required`),u({class:`short`},`All required`))),m({disabled:()=>C.val!=`idle`},G({name:`callsign`,text:`Callsign`,type:`text`,placeholder:`e.g. Vortex_07`,hint:`3–20 characters: letters, numbers, _ or -`,autocomplete:`username`,autocapitalize:`none`}),G({name:`email`,text:`Email`,type:`email`,placeholder:`you@example.com`,autocomplete:`email`}),G({name:`password`,text:`Password`,type:`password`,hint:`At least 8 characters`,autocomplete:`new-password`}),G({name:`confirm`,text:`Confirm password`,type:`password`,autocomplete:`new-password`}),K()),_({type:`submit`,class:()=>[`button`,C.val==`submitting`&&`busy`],"aria-disabled":()=>String(C.val!=`idle`)},()=>C.val==`submitting`?u(`Transmitting`,u({class:`cursor`},`_`)):u(`Initialize account`)),l({class:`login`},`Already an operator? `,v({href:`#`},`Log in`))),q=()=>a({class:`success`,"aria-labelledby":`success-title`},f({src:U(`icon-hex-check.svg`),alt:``,width:78,height:72}),c({id:`success-title`,tabindex:`-1`,bauMounted:({element:e})=>e.focus()},u({class:`slashes`,"aria-hidden":`true`},`//`),` Handshake complete`),l(`Operator `,d(e.callsign.val.trim()),` provisioned. Your account is ready.`),v({class:`button`,href:`#`},`Continue to log in`)),J=i({class:()=>[`panel`,C.val==`success`&&`done`]},te(),()=>C.val==`success`?q():``);return r({class:x},i({class:`brand`},i({class:`brand-bar`},f({src:U(`logo.svg`),alt:`NEONCORE`,width:169,height:32}),I()),s(u({class:`slashes`,"aria-hidden":`true`},`//`),`Join the nexus`),l({class:`tagline`},`Initialize your NEONCORE identity`),R()),J,l({role:`status`,class:`visually-hidden`},w))}return{SignUp:S}}var{SignUp:K}=G(N());document.getElementById(`app`)?.replaceChildren(K());