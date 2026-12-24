var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=Array.isArray,u=e=>Object.prototype.toString.call(e).slice(8,-1),d=Object.getPrototypeOf,f=(e,t)=>{if(typeof e!=`object`||!e||l(e))return!1;let n=d(e);return(n===Object.prototype||n===null)&&typeof e[Symbol.toStringTag]!=`string`||!(t&&e instanceof t)&&u(e)==`Object`},p=e=>typeof e==`function`&&(d(e)===Function.prototype||u(e)==`Function`),m=e=>l(e)||f(e),h=e=>_(e)?e.rawVal:e,g=e=>l(e)?e:[e],_=e=>e?.__isState,v=e=>e?._bauRaw??e,y=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},b=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],x=b.slice(0,5),S=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],C=Object.freeze({}),w=(e,t)=>f(e,t)&&!_(e);function T(e){let t=e?.window??window,n=e?.onError??(({error:e})=>console.error(e)),{document:r,Node:i}=t,a,o=new Set,s=[],c,u=e=>r.createElement(e),f=e=>t.requestAnimationFrame(e),T=e=>l(e)?e:[],E=(e,t,r)=>{let i=c;c=t;try{return e(r)}catch(e){return n({error:e}),r}finally{c=i}},D=0,O=!1,k=e=>{let{el:t}=e;return(l(t)?t[0]:t)?.isConnected?(e.det=-1,!0):e.det!==-1&&(e.det??=D,e.det==D&&(O=!0))},A=new Set,j=!1,M=()=>{j||(j=!0,f(()=>t.setTimeout(N)))},N=()=>{j=!1,D++,O=!1,o.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];k(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&o.delete(e)}),O&&(j=!0,t.setTimeout(N,100))},P=0,F=!1,I=(e,t)=>{if(!s.length&&(F?f(L):queueMicrotask(L)),s.push([e,t,++P]),e.listeners)for(let t of e.listeners)t.dirty=!0},L=()=>{for(let e=0,t=s.length;e<t;){let n;for(let r=e;r<t;r++){let e=s[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)X(e.computed,e);t=s.length}let e=s;s=[];let t=A;A=new Set,F=!0;let r=new Map;for(let[t,n,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(r.has(e)||r.set(e,{state:t,ops:[]}),r.get(e).ops.push(n)):r.set(e,0));let i=(e,t)=>{try{W(e,t)}catch(e){n({error:e})}};for(let[e,n]of r){if(!n){i(e);continue}let{state:r,ops:a}=n;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?i(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?i(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(r.rawVal).length==e.el.children.length?i(e,[`setIndexes`,void 0,a,r.rawVal]):a.length==1&&x.includes(a[0][0])?i(e,a[0]):i(e,[`assign`,T(r.rawVal),t]))}F=!1,M()},R=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),o.add(t),t.bindings.push(e))},z=(e,t)=>{for(let n of t)_(n)&&R(e,n)},B,ee={g:{add:e=>R(B,e)}},V=(e,t,r)=>{let i=c,a=B;c=ee,B=e;try{return t(r)}catch(e){return n({error:e}),r}finally{c=i,B=a}},H=e=>{let t=c,n=B;c=ee,B=e;try{return e.fn({element:e.el})}finally{c=t,B=n}};class U{constructor(e,t,n,r,i,a,o){this.op=P,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let W=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:o,key:s,prp:c}=e;if(t)return te(r,o,t);if(s!==void 0)return Z(r,s,c,i?H(e):a?a({element:r})(...n.map(h)):n.val,!0);let l=i?H(e):a?a({element:r,renderItem:o})(...n.map(h)):n.rawVal;if(l!==r){if(r.nodeType==3&&l!=null&&l!==!1&&typeof l!=`object`){r.data=l;return}let t=g(e.el=Y(l)),n=g(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class G{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(e,t,n){let{s:r,d:i,p:a,t:o}=this;if(c?.g?.add(r),t===`_bauRaw`)return e;if(t===`_bauPath`)return a;let s=e[t],u=s?._bauPath;if(u?!a.length&&u[0]!==t:!_(s)&&m(s)){let n=v(s);e[t]=new Proxy(n,new G(r,i,[...a,t],o??n))}else if(l(e)&&b.includes(t)){let n=e[t];return(...o)=>{let s=n.apply(e,o);return I(r,[t,s,o,i,a]),s}}return Reflect.get(e,t,n)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),l=[...o,t],u=v(a);if(s&&v(u[l[0]])!==s){let e=u.findIndex?.(e=>v(e)===s);if(!(e>=0))return I(i),c;l[0]=``+e}let d=u;for(let e=0;e<l.length-1;e++)A.add(d=v(d[l[e]]));return I(i,[`setItem`,0,0,a,l]),c}}let K=(e,t)=>new Proxy(t,new G(e,t)),te=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let l=[],u=i,d=[],f=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&u.has(v(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(d[r]=-1,t(e,r,i)):(l[s]=!0,d[r]=s,n[s])});if(d.every(e=>e<0)){e.replaceChildren(...f);return}n.forEach((e,t)=>l[t]||e.remove());let p=y(d);for(let e=f.length-1,t=null;e>=0;t=f[e--])p[e]||s(f[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,v(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class q{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&m(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return c?.g?.add(this),this.computed&&this.dirty&&X(this.computed,this),this.valProxy===void 0?this.valProxy=m(this.rawVal)?K(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;c?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,m(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&I(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&I(this))}}q.prototype.__isState=!0;let J=(e,t)=>new q(e,t),Y=e=>{if(e==null||e===!1){let e=u(`span`);return e.style.display=`none`,e}if(typeof e==`object`){if(e.nodeType)return e;if(l(e)){let t=[];return ne(t,e),t}}return r.createTextNode(e)},ne=(e,t)=>{for(let n of t)l(n)?ne(e,n):e.push(Y(n))},re=[],X=(e,t)=>{let n=re.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),re.push(n),t.dirty=!1},ie=(e,t)=>{let n=J(void 0,t);return n.computed=e,X(e,n),n},ae=(e,t)=>R(new U(e,void 0,void 0,void 0,t),t),oe=(e,t)=>{let n=t.rawVal,i=typeof n==`string`,a=i?r.createTextNode(n):Y(n);ae(a,t),i||!l(a)?e.appendChild(a):e.append(...a)},se=(e,t)=>{if(l(t))return ce(e,t,0);if(t==null)return;if(typeof t==`object`&&t.nodeType)return e.appendChild(t);if(_(t))return oe(e,t);if(!p(t))return e.appendChild(Y(t));let n=_e(t);l(n)?e.append(...n):e.appendChild(n)},ce=(e,t,n)=>{for(let r=n;r<t.length;r++)se(e,t[r])},le=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??le(d(e),t)),ue=e=>l(e)?e.flat(1/0).filter(e=>e).join(` `):e,Z=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=ue(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},de=(e,t)=>_(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&p(e)?2:0),fe=(e,t,n,r,i)=>{let o,s;if(i==1)s=n.rawVal,o=new U(e,t,r,void 0,n),R(o,n);else if(i==2)o=new U(e,t,r,n),s=V(o,n,{element:e});else{if(i===a)return a(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(h)),o=new U(e,t,r,void 0,n.deps,n.renderProp),z(o,n.deps)}Z(e,t,r,s,!1)},Q=(e,t,n=1)=>f(()=>e.isConnected?t():n&&Q(e,t,n-1)),$=new Map,pe,me=(e,n)=>{pe??=new t.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of $)e.isConnected||($.delete(e),t({element:e}));$.size||pe.disconnect()}),$.size||pe.observe(e.ownerDocument,{childList:!0,subtree:!0}),$.set(e,n)},he=(e,n)=>new t.MutationObserver(t=>t.forEach(t=>n({record:t,element:e}))).observe(e,{childList:!0}),ge=(e=``)=>new Proxy({},{get:(t,n)=>n!=`then`&&(t[n]??=(()=>{let t=e?r.createElementNS(e,n):u(n),a=d(t),o=e||n.includes(`-`),s=Object.create(null);return function(){let r=arguments.length,c=arguments[0],l=r>0&&w(c,i),d=o?t.cloneNode(!1):u(n),f=!1,p=!1;if(l){for(let t in c){if(!Object.hasOwn(c,t))continue;let n=c[t];if(t[0]==`b`&&S.includes(t)){t==`bauUpdate`?d[t]=n:p=!0;continue}if(n==null)continue;let{isProp:r,autofocus:i,htmlClass:o,event:l}=s[t]??={isProp:!!le(a,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(f||=i,typeof n==`string`){r?d[t]=n:o?d.className=n:d.setAttribute(t,n);continue}if(typeof n==`function`&&r&&l&&!n.isDerived&&!(`renderProp`in n)){d[t]=n;continue}let u=de(n,l);u?fe(d,t,n,r,u):r?d[t]=n:d.setAttribute(t,ue(n))}p&&c.bauChildMutated&&he(d,c.bauChildMutated)}let m=+!!l;if(r-m==1){let e=arguments[m];typeof e==`string`&&e||typeof e==`number`?d.textContent=e:se(d,e)}else r>m&&ce(d,arguments,m);return f&&d.autofocus&&d.focus&&Q(d,()=>d.focus()),p&&(c.bauCreated?.({element:d}),(c.bauMounted||c.bauUnmounted)&&Q(d,()=>{c.bauUnmounted&&me(d,c.bauUnmounted),c.bauMounted?.({element:d})})),d}})())}),_e=e=>{let t=new U(void 0,void 0,void 0,e);return t.el=Y(V(t,e,C))},ve=({deps:e,element:t,render:n,renderItem:r})=>{let i=Y(n({element:t,renderItem:r})(...e.map(h))),a=new U(i,void 0,void 0,void 0,e,n,r);return z(a,e),i},ye={tags:ge(),tagsNS:ge,state:J,bind:ve,loop:(e,t,n,{key:r=v}={})=>{let i=(e,t,i)=>{let a=Y(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ve({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:ie,stateSet:o};if(e?.templateFactory){let t=e.templateFactory({document:r,isState:_,subscribeChild:ae,getPropKind:de,bindProp:fe,writeProp:Z});a=t.prepareProp,ye.template=t.template}return ye}var E=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},D=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},O=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function k(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=O(i,a),s=E(o);return!n.getElementById(s)&&D(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var A=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],j=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],M=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],N=e=>`var(--color-${e})`,P=()=>A.map(([e])=>`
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
  background-color: ${N(e)};
}
`).join(`
`),F=e=>e.map(([e])=>`
.${e} {
  --accent: var(--color-${e});
  --accent-text: var(--color-${e}-text);
  /* The edge of a field: gray for neutral, else the color */
  --accent-border: ${e==`neutral`?`var(--color-border)`:`var(--color-${e}-text)`};
  --accent-light: var(--color-${e}-light);
  --accent-lightest: var(--color-${e}-lightest);
}
`).join(`
`),I=()=>A.flatMap(([e])=>[`--color-${e}-s: var(--color-${e}-dark-s);`,`--color-${e}-text: hsl(var(--color-${e}-h), var(--color-${e}-s), 70%);`]).join(`
`),L=e=>100-e*10,R=()=>Array(10).fill(``).map((e,t)=>`--color-gray-${t*100}: hsl(240, 5%, ${L(t)}%);`).join(`
`),z=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),B=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...j.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...M.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function ee({createGlobalStyles:e},{colorPalette:t=A}={}){e`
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
      ${t.map(([e,t])=>B([e,t])).join(`
`)}
      ${R()}
      ${z({})}
      ${P()}
      ${F(t)}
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
      ${I()}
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
      --brightness-hover-reverse: 70% ${z({dark:!0})};
    }
  `}function V(e){let t=T(),n=k({target:window.document.getElementById(`bau-css`)});return ee(n),{bau:t,...n,tr:e=>e,window,...e}}var H=o(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs=i()})(n,(function(){var e=1e3,t=6e4,n=36e5,r=`millisecond`,i=`second`,a=`minute`,o=`hour`,s=`day`,c=`week`,l=`month`,u=`quarter`,d=`year`,f=`date`,p=`Invalid Date`,m=/^(\d{4})[-/]?(\d{1,2})?[-/]?(\d{0,2})[Tt\s]*(\d{1,2})?:?(\d{1,2})?:?(\d{1,2})?[.:]?(\d+)?$/,h=/\[([^\]]+)]|Y{1,4}|M{1,4}|D{1,2}|d{1,4}|H{1,2}|h{1,2}|a|A|m{1,2}|s{1,2}|Z{1,2}|SSS/g,g={name:`en`,weekdays:`Sunday_Monday_Tuesday_Wednesday_Thursday_Friday_Saturday`.split(`_`),months:`January_February_March_April_May_June_July_August_September_October_November_December`.split(`_`),ordinal:function(e){var t=[`th`,`st`,`nd`,`rd`],n=e%100;return`[`+e+(t[(n-20)%10]||t[n]||t[0])+`]`}},_=function(e,t,n){var r=String(e);return!r||r.length>=t?e:``+Array(t+1-r.length).join(n)+e},v={s:_,z:function(e){var t=-e.utcOffset(),n=Math.abs(t),r=Math.floor(n/60),i=n%60;return(t<=0?`+`:`-`)+_(r,2,`0`)+`:`+_(i,2,`0`)},m:function e(t,n){if(t.date()<n.date())return-e(n,t);var r=12*(n.year()-t.year())+(n.month()-t.month()),i=t.clone().add(r,l),a=n-i<0,o=t.clone().add(r+(a?-1:1),l);return+(-(r+(n-i)/(a?i-o:o-i))||0)},a:function(e){return e<0?Math.ceil(e)||0:Math.floor(e)},p:function(e){return{M:l,y:d,w:c,d:s,D:f,h:o,m:a,s:i,ms:r,Q:u}[e]||String(e||``).toLowerCase().replace(/s$/,``)},u:function(e){return e===void 0}},y=`en`,b={};b[y]=g;var x=`$isDayjsObject`,S=function(e){return e instanceof E||!(!e||!e[x])},C=function e(t,n,r){var i;if(!t)return y;if(typeof t==`string`){var a=t.toLowerCase();b[a]&&(i=a),n&&(b[a]=n,i=a);var o=t.split(`-`);if(!i&&o.length>1)return e(o[0])}else{var s=t.name;b[s]=t,i=s}return!r&&i&&(y=i),i||!r&&y},w=function(e,t){if(S(e))return e.clone();var n=typeof t==`object`?t:{};return n.date=e,n.args=arguments,new E(n)},T=v;T.l=C,T.i=S,T.w=function(e,t){return w(e,{locale:t.$L,utc:t.$u,x:t.$x,$offset:t.$offset})};var E=function(){function g(e){this.$L=C(e.locale,null,!0),this.parse(e),this.$x=this.$x||e.x||{},this[x]=!0}var _=g.prototype;return _.parse=function(e){this.$d=function(e){var t=e.date,n=e.utc;if(t===null)return new Date(NaN);if(T.u(t))return new Date;if(t instanceof Date)return new Date(t);if(typeof t==`string`&&!/Z$/i.test(t)){var r=t.match(m);if(r){var i=r[2]-1||0,a=(r[7]||`0`).substring(0,3);return n?new Date(Date.UTC(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,a)):new Date(r[1],i,r[3]||1,r[4]||0,r[5]||0,r[6]||0,a)}}return new Date(t)}(e),this.init()},_.init=function(){var e=this.$d;this.$y=e.getFullYear(),this.$M=e.getMonth(),this.$D=e.getDate(),this.$W=e.getDay(),this.$H=e.getHours(),this.$m=e.getMinutes(),this.$s=e.getSeconds(),this.$ms=e.getMilliseconds()},_.$utils=function(){return T},_.isValid=function(){return this.$d.toString()!==p},_.isSame=function(e,t){var n=w(e);return this.startOf(t)<=n&&n<=this.endOf(t)},_.isAfter=function(e,t){return w(e)<this.startOf(t)},_.isBefore=function(e,t){return this.endOf(t)<w(e)},_.$g=function(e,t,n){return T.u(e)?this[t]:this.set(n,e)},_.unix=function(){return Math.floor(this.valueOf()/1e3)},_.valueOf=function(){return this.$d.getTime()},_.startOf=function(e,t){var n=this,r=!!T.u(t)||t,u=T.p(e),p=function(e,t){var i=T.w(n.$u?Date.UTC(n.$y,t,e):new Date(n.$y,t,e),n);return r?i:i.endOf(s)},m=function(e,t){return T.w(n.toDate()[e].apply(n.toDate(`s`),(r?[0,0,0,0]:[23,59,59,999]).slice(t)),n)},h=this.$W,g=this.$M,_=this.$D,v=`set`+(this.$u?`UTC`:``);switch(u){case d:return r?p(1,0):p(31,11);case l:return r?p(1,g):p(0,g+1);case c:var y=this.$locale().weekStart||0,b=(h<y?h+7:h)-y;return p(r?_-b:_+(6-b),g);case s:case f:return m(v+`Hours`,0);case o:return m(v+`Minutes`,1);case a:return m(v+`Seconds`,2);case i:return m(v+`Milliseconds`,3);default:return this.clone()}},_.endOf=function(e){return this.startOf(e,!1)},_.$set=function(e,t){var n,c=T.p(e),u=`set`+(this.$u?`UTC`:``),p=(n={},n[s]=u+`Date`,n[f]=u+`Date`,n[l]=u+`Month`,n[d]=u+`FullYear`,n[o]=u+`Hours`,n[a]=u+`Minutes`,n[i]=u+`Seconds`,n[r]=u+`Milliseconds`,n)[c],m=c===s?this.$D+(t-this.$W):t;if(c===l||c===d){var h=this.clone().set(f,1);h.$d[p](m),h.init(),this.$d=h.set(f,Math.min(this.$D,h.daysInMonth())).$d}else p&&this.$d[p](m);return this.init(),this},_.set=function(e,t){return this.clone().$set(e,t)},_.get=function(e){return this[T.p(e)]()},_.add=function(r,u){var f,p=this;r=Number(r);var m=T.p(u),h=function(e){var t=w(p);return T.w(t.date(t.date()+Math.round(e*r)),p)};if(m===l)return this.set(l,this.$M+r);if(m===d)return this.set(d,this.$y+r);if(m===s)return h(1);if(m===c)return h(7);var g=(f={},f[a]=t,f[o]=n,f[i]=e,f)[m]||1,_=this.$d.getTime()+r*g;return T.w(_,this)},_.subtract=function(e,t){return this.add(-1*e,t)},_.format=function(e){var t=this,n=this.$locale();if(!this.isValid())return n.invalidDate||p;var r=e||`YYYY-MM-DDTHH:mm:ssZ`,i=T.z(this),a=this.$H,o=this.$m,s=this.$M,c=n.weekdays,l=n.months,u=n.meridiem,d=function(e,n,i,a){return e&&(e[n]||e(t,r))||i[n].slice(0,a)},f=function(e){return T.s(a%12||12,e,`0`)},m=u||function(e,t,n){var r=e<12?`AM`:`PM`;return n?r.toLowerCase():r};return r.replace(h,(function(e,r){return r||function(e){switch(e){case`YY`:return String(t.$y).slice(-2);case`YYYY`:return T.s(t.$y,4,`0`);case`M`:return s+1;case`MM`:return T.s(s+1,2,`0`);case`MMM`:return d(n.monthsShort,s,l,3);case`MMMM`:return d(l,s);case`D`:return t.$D;case`DD`:return T.s(t.$D,2,`0`);case`d`:return String(t.$W);case`dd`:return d(n.weekdaysMin,t.$W,c,2);case`ddd`:return d(n.weekdaysShort,t.$W,c,3);case`dddd`:return c[t.$W];case`H`:return String(a);case`HH`:return T.s(a,2,`0`);case`h`:return f(1);case`hh`:return f(2);case`a`:return m(a,o,!0);case`A`:return m(a,o,!1);case`m`:return String(o);case`mm`:return T.s(o,2,`0`);case`s`:return String(t.$s);case`ss`:return T.s(t.$s,2,`0`);case`SSS`:return T.s(t.$ms,3,`0`);case`Z`:return i}return null}(e)||i.replace(`:`,``)}))},_.utcOffset=function(){return 15*-Math.round(this.$d.getTimezoneOffset()/15)},_.diff=function(r,f,p){var m,h=this,g=T.p(f),_=w(r),v=(_.utcOffset()-this.utcOffset())*t,y=this-_,b=function(){return T.m(h,_)};switch(g){case d:m=b()/12;break;case l:m=b();break;case u:m=b()/3;break;case c:m=(y-v)/6048e5;break;case s:m=(y-v)/864e5;break;case o:m=y/n;break;case a:m=y/t;break;case i:m=y/e;break;default:m=y}return p?m:T.a(m)},_.daysInMonth=function(){return this.endOf(l).$D},_.$locale=function(){return b[this.$L]},_.locale=function(e,t){if(!e)return this.$L;var n=this.clone(),r=C(e,t,!0);return r&&(n.$L=r),n},_.clone=function(){return T.w(this.$d,this)},_.toDate=function(){return new Date(this.valueOf())},_.toJSON=function(){return this.isValid()?this.toISOString():null},_.toISOString=function(){return this.$d.toISOString()},_.toString=function(){return this.$d.toUTCString()},g}(),D=E.prototype;return w.prototype=D,[[`$ms`,r],[`$s`,i],[`$m`,a],[`$H`,o],[`$W`,s],[`$M`,l],[`$y`,d],[`$D`,f]].forEach((function(e){D[e[1]]=function(t){return this.$g(t,e[0],e[1])}})),w.extend=function(e,t){return e.$i||=(e(t,E,w),!0),w},w.locale=C,w.isDayjs=S,w.unix=function(e){return w(1e3*e)},w.en=b[y],w.Ls=b,w.p={},w}))})),U=o(((e,t,n)=>{var r;(function(n,i){typeof e==`object`&&t!==void 0?t.exports=i():typeof r==`function`&&r.amd?r(i):(n=typeof globalThis<`u`?globalThis:n||self).dayjs_plugin_relativeTime=i()})(n,(function(){return function(e,t,n){e||={};var r=t.prototype,i={future:`in %s`,past:`%s ago`,s:`a few seconds`,m:`a minute`,mm:`%d minutes`,h:`an hour`,hh:`%d hours`,d:`a day`,dd:`%d days`,M:`a month`,MM:`%d months`,y:`a year`,yy:`%d years`};function a(e,t,n,i){return r.fromToBase(e,t,n,i)}n.en.relativeTime=i,r.fromToBase=function(t,r,a,o,s){for(var c,l,u,d=a.$locale().relativeTime||i,f=e.thresholds||[{l:`s`,r:44,d:`second`},{l:`m`,r:89},{l:`mm`,r:44,d:`minute`},{l:`h`,r:89},{l:`hh`,r:21,d:`hour`},{l:`d`,r:35},{l:`dd`,r:25,d:`day`},{l:`M`,r:45},{l:`MM`,r:10,d:`month`},{l:`y`,r:17},{l:`yy`,d:`year`}],p=f.length,m=0;m<p;m+=1){var h=f[m];h.d&&(c=o?n(t).diff(a,h.d,!0):a.diff(t,h.d,!0));var g=(e.rounding||Math.round)(Math.abs(c));if(u=c>0,g<=h.r||!h.r){g<=1&&m>0&&(h=f[m-1]);var _=d[h.l];s&&(g=s(``+g)),l=typeof _==`string`?_.replace(`%d`,g):_(g,r,h.l,u);break}}if(r)return l;var v=u?d.future:d.past;return typeof v==`function`?v(l):v.replace(`%s`,l)},r.to=function(e,t){return a(e,t,this,!0)},r.from=function(e,t){return a(e,t,this)};var o=function(e){return e.$u?n.utc():n()};r.toNow=function(e){return this.to(o(this),e)},r.fromNow=function(e){return this.from(o(this),e)}}}))})),W=c(H(),1),G=c(U(),1),K={currentUser:{image:{png:`./assets/images/avatars/image-juliusomo.png`,webp:`./assets/images/avatars/image-juliusomo.webp`},username:`juliusomo`},comments:[{id:1,content:`Impressive! Though it seems the drag feature could be improved. But overall it looks incredible. You've nailed the design and the responsiveness at various breakpoints works really well.`,createdAt:`1 month ago`,score:12,user:{image:{png:`./assets/images/avatars/image-amyrobson.png`,webp:`./assets/images/avatars/image-amyrobson.webp`},username:`amyrobson`},replies:[]},{id:2,content:`Woah, your project looks awesome! How long have you been coding for? I'm still new, but think I want to dive into React as well soon. Perhaps you can give me an insight on where I can learn React? Thanks!`,createdAt:`2 weeks ago`,score:5,user:{image:{png:`./assets/images/avatars/image-maxblagun.png`,webp:`./assets/images/avatars/image-maxblagun.webp`},username:`maxblagun`},replies:[{id:3,content:`If you're still new, I'd recommend focusing on the fundamentals of HTML, CSS, and JS before considering React. It's very tempting to jump ahead but lay a solid foundation first.`,createdAt:`1 week ago`,score:4,replyingTo:`maxblagun`,user:{image:{png:`./assets/images/avatars/image-ramsesmiron.png`,webp:`./assets/images/avatars/image-ramsesmiron.webp`},username:`ramsesmiron`}},{id:4,content:`I couldn't agree more with this. Everything moves so fast and it always seems like everyone knows the newest library/framework. But the fundamentals are what stay constant.`,createdAt:`2 days ago`,score:2,replyingTo:`ramsesmiron`,user:{image:{png:`./assets/images/avatars/image-juliusomo.png`,webp:`./assets/images/avatars/image-juliusomo.webp`},username:`juliusomo`}}]}]};W.default.extend(G.default);var te=e=>e instanceof Date?(0,W.default)(e).fromNow():e;function q(e){let{bau:t,css:n}=e,{form:r,ul:i,li:a,header:o,footer:s,img:c,figure:l,figcaption:u,span:d,p:f,div:p,button:m,time:h,textarea:g,dialog:_,a:v,h1:y}=t.tags,b=n`
    padding: 1rem;
    max-width: 750px;
    margin: auto;

    > ul.comments {
      margin: 0;
      > li {
        .comment {
          background-color: var(--White);
          border-radius: 0.5rem;
          margin-block: 1rem;
          padding: 1rem;
          display: grid;
          grid-template-areas: "likes header reply" "likes content content";
          grid-template-columns: min-content auto;
          @media (max-width: 600px) {
            grid-template-areas: "header header" "content content" "likes reply";
          }

          gap: 1rem;

          > header {
            grid-area: header;
            display: flex;
            align-items: center;
            justify-content: flex-start;
            gap: 1.2rem;
            & figure {
              display: inline-flex;
              align-items: center;
              gap: 1rem;
              & figcaption {
                font-weight: bold;
              }
            }
            .you-badge {
              background-color: var(--color-primary);
              color: var(--font-color-primary);
              padding-inline: 0.5rem;
              font-size: 0.85rem;
            }
            & time {
              color: var(--font-color-secondary);
            }
          }
          .content {
            grid-area: content;
          }
          .controls-button {
            grid-area: reply;
            display: flex;
            flex-wrap: wrap;
            justify-content: flex-end;
            > button {
              padding-inline: 0.5rem;
            }
          }
          > footer {
            display: flex;
            justify-content: space-between;
          }
        }
        .replies {
          border-left: 2px solid var(--Light-grayish-blue);
          padding-left: 2rem;
        }
        .reply {
          display: grid;
          gap: 1rem;
          background-color: var(--White);
          border-radius: 0.5rem;
          padding: 1rem;
          grid-template-areas: "avatar text send-button" ". text .";
          grid-template-columns: min-content auto min-content;
          @media (max-width: 600px) {
            grid-template-areas: "text text text" "avatar ... send-button";
            grid-template-rows: auto min-content;
          }

          & figure {
            grid-area: avatar;
          }
          .send-button-container {
            grid-area: send-button;
          }
          & footer {
            display: inline-flex;
            align-items: center;
            justify-content: space-between;
          }
        }
      }
    }
  `,x=({doVote:e})=>({score:t,vote:r})=>p({class:n`
            grid-area: likes;
          `},p({class:n`
              display: inline-flex;
              align-items: center;
              flex-direction: column;
              @media (max-width: 600px) {
                flex-direction: row;
                justify-content: flex-start;
              }
              border-radius: 0.5rem;
              gap: 0.5rem;
              background-color: var(--Very-light-gray);
              & button {
                background: transparent;
                color: var(--color-primary-lightest);
                font-size: 1.3rem;
                transition: all 0.3s;
                &:disabled {
                  cursor: not-allowed;
                }
                &:hover,
                &:disabled {
                  color: var(--Moderate-blue);
                }
              }
              & span {
                font-weight: 500;
                font-size: 1.2rem;
                color: var(--Moderate-blue);
              }
            `},m({type:`button`,onclick:e(`up`),disabled:r==`up`},`+`),d(t),m({type:`button`,onclick:e(`down`),disabled:r==`down`},`−`))),S=({onclick:e})=>p({class:`reply-button`},m({type:`button`,onclick:e},c({src:`./assets/images/icon-reply.svg`,alt:``}),`Reply`)),C=({onclick:e})=>m({type:`button`,onclick:e},c({src:`./assets/images/icon-edit.svg`,alt:``}),`Edit`),w=({onclick:e})=>m({class:`danger`,type:`button`,onclick:e},c({src:`./assets/images/icon-delete.svg`,alt:``}),`Delete`),T=({updateComment:e=()=>{},deleteComment:n=()=>{},depth:b=0}={})=>E=>{let O=t.state(!1),k=t.state(!1),A=t.state(E.replies??[]),j=t.state(E),M=({})=>e=>{e.preventDefault();let{content:t}=Object.fromEntries(new FormData(e.target)),n={id:`${new Date().getTime()}`,createdAt:new Date,score:0,user:K.currentUser,replyingTo:E.user.username,content:t};A.val.push(n),O.val=!1},N=e=>r({class:`reply`,onsubmit:M(e)},g({autofocus:!0,required:!0,name:`content`,rows:5,placeholder:`Insert a comment`}),l(c({src:K.currentUser.image.webp,alt:K.currentUser.username,width:36,height:36})),p({class:`send-button-container`},m({type:`submit`,class:`primary`},`SEND`))),P=({id:e})=>()=>{let t=A.val.findIndex(t=>t.id==e);t>=0&&A.val.splice(t,1),F.close()},F=_(r(o(y(`Delete comment`)),f(`Are you sure you want to delete this comment? This will remove the comment and can't be undone.`),s(m({type:`button`,class:[`neutral`,`solid`],onclick:()=>F.close()},`NO, CANCEL`),m({type:`button`,class:[`danger`,`solid`],onclick:n(E)},`YES, DELETE`)))),I=({})=>()=>{F.showModal()},L=({})=>()=>{k.val=!0},R=({id:e})=>t=>{t.preventDefault();let{content:n}=Object.fromEntries(new FormData(t.target)),r=A.val.findIndex(t=>t.id==e);r>=0&&(A.val[r].content=n)},z=e=>[e.replyingTo&&v({href:`/users/${e.replyingTo}`},`@${e.replyingTo}`),` `,e.content],B=t=>r({onsubmit:n=>{e(t)(n),k.val=!1}},g({name:`content`,rows:8,value:t.content,required:!0,autofocus:!0}),s(m({type:`submit`,class:[`solid`,`primary`]},`UPDATE`)));return a(p({class:`comment`},o(l(c({src:E.user.image.webp,height:36,width:36,alt:``}),u(E.user.username)),D(E)&&d({class:`you-badge`},`you`),h(te(E.createdAt))),f({class:`content`},()=>k.val?B(E):z(E)),()=>x({doVote:e=>()=>{j.val.vote=e,e==`up`?j.val.score++:j.val.score--}})(j.val),p({class:`controls-button`},D(E)?[w({onclick:I(E)}),()=>k.val?``:C({onclick:L(E)})]:S({onclick:()=>O.val=!O.val})),F),t.loop(A,i({class:`replies`}),T({updateComment:R,deleteComment:P,depth:b+1})),()=>O.val&&N(E))},E=e=>e.sort((e,t)=>t.score>e.score?1:-1),D=e=>e.user.username==K.currentUser.username,O=t.state(E(K.comments));return{InteractiveCommentsSection:()=>r({class:b},t.loop(O,i({class:`comments`}),T()))}}var{App:J}=(e=>{let{bau:t}=e,{main:n}=t.tags,{InteractiveCommentsSection:r}=q(e);function i(){return n(r())}return{App:i}})(V());document.getElementById(`app`)?.replaceChildren(J());