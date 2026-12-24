(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=(r,i)=>{if(typeof r!=`object`||!r||e(r))return!1;let a=n(r);return(a===Object.prototype||a===null)&&typeof r[Symbol.toStringTag]!=`string`||!(i&&r instanceof i)&&t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({}),h=(e,t)=>r(e,t)&&!c(e);function g(t){let r=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_,Node:v}=r,y,b=new Set,x=[],S,C=e=>_.createElement(e),w=e=>r.requestAnimationFrame(e),T=t=>e(t)?t:[],E=(e,t,n)=>{let r=S;S=t;try{return e(n)}catch(e){return g({error:e}),n}finally{S=r}},D=0,O=!1,k=t=>{let{el:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.det=-1,!0):t.det!==-1&&(t.det??=D,t.det==D&&(O=!0))},A=new Set,j=!1,ee=()=>{j||(j=!0,w(()=>r.setTimeout(M)))},M=()=>{j=!1,D++,O=!1,b.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];k(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&b.delete(e)}),O&&(j=!0,r.setTimeout(M,100))},N=0,P=!1,F=(e,t)=>{if(!x.length&&(P?w(I):queueMicrotask(I)),x.push([e,t,++N]),e.listeners)for(let t of e.listeners)t.dirty=!0},I=()=>{for(let e=0,t=x.length;e<t;){let n;for(let r=e;r<t;r++){let e=x[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)q(e.computed,e);t=x.length}let e=x;x=[];let t=A;A=new Set,P=!0;let n=new Map;for(let[t,r,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(n.has(e)||n.set(e,{state:t,ops:[]}),n.get(e).ops.push(r)):n.set(e,0));let r=(e,t)=>{try{ie(e,t)}catch(e){g({error:e})}};for(let[e,i]of n){if(!i){r(e);continue}let{state:n,ops:a}=i;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?r(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?r(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(n.rawVal).length==e.el.children.length?r(e,[`setIndexes`,void 0,a,n.rawVal]):a.length==1&&f.includes(a[0][0])?r(e,a[0]):r(e,[`assign`,T(n.rawVal),t]))}P=!1,ee()},L=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),b.add(t),t.bindings.push(e))},R=(e,t)=>{for(let n of t)c(n)&&L(e,n)},z,te={g:{add:e=>L(z,e)}},ne=(e,t,n)=>{let r=S,i=z;S=te,z=e;try{return t(n)}catch(e){return g({error:e}),n}finally{S=r,z=i}},re=e=>{let t=S,n=z;S=te,z=e;try{return e.fn({element:e.el})}finally{S=t,z=n}};class B{constructor(e,t,n,r,i,a,o){this.op=N,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let ie=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:c,key:l,prp:u}=e;if(t)return oe(r,c,t);if(l!==void 0)return Y(r,l,u,i?re(e):a?a({element:r})(...n.map(o)):n.val,!0);let d=i?re(e):a?a({element:r,renderItem:c})(...n.map(o)):n.rawVal;if(d!==r){if(r.nodeType==3&&d!=null&&d!==!1&&typeof d!=`object`){r.data=d;return}let t=s(e.el=W(d)),n=s(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class V{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(t,n,r){let{s:i,d:o,p:s,t:u}=this;if(S?.g?.add(i),n===`_bauRaw`)return t;if(n===`_bauPath`)return s;let f=t[n],p=f?._bauPath;if(p?!s.length&&p[0]!==n:!c(f)&&a(f)){let e=l(f);t[n]=new Proxy(e,new V(i,o,[...s,n],u??e))}else if(e(t)&&d.includes(n)){let e=t[n];return(...r)=>{let a=e.apply(t,r);return F(i,[n,a,r,o,s]),a}}return Reflect.get(t,n,r)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),u=[...o,t],d=l(a);if(s&&l(d[u[0]])!==s){let e=d.findIndex?.(e=>l(e)===s);if(!(e>=0))return F(i),c;u[0]=``+e}let f=d;for(let e=0;e<u.length-1;e++)A.add(f=l(f[u[e]]));return F(i,[`setItem`,0,0,a,u]),c}}let ae=(e,t)=>new Proxy(t,new V(e,t)),oe=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let d=[],f=i,p=[],m=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&f.has(l(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(p[r]=-1,t(e,r,i)):(d[s]=!0,p[r]=s,n[s])});if(p.every(e=>e<0)){e.replaceChildren(...m);return}n.forEach((e,t)=>d[t]||e.remove());let h=u(p);for(let e=m.length-1,t=null;e>=0;t=m[e--])h[e]||s(m[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,l(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class H{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&a(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return S?.g?.add(this),this.computed&&this.dirty&&q(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?ae(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;S?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&F(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&F(this))}}H.prototype.__isState=!0;let U=(e,t)=>new H(e,t),W=t=>{if(t==null||t===!1){let e=C(`span`);return e.style.display=`none`,e}if(typeof t==`object`){if(t.nodeType)return t;if(e(t)){let e=[];return G(e,t),e}}return _.createTextNode(t)},G=(t,n)=>{for(let r of n)e(r)?G(t,r):t.push(W(r))},K=[],q=(e,t)=>{let n=K.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),K.push(n),t.dirty=!1},se=(e,t)=>{let n=U(void 0,t);return n.computed=e,q(e,n),n},J=(e,t)=>L(new B(e,void 0,void 0,void 0,t),t),ce=(t,n)=>{let r=n.rawVal,i=typeof r==`string`,a=i?_.createTextNode(r):W(r);J(a,n),i||!e(a)?t.appendChild(a):t.append(...a)},le=(t,n)=>{if(e(n))return ue(t,n,0);if(n==null)return;if(typeof n==`object`&&n.nodeType)return t.appendChild(n);if(c(n))return ce(t,n);if(!i(n))return t.appendChild(W(n));let r=_e(n);e(r)?t.append(...r):t.appendChild(r)},ue=(e,t,n)=>{for(let r=n;r<t.length;r++)le(e,t[r])},de=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??de(n(e),t)),fe=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,Y=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=fe(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},X=(e,t)=>c(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&i(e)?2:0),pe=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new B(e,t,r,void 0,n),L(a,n);else if(i==2)a=new B(e,t,r,n),s=ne(a,n,{element:e});else{if(i===y)return y(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(o)),a=new B(e,t,r,void 0,n.deps,n.renderProp),R(a,n.deps)}Y(e,t,r,s,!1)},Z=(e,t,n=1)=>w(()=>e.isConnected?t():n&&Z(e,t,n-1)),Q=new Map,$,me=(e,t)=>{$??=new r.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of Q)e.isConnected||(Q.delete(e),t({element:e}));Q.size||$.disconnect()}),Q.size||$.observe(e.ownerDocument,{childList:!0,subtree:!0}),Q.set(e,t)},he=(e,t)=>new r.MutationObserver(n=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),ge=(e=``)=>new Proxy({},{get:(t,r)=>r!=`then`&&(t[r]??=(()=>{let t=e?_.createElementNS(e,r):C(r),i=n(t),a=e||r.includes(`-`),o=Object.create(null);return function(){let n=arguments.length,s=arguments[0],c=n>0&&h(s,v),l=a?t.cloneNode(!1):C(r),u=!1,d=!1;if(c){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&p.includes(t)){t==`bauUpdate`?l[t]=n:d=!0;continue}if(n==null)continue;let{isProp:r,autofocus:a,htmlClass:c,event:f}=o[t]??={isProp:!!de(i,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(u||=a,typeof n==`string`){r?l[t]=n:c?l.className=n:l.setAttribute(t,n);continue}if(typeof n==`function`&&r&&f&&!n.isDerived&&!(`renderProp`in n)){l[t]=n;continue}let m=X(n,f);m?pe(l,t,n,r,m):r?l[t]=n:l.setAttribute(t,fe(n))}d&&s.bauChildMutated&&he(l,s.bauChildMutated)}let f=+!!c;if(n-f==1){let e=arguments[f];typeof e==`string`&&e||typeof e==`number`?l.textContent=e:le(l,e)}else n>f&&ue(l,arguments,f);return u&&l.autofocus&&l.focus&&Z(l,()=>l.focus()),d&&(s.bauCreated?.({element:l}),(s.bauMounted||s.bauUnmounted)&&Z(l,()=>{s.bauUnmounted&&me(l,s.bauUnmounted),s.bauMounted?.({element:l})})),l}})())}),_e=e=>{let t=new B(void 0,void 0,void 0,e);return t.el=W(ne(t,e,m))},ve=({deps:e,element:t,render:n,renderItem:r})=>{let i=W(n({element:t,renderItem:r})(...e.map(o))),a=new B(i,void 0,void 0,void 0,e,n,r);return R(a,e),i},ye={tags:ge(),tagsNS:ge,state:U,bind:ve,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t,i)=>{let a=W(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ve({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:se,stateSet:b};if(t?.templateFactory){let e=t.templateFactory({document:_,isState:c,subscribeChild:J,getPropKind:X,bindProp:pe,writeProp:Y});y=e.prepareProp,ye.template=e.template}return ye}var _=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},v=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},y=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function b(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=y(i,a),s=_(o);return!n.getElementById(s)&&v(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var x=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],S=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],C=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],w=e=>`var(--color-${e})`,T=()=>x.map(([e])=>`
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
  `}function M(e){let t=g(),n=b({target:window.document.getElementById(`bau-css`)});return ee(n),{bau:t,...n,tr:e=>e,window,...e}}var N=[{id:1,company:`Photosnap`,logo:`./assets/images/photosnap.svg`,new:!0,featured:!0,position:`Senior Frontend Developer`,role:`Frontend`,level:`Senior`,postedAt:`1d ago`,contract:`Full Time`,location:`USA Only`,languages:[`HTML`,`CSS`,`JavaScript`],tools:[]},{id:2,company:`Manage`,logo:`./assets/images/manage.svg`,new:!0,featured:!0,position:`Fullstack Developer`,role:`Fullstack`,level:`Midweight`,postedAt:`1d ago`,contract:`Part Time`,location:`Remote`,languages:[`Python`],tools:[`React`]},{id:3,company:`Account`,logo:`./assets/images/account.svg`,new:!0,featured:!1,position:`Junior Frontend Developer`,role:`Frontend`,level:`Junior`,postedAt:`2d ago`,contract:`Part Time`,location:`USA Only`,languages:[`JavaScript`],tools:[`React`,`Sass`]},{id:4,company:`MyHome`,logo:`./assets/images/myhome.svg`,new:!1,featured:!1,position:`Junior Frontend Developer`,role:`Frontend`,level:`Junior`,postedAt:`5d ago`,contract:`Contract`,location:`USA Only`,languages:[`CSS`,`JavaScript`],tools:[]},{id:5,company:`Loop Studios`,logo:`./assets/images/loop-studios.svg`,new:!1,featured:!1,position:`Software Engineer`,role:`FullStack`,level:`Midweight`,postedAt:`1w ago`,contract:`Full Time`,location:`Worldwide`,languages:[`JavaScript`],tools:[`Ruby`,`Sass`]},{id:6,company:`FaceIt`,logo:`./assets/images/faceit.svg`,new:!1,featured:!1,position:`Junior Backend Developer`,role:`Backend`,level:`Junior`,postedAt:`2w ago`,contract:`Full Time`,location:`UK Only`,languages:[`Ruby`],tools:[`RoR`]},{id:7,company:`Shortly`,logo:`./assets/images/shortly.svg`,new:!1,featured:!1,position:`Junior Developer`,role:`Frontend`,level:`Junior`,postedAt:`2w ago`,contract:`Full Time`,location:`Worldwide`,languages:[`HTML`,`JavaScript`],tools:[`Sass`]},{id:8,company:`Insure`,logo:`./assets/images/insure.svg`,new:!1,featured:!1,position:`Junior Frontend Developer`,role:`Frontend`,level:`Junior`,postedAt:`2w ago`,contract:`Full Time`,location:`USA Only`,languages:[`JavaScript`],tools:[`Vue`,`Sass`]},{id:9,company:`Eyecam Co.`,logo:`./assets/images/eyecam-co.svg`,new:!1,featured:!1,position:`Full Stack Engineer`,role:`Fullstack`,level:`Midweight`,postedAt:`3w ago`,contract:`Full Time`,location:`Worldwide`,languages:[`JavaScript`,`Python`],tools:[`Django`]},{id:10,company:`The Air Filter Company`,logo:`./assets/images/the-air-filter-company.svg`,new:!1,featured:!1,position:`Front-end Dev`,role:`Frontend`,level:`Junior`,postedAt:`1mo ago`,contract:`Part Time`,location:`Worldwide`,languages:[`JavaScript`],tools:[`React`,`Sass`]}];function P(e){let{bau:t,css:n}=e,{form:r,ul:i,li:a,img:o,strong:s,span:c,p:l,div:u,section:d,button:f}=t.tags,p=n`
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
  `,m=t.state([]),h=t.derive(()=>m.val.length>0),g=e=>()=>{m.val.findIndex(t=>t===e)==-1&&m.val.push(e)},_=()=>m.val=[],v=e=>()=>{let t=m.val.findIndex(t=>t===e);t>=0&&m.val.splice(t,1)},y=t.state(N),b=t.derive(()=>m.val.length>0?y.val.filter(e=>m.val.every(t=>[...e.tools,...e.languages].includes(t))):y.val),x=()=>f({class:n`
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
              `},[e.postedAt,e.contract,e.location].join(` • `))),C(e)));return{JobListing:()=>r({class:p},S(),t.loop(b,i({class:`job-list`}),E))}}function F(e){let{bau:t,css:n}=e,{header:r}=t.tags,i=n`
    height: 156px;
    background: url("./assets/images/bg-header-desktop.svg");
    background-color: var(--color-primary);
  `;function a(){return r({class:i})}return{Header:a}}var{App:I}=(e=>{let{bau:t}=e,{main:n,div:r}=t.tags,{Header:i}=F(e),{JobListing:a}=P(e);function o(){return r(i(),n(a()))}return{App:o}})(M());document.getElementById(`app`)?.replaceChildren(I());