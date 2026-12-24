var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=({parents:e=[],routes:t})=>t.flatMap(t=>{let n=[...e,t];return[...t.action||t.redirect&&!t.children?[{chain:n,regex:u(n)}]:[],...t.children?l({parents:n,routes:t.children}):[]]}),u=e=>{let t=e.map(({path:e})=>e instanceof RegExp?e.source:e).filter(Boolean).map(e=>String.raw`\/${e}`).join(``);return RegExp(`^${t||String.raw`\/`}$`)},d=/^[\0-\x20]*[a-z][a-z\d+.-]*:/i,f=(e,t)=>{let{defaultPrevented:n,button:r,metaKey:i,ctrlKey:a,shiftKey:o,altKey:s}=e;if(n||r||i||a||o||s)return!1;let c=t.getAttribute(`href`),{target:l,origin:u,pathname:f,search:p,hash:m}=t,{location:h}=window;return!!c&&!d.test(c)&&(!l||l==`_self`)&&!t.hasAttribute(`download`)&&u==h.origin&&!(m&&f==h.pathname&&p==h.search)};function p({context:e,base:t=``,container:n,routes:r}){let{bau:i,window:a}=e,{document:o,history:s}=a,c,u=e=>{for(let{chain:t,regex:n}of c??[]){let r=e.match(n);if(r)return{chain:t,match:r}}},d=e=>{let t=u(e);if(!t)throw Error(`No route for ${e}`);return t},p=({chain:e,search:t})=>e.reduce((e,t)=>t.search?{...e,...t.search(e)}:e,Object.fromEntries(new URLSearchParams(t))),m=({chain:e,match:t},n)=>e.at(-1).action({match:t,search:n}),h=[],g={leave:new Set,show:new Set,error:new Set},_=(e,t)=>(g[e].add(t),()=>g[e].delete(t)),v=e=>{if(!g.error.size)throw e;for(let t of g.error)t({error:e,to:F.val})},y=e=>{let t=m(e,F.val.search),n=e.chain.filter(e=>e.layout),r=0;for(;h[r]&&h[r].route===n[r];)r++;let a=t.component(),o=[];for(let e=n.length-1;e>=r;e--){let t=i.state(a);a=n[e].layout({outlet:t}),o.unshift({route:n[e],outlet:t})}return{result:t,depth:r,child:a,created:o}},b=i.state();i.derive(()=>{let e=b.val?.();e&&(o.title=e)});let x=i.state(),S=new Map,C=e=>{for(let t of o.head.querySelectorAll(`meta[name]`))if(t.name==e)return t},w=(e,t)=>{let n=C(e);if(t==null)return n?.remove();n||(n=o.createElement(`meta`),n.name=e,o.head.append(n)),n.content=t},T=(e={})=>{for(let t in e)e[t]!=null&&!S.has(t)&&S.set(t,C(t)?.content??null);for(let[t,n]of S)w(t,e[t]??n)};i.derive(()=>T(x.val?.()));let E,D=e=>{let t=O,r=F.val;if(E){for(let e of g.leave)if(e({from:E,to:r}),t!=O)return}let i=[...z];z.clear();let a;try{a=y(e)}catch(e){for(let e of i)z.add(e);return v(e)}let{result:s,depth:c,child:l,created:u}=a;c?h[c-1].outlet.val=l:n.replaceChildren(l),h=[...h.slice(0,c),...u],b.val=s.title;let d=s.title?.();d&&(o.title=d),x.val=s.meta,T(s.meta?.());let f={from:E,to:r,route:s};E=r;for(let e of g.show)if(e(f),t!=O)return},O=0,k=({found:e,index:t,render:n})=>{for(;t<e.chain.length;t++){let{redirect:r}=e.chain[t],i;try{i=typeof r==`function`?r({match:e.match,search:F.val.search}):r}catch(e){return v(e)}if(i?.then){let r=t+1;return i.then(t=>n==O&&(t?H(t):k({found:e,index:r,render:n})),e=>n==O&&v(e))}if(i)return H(i)}D(e)},A=()=>{let e=++O,t=u(I);if(!t)return v(Error(`No route for ${I}`));k({found:t,index:0,render:e})},j=e=>e==t||e.startsWith(`${t}/`),M=e=>(j(e)?e.slice(t.length):e)||`/`,N=e=>e[0]==`/`?t+e:e,P=()=>{let{search:e,hash:t}=a.location,n=M(a.location.pathname),{_bauIndex:r,...i}=s.state??{};return{pathname:n,search:p({chain:u(n)?.chain??[],search:e}),hash:t,state:i}},F=i.state(P()),I=F.val.pathname,L=s.state?._bauIndex??0;s.replaceState({...s.state,_bauIndex:L},``);let R=()=>{F.val=P(),I!=F.val.pathname&&(I=F.val.pathname,A())},ee=({url:e,replace:t=!1,state:n={},resetScroll:r=!0})=>{let i=a.location.pathname;t||=new URL(e,a.location.href).href==a.location.href,t||L++,s[t?`replaceState`:`pushState`]({...n,_bauIndex:L},``,e),r&&a.location.pathname!=i&&a.scrollTo({top:0,left:0}),R()},z=new Set,B=()=>{for(let{when:e,confirm:t}of z)if(e())return t();return!0},te=({when:e,confirm:t=()=>a.confirm(`Leave this page? Your changes will be lost.`)})=>{let n={when:e,confirm:t};return z.add(n),()=>z.delete(n)};a.addEventListener(`beforeunload`,e=>{for(let{when:t}of z)if(t())return e.preventDefault()});let V=e=>{let t=new URL(e.url,a.location.href).pathname==a.location.pathname||B();t?.then?t.then(t=>t&&ee(e)):t&&ee(e)},H=e=>ee({url:N(e),replace:!0}),ne=(e,{search:t,...n}={})=>{let r=N(e);if(t){let e=typeof t==`function`?t(F.val.search):t,n=new URLSearchParams;for(let[t,r]of Object.entries(e))r==null||n.set(t,r);let i=String(n);r=`${r||a.location.pathname}${i&&`?`}${i}`}V({...n,url:r})},U;a.addEventListener(`popstate`,()=>{let e=s.state?._bauIndex;e??(e=L+1,s.replaceState({...s.state,_bauIndex:e},``));let t=L-e;if(L=e,U==`skip`)return U=void 0;let n=U==`pass`||M(a.location.pathname)==I||B();if(U=void 0,n===!0)return R();U=`skip`,s.go(t),n?.then?.(e=>{e&&(U=`pass`,s.go(-t))})}),o.addEventListener(`click`,e=>{let t=e.target.closest?.(`a`);t&&f(e,t)&&j(t.pathname)&&(e.preventDefault(),V({url:t.getAttribute(`href`)}))});let re=new WeakSet,ie=e=>{let t=e.target.closest?.(`a`);if(t?.origin==a.location.origin&&j(t.pathname))for(let e of u(M(t.pathname))?.chain??[])e.preload&&!re.has(e)&&(re.add(e),e.preload())};o.addEventListener(`pointerover`,ie),o.addEventListener(`focusin`,ie);let W={resolve:({pathname:e,search:t=``})=>{let n=d(e);return m(n,p({chain:n.chain,search:t}))},navigate:ne,location:F,block:te,refresh:()=>A(),on:_};return e.router=W,c=l({routes:r()}),F.val=P(),A(),W}var m=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],h=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],g=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],_=e=>`var(--color-${e})`,v=()=>m.map(([e])=>`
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
  background-color: ${_(e)};
}
`).join(`
`),y=e=>e.map(([e])=>`
.${e} {
  --accent: var(--color-${e});
  --accent-text: var(--color-${e}-text);
  /* The edge of a field: gray for neutral, else the color */
  --accent-border: ${e==`neutral`?`var(--color-border)`:`var(--color-${e}-text)`};
  --accent-light: var(--color-${e}-light);
  --accent-lightest: var(--color-${e}-lightest);
}
`).join(`
`),b=()=>m.flatMap(([e])=>[`--color-${e}-s: var(--color-${e}-dark-s);`,`--color-${e}-text: hsl(var(--color-${e}-h), var(--color-${e}-s), 70%);`]).join(`
`),x=e=>100-e*10,S=()=>Array(10).fill(``).map((e,t)=>`--color-gray-${t*100}: hsl(240, 5%, ${x(t)}%);`).join(`
`),C=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),w=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...h.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...g.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function T({createGlobalStyles:e},{colorPalette:t=m}={}){e`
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
      ${t.map(([e,t])=>w([e,t])).join(`
`)}
      ${S()}
      ${C({})}
      ${v()}
      ${y(t)}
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
      ${b()}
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
      --brightness-hover-reverse: 70% ${C({dark:!0})};
    }
  `}function E(){let e=document.getElementById(`loading`);e&&e.classList.add(`m-fadeOut`)}var D=Array.isArray,O=e=>Object.prototype.toString.call(e).slice(8,-1),k=Object.getPrototypeOf,A=(e,t)=>{if(typeof e!=`object`||!e||D(e))return!1;let n=k(e);return(n===Object.prototype||n===null)&&typeof e[Symbol.toStringTag]!=`string`||!(t&&e instanceof t)&&O(e)==`Object`},j=e=>typeof e==`function`&&(k(e)===Function.prototype||O(e)==`Function`),M=e=>D(e)||A(e),N=e=>F(e)?e.rawVal:e,P=e=>D(e)?e:[e],F=e=>e?.__isState,I=e=>e?._bauRaw??e,L=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},R=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],ee=R.slice(0,5),z=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],B=Object.freeze({}),te=(e,t)=>A(e,t)&&!F(e),V=e=>te(e[0])?[e[0],e.slice(1)]:[{},e];function H(e){let t=e?.window??window,n=e?.onError??(({error:e})=>console.error(e)),{document:r,Node:i}=t,a,o=new Set,s=[],c,l=e=>r.createElement(e),u=e=>t.requestAnimationFrame(e),d=e=>D(e)?e:[],f=(e,t,r)=>{let i=c;c=t;try{return e(r)}catch(e){return n({error:e}),r}finally{c=i}},p=0,m=!1,h=e=>{let{el:t}=e;return(D(t)?t[0]:t)?.isConnected?(e.det=-1,!0):e.det!==-1&&(e.det??=p,e.det==p&&(m=!0))},g=new Set,_=!1,v=()=>{_||(_=!0,u(()=>t.setTimeout(y)))},y=()=>{_=!1,p++,m=!1,o.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];h(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&o.delete(e)}),m&&(_=!0,t.setTimeout(y,100))},b=0,x=!1,S=(e,t)=>{if(!s.length&&(x?u(C):queueMicrotask(C)),s.push([e,t,++b]),e.listeners)for(let t of e.listeners)t.dirty=!0},C=()=>{for(let e=0,t=s.length;e<t;){let n;for(let r=e;r<t;r++){let e=s[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)K(e.computed,e);t=s.length}let e=s;s=[];let t=g;g=new Set,x=!0;let r=new Map;for(let[t,n,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(r.has(e)||r.set(e,{state:t,ops:[]}),r.get(e).ops.push(n)):r.set(e,0));let i=(e,t)=>{try{ne(e,t)}catch(e){n({error:e})}};for(let[e,n]of r){if(!n){i(e);continue}let{state:r,ops:a}=n;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?i(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?i(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&d(r.rawVal).length==e.el.children.length?i(e,[`setIndexes`,void 0,a,r.rawVal]):a.length==1&&ee.includes(a[0][0])?i(e,a[0]):i(e,[`assign`,d(r.rawVal),t]))}x=!1,v()},w=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),o.add(t),t.bindings.push(e))},T=(e,t)=>{for(let n of t)F(n)&&w(e,n)},E,O={g:{add:e=>w(E,e)}},A=(e,t,r)=>{let i=c,a=E;c=O,E=e;try{return t(r)}catch(e){return n({error:e}),r}finally{c=i,E=a}},V=e=>{let t=c,n=E;c=O,E=e;try{return e.fn({element:e.el})}finally{c=t,E=n}};class H{constructor(e,t,n,r,i,a,o){this.op=b,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let ne=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:o,key:s,prp:c}=e;if(t)return ie(r,o,t);if(s!==void 0)return fe(r,s,c,i?V(e):a?a({element:r})(...n.map(N)):n.val,!0);let l=i?V(e):a?a({element:r,renderItem:o})(...n.map(N)):n.rawVal;if(l!==r){if(r.nodeType==3&&l!=null&&l!==!1&&typeof l!=`object`){r.data=l;return}let t=P(e.el=G(l)),n=P(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class U{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(e,t,n){let{s:r,d:i,p:a,t:o}=this;if(c?.g?.add(r),t===`_bauRaw`)return e;if(t===`_bauPath`)return a;let s=e[t],l=s?._bauPath;if(l?!a.length&&l[0]!==t:!F(s)&&M(s)){let n=I(s);e[t]=new Proxy(n,new U(r,i,[...a,t],o??n))}else if(D(e)&&R.includes(t)){let n=e[t];return(...o)=>{let s=n.apply(e,o);return S(r,[t,s,o,i,a]),s}}return Reflect.get(e,t,n)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),l=[...o,t],u=I(a);if(s&&I(u[l[0]])!==s){let e=u.findIndex?.(e=>I(e)===s);if(!(e>=0))return S(i),c;l[0]=``+e}let d=u;for(let e=0;e<l.length-1;e++)g.add(d=I(d[l[e]]));return S(i,[`setItem`,0,0,a,l]),c}}let re=(e,t)=>new Proxy(t,new U(e,t)),ie=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let l=[],u=i,d=[],f=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&u.has(I(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(d[r]=-1,t(e,r,i)):(l[s]=!0,d[r]=s,n[s])});if(d.every(e=>e<0)){e.replaceChildren(...f);return}n.forEach((e,t)=>l[t]||e.remove());let p=L(d);for(let e=f.length-1,t=null;e>=0;t=f[e--])p[e]||s(f[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,I(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class W{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&M(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return c?.g?.add(this),this.computed&&this.dirty&&K(this.computed,this),this.valProxy===void 0?this.valProxy=M(this.rawVal)?re(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;c?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,M(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&S(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&S(this))}}W.prototype.__isState=!0;let ae=(e,t)=>new W(e,t),G=e=>{if(e==null||e===!1){let e=l(`span`);return e.style.display=`none`,e}if(typeof e==`object`){if(e.nodeType)return e;if(D(e)){let t=[];return oe(t,e),t}}return r.createTextNode(e)},oe=(e,t)=>{for(let n of t)D(n)?oe(e,n):e.push(G(n))},se=[],K=(e,t)=>{let n=se.pop()??{g:new Set,s:new Set};t.val=f(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),se.push(n),t.dirty=!1},q=(e,t)=>{let n=ae(void 0,t);return n.computed=e,K(e,n),n},J=(e,t)=>w(new H(e,void 0,void 0,void 0,t),t),ce=(e,t)=>{let n=t.rawVal,i=typeof n==`string`,a=i?r.createTextNode(n):G(n);J(a,t),i||!D(a)?e.appendChild(a):e.append(...a)},le=(e,t)=>{if(D(t))return Y(e,t,0);if(t==null)return;if(typeof t==`object`&&t.nodeType)return e.appendChild(t);if(F(t))return ce(e,t);if(!j(t))return e.appendChild(G(t));let n=be(t);D(n)?e.append(...n):e.appendChild(n)},Y=(e,t,n)=>{for(let r=n;r<t.length;r++)le(e,t[r])},ue=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??ue(k(e),t)),de=e=>D(e)?e.flat(1/0).filter(e=>e).join(` `):e,fe=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=de(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},pe=(e,t)=>F(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&j(e)?2:0),X=(e,t,n,r,i)=>{let o,s;if(i==1)s=n.rawVal,o=new H(e,t,r,void 0,n),w(o,n);else if(i==2)o=new H(e,t,r,n),s=A(o,n,{element:e});else{if(i===a)return a(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(N)),o=new H(e,t,r,void 0,n.deps,n.renderProp),T(o,n.deps)}fe(e,t,r,s,!1)},me=(e,t,n=1)=>u(()=>e.isConnected?t():n&&me(e,t,n-1)),he=new Map,ge,_e=(e,n)=>{ge??=new t.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of he)e.isConnected||(he.delete(e),t({element:e}));he.size||ge.disconnect()}),he.size||ge.observe(e.ownerDocument,{childList:!0,subtree:!0}),he.set(e,n)},ve=(e,n)=>new t.MutationObserver(t=>t.forEach(t=>n({record:t,element:e}))).observe(e,{childList:!0}),ye=(e=``)=>new Proxy({},{get:(t,n)=>n!=`then`&&(t[n]??=(()=>{let t=e?r.createElementNS(e,n):l(n),a=k(t),o=e||n.includes(`-`),s=Object.create(null);return function(){let r=arguments.length,c=arguments[0],u=r>0&&te(c,i),d=o?t.cloneNode(!1):l(n),f=!1,p=!1;if(u){for(let t in c){if(!Object.hasOwn(c,t))continue;let n=c[t];if(t[0]==`b`&&z.includes(t)){t==`bauUpdate`?d[t]=n:p=!0;continue}if(n==null)continue;let{isProp:r,autofocus:i,htmlClass:o,event:l}=s[t]??={isProp:!!ue(a,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(f||=i,typeof n==`string`){r?d[t]=n:o?d.className=n:d.setAttribute(t,n);continue}if(typeof n==`function`&&r&&l&&!n.isDerived&&!(`renderProp`in n)){d[t]=n;continue}let u=pe(n,l);u?X(d,t,n,r,u):r?d[t]=n:d.setAttribute(t,de(n))}p&&c.bauChildMutated&&ve(d,c.bauChildMutated)}let m=+!!u;if(r-m==1){let e=arguments[m];typeof e==`string`&&e||typeof e==`number`?d.textContent=e:le(d,e)}else r>m&&Y(d,arguments,m);return f&&d.autofocus&&d.focus&&me(d,()=>d.focus()),p&&(c.bauCreated?.({element:d}),(c.bauMounted||c.bauUnmounted)&&me(d,()=>{c.bauUnmounted&&_e(d,c.bauUnmounted),c.bauMounted?.({element:d})})),d}})())}),be=e=>{let t=new H(void 0,void 0,void 0,e);return t.el=G(A(t,e,B))},xe=({deps:e,element:t,render:n,renderItem:r})=>{let i=G(n({element:t,renderItem:r})(...e.map(N))),a=new H(i,void 0,void 0,void 0,e,n,r);return T(a,e),i},Z={tags:ye(),tagsNS:ye,state:ae,bind:xe,loop:(e,t,n,{key:r=I}={})=>{let i=(e,t,i)=>{let a=G(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,xe({deps:[e],render:({renderItem:e})=>n=>{let r=d(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:q,stateSet:o};if(e?.templateFactory){let t=e.templateFactory({document:r,isState:F,subscribeChild:J,getPropKind:pe,bindProp:X,writeProp:fe});a=t.prepareProp,Z.template=t.template}return Z}var ne=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},U=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},re=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function ie(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=re(i,a),s=ne(o);return!n.getElementById(s)&&U(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}function W(e){let t=H(),n=ie({target:window.document.getElementById(`bau-css`)});return T(n),{bau:t,...n,tr:e=>e,window,...e}}function ae(e,t={}){let{bau:n,window:r}=e,{div:i}=n.tags,a=()=>void 0;function o({animationHide:e=a,animationShow:n=a,...o},s){return i({class:[`animate`,t?.class,o.class],bauChildMutated:({record:t,element:i})=>{[...t.removedNodes].forEach(n=>{if(n.nodeType!==1||!e()||n.getAttribute(`cloned`))return;let i=n.cloneNode(!0);r.requestAnimationFrame(()=>{i.setAttribute(`cloned`,!0),i.inert=!0,i.style.top=0,i.style.left=0,i.style.width=n.getAttribute(`width`),i.style.height=n.getAttribute(`height`),i.style.position=`absolute`,i.style.animation=e(),t.target.appendChild(i),i.addEventListener(`animationend`,()=>i.parentNode?.removeChild(i))})}),[...t.addedNodes].forEach(e=>{e.nodeType===1&&(e.getAttribute(`cloned`)||r.requestAnimationFrame(()=>{i.style.position=`relative`;let t=e.getBoundingClientRect();if(e.setAttribute(`width`,t.width+`px`),e.setAttribute(`height`,t.height+`px`),n()){e.style.animation=n();let t=()=>{e.removeEventListener(`animationend`,t),e.style.animation=``};e.addEventListener(`animationend`,t)}}))})},...o},s)}return{Animate:o}}var G=[`neutral`,`primary`,`success`,`danger`,`warning`],oe=[`plain`,`outline`,`solid`],se=[`sm`,`md`,`lg`],K=`:is(${G.map(e=>`.${e}`).join(`, `)})`;function q(e,t={}){let{bau:n,css:r}=e,i=r`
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
    &.outline${K} {
      border: 1px solid var(--color-border-subtle);
      box-shadow: var(--shadow-s);
      color: var(--accent-text);
    }
    &.plain${K} {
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
  `;function a(...e){let[{size:r=t.size??`md`,variant:a=t.variant??`none`,color:o=t.color??`none`,href:s,...c},l]=V(e);return(s?n.tags.a:n.tags.button)({...!s&&{type:`button`},...c,class:[`button`,a,r,o,i,t.class,c.class],href:s},l)}return{Button:a}}function J(e,t={}){let{bau:n,css:r,window:i}=e,{input:a}=n.tags,o=t.storageKey??`theme`,s=()=>{try{return i.localStorage.getItem(o)}catch{return null}},c=e=>{i.document.documentElement.setAttribute(`data-theme`,e);for(let t of i.document.getElementsByName(`theme-switch`))t.checked=e==`dark`;try{i.localStorage.setItem(o,e)}catch{}};c(s()??(i.matchMedia?.(`(prefers-color-scheme: dark)`).matches?`dark`:`light`));let l=r`
    position: relative;
    display: inline-flex;
    justify-content: center;
    align-items: center;
    border-radius: var(--global-radius);
    appearance: none;
    transition: all var(--transition-fast);
    &::after {
      content: "\u2600";
      font-size: x-large;
      transition: all var(--transition-fast);
    }
    &:checked::after {
      content: "\u263D";
    }
    &:hover {
      cursor: pointer;
      filter: brightness(var(--brightness-hover));
    }
    &:hover.solid {
      filter: brightness(var(--brightness-hover-always));
    }
    &.sm {
      /* WCAG 2.5.8, the size of a target */
      width: max(24px, 1.7rem);
      height: max(24px, 1.7rem);
    }
    &.sm::after {
      font-size: 1rem;
    }
    &.md {
      width: 2rem;
      height: 2rem;
    }
    &.md::after {
      font-size: 1.5rem;
    }
    &.lg {
      width: 3rem;
      height: 3rem;
    }
    &.lg::after {
      font-size: 2.3rem;
    }
    &.theme-switch.outline${K} {
      color: var(--accent-text);
    }
  `;function u(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,onclick:s,...u},d]=V(e);return a({role:`switch`,"aria-label":`Dark theme`,title:`Switch Theme`,name:`theme-switch`,...u,class:[`theme-switch`,o,r,n,l,t?.class,u.class],type:`checkbox`,checked:i.document.documentElement.getAttribute(`data-theme`)==`dark`,onclick:e=>{c(e.target.checked?`dark`:`light`),s?.(e)}},d)}return{ThemeSwitch:u}}function ce(e){let{tr:t,bau:n,css:r,config:i,states:a}=e,{i:o,header:s,h1:c,div:l,a:u,img:d,b:f,ul:p,li:m}=n.tags,{svg:h,path:g}=n.tagsNS(`http://www.w3.org/2000/svg`),_=a.drawerOpen,{Button:v}=q(e,{class:r`
      background: transparent;
    `}),{ThemeSwitch:y}=J(e),b=()=>o(h({id:`burger-icon`,version:`1.1`,viewBox:`0 0 32 32`,width:`40px`,height:`50px`},g({fill:`currentColor`,d:`M4,10h24c1.104,0,2-0.896,2-2s-0.896-2-2-2H4C2.896,6,2,6.896,2,8S2.896,10,4,10z M28,14H4c-1.104,0-2,0.896-2,2  s0.896,2,2,2h24c1.104,0,2-0.896,2-2S29.104,14,28,14z M28,22H4c-1.104,0-2,0.896-2,2s0.896,2,2,2h24c1.104,0,2-0.896,2-2  S29.104,22,28,22z`}))),x=()=>l({class:r`
          display: flex;
          align-items: center;
          & a {
            color: var(--color-inverse);
          }
        `},v({"aria-label":`drawer`,variant:`none`,color:`none`,onclick:()=>_.val=!_.val},b()),u({href:`${i.base}/`,class:r`
            text-decoration: none;
            font-size: x-large;
          `},f(t(`Bau UI`)))),S=()=>l({class:r`
          display: flex;
          padding: 1rem;
          align-items: center;
        `},y(),v({target:`_blank`,href:`https://github.com/grucloud/bau`,title:`Bau's Github`},d({class:r`
            border-radius: 50%;
            background: black;
          `,alt:`GitHub`,src:`${i.base}/github-mark-white.svg`,width:30,height:30})));function C(){return s({class:r`
          z-index: 2;
          position: sticky;
          top: 0;
          grid-area: header;
          display: flex;
          justify-content: space-between;
          align-items: center;
          height: var(--header-height);
          background-color: var(--background-color);
          border-bottom: 1px solid var(--color-emphasis-200);
        `},x(),S())}return{Header:C}}function le({tr:e,bau:t,css:n}){let{section:r,footer:i,span:a,a:o,ul:s,li:c,div:l,h2:u}=t.tags,d=({links:e,title:t})=>r({class:n`
          & ul {
            list-style: none;
            padding-left: 0;
          }
          & h2 {
            font-size: medium;
            color: var(--color-content-secondary);
          }
          & a {
            text-decoration: none;
            color: var(--color-content-secondary);
            &:hover {
              text-decoration: underline;
            }
          }
        `},u(t),s(e.map(({href:e,name:t})=>c(o({href:e},t))))),f=[{href:`GettingStarted`,name:`Getting Started`},{href:`components`,name:`Component Gallery`}],p=[{href:`https://github.com/grucloud/bau/tree/main`,name:`bau: a 5 kB alternative to React/Vue/Svelte`},{href:`https://github.com/grucloud/bau/tree/main/bau-css`,name:`bau-css: a CSS in JS library in 33 lines.`},{href:`https://github.com/grucloud/bau/tree/main/bau-ui`,name:`bau-ui: UI Component library.`},{href:`https://github.com/grucloud/bau/tree/main/bau-router`,name:`bau-router: a router for SPA.`}];function m(){return i({class:n`
          grid-area: footer;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 1rem;
          margin-top: 4rem;
          padding: 1rem;
          border-top: 1px solid var(--color-emphasis-200);
          color: var(--color-content-secondary);
        `},l({class:n`
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: flex-start;
            gap: 1rem 10rem;
          `},d({title:`Bau UI`,links:f}),d({title:`Bau Ecosystem`,links:p})),l({class:n`
            display: flex;
            justify-content: center;
            align-items: center;
            gap: 1rem;
          `},a(`v0.407.0`),a(`MIT license`)))}return{Footer:m}}function Y(e,t={}){let{bau:n,css:r}=e,{ul:i}=n.tags,a=r`
    display: flex;
    flex-direction: column;
    list-style: none;
    padding: 0;
    margin: 0 0;
    &.solid {
      & li:hover {
        filter: brightness(var(--brightness-hover-always));
      }
      & li.active {
        filter: brightness(var(--brightness-active-always));
      }
    }
    & > li {
      padding: 0.4rem;
      cursor: pointer;
      background-color: inherit;
      transition: all var(--transition-slow) ease-out;
      display: flex;
      align-items: center;
      &:hover {
        filter: brightness(var(--brightness-hover));
      }
      &.active {
        filter: brightness(var(--brightness-active));
      }
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...s},c]=V(e);return i({...s,class:[`list`,a,o,r,n,t?.class,s.class]},c)}return{List:o}}var ue=`0.3s`,de=({parent:e,grandParent:t})=>n=>{let{children:r,...i}=n,a={...i};return a.children=r?.map(de({parent:n,grandParent:e})),e&&(e.parentTree=t),a.parentTree=e,a},fe=e=>t=>{if(!e)return t;if(t?.data?.href==e)return t.children?t:t.parentTree;if(t.children)for(let n of t.children){let t=fe(e)(n);if(t)return t}};function pe(e,t={}){let{bau:n,css:r,keyframes:i,window:a,config:o}=e,{base:s=``,hashBased:c=!1}=t,l=`${o?.base??``}${s}`,u=e=>e.parentTree.data?.href??e.parentTree.children[0].data.href,d=({variant:e,color:t,size:n,currentTree:i,data:a})=>b(w({variant:e,color:t,size:n,href:`${l}${u(i)}`,class:r`
            flex-grow: 0;
          `,"data-buttonback":!0,"aria-label":`Back`},`←`),w({variant:e,color:t,size:n,href:`${l}${a.href}`,class:r`
            flex-grow: 1;
          `,"data-ischild":!0},a.name)),f=({size:e,subTree:{data:{name:t,href:n},children:r=[]},isCurrent:i})=>w({size:e,href:`${l}${n}`,"data-ischild":!r.length,"aria-current":()=>i()?`page`:`false`},t),p=({pathname:e,subTree:t})=>e===t?.data?.href,{renderHeader:m=d,renderMenuItem:h=f,isActive:g=p}=t,{li:_,nav:v,div:y,header:b,a:x}=n.tags,{Animate:S}=ae(e),{List:C}=Y(e),{Button:w}=q(e,{class:r`
      &.button {
        justify-content: flex-start;
      }
    `}),T=i`
    from {
      transform: translateX(0%);
      opacity: 1;
    }
    to {
      transform: translateX(-100%);
      opacity: 0;
    }
  `,E=i`
    from {
      transform: translateX(0%);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  `,D={1:[`${T} ${ue}`,`${E} ${ue} reverse`],[-1]:[`${E} ${ue}`,`${T} ${ue} reverse`]},O=r`
    font-weight: var(--font-weight-semibold);
    overflow: hidden;
    position: relative;
    & header {
      display: flex;
      align-items: center;
      font-weight: var(--font-weight-bold);
      & a {
        padding: 0.6rem;
        border-radius: 0;
        font-weight: 600;
      }
    }
    & a,
    & ul {
      border-width: 0 !important;
      box-shadow: none !important;
    }
    & ul {
      overflow: hidden;
      & .has-children {
        &::after {
          content: "\u203A";
          padding: 0 0.5rem 0 0.5rem;
        }
      }
      & li {
        padding: 0;
        & a {
          width: 100%;
        }
      }
    }
  `,k=({children:e,pathnameState:t,variant:n,color:r,size:i})=>C({class:[n,r,i]},e.map(e=>{let a=()=>g({pathname:t.val,subTree:e});return _({class:()=>[e.children&&`has-children`,a()&&`active`]},h({variant:n,color:r,size:i,subTree:e,isCurrent:a}))})),A=({variant:e,color:t,size:n,currentTree:r,pathnameState:i})=>{let{children:a,parentTree:o,data:s,renderList:c}=r;return y({class:[`drillDownMenu`,e,t,n]},o&&m({variant:e,color:t,size:n,data:s,currentTree:r}),a&&c?c({renderListDefault:k,children:a,pathnameState:i,variant:e,color:t,size:n}):k({children:a,pathnameState:i,variant:e,color:t,size:n}))},j=({tree:e,pathname:t})=>{let n=de({})({...e}),r=fe(t)(n);return r||=n,r},M=({target:e})=>{let t=`${e.closest(`a`).pathname.replace(`.md`,``).replace(l,``)}${e.hash}`;return c||(t=t.replace(e.hash,``)),t};function N(e){let{size:r=t.size??`md`,variant:i=t.variant??`plain`,color:o=t.color??`neutral`,tree:s,...c}=e,u=n.state(a.location.pathname.replace(l,``)),d=j({tree:s,pathname:u.val}),f=n.state(JSON.stringify(d.data)),p,m=e=>t=>{let{target:n}=t,r=n.closest?.(`a`);if(!r)return;let i=r.getAttribute(`href`);if(i&&!i.startsWith(`http`)&&!i.startsWith(`#`)&&!i.startsWith(`?`)){let r=d,i=f.val;d=j({tree:s,pathname:M(t)}),f.val=JSON.stringify(d.data),u.val=M({target:n}),f.val!=i&&e.contains(a.document.activeElement)&&h({navEl:e,previousTree:r})}},h=({navEl:e,previousTree:t})=>a.requestAnimationFrame(()=>{let n=e.querySelector(`.drillDownMenu:not([cloned])`),r=[...n.querySelectorAll(`li a[href]`)],i=`${l}${t.data?.href}`;(p==-1&&r.find(e=>e.getAttribute(`href`)==i)||r[0]||n.querySelector(`a[href]`))?.focus()}),g,_=e=>{let{buttonback:t,ischild:n}=e.target.dataset;t==`true`?p=-1:n!=null&&(p=n==`true`?0:1)};return v({"aria-label":`Menu`,...c,class:[O,i,o,r,t?.class,c.class],onclick:_,bauMounted:e=>{g=m(e.element),a.document.addEventListener(`click`,g),c.bauMounted?.(e)},bauUnmounted:e=>{a.document.removeEventListener(`click`,g),c.bauUnmounted?.(e)}},S({animationHide:()=>D[p]?.[0]??``,animationShow:()=>D[p]?.[1]??``},n.bind({deps:[f],render:()=>()=>A({variant:i,color:o,size:r,currentTree:d,pathnameState:u})})))}return{DrillDownMenu:N}}function X(e,t={}){let{bau:n,css:r}=e,{input:i}=n.tags,a=r`
    display: inline-block;
    box-shadow: var(--shadow-s);
    border-radius: var(--global-radius);
    box-sizing: border-box;
    color: inherit;
    transition: background-color var(--transition-fast) ease-in-out;
    /* Readable, WCAG 1.4.3; on solid, the inverse one */
    &::placeholder {
      color: var(--font-color-secondary);
    }
    &.input:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
    &.sm {
      padding: 0.25rem 0.5rem;
      font-size: 0.75rem;
    }
    &.md {
      padding: 0.5rem 0.75rem;
      font-size: 0.875rem;
    }
    &.lg {
      padding: 0.625rem 1rem;
      font-size: 1rem;
    }
    &.input${K} {
      border: 1px solid transparent;
    }
    /* The edge of the field, seen on the background, WCAG 1.4.11; the
       focus ring is the global one */
    &.input.plain${K}:focus {
      border-color: var(--accent-border);
    }
    &.input.outline${K} {
      border-color: var(--accent-border);
    }
    &.input.solid${K} {
      &::placeholder {
        color: var(--font-color-inverse-secondary);
      }
      &:hover {
        background-color: var(--accent-light);
      }
    }
  `;function o(e){let{variant:n=t.variant??`outline`,color:r=t.color??`neutral`,size:o=t.size??`md`,...s}=e;return i({type:`text`,...s,class:[`input`,t.class,o,r,n,a,e.class]})}return{Input:o}}var me=e=>`url('data:image/svg+xml,<svg fill="${encodeURIComponent(e)}" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><path d="M416 208c0 45.9-14.9 88.3-40 122.7L502.6 457.4c12.5 12.5 12.5 32.8 0 45.3s-32.8 12.5-45.3 0L330.7 376c-34.4 25.2-76.8 40-122.7 40C93.1 416 0 322.9 0 208S93.1 0 208 0S416 93.1 416 208zM208 352a144 144 0 1 0 0-288 144 144 0 1 0 0 288z"/></svg>')`;function he(e,t={}){let{css:n}=e,r=n`
    &.inputSearch {
      background-image: ${me(`hsl(0, 0%, 50%)`)};
      background-repeat: no-repeat;
      &.solid {
        background-image: ${me(`hsl(0, 0%, 85%)`)};
      }
      &.input.sm {
        background-size: 0.75rem;
        background-position: 0.5rem center;
        padding-left: 1.75rem;
      }
      &.input.md {
        background-size: 0.875rem;
        background-position: 0.75rem center;
        padding-left: 2.125rem;
      }
      &.input.lg {
        background-size: 1rem;
        background-position: 1rem center;
        padding-left: 2.5rem;
      }
    }
  `,{Input:i}=X(e,t);function a(e){return i({type:`search`,...e,class:[`inputSearch`,r,e.class]})}return{InputSearch:a}}function ge(e){let{tr:t,bau:n,css:r,config:i,states:a,window:o}=e,{div:s,ul:c,li:l,nav:u,a:d,span:f,form:p}=n.tags,{InputSearch:m}=he(e,{variant:`plain`,color:`neutral`,size:`sm`,class:r`
      margin: 0.5rem;
      /* The width of the menu, its margins out */
      width: calc(100% - 1rem);
      box-sizing: border-box;
    `}),h={data:{name:`Root`},children:[{data:{name:`Home`,href:`/`}},{data:{name:`Getting Started`,href:`/GettingStarted`}},{data:{name:`Components`,href:`/components`},renderList:({renderListDefault:e,children:t,pathnameState:i,variant:a,color:o,size:s})=>{let c=n.state(``),l=n.derive(()=>{if(c.val==``)return t;{let e=c.val.toLowerCase();return t.filter(t=>t.data.name.toLowerCase().includes(e))}});return p({class:r`
          display: flex;
          flex-direction: column;
          gap: 0;
        `},m({autocomplete:`off`,name:`component-search`,autofocus:!0,value:c,placeholder:`Search ${l.val.length} components`,oninput:e=>{c.val=e.target.value}}),()=>e({children:l.val,pathnameState:i,variant:a,color:o,size:s}))},children:[{data:{name:`Accordion`,href:`/components/accordion`}},{data:{name:`Alert`,href:`/components/alert`}},{data:{name:`Alert Stack`,href:`/components/alertStack`}},{data:{name:`Animate`,href:`/components/animate`}},{data:{name:`Autocomplete`,href:`/components/autocomplete`}},{data:{name:`Avatar`,href:`/components/avatar`}},{data:{name:`Badge`,href:`/components/badge`}},{data:{name:`Breadcrumb`,href:`/components/breadcrumb`}},{data:{name:`Button`,href:`/components/button`}},{data:{name:`Button Group`,href:`/components/buttonGroup`}},{data:{name:`Calendar`,href:`/components/calendar`}},{data:{name:`Carousel`,href:`/components/carousel`}},{data:{name:`Chip`,href:`/components/chip`}},{data:{name:`Checkbox`,href:`/components/checkbox`}},{data:{name:`Collapsible`,href:`/components/collapsible`}},{data:{name:`Copy Button`,href:`/components/copyButton`}},{data:{name:`Data Table`,href:`/components/dataTable`}},{data:{name:`Divider`,href:`/components/divider`}},{data:{name:`Drawer`,href:`/components/drawer`}},{data:{name:`Dropdown Menu`,href:`/components/dropdownMenu`}},{data:{name:`DrillDown Menu`,href:`/components/drillDownMenu`}},{data:{name:`File Input`,href:`/components/fileInput`}},{data:{name:`File Tree`,href:`/components/fileTree`}},{data:{name:`Form`,href:`/components/form`}},{data:{name:`Input`,href:`/components/input`}},{data:{name:`Input Search`,href:`/components/inputSearch`}},{data:{name:`Key Value List`,href:`/components/keyValueList`}},{data:{name:`Lazy`,href:`/components/lazy`}},{data:{name:`Linear Progress`,href:`/components/linearProgress`}},{data:{name:`List`,href:`/components/list`}},{data:{name:`Loading Button`,href:`/components/loadingButton`}},{data:{name:`Modal`,href:`/components/modal`}},{data:{name:`Multi Select`,href:`/components/multiSelect`}},{data:{name:`Paper`,href:`/components/paper`}},{data:{name:`Pagination Navigation`,href:`/components/paginationNavigation`}},{data:{name:`Popover`,href:`/components/popover`}},{data:{name:`Radio Button`,href:`/components/radioButton`}},{data:{name:`Radio Button Group`,href:`/components/radioButtonGroup`}},{data:{name:`Resizable`,href:`/components/resizable`}},{data:{name:`Select`,href:`/components/select`}},{data:{name:`Select Native`,href:`/components/selectNative`}},{data:{name:`Skeleton`,href:`/components/skeleton`}},{data:{name:`Slider`,href:`/components/slider`}},{data:{name:`Spinner`,href:`/components/spinner`}},{data:{name:`Stepper`,href:`/components/stepper`}},{data:{name:`Switch`,href:`/components/switch`}},{data:{name:`Table`,href:`/components/table`}},{data:{name:`Table Pagination`,href:`/components/tablePagination`}},{data:{name:`Tabs`,href:`/components/tabs`}},{data:{name:`Table of content`,href:`/components/tableOfContent`}},{data:{name:`TextareaAutosize`,href:`/components/textareaAutosize`}},{data:{name:`Text Viewer`,href:`/components/textViewer`}},{data:{name:`Toggle`,href:`/components/toggle`}},{data:{name:`Toggle Group`,href:`/components/toggleGroup`}},{data:{name:`Tooltip`,href:`/components/tooltip`}},{data:{name:`Theme Switch`,href:`/components/themeSwitch`}},{data:{name:`Tree View`,href:`/components/treeView`}},{data:{name:`Virtual List`,href:`/components/virtualList`}},{data:{name:`Zoomable Image`,href:`/components/zoomableImage`}}]}]},g=!1,{DrillDownMenu:_}=pe(e);function v(){return s({bauMounted:({element:e})=>{o.innerWidth<=640&&(g=!0,a.drawerOpen.val=!1)},onclick:e=>{g&&!e.target.dataset.buttonback&&!e.target.parentElement.classList.contains(`has-children`)&&(a.drawerOpen.val=!1)},style:()=>a.drawerOpen.val?`display:block;`:`display:none;`,class:r`
          grid-area: sidebar;
          position: sticky;
          top: calc(var(--header-height));
          align-self: start;
          overflow-y: scroll;
          height: calc(100vh - var(--header-height) - 1rem);
          border-right: 1px solid var(--color-emphasis-200);
          min-width: 200px;

          @media (max-width: 640px) {
            position: fixed;
            width: 100vw;
            z-index: 1;
            display: none;
          }
        `},_({tree:h}))}return{NavBarMenu:v}}var _e=e=>{let{bau:t,css:n,states:r,keyframes:i}=e,{div:a}=t.tags,{Animate:o}=ae(e),{Header:s}=ce(e),{NavBarMenu:c}=ge(e),{Footer:l}=le(e),u=i`
    from {
      opacity: 1;
    }
    to {
      opacity: 0;
    }
  `,d=(e=``)=>`${u} ease-in-out 0.5s ${e}`;function f({outlet:e}){return a({class:n`
          display: grid;
          grid-template-columns: auto 1fr;
          grid-template-rows: auto 1fr auto;
          grid-template-areas:
            "header header"
            "sidebar main"
            "sidebar footer";
          min-height: 100vh;
          min-width: 100vw;
          @media (max-width: 640px) {
            grid-template-columns: 1fr;
            grid-template-areas:
              "header"
              "main"
              "footer";
          }
        `},s(),c(),o({class:n`
            grid-area: main;
            margin: 0 1rem;
            display: grid;
          `,animationHide:()=>d(),animationShow:()=>d(`reverse`)},()=>e.val),l())}return{LayoutDefault:f}};function ve(e){let{bau:t,css:n}=e,{div:r,h1:i,h2:a,p:o}=t.tags,s=n`
    & h1 {
      font-size: clamp(2.5rem, 8vw, 3.5rem);
      margin: 0.5rem 0;
    }
    & h2 {
      font-size: clamp(1.75rem, 6vw, 3rem);
      margin: 0.5rem 0;
    }
    & p {
      font-size: clamp(1.125rem, 3vw, 1.5rem);
      color: var(--color-emphasis-900);
      margin: 0.5rem 0;
    }
  `;function c({name:e,text:t,tagLine:n}){return r({class:s},i(e),a(t),o(n))}return{Hero:c}}function ye(e){let{bau:t,css:n}=e,{div:r,h2:i}=t.tags,a=n`
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(16rem, 1fr));
    align-items: start;
    gap: 1rem;
    & .feature {
      border: 1px solid var(--color-emphasis-200);
      box-shadow: var(--shadow-m);
      border-radius: 0.5rem;
      padding: 1rem;
      & h2 {
        font-size: 1.1rem;
        margin: 0 0 0.5rem 0;
      }
      & p {
        color: var(--font-color-secondary);
        margin: 0 0 0.5rem 0;
      }
    }
  `,o=({title:e,Content:t})=>r({class:`feature`},i(e),r(t()));function s({featuresContent:e}){return r({class:a},e.map(o))}return{Features:s}}function be({tr:e,bau:t,css:n}){let{article:r,dl:i,dt:a,dd:o,div:s,aside:c,footer:l,a:u}=t.tags,d=({maxSize:e=151})=>({libName:t,size:r})=>s({class:n`
            display: contents;
          `},a({class:n`
              text-align: right;
              font-weight: 600;
              color: var(--color-emphasis-600);
            `},t),o({class:n`
              display: flex;
              align-items: center;
              margin: 0;
            `},s({class:n`
                display: flex;
                color: var(--font-color-inverse);
                background-image: linear-gradient(
                  247deg,
                  var(--color-danger) 0%,
                  var(--color-success) ${r/e*100}%
                );
                justify-content: flex-end;
                width: ${r/e*100}%;
                font-weight: bold;
                padding: 0 0.5rem;
                border-radius: 10px;
              `},r)));function f({data:e=[]}){return r({class:n`
          box-shadow: var(--shadow-m);
          border: 1px solid var(--color-emphasis-200);
          border-radius: 0.5rem;
          padding: 1rem;
        `},c({class:n`
            text-align: center;
            font-size: clamp(1.125rem, 4vw, 1.5rem);
            font-weight: 500;
          `},`Bundle Size Comparison in kB`),i({class:n`
            display: grid;
            grid-template-columns: minmax(6rem, max-content) 1fr;
            align-items: center;
            gap: 0.5rem 1rem;
          `},e.map(d({}))),l({class:n`
            text-align: center;
            margin-top: 1rem;
          `},`The bundle size corresponds to a simple application with a dozen components. `,u({href:`https://github.com/FredericHeem/component-library-bundle-size`},`How is it measured?`)))}return{ChartBundleSize:f}}function xe(e){let{bau:t,css:n,config:r}=e,{div:i,p:a,a:o,section:s}=t.tags,{Hero:c}=ve(e),{Features:l}=ye(e),{Button:u}=q(e),{ChartBundleSize:d}=be(e),f=(...e)=>i({class:n`
          background-color: var(--color-emphasis-100);
          border-radius: var(--global-radius);
          padding: 0.5rem 0.5rem;
          margin: 0.5rem 0;
        `},i({class:n`
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            align-items: center;
            gap: 0.5rem;
          `},e)),p=n`
    display: flex;
    flex-direction: column;
    gap: 2rem;
    padding: 0 1rem;
    max-width: 72rem;
  `,m=[{libName:`Bau UI`,size:11},{libName:`Shadcn/React`,size:88},{libName:`Svelte UI`,size:105},{libName:`Quasar/Vue`,size:124},{libName:`Material UI React`,size:133},{libName:`Material UI Angular`,size:151}],h=[{title:`UI components for the web`,Content:()=>[a(`Over 50 components, such as button, input, tabs and autocomplete.`),u({href:`${r.base}/components`,color:`primary`,variant:`solid`,size:`lg`},`Visit Gallery`)]},{title:`Component style`,Content:()=>[a(`Each component has a combination of variant, color and size:`),f(u({variant:`solid`,color:`primary`},`solid`),u({variant:`outline`,color:`primary`},`outline`),u({variant:`plain`,color:`primary`},`plain`)),f(u({variant:`solid`,color:`neutral`,size:`sm`},`neutral`),u({variant:`solid`,color:`primary`,size:`sm`},`primary`),u({variant:`solid`,color:`danger`,size:`sm`},`danger`),u({variant:`solid`,color:`warning`,size:`sm`},`warning`)),f(u({variant:`outline`,color:`primary`,size:`sm`},`small`),u({variant:`outline`,color:`primary`,size:`md`},`medium`),u({variant:`outline`,color:`primary`,size:`lg`},`large`))]},{title:`Tech`,Content:()=>[a(`Built with `,o({href:`https://github.com/grucloud/bau`},`Bau`),`, about 5 kB minified and gzipped, an alternative to React, Vue, Angular and Svelte.`),a(`Compare them in the `,o({href:`https://grucloud.github.io/bau/benchmark/`},`benchmark results`),`.`),a(`TypeScript support for a better developer experience.`)]}],g=()=>s({class:n`
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          justify-content: center;
        `},u({color:`primary`,variant:`solid`,href:`${r.base}/GettingStarted`,size:`lg`},`Getting Started`),u({color:`primary`,variant:`outline`,href:`${r.base}/components`,size:`lg`},`Component Gallery`),u({color:`neutral`,variant:`outline`,href:`https://github.com/grucloud/bau/tree/main/bau-ui`,target:`_blank`,size:`lg`},`Source Code`));function _(){return i({class:p},c({name:`Bau UI`,text:`Stylable UI Components`,tagLine:`Web UI components, easy to use, stylable, lightweight.`}),l({featuresContent:h}),d({data:m}),g())}return{Main:_}}function Z(e,t={}){let{bau:n,css:r}=e,{div:i,form:a,span:o,pre:s,h3:c,h4:l}=n.tags;function u(e,...t){return i(`Login`)}return{Login:u}}var Se=e=>{let{tr:t,bau:n}=e,{section:r,div:i,h3:a,h2:o}=n.tags,{Login:s}=Z(e);return{LoginExamples:()=>r({id:`login`},o(t(`Login Examples`)),a(`Basic`),i(s()))}};function Ce(e){let{tr:t,bau:n,css:r}=e,{div:i,article:a,h1:o}=n.tags;function s(){return i({class:r`
          grid-area: main;
          display: flex;
        `},a({class:r`
            grid-area: main;
            padding: 10px;
            margin-top: 20px;
            > section {
              padding: 10px;
              margin: 10px;
              box-shadow: var(--shadow-s);
            }
          `},o(t(`Pages Examples`)),Se(e).LoginExamples()))}return{PagesList:s}}var we=c(o(((e,t)=>{function n(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw Error(`map is read-only`)}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw Error(`set is read-only`)}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(t=>{let r=e[t],i=typeof r;i!==`object`&&i!==`function`||Object.isFrozen(r)||n(r)}),e}var r=class{constructor(e){e.data===void 0&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function i(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`)}function a(e,...t){let n=Object.create(null);for(let t in e)n[t]=e[t];return t.forEach(function(e){for(let t in e)n[t]=e[t]}),n}var o=`</span>`,s=e=>!!e.scope,c=(e,{prefix:t})=>{if(e.startsWith(`language:`))return e.replace(`language:`,`language-`);if(e.includes(`.`)){let n=e.split(`.`);return[`${t}${n.shift()}`,...n.map((e,t)=>`${e}${`_`.repeat(t+1)}`)].join(` `)}return`${t}${e}`},l=class{constructor(e,t){this.buffer=``,this.classPrefix=t.classPrefix,e.walk(this)}addText(e){this.buffer+=i(e)}openNode(e){if(!s(e))return;let t=c(e.scope,{prefix:this.classPrefix});this.span(t)}closeNode(e){s(e)&&(this.buffer+=o)}value(){return this.buffer}span(e){this.buffer+=`<span class="${e}">`}},u=(e={})=>{let t={children:[]};return Object.assign(t,e),t},d=class e{constructor(){this.rootNode=u(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){this.top.children.push(e)}openNode(e){let t=u({scope:e});this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){return typeof t==`string`?e.addText(t):t.children&&(e.openNode(t),t.children.forEach(t=>this._walk(e,t)),e.closeNode(t)),e}static _collapse(t){typeof t!=`string`&&t.children&&(t.children.every(e=>typeof e==`string`)?t.children=[t.children.join(``)]:t.children.forEach(t=>{e._collapse(t)}))}},f=class extends d{constructor(e){super(),this.options=e}addText(e){e!==``&&this.add(e)}startScope(e){this.openNode(e)}endScope(){this.closeNode()}__addSublanguage(e,t){let n=e.root;t&&(n.scope=`language:${t}`),this.add(n)}toHTML(){return new l(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function p(e){return e?typeof e==`string`?e:e.source:null}function m(e){return _(`(?=`,e,`)`)}function h(e){return _(`(?:`,e,`)*`)}function g(e){return _(`(?:`,e,`)?`)}function _(...e){return e.map(e=>p(e)).join(``)}function v(e){let t=e[e.length-1];return typeof t==`object`&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function y(...e){return`(`+(v(e).capture?``:`?:`)+e.map(e=>p(e)).join(`|`)+`)`}function b(e){return RegExp(e.toString()+`|`).exec(``).length-1}function x(e,t){let n=e&&e.exec(t);return n&&n.index===0}var S=/\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;function C(e,{joinWith:t}){let n=0;return e.map(e=>{n+=1;let t=n,r=p(e),i=``;for(;r.length>0;){let e=S.exec(r);if(!e){i+=r;break}i+=r.substring(0,e.index),r=r.substring(e.index+e[0].length),e[0][0]===`\\`&&e[1]?i+=`\\`+String(Number(e[1])+t):(i+=e[0],e[0]===`(`&&n++)}return i}).map(e=>`(${e})`).join(t)}var w=/\b\B/,T=`[a-zA-Z]\\w*`,E=`[a-zA-Z_]\\w*`,D=`\\b\\d+(\\.\\d+)?`,O=`(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)`,k=`\\b(0b[01]+)`,A=`!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~`,j=(e={})=>{let t=/^#![ ]*\//;return e.binary&&(e.begin=_(t,/.*\b/,e.binary,/\b.*/)),a({scope:`meta`,begin:t,end:/$/,relevance:0,"on:begin":(e,t)=>{e.index!==0&&t.ignoreMatch()}},e)},M={begin:`\\\\[\\s\\S]`,relevance:0},N={scope:`string`,begin:`'`,end:`'`,illegal:`\\n`,contains:[M]},P={scope:`string`,begin:`"`,end:`"`,illegal:`\\n`,contains:[M]},F={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},I=function(e,t,n={}){let r=a({scope:`comment`,begin:e,end:t,contains:[]},n);r.contains.push({scope:`doctag`,begin:`[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)`,end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let i=y(`I`,`a`,`is`,`so`,`us`,`to`,`at`,`if`,`in`,`it`,`on`,/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:_(/[ ]+/,`(`,i,/[.]?[:]?([.][ ]|[ ])/,`){3}`)}),r},L=I(`//`,`$`),R=I(`/\\*`,`\\*/`),ee=I(`#`,`$`),z=Object.freeze({__proto__:null,APOS_STRING_MODE:N,BACKSLASH_ESCAPE:M,BINARY_NUMBER_MODE:{scope:`number`,begin:k,relevance:0},BINARY_NUMBER_RE:k,COMMENT:I,C_BLOCK_COMMENT_MODE:R,C_LINE_COMMENT_MODE:L,C_NUMBER_MODE:{scope:`number`,begin:O,relevance:0},C_NUMBER_RE:O,END_SAME_AS_BEGIN:function(e){return Object.assign(e,{"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}})},HASH_COMMENT_MODE:ee,IDENT_RE:T,MATCH_NOTHING_RE:w,METHOD_GUARD:{begin:`\\.\\s*[a-zA-Z_]\\w*`,relevance:0},NUMBER_MODE:{scope:`number`,begin:D,relevance:0},NUMBER_RE:D,PHRASAL_WORDS_MODE:F,QUOTE_STRING_MODE:P,REGEXP_MODE:{scope:`regexp`,begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[M,{begin:/\[/,end:/\]/,relevance:0,contains:[M]}]},RE_STARTERS_RE:A,SHEBANG:j,TITLE_MODE:{scope:`title`,begin:T,relevance:0},UNDERSCORE_IDENT_RE:E,UNDERSCORE_TITLE_MODE:{scope:`title`,begin:E,relevance:0}});function B(e,t){e.input[e.index-1]===`.`&&t.ignoreMatch()}function te(e,t){e.className!==void 0&&(e.scope=e.className,delete e.className)}function V(e,t){t&&e.beginKeywords&&(e.begin=`\\b(`+e.beginKeywords.split(` `).join(`|`)+`)(?!\\.)(?=\\b|\\s)`,e.__beforeBegin=B,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function H(e,t){Array.isArray(e.illegal)&&(e.illegal=y(...e.illegal))}function ne(e,t){if(e.match){if(e.begin||e.end)throw Error(`begin & end are not supported with match`);e.begin=e.match,delete e.match}}function U(e,t){e.relevance===void 0&&(e.relevance=1)}var re=(e,t)=>{if(!e.beforeMatch)return;if(e.starts)throw Error(`beforeMatch cannot be used with starts`);let n=Object.assign({},e);Object.keys(e).forEach(t=>{delete e[t]}),e.keywords=n.keywords,e.begin=_(n.beforeMatch,m(n.begin)),e.starts={relevance:0,contains:[Object.assign(n,{endsParent:!0})]},e.relevance=0,delete n.beforeMatch},ie=[`of`,`and`,`for`,`in`,`not`,`or`,`if`,`then`,`parent`,`list`,`value`],W=`keyword`;function ae(e,t,n=W){let r=Object.create(null);return typeof e==`string`?i(n,e.split(` `)):Array.isArray(e)?i(n,e):Object.keys(e).forEach(function(n){Object.assign(r,ae(e[n],t,n))}),r;function i(e,n){t&&(n=n.map(e=>e.toLowerCase())),n.forEach(function(t){let n=t.split(`|`);r[n[0]]=[e,G(n[0],n[1])]})}}function G(e,t){return t?Number(t):+!oe(e)}function oe(e){return ie.includes(e.toLowerCase())}var se={},K=e=>{console.error(e)},q=(e,...t)=>{console.log(`WARN: ${e}`,...t)},J=(e,t)=>{se[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),se[`${e}/${t}`]=!0)},ce=Error();function le(e,t,{key:n}){let r=0,i=e[n],a={},o={};for(let e=1;e<=t.length;e++)o[e+r]=i[e],a[e+r]=!0,r+=b(t[e-1]);e[n]=o,e[n]._emit=a,e[n]._multi=!0}function Y(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw K(`skip, excludeBegin, returnBegin not compatible with beginScope: {}`),ce;if(typeof e.beginScope!=`object`||e.beginScope===null)throw K(`beginScope must be object`),ce;le(e,e.begin,{key:`beginScope`}),e.begin=C(e.begin,{joinWith:``})}}function ue(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw K(`skip, excludeEnd, returnEnd not compatible with endScope: {}`),ce;if(typeof e.endScope!=`object`||e.endScope===null)throw K(`endScope must be object`),ce;le(e,e.end,{key:`endScope`}),e.end=C(e.end,{joinWith:``})}}function de(e){e.scope&&typeof e.scope==`object`&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope)}function fe(e){de(e),typeof e.beginScope==`string`&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope==`string`&&(e.endScope={_wrap:e.endScope}),Y(e),ue(e)}function pe(e){function t(t,n){return new RegExp(p(t),`m`+(e.case_insensitive?`i`:``)+(e.unicodeRegex?`u`:``)+(n?`g`:``))}class n{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(e,t){t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),this.matchAt+=b(e)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let e=this.regexes.map(e=>e[1]);this.matcherRe=t(C(e,{joinWith:`|`}),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex;let t=this.matcherRe.exec(e);if(!t)return null;let n=t.findIndex((e,t)=>t>0&&e!==void 0),r=this.matchIndexes[n];return t.splice(0,n),Object.assign(t,r)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){if(this.multiRegexes[e])return this.multiRegexes[e];let t=new n;return this.rules.slice(e).forEach(([e,n])=>t.addRule(e,n)),t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(e,t){this.rules.push([e,t]),t.type===`begin`&&this.count++}exec(e){let t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex;let n=t.exec(e);if(this.resumingScanAtSamePosition()&&!(n&&n.index===this.lastIndex)){let t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}return n&&(this.regexIndex+=n.position+1,this.regexIndex===this.count&&this.considerAll()),n}}function i(e){let t=new r;return e.contains.forEach(e=>t.addRule(e.begin,{rule:e,type:`begin`})),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:`end`}),e.illegal&&t.addRule(e.illegal,{type:`illegal`}),t}function o(n,r){let a=n;if(n.isCompiled)return a;[te,ne,fe,re].forEach(e=>e(n,r)),e.compilerExtensions.forEach(e=>e(n,r)),n.__beforeBegin=null,[V,H,U].forEach(e=>e(n,r)),n.isCompiled=!0;let s=null;return typeof n.keywords==`object`&&n.keywords.$pattern&&(n.keywords=Object.assign({},n.keywords),s=n.keywords.$pattern,delete n.keywords.$pattern),s||=/\w+/,n.keywords&&=ae(n.keywords,e.case_insensitive),a.keywordPatternRe=t(s,!0),r&&(n.begin||=/\B|\b/,a.beginRe=t(a.begin),!n.end&&!n.endsWithParent&&(n.end=/\B|\b/),n.end&&(a.endRe=t(a.end)),a.terminatorEnd=p(a.end)||``,n.endsWithParent&&r.terminatorEnd&&(a.terminatorEnd+=(n.end?`|`:``)+r.terminatorEnd)),n.illegal&&(a.illegalRe=t(n.illegal)),n.contains||=[],n.contains=[].concat(...n.contains.map(function(e){return me(e===`self`?n:e)})),n.contains.forEach(function(e){o(e,a)}),n.starts&&o(n.starts,r),a.matcher=i(a),a}if(e.compilerExtensions||=[],e.contains&&e.contains.includes(`self`))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=a(e.classNameAliases||{}),o(e)}function X(e){return e?e.endsWithParent||X(e.starts):!1}function me(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return a(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:X(e)?a(e,{starts:e.starts?a(e.starts):null}):Object.isFrozen(e)?a(e):e}var he=`11.9.0`,ge=class extends Error{constructor(e,t){super(e),this.name=`HTMLInjectionError`,this.html=t}},_e=i,ve=a,ye=Symbol(`nomatch`),be=7,xe=function(e){let t=Object.create(null),i=Object.create(null),a=[],o=!0,s=`Could not find the language '{}', did you forget to load/include a language module?`,c={disableAutodetect:!0,name:`Plain text`,contains:[]},l={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:`hljs-`,cssSelector:`pre code`,languages:null,__emitter:f};function u(e){return l.noHighlightRe.test(e)}function d(e){let t=e.className+` `;t+=e.parentNode?e.parentNode.className:``;let n=l.languageDetectRe.exec(t);if(n){let t=P(n[1]);return t||(q(s.replace(`{}`,n[1])),q(`Falling back to no-highlight mode for this block.`,e)),t?n[1]:`no-highlight`}return t.split(/\s+/).find(e=>u(e)||P(e))}function p(e,t,n){let r=``,i=``;typeof t==`object`?(r=e,n=t.ignoreIllegals,i=t.language):(J(`10.7.0`,`highlight(lang, code, ...args) has been deprecated.`),J(`10.7.0`,`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),i=e,r=t),n===void 0&&(n=!0);let a={code:r,language:i};B(`before:highlight`,a);let o=a.result?a.result:v(a.language,a.code,n);return o.code=a.code,B(`after:highlight`,o),o}function v(e,n,i,a){let c=Object.create(null);function u(e,t){return e.keywords[t]}function d(){if(!A.keywords){M.addText(N);return}let e=0;A.keywordPatternRe.lastIndex=0;let t=A.keywordPatternRe.exec(N),n=``;for(;t;){n+=N.substring(e,t.index);let r=D.case_insensitive?t[0].toLowerCase():t[0],i=u(A,r);if(i){let[e,a]=i;if(M.addText(n),n=``,c[r]=(c[r]||0)+1,c[r]<=be&&(F+=a),e.startsWith(`_`))n+=t[0];else{let n=D.classNameAliases[e]||e;m(t[0],n)}}else n+=t[0];e=A.keywordPatternRe.lastIndex,t=A.keywordPatternRe.exec(N)}n+=N.substring(e),M.addText(n)}function f(){if(N===``)return;let e=null;if(typeof A.subLanguage==`string`){if(!t[A.subLanguage]){M.addText(N);return}e=v(A.subLanguage,N,!0,j[A.subLanguage]),j[A.subLanguage]=e._top}else e=S(N,A.subLanguage.length?A.subLanguage:null);A.relevance>0&&(F+=e.relevance),M.__addSublanguage(e._emitter,e.language)}function p(){A.subLanguage==null?d():f(),N=``}function m(e,t){e!==``&&(M.startScope(t),M.addText(e),M.endScope())}function h(e,t){let n=1,r=t.length-1;for(;n<=r;){if(!e._emit[n]){n++;continue}let r=D.classNameAliases[e[n]]||e[n],i=t[n];r?m(i,r):(N=i,d(),N=``),n++}}function g(e,t){return e.scope&&typeof e.scope==`string`&&M.openNode(D.classNameAliases[e.scope]||e.scope),e.beginScope&&(e.beginScope._wrap?(m(N,D.classNameAliases[e.beginScope._wrap]||e.beginScope._wrap),N=``):e.beginScope._multi&&(h(e.beginScope,t),N=``)),A=Object.create(e,{parent:{value:A}}),A}function _(e,t,n){let i=x(e.endRe,n);if(i){if(e[`on:end`]){let n=new r(e);e[`on:end`](t,n),n.isMatchIgnored&&(i=!1)}if(i){for(;e.endsParent&&e.parent;)e=e.parent;return e}}if(e.endsWithParent)return _(e.parent,t,n)}function y(e){return A.matcher.regexIndex===0?(N+=e[0],1):(R=!0,0)}function b(e){let t=e[0],n=e.rule,i=new r(n),a=[n.__beforeBegin,n[`on:begin`]];for(let n of a)if(n&&(n(e,i),i.isMatchIgnored))return y(t);return n.skip?N+=t:(n.excludeBegin&&(N+=t),p(),!n.returnBegin&&!n.excludeBegin&&(N=t)),g(n,e),n.returnBegin?0:t.length}function C(e){let t=e[0],r=n.substring(e.index),i=_(A,e,r);if(!i)return ye;let a=A;A.endScope&&A.endScope._wrap?(p(),m(t,A.endScope._wrap)):A.endScope&&A.endScope._multi?(p(),h(A.endScope,e)):a.skip?N+=t:(a.returnEnd||a.excludeEnd||(N+=t),p(),a.excludeEnd&&(N=t));do A.scope&&M.closeNode(),!A.skip&&!A.subLanguage&&(F+=A.relevance),A=A.parent;while(A!==i.parent);return i.starts&&g(i.starts,e),a.returnEnd?0:t.length}function w(){let e=[];for(let t=A;t!==D;t=t.parent)t.scope&&e.unshift(t.scope);e.forEach(e=>M.openNode(e))}let T={};function E(t,r){let a=r&&r[0];if(N+=t,a==null)return p(),0;if(T.type===`begin`&&r.type===`end`&&T.index===r.index&&a===``){if(N+=n.slice(r.index,r.index+1),!o){let t=Error(`0 width match regex (${e})`);throw t.languageName=e,t.badRule=T.rule,t}return 1}if(T=r,r.type===`begin`)return b(r);if(r.type===`illegal`&&!i){let e=Error(`Illegal lexeme "`+a+`" for mode "`+(A.scope||`<unnamed>`)+`"`);throw e.mode=A,e}if(r.type===`end`){let e=C(r);if(e!==ye)return e}if(r.type===`illegal`&&a===``)return 1;if(L>1e5&&L>r.index*3)throw Error(`potential infinite loop, way more iterations than matches`);return N+=a,a.length}let D=P(e);if(!D)throw K(s.replace(`{}`,e)),Error(`Unknown language: "`+e+`"`);let O=pe(D),k=``,A=a||O,j={},M=new l.__emitter(l);w();let N=``,F=0,I=0,L=0,R=!1;try{if(D.__emitTokens)D.__emitTokens(n,M);else{for(A.matcher.considerAll();;){L++,R?R=!1:A.matcher.considerAll(),A.matcher.lastIndex=I;let e=A.matcher.exec(n);if(!e)break;let t=E(n.substring(I,e.index),e);I=e.index+t}E(n.substring(I))}return M.finalize(),k=M.toHTML(),{language:e,value:k,relevance:F,illegal:!1,_emitter:M,_top:A}}catch(t){if(t.message&&t.message.includes(`Illegal`))return{language:e,value:_e(n),illegal:!0,relevance:0,_illegalBy:{message:t.message,index:I,context:n.slice(I-100,I+100),mode:t.mode,resultSoFar:k},_emitter:M};if(o)return{language:e,value:_e(n),illegal:!1,relevance:0,errorRaised:t,_emitter:M,_top:A};throw t}}function b(e){let t={value:_e(e),illegal:!1,relevance:0,_top:c,_emitter:new l.__emitter(l)};return t._emitter.addText(e),t}function S(e,n){n=n||l.languages||Object.keys(t);let r=b(e),i=n.filter(P).filter(I).map(t=>v(t,e,!1));i.unshift(r);let[a,o]=i.sort((e,t)=>{if(e.relevance!==t.relevance)return t.relevance-e.relevance;if(e.language&&t.language){if(P(e.language).supersetOf===t.language)return 1;if(P(t.language).supersetOf===e.language)return-1}return 0}),s=a;return s.secondBest=o,s}function C(e,t,n){let r=t&&i[t]||n;e.classList.add(`hljs`),e.classList.add(`language-${r}`)}function w(e){let t=null,n=d(e);if(u(n))return;if(B(`before:highlightElement`,{el:e,language:n}),e.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",e);return}if(e.children.length>0&&(l.ignoreUnescapedHTML||(console.warn(`One of your code blocks includes unescaped HTML. This is a potentially serious security risk.`),console.warn(`https://github.com/highlightjs/highlight.js/wiki/security`),console.warn(`The element with unescaped HTML:`),console.warn(e)),l.throwUnescapedHTML))throw new ge(`One of your code blocks includes unescaped HTML.`,e.innerHTML);t=e;let r=t.textContent,i=n?p(r,{language:n,ignoreIllegals:!0}):S(r);e.innerHTML=i.value,e.dataset.highlighted=`yes`,C(e,n,i.language),e.result={language:i.language,re:i.relevance,relevance:i.relevance},i.secondBest&&(e.secondBest={language:i.secondBest.language,relevance:i.secondBest.relevance}),B(`after:highlightElement`,{el:e,result:i,text:r})}function T(e){l=ve(l,e)}let E=()=>{k(),J(`10.6.0`,`initHighlighting() deprecated.  Use highlightAll() now.`)};function D(){k(),J(`10.6.0`,`initHighlightingOnLoad() deprecated.  Use highlightAll() now.`)}let O=!1;function k(){document.readyState===`loading`?O=!0:document.querySelectorAll(l.cssSelector).forEach(w)}function A(){O&&k()}typeof window<`u`&&window.addEventListener&&window.addEventListener(`DOMContentLoaded`,A,!1);function j(n,r){let i=null;try{i=r(e)}catch(e){if(K(`Language definition for '{}' could not be registered.`.replace(`{}`,n)),o)K(e);else throw e;i=c}i.name||(i.name=n),t[n]=i,i.rawDefinition=r.bind(null,e),i.aliases&&F(i.aliases,{languageName:n})}function M(e){delete t[e];for(let t of Object.keys(i))i[t]===e&&delete i[t]}function N(){return Object.keys(t)}function P(e){return e=(e||``).toLowerCase(),t[e]||t[i[e]]}function F(e,{languageName:t}){typeof e==`string`&&(e=[e]),e.forEach(e=>{i[e.toLowerCase()]=t})}function I(e){let t=P(e);return t&&!t.disableAutodetect}function L(e){e[`before:highlightBlock`]&&!e[`before:highlightElement`]&&(e[`before:highlightElement`]=t=>{e[`before:highlightBlock`](Object.assign({block:t.el},t))}),e[`after:highlightBlock`]&&!e[`after:highlightElement`]&&(e[`after:highlightElement`]=t=>{e[`after:highlightBlock`](Object.assign({block:t.el},t))})}function R(e){L(e),a.push(e)}function ee(e){let t=a.indexOf(e);t!==-1&&a.splice(t,1)}function B(e,t){let n=e;a.forEach(function(e){e[n]&&e[n](t)})}function te(e){return J(`10.7.0`,`highlightBlock will be removed entirely in v12.0`),J(`10.7.0`,`Please use highlightElement now.`),w(e)}Object.assign(e,{highlight:p,highlightAuto:S,highlightAll:k,highlightElement:w,highlightBlock:te,configure:T,initHighlighting:E,initHighlightingOnLoad:D,registerLanguage:j,unregisterLanguage:M,listLanguages:N,getLanguage:P,registerAliases:F,autoDetection:I,inherit:ve,addPlugin:R,removePlugin:ee}),e.debugMode=function(){o=!1},e.safeMode=function(){o=!0},e.versionString=he,e.regex={concat:_,lookahead:m,either:y,optional:g,anyNumberOfTimes:h};for(let e in z)typeof z[e]==`object`&&n(z[e]);return Object.assign(e,z),e},Z=xe({});Z.newInstance=()=>xe({}),t.exports=Z,Z.HighlightJS=Z,Z.default=Z}))()).default,Te=`[A-Za-z$_][0-9A-Za-z$_]*`,Ee=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends`.split(`.`),De=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],Oe=`Object.Function.Boolean.Symbol.Math.Date.Number.BigInt.String.RegExp.Array.Float32Array.Float64Array.Int8Array.Uint8Array.Uint8ClampedArray.Int16Array.Int32Array.Uint16Array.Uint32Array.BigInt64Array.BigUint64Array.Set.Map.WeakSet.WeakMap.ArrayBuffer.SharedArrayBuffer.Atomics.DataView.JSON.Promise.Generator.GeneratorFunction.AsyncFunction.Reflect.Proxy.Intl.WebAssembly`.split(`.`),ke=[`Error`,`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`],Ae=[`setInterval`,`setTimeout`,`clearInterval`,`clearTimeout`,`require`,`exports`,`eval`,`isFinite`,`isNaN`,`parseFloat`,`parseInt`,`decodeURI`,`decodeURIComponent`,`encodeURI`,`encodeURIComponent`,`escape`,`unescape`],je=[`arguments`,`this`,`super`,`console`,`window`,`document`,`localStorage`,`sessionStorage`,`module`,`global`],Me=[].concat(Ae,Oe,ke);function Q(e){let t=e.regex,n=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},r=Te,i={begin:`<>`,end:`</>`},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,t)=>{let r=e[0].length+e.index,i=e.input[r];if(i===`<`||i===`,`){t.ignoreMatch();return}i===`>`&&(n(e,{after:r})||t.ignoreMatch());let a,o=e.input.substring(r);((a=o.match(/^\s*=/))||(a=o.match(/^\s+extends\s+/))&&a.index===0)&&t.ignoreMatch()}},s={$pattern:Te,keyword:Ee,literal:De,built_in:Me,"variable.language":je},c=`[0-9](_?[0-9])*`,l=`\\.(${c})`,u=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,d={className:`number`,variants:[{begin:`(\\b(${u})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${l})\\b|\\.)?|(${l})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},f={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:s,contains:[]},p={begin:"html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`xml`}},m={begin:"css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`css`}},h={begin:"gql`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`graphql`}},g={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,f]},_={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{begin:`(?=@[A-Za-z]+)`,relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`},{className:`type`,begin:`\\{`,end:`\\}`,excludeEnd:!0,excludeBegin:!0,relevance:0},{className:`variable`,begin:r+`(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},v=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,{match:/\$\d+/},d];f.contains=v.concat({begin:/\{/,end:/\}/,keywords:s,contains:[`self`].concat(v)});let y=[].concat(_,f.contains),b=y.concat([{begin:/\(/,end:/\)/,keywords:s,contains:[`self`].concat(y)}]),x={className:`params`,begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b},S={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,`(`,t.concat(/\./,r),`)*`)],scope:{1:`keyword`,3:`title.class`,5:`keyword`,7:`title.class.inherited`}},{match:[/class/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}}]},C={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:`title.class`,keywords:{_:[...Oe,...ke]}},w={label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},T={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:`keyword`,3:`title.function`},label:`func.def`,contains:[x],illegal:/%/},E={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`};function D(e){return t.concat(`(?!`,e.join(`|`),`)`)}let O={match:t.concat(/\b/,D([...Ae,`super`,`import`]),r,t.lookahead(/\(/)),className:`title.function`,relevance:0},k={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:`prototype`,className:`property`,relevance:0},A={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:`keyword`,3:`title.function`},contains:[{begin:/\(\)/},x]},j=`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,M={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(j)],keywords:`async`,className:{1:`keyword`,3:`title.function`},contains:[x]};return{name:`JavaScript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:s,exports:{PARAMS_CONTAINS:b,CLASS_REFERENCE:C},illegal:/#(?![$_A-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),w,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,_,{match:/\$\d+/},d,C,{className:`attr`,begin:r+t.lookahead(`:`),relevance:0},M,{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,relevance:0,contains:[_,e.REGEXP_MODE,{className:`function`,begin:j,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:`xml`,contains:[{begin:o.begin,end:o.end,skip:!0,contains:[`self`]}]}]},T,{beginKeywords:`while if switch catch for`},{begin:`\\b(?!function)`+e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,label:`func.def`,contains:[x,e.inherit(e.TITLE_MODE,{begin:r,className:`title.function`})]},{match:/\.\.\./,relevance:0},k,{match:`\\$`+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:`title.function`},contains:[x]},O,E,S,A,{match:/\$[(.]/}]}}function Ne(e){return{name:`Shell Session`,aliases:[`console`,`shellsession`],contains:[{className:`meta.prompt`,begin:/^\s{0,3}[/~\w\d[\]()@-]*[>%$#][ ]?/,starts:{end:/[^\\](?=\s*$)/,subLanguage:`bash`}}]}}var Pe=e=>{let{bau:t,css:n}=e,{pre:r,code:i}=t.tags;we.registerLanguage(`javascript`,Q),we.registerLanguage(`sh`,Ne);function a({text:e,language:t=`js`}){let a=i({class:`hljs language-${t}`});return a.innerHTML=we.highlight(e,{language:t}).value,r({class:n`
          display: inline-block;
        `},a)}return{HighlighContainer:a}};function Fe(e){let{bau:t,css:n}=e,{article:r,h1:i,h2:a,p:o,code:s,a:c,ul:l,li:u}=t.tags,{HighlighContainer:d}=Pe(e),f=e=>d({text:e,language:`sh`}),p=e=>d({text:e}),m=`https://github.com/grucloud/bau/blob/main/bau-ui/constants.d.ts`;function h(){return r({class:n`
          background-color: var(--background-color);
          max-width: 48rem;
          /* A grid item: as narrow as the screen, the long lines of code
             scrolling in their block */
          min-width: 0;
          & pre {
            max-width: 100%;
            box-sizing: border-box;
            overflow-x: auto;
          }
          & h2 {
            margin-top: 2rem;
          }
        `},i(`Getting Started`),o(`Bau UI is a library of over 50 components for the web, built with `,c({href:`https://github.com/grucloud/bau`},`Bau`),`. It works with JavaScript and TypeScript, and needs no framework.`),a(`Start a new project`),o(`Copy the template, in JavaScript:`),f(`npx degit grucloud/bau/bau-ui/examples/bau-ui-template-js my-bau-project`),o(`or in TypeScript:`),f(`npx degit grucloud/bau/bau-ui/examples/bau-ui-template-ts my-bau-project`),o(`Install the dependencies with the package manager of your choice, then start the Vite development server:`),f(`cd my-bau-project
npm install
npm run dev`),o(`The application starts in `,s(`main.js`),` (`,s(`src/main.ts`),` in TypeScript), which renders `,s(`MyComponent`),`, the component of `,s(`myComponent.js`),`: a title and a button.`),a(`Add Bau UI to a project`),f(`npm install @grucloud/bau-ui`),o(`Create one context for the application: it holds Bau, the CSS functions and the global style, with the light and dark themes.`),p(`import { createContext } from "@grucloud/bau-ui/context";

const context = createContext();`),a(`Use a component`),o(`Each component has a factory: a function taking the context, called once, returning an object with the component. Import the factory of the `,c({href:`components/button`},`button`),`, and take the component from the object it returns:`),p(`import button from "@grucloud/bau-ui/button";

const { Button } = button(context);`),o(`The component is a function: it takes the props, then the children, and returns a DOM element.`),p(`document.getElementById("app").replaceChildren(
  Button(
    {
      color: "primary",
      variant: "outline",
      size: "lg",
      onclick: () => alert("clicked"),
    },
    "Click me"
  )
);`),a(`Variant, color and size`),o(`Most components take a `,c({href:m},s(`variant`)),` (plain, outline, solid), a `,c({href:m},s(`color`)),` (neutral, primary, success, danger, warning) and a `,c({href:m},s(`size`)),` (sm, md, lg) as props. Given to the factory, they apply to every element it creates; rename the component to tell the variants apart:`),p(`const { Button: ButtonPrimary } = button(context, {
  variant: "solid",
  color: "primary",
});

ButtonPrimary({ type: "submit" }, "Save");`),o(`The `,c({href:`components`},`component gallery`),` shows every component in its variants and colors.`),a(`Components with controls`),o(`Some components are driven from the code: their factory returns their controls with them. The `,c({href:`components/modal`},`modal`),` returns `,s(`open`),` and `,s(`close`),`:`),p(`import modal from "@grucloud/bau-ui/modal";

const { Modal, open, close } = modal(context);

document.body.append(
  Modal({ "aria-label": "Hello" }, "Hello", Button({ onclick: close }, "Close")),
  Button({ onclick: open }, "Open the dialog")
);`),a(`Next steps`),l(u(c({href:`components`},`The component gallery`),`: every component, with its examples and their code.`),u(c({href:`https://github.com/grucloud/bau`},`Bau`),`: states, reactive functions and the other features the components are built with.`),u(c({href:`https://github.com/grucloud/bau/tree/main/bau-ui`},`The source code`),` of Bau UI.`)))}return{GettingStarted:h}}function Ie(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,a=r`
    border: 1px solid transparent;
    height: fit-content;
    border-radius: var(--global-radius);
    margin: 1rem 0;
    &.sm {
      box-shadow: var(--shadow-s);
      background-image: linear-gradient(
        rgba(255, 255, 255, 0.03),
        rgba(255, 255, 255, 0.03)
      );
    }
    &.md {
      box-shadow: var(--shadow-m);
      background-image: linear-gradient(
        rgba(255, 255, 255, 0.05),
        rgba(255, 255, 255, 0.05)
      );
    }
    &.lg {
      box-shadow: var(--shadow-lg);
      background-image: linear-gradient(
        rgba(255, 255, 255, 0.1),
        rgba(255, 255, 255, 0.1)
      );
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...s},c]=V(e);return i({...s,class:[`paper`,n,a,t?.class,s?.class]},c)}return{Paper:o}}function Le(e,t={}){let{bau:n,css:r,window:i}=e,{nav:a,ul:o,li:s,a:c}=n.tags,{headerSelector:l=`h2,h3`}=t,u=n.state(`no`),d=r`
    grid-area: toc;
    position: sticky;
    right: 0;
    z-index: 1;
    top: calc(var(--header-height));
    height: fit-content;
    max-height: calc(100vh - var(--header-height));
    background-color: var(--background-color);
    border-left: 1px solid var(--color-emphasis-200);
    & ul {
      padding-left: 0rem;
      & ul {
        padding-left: 1rem;
      }
    }
    & li {
      display: block;
      &::before {
        content: "";
        border: 1px solid transparent;
        margin-right: 1rem;
        display: inline;
        height: 100%;
        vertical-align: middle;
      }
      &.active::before {
        transition: all 0.4s ease-in-out;
        border-color: var(--link-color);
      }
    }
    & a {
      font-size: 0.8rem;
      text-decoration: none;
      color: var(--color-content-secondary);
      &:hover {
        text-decoration: underline;
      }
      &.active {
        color: var(--link-color);
      }
    }
  `,f=({value:e,id:t,children:n})=>{let r=()=>u.val==t,i=c({class:()=>[r()&&`active`],href:`#${encodeURIComponent(t)}`,"aria-current":()=>r()?`location`:`false`});return i.innerHTML=e,s({class:()=>[r()&&`active`]},i,n.length>0&&o(n.map(f)))},p=e=>{let t={level:0,children:[]},n=[t];for(let t of e.querySelectorAll(l)){if(t.id||=t.textContent,t.innerHTML.includes(`<button`))continue;let e={level:Number(t.tagName[1]),value:t.innerHTML,id:t.id,children:[]};for(;n.at(-1).level>=e.level;)n.pop();n.at(-1).children.push(e),n.push(e)}return t.children};function m({size:e=t.size??`md`,variant:n=t.variant??`plain`,color:r=t.color??`neutral`,contentEl:s,...c}){let m,h=()=>{clearTimeout(m),m=setTimeout(()=>{let e=[...s.querySelectorAll(l)].find(e=>{let{top:t,height:n}=e.getBoundingClientRect();return t+n>60});e&&(u.val=e.id)},100)};return a({"aria-label":`Table of contents`,...c,class:[`tableOfContent`,e,n,r,d,t.class,c.class],bauMounted:e=>{i.addEventListener(`scroll`,h),c.bauMounted?.(e)},bauUnmounted:e=>{i.removeEventListener(`scroll`,h),c.bauUnmounted?.(e)}},o(p(s).map(f)))}return{TableOfContent:m}}var Re=e=>{let{bau:t,css:n}=e,{div:r,table:i,tbody:a,tr:o,td:s,thead:c,th:l}=t.tags;function u({Item:e,name:t}){return r({class:n`
          overflow-x: auto;
          overflow-y: visible;
          width: 100%;
          max-width: 80vw;
          & table {
            table-layout: fixed;
            overflow-x: auto;
            & th,
            & td {
              padding: 0.5rem;
            }
          }
        `},i(c(o(l(t??``),G.map(e=>l(e)))),a(oe.map(t=>o(l(t),G.map((n,r)=>s(e({color:n,variant:t},{index:r}))))))))}return{ComponentGrid:u}},ze=e=>{let{bau:t,css:n}=e,{section:r}=t.tags;function i({item:t}){return r({class:n`
          display: flex;
          gap: 1rem;
          flex-direction: column;
          align-items: flex-start;
        `},se.map((n,r)=>t(e,{size:n}).GridItem({color:`success`,variant:`outline`},{size:n,index:r})))}return{ComponentSizes:i}},$=e=>{let{bau:t,css:n}=e,{div:r,article:i,section:a,h1:o,p:s,h2:c,h3:l,pre:u,code:d}=t.tags;we.registerLanguage(`javascript`,Q);let{TableOfContent:f}=Le(e),{Paper:p}=Ie(e,{class:n`
      &.paper {
        border: 3px dashed rgba(255, 255, 255, 0.1);
      }
    `}),{ComponentGrid:m}=Re(e),{ComponentSizes:h}=ze(e),g=({text:e})=>u({class:n`
          display: inline-block;
        `},d({class:`hljs language-js`,bauCreated:({element:t})=>{t.innerHTML=we.highlight(e,{language:`js`}).value}}));function _(t){let u=i({class:n`
          grid-area: content;
          overflow-x: scroll;
        `},o(t.title),s(t.description),t.gridItem&&!t.variantColorTableDisable&&[c(`Variant/Color`),p(m({Item:t.gridItem(e).GridItem}))],t.gridItem&&!t.variantSizeDisable&&[c(`Size`),s(`Component with size: `,d(`sm`),`, `,d(`md`),`, and `,d(`lg`)),p(h({item:t.gridItem}))],c(`Usage`),l(`Import`),g({text:t.importStatement}),c(`Examples`),t.examples.map(t=>a(l(t.title),s(t.description),p(t.createComponent(e).Example({})),g({text:t.code}))));return r({class:n`
          display: grid;
          gap: 1rem;
          grid-template-columns: 1fr auto;
          grid-template-areas: "content toc";
          @media (max-width: 640px) {
            grid-template-columns: 1fr;
            grid-template-areas: "content";
            & nav {
              display: none;
            }
          }
        `},u,f({contentEl:u}))}return{PageExample:_}},Be=`button, a[href], input, select, textarea, [tabindex]:not([tabindex='-1'])`,Ve=(e,t=Be)=>e instanceof Element?e.matches(t)?e:e.querySelector(t):null,He=e=>t=>{(t.key==`Enter`||t.key==` `)&&(t.preventDefault(),e(t))},Ue=0;function We(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,a=r`
    overflow: hidden;
    background-color: inherit;
    display: flex;
    flex-direction: column;
    & .header {
      display: flex;
      align-items: center;
      background-color: inherit;
      &::before {
        padding: 0.5rem;
        transition: transform var(--transition-fast) linear;
        line-height: 1rem;
      }
      &.close::before,
      &.open::before {
        content: "\u203A";
      }
      &.open::before {
        transform: rotate(90deg);
      }
    }
    & .content {
      background-color: inherit;
      will-change: height;
      transition: height var(--transition-fast) ease-out;
      /* Clipped while it opens or closes: not a scroll area, which the
         keyboard would stop on */
      overflow: hidden;
    }
  `,o=({element:e,open:t})=>{e.scrollHeight!=0&&(e.style.height=e.scrollHeight+`px`,t?e.addEventListener(`transitionend`,()=>e.style.height=null,{once:!0}):window.requestAnimationFrame(()=>e.style.height=`0px`))};function s({size:e=t.size??`md`,variant:r=t.variant??`plain`,color:s=t.color??`neutral`,Header:c,Content:l,expanded:u=!1,openState:d=n.state(u),onToggle:f,...p}){let m=`collapsible-content-${++Ue}`,h=()=>{d.val=!d.val,f?.({open:d.val})},g=c(),_=l&&(Ve(g,`button`)??Ve(g,`button, a[href]`));_&&(_.setAttribute(`aria-controls`,m),n.derive(()=>_.setAttribute(`aria-expanded`,String(d.val))));let v=l&&!_&&{role:`button`,tabindex:`0`,"aria-controls":m,"aria-expanded":()=>String(d.val),onkeydown:He(h)};return i({...p,class:[`collapsible`,e,a,t?.class,p?.class]},i({...v,class:()=>[`header`,l?d.val?`open`:`close`:``],onclick:e=>{h(),e.stopPropagation()}},g),i({id:m,class:`content`,inert:()=>!d.val,bauMounted:({element:e})=>{!d.val&&(e.style.height=`0px`)},"data-open":({element:e})=>(o({element:e,open:d.val}),d.val)},l&&l()))}return{Collapsible:s}}function Ge(e,t={}){let{bau:n,css:r}=e,{div:i,ul:a,li:o,h3:s,button:c}=n.tags,l=r`
    & ul {
      display: inline-flex;
      flex-direction: column;
      justify-content: flex-start;
      padding: 0;
      list-style: none;
      & li {
        display: flex;
        flex-direction: column;
        padding: 0 0.5rem;
        margin: 0.2rem;
        overflow: hidden;
        border-radius: var(--global-radius);
        transition: all var(--transition-slow) ease-out;
        background-color: inherit;
        &:hover.solid {
          filter: brightness(var(--brightness-hover-always)) !important;
        }
        &:hover {
          filter: brightness(var(--brightness-hover));
        }
        & h3 {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin: 0;
          & button {
            width: 100%;
            border: none;
            background-color: inherit;
            text-align: left;
            font-size: large;
            cursor: pointer;
            color: inherit;
          }
        }
        & h3.active {
          font-weight: var(--font-weight-semibold);
        }
      }
    }
    & li:is(.plain, .outline)${K} h3::after {
      color: var(--accent-text);
    }
    & h3.solid${K}:hover {
      filter: brightness(var(--brightness-hover-always));
    }
  `;function u({size:r=t.size??`md`,variant:u=t.variant??`plain`,color:d=t.color??`neutral`,data:f=[],...p}={}){let{Collapsible:m}=We(e,{size:r,variant:u,color:d}),h=f.map(()=>n.state(!1)),g=e=>({open:t})=>t&&h.forEach((t,n)=>n!=e&&(t.val=!1));return i({class:[`accordion`,l,t?.class,p.class]},a(f.map((e,t)=>{let{Header:n,Content:a,name:l}=e,f=h[t];return o({class:[d,u,r]},m({Header:()=>s({class:()=>[f.val&&`active`]},c({type:`button`},n(e))),Content:()=>i({id:`bau-${l}`,"data-state":()=>f.val},a(e)),openState:f,onToggle:g(t)}))})))}return{Accordion:u}}var Ke=(e,t)=>{let{bau:n}=e,{div:r,p:i}=n.tags,a=[{name:`Item1`,Header:()=>`Item 1`,Content:()=>r(i(`Item 1 Content`))},{name:`Item2`,Header:()=>`Item 2`,Content:()=>r(i(`Item 2 Content`))}],{Accordion:o}=Ge(e,t);return{GridItem:e=>o({...e,data:a})}},qe=e=>{let{bau:t}=e,{div:n,p:r,section:i}=t.tags,a=[{name:`Item1`,Header:()=>`Item 1`,Content:()=>n(r(`Item 1 Content`))},{name:`Item2`,Header:()=>`Item 2`,Content:()=>n(r(`Item 2 Content`))}],{Accordion:o}=Ge(e,{color:`neutral`,variant:`outline`});return{Example:()=>i(o({data:a}))}},Je=`import accordion, { Accordion } from "@grucloud/bau-ui/accordion";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { div, p, section } = bau.tags;

  const accordionDefs: Accordion[] = [
    {
      name: "Item1",
      Header: () => "Item 1",
      Content: () => div(p("Item 1 Content")),
    },
    {
      name: "Item2",
      Header: () => "Item 2",
      Content: () => div(p("Item 2 Content")),
    },
  ];

  const { Accordion } = accordion(context, {
    color: "neutral",
    variant: "outline",
  });

  const Example = () => {
    return section(Accordion({ data: accordionDefs }));
  };

  return { Example };
};
`,Ye=e=>{let{bau:t}=e,{div:n,p:r}=t.tags;return[{name:`Item1`,Header:()=>`Item 1`,Content:()=>n(r(`Item 1 Content`))},{name:`Item2`,Header:()=>`Item 2`,Content:()=>n(r(`Item 2 Content`))}]},Xe={title:`Accordion`,package:`accordion`,description:`An accordion is a stacked list of headers that reveal or hide associated sections of content.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/accordion/accordion.js`,importStatement:`import accordion from "@grucloud/bau-ui/accordion";`,examples:[{title:`Simple`,description:`A simple accordion.`,code:Je,createComponent:qe},{title:`Customize with with fit-content`,description:`Customize the width of the accordion.`,code:`import accordion from "@grucloud/bau-ui/accordion";
import { Context } from "@grucloud/bau-ui/context";
import { createAccordionDefs } from "./accordion-definitions";

export default (context: Context) => {
  const { css } = context;

  const accordionDefs = createAccordionDefs(context);

  const { Accordion } = accordion(context, {
    color: "warning",
    class: css\`
      &.accordion {
        & ul {
          & li {
            width: fit-content;
          }
        }
      }
    \`,
  });

  const Example = () => {
    return Accordion({
      data: accordionDefs,
    });
  };

  return { Example };
};
`,createComponent:e=>{let{css:t}=e,n=Ye(e),{Accordion:r}=Ge(e,{color:`warning`,class:t`
      &.accordion {
        & ul {
          & li {
            width: fit-content;
          }
        }
      }
    `});return{Example:()=>r({data:n})}}},{title:`Customize the icon`,description:`Customize the icon with a cross.`,code:`import accordion from "@grucloud/bau-ui/accordion";
import { Context } from "@grucloud/bau-ui/context";

import { createAccordionDefs } from "./accordion-definitions";

export default (context: Context) => {
  const { css } = context;

  const accordionDefs = createAccordionDefs(context);
  const { Accordion } = accordion(context, {
    color: "success",
    variant: "outline",
    class: css\`
      &.accordion {
        & ul {
          & li {
            .header {
              justify-content: space-between;
              &.close::before {
                content: none;
                width: 0;
              }
              &.open::before {
                content: "";
                width: 0;
              }
              &::after {
                padding: 0.5rem;
                transition: transform var(--transition-fast) linear;
                line-height: 1rem;
              }
              &.close::after {
                content: "\\u203A";
                padding: 0.5rem;
              }
              &.open::after {
                content: "\\u203A";
                padding: 0.5rem;
                transform: rotate(90deg);
              }
            }
          }
        }
      }
    \`,
  });

  const Example = () => {
    return Accordion({
      data: accordionDefs,
    });
  };

  return { Example };
};
`,createComponent:e=>{let{css:t}=e,n=Ye(e),{Accordion:r}=Ge(e,{color:`success`,variant:`outline`,class:t`
      &.accordion {
        & ul {
          & li {
            .header {
              justify-content: space-between;
              &.close::before {
                content: none;
                width: 0;
              }
              &.open::before {
                content: "";
                width: 0;
              }
              &::after {
                padding: 0.5rem;
                transition: transform var(--transition-fast) linear;
                line-height: 1rem;
              }
              &.close::after {
                content: "\u203A";
                padding: 0.5rem;
              }
              &.open::after {
                content: "\u203A";
                padding: 0.5rem;
                transform: rotate(90deg);
              }
            }
          }
        }
      }
    `});return{Example:()=>r({data:n})}}}],gridItem:Ke},Ze=e=>{let{PageExample:t}=$(e);return{AccordionExamples:()=>t(Xe)}},Qe={danger:`⚠`,warning:`⚠`,success:`✔`,primary:`ⓘ`,neutral:`ⓘ`};function $e(e,t={}){let{bau:n,css:r}=e,{div:i,span:a}=n.tags,o=r`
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
      &:is(.plain, .outline)${K} .icon {
        color: var(--accent-text);
      }
      &.outline${K} {
        border: 1px solid var(--accent-border);
      }
    }
  `,{Button:s}=q(e),c=({onclick:e})=>s({"aria-label":`Close`,onclick:e,class:`button-close`},`✖`);function l(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:s=t.color??`neutral`,onRemove:l,...u},d]=V(e);return i({...u,class:[`alert`,`alert-${r}`,t.class,r,s,n,o,u.class],role:`alert`},a({class:`icon`,"aria-hidden":`true`},Qe[s]),i({class:`content`},d),l&&c({onclick:l}))}return{Alert:l}}var et=(e,t)=>{let{Alert:n}=$e(e,t);return{GridItem:e=>n({...e},`Alert ${t?.size??``} `)}},tt={title:`Alert`,package:`alert`,description:`An alert displays a short, important message in a way that attracts the user's attention without interrupting the user's task.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/alert/alert.js`,importStatement:`import alert from "@grucloud/bau-ui/alert";`,examples:[{title:`Default`,description:`A simple danger alert.`,code:`import alert from "@grucloud/bau-ui/alert";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { h4, p } = bau.tags;

  const { Alert } = alert(context, {
    color: "danger",
  });

  const Example = () =>
    Alert(
      h4("Something went wrong"),
      p("Error code ", 404),
      p("Status ", "Not Found")
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{h4:n,p:r}=t.tags,{Alert:i}=$e(e,{color:`danger`});return{Example:()=>i(n(`Something went wrong`),r(`Error code `,404),r(`Status `,`Not Found`))}}},{title:`Custom Alert `,description:`A custom alert.`,code:`import alert from "@grucloud/bau-ui/alert";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { css } = context;

  const { Alert } = alert(context, {
    color: "warning",
    class: css\`
      &.alert {
        border: 3px dotted !important;
        height: 80px;
      }
    \`,
  });

  const Example = () => Alert("Your coffee supply is getting low.");

  return { Example };
};
`,createComponent:e=>{let{css:t}=e,{Alert:n}=$e(e,{color:`warning`,class:t`
      &.alert {
        border: 3px dotted !important;
        height: 80px;
      }
    `});return{Example:()=>n(`Your coffee supply is getting low.`)}}}],gridItem:et},nt=e=>{let{PageExample:t}=$(e);return{AlertExamples:()=>t(tt)}},rt=(e,t={})=>{let{bau:n,css:r,keyframes:i}=e,{limit:a=10,deleteAfterDuration:o=15e3}=t,{div:s}=n.tags,c={inserting:i`
    0% { transform: scale(0.5); opacity: 0 }
    100% { transform: scale(1); opacity: 1 }
  `,removing:i`
    0% { transform: scale(1); opacity: 1 }
    100% { transform: scale(0); opacity: 0 }
  `},l={stack:r`
      /* Within the screen of a phone too */
      min-width: min(300px, calc(100vw - 2 * var(--global-spacing)));
      max-width: calc(100vw - 2 * var(--global-spacing));
      position: fixed;
      right: var(--global-spacing);
      top: var(--global-spacing);
      z-index: 10;
    `,item:r`
      margin: 0.2rem;
      padding: 0.2rem;
      display: flex;
      justify-content: flex-end;
      align-items: center;
      cursor: pointer;
      animation: ${c.inserting} var(--transition-slow) ease-out;
    `,leaving:r`
      animation: ${c.removing} var(--transition-slow) ease-out forwards;
    `},u=n.state([]),d=new Map,f=({id:e})=>d.get(e)?.leavingState.val===!1,p=e=>clearTimeout(d.get(e)?.timer),m=e=>{if(!f({id:e}))return;let t=d.get(e);clearTimeout(t.timer),t.timer=setTimeout(()=>g({id:e}),o)},h=e=>{p(e),d.delete(e);let t=u.val.findIndex(t=>t.id===e);t!=-1&&u.val.splice(t,1)},g=({id:e})=>{if(!f({id:e}))return;let t=d.get(e),{leavingState:n,element:r}=t;if(!r)return h(e);p(e),n.val=!0;let i=()=>d.get(e)===t&&h(e);r.addEventListener(`animationend`,i,{once:!0}),setTimeout(i,1e3),requestAnimationFrame(()=>r.getAnimations().length==0&&i())},_=({id:e,Component:t})=>{let r={id:e??Math.random().toString(10).split(`.`)[1],Component:t};h(r.id);let i=u.val.filter(f);i.length>=a&&g({id:i[0].id}),d.set(r.id,{leavingState:n.state(!1)}),u.val.push(r),m(r.id)},v=e=>{let{id:t}=e,n=d.get(t),{leavingState:r}=n,i=()=>g({id:t});return s({class:()=>[l.item,r.val&&l.leaving],inert:()=>r.val,onclick:i,onkeydown:e=>{e.key==`Escape`&&i()},onmouseenter:()=>p(t),onmouseleave:()=>m(t),bauCreated:({element:e})=>{n.element=e,e.addEventListener(`focusin`,()=>p(t)),e.addEventListener(`focusout`,()=>m(t))}},e.Component({onRemove:i}))};function y(e={}){return s({"aria-live":`polite`,bauUnmounted:()=>{d.forEach(({timer:e})=>clearTimeout(e)),d.clear(),u.val=[]},class:[l.stack,t?.class,e.class]},n.loop(u,s(),v))}return{AlertStack:y,add:_,remove:g}},it={title:`Alert Stack`,package:`alertStack`,description:`An alertStack displays alerts in a stack. alertStack(context) returns the stack and its controls: add() shows an alert, remove() takes one away.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/alertStack/alertStack.js`,importStatement:`import alertStack from "@grucloud/bau-ui/alertStack";`,examples:[{title:`Default`,description:`A simple alertStack.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import alert from "@grucloud/bau-ui/alert";
import alertStack from "@grucloud/bau-ui/alertStack";

export default (context: Context) => {
  const { tr, bau } = context;
  const { section } = bau.tags;

  // The stack, and add() to show an alert in it
  const { AlertStack, add } = alertStack(context, {
    deleteAfterDuration: 20e3,
  });
  const { Button } = button(context);
  const { Alert } = alert(context);

  const Example = () => {
    return section(
      AlertStack(),
      Button(
        {
          color: "success",
          variant: "outline",
          onclick: () =>
            add({
              // onRemove: a Close button, for the keyboard
              Component: ({ onRemove }) =>
                Alert(
                  { color: "success", onRemove },
                  tr("Infrastructure Created")
                ),
            }),
        },
        "Success Alert"
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{tr:t,bau:n}=e,{section:r}=n.tags,{AlertStack:i,add:a}=rt(e,{deleteAfterDuration:2e4}),{Button:o}=q(e),{Alert:s}=$e(e);return{Example:()=>r(i(),o({color:`success`,variant:`outline`,onclick:()=>a({Component:({onRemove:e})=>s({color:`success`,onRemove:e},t(`Infrastructure Created`))})},`Success Alert`))}}}]},at=e=>{let{PageExample:t}=$(e);return{AlertStackExamples:()=>t(it)}},ot={title:`Animate`,package:`animate`,description:`The animate component animates a child component.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/animate/animate.js`,importStatement:`import animate from "@grucloud/bau-ui/animate";`,examples:[{title:`Basic Example`,description:`A simple animation example.`,code:`import animate from "@grucloud/bau-ui/animate";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, keyframes } = context;
  const { section, div } = bau.tags;
  const { Animate } = animate(context);
  const { Button } = button(context);

  const hideRight = keyframes\`
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  \`;

  const Example = () => {
    const showState = bau.state(true);

    return section(
      Button(
        {
          onclick: () => {
            showState.val = !showState.val;
          },
        },
        () => (showState.val ? "Hide" : "Show")
      ),
      Animate(
        {
          animationHide: () => \`\${hideRight} 0.5s\`,
          animationShow: () => \`\${hideRight} 0.5s reverse\`,
        },
        () => div(showState.val ? "Ciao" : "Mondo")
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,keyframes:n}=e,{section:r,div:i}=t.tags,{Animate:a}=ae(e),{Button:o}=q(e),s=n`
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  `;return{Example:()=>{let e=t.state(!0);return r(o({onclick:()=>{e.val=!e.val}},()=>e.val?`Hide`:`Show`),a({animationHide:()=>`${s} 0.5s`,animationShow:()=>`${s} 0.5s reverse`},()=>i(e.val?`Ciao`:`Mondo`)))}}}},{title:`Component hide and show`,description:`Hide and show a component`,code:`import animate from "@grucloud/bau-ui/animate";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, keyframes } = context;
  const { section, div, input, label } = bau.tags;
  const { Animate } = animate(context);

  const fadeIn = keyframes\`
    to {
      transform: translateX(1rem);
      opacity: 0;
    }
  \`;

  const routeMap: any = {
    //
    one: () => div("ONE"),
    two: () => div("TWO"),
  };

  const Example = () => {
    const checkedState = bau.state("one");
    const oninput = ({ target }: { target: HTMLInputElement }) =>
      (checkedState.val = target.id);

    return section(
      label(
        "One",
        input({
          type: "radio",
          id: "one",
          name: "radio",
          checked: true,
          value: checkedState,
          oninput,
        })
      ),
      label(
        "Two",
        input({
          type: "radio",
          id: "two",
          name: "radio",
          value: checkedState,
          oninput,
        })
      ),
      Animate(
        {
          animationHide: () => \`\${fadeIn} 0.5s\`,
          animationShow: () => \`\${fadeIn} 0.5s reverse\`,
        },
        () => routeMap[checkedState.val]()
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,keyframes:n}=e,{section:r,div:i,input:a,label:o}=t.tags,{Animate:s}=ae(e),c=n`
    to {
      transform: translateX(1rem);
      opacity: 0;
    }
  `,l={one:()=>i(`ONE`),two:()=>i(`TWO`)};return{Example:()=>{let e=t.state(`one`),n=({target:t})=>e.val=t.id;return r(o(`One`,a({type:`radio`,id:`one`,name:`radio`,checked:!0,value:e,oninput:n})),o(`Two`,a({type:`radio`,id:`two`,name:`radio`,value:e,oninput:n})),s({animationHide:()=>`${c} 0.5s`,animationShow:()=>`${c} 0.5s reverse`},()=>l[e.val]()))}}}}]},st=e=>{let{PageExample:t}=$(e);return{AnimateExamples:()=>t(ot)}};function ct(e,t={}){let{bau:n,css:r,keyframes:i}=e,{div:a}=n.tags,o=r`
    background-color: var(--color-emphasis-200);
    position: relative;
    overflow: hidden;
    &::after {
      animation: 2s linear 0.5s infinite normal none running ${i`
    0% {
      transform: translateX(-100%);
    }
    50% {
      transform: translateX(100%);
    }
    100% {
      transform: translateX(100%);
    }
  `};
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.4),
        transparent
      );
      content: "";
      position: absolute;
      transform: translateX(-100%);
      inset: 0px;
    }
  `;function s(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:i=t.color??`neutral`,...s},c]=V(e);return a({...s,class:[`skeleton`,n,o,t?.class,s?.class]},c)}return{Skeleton:s}}function lt(e,t={}){let{bau:n,css:r}=e,{div:i,img:a}=n.tags,o=r`
    display: inline-flex;
    justify-content: center;
    align-items: center;
    position: relative;
    &.sm {
      width: 20px;
      height: 20px;
    }
    &.md {
      width: 40px;
      height: 40px;
    }
    &.lg {
      width: 60px;
      height: 60px;
    }
    & img {
      visibility: hidden;
      opacity: 0;
      transition: opacity var(--transition-slow) ease-in;
    }
    & .visible {
      visibility: visible;
      opacity: 1;
    }
    & .hide {
      display: none;
    }
  `;function s({size:s=t.size??`md`,variant:c=t.variant??`plain`,color:l=t.color??`neutral`,width:u=40,height:d=40,alt:f,...p}={}){let m=n.state(!0),h=n.state(!1),g=()=>m.val=!1,_=()=>{m.val=!1,h.val=!0},{Skeleton:v}=ct(e,{class:[r`
          position: absolute;
          top: 0;
          left: 0;
          height: ${d}px;
          width: ${u}px;
        `,t?.class,p.class]});return i({class:[o,t?.class,p.class]},()=>m.val&&v(),()=>h.val&&f,a({...p,alt:f,width:u,height:d,onload:g,onerror:_,class:()=>[!m.val&&`visible`,h.val&&`hide`,l,c,s,o,t?.class,p.class]}))}return{Avatar:s}}var ut=(e,t)=>{let{css:n}=e,{Avatar:r}=lt(e,{...t,class:n`
      > img {
        border-radius: 50%;
      }
    `});return{GridItem:e=>r({...e,src:`https://www.gravatar.com/avatar/00000000000000000000000000000000?d=robohash&f=y`,alt:`my avatar`})}},dt={title:`Avatar`,package:`avatar`,description:`The avatar component displays a small image or initial of a person.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/avatar/avatar.js`,importStatement:`import avatar from "@grucloud/bau-ui/avatar";`,examples:[{title:`Default`,description:`A simple avatar.`,code:`import avatar from "@grucloud/bau-ui/avatar";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section } = bau.tags;

  const { Avatar } = avatar(context, {
    class: css\`
      > img {
        background: var(--color-gray-100);
        border-radius: 50%;
      }
    \`,
  });

  const Example = () => {
    return section(
      Avatar({
        src: "https://www.gravatar.com/avatar/00000000000000000000000000000000?d=robohash&f=y",
        alt: "my avatar",
      })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r}=t.tags,{Avatar:i}=lt(e,{class:n`
      > img {
        background: var(--color-gray-100);
        border-radius: 50%;
      }
    `});return{Example:()=>r(i({src:`https://www.gravatar.com/avatar/00000000000000000000000000000000?d=robohash&f=y`,alt:`my avatar`}))}}},{title:`Not Found`,description:`An avatar defaulting to alt when the image is not found.`,code:`import avatar from "@grucloud/bau-ui/avatar";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section } = bau.tags;

  const { Avatar } = avatar(context, {
    class: css\`
      > img {
        background: var(--color-gray-100);
        border-radius: 50%;
      }
    \`,
  });

  const Example = () => {
    return section(
      Avatar({
        src: "https://platform-lookaside.fbsbx.com/platform/profilepic/?asid=10158898146978581&height=50&width=50&ext=1701028242&hash=AeQrP0Xi84kZRknM7_s",
        alt: "My Avatar",
      })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r}=t.tags,{Avatar:i}=lt(e,{class:n`
      > img {
        background: var(--color-gray-100);
        border-radius: 50%;
      }
    `});return{Example:()=>r(i({src:`https://platform-lookaside.fbsbx.com/platform/profilepic/?asid=10158898146978581&height=50&width=50&ext=1701028242&hash=AeQrP0Xi84kZRknM7_s`,alt:`My Avatar`}))}}}],gridItem:ut},ft=e=>{let{PageExample:t}=$(e);return{AvatarExamples:()=>t(dt)}};function pt(e,t){let{bau:n,css:r,window:i}=e,{dialog:a}=n.tags,o=r`
    width: fit-content;
    margin: 0;
    background: var(--background-color);
    border: none;
    box-shadow: var(--shadow-m);
    padding: 0rem;
    margin: 0rem;
    /* Fade in and out. "overlay" and "display" keep the dialog on screen
       while it fades out, after close() has already made the page usable */
    transition: opacity 0.3s ease-in-out, overlay 0.3s allow-discrete,
      display 0.3s allow-discrete;
    opacity: 0;
    &[open] {
      opacity: 1;
      @starting-style {
        opacity: 0;
      }
    }
  `,s,c,l=()=>{s.showModal();let e=c.getBoundingClientRect(),t=s.getBoundingClientRect();e.x<i.innerWidth/2?s.style.left=e.left+`px`:s.style.left=e.right-t.width+`px`,e.y<i.innerHeight/2?(s.style.top=e.top+e.height+`px`,s.style.height=Math.min(s.scrollHeight,i.innerHeight-e.top-e.height)+`px`):(s.style.top=Math.max(0,e.top-t.height)+`px`,s.scrollHeight>e.top&&(s.style.height=e.top+`px`))},u=()=>s.close();function d(...e){let[{contentEl:n,triggerEl:r,onClose:i,...l}]=V(e),u=a({...l,class:[`popover`,o,t?.class,l?.class],onclick:e=>{e.target===u&&u.close()},onclose:()=>i?.call()},n);return s=u,c=r,u}return{Popover:d,open:l,close:u}}var mt={sm:12,md:16,lg:24};function ht(e,t={}){let{bau:n,css:r,keyframes:i}=e,{svg:a,circle:o}=n.tagsNS(`http://www.w3.org/2000/svg`),s=r`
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
    &${K} {
      background-color: transparent;
    }
    &:is(.plain, .outline)${K} .path {
      stroke: var(--accent-text);
    }
    &.outline${K} {
      border: none;
    }
    &.solid${K} {
      background-color: transparent;
      & .path {
        stroke: var(--font-color-inverse);
      }
    }
  `;function c({size:e=t.size??`md`,color:n=t.color??`primary`,variant:r=t.variant??`outline`,visibility:i=!0,...c}={}){return a({"aria-label":`Loading`,...c,class:{deps:[i],renderProp:()=>e=>[`spinner`,s,n,r,e==0?``:`visibility`,t.class,c.class]},role:`progressbar`,width:mt[e],height:mt[e],viewBox:`0 0 50 50`},o({class:`path`,cx:`25`,cy:`25`,r:`20`,fill:`none`,"stroke-width":`5`}))}return{Spinner:c}}var gt=0;function _t(e,t={}){let{bau:n,css:r}=e,{div:i,li:a}=n.tags,{Button:o}=q(e),{List:s}=Y(e),c=r`
    position: relative;
    overflow: hidden;
    height: fit-content;
    & button {
      &::after {
        content: "\u25BC";
      }
      &.loading::after {
        display: none;
      }
    }
    & .content {
      display: flex;
      flex-direction: column;
      max-height: 100vh;
      overflow: hidden;
      & ul {
        border-width: 0px !important;
        overflow-y: scroll;
      }
      & input {
        padding: 0.8rem;
        margin: 0.3rem;
      }
    }

    /* For the form only */
    & .shadow {
      width: 1px;
      opacity: 0;
      left: 0;
      bottom: 0;
      position: absolute;
    }
    & .popover {
      overflow: hidden;
    }
    & button:is(.plain, .outline)${K}::after {
      color: var(--accent-text);
    }
  `;function l({size:r=t.size??`md`,variant:l=t.variant??`outline`,color:u=t.color??`neutral`,label:d,placeholder:f,Option:p,options:m,defaultOption:h,getOptionLabel:g,getOptionValue:_,onSelect:v=()=>{},id:y,required:b,name:x,loading:S,oninvalid:C,...w}){let{Input:T}=X(e,{variant:l,color:u,size:r}),{Spinner:E}=ht(e,{variant:l,color:u,size:r}),D=n.state(h),O=e=>D.val&&g(e)==g(D.val),k=n.state(``),A=n.state(!1),j=n.state(m),M=n.state(0),{Popover:N,...P}=pt(e),F=`${y??`autocomplete-${++gt}`}-listbox`,I=e=>`${F}-option-${e}`,L=()=>{P.open(),A.val=!0,k.val=``,j.val=m,M.val=m.findIndex(O);let e=ne.querySelector(`li.selected`);e&&(e.scrollIntoView({block:`center`}),V.scrollIntoView({block:`end`}))},R=()=>{P.close(),A.val=!1,M.val=0},ee=e=>{D.val=e,H.value=_(e),v(e)},z=({target:{value:e}})=>{k.val=e,M.val=0;let t=e.toLowerCase();j.val=m.filter(e=>g(e).toLowerCase().includes(t))},B=e=>{let t=M.val,n=j.val.length-1,r={ArrowDown:t<n?t+1:0,ArrowUp:t<=0?n:t-1};if(e.key in r)M.val=r[e.key],ne.querySelectorAll(`li`)[M.val]?.scrollIntoView({block:`center`});else if(e.key==`Enter`||e.key==`Escape`){let n=j.val[t];e.key==`Enter`&&n&&ee(n),R(),e.preventDefault()}},te=o({type:`button`,"aria-haspopup":`dialog`,"aria-expanded":()=>String(A.val),onclick:()=>U.open?R():L(),variant:l,color:u,size:r,class:[S==1&&`loading`],disabled:S},()=>D.val?g(D.val):d,()=>S==1&&E({visibility:S})),V=T({value:k,placeholder:f,autofocus:!0,type:`search`,autocomplete:`off`,autocapitalize:`none`,spellcheck:!1,role:`combobox`,"aria-label":d,"aria-autocomplete":`list`,"aria-controls":F,"aria-expanded":`true`,"aria-activedescendant":()=>j.val.length&&M.val>=0?I(M.val):``,oninput:z,onkeydown:B}),H=T({class:`shadow`,tabindex:-1,defaultValue:h&&_(h),required:b,oninvalid:C,"aria-hidden":`true`,name:x}),ne=i({class:[l,u,r,`content`]},V,()=>s({id:F,role:`listbox`,"aria-label":d,class:[l,u,r]},j.val.map((e,t)=>a({id:I(t),role:`option`,"aria-selected":()=>String(!!O(e)),class:()=>[M.val==t&&`active`,O(e)&&`selected`],onclick:()=>{ee(e),R()}},p(e))))),U=N({id:y,"aria-label":d,triggerEl:te,contentEl:ne,onClose:()=>A.val=!1});return h&&v(h),i({...w,class:[`autocomplete`,c,t.class,w.class]},te,H,U)}return{AutoComplete:l}}var vt=(e,t)=>{let{bau:n,css:r}=e,{div:i,span:a}=n.tags,{AutoComplete:o}=_t(e,t),s=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AF`,label:`Afghanistan`,phone:`93`}],c=e=>i({class:r`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},a(e.label),a(e.code));return{GridItem:e=>o({...e,options:s,Option:c,getOptionValue:({code:e})=>e,getOptionLabel:({label:e})=>e,label:`Country`,placeholder:`Search countries`,name:`country`,"aria-label":`country`})}},yt=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AF`,label:`Afghanistan`,phone:`93`}],bt={title:`Auto Complete`,package:`autocomplete`,description:`An autocomplete allows to search and select an item from a list.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/autocomplete/autocomplete.js`,importStatement:`import autocomplete from "@grucloud/bau-ui/autocomplete";`,examples:[{title:`Basic`,description:`A simple autocomplete.`,code:`import autocomplete from "@grucloud/bau-ui/autocomplete";
import button from "@grucloud/bau-ui/button";

import { Context } from "@grucloud/bau-ui/context";

const options = [
  { code: "AD", label: "Andorra", phone: "376" },
  { code: "AF", label: "Afghanistan", phone: "93" },
];

export default (context: Context) => {
  const { bau, css } = context;
  const { div, span, form, article, footer } = bau.tags;

  const { AutoComplete: Autocomplete } = autocomplete(context);
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });
  const Option = (option: any) =>
    div(
      {
        class: css\`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        \`,
      },
      span(option.label),
      span(option.code)
    );

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        Autocomplete({
          options,
          Option,
          getOptionValue: ({ code }: any) => code,
          getOptionLabel: ({ label }: any) => label,
          label: "Country",
          placeholder: "Search countries",
          name: "country",
        })
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{div:r,span:i,form:a,article:o,footer:s}=t.tags,{AutoComplete:c}=_t(e),{Button:l}=q(e,{variant:`outline`,color:`primary`}),u=e=>r({class:n`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},i(e.label),i(e.code));return{Example:()=>a({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},o(c({options:yt,Option:u,getOptionValue:({code:e})=>e,getOptionLabel:({label:e})=>e,label:`Country`,placeholder:`Search countries`,name:`country`})),s(l({type:`submit`},`Submit`)))}}},{title:`Loading Indicator`,description:`A autocomplete with a loading indicator.`,code:`import { Context } from "@grucloud/bau-ui/context";
import autocomplete from "@grucloud/bau-ui/autocomplete";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { form, article, footer, div, span } = bau.tags;

  const { Button } = button(context, { variant: "outline" });
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });
  const { AutoComplete: Autocomplete } = autocomplete(context);

  const Option = (option: any) =>
    div(
      {
        class: css\`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        \`,
      },
      span(option.flag),
      span(option.name.common)
    );

  const Example = () => {
    const dataState = bau.state([]);
    const loadingState = bau.state(false);
    const errorMessageState = bau.state("");

    async function fetchData({ url, transform = (x: any) => x }: any) {
      try {
        loadingState.val = true;
        const response = await fetch(url, {});
        if (response.ok) {
          const json = await response.json();
          dataState.val = transform(json);
        } else {
          errorMessageState.val = response.statusText;
        }
      } catch (error: any) {
        errorMessageState.val = error.message;
      } finally {
        loadingState.val = false;
      }
    }
    const fetchCountries = () =>
      fetchData({
        url: "https://restcountries.com/v3.1/all?fields=name,flag",
        transform: (data: any) =>
          data.sort((a: any, b: any) =>
            a.name.common.localeCompare(b.name.common)
          ),
      });

    fetchCountries();
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        {
          class: css\`
            display: flex;
            gap: 1rem;
          \`,
        },
        () =>
          Autocomplete({
            options: dataState.val,
            Option,
            getOptionValue: ({ name }: any) => name.common,
            getOptionLabel: ({ name }: any) => name.common,
            label: "Country",
            placeholder: "Search countries",
            name: "country",
            loading: loadingState.val,
          }),
        Button({ onclick: fetchCountries }, "Reload")
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{form:r,article:i,footer:a,div:o,span:s}=t.tags,{Button:c}=q(e,{variant:`outline`}),{Button:l}=q(e,{variant:`solid`,color:`primary`}),{AutoComplete:u}=_t(e),d=e=>o({class:n`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},s(e.flag),s(e.name.common));return{Example:()=>{let e=t.state([]),o=t.state(!1),s=t.state(``);async function f({url:t,transform:n=e=>e}){try{o.val=!0;let r=await fetch(t,{});if(r.ok){let t=await r.json();e.val=n(t)}else s.val=r.statusText}catch(e){s.val=e.message}finally{o.val=!1}}let p=()=>f({url:`https://restcountries.com/v3.1/all?fields=name,flag`,transform:e=>e.sort((e,t)=>e.name.common.localeCompare(t.name.common))});return p(),r({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i({class:n`
            display: flex;
            gap: 1rem;
          `},()=>u({options:e.val,Option:d,getOptionValue:({name:e})=>e.common,getOptionLabel:({name:e})=>e.common,label:`Country`,placeholder:`Search countries`,name:`country`,loading:o.val}),c({onclick:p},`Reload`)),a(l({type:`submit`},`Submit`)))}}}},{title:`Default Option`,description:`A autocomplete with a default option.`,code:`import { Context } from "@grucloud/bau-ui/context";
import autocomplete from "@grucloud/bau-ui/autocomplete";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { form, article, footer, div, span } = bau.tags;

  const { AutoComplete: Autocomplete } = autocomplete(context);
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const defaultCode = "AD";

  const options = [
    { code: "AD", label: "Andorra", phone: "376" },
    { code: "AF", label: "Afghanistan", phone: "93" },
  ];

  const Option = (option: any) =>
    div(
      {
        class: css\`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        \`,
      },
      span(option.label),
      span(option.code)
    );

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        Autocomplete({
          options,
          Option,
          defaultOption: options.find(({ code }) => code == defaultCode),
          getOptionValue: ({ code }: any) => code,
          getOptionLabel: ({ label }: any) => label,
          label: "Country",
          placeholder: "Search countries",
          name: "country",
        })
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{form:r,article:i,footer:a,div:o,span:s}=t.tags,{AutoComplete:c}=_t(e),{Button:l}=q(e,{variant:`outline`,color:`primary`}),u=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AF`,label:`Afghanistan`,phone:`93`}],d=e=>o({class:n`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},s(e.label),s(e.code));return{Example:()=>r({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i(c({options:u,Option:d,defaultOption:u.find(({code:e})=>e==`AD`),getOptionValue:({code:e})=>e,getOptionLabel:({label:e})=>e,label:`Country`,placeholder:`Search countries`,name:`country`})),a(l({type:`submit`},`Submit`)))}}},{title:`URL State`,description:`A autocomplete with the state in the URL`,code:`import { Context } from "@grucloud/bau-ui/context";
import autocomplete from "@grucloud/bau-ui/autocomplete";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { form, article, footer, div, span } = bau.tags;

  const { AutoComplete: Autocomplete } = autocomplete(context);
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const options = [
    { code: "AD", label: "Andorra", phone: "376" },
    { code: "AF", label: "Afghanistan", phone: "93" },
  ];

  const Option = (option: any) =>
    div(
      {
        class: css\`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        \`,
      },
      span(option.label),
      span(option.code)
    );

  const autocompleteName = "country";

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    const search = new URLSearchParams(window.location.search);
    const defaultCode = search.get("country");

    const getOptionValue = ({ code }: any) => code;

    const onSelect = (option: any) => {
      const search = new URLSearchParams(window.location.search);
      search.delete(autocompleteName);
      search.append(autocompleteName, getOptionValue(option));
      window.history.replaceState(
        "",
        "",
        \`?\${search.toString()}\${window.location.hash}\`
      );
    };

    return form(
      { onsubmit },
      article(
        Autocomplete({
          name: autocompleteName,
          options,
          Option,
          defaultOption: options.find(({ code }) => code == defaultCode),
          getOptionValue: ({ code }: any) => code,
          getOptionLabel: ({ label }: any) => label,
          label: "Country",
          placeholder: "Search countries",
          onSelect,
        })
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{form:r,article:i,footer:a,div:o,span:s}=t.tags,{AutoComplete:c}=_t(e),{Button:l}=q(e,{variant:`outline`,color:`primary`}),u=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AF`,label:`Afghanistan`,phone:`93`}],d=e=>o({class:n`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},s(e.label),s(e.code)),f=`country`;return{Example:()=>{let e=e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))},t=new URLSearchParams(window.location.search).get(`country`),n=({code:e})=>e;return r({onsubmit:e},i(c({name:f,options:u,Option:d,defaultOption:u.find(({code:e})=>e==t),getOptionValue:({code:e})=>e,getOptionLabel:({label:e})=>e,label:`Country`,placeholder:`Search countries`,onSelect:e=>{let t=new URLSearchParams(window.location.search);t.delete(f),t.append(f,n(e)),window.history.replaceState(``,``,`?${t.toString()}${window.location.hash}`)}})),a(l({type:`submit`},`Submit`)))}}}}],gridItem:vt},xt=e=>{let{PageExample:t}=$(e);return{AutocompleteExamples:()=>t(bt)}};function St(e,t={}){let{bau:n,css:r}=e,{span:i}=n.tags,a=r`
    position: relative;
    & span {
      position: absolute;
      display: flex;
      align-items: center;
      justify-content: center;
      top: 0;
      right: 0;
      font-size: 0.75rem;
      font-weight: 600;
      transform: scale(1) translate(100%, -50%);
      transform-origin: 100% 0%;
      padding: 0.2rem;
      border-radius: 1rem;
      min-width: 1rem;
      height: 1rem;
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,content:s,...c},l]=V(e);return i({...c,class:[`badge`,a,t?.class,c?.class]},i({class:[o,r,n]},s),l)}return{Badge:o}}var Ct=(e,t)=>{let{Badge:n}=St(e,t);return{GridItem:(e,{index:t})=>n({...e,content:`${t*100}`},`☏`)}},wt={title:`Badge`,package:`badge`,description:`The badge component displays a number on the top right corner of an icon`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/badge/badge.js`,importStatement:`import badge from "@grucloud/bau-ui/badge";`,examples:[{title:`Default`,description:`A simple badge.`,code:`import badge from "@grucloud/bau-ui/badge";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { Badge } = badge(context);

  const Example = () => {
    return section(Badge({ content: "10" }, "\\u260F"));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{Badge:r}=St(e);return{Example:()=>n(r({content:`10`},`☏`))}}}],gridItem:Ct},Tt=e=>{let{PageExample:t}=$(e);return{BadgeExamples:()=>t(wt)}};function Et(e,t={}){let{bau:n,css:r,config:i}=e,{nav:a,ul:o,li:s,span:c}=n.tags,{separator:l=`〉`}=t,{Button:u}=q(e),d=r`
    list-style: none;
    display: flex;
    align-items: center;
    padding-left: 0;
    margin: 0;
    & li {
      display: flex;
      align-items: center;
      font-size: 0.9rem;
      &::after {
        /* Shown, not read: the list tells the structure */
        content: "${l}" / "";
        padding: 0.5rem;
      }
      &:last-child {
        &::after {
          content: "";
        }
      }
      > a,
      span {
        display: flex;
        text-decoration: none;
        border-radius: var(--global-radius);
        padding: 0.5rem;
        &:hover {
          background-color: var(--color-emphasis-100);
        }
      }
    }
  `;function f({size:e=t.size??`md`,variant:n=t.variant??`plain`,color:r=t.color??`neutral`,items:l,...f}){return a({"aria-label":`Breadcrumb`},o({...f,class:[d,t?.class,f?.class]},l.map(({href:t,name:a},o)=>s((t==null?c:u)({"aria-current":o==l.length-1?`page`:void 0,href:t==null?void 0:`${i?.base??``}${t}`,color:r,variant:n,size:e,class:[r,n,e]},a)))))}return{Breadcrumbs:f}}var Dt=(e,t)=>{let n={items:[{href:`/`,name:`⌂`},{name:`Dir`,href:`/dir`},{href:`/dir/subdir`,name:`SubDir`}]},{Breadcrumbs:r}=Et(e,t);return{GridItem:e=>r({...e,...n})}},Ot={title:`Breadcrumbs`,package:`breadcrumbs`,description:`The breadcrumbs component is an horizonal bar for navigation between pages`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/breadcrumbs/breadcrumbs.js`,importStatement:`import breadcrumbs from "@grucloud/bau-ui/breadcrumbs";`,examples:[{title:`Default`,description:`A simple breadcrumbs.`,code:`import { Context } from "@grucloud/bau-ui/context";
import breadcrumbs, {
  type BreadcrumbsProps,
} from "@grucloud/bau-ui/breadcrumbs";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const breadcrumbsProps: BreadcrumbsProps = {
    items: [
      {
        href: "/",
        name: "\\u2302",
      },
      { name: "Dir", href: "/dir" },
      { href: "/dir/subdir", name: "SubDir" },
    ],
  };

  const { Breadcrumbs } = breadcrumbs(context, {
    variant: "outline",
    color: "neutral",
  });

  const Example = () => {
    return section(
      //
      Breadcrumbs(breadcrumbsProps)
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,r={items:[{href:`/`,name:`⌂`},{name:`Dir`,href:`/dir`},{href:`/dir/subdir`,name:`SubDir`}]},{Breadcrumbs:i}=Et(e,{variant:`outline`,color:`neutral`});return{Example:()=>n(i(r))}}},{title:`Separator`,description:`A breadcrumbs with a custom separator.`,code:`import { Context } from "@grucloud/bau-ui/context";
import breadcrumbs, {
  type BreadcrumbsProps,
} from "@grucloud/bau-ui/breadcrumbs";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const breadcrumbsProps: BreadcrumbsProps = {
    items: [
      {
        href: "/",
        name: "\\u2302",
      },
      { name: "Dir", href: "/dir" },
      { href: "/dir/subdir", name: "SubDir" },
    ],
  };

  const { Breadcrumbs } = breadcrumbs(context, {
    variant: "plain",
    color: "neutral",
    separator: "/",
  });

  const Example = () => {
    return section(
      //
      Breadcrumbs(breadcrumbsProps)
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,r={items:[{href:`/`,name:`⌂`},{name:`Dir`,href:`/dir`},{href:`/dir/subdir`,name:`SubDir`}]},{Breadcrumbs:i}=Et(e,{variant:`plain`,color:`neutral`,separator:`/`});return{Example:()=>n(i(r))}}}],gridItem:Dt},kt=e=>{let{PageExample:t}=$(e);return{BreadcrumbExamples:()=>t(Ot)}},At=(e,t={})=>{let{Button:n}=q(e,t);return{GridItem:e=>n({...e},`${e.variant} ${e.color} ${t.size??``}`)}},jt={title:`Button`,package:`button`,description:`The button component.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/button/button.js`,importStatement:`import button from "@grucloud/bau-ui/button";`,examples:[{title:`Solid Button`,description:`A simple button.`,code:`import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { Button } = button(context, { color: "primary", variant: "outline" });

  const Example = () => {
    const onclick = () => {
      alert("Click");
    };

    return section(
      //
      Button({ onclick }, "Click me")
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{Button:r}=q(e,{color:`primary`,variant:`outline`});return{Example:()=>n(r({onclick:()=>{alert(`Click`)}},`Click me`))}}},{title:`Disabled Button`,description:`A disabled button.`,code:`import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { Button } = button(context, { color: "primary", variant: "outline" });

  const Example = () => {
    const onclick = () => {
      alert("Click");
    };

    return section(
      //
      Button({ disabled: true, onclick }, "Click me")
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{Button:r}=q(e,{color:`primary`,variant:`outline`});return{Example:()=>n(r({disabled:!0,onclick:()=>{alert(`Click`)}},`Click me`))}}}],gridItem:At},Mt=e=>{let{PageExample:t}=$(e);return{ButtonExamples:()=>t(jt)}};function Nt(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,a=r`
    display: inline-flex;
    box-sizing: border-box;
    border-radius: var(--global-radius);
    & .button:not(:last-child) {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
    & .button:not(:first-child) {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
    &.button-group${K} {
      & .button:not(:last-child) {
        border-right: 1px solid var(--accent-text) !important;
      }
      & .button:not(:first-child) {
        border-left: 1px solid var(--accent-text) !important;
      }
    }

    &.button-group.outline${K} {
      border: none;
    }

    &.button-group.solid${K} {
      & .button:not(:last-child) {
        border-right: 1px solid var(--accent-lightest) !important;
      }
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...s},c]=V(e);return i({role:`group`,...s,class:[`button-group`,r,o,n,a,t?.class,s?.class]},c)}return{ButtonGroup:o}}var Pt=(e,t)=>{let n=[`ONE`,`TWO`,`THREE`],{Button:r}=q(e,t),{ButtonGroup:i}=Nt(e,t);return{GridItem:e=>i({...e},n.map(t=>r(e,t)))}},Ft={title:`Button`,package:`buttonGroup`,description:`The buttonGroup component groups button together.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/buttonGroup/buttonGroup.js`,importStatement:`import buttonGroup from "@grucloud/bau-ui/buttonGroup";`,examples:[{title:`Default`,description:`A simple buttonGroup.`,code:`import buttonGroup from "@grucloud/bau-ui/buttonGroup";
import button from "@grucloud/bau-ui/button";

import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const groups = ["ONE", "TWO", "THREE"];

  const color = "primary";
  const variant = "solid";

  const { Button } = button(context, { color, variant });
  const { ButtonGroup } = buttonGroup(context, { color, variant });

  const Example = () => {
    const onClick = (group: string) => (_event: any) => {
      alert(group);
    };

    return section(
      ButtonGroup(
        groups.map((group) => Button({ onclick: onClick(group) }, group))
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,r=[`ONE`,`TWO`,`THREE`],i=`primary`,a=`solid`,{Button:o}=q(e,{color:i,variant:a}),{ButtonGroup:s}=Nt(e,{color:i,variant:a});return{Example:()=>{let e=e=>t=>{alert(e)};return n(s(r.map(t=>o({onclick:e(t)},t))))}}}}],gridItem:Pt},It=e=>{let{PageExample:t}=$(e);return{ButtonGroupExamples:()=>t(Ft)}};function Lt(e,t={}){let{bau:n,css:r}=e,{input:i}=n.tags,a=r`
    padding: 0.3rem;
    border-radius: var(--global-radius);
    border: none;
    /* WCAG 2.5.8, the size of a target */
    min-height: 24px;
    &.calendar${K} {
      accent-color: var(--accent);
    }
    &:hover {
      filter: brightness(var(--brightness-hover));
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...s},c]=V(e);return i({...s,type:`date`,class:[`calendar`,a,o,r,n,t?.class,s?.class]},c)}return{Calendar:o}}var Rt=(e,t)=>{let{Calendar:n}=Lt(e,t),r=({props:e={},options:t={}})=>`myinput-gallery-${e.color??t.color}-${e.variant??t.variant}-${e.size??t.size}`;return{GridItem:e=>n({"aria-label":r({props:e,options:t}),...e})}},zt={title:`Calendar`,package:`calendar`,description:`The calendar component uses the native input date type.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/calendar/calendar.js`,importStatement:`import calendar from "@grucloud/bau-ui/calendar";`,examples:[{title:`Uncontrolled Calendar`,description:`A simple calendar.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import calendar from "@grucloud/bau-ui/calendar";

export default (context: Context) => {
  const { bau } = context;
  const { form, footer, article, label } = bau.tags;

  const { Calendar } = calendar(context);
  const { Button: ButtonSubmit } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        label(
          "Start date:",
          Calendar({
            name: "start",
            min: "2023-01-01",
            max: "2024-12-31",
            required: true,
          })
        )
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,footer:r,article:i,label:a}=t.tags,{Calendar:o}=Lt(e),{Button:s}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>n({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i(a(`Start date:`,o({name:`start`,min:`2023-01-01`,max:`2024-12-31`,required:!0}))),r(s({type:`submit`},`Submit`)))}}},{title:`Controlled Calendar`,description:`A controlled calendar.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import calendar from "@grucloud/bau-ui/calendar";

export default (context: Context) => {
  const { bau } = context;
  const { form, footer, article, label } = bau.tags;

  const { Calendar } = calendar(context);
  const { Button: ButtonSubmit } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const calendarState = bau.state("2023-08-08");

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        label(
          "Start date:",
          Calendar({
            name: "start",
            min: "2023-01-01",
            max: "2024-12-31",
            oninput: (event: any) => {
              calendarState.val = event.target.value;
            },
          })
        )
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,footer:r,article:i,label:a}=t.tags,{Calendar:o}=Lt(e),{Button:s}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=t.state(`2023-08-08`);return n({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i(a(`Start date:`,o({name:`start`,min:`2023-01-01`,max:`2024-12-31`,oninput:t=>{e.val=t.target.value}}))),r(s({type:`submit`},`Submit`)))}}}}],gridItem:Rt},Bt=e=>{let{PageExample:t}=$(e);return{CalendarExamples:()=>t(zt)}};function Vt(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,a=r`
    display: inline-block;
    position: relative;
    overflow: hidden;
    & img {
      object-fit: contain;
    }
    & .control {
      z-index: 1;
      position: absolute;
      padding: 0.5rem;
      cursor: pointer;
      top: 50%;
      transform: translateY(-50%);
    }
    & .control-next {
      right: 0;
    }
    & .track {
      display: flex;
      flex-direction: row;
      transition: all var(--transition-slow);
    }
  `,o=({className:e,label:t,onclick:n,content:r})=>{let a=Ve(r);return a&&!a.hasAttribute(`aria-label`)&&a.setAttribute(`aria-label`,t),i({class:[`control`,e],onclick:n,...!a&&{role:`button`,tabindex:`0`,"aria-label":t,onkeydown:He(n)}},r)};function s({size:e=t.size??`md`,variant:r=t.variant??`plain`,color:s=t.color??`neutral`,slides:c,Slide:l,Previous:u,Next:d,...f}){let p=n.state(0),m=e=>()=>{p.val=(p.val+e+c.length)%c.length},h=i({class:`track`,style:()=>`transform: translateX(${-100*p.val}%);`},c.map((e,t)=>{let n=l(e,t);return n.setAttribute(`role`,`group`),n.setAttribute(`aria-roledescription`,`slide`),n.setAttribute(`aria-label`,`${t+1} of ${c.length}`),n}));return n.derive(()=>[...h.children].forEach((e,t)=>e.inert=t!=p.val)),i({role:`region`,"aria-roledescription":`carousel`,"aria-label":`Carousel`,...f,class:[`carousel`,e,a,t?.class,f?.class]},o({className:`control-previous`,label:`Previous slide`,onclick:m(-1),content:u()}),o({className:`control-next`,label:`Next slide`,onclick:m(1),content:d()}),h)}return{Carousel:s}}var Ht=[{src:`https://picsum.photos/seed/bau1/200/200`},{src:`https://picsum.photos/seed/bau2/200/200`},{src:`https://picsum.photos/seed/bau3/200/200`}],Ut={title:`Carousel`,package:`carousel`,description:`The carousel component displays images once at a time.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/carousel/carousel.js`,importStatement:`import carousel from "@grucloud/bau-ui/carousel";`,examples:[{title:`Simple Carousel`,description:`A simple carousel displaying a few random pictures.`,code:`import carousel from "@grucloud/bau-ui/carousel";
import button from "@grucloud/bau-ui/button";

import { Context } from "@grucloud/bau-ui/context";

const slides: any[] = [
  { src: "https://picsum.photos/seed/bau1/200/200" },
  { src: "https://picsum.photos/seed/bau2/200/200" },
  { src: "https://picsum.photos/seed/bau3/200/200" },
];

export default (context: Context) => {
  const { bau, css } = context;
  const { section, img } = bau.tags;

  const { Button } = button(context, {
    class: css\`
      &.button {
        opacity: 0.4;
        &:hover {
          opacity: 1;
        }
      }
    \`,
  });

  const Slide = ({ src }: any) => img({ src });

  const { Carousel } = carousel(context, {
    class: css\`
      width: 200px;
      height: 200px;
      & img {
        width: 200px;
        height: 200px;
      }
    \`,
  });

  const Previous = () => Button("\\u25C0");
  const Next = () => Button("\\u25B6");

  const Example = () => {
    return section(
      //
      Carousel({ slides, Slide, Previous, Next })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,img:i}=t.tags,{Button:a}=q(e,{class:n`
      &.button {
        opacity: 0.4;
        &:hover {
          opacity: 1;
        }
      }
    `}),o=({src:e})=>i({src:e}),{Carousel:s}=Vt(e,{class:n`
      width: 200px;
      height: 200px;
      & img {
        width: 200px;
        height: 200px;
      }
    `}),c=()=>a(`◀`),l=()=>a(`▶`);return{Example:()=>r(s({slides:Ht,Slide:o,Previous:c,Next:l}))}}}]},Wt=e=>{let{PageExample:t}=$(e);return{CarouselExamples:()=>t(Ut)}};function Gt(e,t={}){let{bau:n,css:r}=e,{span:i}=n.tags,a=r`
    display: inline-flex;
    align-items: center;
    flex-grow: 0;
    box-sizing: border-box;
    gap: 0.5rem;
    border-radius: var(--global-radius);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    &.clickable {
      cursor: pointer;
      /* A target of 24px at least, WCAG 2.5.8 */
      min-height: 24px;
    }
    &.sm {
      padding: 0rem 0.4rem;
    }
    &.md {
      padding: 0.2rem 0.5rem;
    }
    &.lg {
      padding: 0.3rem 1rem;
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:o=t.color??`neutral`,onclick:s,...c},l]=V(e);return i({...s&&{role:`button`,tabindex:`0`,onkeydown:He(e=>e.currentTarget.click())},...c,onclick:s,class:[`chip`,t.class,n,r,o,s&&`clickable`,a,c.class]},l)}return{Chip:o}}var Kt=(e,t)=>{let{Chip:n}=Gt(e,t);return{GridItem:e=>n({...e},`Chip ${e.color} ${e.variant} ${e.size??``}`)}},qt={title:`Chip`,package:`chip`,description:`The chip component displays text that needs to stand out and get noticed. `,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/chip/chip.js`,importStatement:`import chip from "@grucloud/bau-ui/chip";`,examples:[{title:`Default`,description:`A simple chip.`,code:`import chip from "@grucloud/bau-ui/chip";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { Chip } = chip(context, { variant: "outline", color: "primary" });

  const Example = () => {
    return section(
      //
      Chip("My Chip")
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{Chip:r}=Gt(e,{variant:`outline`,color:`primary`});return{Example:()=>n(r(`My Chip`))}}},{title:`Custom`,description:`A custom chip.`,code:`import chip from "@grucloud/bau-ui/chip";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section } = bau.tags;

  const { Chip } = chip(context, {
    class: css\`
      &.chip {
        font-weight: 700;
        font-size: 0.7rem;
        border-radius: 0.8rem;
        padding-inline: 0.5rem;
        padding-block: 0.2rem;
        text-transform: uppercase;
      }
    \`,
    variant: "solid",
    color: "primary",
  });

  const Example = () => {
    return section(
      //
      Chip("My Custom Chip")
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r}=t.tags,{Chip:i}=Gt(e,{class:n`
      &.chip {
        font-weight: 700;
        font-size: 0.7rem;
        border-radius: 0.8rem;
        padding-inline: 0.5rem;
        padding-block: 0.2rem;
        text-transform: uppercase;
      }
    `,variant:`solid`,color:`primary`});return{Example:()=>r(i(`My Custom Chip`))}}}],gridItem:Kt},Jt=e=>{let{PageExample:t}=$(e);return{ChipExamples:()=>t(qt)}};function Yt(e,t={}){let{bau:n,css:r}=e,{input:i}=n.tags,a=r`
    margin: 0.5rem;
    width: 1.5rem;
    height: 1.5rem;
    border-radius: var(--global-radius);
    appearance: none;
    outline: none;
    box-sizing: border-box;
    transition: all var(--transition-fast) ease-in-out;
    box-shadow: var(--shadow-s);
    position: relative;
    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 2px;
    }
    &:hover {
      transform: scale(1.05);
      filter: brightness(var(--brightness-hover));
    }
    &:hover.solid {
      filter: brightness(var(--brightness-hover-always));
    }
    &:indeterminate::after {
      content: "\u2796";
      opacity: 1;
    }
    &:disabled {
      border: 2px dashed var(--color-gray-500);
    }
    &:checked::after {
      content: "\u2716";
      opacity: 1;
    }
    &::after {
      content: "";
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      transition: all var(--transition-fast) ease-in-out;
      opacity: 0;
    }
    &.sm {
      width: 1rem;
      height: 1rem;
    }
    &.sm::after {
      font-size: 0.9rem;
    }
    &.md {
      width: 1.5rem;
      height: 1.5rem;
    }
    &.md::after {
      font-size: 1.2rem;
    }
    &.lg {
      width: 2rem;
      height: 2rem;
    }
    &.lg::after {
      font-size: 1.6rem;
    }
  `;function o({size:e=t.size??`md`,variant:n=t.variant??`plain`,color:r=t.color??`neutral`,...o}={}){return i({type:`checkbox`,...o,class:[a,r,n,e,t?.class,o?.class]})}return{Checkbox:o}}var Xt=(e,t)=>{let{bau:n,css:r}=e,{label:i}=n.tags,{Checkbox:a}=Yt(e,t);return{GridItem:e=>i({class:r`
          display: flex;
          border: 1px dotted var(--color-emphasis-200);
          font-size: smaller;
          align-items: center;
          justify-content: space-between;
          color: var(--color-content-secondary);
          padding: 0.2rem;
        `},`${e.color} ${e.variant} ${e.size??``}`,a({id:`myCheckbox-gallery-${e.color}-${e.variant}-${e.size}`,name:`myCheckbox-gallery-${e.color}-${e.variant}`,...e}))}},Zt={title:`Checkbox`,package:`checkbox`,description:`The checkbox component uses the native input date type.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/checkbox/checkbox.js`,importStatement:`import checkbox from "@grucloud/bau-ui/checkbox";`,examples:[{title:`Uncontrolled checkbox`,description:`An uncontrolled checkbox.`,code:`import checkbox from "@grucloud/bau-ui/checkbox";
import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { label, footer, article, form } = bau.tags;

  const { Checkbox } = checkbox(context, { color: "neutral", variant: "outline" });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      {
        onsubmit,
        class: css\`
          display: inline-flex;
          flex-direction: column;
          gap: 1rem;
          & article {
            display: inline-flex;
            flex-direction: column;
          }
          & label {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            font-size: smaller;
            align-items: center;
            gap: 1rem;
          }
        \`,
      },
      article(
        label(
          "My Checkbox",
          Checkbox({
            name: "my-checkbox-uncontrolled",
          })
        ),
        label(
          "My Checkbox with default",
          Checkbox({
            name: "my-checkbox-uncontrolled-default",
            defaultChecked: "on",
          })
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{label:r,footer:i,article:a,form:o}=t.tags,{Checkbox:s}=Yt(e,{color:`neutral`,variant:`outline`}),{Button:c}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>o({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))},class:n`
          display: inline-flex;
          flex-direction: column;
          gap: 1rem;
          & article {
            display: inline-flex;
            flex-direction: column;
          }
          & label {
            display: flex;
            flex-direction: row;
            justify-content: space-between;
            font-size: smaller;
            align-items: center;
            gap: 1rem;
          }
        `},a(r(`My Checkbox`,s({name:`my-checkbox-uncontrolled`})),r(`My Checkbox with default`,s({name:`my-checkbox-uncontrolled-default`,defaultChecked:`on`}))),i(c({type:`submit`},`Submit`)))}}},{title:`Controlled checkbox`,description:`A controlled checkbox.`,code:`import { Context } from "@grucloud/bau-ui/context";
import checkbox from "@grucloud/bau-ui/checkbox";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { form, article, footer, label } = bau.tags;

  const { Checkbox } = checkbox(context, { color: "neutral", variant: "outline" });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const checkboxState = bau.state(false);

    const onChange = (event: any) => (checkboxState.val = event.target.checked);

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        label(
          {
            class: css\`
              display: inline-flex;
              font-size: smaller;
              align-items: center;
              justify-content: space-between;
              color: var(--color-content-secondary);
              gap: 1rem;
            \`,
          },
          "My Checkbox",
          Checkbox({
            name: "myCheckbox",
            checked: checkboxState,
            onchange: onChange,
          })
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{form:r,article:i,footer:a,label:o}=t.tags,{Checkbox:s}=Yt(e,{color:`neutral`,variant:`outline`}),{Button:c}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=t.state(!1);return r({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i(o({class:n`
              display: inline-flex;
              font-size: smaller;
              align-items: center;
              justify-content: space-between;
              color: var(--color-content-secondary);
              gap: 1rem;
            `},`My Checkbox`,s({name:`myCheckbox`,checked:e,onchange:t=>e.val=t.target.checked}))),a(c({type:`submit`},`Submit`)))}}}},{title:`Indeterminate checkbox`,description:`An indeterminate checkbox.`,code:`import checkbox from "@grucloud/bau-ui/checkbox";
import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { label, footer, article, form } = bau.tags;

  const { Checkbox } = checkbox(context, { color: "neutral", variant: "outline" });

  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const { Button: ButtonSubmit } = button(context, {
    variant: "solid",
    color: "primary",
  });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };
    const onclickIndeterminate = (_event: any) => {
      const checkboxEl = window.document.getElementById("my-checkbox");
      if (checkboxEl) {
        // @ts-ignore
        checkboxEl.indeterminate = !checkboxEl.indeterminate;
      }
    };
    return form(
      {
        onsubmit,
        class: css\`
          display: inline-flex;
          flex-direction: column;
          gap: 1rem;
          & label {
            display: inline-flex;
            flex-direction: row;
            font-size: smaller;
            align-items: center;
            gap: 1rem;
          }
        \`,
      },
      article(
        label(
          "My Checkbox",
          Checkbox({
            id: "my-checkbox",
            name: "my-checkbox",
          })
        ),
        Button({ onclick: onclickIndeterminate }, "Toggle Indeterminate")
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{label:r,footer:i,article:a,form:o}=t.tags,{Checkbox:s}=Yt(e,{color:`neutral`,variant:`outline`}),{Button:c}=q(e,{variant:`outline`,color:`primary`}),{Button:l}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>o({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))},class:n`
          display: inline-flex;
          flex-direction: column;
          gap: 1rem;
          & label {
            display: inline-flex;
            flex-direction: row;
            font-size: smaller;
            align-items: center;
            gap: 1rem;
          }
        `},a(r(`My Checkbox`,s({id:`my-checkbox`,name:`my-checkbox`})),c({onclick:e=>{let t=window.document.getElementById(`my-checkbox`);t&&(t.indeterminate=!t.indeterminate)}},`Toggle Indeterminate`)),i(l({type:`submit`},`Submit`)))}}},{title:`State in URL`,description:`Checkbox states in URL`,code:`import { Context } from "@grucloud/bau-ui/context";
import checkbox from "@grucloud/bau-ui/checkbox";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css, window } = context;
  const { form, article, footer, label } = bau.tags;

  const checkboxName = "myCheckbox";

  const { Checkbox } = checkbox(context, { color: "neutral", variant: "outline" });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const search = new URLSearchParams(window.location.search);

    const onChange = (event: any) => {
      const search = new URLSearchParams(window.location.search);
      search.delete(event.target.name);
      search.append(event.target.name, event.target.checked);
      window.history.replaceState(
        "",
        "",
        \`?\${search.toString()}\${window.location.hash}\`
      );
    };

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        label(
          {
            class: css\`
              display: inline-flex;
              font-size: smaller;
              align-items: center;
              justify-content: space-between;
              color: var(--color-content-secondary);
              gap: 1rem;
            \`,
          },
          "My Checkbox",
          Checkbox({
            name: checkboxName,
            defaultChecked: search.get(checkboxName) == "true" ? true : false,
            onchange: onChange,
          })
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n,window:r}=e,{form:i,article:a,footer:o,label:s}=t.tags,c=`myCheckbox`,{Checkbox:l}=Yt(e,{color:`neutral`,variant:`outline`}),{Button:u}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=new URLSearchParams(r.location.search);return i({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},a(s({class:n`
              display: inline-flex;
              font-size: smaller;
              align-items: center;
              justify-content: space-between;
              color: var(--color-content-secondary);
              gap: 1rem;
            `},`My Checkbox`,l({name:c,defaultChecked:e.get(c)==`true`,onchange:e=>{let t=new URLSearchParams(r.location.search);t.delete(e.target.name),t.append(e.target.name,e.target.checked),r.history.replaceState(``,``,`?${t.toString()}${r.location.hash}`)}}))),o(u({type:`submit`},`Submit`)))}}}}],gridItem:Xt},Qt=e=>{let{PageExample:t}=$(e);return{CheckboxExamples:()=>t(Zt)}},$t={title:`Collapsible`,package:`collapsible`,description:`The collapsible component expands and collapse a list of elements.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/collapsible/collapsible.js`,importStatement:`import collapsible from "@grucloud/bau-ui/collapsible";`,examples:[{title:`Simple Collapsible`,description:`A simple collapsible, click on the header to expand or collapse the content.`,code:`import button from "@grucloud/bau-ui/button";
import collapsible from "@grucloud/bau-ui/collapsible";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, div } = bau.tags;

  const { Collapsible } = collapsible(context);
  const { Button } = button(context, { variant: "outline" });

  const Header = () => Button("Header");
  const Content = () => div("Content");

  const Example = () => {
    return section(
      //
      Collapsible({ Header, Content })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,div:r}=t.tags,{Collapsible:i}=We(e),{Button:a}=q(e,{variant:`outline`}),o=()=>a(`Header`),s=()=>r(`Content`);return{Example:()=>n(i({Header:o,Content:s}))}}}]},en=e=>{let{PageExample:t}=$(e);return{CollapsibleExamples:()=>t($t)}},tn={idle:[[`rect`,{x:9,y:9,width:12,height:12,rx:2}],[`path`,{d:`M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1`}]],copied:[[`path`,{d:`M20 6 9 17l-5-5`}]],failed:[[`path`,{d:`M18 6 6 18M6 6l12 12`}]]};function nn(e,t={}){let{bau:n,css:r,window:i}=e,{span:a}=n.tags,o=n.tagsNS(`http://www.w3.org/2000/svg`),{Button:s}=q(e),c=r`
    /* An icon: square, whatever the size */
    &:is(.sm, .md, .lg) {
      padding: 0.25rem;
    }
    & svg {
      width: 1em;
      height: 1em;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    &[data-status="copied"] svg {
      color: var(--color-success);
    }
    &[data-status="failed"] svg {
      color: var(--color-danger);
    }
    /* Read by the screen readers only */
    & .status {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `,l=e=>o.svg({viewBox:`0 0 24 24`,"aria-hidden":`true`},tn[e].map(([e,t])=>o[e](t)));function u({size:e=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,text:u,label:d=`Copy`,timeout:f=2e3,...p}){let m=n.state(`idle`),h,g=async()=>{try{await i.navigator.clipboard.writeText(typeof u==`function`?u():u),m.val=`copied`}catch{m.val=`failed`}i.clearTimeout(h),h=i.setTimeout(()=>m.val=`idle`,f)};return s({type:`button`,title:d,"aria-label":d,...p,class:[`copyButton`,c,t.class,p.class],"data-status":()=>m.val,size:e,variant:r,color:o,onclick:g},()=>l(m.val),a({class:`status`,role:`status`},()=>({idle:``,copied:`Copied`,failed:`Copy failed`})[m.val]))}return{CopyButton:u}}var rn={title:`Copy Button`,package:`copyButton`,description:`The copy button copies a text to the clipboard. Its icon shows the result for a while, and the screen readers announce it.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/copyButton/copyButton.js`,importStatement:`import copyButton from "@grucloud/bau-ui/copyButton";`,examples:[{title:`Message`,description:`Copies a chat message, the button shown when the message is hovered or focused.`,code:`import copyButton from "@grucloud/bau-ui/copyButton";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { article, p, footer, time } = bau.tags;

  const { CopyButton } = copyButton(context, { size: "sm" });

  const className = css\`
    max-width: 28rem;
    padding: 0.75rem 1rem 0.25rem;
    border-radius: var(--global-radius);
    background-color: var(--color-emphasis-100);
    & p {
      margin: 0;
    }
    & footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.25rem;
      font-size: 0.75rem;
      color: var(--color-content-secondary);
    }
    /* Shown when the message is hovered or holds the focus */
    & .copyButton {
      opacity: 0;
    }
    &:is(:hover, :focus-within) .copyButton {
      opacity: 1;
    }
  \`;

  const message =
    "The list keeps the end in view while messages are appended, unless the user scrolled up.";

  const Example = () =>
    article(
      { class: className },
      p(message),
      footer(
        time("10:42"),
        CopyButton({ text: message, label: "Copy the message" })
      )
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{article:r,p:i,footer:a,time:o}=t.tags,{CopyButton:s}=nn(e,{size:`sm`}),c=n`
    max-width: 28rem;
    padding: 0.75rem 1rem 0.25rem;
    border-radius: var(--global-radius);
    background-color: var(--color-emphasis-100);
    & p {
      margin: 0;
    }
    & footer {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      gap: 0.25rem;
      font-size: 0.75rem;
      color: var(--color-content-secondary);
    }
    /* Shown when the message is hovered or holds the focus */
    & .copyButton {
      opacity: 0;
    }
    &:is(:hover, :focus-within) .copyButton {
      opacity: 1;
    }
  `,l=`The list keeps the end in view while messages are appended, unless the user scrolled up.`;return{Example:()=>r({class:c},i(l),a(o(`10:42`),s({text:l,label:`Copy the message`})))}}},{title:`Code block`,description:`Copies a code block. The text can be a function, read at the click.`,code:`import copyButton from "@grucloud/bau-ui/copyButton";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { div, pre, code } = bau.tags;

  const { CopyButton } = copyButton(context, { variant: "outline" });

  const className = css\`
    position: relative;
    max-width: 28rem;
    & pre {
      margin: 0;
      padding: 1rem;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-100);
      overflow: auto;
    }
    & .copyButton {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
    }
  \`;

  const source = \`npm install @grucloud/bau-ui\`;

  const Example = () =>
    div(
      { class: className },
      pre(code(source)),
      // The text read at the click: a function
      CopyButton({ text: () => source, label: "Copy the code" })
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{div:r,pre:i,code:a}=t.tags,{CopyButton:o}=nn(e,{variant:`outline`}),s=n`
    position: relative;
    max-width: 28rem;
    & pre {
      margin: 0;
      padding: 1rem;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-100);
      overflow: auto;
    }
    & .copyButton {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
    }
  `,c=`npm install @grucloud/bau-ui`;return{Example:()=>r({class:s},i(a(c)),o({text:()=>c,label:`Copy the code`}))}}}]},an=e=>{let{PageExample:t}=$(e);return{CopyButtonExamples:()=>t(rn)}};function on(e,t={}){let{bau:n,css:r,window:i}=e,{div:a}=n.tags,o=r`
    display: block;
    height: 20rem;
    overflow-y: auto;
    position: relative;
    box-sizing: border-box;
    border-radius: var(--global-radius);
    &.outline {
      border: 1px solid var(--color-border-subtle);
    }
    &.solid {
      background-color: var(--accent-lightest);
    }
    /* The list: a ul, or the tbody of a table */
    & .virtualList-items {
      position: relative;
      list-style: none;
      margin: 0;
      padding: 0;
      /* A row taller than its estimate, not measured yet, does not move the
         end of the scroll */
      overflow: clip;
    }
    & .virtualList-items > * {
      position: absolute;
      left: 0;
      right: 0;
      box-sizing: border-box;
      display: flex;
      align-items: center;
      overflow: hidden;
      /* A row is laid out and painted on its own */
      contain: layout paint style;
    }
  `,s=(e,t)=>t,c=15e6,l=e=>e?._bauRaw??e,u=(e,t)=>({"aria-posinset":e+1,"aria-setsize":t}),d=e=>e,f=n.state(!0),p=n.state(!0),m=n.state(0),h,g,_=()=>{g?.resolve(),g=void 0},v,y=()=>{v=void 0,_()},b=({top:e,smooth:t,resolve:n})=>{let{element:r,render:i}=h;t&&Math.abs(e-r.scrollTop)>=1?(g={top:e,resolve:n},r.scrollTo({top:e,behavior:`smooth`})):(r.scrollTo({top:e}),i(!1),n())},x=()=>{let{element:e,topOf:t,heightAt:n,scale:r,listTop:i}=h,{index:a,align:o,offset:s}=v,{clientHeight:c,scrollHeight:l}=e;return Math.max(0,Math.min(l-c,(t(a)-o*(c-n(a))-s)/r()+i()))};function S({size:e=t.size??`md`,variant:r=t.variant??`outline`,color:b=t.color??`neutral`,items:S,Item:C,key:w=t.key??s,itemHeight:T=t.itemHeight,estimatedItemHeight:E=t.estimatedItemHeight??40,anchor:D=t.anchor??{},overscan:O=t.overscan??5,onEndReached:k,onStartReached:A,reachedThreshold:j=t.reachedThreshold??.5,listTag:M=`ul`,itemTag:N=`li`,rowAttributes:P=u,wrap:F=d,...I}){let L=T!=null,R=n.tags[M],ee=n.tags[N],z=()=>F===d?0:Me.getBoundingClientRect().top-Q.getBoundingClientRect().top-Q.clientTop+Q.scrollTop,{size:B=!0,data:te=!1,end:V=!1}=D,H=new Map,ne=0,U=0,re,ie,W=0,ae=[],G=new Map,oe=new Float64Array(1),se=new Map,K=new WeakMap,q=e=>se.get(e)??E,J=w===s,ce=e=>J?e:ae[e],le=e=>J?e<W?e:void 0:G.get(e),Y=e=>L?e*T:oe[Math.min(e,W)],ue=e=>L?T:q(ce(e)),de=()=>Y(W),fe=()=>Math.min(de(),c),pe=()=>{let e=de();if(e<=c)return 1;let{clientHeight:t}=Q;return(e-t)/(c-t)},X=e=>{if(L)return Math.floor(e/T);let t=0,n=W;for(;t<n;){let r=t+n>>1;oe[r+1]<=e?t=r+1:n=r}return t},me=(e=0)=>{if(!L){if(oe.length<W+1){let t=new Float64Array(Math.ceil((W+1)*1.5));t.set(oe.subarray(0,e+1)),oe=t}for(let t=e;t<W;t++)oe[t+1]=oe[t]+q(ce(t))}},he=()=>{let e=l(S.val);if(W=e.length,!L||te){if(!J){ae.length=W,G.clear();for(let t=0;t<W;t++){let n=w(e[t],t);ae[t]=n,G.set(n,t)}}if(se.size>W+1e3)for(let e of se.keys())le(e)===void 0&&se.delete(e);me()}},ge,_e=0,ve=!1,ye=V===`smooth`,be=!!V,xe=!1,Z=!!V,Se=!1,Ce=e=>{let t=Q.scrollHeight-Q.clientHeight;e?Math.abs(t-Q.scrollTop)>=1&&(xe=!0,Q.scrollTo({top:t,behavior:`smooth`})):Q.scrollTop=t},we=()=>{xe=!1},Te=(e,t,n)=>{let r=Y(t)+n;if(e.top!==r&&(e.top=r,e.element.style.top=`${r}px`),e.index!==t||e.size!==W){e.index=t,e.size=W;let n=P(t,W,e.item);for(let t in n)e.element.setAttribute(t,n[t])}},Ee=!1,De=!1,Oe=()=>{let{scrollTop:e,clientHeight:t,scrollHeight:n}=Q;if(!t)return;let r=j*t,i=Ee,a=De;Ee=n-e-t<=r,De=e<=r,Ee&&!i&&k?.(),De&&!a&&A?.()},ke=e=>{Ae(e),(k||A)&&Oe()},Ae=e=>{if(ve){ve=!1;let e=le(ge);e!==void 0&&(Q.scrollTop=(Y(e)-_e)/pe())}g&&Ne(),Z&&Q.isConnected&&(Z=!1,Ce(Se&&ye),Se=!0);let{scrollTop:t,clientHeight:n,scrollHeight:r}=Q,a=t+n>=r-1;a?(be=!0,xe=!1):xe||(be=!1);let o=t*pe(),s=t-o;m.val=o,f.val=t<=0,p.val=a;let c=Math.max(0,o-z()),u=X(c),d=X(c+n)+1;if(te&&u<W&&(ge=ce(u),_e=Y(u)-o),!e&&!s&&u>=ne&&d<=U)return;ne=Math.max(0,u-O),U=d+O;let h=l(S.val),_=Math.min(U,W),v=new Map,y=[];for(let e=ne;e<_;e++){let t=h[e],n=w(t,e),r=H.get(n);if(!r||l(r.item)!==l(t)){r&&(r.element.remove(),L||ie.unobserve(r.element));let i=ee(L?{style:`height: ${T}px`}:{},C(t,e));L||(K.set(i,n),ie.observe(i)),r={element:i,item:t}}Te(r,e,s),v.set(n,r),y.push(r)}let b=i.document.activeElement,x=[],E=[];for(let[e,t]of H)v.has(e)||(t.element.contains(b)?(v.set(e,t),(t.index<ne?x:E).push(t)):(t.element.remove(),L||ie.unobserve(t.element)));H=v;let D=Me.firstChild;for(let{element:e}of[...x,...y,...E])e===D?D=D.nextSibling:Me.insertBefore(e,D)},je=e=>{let t=W,n=0,r=Q.scrollTop*pe(),i=r-z();for(let{target:r,borderBoxSize:a}of e){let e=K.get(r),o=a[0].blockSize,s=q(e);if(!r.isConnected||o==s)continue;se.set(e,o);let c=le(e);c===void 0?t=0:(c<t&&(t=c),B&&Y(c)<i&&(n+=o-s))}t!=W&&(me(t),Me.style.height=`${fe()}px`,v?g||(Q.scrollTop=x()):V&&be?Ce(ye):n&&(Q.scrollTop=(r+n)/pe()),ke(!0))},Me=R({class:`virtualList-items`,style:()=>(he(),v=void 0,ve=te&&ge!==void 0,Z||=V&&be,queueMicrotask(()=>ke(!0)),`height: ${fe()}px`)});L||(ie=new i.ResizeObserver(je));let Q=a({tabindex:0,...I,class:[`virtualList`,o,b,r,e,t.class,I.class],onscroll:()=>ke(!1),bauMounted:e=>{re=new i.ResizeObserver(()=>ke(!1)),re.observe(Q),I.bauMounted?.(e)},bauUnmounted:e=>{re.disconnect(),ie?.disconnect(),I.bauUnmounted?.(e)}},F(Me)),Ne=()=>{if(!g)return;let e=Q.scrollHeight-Q.clientHeight;Math.abs(Q.scrollTop-Math.min(g.top,e))>=1||(_(),v&&(Q.scrollTop=x()))};Q.addEventListener(`scrollend`,Ne);let Pe=()=>{we(),y()};for(let e of[`wheel`,`touchstart`,`pointerdown`,`keydown`])Q.addEventListener(e,Pe,{passive:!0});return h={element:Q,topOf:Y,heightAt:ue,scale:pe,render:ke,stopFollowing:we,listTop:z},Q}return{VirtualList:S,scrollToIndex:({index:e,smooth:t=!1,align:n=0,offset:r=0})=>new Promise(i=>{h.stopFollowing(),_(),v={index:e,align:n,offset:r},b({top:x(),smooth:t,resolve:i})}),scrollToOffset:({offset:e,smooth:t=!1})=>new Promise(n=>{let{element:r,scale:i,stopFollowing:a}=h;a(),y();let o=r.scrollHeight-r.clientHeight,s=Math.max(0,Math.min(o,e/i()));b({top:s,smooth:t,resolve:n})}),cancelScroll:()=>{let{element:e,stopFollowing:t}=h;e.scrollTo({top:e.scrollTop}),t(),y()},itemLayout:e=>({top:h.topOf(e),height:h.heightAt(e)}),isAtStart:f,isAtEnd:p,scrollOffset:m}}var sn=e=>e?.startsWith(`-`)?{name:e.slice(1),descending:!0}:{name:e??``,descending:!1},cn=new Intl.Collator(void 0,{numeric:!0,sensitivity:`base`}),ln=(e,t,n)=>{switch(e.type){case`number`:return t-n;case`date`:return t<n?-1:+(t>n);case`enum`:{let r=t=>{let n=e.values.findIndex(e=>e.value==t);return n<0?e.values.length:n};return r(t)-r(n)}default:return cn.compare(String(t),String(n))}},un=({schema:e,rows:t,sort:n})=>{let{name:r,descending:i}=sn(n),a=e.find(e=>e.name==r);if(!a)return t;let o=i?-1:1;return[...t].sort((e,t)=>{let n=e[r],i=t[r];return n==null||i==null?(n==null)-(i==null):o*ln(a,n,i)})};function dn(e,t={}){let{bau:n,css:r}=e,{table:i,caption:a,thead:o,tr:s,th:c,td:l,time:u,div:d,span:f,button:p}=n.tags,{svg:m,path:h}=n.tagsNS(`http://www.w3.org/2000/svg`),{Chip:g}=Gt(e,{size:`sm`,variant:`soft`}),_=new Intl.NumberFormat(t.locale,{minimumFractionDigits:2,maximumFractionDigits:2}),v=new Intl.DateTimeFormat(t.locale,{dateStyle:`medium`,timeZone:`UTC`}),y=r`
    --data-table-cell-padding: 0.75rem;
    --data-table-border: 1px solid var(--color-emphasis-300);
    border-collapse: collapse;
    & th,
    & td {
      padding: var(--data-table-cell-padding);
    }
    & thead,
    & tbody tr {
      border-bottom: var(--data-table-border);
    }
    & th {
      color: var(--font-color-secondary);
      font-weight: var(--font-weight-semibold);
      white-space: nowrap;
      /* The names on a line, whether a badge is below them or not */
      vertical-align: top;
    }
    & td {
      font-size: 0.875rem;
    }
    & caption {
      text-align: left;
      font-weight: var(--font-weight-semibold);
      padding: var(--data-table-cell-padding);
    }
    /* The name of a column, and its filter */
    & th > div {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.25rem;
    }
    & th.number > div {
      justify-content: flex-end;
    }
    & th .name[draggable] {
      cursor: grab;
    }
    /* The name of a sortable column: a button */
    & th .sort {
      display: inline-flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0;
      border: none;
      background: none;
      color: inherit;
      font: inherit;
      cursor: pointer;
    }
    /* Its arrow: shown sorted, faint on the hover of its header, down
       descending */
    & th .sort svg {
      width: 1rem;
      height: 1rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
      opacity: 0;
      transition: opacity 0.2s, transform 0.2s;
    }
    & th:hover .sort svg,
    & th .sort:focus-visible svg {
      opacity: 0.4;
    }
    & th[aria-sort] .sort svg {
      opacity: 1;
    }
    /* A touch screen, without hover: the arrows shown */
    @media (hover: none) {
      & th .sort svg {
        opacity: 0.4;
      }
    }
    & th[aria-sort="descending"] .sort svg {
      transform: rotate(180deg);
    }
    /* The column a header is dragged over: where it goes */
    & th[data-over="true"] {
      box-shadow: inset 0 -2px var(--color-primary);
    }
    & th {
      position: relative;
      text-align: left;
    }
    /* The right edge of a header: dragged to resize its column */
    & .resizer {
      position: absolute;
      top: 0;
      right: 0;
      bottom: 0;
      width: 0.5rem;
      cursor: col-resize;
      touch-action: none;
    }
    & .resizer:is(:hover, [data-resizing="true"]) {
      box-shadow: inset -2px 0 var(--color-primary);
    }
    /* The rows placed in the scroll of a virtual list: the columns on a
       grid shared by the header and the rows */
    display: block;
    min-width: min-content;
    & > :is(caption, thead, tbody) {
      display: block;
    }
    &.data-table tr {
      display: grid;
      grid-template-columns: var(--data-table-columns);
    }
    & :is(th, td) {
      min-width: 0;
      overflow-wrap: anywhere;
    }
    /* A width given, its padding in it: as wide as its column */
    & th {
      overflow: hidden;
      box-sizing: border-box;
    }
    /* The names on a line, whether a badge is below them or not */
    & thead tr {
      align-items: start;
    }
    /* The header stays at the top of the scroll */
    & thead {
      position: sticky;
      top: 0;
      z-index: 1;
      background-color: var(--background-color);
    }
    & .empty {
      text-align: center;
      color: var(--font-color-secondary);
    }
    & .number {
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
  `,b=(e,t)=>{switch(e.type){case`number`:return _.format(t);case`date`:{let e=new Date(t);return Number.isNaN(e.getTime())?String(t):v.format(e)}case`enum`:return e.values.find(e=>e.value==t)?.label??t;default:return String(t)}},x=({field:e,value:t,shown:n})=>{switch(e.type){case`date`:return u({datetime:t},n);case`enum`:{let r=e.values.find(e=>e.value==t)?.color;return r?g({color:r},n):n}default:return n}},S=({field:e,row:t})=>{let n=t[e.name],r=n==null?``:b(e,n);return l({class:e.type,role:`cell`,...r?{title:r}:{}},e.renderCell?.({value:n,row:t,field:e})??x({field:e,value:n,shown:r}))},C=(e,t)=>[...t.map(t=>e.find(e=>e.name==t)).filter(Boolean),...e.filter(e=>!t.includes(e.name))],w=({names:e,from:t,to:n})=>{let r=e.filter(e=>e!=t);return r.splice(e.indexOf(n),0,t),r},T={ArrowLeft:-1,ArrowRight:1},E=e=>Object.fromEntries([...e.children].map(e=>[e.dataset.name,Math.ceil(e.getBoundingClientRect().width)])),D=r`
    &.data-table-scroll {
      height: auto;
      max-height: var(--data-table-height, 70vh);
    }
    & > .empty {
      padding: var(--data-table-cell-padding, 0.75rem);
      text-align: center;
      color: var(--font-color-secondary);
    }
  `,O=()=>m({viewBox:`0 0 24 24`,"aria-hidden":`true`},h({d:`M12 19V5M5 12l7-7 7 7`}));function k({label:r,schema:l,rows:u,filter:m,order:h,widths:g,sort:_,...v}){let b=()=>C(l,h?.values()??[]),x=e=>_&&e.sortable!=0,k=e=>{let t=_.values();return t==e?`ascending`:t==`-${e}`?`descending`:null},A=e=>{let t=k(e);return t==`ascending`?`-${e}`:t==`descending`?void 0:e},j=({from:e,to:t})=>{let n=b().map(e=>e.name);n.includes(e)&&e!=t&&h.set(w({names:n,from:e,to:t}))},M=n.state(``),N,P=n.state(),F=()=>P.val?.widths??g.values(),I=()=>l.every(e=>F()[e.name]),L=({widths:e,name:t,width:n})=>({...e,[t]:Math.max(48,Math.round(n))}),R=e=>f({class:`resizer`,"aria-hidden":`true`,"data-resizing":()=>P.val?.name==e.name,onpointerdown:t=>{t.preventDefault(),t.currentTarget.setPointerCapture(t.pointerId);let n=E(t.currentTarget.closest(`tr`));P.val={name:e.name,x:t.clientX,start:n,widths:n}},onpointermove:t=>{let{name:n,x:r,start:i}=P.val??{};n==e.name&&(P.val={...P.val,widths:L({widths:i,name:n,width:i[n]+t.clientX-r})})},onpointerup:()=>{P.val&&g.set(P.val.widths),P.val=void 0},onpointercancel:()=>{P.val=void 0}}),ee=e=>t=>{let n=T[t.key];if(n&&t.target==t.currentTarget){if(h&&t.altKey){let r=b().map(({name:e})=>e),i=r[r.indexOf(e.name)+n];i&&(t.preventDefault(),N=e.name,j({from:e.name,to:i}))}else if(g&&t.shiftKey){t.preventDefault();let r=I()?F():E(t.currentTarget.parentElement);g.set(L({widths:r,name:e.name,width:r[e.name]+n*16}))}}},z=e=>c({scope:`col`,class:e.type,"data-name":e.name,role:`columnheader`,...x(e)&&{"aria-sort":()=>k(e.name)},...(h||g)&&{tabindex:`0`,"aria-keyshortcuts":[h?`Alt+ArrowLeft Alt+ArrowRight`:``,g?`Shift+ArrowLeft Shift+ArrowRight`:``].join(` `).trim(),onkeydown:ee(e)},...g&&{style:()=>I()?`width: ${F()[e.name]}px`:``},...h&&{"data-over":()=>M.val==e.name,ondragover:t=>{t.preventDefault(),M.val=e.name},ondragleave:t=>{M.val==e.name&&!t.currentTarget.contains(t.relatedTarget)&&(M.val=``)},ondrop:t=>{t.preventDefault(),M.val=``,j({from:t.dataTransfer.getData(`text/plain`),to:e.name})},bauMounted:({element:t})=>{N==e.name&&(N=void 0,t.focus())}}},d(f({class:`name`,...h&&{draggable:`true`,ondragstart:t=>t.dataTransfer.setData(`text/plain`,e.name),ondragend:()=>M.val=``}},x(e)?p({type:`button`,class:`sort`,onclick:()=>_.set(A(e.name))},e.renderHeader?.({field:e})??e.label,O()):e.renderHeader?.({field:e})??e.label),e.filter?.({field:e,filter:m})??[]),g?R(e):[]),B=()=>b().map(e=>g&&I()?`${F()[e.name]}px`:`minmax(6rem, 1fr)`).join(` `),{VirtualList:te}=on(e);return te({class:[`data-table-scroll`,D],variant:`plain`,items:u,estimatedItemHeight:48,listTag:`tbody`,itemTag:`tr`,role:`region`,"aria-label":r,rowAttributes:(e,t,n)=>({role:`row`,"aria-rowindex":e+2,"data-id":n.id}),Item:e=>l.map((t,n)=>()=>S({field:b()[n],row:e})),wrap:e=>[i({...v,class:[`data-table`,y,t.class,v.class],style:()=>[`--data-table-columns: ${B()}`,g&&I()?`width: ${l.reduce((e,t)=>e+F()[t.name],0)}px`:``].join(`;`),role:`table`,"aria-rowcount":()=>u.val.length+1},a(r),()=>o({role:`rowgroup`},s({role:`row`,"aria-rowindex":1},b().map(z))),e),()=>u.val.length?f():d({class:`empty`},`No rows`)]})}return{DataTable:k}}var fn=e=>{let{bau:t}=e,{section:n}=t.tags,{DataTable:r}=dn(e),i=[{name:`payee`,label:`Pay to`,type:`string`},{name:`amount`,label:`Amount`,type:`number`},{name:`currency`,label:`Currency`,type:`enum`,values:[{value:`USD`,label:`USD`},{value:`EUR`,label:`EUR`}]},{name:`dueDate`,label:`Due date`,type:`date`},{name:`status`,label:`Status`,type:`enum`,values:[{value:`paid`,label:`Paid`,color:`success`},{value:`processing`,label:`Processing`,color:`warning`},{value:`unpaid`,label:`Unpaid`,color:`danger`}]}],a=t.state([{id:`INV-001`,payee:`Acme Hosting`,amount:1250,currency:`USD`,dueDate:`2026-12-15`,status:`unpaid`},{id:`INV-002`,payee:`Northwind Supplies`,amount:89.9,currency:`EUR`,dueDate:`2026-12-01`,status:`paid`},{id:`INV-003`,payee:`Globex Consulting`,amount:4800,currency:`USD`,dueDate:`2026-12-20`,status:`processing`}]);return{Example:()=>n(r({label:`Invoices to pay`,schema:i,rows:a}))}},pn=`import dataTable, { type Schema } from "@grucloud/bau-ui/dataTable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { DataTable } = dataTable(context);

  // The columns: the header, and how each value is shown
  const schema: Schema = [
    { name: "payee", label: "Pay to", type: "string" },
    { name: "amount", label: "Amount", type: "number" },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      values: [
        { value: "USD", label: "USD" },
        { value: "EUR", label: "EUR" },
      ],
    },
    { name: "dueDate", label: "Due date", type: "date" },
    {
      name: "status",
      label: "Status",
      type: "enum",
      values: [
        { value: "paid", label: "Paid", color: "success" },
        { value: "processing", label: "Processing", color: "warning" },
        { value: "unpaid", label: "Unpaid", color: "danger" },
      ],
    },
  ];

  const rows = bau.state([
    {
      id: "INV-001",
      payee: "Acme Hosting",
      amount: 1250,
      currency: "USD",
      dueDate: "2026-12-15",
      status: "unpaid",
    },
    {
      id: "INV-002",
      payee: "Northwind Supplies",
      amount: 89.9,
      currency: "EUR",
      dueDate: "2026-12-01",
      status: "paid",
    },
    {
      id: "INV-003",
      payee: "Globex Consulting",
      amount: 4800,
      currency: "USD",
      dueDate: "2026-12-20",
      status: "processing",
    },
  ]);

  const Example = () =>
    section(DataTable({ label: "Invoices to pay", schema, rows }));

  return { Example };
};
`,mn=e=>{let{bau:t}=e,{section:n}=t.tags,{DataTable:r}=dn(e),i=[{name:`payee`,label:`Pay to`,type:`string`},{name:`amount`,label:`Amount`,type:`number`},{name:`currency`,label:`Currency`,type:`enum`,values:[{value:`USD`,label:`USD`},{value:`EUR`,label:`EUR`}]},{name:`dueDate`,label:`Due date`,type:`date`},{name:`status`,label:`Status`,type:`enum`,values:[{value:`paid`,label:`Paid`,color:`success`},{value:`processing`,label:`Processing`,color:`warning`},{value:`unpaid`,label:`Unpaid`,color:`danger`}]}],a=t.state([{id:`INV-001`,payee:`Acme Hosting`,amount:1250,currency:`USD`,dueDate:`2026-12-15`,status:`unpaid`},{id:`INV-002`,payee:`Northwind Supplies`,amount:89.9,currency:`EUR`,dueDate:`2026-12-01`,status:`paid`},{id:`INV-003`,payee:`Globex Consulting`,amount:4800,currency:`USD`,dueDate:`2026-12-20`,status:`processing`}]),o=t.state(`-amount`),s={values:()=>o.val,set:e=>o.val=e},c=t.derive(()=>un({schema:i,rows:a.val,sort:o.val}));return{Example:()=>n(r({label:`Invoices to pay`,schema:i,rows:c,sort:s}))}},hn=`import dataTable, {
  sortRows,
  type Schema,
  type SortSource,
} from "@grucloud/bau-ui/dataTable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { DataTable } = dataTable(context);

  // The columns: the header, and how each value is shown
  const schema: Schema = [
    { name: "payee", label: "Pay to", type: "string" },
    { name: "amount", label: "Amount", type: "number" },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      values: [
        { value: "USD", label: "USD" },
        { value: "EUR", label: "EUR" },
      ],
    },
    { name: "dueDate", label: "Due date", type: "date" },
    {
      name: "status",
      label: "Status",
      type: "enum",
      values: [
        { value: "paid", label: "Paid", color: "success" },
        { value: "processing", label: "Processing", color: "warning" },
        { value: "unpaid", label: "Unpaid", color: "danger" },
      ],
    },
  ];

  const invoices = bau.state([
    {
      id: "INV-001",
      payee: "Acme Hosting",
      amount: 1250,
      currency: "USD",
      dueDate: "2026-12-15",
      status: "unpaid",
    },
    {
      id: "INV-002",
      payee: "Northwind Supplies",
      amount: 89.9,
      currency: "EUR",
      dueDate: "2026-12-01",
      status: "paid",
    },
    {
      id: "INV-003",
      payee: "Globex Consulting",
      amount: 4800,
      currency: "USD",
      dueDate: "2026-12-20",
      status: "processing",
    },
  ]);

  // The column sorted by: "amount", or "-amount" descending. A click on a
  // name sets it; here in a state, an app may keep it in the query of the
  // url: ?sort=-amount
  const sorted = bau.state<string | undefined>("-amount");
  const sort: SortSource = {
    values: () => sorted.val,
    set: (value) => (sorted.val = value),
  };
  const rows = bau.derive(() =>
    sortRows({ schema, rows: invoices.val, sort: sorted.val })
  );

  const Example = () =>
    section(DataTable({ label: "Invoices to pay", schema, rows, sort }));

  return { Example };
};
`,gn=(e,t)=>t?`${e.name}-${t}`:e.name,_n=(e,t,n)=>{let r=t=>n[gn(e,t)];switch(e.type){case`string`:return!r()||String(t??``).toLowerCase().includes(r().trim().toLowerCase());case`number`:{let e=r(`min`),n=r(`max`);if(!e&&!n)return!0;if(t==null||t===``||Number.isNaN(Number(t)))return!1;let i=Number(t);return!(e&&i<Number(e))&&!(n&&i>Number(n))}case`date`:{let e=r(`from`),n=r(`to`);return!e&&!n||!!t&&!(e&&t<e)&&!(n&&t>n)}case`enum`:return!r()||r().split(`,`).includes(t)}},vn=({schema:e,rows:t,filter:n})=>t.filter(t=>e.every(e=>_n(e,t[e.name],n))),yn=0;function bn(e,t={}){let{bau:n,css:r}=e,{div:i,label:a,span:o,form:s,button:c,input:l}=n.tags,{svg:u,path:d}=n.tagsNS(`http://www.w3.org/2000/svg`),{Input:f}=X(e,{size:`sm`}),{Button:p}=q(e,{size:`sm`,variant:`plain`}),{Button:m}=q(e,{size:`sm`,variant:`outline`,color:`neutral`}),{Button:h}=q(e,{size:`sm`,variant:`solid`,color:`primary`}),{Chip:g}=Gt(e,{size:`sm`,variant:`soft`,color:`primary`}),_=new Intl.DateTimeFormat(t.locale,{dateStyle:`medium`,timeZone:`UTC`}),v=e=>{let t=new Date(e);return Number.isNaN(t.getTime())?e:_.format(t)},y=([e,t],n)=>e&&t?`${n(e)} – ${n(t)}`:e?`≥ ${n(e)}`:`≤ ${n(t)}`,b=r`
    /* Its button next to the name of the column, its badge on a line below */
    display: contents;
    font-weight: normal;
    & > .button {
      padding: 0;
      width: 1.75rem;
      height: 1.75rem;
    }
    & > .button svg {
      width: 1rem;
      height: 1rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    /* A line of its own, aligned like the name */
    & > .badges {
      flex-basis: 100%;
      display: flex;
    }
    &.number > .badges {
      justify-content: flex-end;
    }
    & .badge {
      gap: 0.25rem;
    }
    /* The button of a badge removing the filter */
    & .remove {
      display: inline-flex;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: none;
      color: inherit;
      cursor: pointer;
    }
    & .remove:hover {
      background-color: var(--color-emphasis-200);
    }
    & .remove svg {
      width: 0.875rem;
      height: 0.875rem;
      fill: none;
      stroke: currentColor;
      stroke-width: 2;
      stroke-linecap: round;
    }
    /* A filter set: its icon in the primary color */
    & > .button[data-active="true"] svg {
      stroke: var(--color-primary);
    }
    /* Its icon, like the arrow of a sort: faint on the hover of its header
       or its focus, shown once set or open; always on a touch screen */
    & > .button svg {
      opacity: 0;
      transition: opacity 0.2s;
    }
    & > .button:is(:hover, :focus-visible) svg,
    :where(th:hover) & > .button svg {
      opacity: 0.4;
    }
    & > .button[data-active="true"] svg,
    &:has(> :popover-open) > .button svg {
      opacity: 1;
    }
    @media (hover: none) {
      & > .button svg {
        opacity: 1;
      }
    }
    & > [popover] {
      /* Above its button: the rows stay in view; below, without room */
      position-area: top span-right;
      position-try-fallbacks: flip-inline, flip-block, flip-block flip-inline;
      margin: 0 0 0.25rem;
      padding: 0.75rem;
      border: 1px solid var(--color-emphasis-300);
      border-radius: var(--global-radius);
      background-color: var(--background-color);
      color: var(--font-color-base);
      text-align: left;
    }
    /* Closed: hidden, whatever the page's style of a form */
    & > [popover]:not(:popover-open) {
      display: none;
    }
    & form {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    & .inputs {
      display: grid;
      grid-template-columns: auto 1fr;
      align-items: center;
      gap: 0.5rem;
    }
    & label {
      display: contents;
      font-size: 0.875rem;
    }
    /* The values of an enum, close together */
    &.enum .inputs {
      row-gap: 0.25rem;
    }
    & input[type="checkbox"] {
      width: 1rem;
      height: 1rem;
      margin: 0;
      accent-color: var(--color-primary);
    }
    & input[type="number"] {
      width: 7rem;
    }
    & .actions {
      display: flex;
      justify-content: flex-end;
      gap: 0.5rem;
    }
  `,x=()=>u({viewBox:`0 0 24 24`,"aria-hidden":`true`},d({d:`M6 6l12 12M18 6L6 18`})),S=()=>u({viewBox:`0 0 24 24`,"aria-hidden":`true`},d({d:`M3 4h18l-7 8.5V19l-4 2v-8.5z`})),C=({field:e,filter:n,keys:r,summary:a,pending:l},...u)=>{let d=`data-filter-${++yn}`,f=()=>r.map(e=>n.values()[e]??``),_=()=>f().some(Boolean)?a(f()):``,v=()=>{l?.cancel(),n.set(Object.fromEntries(r.map(e=>[e,void 0])))};return o({class:[`data-filter`,e.type,b,t.class]},p({type:`button`,popovertarget:d,"aria-label":`Filter ${e.label}`,"data-active":()=>_()?`true`:`false`,style:`anchor-name: --${d}`},S()),()=>_()?i({class:`badges`},g({class:`badge`},o(_()),c({type:`button`,class:`remove`,"aria-label":`Remove the ${e.label} filter`,onclick:v},x()))):o(),i({id:d,popover:`auto`,role:`dialog`,"aria-label":`${e.label} filter`,style:`position-anchor: --${d}`},s({onsubmit:e=>{e.preventDefault(),l?.flush(),e.currentTarget.parentElement.hidePopover()}},i({class:`inputs`},u),i({class:`actions`},m({type:`button`,popovertarget:d,popovertargetaction:`hide`,onclick:v},`Clear`),h({type:`submit`},`Apply`)))))},w=(e,t)=>({element:n}={})=>{let r=e.values()[t]??``;return n?.value===r?void 0:r},T=(e,t,n)=>(e.values()[t]??``)!=n&&e.set({[t]:n||void 0}),E=({filter:e,key:t,text:n,autofocus:r,onvalue:i=n=>T(e,t,n),...s})=>a(o(n),f({...s,name:t,autofocus:r,value:w(e,t),oninput:e=>i(e.target.value)})),D=({apply:e,delay:t})=>{let n,r,i=()=>{clearTimeout(n),n=void 0},a=()=>{n&&(i(),e(r))};return{set:e=>{i(),r=e,n=setTimeout(a,t)},flush:a,cancel:i}},O=({field:e,filter:t,type:n,bounds:r,format:i})=>C({field:e,filter:t,keys:r.map(([t])=>gn(e,t)),summary:e=>y(e,i)},r.map(([r,i],a)=>E({filter:t,type:n,text:i,key:gn(e,r),autofocus:a==0})));return{string:({field:e,filter:t})=>{let n=gn(e),r=D({apply:e=>T(t,n,e),delay:300});return C({field:e,filter:t,keys:[n],summary:([e])=>e,pending:r},E({filter:t,type:`search`,text:e.label,key:n,autofocus:!0,onvalue:r.set}))},number:({field:e,filter:t})=>O({field:e,filter:t,type:`number`,bounds:[[`min`,`Min`],[`max`,`Max`]],format:e=>e}),date:({field:e,filter:t})=>O({field:e,filter:t,type:`date`,bounds:[[`from`,`From`],[`to`,`To`]],format:v}),enum:({field:e,filter:t})=>{let n=gn(e),r=()=>w(t,n)().split(`,`).filter(Boolean),i=t=>e.values.find(e=>e.value==t)?.label??t,s=(i,a)=>t.set({[n]:e.values.map(e=>e.value).filter(e=>e==i?a:r().includes(e)).join(`,`)||void 0});return C({field:e,filter:t,keys:[n],summary:([e])=>e.split(`,`).map(i).join(`, `)},e.values.map(({value:e,label:t},i)=>a(l({type:`checkbox`,name:n,value:e,autofocus:i==0,checked:()=>r().includes(e),onchange:t=>s(e,t.target.checked)}),o(t))))}}}var xn={title:`Data Table`,package:`dataTable`,description:`The data table shows rows from a schema: a header per field, and each value by the type of its field. A string as is, a number with two decimals aligned to the right, an ISO date in the language of the browser, an enum by its label, in a chip when it has a color.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/dataTable/dataTable.js`,importStatement:`import dataTable from "@grucloud/bau-ui/dataTable";`,examples:[{title:`Invoices`,description:`Invoices to pay, their status in a colored chip.`,code:pn,createComponent:fn},{title:`Sorted`,description:`With sort, a click on the name of a column sorts the rows by it: ascending, descending, then not sorted, its aria-sort telling it. sort keeps the name of the column, "amount" or "-amount" descending; the rows are sorted with sortRows: numbers, ISO dates, texts in the order of the language, enums in the order of their values.`,code:hn,createComponent:mn},{title:`Filtered`,description:`Each field of the schema gives its filter, from dataFilter: a search input for a string, a min and a max for a number, a from and a to for a date, a checkbox per value for an enum. A button next to the name of the column opens it in a popover, with Clear and Apply; a badge shows its value. The rows are derived from the filter with filterRows; filter keeps the values, in a state or in the query of the url.`,code:`import dataFilter, {
  filterRows,
  type Filter,
  type FilterSource,
} from "@grucloud/bau-ui/dataFilter";
import dataTable, { type Schema } from "@grucloud/bau-ui/dataTable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const filters = dataFilter(context);
  const { DataTable } = dataTable(context);

  // The columns: the header, how each value is shown and filtered
  const schema: Schema = [
    { name: "payee", label: "Pay to", type: "string", filter: filters.string },
    { name: "amount", label: "Amount", type: "number", filter: filters.number },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      filter: filters.enum,
      values: [
        { value: "USD", label: "USD" },
        { value: "EUR", label: "EUR" },
      ],
    },
    { name: "dueDate", label: "Due date", type: "date", filter: filters.date },
    {
      name: "status",
      label: "Status",
      type: "enum",
      filter: filters.enum,
      values: [
        { value: "paid", label: "Paid", color: "success" },
        { value: "processing", label: "Processing", color: "warning" },
        { value: "unpaid", label: "Unpaid", color: "danger" },
      ],
    },
  ];

  const invoices = [
    {
      id: "INV-001",
      payee: "Acme Hosting",
      amount: 1250,
      currency: "USD",
      dueDate: "2026-12-15",
      status: "unpaid",
    },
    {
      id: "INV-002",
      payee: "Northwind Supplies",
      amount: 89.9,
      currency: "EUR",
      dueDate: "2026-12-01",
      status: "paid",
    },
    {
      id: "INV-003",
      payee: "Globex Consulting",
      amount: 4800,
      currency: "USD",
      dueDate: "2026-12-20",
      status: "processing",
    },
  ];

  // The values of the filters by key, here in a state; an app may keep them
  // in the query of the url instead: ?status=paid
  const values = bau.state<Filter>({});
  const filter: FilterSource = {
    values: () => values.val,
    set: (changes) => (values.val = { ...values.val, ...changes }),
  };
  // The rows passing the filter of every field
  const rows = bau.derive(() =>
    filterRows({ schema, rows: invoices, filter: values.val })
  );

  const Example = () =>
    section(DataTable({ label: "Invoices to pay", schema, rows, filter }));

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,r=bn(e),{DataTable:i}=dn(e),a=[{name:`payee`,label:`Pay to`,type:`string`,filter:r.string},{name:`amount`,label:`Amount`,type:`number`,filter:r.number},{name:`currency`,label:`Currency`,type:`enum`,filter:r.enum,values:[{value:`USD`,label:`USD`},{value:`EUR`,label:`EUR`}]},{name:`dueDate`,label:`Due date`,type:`date`,filter:r.date},{name:`status`,label:`Status`,type:`enum`,filter:r.enum,values:[{value:`paid`,label:`Paid`,color:`success`},{value:`processing`,label:`Processing`,color:`warning`},{value:`unpaid`,label:`Unpaid`,color:`danger`}]}],o=[{id:`INV-001`,payee:`Acme Hosting`,amount:1250,currency:`USD`,dueDate:`2026-12-15`,status:`unpaid`},{id:`INV-002`,payee:`Northwind Supplies`,amount:89.9,currency:`EUR`,dueDate:`2026-12-01`,status:`paid`},{id:`INV-003`,payee:`Globex Consulting`,amount:4800,currency:`USD`,dueDate:`2026-12-20`,status:`processing`}],s=t.state({}),c={values:()=>s.val,set:e=>s.val={...s.val,...e}},l=t.derive(()=>vn({schema:a,rows:o,filter:s.val}));return{Example:()=>n(i({label:`Invoices to pay`,schema:a,rows:l,filter:c}))}}},{title:`Custom cells and headers`,description:`renderCell, in a field, shows a cell in place of its value: here the payee in a link, and a Pay button in a column that is not in the rows. renderHeader shows a header in place of its label. The type still aligns the cell, the filter still reads the value.`,code:`import dataTable, { type Schema } from "@grucloud/bau-ui/dataTable";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, a, span, small } = bau.tags;

  const { DataTable } = dataTable(context);
  const { Button } = button(context, {
    size: "sm",
    variant: "outline",
    color: "primary",
  });

  const rows = bau.state([
    {
      id: "INV-001",
      payee: "Acme Hosting",
      amount: 1250,
      status: "unpaid",
    },
    {
      id: "INV-002",
      payee: "Northwind Supplies",
      amount: 89.9,
      status: "paid",
    },
    {
      id: "INV-003",
      payee: "Globex Consulting",
      amount: 4800,
      status: "unpaid",
    },
  ]);

  // Paid: processing until the bank confirms it
  const pay = (id: string) =>
    (rows.val = rows.val.map((row) =>
      row.id == id ? { ...row, status: "processing" } : row
    ));

  const schema: Schema = [
    {
      name: "payee",
      label: "Pay to",
      type: "string",
      // The payee, in a link to its invoice
      renderCell: ({ value, row }) => a({ href: \`#\${row.id}\` }, value),
    },
    {
      name: "amount",
      label: "Amount",
      type: "number",
      // The label, and a note
      renderHeader: ({ field }) => span(field.label, " ", small("incl. tax")),
    },
    {
      name: "status",
      label: "Status",
      type: "enum",
      values: [
        { value: "paid", label: "Paid", color: "success" },
        { value: "processing", label: "Processing", color: "warning" },
        { value: "unpaid", label: "Unpaid", color: "danger" },
      ],
    },
    // Not in the rows: an action on each
    {
      name: "actions",
      label: "Actions",
      type: "string",
      renderCell: ({ row }) =>
        Button(
          {
            disabled: row.status != "unpaid",
            "aria-label": \`Pay \${row.payee}\`,
            onclick: () => pay(row.id),
          },
          "Pay"
        ),
    },
  ];

  const Example = () =>
    section(DataTable({ label: "Invoices to pay", schema, rows }));

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,a:r,span:i,small:a}=t.tags,{DataTable:o}=dn(e),{Button:s}=q(e,{size:`sm`,variant:`outline`,color:`primary`}),c=t.state([{id:`INV-001`,payee:`Acme Hosting`,amount:1250,status:`unpaid`},{id:`INV-002`,payee:`Northwind Supplies`,amount:89.9,status:`paid`},{id:`INV-003`,payee:`Globex Consulting`,amount:4800,status:`unpaid`}]),l=e=>c.val=c.val.map(t=>t.id==e?{...t,status:`processing`}:t),u=[{name:`payee`,label:`Pay to`,type:`string`,renderCell:({value:e,row:t})=>r({href:`#${t.id}`},e)},{name:`amount`,label:`Amount`,type:`number`,renderHeader:({field:e})=>i(e.label,` `,a(`incl. tax`))},{name:`status`,label:`Status`,type:`enum`,values:[{value:`paid`,label:`Paid`,color:`success`},{value:`processing`,label:`Processing`,color:`warning`},{value:`unpaid`,label:`Unpaid`,color:`danger`}]},{name:`actions`,label:`Actions`,type:`string`,renderCell:({row:e})=>s({disabled:e.status!=`unpaid`,"aria-label":`Pay ${e.payee}`,onclick:()=>l(e.id)},`Pay`)}];return{Example:()=>n(o({label:`Invoices to pay`,schema:u,rows:c}))}}},{title:`Reordered`,description:`With order, a column is moved by dragging its name onto another header, or with Alt and an arrow on a focused header. order keeps the names of the columns: in a state, localStorage or on a server.`,code:`import dataTable, {
  type ColumnOrder,
  type Schema,
} from "@grucloud/bau-ui/dataTable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { DataTable } = dataTable(context);

  // The columns: the header, and how each value is shown
  const schema: Schema = [
    { name: "payee", label: "Pay to", type: "string" },
    { name: "amount", label: "Amount", type: "number" },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      values: [
        { value: "USD", label: "USD" },
        { value: "EUR", label: "EUR" },
      ],
    },
    { name: "dueDate", label: "Due date", type: "date" },
    {
      name: "status",
      label: "Status",
      type: "enum",
      values: [
        { value: "paid", label: "Paid", color: "success" },
        { value: "processing", label: "Processing", color: "warning" },
        { value: "unpaid", label: "Unpaid", color: "danger" },
      ],
    },
  ];

  const rows = bau.state([
    {
      id: "INV-001",
      payee: "Acme Hosting",
      amount: 1250,
      currency: "USD",
      dueDate: "2026-12-15",
      status: "unpaid",
    },
    {
      id: "INV-002",
      payee: "Northwind Supplies",
      amount: 89.9,
      currency: "EUR",
      dueDate: "2026-12-01",
      status: "paid",
    },
    {
      id: "INV-003",
      payee: "Globex Consulting",
      amount: 4800,
      currency: "USD",
      dueDate: "2026-12-20",
      status: "processing",
    },
  ]);

  // The names of the columns, in their order: a header dragged onto another,
  // or moved with Alt and an arrow, sets them. Here in a state; an app may
  // keep them in localStorage, or on a server.
  const names = bau.state<string[]>([]);
  const order: ColumnOrder = {
    values: () => names.val,
    set: (value) => (names.val = value),
  };

  const Example = () =>
    section(DataTable({ label: "Invoices to pay", schema, rows, order }));

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{DataTable:r}=dn(e),i=[{name:`payee`,label:`Pay to`,type:`string`},{name:`amount`,label:`Amount`,type:`number`},{name:`currency`,label:`Currency`,type:`enum`,values:[{value:`USD`,label:`USD`},{value:`EUR`,label:`EUR`}]},{name:`dueDate`,label:`Due date`,type:`date`},{name:`status`,label:`Status`,type:`enum`,values:[{value:`paid`,label:`Paid`,color:`success`},{value:`processing`,label:`Processing`,color:`warning`},{value:`unpaid`,label:`Unpaid`,color:`danger`}]}],a=t.state([{id:`INV-001`,payee:`Acme Hosting`,amount:1250,currency:`USD`,dueDate:`2026-12-15`,status:`unpaid`},{id:`INV-002`,payee:`Northwind Supplies`,amount:89.9,currency:`EUR`,dueDate:`2026-12-01`,status:`paid`},{id:`INV-003`,payee:`Globex Consulting`,amount:4800,currency:`USD`,dueDate:`2026-12-20`,status:`processing`}]),o=t.state([]),s={values:()=>o.val,set:e=>o.val=e};return{Example:()=>n(r({label:`Invoices to pay`,schema:i,rows:a,order:s}))}}},{title:`Resized`,description:`With widths, a column is resized by dragging the right edge of its header, or with Shift and an arrow on a focused header. widths keeps them in pixels, here in localStorage: the columns keep their widths on reload.`,code:`import dataTable, {
  type ColumnWidths,
  type Schema,
} from "@grucloud/bau-ui/dataTable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { DataTable } = dataTable(context);

  // The columns: the header, and how each value is shown
  const schema: Schema = [
    { name: "payee", label: "Pay to", type: "string" },
    { name: "amount", label: "Amount", type: "number" },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      values: [
        { value: "USD", label: "USD" },
        { value: "EUR", label: "EUR" },
      ],
    },
    { name: "dueDate", label: "Due date", type: "date" },
    {
      name: "status",
      label: "Status",
      type: "enum",
      values: [
        { value: "paid", label: "Paid", color: "success" },
        { value: "processing", label: "Processing", color: "warning" },
        { value: "unpaid", label: "Unpaid", color: "danger" },
      ],
    },
  ];

  const rows = bau.state([
    {
      id: "INV-001",
      payee: "Acme Hosting",
      amount: 1250,
      currency: "USD",
      dueDate: "2026-12-15",
      status: "unpaid",
    },
    {
      id: "INV-002",
      payee: "Northwind Supplies",
      amount: 89.9,
      currency: "EUR",
      dueDate: "2026-12-01",
      status: "paid",
    },
    {
      id: "INV-003",
      payee: "Globex Consulting",
      amount: 4800,
      currency: "USD",
      dueDate: "2026-12-20",
      status: "processing",
    },
  ]);

  // The widths of the columns in pixels, by name: the right edge of a header
  // dragged, or Shift and an arrow on a focused header, sets them. Kept in localStorage:
  // resized again on reload.
  const key = "storybook:invoices-widths";
  const sizes = bau.state<Record<string, number>>(
    JSON.parse(localStorage.getItem(key) ?? "{}")
  );
  const widths: ColumnWidths = {
    values: () => sizes.val,
    set: (value) => {
      sizes.val = value;
      localStorage.setItem(key, JSON.stringify(value));
    },
  };

  const Example = () =>
    section(DataTable({ label: "Invoices to pay", schema, rows, widths }));

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{DataTable:r}=dn(e),i=[{name:`payee`,label:`Pay to`,type:`string`},{name:`amount`,label:`Amount`,type:`number`},{name:`currency`,label:`Currency`,type:`enum`,values:[{value:`USD`,label:`USD`},{value:`EUR`,label:`EUR`}]},{name:`dueDate`,label:`Due date`,type:`date`},{name:`status`,label:`Status`,type:`enum`,values:[{value:`paid`,label:`Paid`,color:`success`},{value:`processing`,label:`Processing`,color:`warning`},{value:`unpaid`,label:`Unpaid`,color:`danger`}]}],a=t.state([{id:`INV-001`,payee:`Acme Hosting`,amount:1250,currency:`USD`,dueDate:`2026-12-15`,status:`unpaid`},{id:`INV-002`,payee:`Northwind Supplies`,amount:89.9,currency:`EUR`,dueDate:`2026-12-01`,status:`paid`},{id:`INV-003`,payee:`Globex Consulting`,amount:4800,currency:`USD`,dueDate:`2026-12-20`,status:`processing`}]),o=`storybook:invoices-widths`,s=t.state(JSON.parse(localStorage.getItem(o)??`{}`)),c={values:()=>s.val,set:e=>{s.val=e,localStorage.setItem(o,JSON.stringify(e))}};return{Example:()=>n(r({label:`Invoices to pay`,schema:i,rows:a,widths:c}))}}},{title:`All together`,description:`The features together: sorting, filters in popovers, columns moved and resized, kept in localStorage, a link in a cell, a note in a header, and a Pay button changing the status of its invoice, the filtered rows following.`,code:`import dataFilter, {
  filterRows,
  type Filter,
  type FilterSource,
} from "@grucloud/bau-ui/dataFilter";
import dataTable, {
  sortRows,
  type ColumnOrder,
  type ColumnWidths,
  type Schema,
  type SortSource,
} from "@grucloud/bau-ui/dataTable";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, a, span, small } = bau.tags;

  const filters = dataFilter(context);
  const { DataTable } = dataTable(context);
  const { Button } = button(context, {
    size: "sm",
    variant: "outline",
    color: "primary",
  });

  const invoices = bau.state([
    {
      id: "INV-001",
      payee: "Acme Hosting",
      amount: 1250,
      currency: "USD",
      dueDate: "2026-12-15",
      status: "unpaid",
    },
    {
      id: "INV-002",
      payee: "Northwind Supplies",
      amount: 89.9,
      currency: "EUR",
      dueDate: "2026-12-01",
      status: "paid",
    },
    {
      id: "INV-003",
      payee: "Globex Consulting",
      amount: 4800,
      currency: "GBP",
      dueDate: "2026-12-20",
      status: "processing",
    },
    {
      id: "INV-004",
      payee: "Initech Software",
      amount: 299,
      currency: "USD",
      dueDate: "2027-01-05",
      status: "unpaid",
    },
    {
      id: "INV-005",
      payee: "Umbrella Office",
      amount: 15320.5,
      currency: "EUR",
      dueDate: "2026-11-28",
      status: "paid",
    },
  ]);

  // Paid: processing until the bank confirms it
  const pay = (id: string) =>
    (invoices.val = invoices.val.map((invoice) =>
      invoice.id == id ? { ...invoice, status: "processing" } : invoice
    ));

  // The columns: the header, how each value is shown and filtered
  const schema: Schema = [
    {
      name: "payee",
      label: "Pay to",
      type: "string",
      filter: filters.string,
      // The payee, in a link to its invoice
      renderCell: ({ value, row }) => a({ href: \`#\${row.id}\` }, value),
    },
    {
      name: "amount",
      label: "Amount",
      type: "number",
      filter: filters.number,
      // The label, and a note
      renderHeader: ({ field }) => span(field.label, " ", small("incl. tax")),
    },
    {
      name: "currency",
      label: "Currency",
      type: "enum",
      filter: filters.enum,
      values: [
        { value: "USD", label: "USD" },
        { value: "EUR", label: "EUR" },
        { value: "GBP", label: "GBP" },
      ],
    },
    { name: "dueDate", label: "Due date", type: "date", filter: filters.date },
    {
      name: "status",
      label: "Status",
      type: "enum",
      filter: filters.enum,
      values: [
        { value: "paid", label: "Paid", color: "success" },
        { value: "processing", label: "Processing", color: "warning" },
        { value: "unpaid", label: "Unpaid", color: "danger" },
      ],
    },
    // Not in the rows: an action on each
    {
      name: "actions",
      label: "Actions",
      type: "string",
      sortable: false,
      renderCell: ({ row }) =>
        Button(
          {
            disabled: row.status != "unpaid",
            "aria-label": \`Pay \${row.payee}\`,
            onclick: () => pay(row.id),
          },
          "Pay"
        ),
    },
  ];

  // The values of the filters, in a state; an app may keep them in the
  // query of the url: ?status=paid
  const values = bau.state<Filter>({});
  const filter: FilterSource = {
    values: () => values.val,
    set: (changes) => (values.val = { ...values.val, ...changes }),
  };
  // The column sorted by, "-amount" descending
  const sorted = bau.state<string | undefined>(undefined);
  const sort: SortSource = {
    values: () => sorted.val,
    set: (value) => (sorted.val = value),
  };
  // The invoices passing the filters, sorted
  const rows = bau.derive(() =>
    sortRows({
      schema,
      rows: filterRows({ schema, rows: invoices.val, filter: values.val }),
      sort: sorted.val,
    })
  );

  // The order and the widths of the columns, kept in localStorage: moved
  // and resized again on reload. A server could keep them instead.
  const stored = <T>(key: string, initial: T) => {
    const state = bau.state<T>(
      JSON.parse(localStorage.getItem(key) ?? "null") ?? initial
    );
    return {
      values: () => state.val,
      set: (value: T) => {
        state.val = value;
        localStorage.setItem(key, JSON.stringify(value));
      },
    };
  };
  const order: ColumnOrder = stored<string[]>("storybook:all-order", []);
  const widths: ColumnWidths = stored<Record<string, number>>(
    "storybook:all-widths",
    {}
  );

  const Example = () =>
    section(
      DataTable({
        label: "Invoices to pay",
        schema,
        rows,
        filter,
        order,
        widths,
        sort,
      })
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,a:r,span:i,small:a}=t.tags,o=bn(e),{DataTable:s}=dn(e),{Button:c}=q(e,{size:`sm`,variant:`outline`,color:`primary`}),l=t.state([{id:`INV-001`,payee:`Acme Hosting`,amount:1250,currency:`USD`,dueDate:`2026-12-15`,status:`unpaid`},{id:`INV-002`,payee:`Northwind Supplies`,amount:89.9,currency:`EUR`,dueDate:`2026-12-01`,status:`paid`},{id:`INV-003`,payee:`Globex Consulting`,amount:4800,currency:`GBP`,dueDate:`2026-12-20`,status:`processing`},{id:`INV-004`,payee:`Initech Software`,amount:299,currency:`USD`,dueDate:`2027-01-05`,status:`unpaid`},{id:`INV-005`,payee:`Umbrella Office`,amount:15320.5,currency:`EUR`,dueDate:`2026-11-28`,status:`paid`}]),u=e=>l.val=l.val.map(t=>t.id==e?{...t,status:`processing`}:t),d=[{name:`payee`,label:`Pay to`,type:`string`,filter:o.string,renderCell:({value:e,row:t})=>r({href:`#${t.id}`},e)},{name:`amount`,label:`Amount`,type:`number`,filter:o.number,renderHeader:({field:e})=>i(e.label,` `,a(`incl. tax`))},{name:`currency`,label:`Currency`,type:`enum`,filter:o.enum,values:[{value:`USD`,label:`USD`},{value:`EUR`,label:`EUR`},{value:`GBP`,label:`GBP`}]},{name:`dueDate`,label:`Due date`,type:`date`,filter:o.date},{name:`status`,label:`Status`,type:`enum`,filter:o.enum,values:[{value:`paid`,label:`Paid`,color:`success`},{value:`processing`,label:`Processing`,color:`warning`},{value:`unpaid`,label:`Unpaid`,color:`danger`}]},{name:`actions`,label:`Actions`,type:`string`,sortable:!1,renderCell:({row:e})=>c({disabled:e.status!=`unpaid`,"aria-label":`Pay ${e.payee}`,onclick:()=>u(e.id)},`Pay`)}],f=t.state({}),p={values:()=>f.val,set:e=>f.val={...f.val,...e}},m=t.state(void 0),h={values:()=>m.val,set:e=>m.val=e},g=t.derive(()=>un({schema:d,rows:vn({schema:d,rows:l.val,filter:f.val}),sort:m.val})),_=(e,n)=>{let r=t.state(JSON.parse(localStorage.getItem(e)??`null`)??n);return{values:()=>r.val,set:t=>{r.val=t,localStorage.setItem(e,JSON.stringify(t))}}},v=_(`storybook:all-order`,[]),y=_(`storybook:all-widths`,{});return{Example:()=>n(s({label:`Invoices to pay`,schema:d,rows:g,filter:p,order:v,widths:y,sort:h}))}}}]},Sn=e=>{let{PageExample:t}=$(e);return{DataTableExamples:()=>t(xn)}};function Cn(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,a=r`
    display: flex;
    align-items: center;
    .content {
      margin: 1rem;
      font-weight: 400;
      font-size: 0.875rem;
    }
    &::before,
    &::after {
      content: "";
      width: 100%;
      height: 0px;
      border-top: 1px solid var(--color-emphasis-200);
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...s},c]=V(e);return i({...!c?.length&&{role:`separator`},...s,class:[`divider`,n,a,t?.class,s?.class]},i({class:`content`},c))}return{Divider:o}}var wn={title:`Divider`,package:`divider`,description:`The divider component is a separator between components`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/divider/divider.js`,importStatement:`import divider from "@grucloud/bau-ui/divider";`,examples:[{title:`Simple Divider`,description:`A simple divider.`,code:`import divider from "@grucloud/bau-ui/divider";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { Divider } = divider(context);

  const Example = () => {
    return section(Divider("OR"));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{Divider:r}=Cn(e);return{Example:()=>n(r(`OR`))}}}],variantColorTableDisable:!0,variantSizeDisable:!0},Tn=e=>{let{PageExample:t}=$(e);return{DividerExamples:()=>t(wn)}};function En(e,t){let{bau:n,css:r}=e,{div:i}=n.tags,a=r`
    position: fixed;
    top: 80px;
    left: 0px;
    z-index: 2;
    & .overlay {
      position: fixed;
      visibility: hidden;
      z-index: -1;
      opacity: 0;
      background-color: var(--background-color);
      top: 0;
      left: 0;
      height: 100%;
      width: 100%;
      transition: opacity var(--transition-fast) ease-out;
    }
    & .overlay-open {
      visibility: visible;
      z-index: 1;
      opacity: 0.5;
    }
    & .content {
      transform: translate(-100%, 0px);
      z-index: 2;
      position: absolute;
      box-shadow: var(--shadow-m);
      background-color: var(--background-color);
      top: 0;
      left: 0;
      transition: transform var(--transition-fast) ease-out;
    }
    & .content-open {
      transform: translate(0%, 0px);
      z-index: 2;
      position: absolute;
      box-shadow: var(--shadow-m);
      background-color: var(--background-color);
      top: 0;
      left: 0;
      transition: transform var(--transition-fast) ease-out;
    }
  `;function o(...e){let[{color:n,variant:r=`outline`,size:o,openState:s,...c},l]=V(e),u,d=(e,t)=>{t?(u=document.activeElement,requestAnimationFrame(()=>e.querySelector(Be)?.focus())):e.contains(document.activeElement)&&u?.focus()},f=e=>{let t=[...e.currentTarget.querySelector(`.content`).querySelectorAll(Be)].filter(e=>!e.disabled),[n,r]=[t[0],t.at(-1)],[i,a]=e.shiftKey?[n,r]:[r,n];document.activeElement==i&&(e.preventDefault(),a.focus())};return i({class:[a,t?.class,c.class],onkeydown:e=>{e.key==`Escape`?s.val=!1:e.key==`Tab`&&f(e)}},i({class:()=>[`overlay`,s.val&&`overlay-open`],onclick:()=>{s.val=!1}}),i({...c,class:()=>[`content`,s.val&&`content-open`],inert:({element:e})=>{let t=s.val;return d(e,t),!t}},l))}return{Drawer:o}}var Dn={title:`Drawer`,package:`drawer`,description:`The drawer show and hide a menu.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/drawer/drawer.js`,importStatement:`import drawer from "@grucloud/bau-ui/drawer";`,examples:[{title:`Default`,description:`A simple drawer.`,code:`import drawer from "@grucloud/bau-ui/drawer";
import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import navBarMenu from "../../components/navBarMenu";

export default (context: Context) => {
  const { bau } = context;
  const { section, p } = bau.tags;

  const { Drawer } = drawer(context);
  const { Button } = button(context, { color: "neutral", variant: "outline" });
  const { NavBarMenu } = navBarMenu(context);

  const Example = () => {
    const openState = bau.state(false);
    return section(
      p("Click on the button to open and close the drawer."),
      Button(
        {
          onclick: () => {
            openState.val = !openState.val;
          },
        },
        "OPEN DRAWER"
      ),
      Drawer({ openState }, NavBarMenu())
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,p:r}=t.tags,{Drawer:i}=En(e),{Button:a}=q(e,{color:`neutral`,variant:`outline`}),{NavBarMenu:o}=ge(e);return{Example:()=>{let e=t.state(!1);return n(r(`Click on the button to open and close the drawer.`),a({onclick:()=>{e.val=!e.val}},`OPEN DRAWER`),i({openState:e},o()))}}}}]},On=e=>{let{PageExample:t}=$(e);return{DrawerExamples:()=>t(Dn)}},kn=0;function An(e){let{bau:t}=e,{li:n}=t.tags,{Button:r}=q(e),{List:i}=Y(e);function a({role:a,label:o,items:s,Item:c,itemProps:l,onClickItem:u,activeOnOpen:d,listProps:f,buttonProps:p,buttonChildren:m,color:h,variant:g,size:_}){let{Popover:v,...y}=pt(e),b=t.state(0),x=t.state(!1),S=`${a}-${++kn}`,C=e=>`${S}-item-${e}`,w=()=>{d&&(b.val=d()),y.open(),O.focus(),x.val=!0},T=y.close,E=()=>s.length-1,D=e=>{if(!A.open){(e.key==`ArrowDown`||e.key==`ArrowUp`)&&(e.preventDefault(),w());return}let t=b.val,n={ArrowDown:()=>t<E()?t+1:0,ArrowUp:()=>t<=0?E():t-1,Home:()=>0,End:E};if(n[e.key])b.val=n[e.key](),O.children[b.val].scrollIntoView({block:`nearest`});else if(e.key==`Enter`||e.key==` `){let e=O.children[t];(e.firstElementChild??e).click()}else if(e.key==`Escape`)T();else return;e.preventDefault()},O=i({id:`${S}-list`,role:a,tabindex:`-1`,"aria-label":o,"aria-activedescendant":()=>C(b.val),class:[h,g],...f},s.map((e,t)=>n({id:C(t),class:()=>[b.val==t&&`active`],onclick:e=>{b.val=t,u(t),e.preventDefault()},...l(t)},c(e)))),k=r({type:`button`,"aria-haspopup":a,"aria-controls":`${S}-list`,"aria-expanded":()=>String(x.val),onclick:e=>{A.open?T():w(),e.preventDefault()},color:h,variant:g,size:_,...p},m),A=v({"aria-label":o,triggerEl:k,contentEl:O,onClose:()=>x.val=!1});return{buttonEl:k,popoverEl:A,onkeydown:D,close:T}}return{PopupList:a}}function jn(e,t={}){let{bau:n}=e,{div:r}=n.tags,{PopupList:i}=An(e);function a({size:e=t.size??`md`,variant:n=t.variant??`outline`,color:a=t.color??`neutral`,label:o,ListItem:s,items:c,...l}){let{buttonEl:u,popoverEl:d,onkeydown:f,close:p}=i({role:`menu`,label:o,items:c,Item:s,itemProps:()=>({role:`menuitem`}),onClickItem:()=>p(),activeOnOpen:()=>0,buttonChildren:o,color:a,variant:n,size:e});return r({...l,class:[`dropdownMenu`,a,e,t.class,l.class],onkeydown:f},u,d)}return{DropdownMenu:a}}var Mn=(e,t)=>{let{bau:n}=e,{div:r,span:i}=n.tags,{DropdownMenu:a}=jn(e,t),o=[{label:`List`},{label:`Plan`},{label:`Apply`}],s=e=>r(i(e.label));return{GridItem:e=>a({...e,items:o,ListItem:s,label:`Action`})}},Nn={title:`Dropdown Menu`,package:`dropdownMenu`,description:`The dropdown menu shows a menu when a button is clicked.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/dropdownMenu/dropdownMenu.js`,importStatement:`import dropdownMenu from "@grucloud/bau-ui/dropdownMenu";`,examples:[{title:`Simple Dropdown Menu`,description:`A simple dropdown menu.`,code:`import dropdownMenu from "@grucloud/bau-ui/dropdownMenu";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, div, span } = bau.tags;

  const { DropdownMenu } = dropdownMenu(context);

  const items = [
    { label: "List" },
    {
      label: "Plan",
    },
    { label: "Apply" },
  ];

  const ListItem = (option: any) =>
    div(
      {
        onclick: () => {
          alert(\`click  \${option.label}\`);
        },
      },
      span(option.label)
    );

  const Example = () => {
    return section(
      DropdownMenu({
        items,
        ListItem,
        label: "Action",
      })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,div:r,span:i}=t.tags,{DropdownMenu:a}=jn(e),o=[{label:`List`},{label:`Plan`},{label:`Apply`}],s=e=>r({onclick:()=>{alert(`click  ${e.label}`)}},i(e.label));return{Example:()=>n(a({items:o,ListItem:s,label:`Action`}))}}}],gridItem:Mn},Pn=e=>{let{PageExample:t}=$(e);return{DropdownMenuExamples:()=>t(Nn)}},Fn=(e,t)=>{let n={data:{name:`Root Menu`,href:`#drilldown-gallery`},children:[{data:{name:`Menu 1`,href:`#dd-menu1`},children:[{data:{name:`Sub Menu 1`,href:`#dd-menusub2`},children:[{data:{name:`Sub Sub Menu 1`,href:`#menusubsub1`}}]},{data:{name:`Sub Menu 2`,href:`#menusub1`}}]},{data:{name:`Menu 2`,href:`#dd-menu2`},children:[{data:{name:`Sub Menu 21`,href:`#menusub21`}}]},{data:{name:`Menu 3`,href:`#menu3`}}]},{DrillDownMenu:r}=pe(e,t);return{GridItem:e=>r({id:`drilldown-gallery`,tree:n,...e})}},In={title:`DrilldownMenu`,package:`drilldownMenu`,description:`The drilldown menu component helps navigate thought hierachical data.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/drilldownMenu/drilldownMenu.js`,importStatement:`import drilldownMenu from "@grucloud/bau-ui/drilldownMenu";`,examples:[{title:`Default`,description:`A simple drilldown menu.`,code:`import drillDownMenu, { type Tree } from "@grucloud/bau-ui/drillDownMenu";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const tree: Tree = {
    data: { name: "Root Menu", href: "#drilldown-example" },
    children: [
      {
        data: { name: "Menu 1", href: "#dd-menu1" },
        children: [
          {
            data: { name: "Sub Menu 1", href: "#dd-menusub2" },
            children: [
              { data: { name: "Sub Sub Menu 1", href: "#menusubsub1" } },
            ],
          },
          { data: { name: "Sub Menu 2", href: "#menusub1" } },
        ],
      },
      {
        data: { name: "Menu 2", href: "#dd-menu2" },
        children: [{ data: { name: "Sub Menu 21", href: "#menusub21" } }],
      },
      {
        data: { name: "Menu 3", href: "#menu3" },
      },
    ],
  };

  const { DrillDownMenu } = drillDownMenu(context, {
    base: "/components/drillDownMenu",
    hashBased: true,
  });

  const Example = () => {
    return section({ id: "drilldown-example" }, DrillDownMenu({ tree }));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,r={data:{name:`Root Menu`,href:`#drilldown-example`},children:[{data:{name:`Menu 1`,href:`#dd-menu1`},children:[{data:{name:`Sub Menu 1`,href:`#dd-menusub2`},children:[{data:{name:`Sub Sub Menu 1`,href:`#menusubsub1`}}]},{data:{name:`Sub Menu 2`,href:`#menusub1`}}]},{data:{name:`Menu 2`,href:`#dd-menu2`},children:[{data:{name:`Sub Menu 21`,href:`#menusub21`}}]},{data:{name:`Menu 3`,href:`#menu3`}}]},{DrillDownMenu:i}=pe(e,{base:`/components/drillDownMenu`,hashBased:!0});return{Example:()=>n({id:`drilldown-example`},i({tree:r}))}}}],gridItem:(e,t)=>Fn(e,{base:`/components/drillDownMenu`,hashBased:!0,...t})},Ln=e=>{let{PageExample:t}=$(e);return{DrillDownMenuExamples:()=>t(In)}};function Rn(e,t={}){let{bau:n,css:r}=e,{div:i,label:a,input:o}=n.tags,s={base:r`
      display: inline-flex;
      & input {
        width: 0.1px;
        height: 0.1px;
        opacity: 0;
        overflow: hidden;
        position: absolute;
        z-index: -1;
      }
      & label {
        padding: 1rem;
        border-radius: var(--global-radius);
        display: inline-flex;
        justify-content: center;
        align-items: center;
        cursor: pointer;
        transition: all var(--transition-slow) ease-out;
        &:hover.solid {
          filter: brightness(var(--brightness-hover-always)) !important;
        }
        &:hover {
          filter: brightness(var(--brightness-hover));
        }
      }
      & label:has(input:focus-visible) {
        outline: 2px solid var(--color-primary);
        outline-offset: 2px;
      }
    `,disabled:r`
      & label {
        &:hover {
          box-shadow: var(--shadow-s);
        }
        cursor: not-allowed;
      }
    `};function c(e){let{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:c=t.color??`neutral`,Component:l,disabled:u,...d}=e;return i({class:[s.base,u&&s.disabled,t?.class,e.class]},a({class:[r,c,n]},l({disabled:u}),o({type:`file`,disabled:u,...d})))}return{FileInput:c}}var zn=(e,t)=>{let{tr:n,bau:r,css:i,config:a}=e,{svg:o,use:s}=r.tagsNS(`http://www.w3.org/2000/svg`),{div:c,span:l}=r.tags,u=r.state(`No file selected`),{FileInput:d}=Rn(e,t),f=e=>{let t=e.target.files[0];t?u.val=t.name:u.val=`No file selected`},p=({disabled:e})=>c({class:[i`
            display: flex;
            align-items: center;
            flex-direction: column;
            stroke: var(--font-color-base);
            fill: var(--font-color-base);
            gap: 1rem;
          `,e&&i`
              color: var(--color-emphasis-500);
              fill: var(--font-color-disabled);
            `]},o({width:100,height:100,fill:`currentColor`},s({href:`${a.base}/uploadIcon.svg#Capa_1`})),l(n(`Choose a file to upload`)));return{GridItem:e=>d({Component:p,name:`file`,accept:`text/*`,onchange:f,...e})}},Bn={title:`File Input`,package:`fileInput`,description:`The fileInput component displays wraps the native input file type.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/fileInput/fileInput.js`,importStatement:`import fileInput from "@grucloud/bau-ui/fileInput";`,examples:[{title:`Default`,description:`A simple file input.`,code:`import fileInput from "@grucloud/bau-ui/fileInput";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { tr, bau, css, config } = context;

  const { svg, use } = bau.tagsNS("http://www.w3.org/2000/svg");
  const { section, div, span } = bau.tags;

  const { FileInput } = fileInput(context);

  const FileInputLabel = ({ disabled }: any) =>
    div(
      {
        class: [
          css\`
            display: flex;
            align-items: center;
            flex-direction: column;
            stroke: var(--font-color-base);
            fill: var(--font-color-base);
            gap: 1rem;
          \`,
          disabled &&
            css\`
              color: var(--color-emphasis-500);
              fill: var(--font-color-disabled);
            \`,
        ],
      },
      svg(
        { width: 100, height: 100, fill: "currentColor" },
        use({ href: \`\${config.base}/uploadIcon.svg#Capa_1\` })
      ),
      span(tr("Choose a file to upload"))
    );

  const Example = () => {
    const fileState = bau.state("No file selected");

    const onchange = (event: any) => {
      const file = event.target.files[0];
      if (file) {
        fileState.val = file.name;
      } else {
        fileState.val = "No file selected";
      }
    };

    return section(
      FileInput({
        Component: FileInputLabel,
        name: "file",
        accept: "text/*",
        onchange,
      }),
      div("File selected: ", fileState)
    );
  };

  return { Example };
};
`,createComponent:e=>{let{tr:t,bau:n,css:r,config:i}=e,{svg:a,use:o}=n.tagsNS(`http://www.w3.org/2000/svg`),{section:s,div:c,span:l}=n.tags,{FileInput:u}=Rn(e),d=({disabled:e})=>c({class:[r`
            display: flex;
            align-items: center;
            flex-direction: column;
            stroke: var(--font-color-base);
            fill: var(--font-color-base);
            gap: 1rem;
          `,e&&r`
              color: var(--color-emphasis-500);
              fill: var(--font-color-disabled);
            `]},a({width:100,height:100,fill:`currentColor`},o({href:`${i.base}/uploadIcon.svg#Capa_1`})),l(t(`Choose a file to upload`)));return{Example:()=>{let e=n.state(`No file selected`);return s(u({Component:d,name:`file`,accept:`text/*`,onchange:t=>{let n=t.target.files[0];n?e.val=n.name:e.val=`No file selected`}}),c(`File selected: `,e))}}}}],gridItem:zn},Vn=e=>{let{PageExample:t}=$(e);return{FileInputExamples:()=>t(Bn)}};function Hn(e,t={}){let{bau:n,css:r}=e,{form:i}=n.tags,a=r`
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
    padding: 1rem;
    min-width: 350px;
    & > header {
      & h1 {
        font-size: 1.3rem;
      }
    }
    & section,
    article {
      display: inline-flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    &
      label:has(
        :is(
            input[type="text"],
            input[type="password"],
            input[type="email"],
            input[type="search"]
          )
      ),
    legend {
      display: inline-flex;
      flex-direction: column;
      gap: 0.3rem;
      font-weight: 500;
      font-size: smaller;
      color: var(--color-content-secondary);
    }
    & fieldset {
      border-radius: var(--global-radius);
    }
    & footer {
      display: flex;
      gap: 1rem;
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,content:s,...c},l]=V(e);return i({...c,class:[`form`,o,r,n,a,t?.class,c?.class]},l)}return{Form:o}}function Un(e,t={}){let{bau:n,css:r,keyframes:i}=e,{span:a}=n.tags,o=r`
    position: relative;
    &:hover[aria-busy="true"] {
      cursor: default;
    }
    & .spinner {
      position: absolute;
    }
    & span {
      &.loading {
        animation: ${i`
0% {
      opacity: 1;
}
100% {
      opacity: 0;
}
`} 0.5s;
        opacity: 0;
      }
    }
    &.md {
      padding-left: 0.5rem;
      padding-right: 0.5rem;
    }
  `;function s(...n){let[{size:r=t.size??`md`,variant:i=t.variant??`plain`,color:s=t.color??`neutral`,loading:c,...l},u]=V(n),{Button:d}=q(e),{Spinner:f}=ht(e),p=()=>c&&typeof c==`object`?c.val:c;return d({...l,"aria-busy":()=>String(!!p()),class:[`loadingButton`,r,i,s,o,t?.class,l?.class]},f({size:r,variant:i,color:s,visibility:c,"aria-hidden":`true`}),a({class:()=>[p()&&`loading`]},u))}return{LoadingButton:s}}var Wn={title:`Form`,package:`form`,description:`The form component displays an html form.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/form/form.js`,importStatement:`import form from "@grucloud/bau-ui/form";`,examples:[{title:`Simple form`,description:`A simple form.`,code:`import form from "@grucloud/bau-ui/form";
import input from "@grucloud/bau-ui/input";
import button from "@grucloud/bau-ui/button";

import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, h1, header, label, footer } = bau.tags;

  const { Form } = form(context);
  const { Button } = button(context, { variant: "solid", color: "primary" });
  const { Input } = input(context);

  function Example({ onSubmitted = () => {} }: any) {
    const onsubmit = async (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
      onSubmitted(payload);
    };

    return Form(
      { onsubmit },
      header(h1("Form with input")),
      section(
        label(
          "Branch",
          Input({
            placeholder: "Branch",
            name: "branch",
            required: true,
          })
        )
      ),
      footer(Button({ type: "submit" }, "Click"))
    );
  }

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,h1:r,header:i,label:a,footer:o}=t.tags,{Form:s}=Hn(e),{Button:c}=q(e,{variant:`solid`,color:`primary`}),{Input:l}=X(e);function u({onSubmitted:e=()=>{}}){return s({onsubmit:async t=>{t.preventDefault();let n=Object.fromEntries(new FormData(t.currentTarget));alert(JSON.stringify(n)),e(n)}},i(r(`Form with input`)),n(a(`Branch`,l({placeholder:`Branch`,name:`branch`,required:!0}))),o(c({type:`submit`},`Click`)))}return{Example:u}}},{title:`Form with state`,description:`A form with input state and a dervied state.`,code:`import { Context } from "@grucloud/bau-ui/context";
import form from "@grucloud/bau-ui/form";
import input from "@grucloud/bau-ui/input";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau } = context;
  const { section, h1, header, label, footer, em, span } = bau.tags;

  const inputState = bau.state("");
  const disabledState = bau.derive(() => inputState.val !== "Delete");

  const { Form } = form(context);
  const { Button } = button(context, { variant: "solid", color: "danger" });
  const { Input } = input(context);

  function Example({ onSubmitted = () => {} }: any) {
    const onsubmit = async (event: any) => {
      event.preventDefault();
      onSubmitted();
    };

    return Form(
      { onsubmit },
      header(h1("Delete Protection")),
      section(
        label(
          span(
            "Type ",
            em("Delete"),
            " to confirm the destruction of the resource."
          ),
          Input({
            autofocus: true,
            placeholder: "Type 'Delete'",
            name: "check",
            required: true,
            value: inputState,
            oninput: ({ target }: { target: HTMLInputElement }) =>
              (inputState.val = target.value),
          })
        )
      ),
      footer(Button({ type: "submit", disabled: disabledState }, "Delete"))
    );
  }

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,h1:r,header:i,label:a,footer:o,em:s,span:c}=t.tags,l=t.state(``),u=t.derive(()=>l.val!==`Delete`),{Form:d}=Hn(e),{Button:f}=q(e,{variant:`solid`,color:`danger`}),{Input:p}=X(e);function m({onSubmitted:e=()=>{}}){return d({onsubmit:async t=>{t.preventDefault(),e()}},i(r(`Delete Protection`)),n(a(c(`Type `,s(`Delete`),` to confirm the destruction of the resource.`),p({autofocus:!0,placeholder:`Type 'Delete'`,name:`check`,required:!0,value:l,oninput:({target:e})=>l.val=e.value}))),o(f({type:`submit`,disabled:u},`Delete`)))}return{Example:m}}},{title:`Login page`,description:`A login page.`,code:`import form from "@grucloud/bau-ui/form";
import input from "@grucloud/bau-ui/input";
import loadingButton from "@grucloud/bau-ui/loadingButton";
import alert from "@grucloud/bau-ui/alert";

import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css, config } = context;
  const { section, h1, header, label, img, footer } = bau.tags;

  const { LoadingButton } = loadingButton(context, {
    variant: "solid",
    color: "primary",
  });
  const { Alert } = alert(context, { variant: "outline", color: "danger" });
  const { Input } = input(context);
  const { Form } = form(context, {
    class: css\`
      max-width: 400px;
      & > header {
        text-align: center;
      }
      & > footer {
        & button {
          flex-grow: 1;
        }
      }
    \`,
  });

  type LoginFormProp = {
    onLoggedIn: (response: object) => void;
  };

  function Example({ onLoggedIn = () => {} }: LoginFormProp) {
    const loadingState = bau.state(false);
    const errorMessageState = bau.state("");

    const onsubmit = async (event: any) => {
      event.preventDefault();
      const { username, password } = Object.fromEntries(
        new FormData(event.currentTarget)
      );
      try {
        loadingState.val = true;
        const response = await fetch("/auth/login", {
          method: "post",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            username,
            password,
          }),
        });
        if (response.ok) {
          const json = await response.json();
          onLoggedIn(json);
        } else if (response.status == 401) {
          errorMessageState.val = "Invalid username or password";
        } else {
          errorMessageState.val = response.statusText;
        }
      } catch (error: any) {
        errorMessageState.val = error.message;
      } finally {
        loadingState.val = false;
      }
    };

    return Form(
      { onsubmit },
      header(
        img({ width: "100", height: "100", src: \`\${config.base}/gc.svg\` }),
        h1("Login to Grucloud")
      ),
      section(
        () => errorMessageState.val && Alert(errorMessageState.val),
        label(
          "Email",
          Input({
            type: "email",
            autofocus: true,
            placeholder: "Email",
            name: "username",
            autocomplete: "username",
            required: true,
          })
        ),
        label(
          "Password",
          Input({
            type: "password",
            placeholder: "Password",
            name: "password",
            autocomplete: "current-password",
            minlength: "8",
            required: true,
          })
        )
      ),
      footer(
        LoadingButton(
          {
            type: "submit",
            loading: loadingState,
          },
          "Login"
        )
      )
    );
  }

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n,config:r}=e,{section:i,h1:a,header:o,label:s,img:c,footer:l}=t.tags,{LoadingButton:u}=Un(e,{variant:`solid`,color:`primary`}),{Alert:d}=$e(e,{variant:`outline`,color:`danger`}),{Input:f}=X(e),{Form:p}=Hn(e,{class:n`
      max-width: 400px;
      & > header {
        text-align: center;
      }
      & > footer {
        & button {
          flex-grow: 1;
        }
      }
    `});function m({onLoggedIn:e=()=>{}}){let n=t.state(!1),m=t.state(``);return p({onsubmit:async t=>{t.preventDefault();let{username:r,password:i}=Object.fromEntries(new FormData(t.currentTarget));try{n.val=!0;let t=await fetch(`/auth/login`,{method:`post`,headers:{"Content-Type":`application/json`},body:JSON.stringify({username:r,password:i})});t.ok?e(await t.json()):t.status==401?m.val=`Invalid username or password`:m.val=t.statusText}catch(e){m.val=e.message}finally{n.val=!1}}},o(c({width:`100`,height:`100`,src:`${r.base}/gc.svg`}),a(`Login to Grucloud`)),i(()=>m.val&&d(m.val),s(`Email`,f({type:`email`,autofocus:!0,placeholder:`Email`,name:`username`,autocomplete:`username`,required:!0})),s(`Password`,f({type:`password`,placeholder:`Password`,name:`password`,autocomplete:`current-password`,minlength:`8`,required:!0}))),l(u({type:`submit`,loading:n},`Login`)))}return{Example:m}}}]},Gn=e=>{let{PageExample:t}=$(e);return{FormExamples:()=>t(Wn)}},Kn=(e,t={})=>{let{Input:n}=X(e,t),r=({color:e,variant:t,size:n,options:r})=>`myinput-gallery-${e??r.color}-${t??r.variant}-${n??r.size}`;return{GridItem:({color:e,variant:i,size:a,...o})=>n({"aria-label":r({color:e,variant:i,size:a,options:t}),name:r({color:e,variant:i,size:a,options:t}),placeholder:`Enter text`,color:e,variant:i,size:a,...o})}},qn={title:`Input`,package:`input`,description:`The input component allows user to enter text.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/input/input.js`,importStatement:`import input from "@grucloud/bau-ui/input";`,examples:[{title:`Uncontrolled Input`,description:`Various uncontrolled inputs.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import input from "@grucloud/bau-ui/input";
import form from "@grucloud/bau-ui/form";

export default (context: Context) => {
  const { bau } = context;
  const { article, footer, label } = bau.tags;

  const { Input } = input(context);
  const { Form } = form(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return Form(
      { onsubmit },
      article(
        label(
          "Basic input",
          Input({
            name: "my-input",
            placeholder: "Enter Text",
          })
        ),
        label(
          "Required input",
          Input({
            required: true,
            name: "my-required-input",
            placeholder: "Enter Text",
          })
        ),
        label(
          "Input with minLength/maxLength",
          Input({
            name: "my-required-input-min-max",
            placeholder: "Enter Text",
            required: true,
            minLength: 3,
            maxLength: 24,
          })
        ),
        label(
          "Input with custom error message",
          Input({
            name: "my-required-input-custom",
            placeholder: "Enter Text",
            required: true,
            minLength: 3,
            maxLength: 24,
            oninvalid: (event: any) => {
              event.target.setCustomValidity(
                "Please select the correct format."
              );
            },
          })
        ),
        label(
          "Disabled input",
          Input({
            name: "my-input-disabled",
            placeholder: "Enter Text",
            disabled: true,
          })
        )
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{article:n,footer:r,label:i}=t.tags,{Input:a}=X(e),{Form:o}=Hn(e),{Button:s}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>o({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},n(i(`Basic input`,a({name:`my-input`,placeholder:`Enter Text`})),i(`Required input`,a({required:!0,name:`my-required-input`,placeholder:`Enter Text`})),i(`Input with minLength/maxLength`,a({name:`my-required-input-min-max`,placeholder:`Enter Text`,required:!0,minLength:3,maxLength:24})),i(`Input with custom error message`,a({name:`my-required-input-custom`,placeholder:`Enter Text`,required:!0,minLength:3,maxLength:24,oninvalid:e=>{e.target.setCustomValidity(`Please select the correct format.`)}})),i(`Disabled input`,a({name:`my-input-disabled`,placeholder:`Enter Text`,disabled:!0}))),r(s({type:`submit`},`Submit`)))}}},{title:`Controlled Input`,description:`Various controlled inputs.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import input from "@grucloud/bau-ui/input";
import form from "@grucloud/bau-ui/form";

export default (context: Context) => {
  const { bau } = context;
  const { article, footer, label } = bau.tags;

  const { Input } = input(context);
  const { Form } = form(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const Example = () => {
    const inputState = bau.state("");
    const disableButtonState = bau.derive(() => inputState.val == "");

    const oninput = (event: any) => (inputState.val = event.target.value);
    const onsubmit = (event: any) => {
      event.preventDefault();
      //const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(inputState.val);
    };

    return Form(
      { onsubmit },
      article(
        label(
          "Input",
          Input({
            name: "my-input",
            placeholder: "Enter Text",
            value: inputState,
            oninput,
          })
        )
      ),
      footer(
        ButtonSubmit({ type: "submit", disabled: disableButtonState }, "Submit")
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{article:n,footer:r,label:i}=t.tags,{Input:a}=X(e),{Form:o}=Hn(e),{Button:s}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>{let e=t.state(``),c=t.derive(()=>e.val==``);return o({onsubmit:t=>{t.preventDefault(),alert(e.val)}},n(i(`Input`,a({name:`my-input`,placeholder:`Enter Text`,value:e,oninput:t=>e.val=t.target.value}))),r(s({type:`submit`,disabled:c},`Submit`)))}}}}],gridItem:Kn},Jn=e=>{let{PageExample:t}=$(e);return{InputExamples:()=>t(qn)}},Yn=(e,t={})=>{let{InputSearch:n}=he(e,t);return{GridItem:e=>n({name:`myinputSearch-gallery-${t.color}-${t.variant}-${t.size}`,id:`myinputSearch-gallery-${t.color??e.color}-${t.variant??e.variant}-${e.size??t.size}`,placeholder:`Enter text`,...e})}},Xn={title:`Input Search`,package:`inputSearch`,description:`The inputSearch component is an input of type 'search' with an icon on the left hand side.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/inputSearch/inputSearch.js`,importStatement:`import inputSearch from "@grucloud/bau-ui/inputSearch";`,examples:[{title:`Basic`,description:`A simple inputSearch.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import inputSearch from "@grucloud/bau-ui/inputSearch";
import form from "@grucloud/bau-ui/form";

export default (context: Context) => {
  const { bau } = context;
  const { label, footer, article } = bau.tags;

  const { Form } = form(context);
  const { InputSearch } = inputSearch(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return Form(
      { onsubmit },
      article(
        label(
          "Basic inputSearch",
          InputSearch({
            name: "my-inputSearch",
            placeholder: "Enter Text",
          })
        ),
        label(
          "Disabled inputSearch",
          InputSearch({
            name: "my-inputSearch-disabled",
            placeholder: "Enter Text",
            disabled: true,
          })
        )
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{label:n,footer:r,article:i}=t.tags,{Form:a}=Hn(e),{InputSearch:o}=he(e),{Button:s}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>a({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i(n(`Basic inputSearch`,o({name:`my-inputSearch`,placeholder:`Enter Text`})),n(`Disabled inputSearch`,o({name:`my-inputSearch-disabled`,placeholder:`Enter Text`,disabled:!0}))),r(s({type:`submit`},`Submit`)))}}}],gridItem:Yn},Zn=e=>{let{PageExample:t}=$(e);return{InputSearchExamples:()=>t(Xn)}};function Qn(e,t={}){let{bau:n,css:r}=e,{ul:i}=n.tags,a=r`
    display: flex;
    flex-direction: column;
    list-style: none;
    padding-left: 0;
    & li {
      margin: 0.5rem 0;
      display: flex;
      flex-direction: column;
      font-size: smaller;
      line-height: 1.6rem;
      & label {
        color: var(--font-color-secondary);
      }
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...s},c]=V(e);return i({...s,class:[`keyValueList`,a,t?.class,s?.class]},c)}return{KeyValueList:o}}var $n={title:`KeyValueList`,package:`keyValueList`,description:`The keyValueList component displays a list of key value pair`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/keyValueList/keyValueList.js`,importStatement:`import keyValueList from "@grucloud/bau-ui/keyValueList";`,examples:[{title:`Vertical keyValueList`,description:`A vertical keyValueList.`,code:`import keyValueList from "@grucloud/bau-ui/keyValueList";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, li, label, span } = bau.tags;

  const { KeyValueList } = keyValueList(context);

  const Example = () => {
    return section(
      KeyValueList(
        li(label("My label"), span("My Value")),
        li(label("My other label"), span("My Other Value"))
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,li:r,label:i,span:a}=t.tags,{KeyValueList:o}=Qn(e);return{Example:()=>n(o(r(i(`My label`),a(`My Value`)),r(i(`My other label`),a(`My Other Value`))))}}},{title:`Horizontal keyValueList`,description:`A horizontal keyValueList.`,code:`import keyValueList from "@grucloud/bau-ui/keyValueList";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, li, label, span } = bau.tags;

  const { KeyValueList } = keyValueList(context, {
    class: css\`
      &.keyValueList {
        flex-direction: row;
        gap: 1rem;
      }
    \`,
  });

  const Example = () => {
    return section(
      KeyValueList(
        li(label("My label"), span("My Value")),
        li(label("My other label"), span("My Other Value"))
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,li:i,label:a,span:o}=t.tags,{KeyValueList:s}=Qn(e,{class:n`
      &.keyValueList {
        flex-direction: row;
        gap: 1rem;
      }
    `});return{Example:()=>r(s(i(a(`My label`),o(`My Value`)),i(a(`My other label`),o(`My Other Value`))))}}}]},er=e=>{let{PageExample:t}=$(e);return{KeyValueListExamples:()=>t($n)}};function tr(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,{Spinner:a}=ht(e,{size:`lg`}),{Alert:o}=$e(e,{color:`danger`}),s=()=>i({class:r`
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        `},a({visibility:!0})),c=e=>o(e.message);function l({getModule:r,name:a,loading:o=t.loading??s,error:l=t.error??c,props:u={}}){let d=n.state(void 0),f=n.state(!1);return r().then(t=>{d.val=t.default(e)[a](u)}).catch(e=>{f.val=e.message}),i({"aria-busy":()=>!d.val&&!f.val},()=>f.val?l({message:f.val}):d.val??o())}return{Lazy:l}}var nr=`modulepreload`,rr=function(e){return`/bau/bau-ui/`+e},ir={},ar={},or=function(e){return e.pathname.endsWith(`.css`)},sr=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},cr=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=rr(t,n);let r=s(t),i=or(r);return sr(ir,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?ar[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:nr,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete ar[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(ar[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},lr={title:`Lazy`,package:`lazy`,description:`The lazy component delays the loading of a component, hence improving the initial bundle size.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/lazy/lazy.js`,importStatement:`import lazy from "@grucloud/bau-ui/lazy";`,examples:[{title:`Simple`,description:`Lazy load a component.`,code:`import { Context } from "@grucloud/bau-ui/context";
import lazy from "@grucloud/bau-ui/lazy";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { Lazy } = lazy(context);
  const { Button } = button(context);

  const Example = () => {
    const showState = bau.state(false);

    return section(
      Button({ onclick: () => (showState.val = !showState.val) }, () =>
        showState.val ? "Hide" : "Show"
      ),
      () =>
        showState.val &&
        Lazy({
          getModule: () => import("./myComponent"),
          name: "MyComponent",
          props: { message: "myValue" },
        })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{Lazy:r}=tr(e),{Button:i}=q(e);return{Example:()=>{let e=t.state(!1);return n(i({onclick:()=>e.val=!e.val},()=>e.val?`Hide`:`Show`),()=>e.val&&r({getModule:()=>cr(()=>import(`./myComponent-vwHPOo0b.js`),[]),name:`MyComponent`,props:{message:`myValue`}}))}}}},{title:`Custom Loader`,description:`Custom loader and error`,code:`import { Context } from "@grucloud/bau-ui/context";
import lazy from "@grucloud/bau-ui/lazy";
import button from "@grucloud/bau-ui/button";
export default (context: Context) => {
  const { bau } = context;
  const { section, div } = bau.tags;

  const showState = bau.state(false);

  const { Lazy } = lazy(context, {
    loading: () => div("My Custom Loading"),
    error: (_error: any) => div("My Custom Error"),
  });
  const { Button } = button(context);

  const Example = () =>
    section(
      Button({ onclick: () => (showState.val = !showState.val) }, () =>
        showState.val ? "Hide" : "Show"
      ),
      () =>
        showState.val &&
        Lazy({
          getModule: () => import("./myComponent"),
          name: "MyComponent",
          props: { message: "Additional Props here" },
        })
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,div:r}=t.tags,i=t.state(!1),{Lazy:a}=tr(e,{loading:()=>r(`My Custom Loading`),error:e=>r(`My Custom Error`)}),{Button:o}=q(e);return{Example:()=>n(o({onclick:()=>i.val=!i.val},()=>i.val?`Hide`:`Show`),()=>i.val&&a({getModule:()=>cr(()=>import(`./myComponent-vwHPOo0b.js`),[]),name:`MyComponent`,props:{message:`Additional Props here`}}))}}}]},ur=e=>{let{PageExample:t}=$(e);return{LazyExamples:()=>t(lr)}};function dr(e,t={}){let{bau:n,css:r,keyframes:i}=e,{div:a}=n.tags,o=r`
    width: 100%;
    height: 5px;
    background-image: linear-gradient(
      45deg,
      rgba(255, 255, 255, 0.15) 25%,
      transparent 25%,
      transparent 50%,
      rgba(255, 255, 255, 0.15) 50%,
      rgba(255, 255, 255, 0.15) 75%,
      transparent 75%,
      transparent
    );
    background-size: 1rem 1rem;
    transition: all 0.3s linear;
    opacity: 0;
    &.running {
      opacity: 1;
      animation: ${i`
    0% {
      background-position: 0rem 0;
    }
    100% {
      background-position: 1rem 0;
    }
  `} 1s linear infinite;
    }
    &.sm {
      height: 0.2rem;
    }
    &.md {
      height: 0.5rem;
    }
    &.lg {
      height: 1rem;
    }

    &${K} {
      background-color: var(--accent);
    }
  `;function s({size:e=t.size??`md`,variant:n=t.variant??`plain`,color:r=t.color??`neutral`,running:i,...s}={}){return a({"aria-label":`Loading`,...s,role:`progressbar`,class:{deps:[i],renderProp:()=>n=>[`linearProgress`,e,r,o,n&&`running`,t?.class,s?.class]}})}return{LinearProgress:s}}var fr=(e,t)=>{let{LinearProgress:n}=dr(e,t);return{GridItem:e=>n({...e,"aria-label":`linear-progress`,running:!0})}},pr={title:`LinearProgress`,package:`linearProgress`,description:`The linearProgress component displays an animated horizontal bar.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/linearProgress/linearProgress.js`,importStatement:`import linearProgress from "@grucloud/bau-ui/linearProgress";`,examples:[{title:`Simple LinearProgress`,description:`A simple linearProgress.`,code:`import linearProgress from "@grucloud/bau-ui/linearProgress";
import button from "@grucloud/bau-ui/button";

import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, hr } = bau.tags;
  const { Button } = button(context, { variant: "solid", color: "primary" });
  const { LinearProgress } = linearProgress(context);

  const runningState = bau.state(false);

  const Example = () =>
    section(
      Button(
        {
          onclick: () => (runningState.val = !runningState.val),
        },
        () => (runningState.val ? "Stop" : "Start")
      ),
      hr,
      LinearProgress({
        "aria-label": "linear-progress",
        running: runningState,
      })
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,hr:r}=t.tags,{Button:i}=q(e,{variant:`solid`,color:`primary`}),{LinearProgress:a}=dr(e),o=t.state(!1);return{Example:()=>n(i({onclick:()=>o.val=!o.val},()=>o.val?`Stop`:`Start`),r,a({"aria-label":`linear-progress`,running:o}))}}}],gridItem:fr},mr=e=>{let{PageExample:t}=$(e);return{LinearProgressExamples:()=>t(pr)}},hr=(e,t)=>{let{LoadingButton:n}=Un(e,t);return{GridItem:e=>n({...e,loading:!0},`Save`)}},gr={title:`LoadingButton`,package:`loadingButton`,description:`The loadingButton component displays a button with a loading indicator.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/loadingButton/loadingButton.js`,importStatement:`import loadingButton from "@grucloud/bau-ui/loadingButton";`,examples:[{title:`Simple LoadingButton`,description:`A simple loadingButton.`,code:`import { Context } from "@grucloud/bau-ui/context";
import loadingButton from "@grucloud/bau-ui/loadingButton";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { LoadingButton } = loadingButton(context, {
    variant: "solid",
    color: "primary",
  });

  const Example = () => {
    const loadingState = bau.state(true);

    return section(
      LoadingButton(
        {
          loading: loadingState,
          onclick: () => (loadingState.val = !loadingState.val),
        },
        "Save"
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{LoadingButton:r}=Un(e,{variant:`solid`,color:`primary`});return{Example:()=>{let e=t.state(!0);return n(r({loading:e,onclick:()=>e.val=!e.val},`Save`))}}}}],gridItem:hr},_r=e=>{let{PageExample:t}=$(e);return{LoadingButtonExamples:()=>t(gr)}},vr=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AF`,label:`Afghanistan`,phone:`93`}],yr=(e,t)=>{let{bau:n,css:r}=e,{span:i,li:a}=n.tags,{List:o}=Y(e,t),s=({code:e,label:t})=>a({class:r`
          display: flex;
          gap: 1rem;
        `},i(e),i(t));return{GridItem:e=>o({...e},vr.map(s))}},br=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AF`,label:`Afghanistan`,phone:`93`}],xr={title:`Input`,package:`list`,description:`The list component displays a list of items.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/list/list.js`,importStatement:`import list from "@grucloud/bau-ui/list";`,examples:[{title:`Default`,description:`A simple list.`,code:`import list from "@grucloud/bau-ui/list";
import { Context } from "@grucloud/bau-ui/context";

const phoneCodes = [
  { code: "AD", label: "Andorra", phone: "376" },
  { code: "AF", label: "Afghanistan", phone: "93" },
];

export default (context: Context) => {
  const { bau, css } = context;
  const { section, span, li } = bau.tags;

  const { List } = list(context, { variant: "outline", color: "primary" });

  const ListItem = ({ code, label }: any) =>
    li(
      {
        class: css\`
          display: flex;
          gap: 1rem;
        \`,
      },
      span(code),
      span(label)
    );

  const Example = () => {
    return section(List(phoneCodes.map(ListItem)));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,span:i,li:a}=t.tags,{List:o}=Y(e,{variant:`outline`,color:`primary`}),s=({code:e,label:t})=>a({class:n`
          display: flex;
          gap: 1rem;
        `},i(e),i(t));return{Example:()=>r(o(br.map(s)))}}}],gridItem:yr},Sr=e=>{let{PageExample:t}=$(e);return{ListExamples:()=>t(xr)}};function Cr(e,t={}){let{bau:n,css:r,window:i}=e,{dialog:a,div:o}=n.tags,s,c=r`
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
    &.modal:is(.plain, .outline, .soft)${K} {
      color: inherit;
    }
  `;function l(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...l},u]=V(e),d=()=>m.id||`modal`,f=()=>new URLSearchParams(i.location.search).get(`modal`)==d(),p=()=>{f()&&!m.open?m.showModal():!f()&&m.open&&m.close()},m=a({...l,bauMounted:e=>{p(),i.addEventListener(`popstate`,p),l.bauMounted?.(e)},bauUnmounted:e=>{i.removeEventListener(`popstate`,p),l.bauUnmounted?.(e)},class:[`modal`,c,o,r,n,t?.class,l?.class]},u);return new MutationObserver(e=>{if(!e.some(({attributeName:e})=>e==`open`)||m.open==f())return;let t=new URLSearchParams(i.location.search);m.open?t.set(`modal`,d()):t.delete(`modal`);let n=t.toString();i.history.pushState(``,``,n?`?${n}`:i.location.pathname+i.location.hash)}).observe(m,{attributes:!0}),s=m,m}return{Modal:l,open:()=>queueMicrotask(()=>s.showModal()),close:()=>s.close()}}var wr=(e,t={})=>{let{bau:n}=e,{form:r,section:i,main:a,header:o,footer:s,p:c,h1:l}=n.tags,{Button:u}=q(e),d=()=>a(Array(20).fill(``).map((e,t)=>c(t+1,`. Some text here`))),f=e=>`dialog-${e.color}-${e.variant}-${t.size}`;return{GridItem:n=>{let{Modal:a,open:c,close:p}=Cr(e,t);return i(u({...n,onclick:c},`OPEN MODAL`),a({id:f(n),...n},r(o(l(`Header`)),d(),s(u({variant:`outline`,color:n.color,onclick:p},`Cancel`),u({variant:`solid`,color:n.color,onclick:p},`OK`)))))}}},Tr={title:`Modal`,package:`modal`,description:`The modal component is a wrapper around the native dialog element.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/modal/modal.js`,importStatement:`import modal from "@grucloud/bau-ui/modal";`,examples:[{title:`Default`,description:`A simple modal.`,code:`import modal from "@grucloud/bau-ui/modal";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { form, section, main, header, footer, p } = bau.tags;

  const color = "neutral";

  const { Button } = button(context, { color });
  // The dialog, and its control: open() shows it, close() closes it
  const { Modal, open, close } = modal(context);

  const Content = () =>
    main(
      Array(10)
        .fill("")
        .map((_, k) => p(k + 1, ". Some text here" /*faker.lorem.paragraph()*/))
    );

  const Example = () => {
    return section(
      Button(
        {
          variant: "solid",
          onclick: open,
        },
        "OPEN MODAL"
      ),
      Modal(
        { id: "my-dialog" },
        form(
          header("Header"),
          Content(),
          footer(
            Button(
              {
                variant: "outline",
                onclick: close,
              },
              "Cancel"
            ),
            Button(
              {
                variant: "solid",
                onclick: close,
              },
              "OK"
            )
          )
        )
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,section:r,main:i,header:a,footer:o,p:s}=t.tags,{Button:c}=q(e,{color:`neutral`}),{Modal:l,open:u,close:d}=Cr(e),f=()=>i(Array(10).fill(``).map((e,t)=>s(t+1,`. Some text here`)));return{Example:()=>r(c({variant:`solid`,onclick:u},`OPEN MODAL`),l({id:`my-dialog`},n(a(`Header`),f(),o(c({variant:`outline`,onclick:d},`Cancel`),c({variant:`solid`,onclick:d},`OK`)))))}}}],gridItem:wr},Er=e=>{let{PageExample:t}=$(e);return{ModalExamples:()=>t(Tr)}};function Dr(e,t={}){let{bau:n,css:r}=e,{div:i,select:a,option:o}=n.tags,{PopupList:s}=An(e),{Checkbox:c}=Yt(e,{color:`neutral`,variant:`outline`}),l=r`
    & select {
      width: 0;
      height: 0;
      opacity: 0;
    }
    & button {
      &::after {
        content: "\u25BC";
      }
      &.loading::after {
        display: none;
      }
    }
    & .option {
      display: flex;
      gap: 0.5rem;
      align-items: center;
      flex-grow: 1;
    }
    & button:is(.plain, .outline)${K}::after {
      color: var(--accent-text);
    }
  `;function u({size:r=t.size??`md`,variant:u=t.variant??`outline`,color:d=t.color??`neutral`,name:f,label:p,Option:m,options:h,defaultValue:g=[],getOptionLabel:_,getOptionValue:v,renderValue:y,onSelect:b=()=>{},loading:x,required:S,oninvalid:C,...w}){let{Spinner:T}=ht(e,{variant:u,color:d,size:r}),E=n.state(g),D=e=>E.val.some(t=>v(t)==v(e)),{buttonEl:O,popoverEl:k,onkeydown:A}=s({role:`listbox`,label:p,items:h,Item:e=>i({class:`option`},c({checked:()=>D(e),inert:!0}),m(e)),itemProps:e=>({role:`option`,"aria-selected":()=>String(D(h[e]))}),onClickItem:e=>{let t=h[e];E.val=D(t)?E.val.filter(e=>v(e)!=v(t)):[...E.val,t],j.options[e+1].selected=D(t),b(E.val)},listProps:{"aria-multiselectable":`true`},buttonProps:{role:`combobox`,"aria-label":p,class:x==1&&`loading`,disabled:x},buttonChildren:[()=>E.val.length?y(E.val):p,()=>x==1&&T({visibility:x})],color:d,variant:u,size:r}),j=a({name:f,required:S,oninvalid:C,multiple:!0,tabindex:`-1`,"aria-hidden":`true`},o({value:``},`--Category--`),h.map(e=>o({value:v(e),selected:D(e)},_(e))));return i({...w,class:[`multiSelect`,d,r,l,t.class,w.class],onkeydown:A},j,O,k)}return{MultiSelect:u}}var Or={title:`MultiSelect`,package:`multiSelect`,description:`The multiSelect component allows user to select multiple items from a list.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/multiSelect/multiSelect.js`,importStatement:`import multiSelect from "@grucloud/bau-ui/multiSelect";`,examples:[{title:`Simple Multi Select`,description:`A simple multi select.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import chip from "@grucloud/bau-ui/chip";
import multiSelect from "@grucloud/bau-ui/multiSelect";

export default (context: Context) => {
  const { bau, css } = context;
  const { div, span, form, footer } = bau.tags;

  const { MultiSelect } = multiSelect(context);
  const { Button } = button(context, { variant: "outline", color: "neutral" });
  const { Chip } = chip(context, { size: "sm" });

  const options = [
    { group: "EC2" },
    { group: "ECS" },
    { group: "IAM" },
    { group: "Lambda" },
    { group: "RDS" },
    { group: "S3" },
  ];

  const Option = (option: any) => span(option.group);

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const { selectedOptions } = event.target.elements.myMultiSelect;
      const values = Array.from(selectedOptions).map(({ value }: any) => value);
      alert(JSON.stringify(values));
    };
    return form(
      {
        onsubmit,
        class: css\`
          display: inline-flex;
          flex-direction: column;
          gap: 1rem;
        \`,
      },
      MultiSelect({
        name: "myMultiSelect",
        options,
        Option,
        defaultValue: [{ group: "IAM" }],
        getOptionValue: ({ group }: any) => group,
        getOptionLabel: ({ group }: any) => group,
        renderValue: (selected: any) =>
          div(
            {
              class: css\`
                display: flex;
                align-items: center;
                gap: 0.2rem;
              \`,
            },
            selected.map((item: any) => Chip(item.group))
          ),
        label: "Select services",
      }),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{div:r,span:i,form:a,footer:o}=t.tags,{MultiSelect:s}=Dr(e),{Button:c}=q(e,{variant:`outline`,color:`neutral`}),{Chip:l}=Gt(e,{size:`sm`}),u=[{group:`EC2`},{group:`ECS`},{group:`IAM`},{group:`Lambda`},{group:`RDS`},{group:`S3`}],d=e=>i(e.group);return{Example:()=>a({onsubmit:e=>{e.preventDefault();let{selectedOptions:t}=e.target.elements.myMultiSelect,n=Array.from(t).map(({value:e})=>e);alert(JSON.stringify(n))},class:n`
          display: inline-flex;
          flex-direction: column;
          gap: 1rem;
        `},s({name:`myMultiSelect`,options:u,Option:d,defaultValue:[{group:`IAM`}],getOptionValue:({group:e})=>e,getOptionLabel:({group:e})=>e,renderValue:e=>r({class:n`
                display: flex;
                align-items: center;
                gap: 0.2rem;
              `},e.map(e=>l(e.group))),label:`Select services`}),o(c({type:`submit`},`Submit`)))}}},{title:`Native Multi Select`,description:`A native multi select.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { select, option, form } = bau.tags;

  const { Button } = button(context, { variant: "outline", color: "neutral" });

  const options = [
    { group: "Cabrinha" },
    { group: "Core" },
    { group: "Duotone" },
    { group: "Naish" },
    { group: "Reedin" },
    { group: "Slingshot" },
  ];

  const onsubmit = (event: any) => {
    event.preventDefault();
    const { selectedOptions } = event.target.elements.myNativeMultiSelect;
    var values = Array.from(selectedOptions).map(({ value }: any) => value);
    alert(JSON.stringify(values));
  };

  const Example = () => {
    return form(
      {
        onsubmit,
        class: css\`
          display: inline-flex;
          flex-direction: column;
          gap: 1rem;
        \`,
      },
      select(
        {
          multiple: true,
          name: "myNativeMultiSelect",
        },
        options.map(({ group }) => option({ value: group }, group))
      ),
      Button({ type: "submit" }, "Submit")
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{select:r,option:i,form:a}=t.tags,{Button:o}=q(e,{variant:`outline`,color:`neutral`}),s=[{group:`Cabrinha`},{group:`Core`},{group:`Duotone`},{group:`Naish`},{group:`Reedin`},{group:`Slingshot`}],c=e=>{e.preventDefault();let{selectedOptions:t}=e.target.elements.myNativeMultiSelect;var n=Array.from(t).map(({value:e})=>e);alert(JSON.stringify(n))};return{Example:()=>a({onsubmit:c,class:n`
          display: inline-flex;
          flex-direction: column;
          gap: 1rem;
        `},r({multiple:!0,name:`myNativeMultiSelect`},s.map(({group:e})=>i({value:e},e))),o({type:`submit`},`Submit`))}}}]},kr=e=>{let{PageExample:t}=$(e);return{MultiSelectExamples:()=>t(Or)}},Ar={title:`Popover`,package:`popover`,description:`The popover component display a dialog next to a component.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/popover/popover.js`,importStatement:`import popover from "@grucloud/bau-ui/popover";`,examples:[{title:`Default`,description:`A simple popover.`,code:`import popover from "@grucloud/bau-ui/popover";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, div, h1, p } = bau.tags;

  const { Button } = button(context, { variant: "outline", color: "success" });
  // The popover, and its control: open() shows it under its trigger, close() closes it
  const { Popover, open, close } = popover(context);

  const Content = () => div({}, h1("My content"), p("My Content"));

  const Example = () => {
    const triggerEl = Button(
      { onclick: () => (popoverEl.open ? close() : open()) },
      "Click"
    );
    const popoverEl = Popover({
      id: "my-popover-left",
      triggerEl,
      contentEl: Content(),
    });
    return section(div(triggerEl, popoverEl));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,div:r,h1:i,p:a}=t.tags,{Button:o}=q(e,{variant:`outline`,color:`success`}),{Popover:s,open:c,close:l}=pt(e),u=()=>r({},i(`My content`),a(`My Content`));return{Example:()=>{let e=o({onclick:()=>t.open?l():c()},`Click`),t=s({id:`my-popover-left`,triggerEl:e,contentEl:u()});return n(r(e,t))}}}}]},jr=e=>{let{PageExample:t}=$(e);return{PopoverExamples:()=>t(Ar)}};function Mr(e,t={}){let{bau:n,css:r,config:i}=e,{div:a,a:o,span:s,nav:c}=n.tags,l=r`
    margin-top: 3rem;
    margin-bottom: 1rem;
    display: grid;
    grid-area: paginationnav;
    gap: var(--spacing-horizontal);
    grid-template-columns: repeat(2, 1fr);
    & > a {
      padding: 0.5rem 1rem;
      text-decoration: none;
      border: 1px solid var(--color-emphasis-300);
      border-radius: var(--global-radius);
      transition: border-color var(--transition-slow);
      &:hover {
        border-color: var(--color-primary);
      }
      .sublabel {
        color: var(--color-content-secondary);
        font-size: 0.8rem;
        font-weight: var(--font-weight-semibold);
        margin-bottom: 0.25rem;
      }
      .label {
        color: var(--link-color);
        font-size: 1rem;
        font-weight: var(--font-weight-bold);
      }
      .Previous {
        &::before {
          content: "« ";
        }
      }
      .Next {
        &::after {
          content: " »";
        }
      }
    }
  `,u=({text:e})=>({name:t,label:n,href:r})=>o({href:`${i?.base??``}${r}`},s({class:`sublabel`},e),a({class:`label ${e}`},n??t));function d({size:e=t.size??`md`,variant:n=t.variant??`plain`,color:r=t.color??`neutral`,data:i={},...a}={}){let{next:o,previous:s}=i;return c({"data-paginationnav":JSON.stringify(i),"aria-label":`pages navigation`,...a,class:[`paginationNavigation`,e,l,t?.class,a?.class]},s?.href&&u({text:`Previous`})(s),o?.href&&u({text:`Next`})(o))}return{PaginationNavigation:d}}var Nr={title:`Pagination Navigation`,package:`paginationNavigation`,description:`The paginationNavigation component displays a previous and a next button for navigation`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/paginationNavigation/paginationNavigation.js`,importStatement:`import paginationNavigation from "@grucloud/bau-ui/paginationNavigation";`,examples:[{title:`Simple PaginationNavigation`,description:`A simple paginationNavigation.`,code:`import paginationNavigation from "@grucloud/bau-ui/paginationNavigation";

import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;
  const { PaginationNavigation } = paginationNavigation(context, {
    variant: "solid",
    color: "primary",
  });

  const data = {
    next: {
      name: "next page",
      label: "Popover",
      href: "/components/popover",
    },
    previous: {
      name: "previous page",
      label: "Paper",
      href: "/components/paper",
    },
  };

  const Example = () => {
    return section(
      PaginationNavigation({
        data,
      })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{PaginationNavigation:r}=Mr(e,{variant:`solid`,color:`primary`}),i={next:{name:`next page`,label:`Popover`,href:`/components/popover`},previous:{name:`previous page`,label:`Paper`,href:`/components/paper`}};return{Example:()=>n(r({data:i}))}}}]},Pr=e=>{let{PageExample:t}=$(e);return{PaginationNavigationExamples:()=>t(Nr)}},Fr={title:`Paper`,package:`paper`,description:`The paper component displays child components on a surface area.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/paper/paper.js`,importStatement:`import paper from "@grucloud/bau-ui/paper";`,examples:[{title:`Default`,description:`A simple paper.`,code:`import paper from "@grucloud/bau-ui/paper";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section, div } = bau.tags;

  const { Paper } = paper(context, { size: "md" });

  const Example = () => {
    return section(Paper(div("My content")));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n,div:r}=t.tags,{Paper:i}=Ie(e,{size:`md`});return{Example:()=>n(i(r(`My content`)))}}}],variantColorTableDisable:!0,gridItem:(e,t)=>{let{bau:n}=e,{div:r}=n.tags,{Paper:i}=Ie(e,t);return{GridItem:e=>i({...e},r(`Paper ${t.size??``}`))}}},Ir=e=>{let{PageExample:t}=$(e);return{PaperExamples:()=>t(Fr)}};function Lr(e,t={}){let{bau:n,css:r}=e,{input:i}=n.tags,a=r`
    cursor: pointer;
    &.sm {
      transform: scale(0.8);
    }
    &.md {
    }
    &.lg {
      transform: scale(1.5);
    }
    &.radio-button${K} {
      accent-color: var(--accent);
    }
  `;function o({size:e=t.size??`md`,variant:n=t.variant??`plain`,color:r=t.color??`neutral`,...o}={}){return i({...o,type:`radio`,class:[`radio-button`,e,r,n,a,t?.class,o?.class]})}return{RadioButton:o}}var Rr=(e,t)=>{let{bau:n,css:r}=e,{label:i,form:a}=n.tags,{RadioButton:o}=Lr(e,t);return{GridItem:e=>a({class:r`
          & label {
            display: inline-flex;
            border: 1px dotted var(--color-emphasis-200);
            font-size: smaller;
            align-items: center;
            color: var(--color-content-secondary);
            padding: 0.2rem;
            gap: 0.5rem;
          }
        `},i(`off `,o({...e,id:`my-myRadioButton-example-off-${e.color}-${e.variant}`})),i(`on `,o({...e,id:`my-myRadioButton-example-on-${e.color}-${e.variant}`,checked:!0})))}},zr={title:`RadioButton`,package:`radioButton`,description:`The radioButton component displays an input of type radio`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/radioButton/radioButton.js`,importStatement:`import radioButton from "@grucloud/bau-ui/radioButton";`,examples:[{title:`Simple RadioButton`,description:`A simple radioButton.`,code:`import { Context } from "@grucloud/bau-ui/context";
import radioButton from "@grucloud/bau-ui/radioButton";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { label, div, form, article, footer, fieldset, legend } = bau.tags;
  const { RadioButton } = radioButton(context);
  const { Button: ButtonSubmit } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const checkedState = bau.state("one");

    const oninput = ({ target }: { target: HTMLInputElement }) =>
      (checkedState.val = target.id);

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      {
        class: css\`
          & label {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
          }
          & fieldset {
            padding: 0.5rem;
            display: inline-flex;
            flex-direction: column;
          }
        \`,
        onsubmit,
      },
      article(
        fieldset(
          legend("One or two"),
          label(
            "One",
            RadioButton({
              id: "one",
              name: "radio",
              checked: true,
              value: checkedState,
              oninput,
            })
          ),
          label(
            "Two",
            RadioButton({
              id: "two",
              name: "radio",
              value: checkedState,
              oninput,
            })
          )
        ),
        div("Choice: ", checkedState)
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{label:r,div:i,form:a,article:o,footer:s,fieldset:c,legend:l}=t.tags,{RadioButton:u}=Lr(e),{Button:d}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=t.state(`one`),f=({target:t})=>e.val=t.id;return a({class:n`
          & label {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
          }
          & fieldset {
            padding: 0.5rem;
            display: inline-flex;
            flex-direction: column;
          }
        `,onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},o(c(l(`One or two`),r(`One`,u({id:`one`,name:`radio`,checked:!0,value:e,oninput:f})),r(`Two`,u({id:`two`,name:`radio`,value:e,oninput:f}))),i(`Choice: `,e)),s(d({type:`submit`},`Submit`)))}}}}],gridItem:Rr},Br=e=>{let{PageExample:t}=$(e);return{RadioButtonExamples:()=>t(zr)}};function Vr(e,t={}){let{bau:n,css:r}=e,{div:i,label:a}=n.tags,{RadioButton:o}=Lr(e),s=r`
    display: flex;
    flex-direction: row;
    gap: 0.5rem;
    & label {
      display: flex;
      flex-direction: row;
      align-items: center;
      border: 1px dotted var(--color-emphasis-500);
      border-radius: var(--global-radius);
      gap: 0.5rem;
      padding: 0.5rem;
      cursor: pointer;
      > div {
        display: flex;
        flex-direction: column;
      }
    }
  `;function c({size:e=t.size??`md`,variant:n=t.variant??`none`,color:r=t.color??`neutral`,name:c,oninput:l,radios:u=[],"aria-label":d,"aria-labelledby":f,...p}={}){return i({role:`radiogroup`,"aria-label":d,"aria-labelledby":f,class:[`radioButtonGroup`,e,r,n,s,t?.class,p?.class]},u.map(({value:t,Label:i})=>a(o({...p,size:e,variant:n,color:r,id:c?`${c}-${t}`:void 0,name:c,checked:t==p.value,value:t,oninput:l}),i())))}return{RadioButtonGroup:c}}var Hr={title:`RadioButtonGroup`,package:`radioButtonGroup`,description:`The radioButtonGroup component displays an input of type radio`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/radioButtonGroup/radioButtonGroup.js`,importStatement:`import radioButtonGroup from "@grucloud/bau-ui/radioButtonGroup";`,examples:[{title:`Stateless Radio Button Group`,description:`A stateless radio button group.`,code:`import { Context } from "@grucloud/bau-ui/context";
import radioButtonGroup from "@grucloud/bau-ui/radioButtonGroup";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau } = context;
  const { form, article, footer } = bau.tags;

  const { RadioButtonGroup } = radioButtonGroup(context);
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        RadioButtonGroup({
          name: "myRadio",
          value: "one",
          radios: [
            { value: "one", Label: () => "One" },
            { value: "two", Label: () => "Two" },
          ],
        })
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,article:r,footer:i}=t.tags,{RadioButtonGroup:a}=Vr(e),{Button:o}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>n({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},r(a({name:`myRadio`,value:`one`,radios:[{value:`one`,Label:()=>`One`},{value:`two`,Label:()=>`Two`}]})),i(o({type:`submit`},`Submit`)))}}},{title:`Statefull Radio Button Group`,description:`A statefull radio button group.`,code:`import { Context } from "@grucloud/bau-ui/context";
import radioButtonGroup from "@grucloud/bau-ui/radioButtonGroup";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau } = context;
  const { form, article, footer, p } = bau.tags;

  const { RadioButtonGroup } = radioButtonGroup(context);
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const checkedState = bau.state("two");

    const oninput = ({ target }: { target: HTMLInputElement }) =>
      (checkedState.val = target.value);

    const onsubmit = (event: any) => {
      event.preventDefault();
      alert(checkedState.val);
    };

    return form(
      { onsubmit },
      article(
        RadioButtonGroup({
          oninput,
          name: "myRadio",
          value: checkedState.val,
          radios: [
            { value: "one", Label: () => "One" },
            { value: "two", Label: () => "Two" },
          ],
        }),
        p("CheckedState: ", checkedState)
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,article:r,footer:i,p:a}=t.tags,{RadioButtonGroup:o}=Vr(e),{Button:s}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=t.state(`two`);return n({onsubmit:t=>{t.preventDefault(),alert(e.val)}},r(o({oninput:({target:t})=>e.val=t.value,name:`myRadio`,value:e.val,radios:[{value:`one`,Label:()=>`One`},{value:`two`,Label:()=>`Two`}]}),a(`CheckedState: `,e)),i(s({type:`submit`},`Submit`)))}}}},{title:`Url State Radio Button Group`,description:`A radio button group with the state in the URL`,code:`import { Context } from "@grucloud/bau-ui/context";
import radioButtonGroup from "@grucloud/bau-ui/radioButtonGroup";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, window } = context;
  const { form, article, footer } = bau.tags;

  const radioButtonGroupName = "myRadio";

  const { RadioButtonGroup } = radioButtonGroup(context);
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const search = new URLSearchParams(window.location.search);

    const oninput = ({ target }: { target: HTMLInputElement }) => {
      const search = new URLSearchParams(window.location.search);
      search.delete(target.name);
      search.append(target.name, target.value);
      window.history.replaceState(
        "",
        "",
        \`?\${search.toString()}\${window.location.hash}\`
      );
    };

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        RadioButtonGroup({
          oninput,
          name: radioButtonGroupName,
          value: search.get(radioButtonGroupName),
          radios: [
            { value: "one", Label: () => "One" },
            { value: "two", Label: () => "Two" },
          ],
        })
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,window:n}=e,{form:r,article:i,footer:a}=t.tags,o=`myRadio`,{RadioButtonGroup:s}=Vr(e),{Button:c}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=new URLSearchParams(n.location.search);return r({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i(s({oninput:({target:e})=>{let t=new URLSearchParams(n.location.search);t.delete(e.name),t.append(e.name,e.value),n.history.replaceState(``,``,`?${t.toString()}${n.location.hash}`)},name:o,value:e.get(o),radios:[{value:`one`,Label:()=>`One`},{value:`two`,Label:()=>`Two`}]})),a(c({type:`submit`},`Submit`)))}}}},{title:`Label with Image`,description:`A label with an image.`,code:`import { Context } from "@grucloud/bau-ui/context";
import radioButtonGroup from "@grucloud/bau-ui/radioButtonGroup";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, config } = context;
  const { form, article, footer, img } = bau.tags;

  const { RadioButtonGroup } = radioButtonGroup(context);
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const GithubImg = () =>
    img({
      src: \`\${config.base}/login/github.svg#Capa_1\`,
      alt: "GitHub",
      width: 28,
      height: 28,
    });

  const GitlabImg = () =>
    img({
      src: \`\${config.base}/login/gitlab-logo.svg#Capa_1\`,
      alt: "GitLab",
      width: 28,
      height: 28,
    });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };
    return form(
      { onsubmit },
      article(
        RadioButtonGroup({
          name: "git_provider_type",
          value: "",
          radios: [
            { value: "GitHub", Label: () => [GithubImg(), "GitHub"] },
            { value: "GitLab", Label: () => [GitlabImg(), "GitLab"] },
          ],
        })
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,config:n}=e,{form:r,article:i,footer:a,img:o}=t.tags,{RadioButtonGroup:s}=Vr(e),{Button:c}=q(e,{variant:`outline`,color:`primary`}),l=()=>o({src:`${n.base}/login/github.svg#Capa_1`,alt:`GitHub`,width:28,height:28}),u=()=>o({src:`${n.base}/login/gitlab-logo.svg#Capa_1`,alt:`GitLab`,width:28,height:28});return{Example:()=>r({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i(s({name:`git_provider_type`,value:``,radios:[{value:`GitHub`,Label:()=>[l(),`GitHub`]},{value:`GitLab`,Label:()=>[u(),`GitLab`]}]})),a(c({type:`submit`},`Submit`)))}}},{title:`Label with description`,description:`A label with name and description.`,code:`import { Context } from "@grucloud/bau-ui/context";
import radioButtonGroup from "@grucloud/bau-ui/radioButtonGroup";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau } = context;
  const { form, article, footer, small, div } = bau.tags;

  const { RadioButtonGroup } = radioButtonGroup(context);
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };
    return form(
      { onsubmit },
      article(
        RadioButtonGroup({
          name: "git_provider_type",
          value: "",
          radios: [
            {
              value: "GitHub",
              Label: () => div("GitHub", small("Login with GitHub")),
            },
            {
              value: "GitLab",
              Label: () => div("GitLab", small("Login with GitLab")),
            },
          ],
        })
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,article:r,footer:i,small:a,div:o}=t.tags,{RadioButtonGroup:s}=Vr(e),{Button:c}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>n({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},r(s({name:`git_provider_type`,value:``,radios:[{value:`GitHub`,Label:()=>o(`GitHub`,a(`Login with GitHub`))},{value:`GitLab`,Label:()=>o(`GitLab`,a(`Login with GitLab`))}]})),i(c({type:`submit`},`Submit`)))}}}]},Ur=e=>{let{PageExample:t}=$(e);return{RadioButtonGroupExamples:()=>t(Hr)}};function Wr(e,t={}){let{bau:n,css:r,window:i}=e,{section:a,article:o,div:s}=n.tags,{document:c}=i,{direction:l=`horizontal`}=t,u=r`
    & .resizablePanel {
      box-sizing: border-box;
    }
    & .handle {
      position: relative;
      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
      }
      width: 1px;
      cursor: col-resize;
      display: flex;
      justify-content: center;
      align-items: center;
      &::after {
        content: "";
        position: absolute;
        background-color: var(--color-emphasis-100);
      }
    }
    & .horizontal {
      width: 1rem;
      cursor: col-resize;
      &::after {
        height: 100%;
        width: 1px;
      }
    }
    & .vertical {
      height: 1rem;
      width: 100%;
      cursor: row-resize;
      &::after {
        height: 1px;
        width: 100%;
      }
    }
  `;function d(...e){let[n,r]=V(e);return a({...n,class:[`resizablePanelGroup`,n?.class,t?.class,u]},r)}function f(...e){let[t,n]=V(e);return o({...t,class:[`resizablePanel`,t?.class]},n)}function p(...e){let[t,n]=V(e),r=l===`horizontal`,i=r?`width`:`height`,a=e=>e?e.getBoundingClientRect()[i]:0,o=e=>[e.previousElementSibling,e.nextElementSibling],u=e=>{let[t,n]=o(e),r=a(t)+a(n);t&&n&&r&&e.setAttribute(`aria-valuenow`,String(Math.round(100*a(t)/r)))},d=(e,[t,n],r)=>{let[a,s]=o(e);a&&(a.style[i]=`${t+r}px`),s&&(s.style[i]=`${n-r}px`),u(e)},f=e=>{let t=e.currentTarget,n=t.closest(`.resizablePanelGroup`),i=e=>r?e.clientX:e.clientY,s=i(e),l=o(t).map(a),u=e=>d(t,l,i(e)-s),f=()=>{n.style.cursor=null,n.style.userSelect=`auto`,c.removeEventListener(`mousemove`,u),c.removeEventListener(`mouseup`,f)};n.style.cursor=r?`col-resize`:`row-resize`,n.style.userSelect=`none`,c.addEventListener(`mousemove`,u),c.addEventListener(`mouseup`,f)},p=r?{ArrowLeft:-10,ArrowRight:10}:{ArrowUp:-10,ArrowDown:10};return s({tabindex:`0`,"aria-label":`Resize`,"aria-orientation":r?`vertical`:`horizontal`,"aria-valuemin":`0`,"aria-valuemax":`100`,onkeydown:e=>{let t=p[e.key];if(!t)return;e.preventDefault();let n=e.currentTarget,r=o(n).map(a);d(n,r,Math.max(-r[0],Math.min(r[1],t)))},onmousedown:f,...t,class:[`handle`,l],role:`separator`,bauMounted:e=>{u(e.element),t.bauMounted?.(e)}},n)}return{PanelGroup:d,Panel:f,Handle:p}}var Gr={title:`Resizable`,package:`resizable`,description:`The resizable component allows to resize panels`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/resizable/resizable.js`,importStatement:`import resizable from "@grucloud/bau-ui/resizable";`,examples:[{title:`Horizontal 1 Panel`,description:`A resizable horizontal panel.`,code:`import resizable from "@grucloud/bau-ui/resizable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div } = bau.tags;

  const { PanelGroup, Panel, Handle } = resizable(context, {
    class: css\`
      display: inline-flex;
      border: 1px var(--color-emphasis-100) solid;
      width: 400px;
    \`,
  });

  const Panel1 = () =>
    Panel(
      {
        class: css\`
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: fit-content;
          width: 100px;
          height: 100px;
        \`,
      },
      div("Resize me")
    );

  const HandleIcon = () =>
    div(
      {
        class: css\`
          background-color: var(--color-emphasis-100);
          color: var(--color-emphasis-400);
          border-radius: var(--global-radius);
          font-size: large;
          padding: 0.2rem;
          z-index: 1;
        \`,
      },
      "\\u22EE"
    );

  const Example = () => {
    return section(PanelGroup(Panel1(), Handle(HandleIcon())));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i}=t.tags,{PanelGroup:a,Panel:o,Handle:s}=Wr(e,{class:n`
      display: inline-flex;
      border: 1px var(--color-emphasis-100) solid;
      width: 400px;
    `}),c=()=>o({class:n`
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: fit-content;
          width: 100px;
          height: 100px;
        `},i(`Resize me`)),l=()=>i({class:n`
          background-color: var(--color-emphasis-100);
          color: var(--color-emphasis-400);
          border-radius: var(--global-radius);
          font-size: large;
          padding: 0.2rem;
          z-index: 1;
        `},`⋮`);return{Example:()=>r(a(c(),s(l())))}}},{title:`Horizontal 2 Panels`,description:`A resizable 2 side horizontal panel.`,code:`import resizable from "@grucloud/bau-ui/resizable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div } = bau.tags;

  const { PanelGroup, Panel, Handle } = resizable(context, {
    class: css\`
      display: inline-flex;
      border: 1px var(--color-emphasis-100) solid;
      width: 600px;
    \`,
  });

  const Panel1 = () =>
    Panel(
      {
        class: css\`
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: fit-content;
          width: 100px;
          height: 100px;
        \`,
      },
      div("Panel1")
    );

  const Panel2 = () =>
    Panel(
      {
        class: css\`
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: fit-content;
          width: 100px;
          height: 100px;
        \`,
      },
      div("Panel2")
    );

  const Example = () => {
    return section(PanelGroup(Panel1(), Handle(), Panel2()));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i}=t.tags,{PanelGroup:a,Panel:o,Handle:s}=Wr(e,{class:n`
      display: inline-flex;
      border: 1px var(--color-emphasis-100) solid;
      width: 600px;
    `}),c=()=>o({class:n`
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: fit-content;
          width: 100px;
          height: 100px;
        `},i(`Panel1`)),l=()=>o({class:n`
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: fit-content;
          width: 100px;
          height: 100px;
        `},i(`Panel2`));return{Example:()=>r(a(c(),s(),l()))}}},{title:`Vertical 2 Panels`,description:`A resizable 2 side vertical panel.`,code:`import resizable from "@grucloud/bau-ui/resizable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div } = bau.tags;

  const { PanelGroup, Panel, Handle } = resizable(context, {
    direction: "vertical",
    class: css\`
      display: inline-flex;
      flex-direction: column;
      border: 1px grey dotted;
      height: 300px;
    \`,
  });

  const Panel1 = () =>
    Panel(
      {
        class: css\`
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 50px;
          width: 100px;
          height: 100px;
        \`,
      },
      div("Panel1")
    );

  const Panel2 = () =>
    Panel(
      {
        class: css\`
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 50px;
          width: 100px;
          height: 100px;
        \`,
      },
      div("Panel2")
    );

  const HandleIcon = () =>
    div(
      {
        class: css\`
          background-color: var(--color-emphasis-100);
          color: var(--color-emphasis-400);
          border-radius: var(--global-radius);
          font-size: large;
          z-index: 1;
          line-height: 0.5;
        \`,
      },
      "\\u22EF"
    );

  const Example = () => {
    return section(PanelGroup(Panel1(), Handle(HandleIcon()), Panel2()));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i}=t.tags,{PanelGroup:a,Panel:o,Handle:s}=Wr(e,{direction:`vertical`,class:n`
      display: inline-flex;
      flex-direction: column;
      border: 1px grey dotted;
      height: 300px;
    `}),c=()=>o({class:n`
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 50px;
          width: 100px;
          height: 100px;
        `},i(`Panel1`)),l=()=>o({class:n`
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 50px;
          width: 100px;
          height: 100px;
        `},i(`Panel2`)),u=()=>i({class:n`
          background-color: var(--color-emphasis-100);
          color: var(--color-emphasis-400);
          border-radius: var(--global-radius);
          font-size: large;
          z-index: 1;
          line-height: 0.5;
        `},`⋯`);return{Example:()=>r(a(c(),s(u()),l()))}}},{title:`Nested`,description:`Nested panels.`,code:`import resizable from "@grucloud/bau-ui/resizable";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div } = bau.tags;

  const { PanelGroup, Panel, Handle } = resizable(context, {
    class: css\`
      display: inline-flex;
      border: 1px var(--color-emphasis-500) solid;
      width: 600px;
      height: 300px;

      & > div.handle {
        width: 0.1rem;
        &::after {
          width: 0.1rem;
        }
      }
    \`,
  });

  const vertical = resizable(context, {
    direction: "vertical",
    class: css\`
      flex-grow: 1;
      display: inline-flex;
      flex-direction: column;
      min-width: fit-content;
      & > div.handle {
        height: 0.1rem;
        &::after {
          height: 0.1rem;
        }
      }
    \`,
  });

  const NavBar = () =>
    Panel(
      {
        class: css\`
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: fit-content;
          width: 100px;
        \`,
      },
      div("NavBar")
    );

  const Main = () =>
    Panel(
      {
        class: css\`
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 2rem;
          height: 70%;
        \`,
      },
      div("Main")
    );

  const Footer = () =>
    Panel(
      {
        class: css\`
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 2rem;
        \`,
      },
      div("Footer")
    );

  const Example = () => {
    return section(
      PanelGroup(
        NavBar(),
        Handle(),
        vertical.PanelGroup(Main(), vertical.Handle(), Footer())
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i}=t.tags,{PanelGroup:a,Panel:o,Handle:s}=Wr(e,{class:n`
      display: inline-flex;
      border: 1px var(--color-emphasis-500) solid;
      width: 600px;
      height: 300px;

      & > div.handle {
        width: 0.1rem;
        &::after {
          width: 0.1rem;
        }
      }
    `}),c=Wr(e,{direction:`vertical`,class:n`
      flex-grow: 1;
      display: inline-flex;
      flex-direction: column;
      min-width: fit-content;
      & > div.handle {
        height: 0.1rem;
        &::after {
          height: 0.1rem;
        }
      }
    `}),l=()=>o({class:n`
          display: flex;
          justify-content: center;
          align-items: center;
          min-width: fit-content;
          width: 100px;
        `},i(`NavBar`)),u=()=>o({class:n`
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 2rem;
          height: 70%;
        `},i(`Main`)),d=()=>o({class:n`
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 2rem;
        `},i(`Footer`));return{Example:()=>r(a(l(),s(),c.PanelGroup(u(),c.Handle(),d())))}}}]},Kr=e=>{let{PageExample:t}=$(e);return{ResizableExamples:()=>t(Gr)}};function qr(e,t={}){let{bau:n,css:r}=e,{div:i,select:a,option:o}=n.tags,{PopupList:s}=An(e),c=r`
    & select {
      width: 0;
      height: 0;
      opacity: 0;
      border: 0;
    }
    & dialog {
      outline: none;
    }
    & button {
      &.lg {
        padding: 0.8rem;
      }
      box-shadow: var(--shadow-s);

      &::after {
        content: "\u25BC";
      }
      &.loading::after {
        display: none;
      }
    }
    & button.plain {
      color: var(--font-color-secondary);
    }
    & button.plain${K}::after {
      color: var(--font-color-secondary);
    }
    & button.outline${K}::after {
      color: var(--accent-text);
    }
  `;function l({size:r=t.size??`md`,variant:l=t.variant??`outline`,color:u=t.color??`neutral`,label:d,Option:f,options:p,defaultOption:m,getOptionLabel:h,getOptionValue:g,onSelect:_=()=>{},loading:v,name:y,required:b,value:x,oninvalid:S,...C}){let{Spinner:w}=ht(e,{variant:l,color:u,size:r}),T=n.state(m?p.findIndex(e=>g(e)==g(m)):-1),{buttonEl:E,popoverEl:D,onkeydown:O,close:k}=s({role:`listbox`,label:d,items:p,Item:f,itemProps:e=>({role:`option`,"aria-selected":()=>String(T.val==e)}),onClickItem:e=>{let t=p[e];A.value=g(t),A.setCustomValidity(``),T.val=e,k(),_(t)},activeOnOpen:()=>Math.max(T.val,0),buttonProps:{role:`combobox`,"aria-label":d,class:v==1&&`loading`,disabled:v},buttonChildren:[()=>T.val<0?d:h(p[T.val]),()=>v==1&&w({visibility:v})],color:u,variant:l,size:r}),A=a({name:y,required:b,oninvalid:S,"aria-label":d,tabindex:`-1`,"aria-hidden":`true`},o({value:``},`--Select Category--`),p.map(e=>o({value:g(e)},h(e))));return A.value=m?g(m):x,i({...C,class:[`select`,u,r,c,t.class,C.class],onkeydown:O},A,E,D)}return{Select:l}}var Jr=(e,t)=>{let{bau:n,css:r}=e,{div:i,span:a}=n.tags,{Select:o}=qr(e,t),s=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AE`,label:`United Arab Emirates`,phone:`971`}],c=e=>i({class:r`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},a(e.label),a(e.code));return{GridItem:e=>o({...e,options:s,Option:c,getOptionValue:({code:e})=>e,getOptionLabel:({label:e})=>e,label:`Select a country...`})}},Yr={title:`Select`,package:`select`,description:`The select component allows user to select from a list.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/select/select.js`,importStatement:`import select from "@grucloud/bau-ui/select";`,examples:[{title:`Simple Select`,description:`A simple select.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import select from "@grucloud/bau-ui/select";

export default (context: Context) => {
  const { bau, css } = context;
  const { form, article, footer, div, span } = bau.tags;

  const { Select } = select(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const options = [
    { code: "AD", label: "Andorra", phone: "376" },
    {
      code: "AE",
      label: "United Arab Emirates",
      phone: "971",
    },
    { code: "AF", label: "Afghanistan", phone: "93" },
  ];

  const Option = (option: any) =>
    div(
      {
        class: css\`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        \`,
      },
      span(option.label),
      span(option.code)
    );

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        Select({
          name: "country",
          options,
          Option,
          getOptionValue: ({ code }: any) => code,
          getOptionLabel: ({ label }: any) => label,
          label: "Select a country...",
        })
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{form:r,article:i,footer:a,div:o,span:s}=t.tags,{Select:c}=qr(e),{Button:l}=q(e,{variant:`solid`,color:`primary`}),u=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AE`,label:`United Arab Emirates`,phone:`971`},{code:`AF`,label:`Afghanistan`,phone:`93`}],d=e=>o({class:n`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},s(e.label),s(e.code));return{Example:()=>r({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i(c({name:`country`,options:u,Option:d,getOptionValue:({code:e})=>e,getOptionLabel:({label:e})=>e,label:`Select a country...`})),a(l({type:`submit`},`Submit`)))}}},{title:`Default Option`,description:`Select with a default option`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import select from "@grucloud/bau-ui/select";

export default (context: Context) => {
  const { bau, css } = context;
  const { form, article, footer, div, span } = bau.tags;

  const { Select } = select(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const defaultCode = "AD";

  const options = [
    { code: "AD", label: "Andorra", phone: "376" },
    {
      code: "AE",
      label: "United Arab Emirates",
      phone: "971",
    },
    { code: "AF", label: "Afghanistan", phone: "93" },
  ];

  const Option = (option: any) =>
    div(
      {
        class: css\`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        \`,
      },
      span(option.label),
      span(option.code)
    );

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };
    return form(
      { onsubmit },
      article(
        Select({
          name: "country",
          options,
          Option,
          defaultOption: options.find(({ code }) => code == defaultCode),
          getOptionValue: ({ code }: any) => code,
          getOptionLabel: ({ label }: any) => label,
          label: "Select a country...",
        })
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{form:r,article:i,footer:a,div:o,span:s}=t.tags,{Select:c}=qr(e),{Button:l}=q(e,{variant:`solid`,color:`primary`}),u=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AE`,label:`United Arab Emirates`,phone:`971`},{code:`AF`,label:`Afghanistan`,phone:`93`}],d=e=>o({class:n`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},s(e.label),s(e.code));return{Example:()=>r({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i(c({name:`country`,options:u,Option:d,defaultOption:u.find(({code:e})=>e==`AD`),getOptionValue:({code:e})=>e,getOptionLabel:({label:e})=>e,label:`Select a country...`})),a(l({type:`submit`},`Submit`)))}}},{title:`State in URL`,description:`Select with state in URL`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import select from "@grucloud/bau-ui/select";

export default (context: Context) => {
  const { bau, css, window } = context;
  const { form, article, footer, div, span } = bau.tags;

  const selectName = "country";

  const { Select } = select(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const options = [
    { code: "AD", label: "Andorra", phone: "376" },
    {
      code: "AE",
      label: "United Arab Emirates",
      phone: "971",
    },
    { code: "AF", label: "Afghanistan", phone: "93" },
  ];

  const Option = (option: any) =>
    div(
      {
        class: css\`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        \`,
      },
      span(option.label),
      span(option.code)
    );

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    const getOptionValue = ({ code }: any) => code;

    const onSelect = (option: any) => {
      const search = new URLSearchParams(window.location.search);
      search.delete(selectName);
      search.append(selectName, getOptionValue(option));
      window.history.replaceState(
        "",
        "",
        \`?\${search.toString()}\${window.location.hash}\`
      );
    };

    const search = new URLSearchParams(window.location.search);

    return form(
      { onsubmit },
      article(
        Select({
          name: selectName,
          options,
          Option,
          defaultOption: options.find(
            ({ code }) => code == search.get(selectName)
          ),
          getOptionValue,
          getOptionLabel: ({ label }: any) => label,
          label: "Select a country...",
          onSelect,
        })
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n,window:r}=e,{form:i,article:a,footer:o,div:s,span:c}=t.tags,l=`country`,{Select:u}=qr(e),{Button:d}=q(e,{variant:`solid`,color:`primary`}),f=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AE`,label:`United Arab Emirates`,phone:`971`},{code:`AF`,label:`Afghanistan`,phone:`93`}],p=e=>s({class:n`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},c(e.label),c(e.code));return{Example:()=>{let e=e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))},t=({code:e})=>e,n=e=>{let n=new URLSearchParams(r.location.search);n.delete(l),n.append(l,t(e)),r.history.replaceState(``,``,`?${n.toString()}${r.location.hash}`)},s=new URLSearchParams(r.location.search);return i({onsubmit:e},a(u({name:l,options:f,Option:p,defaultOption:f.find(({code:e})=>e==s.get(l)),getOptionValue:t,getOptionLabel:({label:e})=>e,label:`Select a country...`,onSelect:n})),o(d({type:`submit`},`Submit`)))}}}},{title:`Select AWS region`,description:`Select the AWS region`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import select from "@grucloud/bau-ui/select";

export default (context: Context) => {
  const { bau } = context;
  const { form, article, footer, span } = bau.tags;

  const { Select } = select(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const options: any = [
    "eu-north-1",
    "ap-south-1",
    "eu-west-3",
    "eu-west-2",
    "eu-west-1",
    "ap-northeast-3",
    "ap-northeast-2",
    "ap-northeast-1",
    "sa-east-1",
    "ca-central-1",
    "ap-southeast-1",
    "ap-southeast-2",
    "eu-central-1",
    "us-east-1",
    "us-east-2",
    "us-west-1",
    "us-west-2",
  ];

  const Option = (option: any) => span({}, option);

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        Select({
          name: "region",
          options,
          Option,
          label: "Select a region",
          getOptionValue: (label: any) => label,
          getOptionLabel: (label: any) => label,
          required: true,
          oninvalid: (event: any) => {
            event.target.setCustomValidity("Please select an AWS region");
          },
        })
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,article:r,footer:i,span:a}=t.tags,{Select:o}=qr(e),{Button:s}=q(e,{variant:`solid`,color:`primary`}),c=[`eu-north-1`,`ap-south-1`,`eu-west-3`,`eu-west-2`,`eu-west-1`,`ap-northeast-3`,`ap-northeast-2`,`ap-northeast-1`,`sa-east-1`,`ca-central-1`,`ap-southeast-1`,`ap-southeast-2`,`eu-central-1`,`us-east-1`,`us-east-2`,`us-west-1`,`us-west-2`],l=e=>a({},e);return{Example:()=>n({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},r(o({name:`region`,options:c,Option:l,label:`Select a region`,getOptionValue:e=>e,getOptionLabel:e=>e,required:!0,oninvalid:e=>{e.target.setCustomValidity(`Please select an AWS region`)}})),i(s({type:`submit`},`Submit`)))}}},{title:`Loading Indicator`,description:`Select with a loading indicator`,code:`import { Context } from "@grucloud/bau-ui/context";
import select from "@grucloud/bau-ui/select";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { form, article, footer, span, div } = bau.tags;

  const { Button } = button(context, { variant: "outline" });
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const { Select } = select(context);

  const Option = (option: any) =>
    div(
      {
        class: css\`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        \`,
      },
      span(option.flag),
      span(option.name.common)
    );

  const Example = () => {
    const dataState = bau.state([]);
    const loadingState = bau.state(false);
    const errorMessageState = bau.state("");

    async function fetchData({ url, transform = (x: any) => x }: any) {
      try {
        loadingState.val = true;
        const response = await fetch(url, {});
        if (response.ok) {
          const json = await response.json();
          dataState.val = transform(json);
        } else {
          errorMessageState.val = response.statusText;
        }
      } catch (error: any) {
        errorMessageState.val = error.message;
      } finally {
        loadingState.val = false;
      }
    }
    const fetchCountries = () =>
      fetchData({
        url: "https://restcountries.com/v3.1/all?fields=name,flag",
        transform: (data: any) =>
          data.sort((a: any, b: any) =>
            a.name.common.localeCompare(b.name.common)
          ),
      });

    fetchCountries();

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        {
          class: css\`
            display: flex;
            gap: 1rem;
          \`,
        },
        () =>
          Select({
            name: "country",
            options: dataState.val,
            Option,
            getOptionValue: ({ name }: any) => name.common,
            getOptionLabel: ({ name }: any) => name.common,
            label: "Country",
            id: "country",
            loading: loadingState.val,
            required: true,
          }),
        Button({ onclick: () => fetchCountries() }, "Reload")
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{form:r,article:i,footer:a,span:o,div:s}=t.tags,{Button:c}=q(e,{variant:`outline`}),{Button:l}=q(e,{variant:`solid`,color:`primary`}),{Select:u}=qr(e),d=e=>s({class:n`
          display: flex;
          justify-content: space-between;
          gap: 0.5rem;
        `},o(e.flag),o(e.name.common));return{Example:()=>{let e=t.state([]),o=t.state(!1),s=t.state(``);async function f({url:t,transform:n=e=>e}){try{o.val=!0;let r=await fetch(t,{});if(r.ok){let t=await r.json();e.val=n(t)}else s.val=r.statusText}catch(e){s.val=e.message}finally{o.val=!1}}let p=()=>f({url:`https://restcountries.com/v3.1/all?fields=name,flag`,transform:e=>e.sort((e,t)=>e.name.common.localeCompare(t.name.common))});return p(),r({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},i({class:n`
            display: flex;
            gap: 1rem;
          `},()=>u({name:`country`,options:e.val,Option:d,getOptionValue:({name:e})=>e.common,getOptionLabel:({name:e})=>e.common,label:`Country`,id:`country`,loading:o.val,required:!0}),c({onclick:()=>p()},`Reload`)),a(l({type:`submit`},`Submit`)))}}}}],gridItem:Jr},Xr=e=>{let{PageExample:t}=$(e);return{SelectExamples:()=>t(Yr)}};function Zr(e,t={}){let{bau:n,css:r}=e,{select:i}=n.tags,a=r`
    border-radius: var(--global-radius);
    &.sm {
      /* A target of 24px at least, WCAG 2.5.8 */
      min-height: 24px;
    }
    &.md {
      padding: 0.5rem;
    }
    &.lg {
      padding: 0.7rem;
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:o=t.color??`neutral`,...s},c]=V(e);return i({...s,class:[`select-native`,o,n,r,a,t?.class,s?.class]},c)}return{SelectNative:o}}var Qr=(e,t)=>{let{bau:n}=e,{option:r}=n.tags,{SelectNative:i}=Zr(e,t),a=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AE`,label:`United Arab Emirates`,phone:`971`},{code:`AF`,label:`Afghanistan`,phone:`93`}];return{GridItem:e=>i({...e,"aria-label":`select-country`},a.map(({label:e,phone:t})=>r({value:t},e)))}},$r={title:`SelectNative`,package:`selectNative`,description:`The selectNative component encapsulates the native html select.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/selectNative/selectNative.js`,importStatement:`import selectNative from "@grucloud/bau-ui/selectNative";`,examples:[{title:`Simple SelectNative`,description:`A simple selectNative.`,code:`import { Context } from "@grucloud/bau-ui/context";
import selectNative from "@grucloud/bau-ui/selectNative";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau } = context;
  const { option, form, footer } = bau.tags;

  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const { SelectNative } = selectNative(context);

  const phoneOptions = [
    { code: "AD", label: "Andorra", phone: "376" },
    {
      code: "AE",
      label: "United Arab Emirates",
      phone: "971",
    },
    { code: "AF", label: "Afghanistan", phone: "93" },
  ];

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };
    return form(
      { onsubmit },
      SelectNative(
        { name: "my-select" },
        option({ value: "" }, "--Please choose a phone code--"),
        phoneOptions.map(({ label, phone }) => option({ value: phone }, label))
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{option:n,form:r,footer:i}=t.tags,{Button:a}=q(e,{variant:`outline`,color:`primary`}),{SelectNative:o}=Zr(e),s=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AE`,label:`United Arab Emirates`,phone:`971`},{code:`AF`,label:`Afghanistan`,phone:`93`}];return{Example:()=>r({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},o({name:`my-select`},n({value:``},`--Please choose a phone code--`),s.map(({label:e,phone:t})=>n({value:t},e))),i(a({type:`submit`},`Submit`)))}}},{title:`State URL`,description:`A selectNative with state in URL`,code:`import { Context } from "@grucloud/bau-ui/context";
import selectNative from "@grucloud/bau-ui/selectNative";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, window } = context;
  const { option, form, footer } = bau.tags;

  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const { SelectNative } = selectNative(context);

  const phoneOptions = [
    { code: "AD", label: "Andorra", phone: "376" },
    {
      code: "AE",
      label: "United Arab Emirates",
      phone: "971",
    },
    { code: "AF", label: "Afghanistan", phone: "93" },
  ];

  const selectName = "my-select";

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    const oninput = (event: any) => {
      const search = new URLSearchParams(window.location.search);
      search.delete(selectName);
      search.append(selectName, event.target.value);
      window.history.replaceState(
        "",
        "",
        \`?\${search.toString()}\${window.location.hash}\`
      );
    };

    const search = new URLSearchParams(window.location.search);
    const selectValueFromUrl = search.get(selectName);

    const options = phoneOptions.map(({ label, code }) =>
      option(
        {
          value: code,
          selected: code == selectValueFromUrl,
        },
        label
      )
    );

    return form(
      { onsubmit },
      SelectNative(
        { name: selectName, oninput },
        option({ value: "" }, "--Please choose a phone code--"),
        options
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,window:n}=e,{option:r,form:i,footer:a}=t.tags,{Button:o}=q(e,{variant:`outline`,color:`primary`}),{SelectNative:s}=Zr(e),c=[{code:`AD`,label:`Andorra`,phone:`376`},{code:`AE`,label:`United Arab Emirates`,phone:`971`},{code:`AF`,label:`Afghanistan`,phone:`93`}],l=`my-select`;return{Example:()=>{let e=e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))},t=e=>{let t=new URLSearchParams(n.location.search);t.delete(l),t.append(l,e.target.value),n.history.replaceState(``,``,`?${t.toString()}${n.location.hash}`)},u=new URLSearchParams(n.location.search).get(l),d=c.map(({label:e,code:t})=>r({value:t,selected:t==u},e));return i({onsubmit:e},s({name:l,oninput:t},r({value:``},`--Please choose a phone code--`),d),a(o({type:`submit`},`Submit`)))}}}}],gridItem:Qr},ei=e=>{let{PageExample:t}=$(e);return{SelectNativeExamples:()=>t($r)}},ti={title:`Skeleton`,package:`skeleton`,description:`The skeleton component is used a loading indicator`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/skeleton/skeleton.js`,importStatement:`import skeleton from "@grucloud/bau-ui/skeleton";`,examples:[{title:`Card`,description:`A card skeleton.`,code:`import skeleton from "@grucloud/bau-ui/skeleton";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div } = bau.tags;

  const { Skeleton } = skeleton(context);
  const CardSkeleton = () =>
    div(
      {
        class: css\`
          display: flex;
          gap: 1rem;
          flex-direction: column;
          margin: 1rem;
        \`,
      },
      Skeleton({
        class: css\`
          border-radius: 100%;
          width: 50px;
          height: 50px;
        \`,
      }),
      new Array(4).fill("").map(() =>
        Skeleton({
          class: css\`
            border-radius: 5px;
            width: 100%;
            height: 2rem;
          \`,
        })
      )
    );

  const Example = () => {
    return section(CardSkeleton());
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i}=t.tags,{Skeleton:a}=ct(e),o=()=>i({class:n`
          display: flex;
          gap: 1rem;
          flex-direction: column;
          margin: 1rem;
        `},a({class:n`
          border-radius: 100%;
          width: 50px;
          height: 50px;
        `}),[,,,,].fill(``).map(()=>a({class:n`
            border-radius: 5px;
            width: 100%;
            height: 2rem;
          `})));return{Example:()=>r(o())}}},{title:`List`,description:`A list skeleton.`,code:`import skeleton from "@grucloud/bau-ui/skeleton";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div } = bau.tags;

  const { Skeleton } = skeleton(context);
  const ListSkeleton = () =>
    div(
      {
        class: css\`
          display: flex;
          gap: 1rem;
          flex-direction: column;
          margin: 1rem;
        \`,
      },
      new Array(4).fill("").map(() =>
        div(
          {
            class: css\`
              display: flex;
              gap: 1rem;
              align-items: center;
            \`,
          },
          Skeleton({
            class: css\`
              border-radius: 100%;
              width: 50px;
              height: 50px;
            \`,
          }),
          Skeleton({
            class: css\`
              border-radius: 5px;
              width: 100%;
              height: 2rem;
            \`,
          })
        )
      )
    );

  const Example = () => {
    return section(ListSkeleton());
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i}=t.tags,{Skeleton:a}=ct(e),o=()=>i({class:n`
          display: flex;
          gap: 1rem;
          flex-direction: column;
          margin: 1rem;
        `},[,,,,].fill(``).map(()=>i({class:n`
              display: flex;
              gap: 1rem;
              align-items: center;
            `},a({class:n`
              border-radius: 100%;
              width: 50px;
              height: 50px;
            `}),a({class:n`
              border-radius: 5px;
              width: 100%;
              height: 2rem;
            `}))));return{Example:()=>r(o())}}},{title:`Table`,description:`A table skeleton.`,code:`import skeleton from "@grucloud/bau-ui/skeleton";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, table, tbody, tr, td } = bau.tags;

  const { Skeleton } = skeleton(context, {
    class: css\`
      height: 2rem;
      width: 10rem;
    \`,
  });

  const TableSkeleton = () =>
    table(
      tbody(
        new Array(8).fill("").map(() =>
          tr(
            td(
              Skeleton({
                class: css\`
                  width: 5rem;
                \`,
              })
            ),
            td(Skeleton()),
            td(Skeleton()),
            td(Skeleton()),
            td(
              Skeleton({
                class: css\`
                  width: 20rem;
                \`,
              })
            )
          )
        )
      )
    );

  const Example = () => {
    return section(TableSkeleton());
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,table:i,tbody:a,tr:o,td:s}=t.tags,{Skeleton:c}=ct(e,{class:n`
      height: 2rem;
      width: 10rem;
    `}),l=()=>i(a(Array(8).fill(``).map(()=>o(s(c({class:n`
                  width: 5rem;
                `})),s(c()),s(c()),s(c()),s(c({class:n`
                  width: 20rem;
                `}))))));return{Example:()=>r(l())}}},{title:`Tabs`,description:`A tabs skeleton.`,code:`import skeleton from "@grucloud/bau-ui/skeleton";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, header, span, article } = bau.tags;

  const className = css\`
    display: flex;
    flex-direction: column;
    & header {
      display: inline-flex;
      justify-content: flex-start;
      gap: 2rem;
      padding: 1rem;
    }
    & article > div {
      min-height: 600px;
    }
  \`;

  const { Skeleton } = skeleton(context, {
    class: css\`
      min-width: 6rem;
      & span {
        visibility: hidden;
      }
    \`,
  });

  const { Skeleton: SkeletonContent } = skeleton(context);
  function TabsSkeleton({ columnsSize = 4 }) {
    return section(
      {
        class: className,
      },
      header(new Array(columnsSize).fill("").map(() => Skeleton(span("1")))),
      article(SkeletonContent(""))
    );
  }

  const Example = () => {
    return section(TabsSkeleton({ columnsSize: 3 }));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,header:i,span:a,article:o}=t.tags,s=n`
    display: flex;
    flex-direction: column;
    & header {
      display: inline-flex;
      justify-content: flex-start;
      gap: 2rem;
      padding: 1rem;
    }
    & article > div {
      min-height: 600px;
    }
  `,{Skeleton:c}=ct(e,{class:n`
      min-width: 6rem;
      & span {
        visibility: hidden;
      }
    `}),{Skeleton:l}=ct(e);function u({columnsSize:e=4}){return r({class:s},i(Array(e).fill(``).map(()=>c(a(`1`)))),o(l(``)))}return{Example:()=>r(u({columnsSize:3}))}}}],variantColorTableDisable:!0,variantSizeDisable:!0},ni=e=>{let{PageExample:t}=$(e);return{SkeletonExamples:()=>t(ti)}};function ri(e,t={}){let{bau:n,css:r}=e,{input:i}=n.tags,a=r`
    /* WCAG 2.5.8, the size of a target */
    min-height: 24px;
    &.slider${K} {
      accent-color: var(--accent);
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...s},c]=V(e);return i({...s,type:`range`,class:[`slider`,o,r,n,a,t?.class,s.class]},c)}return{Slider:o}}var ii=e=>{let{bau:t}=e,n=t.state(0),r=e=>{n.val=e?.target.value},{Slider:i}=ri(e);return{GridItem:e=>i({"aria-label":`slider`,...e,oninput:r})}},ai={title:`Slide`,package:`slider`,description:`The slider component allows a user to to choose a number between a range.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/slider/slider.js`,importStatement:`import slider from "@grucloud/bau-ui/slider";`,examples:[{title:`Uncontrolled slider`,description:`A uncontrolled slider.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import slider from "@grucloud/bau-ui/slider";

export default (context: Context) => {
  const { bau } = context;
  const { form, article, label, br, footer } = bau.tags;

  const { Slider } = slider(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        label(
          "Slider with step, min and max",
          br,
          Slider({
            name: "slider-simple",
            step: 20,
            min: -100,
            max: 100,
          })
        )
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,article:r,label:i,br:a,footer:o}=t.tags,{Slider:s}=ri(e),{Button:c}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>n({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},r(i(`Slider with step, min and max`,a,s({name:`slider-simple`,step:20,min:-100,max:100}))),o(c({type:`submit`},`Submit`)))}}},{title:`Controlled slider`,description:`A controlled slider.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import slider from "@grucloud/bau-ui/slider";

export default (context: Context) => {
  const { bau } = context;
  const { form, article, label, br, footer } = bau.tags;

  const { Slider } = slider(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const Example = () => {
    const sliderState = bau.state(0);

    const oninput = (event: any) => {
      sliderState.val = event?.target.value;
    };

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        label(
          "Slider Value:",
          sliderState,
          br,
          Slider({
            oninput,
            name: "slider-simple",
            step: 20,
            min: -100,
            max: 100,
          })
        )
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,article:r,label:i,br:a,footer:o}=t.tags,{Slider:s}=ri(e),{Button:c}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>{let e=t.state(0);return n({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},r(i(`Slider Value:`,e,a,s({oninput:t=>{e.val=t?.target.value},name:`slider-simple`,step:20,min:-100,max:100}))),o(c({type:`submit`},`Submit`)))}}}},{title:`Horizontal Mark`,description:`A slider with horizontal mark.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import slider from "@grucloud/bau-ui/slider";

export default (context: Context) => {
  const { bau, css } = context;
  const { article, footer, form, label, datalist, br, option } = bau.tags;

  const { Slider } = slider(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };
    return form(
      { onsubmit },
      article(
        label({ for: "temp" }, "Choose a comfortable temperature"),
        br,
        Slider({
          class: css\`
            width: 300px;
            margin: 0;
          \`,
          id: "temp",
          name: "temp",
          list: "markers",
        }),
        datalist(
          {
            id: "markers",
            class: css\`
              width: 300px;
              display: flex;
              justify-content: space-between;
            \`,
          },
          ["0", "25", "50", "75", "100"].map((label) =>
            option({ value: Number(label), label })
          )
        )
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{article:r,footer:i,form:a,label:o,datalist:s,br:c,option:l}=t.tags,{Slider:u}=ri(e),{Button:d}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>a({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},r(o({for:`temp`},`Choose a comfortable temperature`),c,u({class:n`
            width: 300px;
            margin: 0;
          `,id:`temp`,name:`temp`,list:`markers`}),s({id:`markers`,class:n`
              width: 300px;
              display: flex;
              justify-content: space-between;
            `},[`0`,`25`,`50`,`75`,`100`].map(e=>l({value:Number(e),label:e})))),i(d({type:`submit`},`Submit`)))}}},{title:`Vertical Mark`,description:`A vertical slider with marks.`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import slider from "@grucloud/bau-ui/slider";

export default (context: Context) => {
  const { bau, css } = context;
  const { article, footer, form, label, datalist, br, option } = bau.tags;

  const { Slider } = slider(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        {
          class: css\`
            display: flex;
          \`,
        },
        label({ for: "temp-vertical" }, "Choose a comfortable temperature"),
        br,
        Slider({
          id: "temp-vertical",
          name: "temp",
          list: "markers-vertical",
          class: css\`
            width: 30px;
            appearance: slider-vertical;
          \`,
        }),
        datalist(
          {
            id: "markers-vertical",
            class: css\`
              display: flex;
              flex-direction: column;
              justify-content: space-between;
            \`,
          },
          ["0", "25", "50", "75", "100"]
            .reverse()
            .map((label) => option({ value: Number(label), label }))
        )
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{article:r,footer:i,form:a,label:o,datalist:s,br:c,option:l}=t.tags,{Slider:u}=ri(e),{Button:d}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>a({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},r({class:n`
            display: flex;
          `},o({for:`temp-vertical`},`Choose a comfortable temperature`),c,u({id:`temp-vertical`,name:`temp`,list:`markers-vertical`,class:n`
            width: 30px;
            appearance: slider-vertical;
          `}),s({id:`markers-vertical`,class:n`
              display: flex;
              flex-direction: column;
              justify-content: space-between;
            `},[`0`,`25`,`50`,`75`,`100`].reverse().map(e=>l({value:Number(e),label:e})))),i(d({type:`submit`},`Submit`)))}}},{title:`State URL`,description:`State stored in the URL`,code:`import { Context } from "@grucloud/bau-ui/context";
import button from "@grucloud/bau-ui/button";
import slider from "@grucloud/bau-ui/slider";

export default (context: Context) => {
  const { bau } = context;
  const { form, article, label, br, footer } = bau.tags;

  const { Slider } = slider(context);
  const { Button: ButtonSubmit } = button(context, { variant: "solid", color: "primary" });

  const sliderName = "my-slider";

  const Example = () => {
    const defaultValue = new URLSearchParams(window.location.search).get(
      sliderName
    );

    const oninput = (event: any) => {
      const search = new URLSearchParams(window.location.search);
      search.delete(sliderName);
      search.append(sliderName, event.target.value);
      window.history.replaceState(
        "",
        "",
        \`?\${search.toString()}\${window.location.hash}\`
      );
    };

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit },
      article(
        label(
          "Slider Value:",
          br,
          Slider({
            oninput,
            defaultValue,
            name: sliderName,
            step: 20,
            min: -100,
            max: 100,
          })
        )
      ),
      footer(ButtonSubmit({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,article:r,label:i,br:a,footer:o}=t.tags,{Slider:s}=ri(e),{Button:c}=q(e,{variant:`solid`,color:`primary`}),l=`my-slider`;return{Example:()=>{let e=new URLSearchParams(window.location.search).get(l);return n({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))}},r(i(`Slider Value:`,a,s({oninput:e=>{let t=new URLSearchParams(window.location.search);t.delete(l),t.append(l,e.target.value),window.history.replaceState(``,``,`?${t.toString()}${window.location.hash}`)},defaultValue:e,name:l,step:20,min:-100,max:100}))),o(c({type:`submit`},`Submit`)))}}}}],gridItem:ii},oi=e=>{let{PageExample:t}=$(e);return{SliderExamples:()=>t(ai)}},si=(e,t)=>{let{Spinner:n}=ht(e,t);return{GridItem:e=>n({...e})}},ci={title:`Spinner`,package:`spinner`,description:`The spinner component displays an animated loading spinner.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/spinner/spinner.js`,importStatement:`import spinner from "@grucloud/bau-ui/spinner";`,examples:[{title:`Default`,description:`A simple spinner.`,code:`import spinner from "@grucloud/bau-ui/spinner";
import button from "@grucloud/bau-ui/button";

import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;
  const { Button } = button(context, {
    variant: "solid",
    color: "primary",
  });
  const { Spinner } = spinner(context, { size: "lg" });

  const Example = () => {
    const runningState = bau.state(true);

    return section(
      Button(
        {
          onclick: () => (runningState.val = !runningState.val),
        },
        () => (runningState.val ? "Stop" : "Start")
      ),
      Spinner({ visibility: runningState })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{Button:r}=q(e,{variant:`solid`,color:`primary`}),{Spinner:i}=ht(e,{size:`lg`});return{Example:()=>{let e=t.state(!0);return n(r({onclick:()=>e.val=!e.val},()=>e.val?`Stop`:`Start`),i({visibility:e}))}}}}],gridItem:si},li=e=>{let{PageExample:t}=$(e);return{SpinnerExamples:()=>t(ci)}},ui=new Set,di=!1,fi=e=>{di||(di=!0,e.history.pushState=new Proxy(e.history.pushState,{apply:(e,t,n)=>{e.apply(t,n);let r=n[2]??``;[`?`,`#`].includes(r[0])&&ui.forEach(e=>e())}}))},pi=(e,t)=>(fi(e),ui.add(t),e.addEventListener(`popstate`,t),()=>{ui.delete(t),e.removeEventListener(`popstate`,t)}),mi=(e,t)=>(n,r)=>{let i=new URLSearchParams(e.window.location.search);return i.delete(t),i.append(t,n),r&&Object.entries(r).map(([e,t])=>(i.delete(e),i.append(e,t))),`?${i.toString()}`};function hi(e,t={}){let{bau:n,css:r,window:i}=e,{div:a,ul:o,li:s,span:c,section:l}=n.tags,u=r`
    display: flex;
    flex-direction: column;
    & > ul {
      display: flex;
      align-items: flex-end;
      justify-content: flex-start;
      align-items: flex-start;
      padding: 0;
      gap: 1rem;
      list-style: none;
      & > li {
        display: flex;
        flex-direction: column;
        align-items: center;
        box-sizing: border-box;
        flex-grow: 0;
        padding: 0.5rem;
        color: inherit;
        font-weight: var(--font-weight-semibold);
        transition: all var(--transition-slow) ease-in-out;
        /* The one of the variant: the text color goes with it */
        background-color: inherit;
        overflow: hidden;
        & .step-number {
          background-color: var(--color-primary);
          color: var(--font-color-inverse);
          height: 1.5rem;
          width: 1.5rem;
          display: flex;
          justify-content: center;
          align-items: center;
          border-radius: 100%;
        }
        & .step-label {
          text-align: center;
        }
      }
      & .not-completed {
        & .step-number {
          background-color: var(--color-neutral);
        }
        & .step-label {
          color: var(--font-color-secondary);
        }
      }
      & .completed {
        & .step-number {
          background-color: var(--color-success);
        }
      }

      & .active {
        filter: brightness(var(--brightness-active));
      }
      & .disabled {
        cursor: not-allowed;
        font-style: italic;
        transform: none;
      }
    }
    /* On the color of solid, the gray of the steps to come is not read */
    &.solid > ul > .not-completed .step-label {
      color: inherit;
    }
    &.stepper > section > .content {
      visibility: hidden;
      display: none;
    }

    &.stepper > section > .visible {
      visibility: visible;
      display: block;
    }
  `;function d({color:e,variant:r=`plain`,size:d,stepperDefs:f,stepperName:p,activeStepIndex:m=n.state(0),...h}){let g=n.state(f.map((e,t)=>({...e,index:t}))),_=n.state([]),v=n.derive(()=>g.val[m.val]),y=e=>{let{Header:t,disabled:n,name:r,index:i}=e;return s({"aria-current":()=>v.val.name==r?`step`:`false`,class:()=>[v.val.name==r&&`active`,m.val<i&&`not-completed`,m.val>i&&`completed`,n&&`disabled`]},c({class:`step-number`},i+1),c({class:`step-label`},()=>t(e)))},b=e=>f.findIndex(({name:t})=>t==e.name),x=()=>{let e=new URLSearchParams(i.location.search).get(p)??f[0].name,t=Math.max(f.findIndex(({name:t})=>t==e),0);t<m.val&&_.val.pop(),_.val.some(({name:t})=>e==t)||_.val.push(f[t]),m.val=t};x();let S;return a({bauMounted:()=>{S=pi(i,x)},bauUnmounted:()=>S?.(),class:[`stepper`,r,d,e,u,t?.class,h.class]},n.loop(g,o(),y),n.loop(_,l(),e=>a({class:()=>[`content`,e.name==v.val.name&&`visible`]},e.Content({nextStep:f[b(e)+1],previousStep:f[b(e)-1]}))))}return{Stepper:d}}var gi=`my-wizard`,_i=e=>{let{bau:t,window:n}=e,{footer:r,p:i,label:a,section:o,a:s,ul:c,li:l}=t.tags,{Input:u}=X(e),{Form:d}=Hn(e),{Stepper:f}=hi(e),p=mi(e,gi),{Button:m}=q(e,{variant:`outline`,color:`primary`}),{Button:h}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>{let e=({nextStep:e})=>t=>{t.preventDefault();let{organization:r}=t.target.elements;n.history.pushState(``,``,p(e.name,{organization:r.value}))},t=e=>{e.preventDefault();let{organization:t}=n.document.forms?.formStep1.elements,r=new URLSearchParams(n.location.search).get(`choice`);alert(`organization ${t.value}, choice:${r}`)};return o(f({stepperDefs:[{name:`step1`,Header:()=>`Step 1`,Content:({nextStep:t})=>d({onsubmit:e({nextStep:t}),id:`formStep1`},a(`Organization`,u({autofocus:!0,placeholder:`Organization`,name:`organization`})),r(h({type:`submit`},`Next: `)))},{name:`step2`,Header:()=>`Step 2`,Content:({nextStep:e,previousStep:t})=>d(c(l(s({href:p(e.name,{choice:`choice1`})},`Choice 1`)),l(s({href:p(e.name,{choice:`choice2`})},`Choice 2`))),r(m({href:p(t.name)},`Previous`)))},{name:`step3`,Header:()=>`Step 3`,Content:({previousStep:e})=>d({onsubmit:t},i(`My stepper 3 Content`),r(m({href:p(e.name)},`Previous: Step 2`),h({type:`submit`},`Save`)))}],stepperName:gi}))}}},vi=`import stepper, { NextUrl, type StepperPage } from "@grucloud/bau-ui/stepper";
import button from "@grucloud/bau-ui/button";
import input from "@grucloud/bau-ui/input";
import form from "@grucloud/bau-ui/form";

import { Context } from "@grucloud/bau-ui/context";

const stepperName = "my-wizard";

export default (context: Context) => {
  const { bau, window } = context;
  const { footer, p, label, section, a, ul, li } = bau.tags;

  const { Input } = input(context);
  const { Form } = form(context);
  const { Stepper } = stepper(context);
  const nextUrl = NextUrl(context, stepperName);
  const { Button: ButtonPrevious } = button(context, {
    variant: "outline",
    color: "primary",
  });
  const { Button: ButtonNext } = button(context, {
    variant: "solid",
    color: "primary",
  });

  const Example = () => {
    const onsubmitStep1 =
      ({ nextStep }: any) =>
      (event: any) => {
        event.preventDefault();
        const { organization } = event.target.elements;
        window.history.pushState(
          "",
          "",
          nextUrl(nextStep.name, { organization: organization.value })
        );
      };

    const onsubmitStep3 = (event: any) => {
      event.preventDefault();
      // @ts-ignore
      const { organization } = window.document.forms?.formStep1.elements;
      const search = new URLSearchParams(window.location.search);
      const choice = search.get("choice");
      alert(\`organization \${organization.value}, choice:\${choice}\`);
    };

    const stepperDefs: StepperPage[] = [
      {
        name: "step1",
        Header: () => "Step 1",
        Content: ({ nextStep }: any) =>
          Form(
            { onsubmit: onsubmitStep1({ nextStep }), id: "formStep1" },
            label(
              "Organization",
              Input({
                autofocus: true,
                placeholder: "Organization",
                name: "organization",
              })
            ),
            footer(ButtonNext({ type: "submit" }, "Next: "))
          ),
      },
      {
        name: "step2",
        Header: () => "Step 2",
        Content: ({ nextStep, previousStep }: any) =>
          Form(
            ul(
              li(
                a(
                  { href: nextUrl(nextStep.name, { choice: "choice1" }) },
                  "Choice 1"
                )
              ),
              li(
                a(
                  { href: nextUrl(nextStep.name, { choice: "choice2" }) },
                  "Choice 2"
                )
              )
            ),
            footer(
              ButtonPrevious({ href: nextUrl(previousStep.name) }, "Previous")
            )
          ),
      },
      {
        name: "step3",
        Header: () => "Step 3",
        Content: ({ previousStep }: any) =>
          Form(
            { onsubmit: onsubmitStep3 },
            p("My stepper 3 Content"),
            footer(
              ButtonPrevious(
                { href: nextUrl(previousStep.name) },
                "Previous: Step 2"
              ),
              ButtonNext({ type: "submit" }, "Save")
            )
          ),
      },
    ];
    return section(Stepper({ stepperDefs, stepperName }));
  };

  return { Example };
};
`,yi=`stepper-vertical`,bi={title:`Stepper`,package:`stepper`,description:`The stepper component displays a series of screens that are accessed one after the other.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/stepper/stepper.js`,importStatement:`import stepper from "@grucloud/bau-ui/stepper";`,examples:[{title:`Horizontal Stepper`,description:`A simple horizontal stepper.`,code:vi,createComponent:_i},{title:`Vertical Stepper`,description:`A simple vertical stepper.`,code:`import stepper, { NextUrl, type StepperPage } from "@grucloud/bau-ui/stepper";
import button from "@grucloud/bau-ui/button";
import input from "@grucloud/bau-ui/input";
import form from "@grucloud/bau-ui/form";

import { Context } from "@grucloud/bau-ui/context";

const stepperName = "stepper-vertical";

export default (context: Context) => {
  const { bau, window, css } = context;
  const { footer, p, label, section, a, ul, li } = bau.tags;

  const { Input } = input(context);
  const { Form } = form(context);
  const { Stepper } = stepper(context, {
    class: css\`
      &.stepper {
        flex-direction: row;
        & > ul {
          flex-direction: column;
          & > li {
            flex-direction: row;
            gap: 0.5rem;
            justify-content: space-around;
          }
        }
      }
    \`,
  });
  const nextUrl = NextUrl(context, stepperName);
  const { Button: ButtonPrevious } = button(context, {
    variant: "outline",
    color: "primary",
  });
  const { Button: ButtonNext } = button(context, {
    variant: "solid",
    color: "primary",
  });

  const Example = () => {
    const onsubmitStep1 =
      ({ nextStep }: any) =>
      (event: any) => {
        event.preventDefault();
        const { organization } = event.target.elements;
        window.history.pushState(
          "",
          "",
          nextUrl(nextStep.name, { organization: organization.value })
        );
      };

    const onsubmitStep3 = (event: any) => {
      event.preventDefault();
      // @ts-ignore
      const { organization } = window.document.forms?.formStep1.elements;
      const search = new URLSearchParams(window.location.search);
      const choice = search.get("choice");
      alert(\`organization \${organization.value}, choice:\${choice}\`);
    };

    const stepperDefs: StepperPage[] = [
      {
        name: "step1",
        Header: () => "Step 1",
        Content: ({ nextStep }: any) =>
          Form(
            { onsubmit: onsubmitStep1({ nextStep }), id: "formStep1" },
            label(
              "Organization",
              Input({
                autofocus: true,
                placeholder: "Organization",
                name: "organization",
              })
            ),
            footer(ButtonNext({ type: "submit" }, "Next: "))
          ),
      },
      {
        name: "step2",
        Header: () => "Step 2",
        Content: ({ nextStep, previousStep }: any) =>
          Form(
            ul(
              li(
                a(
                  { href: nextUrl(nextStep.name, { choice: "choice1" }) },
                  "Choice 1"
                )
              ),
              li(
                a(
                  { href: nextUrl(nextStep.name, { choice: "choice2" }) },
                  "Choice 2"
                )
              )
            ),
            footer(
              ButtonPrevious({ href: nextUrl(previousStep.name) }, "Previous")
            )
          ),
      },
      {
        name: "step3",
        Header: () => "Step 3",
        Content: ({ previousStep }: any) =>
          Form(
            { onsubmit: onsubmitStep3 },
            p("My stepper 3 Content"),
            footer(
              ButtonPrevious(
                { href: nextUrl(previousStep.name) },
                "Previous: Step 2"
              ),
              ButtonNext({ type: "submit" }, "Save")
            )
          ),
      },
    ];
    return section(Stepper({ stepperDefs, stepperName }));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,window:n,css:r}=e,{footer:i,p:a,label:o,section:s,a:c,ul:l,li:u}=t.tags,{Input:d}=X(e),{Form:f}=Hn(e),{Stepper:p}=hi(e,{class:r`
      &.stepper {
        flex-direction: row;
        & > ul {
          flex-direction: column;
          & > li {
            flex-direction: row;
            gap: 0.5rem;
            justify-content: space-around;
          }
        }
      }
    `}),m=mi(e,yi),{Button:h}=q(e,{variant:`outline`,color:`primary`}),{Button:g}=q(e,{variant:`solid`,color:`primary`});return{Example:()=>{let e=({nextStep:e})=>t=>{t.preventDefault();let{organization:r}=t.target.elements;n.history.pushState(``,``,m(e.name,{organization:r.value}))},t=e=>{e.preventDefault();let{organization:t}=n.document.forms?.formStep1.elements,r=new URLSearchParams(n.location.search).get(`choice`);alert(`organization ${t.value}, choice:${r}`)};return s(p({stepperDefs:[{name:`step1`,Header:()=>`Step 1`,Content:({nextStep:t})=>f({onsubmit:e({nextStep:t}),id:`formStep1`},o(`Organization`,d({autofocus:!0,placeholder:`Organization`,name:`organization`})),i(g({type:`submit`},`Next: `)))},{name:`step2`,Header:()=>`Step 2`,Content:({nextStep:e,previousStep:t})=>f(l(u(c({href:m(e.name,{choice:`choice1`})},`Choice 1`)),u(c({href:m(e.name,{choice:`choice2`})},`Choice 2`))),i(h({href:m(t.name)},`Previous`)))},{name:`step3`,Header:()=>`Step 3`,Content:({previousStep:e})=>f({onsubmit:t},a(`My stepper 3 Content`),i(h({href:m(e.name)},`Previous: Step 2`),g({type:`submit`},`Save`)))}],stepperName:yi}))}}}}]},xi=e=>{let{PageExample:t}=$(e);return{StepperExamples:()=>t(bi)}};function Si(e,t={}){let{bau:n,css:r}=e,{input:i}=n.tags,a=r`
    cursor: pointer;
    position: relative;
    border-radius: 0.7rem;
    appearance: none;
    outline: none;
    transition: all var(--transition-fast);
    box-shadow: var(--shadow-m);
    &::after {
      content: "";
      transform: translate(-100%, -50%);
      left: 50%;
      top: 50%;
      border-radius: 50%;
      position: absolute;
      box-shadow: var(--shadow-m);
      transition: all var(--transition-fast);
      background-color: var(--color-emphasis-800);
    }
    &:checked::after {
      content: "";
      transform: translate(0%, -50%);
    }
    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: 2px;
    }
    &:hover {
      filter: brightness(var(--brightness-hover));
    }
    &:hover.solid {
      filter: brightness(var(--brightness-hover-always));
    }
    &.sm {
      width: 2rem;
      height: 1.2rem;
      border-radius: 0.6rem;
    }
    &.sm::after {
      width: 0.8rem;
      height: 0.8rem;
    }
    &.md {
      width: 2.4rem;
      height: 1.4rem;
      border-radius: 0.7rem;
    }
    &.md::after {
      width: 1rem;
      height: 1rem;
    }
    &.lg {
      width: 3.3rem;
      height: 1.7rem;
      border-radius: 2rem;
    }
    &.lg::after {
      width: 1.5rem;
      height: 1.5rem;
    }
    &.switch:is(.plain, .outline, .soft)${K} {
      &::after {
        background-color: var(--color-emphasis-500);
      }
      /* Light enough on the dark background */
      &:checked::after {
        background-color: var(--accent-text);
      }
    }
    &.switch.solid${K} {
      background-color: var(--color-emphasis-800);
      &::after {
        background-color: var(--color-emphasis-400);
      }
      &:checked {
        background-color: var(--accent);
      }
      /* Light on the color of the track */
      &:checked::after {
        background-color: var(--color-content-inverse);
      }
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...s},c]=V(e);return i({role:`switch`,...s,class:[`switch`,a,o,r,n,t?.class,s.class],type:`checkbox`},c)}return{Switch:o}}var Ci=(e,t)=>{let{bau:n,css:r}=e,{form:i,label:a}=n.tags,{Switch:o}=Si(e,t);return{GridItem:e=>i({class:r`
          & label {
            display: inline-flex;
            border: 1px dotted var(--color-emphasis-200);
            font-size: smaller;
            align-items: center;
            color: var(--color-content-secondary);
            padding: 0.2rem;
            gap: 0.5rem;
          }
        `},a(`off `,o({...e,id:`my-switch-example-off-${e.color}-${e.variant}`})),a(`on `,o({...e,id:`my-switch-example-on-${e.color}-${e.variant}`,checked:!0})))}},wi={title:`Switch`,package:`switch`,description:`The switch component allows a user to to choose a boolean value.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/switch/switch.js`,importStatement:`import createSwitch from "@grucloud/bau-ui/switch";`,examples:[{title:`Uncontrolled Switch`,description:`A uncontrolled switch.`,code:`import { Context } from "@grucloud/bau-ui/context";
import createSwitch from "@grucloud/bau-ui/switch";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { footer, form, label, article } = bau.tags;

  const { Switch } = createSwitch(context, {
    variant: "outline",
    color: "primary",
  });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const className = css\`
    & label {
      display: flex;
      align-items: center;
      flex-direction: row;
      justify-content: space-between;
      gap: 0.5rem;
    }
    & article {
      display: inline-flex;
      flex-direction: column;
    }
  \`;

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit, class: className },
      article(
        label("My shinny switch", Switch({ name: "my-shinny-switch" })),
        label(
          "Switch with default",
          Switch({ name: "my-switch--default", defaultChecked: "on" })
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{footer:r,form:i,label:a,article:o}=t.tags,{Switch:s}=Si(e,{variant:`outline`,color:`primary`}),{Button:c}=q(e,{variant:`outline`,color:`primary`}),l=n`
    & label {
      display: flex;
      align-items: center;
      flex-direction: row;
      justify-content: space-between;
      gap: 0.5rem;
    }
    & article {
      display: inline-flex;
      flex-direction: column;
    }
  `;return{Example:()=>i({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))},class:l},o(a(`My shinny switch`,s({name:`my-shinny-switch`})),a(`Switch with default`,s({name:`my-switch--default`,defaultChecked:`on`}))),r(c({type:`submit`},`Submit`)))}}},{title:`Controlled Switch`,description:`A controlled switch.`,code:`import { Context } from "@grucloud/bau-ui/context";
import createSwitch from "@grucloud/bau-ui/switch";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { footer, form, label, article } = bau.tags;

  const { Switch } = createSwitch(context, {
    variant: "outline",
    color: "primary",
  });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const className = css\`
    & label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
  \`;

  const Example = () => {
    const switchState = bau.state("on");

    const onchange = (event: any) => {
      switchState.val = event.target.value;
    };

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit, class: className },
      article(
        label(
          "My controlled switch",
          Switch({ name: "my-shinny-switch", onchange, checked: switchState })
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{footer:r,form:i,label:a,article:o}=t.tags,{Switch:s}=Si(e,{variant:`outline`,color:`primary`}),{Button:c}=q(e,{variant:`outline`,color:`primary`}),l=n`
    & label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
  `;return{Example:()=>{let e=t.state(`on`);return i({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))},class:l},o(a(`My controlled switch`,s({name:`my-shinny-switch`,onchange:t=>{e.val=t.target.value},checked:e}))),r(c({type:`submit`},`Submit`)))}}}},{title:`State in URL`,description:`A switch with state in URL`,code:`import { Context } from "@grucloud/bau-ui/context";
import createSwitch from "@grucloud/bau-ui/switch";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css, window } = context;
  const { footer, form, label, article } = bau.tags;

  const switchName = "my-shinny-switch";

  const { Switch } = createSwitch(context, {
    variant: "outline",
    color: "primary",
  });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const className = css\`
    & label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
  \`;

  const Example = () => {
    const search = new URLSearchParams(window.location.search);

    const onchange = (event: any) => {
      const search = new URLSearchParams(window.location.search);
      search.delete(event.target.name);
      search.append(event.target.name, event.target.checked);
      window.history.replaceState(
        "",
        "",
        \`?\${search.toString()}\${window.location.hash}\`
      );
    };

    const onsubmit = (event: any) => {
      event.preventDefault();
      const payload = Object.fromEntries(new FormData(event.currentTarget));
      alert(JSON.stringify(payload));
    };

    return form(
      { onsubmit, class: className },
      article(
        label(
          "My switch",
          Switch({
            name: switchName,
            onchange,
            defaultChecked: search.get(switchName) == "true" ? true : false,
          })
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n,window:r}=e,{footer:i,form:a,label:o,article:s}=t.tags,c=`my-shinny-switch`,{Switch:l}=Si(e,{variant:`outline`,color:`primary`}),{Button:u}=q(e,{variant:`outline`,color:`primary`}),d=n`
    & label {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
  `;return{Example:()=>{let e=new URLSearchParams(r.location.search);return a({onsubmit:e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))},class:d},s(o(`My switch`,l({name:c,onchange:e=>{let t=new URLSearchParams(r.location.search);t.delete(e.target.name),t.append(e.target.name,e.target.checked),r.history.replaceState(``,``,`?${t.toString()}${r.location.hash}`)},defaultChecked:e.get(c)==`true`}))),i(u({type:`submit`},`Submit`)))}}}}],gridItem:Ci},Ti=e=>{let{PageExample:t}=$(e);return{SwitchExamples:()=>t(wi)}},Ei=0;function Di(e,t){let{bau:n,css:r,window:i}=e,{tabDefs:a}=t,{div:o,ul:s,li:c,a:l}=n.tags,u=r`
    display: flex;
    flex-direction: column;
    & > ul {
      display: flex;
      align-items: flex-end;
      justify-content: flex-start;
      align-items: flex-start;
      padding: 0;
      margin: 0;
      border-bottom: 1px solid var(--color-emphasis-100);
      list-style: none;
      & li:not(:last-child) {
        border-right: 1px solid var(--color-emphasis-100);
      }
      & li {
        display: flex;
        flex-direction: column;

        & > a {
          padding: 0.6rem 1rem 0.6rem 1rem;
          color: inherit;
          text-decoration: none;
          /* Inside the li, which hides its overflow */
          &:focus-visible {
            outline: 2px solid var(--color-primary);
            outline-offset: -2px;
          }
        }
        text-align: center;
        color: inherit;
        cursor: pointer;
        font-weight: var(--font-weight-semibold);
        transition: var(--transition-fast) ease-in-out;
        overflow: hidden;
        &:hover {
          color: var(--color-primary-text);
        }
        &::after {
          transition: var(--transition-fast) ease-in-out;
          transform: translateY(100%);
          background: var(--color-primary-light);
          opacity: 1;
          content: "";
          height: 2px;
          width: 100%;
          display: block;
        }
      }
      & .active {
        font-weight: bolder;
        &::after {
          transform: translateY(0%);
        }
      }
      & .disabled {
        cursor: not-allowed;
        font-style: italic;
        pointer-events: none;
        transform: none;
        &:hover {
          border: none;
        }
      }
    }
  `;function d({size:e=t.size??`md`,variant:r=t.variant??`plain`,color:d=t.color??`neutral`,tabsKey:f=`tabs`,...p}={}){let m=n.state(a),h=e=>m.val.find(t=>t.name==e),g=n.state(a[0]),_=`tabs-${++Ei}`,v=`${_}-panel`,y=e=>`${_}-tab-${encodeURIComponent(e)}`,b=()=>{let e=new URLSearchParams(i.location.search).get(f)??a[0].name,t=h(e);t&&e!=g.val.name&&(g.val.exit?.call(),g.val=t,t.enter?.call())};b();let x,S=e=>{let t=new URLSearchParams(i.location.search);return t.delete(f),t.append(f,e),`?${t.toString()}`},C=({name:e,disabled:t})=>{!t&&e!=g.val.name&&i.history.pushState({},``,S(e))},w=o({class:[`tabs`,r,e,d,u,t?.class,p.class],bauMounted:()=>{x=pi(i,b)},bauUnmounted:()=>x?.()},n.loop(m,s({role:`tablist`,onkeydown:e=>{let t=m.val.filter(({disabled:e})=>!e),n=t.findIndex(({name:e})=>e==g.val.name),r=t.length-1,i={ArrowRight:n>=r?0:n+1,ArrowDown:n>=r?0:n+1,ArrowLeft:n<=0?r:n-1,ArrowUp:n<=0?r:n-1,Home:0,End:r}[e.key];if(i==null||!t[i])return;e.preventDefault();let a=t[i];C(a),document.getElementById(y(a.name))?.focus()}}),e=>{let{Header:t,disabled:n,name:r}=e,i=()=>g.val.name==r;return c({role:`presentation`,class:()=>[i()&&`active`,n&&`disabled`]},l({role:`tab`,id:y(r),href:S(r),"aria-controls":v,"aria-selected":()=>String(i()),"aria-disabled":n?`true`:void 0,tabindex:()=>i()?`0`:`-1`,onclick:t=>{let{button:n,metaKey:r,ctrlKey:i,shiftKey:a,altKey:o}=t;n||r||i||a||o||(t.preventDefault(),C(e))}},t(e)))}),o({role:`tabpanel`,id:v,"aria-labelledby":()=>y(g.val.name)},n.bind({deps:[g],render:()=>({Content:e})=>e?e(p):``})));return w.addEventListener(`tab.add`,e=>{let{tab:t}=e.detail;t.enter?.call(),m.val.push(t)},!1),w.addEventListener(`tab.remove`,e=>{let t=m.val.findIndex(t=>t.name==e.detail.tabName);t>0&&(m.val[t].exit?.call(),m.val.splice(t,1))},!1),w}return{Tabs:d}}var Oi=e=>{let{bau:t}=e,{div:n,p:r}=t.tags,{Tabs:i}=Di(e,{tabDefs:[{name:`Tab1`,Header:()=>`TAB 1`,Content:()=>n(r(`My Tab 1 Content`))},{name:`Tab2`,Header:()=>`TAB 2`,Content:()=>n(r(`My tab 2 Content`))}]});return{Example:()=>i({})}},ki=`import tabs, { Tabs } from "@grucloud/bau-ui/tabs";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { div, p } = bau.tags;

  const tabDefs: Tabs = [
    {
      name: "Tab1",
      Header: () => "TAB 1",
      Content: () => div(p("My Tab 1 Content")),
    },
    {
      name: "Tab2",
      Header: () => "TAB 2",
      Content: () => div(p("My tab 2 Content")),
    },
  ];

  const { Tabs } = tabs(context, {
    tabDefs,
  });

  const Example = () => {
    return Tabs({});
  };

  return { Example };
};
`,Ai=e=>{let{bau:t}=e,{div:n,p:r}=t.tags,{Tabs:i}=Di(e,{tabDefs:[{name:`Tab1`,Header:()=>`TAB 1`,Content:()=>n(r(`My Content`)),enter:async()=>console.log(`tab1 enter`),exit:async()=>console.log(`tab1 exit`)},{name:`Tab2`,Header:()=>`TAB 2`,Content:()=>n(r(`My TAB 2 Content`)),enter:async()=>console.log(`tab2 enter`),exit:async()=>console.log(`tab2 exit`)},{name:`Tab Disabled`,disabled:!0,Header:()=>`Tab Disabled`,Content:()=>n(r(`My Content Disabled`))}],variant:`plain`,color:`neutral`});return{Example:()=>i({tabsKey:`my-tab`})}},ji=`import tabs from "@grucloud/bau-ui/tabs";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { div, p } = bau.tags;
  const tabDefs = [
    {
      name: "Tab1",
      Header: () => "TAB 1",
      Content: () => div(p("My Content")),
      enter: async () => console.log("tab1 enter"),
      exit: async () => console.log("tab1 exit"),
    },
    {
      name: "Tab2",
      Header: () => "TAB 2",
      Content: () => div(p("My TAB 2 Content")),
      enter: async () => console.log("tab2 enter"),
      exit: async () => console.log("tab2 exit"),
    },
    {
      name: "Tab Disabled",
      disabled: true,
      Header: () => "Tab Disabled",

      Content: () => div(p("My Content Disabled")),
    },
  ];

  const { Tabs } = tabs(context, { tabDefs, variant: "plain", color: "neutral" });

  const Example = () => {
    return Tabs({ tabsKey: "my-tab" });
  };

  return { Example };
};
`,Mi=e=>{let{bau:t}=e,{div:n,p:r}=t.tags;return[{name:`Tab1`,Header:()=>`TAB`,Content:()=>n(r(`My Tab 1 Content`))},{name:`Tab2`,Header:()=>`TAB 2`,Content:()=>n(r(`My tab 2 Content`))}]},Ni={title:`Tabs`,package:`tabs`,description:`The tabs component displays multiple content and a header for navigation.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/tabs/tabs.js`,importStatement:`import tabs from "@grucloud/bau-ui/tabs";`,examples:[{title:`Default`,description:`A simple tabs.`,code:ki,createComponent:Oi},{title:`Extended Tabs`,description:`An extended tabs.`,code:ji,createComponent:Ai},{title:`Bottom Header Tabs`,description:`Tabs where the header is at the bottom of the content.`,code:`import tabs from "@grucloud/bau-ui/tabs";
import { Context } from "@grucloud/bau-ui/context";
import createTabDefs from "./tabs-definitions";

export default (context: Context) => {
  const { css } = context;

  const { Tabs } = tabs(context, {
    tabDefs: createTabDefs(context),
    class: css\`
      flex-direction: column-reverse;
    \`,
  });

  const Example = () => {
    return Tabs({});
  };

  return { Example };
};
`,createComponent:e=>{let{css:t}=e,{Tabs:n}=Di(e,{tabDefs:Mi(e),class:t`
      flex-direction: column-reverse;
    `});return{Example:()=>n({})}}},{title:`Centered Header Tabs`,description:`Tabs where the headers are centered.`,code:`import tabs from "@grucloud/bau-ui/tabs";
import { Context } from "@grucloud/bau-ui/context";

import createTabDefs from "./tabs-definitions";

export default (context: Context) => {
  const { css } = context;

  const tabDefs = createTabDefs(context);

  const { Tabs } = tabs(context, {
    tabDefs,
    class: css\`
      & ul {
        justify-content: center;
      }
    \`,
  });

  const Example = () => {
    return Tabs({});
  };

  return { Example };
};
`,createComponent:e=>{let{css:t}=e,{Tabs:n}=Di(e,{tabDefs:Mi(e),class:t`
      & ul {
        justify-content: center;
      }
    `});return{Example:()=>n({})}}}]},Pi=e=>{let{PageExample:t}=$(e);return{TabsExamples:()=>t(Ni)}};function Fi(e,t){let{bau:n,css:r,createGlobalStyles:i}=e,{div:a}=n.tags;i`
  :root {
    --table-cell-padding: 0.75rem;
    --table-background: transparent;
    --table-stripe-background: rgba(0, 0, 0, 0.03);
    --table-border-width: 1px;
    --table-border-color: var(--color-emphasis-300);
    --table-head-background: inherit;
    --table-head-color: var(--font-color-secondary);
    --table-cell-color: inherit;
  }

  table {
    border-collapse: collapse;
    display: table;

    & thead, tr  {
      border-bottom: var(--table-border-width) solid var(--table-border-color);
    }

    & tr {
      background-color: var(--table-background);
    }
    & tr:last-child {
      border-bottom: none
    }
    
    & td, th {
      padding: var(--table-cell-padding);
    }

    & th {
      background-color: var(--table-head-background);
      color: var(--table-head-color);
      font-weight: var(--font-weight-semibold);
      text-overflow: ellipsis;
      white-space: nowrap;
      overflow: hidden;

    }

    & td {
      color: var(--table-cell-color);
      font-size: 0.875rem;
    }
  }
`;let o=r`
    display: inline-block;
    border: 1px solid var(--color-emphasis-50);
    width: fit-content;
  `;function s(...e){let[n,r]=V(e);return a({...n,class:[`table-container`,o,t?.class,n?.class]},r)}return{TableContainer:s}}var Ii=e=>{let{bau:t,css:n}=e,{section:r,th:i,td:a,tr:o,table:s,thead:c,tbody:l,caption:u}=t.tags;function d(e,t,n,r,i){return{name:e,calories:t,fat:n,carbs:r,protein:i}}let f=[d(`Frozen yoghurt`,159,6,24,4),d(`Ice cream sandwich`,237,9,37,4.3),d(`Eclair`,262,16,24,6),d(`Cupcake`,305,3.7,67,4.3),d(`Gingerbread`,356,16,49,3.9)],p=({name:e,calories:t})=>o(a(e),a({class:n`
            text-align: right;
          `},t)),m=()=>c(o(i({class:n`
              text-align: left;
            `,title:`Product Name`},`Product Name`),i({class:n`
              text-align: right;
            `,title:`Calories`},`Calories`))),{TableContainer:h}=Fi(e,{class:n`
      max-width: 650px;
    `});return{Example:()=>r(h(s(u(`Basic Table`),m(),l(f.map(p)))))}},Li=`import tableContainer from "@grucloud/bau-ui/tableContainer";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, th, td, tr, table, thead, tbody, caption } = bau.tags;

  // @ts-ignore
  function createData(name, calories, fat, carbs, protein) {
    return { name, calories, fat, carbs, protein };
  }

  const rows: any = [
    createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
    createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
    createData("Eclair", 262, 16.0, 24, 6.0),
    createData("Cupcake", 305, 3.7, 67, 4.3),
    createData("Gingerbread", 356, 16.0, 49, 3.9),
  ];

  const Row = ({ name, calories }: any) =>
    tr(
      td(name),
      td(
        {
          class: css\`
            text-align: right;
          \`,
        },
        calories
      )
    );

  const TableHeader = () =>
    thead(
      tr(
        th(
          {
            class: css\`
              text-align: left;
            \`,
            title: "Product Name",
          },
          "Product Name"
        ),
        th(
          {
            class: css\`
              text-align: right;
            \`,
            title: "Calories",
          },
          "Calories"
        )
      )
    );

  const { TableContainer: TableSimple } = tableContainer(context, {
    class: css\`
      max-width: 650px;
    \`,
  });

  const Example = () => {
    return section(
      TableSimple(
        table(caption("Basic Table"), TableHeader(), tbody(rows.map(Row)))
      )
    );
  };

  return { Example };
};
`;function Ri(e,t,n,r,i){return{name:e,calories:t,fat:n,carbs:r,protein:i}}var zi=[Ri(`Frozen yoghurt`,159,6,24,4),Ri(`Ice cream sandwich`,237,9,37,4.3),Ri(`Eclair`,262,16,24,6),Ri(`Cupcake`,305,3.7,67,4.3),Ri(`Gingerbread`,356,16,49,3.9)],Bi=e=>{let{bau:t,css:n}=e,{section:r,th:i,td:a,tr:o,table:s,thead:c,tbody:l,caption:u}=t.tags,d=({name:e,calories:t})=>o(a(e),a({class:n`
            text-align: right;
          `},t)),f=()=>c(o(i({class:n`
              text-align: left;
            `,title:`Product Name`},`Product Name`),i({class:n`
              text-align: right;
            `,title:`Calories`},`Calories`))),{TableContainer:p}=Fi(e,{class:n`
      & td,
      th {
        padding: 0.4rem;
      }
    `});return{Example:()=>r(p(s(u(`Table Dense`),f(),l(zi.map(d)))))}},Vi=`import tableContainer from "@grucloud/bau-ui/tableContainer";
import { Context } from "@grucloud/bau-ui/context";

// @ts-ignore
function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows: any = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
  createData("Cupcake", 305, 3.7, 67, 4.3),
  createData("Gingerbread", 356, 16.0, 49, 3.9),
];

export default (context: Context) => {
  const { bau, css } = context;
  const { section, th, td, tr, table, thead, tbody, caption } = bau.tags;

  const Row = ({ name, calories }: any) =>
    tr(
      td(name),
      td(
        {
          class: css\`
            text-align: right;
          \`,
        },
        calories
      )
    );

  const TableHeader = () =>
    thead(
      tr(
        th(
          {
            class: css\`
              text-align: left;
            \`,
            title: "Product Name",
          },
          "Product Name"
        ),
        th(
          {
            class: css\`
              text-align: right;
            \`,
            title: "Calories",
          },
          "Calories"
        )
      )
    );

  const { TableContainer: TableDense } = tableContainer(context, {
    class: css\`
      & td,
      th {
        padding: 0.4rem;
      }
    \`,
  });

  const Example = () => {
    return section(
      TableDense(
        table(caption("Table Dense"), TableHeader(), tbody(rows.map(Row)))
      )
    );
  };

  return { Example };
};
`;function Hi(e,t,n,r,i){return{name:e,calories:t,fat:n,carbs:r,protein:i}}var Ui=[Hi(`Frozen yoghurt`,159,6,24,4),Hi(`Ice cream sandwich`,237,9,37,4.3),Hi(`Eclair`,262,16,24,6),Hi(`Cupcake`,305,3.7,67,4.3),Hi(`Gingerbread`,356,16,49,3.9)],Wi={title:`Table`,package:`table`,description:`The table container component styles an HTML table.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/table/table.js`,importStatement:`import tableContainer from "@grucloud/bau-ui/tableContainer";`,examples:[{title:`Default`,description:`A simple table.`,code:Li,createComponent:Ii},{title:`Dense`,description:`A dense table.`,code:Vi,createComponent:Bi},{title:`Zebra`,description:`A zebra table.`,code:`import tableContainer from "@grucloud/bau-ui/tableContainer";
import { Context } from "@grucloud/bau-ui/context";

// @ts-ignore
function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows: any = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3),
  createData("Eclair", 262, 16.0, 24, 6.0),
  createData("Cupcake", 305, 3.7, 67, 4.3),
  createData("Gingerbread", 356, 16.0, 49, 3.9),
];

export default (context: Context) => {
  const { bau, css } = context;
  const { section, th, td, tr, table, thead, tbody, caption } = bau.tags;

  const Row = ({ name, calories }: any) =>
    tr(
      td(name),
      td(
        {
          class: css\`
            text-align: right;
          \`,
        },
        calories
      )
    );

  const TableHeader = () =>
    thead(
      tr(
        th(
          {
            class: css\`
              text-align: left;
            \`,
            title: "Product Name",
          },
          "Product Name"
        ),
        th(
          {
            class: css\`
              text-align: right;
            \`,
            title: "Calories",
          },
          "Calories"
        )
      )
    );

  const { TableContainer: TableZebra } = tableContainer(context, {
    class: css\`
      & thead,
      tr:nth-child(2n) {
        background-color: var(--table-stripe-background);
      }
    \`,
  });

  const Example = () => {
    return section(
      TableZebra(
        table(caption("Table Zebra"), TableHeader(), tbody(rows.map(Row)))
      )
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,th:i,td:a,tr:o,table:s,thead:c,tbody:l,caption:u}=t.tags,d=({name:e,calories:t})=>o(a(e),a({class:n`
            text-align: right;
          `},t)),f=()=>c(o(i({class:n`
              text-align: left;
            `,title:`Product Name`},`Product Name`),i({class:n`
              text-align: right;
            `,title:`Calories`},`Calories`))),{TableContainer:p}=Fi(e,{class:n`
      & thead,
      tr:nth-child(2n) {
        background-color: var(--table-stripe-background);
      }
    `});return{Example:()=>r(p(s(u(`Table Zebra`),f(),l(Ui.map(d)))))}}}]},Gi=e=>{let{PageExample:t}=$(e);return{TableExamples:()=>t(Wi)}},Ki={title:`TableOfContent`,package:`tableOfContent`,description:`The tableOfContent component displays a table of content`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/tableOfContent/tableOfContent.js`,importStatement:`import tableOfContent from "@grucloud/bau-ui/tableOfContent";`,examples:[{title:`Simple TableOfContent`,description:`A simple tableOfContent.`,code:`import tableOfContent from "@grucloud/bau-ui/tableOfContent";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { h1, h2, h3, section, article } = bau.tags;
  const { TableOfContent } = tableOfContent(context);

  const contentEl = article(
    {
      id: "content",
      class: css\`
        grid-area: content;
      \`,
    },
    h1({ id: "h1" }, "h1"),
    h2({ id: "h2-1" }, "h2 1"),
    h3({ id: "h3-1-1" }, "h3 1 1"),
    h3({ id: "h3-1-2" }, "h3 1 2"),
    h2({ id: "h2-2" }, "h2 2"),
    h3({ id: "h3-2-1" }, "h3 2 1")
  );

  const Example = () => {
    return section(
      {
        class: css\`
          display: grid;
          grid-template-columns: 1fr auto;
          grid-template-rows: 1fr;
          grid-template-areas: "content toc";
        \`,
      },
      contentEl,
      TableOfContent({ contentEl })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{h1:r,h2:i,h3:a,section:o,article:s}=t.tags,{TableOfContent:c}=Le(e),l=s({id:`content`,class:n`
        grid-area: content;
      `},r({id:`h1`},`h1`),i({id:`h2-1`},`h2 1`),a({id:`h3-1-1`},`h3 1 1`),a({id:`h3-1-2`},`h3 1 2`),i({id:`h2-2`},`h2 2`),a({id:`h3-2-1`},`h3 2 1`));return{Example:()=>o({class:n`
          display: grid;
          grid-template-columns: 1fr auto;
          grid-template-rows: 1fr;
          grid-template-areas: "content toc";
        `},l,c({contentEl:l}))}}}]},qi=e=>{let{PageExample:t}=$(e);return{TableOfContentExamples:()=>t(Ki)}};function Ji(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,{ButtonGroup:a}=Nt(e),{Button:o}=q(e),{Spinner:s}=ht(e),c=r`
    display: flex;
    align-items: center;
    justify-content: flex-end;
    border-top: var(--table-border-width) solid var(--table-border-color);
    gap: 0.5rem;
    padding: 0.4rem 0.2rem;
    & .pages-numbers {
      font-size: smaller;
    }
    &.disabled {
      pointer-events: none;
    }
  `,l=({count:e,totalCount:t,page:n,rowsPerPage:r})=>i({class:`pages-numbers`},(n-1)*r+ +(e>0),`-`,t>0?[Math.min(n*r,t),` of `,t]:n*r),u=e=>e<=1,d=(e,t,n)=>e>=Math.ceil(t/n);function f({size:e=t.size??`md`,variant:n=t.variant??`outline`,color:r=t.color??`neutral`,count:f=0,totalCount:p=0,page:m=1,rowsPerPage:h=50,onPageChange:g,isLoading:_=!1,disableFirst:v=()=>u(m),disablePrevious:y=()=>u(m),disableNext:b=()=>d(m,p,h),disableLast:x=()=>d(m,p,h),...S}){let C=Math.max(0,Math.ceil(p/h)),w=[[`First`,`⟪`,1,v()],[`Previous`,`⟨`,m-1,y()],[`Next`,`⟩`,m+1,b()],[`Last`,`⟫`,C,x()]];return i({...S,class:[`table-pagination`,c,_&&`disabled`,t?.class,S?.class]},s({class:`spinner`,visibility:_,size:`md`}),l({count:f,totalCount:p,page:m,rowsPerPage:h}),a({variant:n,color:r},w.map(([e,t,i,a])=>o({"aria-label":e,title:e,onclick:g({page:i}),disabled:a,variant:n,color:r},t))))}return{TablePagination:f}}var Yi=(e=1e3)=>Array(e).fill(``).map(()=>({name:`my name`,email:`myemail@mail.com`})),Xi={title:`Table Pagination`,package:`tablePagination`,description:`The table pagination component shows the range of the rows displayed and the buttons going to the first, previous, next and last page.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/tablePagination/tablePagination.js`,importStatement:`import tablePagination from "@grucloud/bau-ui/tablePagination";`,examples:[{title:`Simple`,description:`The rows in memory, a page shown at a time.`,code:`import tableContainer from "@grucloud/bau-ui/tableContainer";
import tablePagination, {
  type onPageChange,
} from "@grucloud/bau-ui/tablePagination";

import { Context } from "@grucloud/bau-ui/context";

const createRows = (maxItem = 1000) =>
  new Array(maxItem).fill("").map(() => ({
    name: "my name",
    email: "myemail@mail.com",
  }));

export default (context: Context) => {
  const { bau, css } = context;
  const { th, td, tr, table, thead, tbody } = bau.tags;

  const rows: any = createRows(45);

  const Row = ({ name, email }: any) => tr(td(name), td(email));

  const TableHeader = () =>
    thead(
      th(
        {
          class: css\`
            text-align: left;
          \`,
        },
        "Name"
      ),
      th(
        {
          class: css\`
            text-align: left;
          \`,
        },
        "Email"
      )
    );

  const { TablePagination } = tablePagination(context);
  const { TableContainer: Table } = tableContainer(context, {
    class: css\`
      max-width: 650px;
    \`,
  });

  const Example = () => {
    const rowsState = bau.state(rows);

    const paginationState = bau.state({
      count: rows.length,
      totalCount: rows.length,
      page: 1,
      rowsPerPage: 10,
    });

    const rowsVisibleState = bau.derive(() =>
      rowsState.val.slice(
        paginationState.val.page * paginationState.val.rowsPerPage,
        (paginationState.val.page + 1) * paginationState.val.rowsPerPage
      )
    );

    const onPageChange: onPageChange =
      ({ page }) =>
      (_event) => {
        paginationState.val.page = page;
      };
    return Table(
      table(TableHeader(), () => tbody(rowsVisibleState.val.map(Row))),
      () =>
        TablePagination({
          ...paginationState.val,
          onPageChange,
        })
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{th:r,td:i,tr:a,table:o,thead:s,tbody:c}=t.tags,l=Yi(45),u=({name:e,email:t})=>a(i(e),i(t)),d=()=>s(r({class:n`
            text-align: left;
          `},`Name`),r({class:n`
            text-align: left;
          `},`Email`)),{TablePagination:f}=Ji(e),{TableContainer:p}=Fi(e,{class:n`
      max-width: 650px;
    `});return{Example:()=>{let e=t.state(l),n=t.state({count:l.length,totalCount:l.length,page:1,rowsPerPage:10}),r=t.derive(()=>e.val.slice(n.val.page*n.val.rowsPerPage,(n.val.page+1)*n.val.rowsPerPage)),i=({page:e})=>t=>{n.val.page=e};return p(o(d(),()=>c(r.val.map(u))),()=>f({...n.val,onPageChange:i}))}}}},{title:`Asynchronous`,description:`The rows of each page fetched when the page changes, a spinner while they load.`,code:`import tableContainer from "@grucloud/bau-ui/tableContainer";
import tablePagination, {
  type onPageChange,
} from "@grucloud/bau-ui/tablePagination";

import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { th, td, tr, table, thead, tbody, div } = bau.tags;

  const isLoading = bau.state(false);
  const rowsState = bau.state([]);
  const errorState = bau.state("");
  const countState = bau.derive(() => rowsState.val.length);
  const pageState = bau.state(1);
  const rowsPerPageState = bau.state(10);

  const rowsVisibleState = bau.derive(() => {
    //console.log("rowsVisibleState", rowsState.val);
    return rowsState.val;
  });

  const buildUrl = (paramsObj: any) => {
    const searchParams = new URLSearchParams(paramsObj);
    return \`https://api.github.com/orgs/aws/repos?\${searchParams.toString()}\`;
  };

  const onPageChange: onPageChange =
    ({ page }) =>
    (_event) => {
      pageState.val = page;
      fetchJSON(buildUrl({ page, per_page: rowsPerPageState.val }));
    };

  fetchJSON(buildUrl({ page: 1, per_page: rowsPerPageState.val }));

  async function fetchJSON(request: any) {
    try {
      isLoading.val = true;
      const response = await fetch(request, {});
      if (response.ok) {
        const jsonData = await response.json();
        // console.log("fetchJSON", jsonData);
        rowsState.val = jsonData;
        return;
      }
      throw response;
    } catch (error: any) {
      errorState.val = error.message;
    } finally {
      isLoading.val = false;
    }
  }

  const Row = ({ name, description, stargazers_count }: any) =>
    tr(
      td(name),
      td(description),
      td(
        {
          class: css\`
            text-align: right;
          \`,
        },
        stargazers_count
      )
    );

  const TableHeader = () =>
    thead(
      th(
        {
          class: css\`
            text-align: left;
          \`,
        },
        "Name"
      ),
      th(
        {
          class: css\`
            text-align: left;
          \`,
        },
        "Description"
      ),
      th(
        {
          class: css\`
            text-align: right;
          \`,
        },
        "Stars"
      )
    );

  const { TablePagination } = tablePagination(context);
  const { TableContainer: Table } = tableContainer(context, {
    class: css\`
      min-width: 650px;
    \`,
  });

  const ErrorMessage = ({ message }: any) => div(message);

  const Example = () =>
    Table(
      () =>
        TablePagination({
          rowsPerPage: rowsPerPageState.val,
          page: pageState.val,
          count: countState.val,
          totalCount: -1,
          isLoading: isLoading.val,
          onPageChange,
          disableNext: () => false,
        }),
      table(
        TableHeader(),
        () => errorState.val && ErrorMessage({ message: errorState.val }),
        () => tbody(rowsVisibleState.val.map(Row))
      )
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{th:r,td:i,tr:a,table:o,thead:s,tbody:c,div:l}=t.tags,u=t.state(!1),d=t.state([]),f=t.state(``),p=t.derive(()=>d.val.length),m=t.state(1),h=t.state(10),g=t.derive(()=>d.val),_=e=>`https://api.github.com/orgs/aws/repos?${new URLSearchParams(e).toString()}`,v=({page:e})=>t=>{m.val=e,y(_({page:e,per_page:h.val}))};y(_({page:1,per_page:h.val}));async function y(e){try{u.val=!0;let t=await fetch(e,{});if(t.ok){let e=await t.json();d.val=e;return}throw t}catch(e){f.val=e.message}finally{u.val=!1}}let b=({name:e,description:t,stargazers_count:r})=>a(i(e),i(t),i({class:n`
            text-align: right;
          `},r)),x=()=>s(r({class:n`
            text-align: left;
          `},`Name`),r({class:n`
            text-align: left;
          `},`Description`),r({class:n`
            text-align: right;
          `},`Stars`)),{TablePagination:S}=Ji(e),{TableContainer:C}=Fi(e,{class:n`
      min-width: 650px;
    `}),w=({message:e})=>l(e);return{Example:()=>C(()=>S({rowsPerPage:h.val,page:m.val,count:p.val,totalCount:-1,isLoading:u.val,onPageChange:v,disableNext:()=>!1}),o(x(),()=>f.val&&w({message:f.val}),()=>c(g.val.map(b))))}}}]},Zi=e=>{let{PageExample:t}=$(e);return{TablePaginationExamples:()=>t(Xi)}};function Qi(e,t={}){let{bau:n,css:r}=e,{textarea:i,div:a}=n.tags;function o({size:e=t.size??`md`,color:n=t.color??`primary`,variant:o=t.variant??`outline`,...s}={}){let c=r`
      display: inline-grid;
      &::after,
      textarea {
        grid-area: 1 / 1;
        font: inherit;
        padding: 0.25em;
      }
      &::after {
        content: attr(data-value) " ";
        visibility: hidden;
        white-space: pre-wrap;
      }
    `,{value:l,defaultValue:u,oninput:d}=s;return a({class:[`textarea-autosize`,c],"data-value":()=>(l&&typeof l==`object`?l.val:l)??u??``},i({...s,oninput:e=>{e.target.parentNode.dataset.value=e.target.value,d?.(e)}}))}return{TextareaAutosize:o}}var $i={title:`TextareaAutosize`,package:`textareaAutosize`,description:`The textareaAutosize component displays an html textarea with automatic sizing.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/textareaAutosize/textareaAutosize.js`,importStatement:`import textareaAutosize from "@grucloud/bau-ui/textareaAutosize";`,examples:[{title:`Uncontrolled`,description:`A simple uncontrolled textareaAutosize.`,code:`import { Context } from "@grucloud/bau-ui/context";
import textareaAutosize from "@grucloud/bau-ui/textareaAutosize";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { form, label, span, footer, p } = bau.tags;

  const { TextareaAutosize } = textareaAutosize(context);
  const { Button } = button(context);

  const onsubmit = (event: any) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.target));
    alert(payload.message);
  };

  const className = css\`
    display: flex;
    .textarea-autosize {
      width: 100%;
    }
  \`;

  const Example = () => {
    return form(
      { onsubmit, class: className },
      label(
        span("Your Message:"),
        p(
          TextareaAutosize({
            name: "message",
            placeholder: "Enter your message",
            rows: 3,
          })
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{form:r,label:i,span:a,footer:o,p:s}=t.tags,{TextareaAutosize:c}=Qi(e),{Button:l}=q(e),u=e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.target));alert(t.message)},d=n`
    display: flex;
    .textarea-autosize {
      width: 100%;
    }
  `;return{Example:()=>r({onsubmit:u,class:d},i(a(`Your Message:`),s(c({name:`message`,placeholder:`Enter your message`,rows:3}))),o(l({type:`submit`},`Submit`)))}}},{title:`Controlled`,description:`A simple controlled textareaAutosize.`,code:`import { Context } from "@grucloud/bau-ui/context";
import textareaAutosize from "@grucloud/bau-ui/textareaAutosize";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css } = context;
  const { form, label, span, footer, p } = bau.tags;

  const { TextareaAutosize } = textareaAutosize(context);
  const { Button } = button(context);

  const messageState = bau.state("");

  const onsubmit = (event: any) => {
    event.preventDefault();
    alert(messageState.val);
  };

  const className = css\`
    display: flex;
    .textarea-autosize {
      min-width: 370px;
    }
  \`;

  const Example = () => {
    return form(
      { onsubmit, class: className },
      label(
        span("Your Message:"),
        p(
          TextareaAutosize({
            name: "message",
            placeholder: "Enter your message",
            rows: 2,
            value: messageState,
            onchange: (event: any) => (messageState.val = event.target.value),
          })
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{form:r,label:i,span:a,footer:o,p:s}=t.tags,{TextareaAutosize:c}=Qi(e),{Button:l}=q(e),u=t.state(``),d=e=>{e.preventDefault(),alert(u.val)},f=n`
    display: flex;
    .textarea-autosize {
      min-width: 370px;
    }
  `;return{Example:()=>r({onsubmit:d,class:f},i(a(`Your Message:`),s(c({name:`message`,placeholder:`Enter your message`,rows:2,value:u,onchange:e=>u.val=e.target.value}))),o(l({type:`submit`},`Submit`)))}}}]},ea=e=>{let{PageExample:t}=$(e);return{TextareaAutosizeExamples:()=>t($i)}},ta=20,na=4,ra=e=>{let t=e===``?[]:e.split(/\r\n|\n|\r/);t.at(-1)===``&&t.pop();let n=0;for(let e of t){let t=e.length;if(!(t<=n)){for(let n=e.indexOf(`	`);n>=0;n=e.indexOf(`	`,n+1))t+=3;n=t}}return{lines:t,columns:n}};function ia(e,t={}){let{bau:n,css:r}=e,{div:i,header:a,span:o}=n.tags,{VirtualList:s,scrollToIndex:c}=on(e),{CopyButton:l}=nn(e,{size:`sm`}),u=r`
    display: flex;
    flex-direction: column;
    min-height: 0;
    height: 20rem;
    border-radius: var(--global-radius);
    &.outline {
      border: 1px solid var(--color-border-subtle);
    }
    /* A dark background: the light text, not the gray */
    &.solid :is(.count, .number) {
      color: inherit;
    }
    & > header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.25rem 0.5rem;
      border-bottom: 1px solid var(--color-border-subtle);
      font-size: 0.85rem;
      & .count {
        margin-left: auto;
        color: var(--color-content-secondary);
        font-variant-numeric: tabular-nums;
      }
    }
    & > .virtualList {
      height: auto;
      flex-grow: 1;
      min-height: 0;
      overflow-x: auto;
      border-radius: 0;
      font-family: var(--font-family-monospace, monospace);
      font-size: 0.8rem;
      tab-size: ${na};
      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
      }
    }
    /* As wide as the longest line: scrolled sideways */
    & > .virtualList > ul {
      overflow: visible clip;
      width: max(100%, calc((var(--digits) + var(--columns)) * 1ch + 2.5rem));
    }
    & > .virtualList > ul > li {
      align-items: flex-start;
      line-height: ${ta}px;
      &:hover {
        background-color: var(--color-emphasis-100);
      }
      &:has(.revealed) {
        background-color: var(--color-emphasis-200);
      }
    }
    & .line {
      display: flex;
      width: 100%;
      white-space: pre;
    }
    /* Not read, not copied with the text */
    & .number {
      flex-shrink: 0;
      box-sizing: content-box;
      width: calc(var(--digits) * 1ch);
      padding: 0 1rem 0 0.5rem;
      text-align: right;
      color: var(--color-content-secondary);
      user-select: none;
    }
    &.wrap .line {
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }
    &.wrap > .virtualList > ul {
      width: 100%;
    }
  `,d=n.state(null),f=({line:e,smooth:t=!1})=>(d.val=e,c({index:e-1,align:.5,smooth:t}));function p({size:e=t.size??`md`,variant:r=t.variant??`outline`,color:c=t.color??`neutral`,text:f,title:p,wrap:m=!1,...h}){let{lines:g,columns:_}=ra(f),v=n.state(g);d.val=null;let y=g.length,b=(e,t)=>i({class:()=>[`line`,d.val===t+1&&`revealed`]},o({class:`number`,"aria-hidden":`true`},t+1),o(e));return i({...h,class:[`textViewer`,u,c,r,e,m&&`wrap`,t.class,h.class],style:[`--digits: ${String(y).length}; --columns: ${_}`,h.style].filter(Boolean).join(`; `)},a(p&&o(p),o({class:`count`},`${y.toLocaleString()} ${y==1?`line`:`lines`}`),l({text:f,label:`Copy all`})),s({items:v,Item:b,role:`region`,"aria-label":p??`Text`,...m?{estimatedItemHeight:ta}:{itemHeight:ta}}))}return{TextViewer:p,revealLine:f}}var aa={title:`Text Viewer`,package:`textViewer`,description:`The text viewer shows a large text, a file or a log, its lines numbered. Only the lines in view are in the page. Copy all copies the whole text.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/textViewer/textViewer.js`,importStatement:`import textViewer from "@grucloud/bau-ui/textViewer";`,examples:[{title:`Large log`,description:`100,000 lines, scrolled sideways when long. The factory returns the viewer and its control: revealLine scrolls to a line and highlights it.`,code:`import textViewer from "@grucloud/bau-ui/textViewer";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, form, label, input, button } = bau.tags;

  const { TextViewer, revealLine } = textViewer(context);

  const className = css\`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    & form {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 0.5rem;
    }
    & input {
      width: 7rem;
    }
  \`;

  // A log of 100,000 lines: only those in view are in the page
  const levels = ["INFO", "INFO", "INFO", "DEBUG", "WARN", "ERROR"];
  const text = Array.from(
    { length: 100_000 },
    (_, i) =>
      \`2026-12-05T10:\${String(Math.floor(i / 6000) % 60).padStart(
        2,
        "0"
      )}:\${String(Math.floor(i / 100) % 60).padStart(2, "0")}.\${String(
        i % 1000
      ).padStart(3, "0")}Z \${levels[i % levels.length].padEnd(
        5
      )} GET /api/items/\${i} \${200 + (i % 7 == 0 ? 304 - 200 : 0)} \${
        (i * 37) % 900
      }ms\`
  ).join("\\n");

  const onsubmit = (event: SubmitEvent) => {
    event.preventDefault();
    const { line } = (event.currentTarget as HTMLFormElement).elements as any;
    revealLine({ line: Number(line.value), smooth: true });
  };

  const Example = () =>
    section(
      { class: className },
      form(
        { onsubmit },
        label({ for: "text-viewer-line" }, "Line"),
        input({
          id: "text-viewer-line",
          name: "line",
          type: "number",
          min: 1,
          max: 100_000,
          value: 50_000,
          required: true,
        }),
        button({ type: "submit" }, "Go")
      ),
      TextViewer({ text, title: "server.log", style: "height: 24rem" })
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,form:i,label:a,input:o,button:s}=t.tags,{TextViewer:c,revealLine:l}=ia(e),u=n`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    & form {
      display: flex;
      flex-direction: row;
      align-items: center;
      gap: 0.5rem;
    }
    & input {
      width: 7rem;
    }
  `,d=[`INFO`,`INFO`,`INFO`,`DEBUG`,`WARN`,`ERROR`],f=Array.from({length:1e5},(e,t)=>`2026-12-05T10:${String(Math.floor(t/6e3)%60).padStart(2,`0`)}:${String(Math.floor(t/100)%60).padStart(2,`0`)}.${String(t%1e3).padStart(3,`0`)}Z ${d[t%d.length].padEnd(5)} GET /api/items/${t} ${200+(t%7==0?104:0)} ${t*37%900}ms`).join(`
`),p=e=>{e.preventDefault();let{line:t}=e.currentTarget.elements;l({line:Number(t.value),smooth:!0})};return{Example:()=>r({class:u},i({onsubmit:p},a({for:`text-viewer-line`},`Line`),o({id:`text-viewer-line`,name:`line`,type:`number`,min:1,max:1e5,value:5e4,required:!0}),s({type:`submit`},`Go`)),c({text:f,title:`server.log`,style:`height: 24rem`}))}}},{title:`Wrapped lines`,description:`Long lines wrapped, each line as tall as its text.`,code:`import textViewer from "@grucloud/bau-ui/textViewer";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { TextViewer } = textViewer(context);

  const paragraph =
    "Bau renders on the next animation frame: a state changed several times in a row updates the page once. A reactive function reads the states it depends on, and runs again when one of them changes.";
  const text = Array.from({ length: 500 }, (_, i) =>
    i % 3 == 2 ? "" : \`\${i + 1}. \${paragraph}\`
  ).join("\\n");

  const Example = () =>
    section(
      // Long lines wrapped: their heights measured once shown
      TextViewer({
        text,
        title: "notes.md",
        wrap: true,
        style: "height: 20rem",
      })
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{TextViewer:r}=ia(e),i=Array.from({length:500},(e,t)=>t%3==2?``:`${t+1}. Bau renders on the next animation frame: a state changed several times in a row updates the page once. A reactive function reads the states it depends on, and runs again when one of them changes.`).join(`
`);return{Example:()=>n(r({text:i,title:`notes.md`,wrap:!0,style:`height: 20rem`}))}}}]},oa=e=>{let{PageExample:t}=$(e);return{TextViewerExamples:()=>t(aa)}};function sa(e,t={}){let{bau:n,css:r,createGlobalStyles:i}=e,{button:a}=n.tags;i`
    :root {
      --toggle-background-color: rgba(0, 0, 0, 0.3);
    }
    html[data-theme="dark"] {
      --toggle-background-color: rgba(255, 255, 255, 0.4)
    }
  `;let o=r`
    color: inherit;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: transparent;
    min-width: 2rem;
    min-height: 2rem;
    border: none;
    border-radius: var(--global-radius);
    font-weight: var(--font-weight-semibold);
    text-align: center;
    text-decoration: none;
    overflow: hidden;
    box-sizing: border-box;
    user-select: none;
    transition: all var(--transition-slow);
    box-sizing: border-box;
    cursor: pointer;
    &[selected="true"],
    &[aria-pressed="true"] {
      background-color: var(--toggle-background-color);
      box-shadow: var(--shadow-lg);
    }
    &[selected="true"].solid,
    &[aria-pressed="true"].solid {
      filter: brightness(80%) !important;
    }
    &.outline,
    &.solid {
      box-shadow: var(--shadow-sm);
    }
    &.outline:hover,
    &.solid:hover {
      box-shadow: var(--shadow-lg);
    }
    &:hover:not([aria-pressed="true"]) {
      filter: brightness(var(--brightness-hover)) !important;
    }
    &:hover.solid:not([aria-pressed="true"]) {
      filter: brightness(var(--brightness-hover-always)) !important;
    }
    &.sm {
      padding: 0.3rem;
    }
    &.md {
      padding: 0.2rem 0.8rem;
    }
    &.lg {
      padding: 0.2rem 2rem;
    }
  `;function s(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:i=t.color??`neutral`,onclick:s,selected:c,"aria-pressed":l=c??`false`,...u},d]=V(e);return a({type:`button`,...u,selected:c,"aria-pressed":l,onclick:e=>{let t=e.currentTarget;c===void 0&&t.setAttribute(`aria-pressed`,t.getAttribute(`aria-pressed`)==`true`?`false`:`true`),s&&s(e)},class:[`toggle`,n,i,r,o,t?.class,u?.class]},d)}return{Toggle:s}}var ca=(e,t)=>{let{bau:n}=e,{Toggle:r}=sa(e,t);return{GridItem:e=>{let t=n.state(!1);return r({...e,selected:t,onclick:()=>t.val=!t.val},`Toggle Me`)}}},la={title:`Toggle`,package:`toggle`,description:`The toggle component displays a button with 2 states`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/toggle/toggle.js`,importStatement:`import toggle from "@grucloud/bau-ui/toggle";`,examples:[{title:`Controlled Toggle`,description:`A controlled toggle.`,code:`import { Context } from "@grucloud/bau-ui/context";
import toggle from "@grucloud/bau-ui/toggle";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau } = context;
  const { form, article, footer } = bau.tags;

  const { Toggle } = toggle(context, { variant: "solid", color: "primary" });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const selectedState = bau.state(false);

    const onsubmit = (event: any) => {
      event.preventDefault();
      alert(selectedState.val);
    };

    return form(
      { onsubmit },
      article(
        Toggle(
          {
            name: "my-toogle",
            "aria-pressed": selectedState,
            onclick: () => (selectedState.val = !selectedState.val),
          },
          "Toggle Me"
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,article:r,footer:i}=t.tags,{Toggle:a}=sa(e,{variant:`solid`,color:`primary`}),{Button:o}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=t.state(!1);return n({onsubmit:t=>{t.preventDefault(),alert(e.val)}},r(a({name:`my-toogle`,"aria-pressed":e,onclick:()=>e.val=!e.val},`Toggle Me`)),i(o({type:`submit`},`Submit`)))}}}},{title:`Uncontrolled Toggle`,description:`A uncontrolled toggle.`,code:`import { Context } from "@grucloud/bau-ui/context";
import toggle from "@grucloud/bau-ui/toggle";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, window } = context;
  const { document } = window;
  const { form, article, footer } = bau.tags;
  const toogleName = "my-toogle-uncontrolled";
  const { Toggle } = toggle(context, { variant: "solid", color: "primary" });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const onsubmit = (event: any) => {
      event.preventDefault();
      const buttonEl = document.getElementsByName(toogleName)[0];
      alert(buttonEl.getAttribute("aria-pressed"));
    };

    return form(
      { onsubmit },
      article(
        Toggle(
          {
            name: toogleName,
          },
          "Toggle Me"
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,window:n}=e,{document:r}=n,{form:i,article:a,footer:o}=t.tags,s=`my-toogle-uncontrolled`,{Toggle:c}=sa(e,{variant:`solid`,color:`primary`}),{Button:l}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>i({onsubmit:e=>{e.preventDefault();let t=r.getElementsByName(s)[0];alert(t.getAttribute(`aria-pressed`))}},a(c({name:s},`Toggle Me`)),o(l({type:`submit`},`Submit`)))}}},{title:`State in URL`,description:`Toggle with state stored in the URL.`,code:`import { Context } from "@grucloud/bau-ui/context";
import toggle from "@grucloud/bau-ui/toggle";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, window } = context;
  const { history } = window;
  const { form, article, footer } = bau.tags;

  const { Toggle } = toggle(context, { variant: "solid", color: "primary" });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const toggleName = "toggle-url";

    const toggleValueFromUrl =
      new URLSearchParams(window.location.search).get(toggleName) == "pressed"
        ? "true"
        : "false";

    const onsubmit = (event: any) => {
      event.preventDefault();
      const buttonEl = document.getElementsByName(toggleName)[0];
      alert(buttonEl.getAttribute("aria-pressed"));
    };

    const onclick = (event: any) => {
      const search = new URLSearchParams(window.location.search);
      search.delete(toggleName);
      if (event.target.getAttribute("aria-pressed") == "true") {
        search.append(toggleName, "pressed");
      }
      history.replaceState(
        "",
        "",
        \`?\${search.toString()}\${window.location.hash}\`
      );
    };

    return form(
      { onsubmit },
      article(
        Toggle(
          {
            name: toggleName,
            "aria-pressed": toggleValueFromUrl,
            onclick,
          },
          "Toggle Me"
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,window:n}=e,{history:r}=n,{form:i,article:a,footer:o}=t.tags,{Toggle:s}=sa(e,{variant:`solid`,color:`primary`}),{Button:c}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=`toggle-url`,t=new URLSearchParams(n.location.search).get(e)==`pressed`?`true`:`false`;return i({onsubmit:t=>{t.preventDefault();let n=document.getElementsByName(e)[0];alert(n.getAttribute(`aria-pressed`))}},a(s({name:e,"aria-pressed":t,onclick:t=>{let i=new URLSearchParams(n.location.search);i.delete(e),t.target.getAttribute(`aria-pressed`)==`true`&&i.append(e,`pressed`),r.replaceState(``,``,`?${i.toString()}${n.location.hash}`)}},`Toggle Me`)),o(c({type:`submit`},`Submit`)))}}}}],gridItem:ca},ua=e=>{let{PageExample:t}=$(e);return{ToggleExamples:()=>t(la)}};function da(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,a=r`
    display: inline-flex;
    border-radius: var(--global-radius);
    & button:not(:last-child) {
      border-top-right-radius: 0;
      border-bottom-right-radius: 0;
    }
    & button:not(:first-child) {
      border-top-left-radius: 0;
      border-bottom-left-radius: 0;
    }
    &.toggle-group${K} {
      & button:not(:last-child) {
        border-right: 1px solid var(--accent-text) !important;
      }
      & button:not(:first-child) {
        border-left: 1px solid var(--accent-text) !important;
      }
    }

    &.toggle-group.outline${K} {
      border: none;
    }

    &.toggle-group.solid${K} {
      & button:not(:last-child) {
        border-right: 1px solid var(--accent-lightest) !important;
      }
    }
  `;function o(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:o=t.color??`neutral`,exclusive:s=!1,onChange:c=()=>{},...l},u]=V(e),d=new Set,f=e=>{let t=e.target.closest(`button`);if(!t)return;let{value:n}=t;s?(d.clear(),d.add(n)):d.has(n)?d.delete(n):d.add(n),c({event:e,values:[...d]})};return i({role:`group`,...l,class:[`toggle-group`,n,o,r,a,t?.class,l?.class],onclick:f},u)}return{ToggleGroup:o}}var fa=(e,t)=>{let{bau:n}=e,{ToggleGroup:r}=da(e,t),{Toggle:i}=sa(e,t);return{GridItem:e=>{let t=n.state([``]),a=[{value:`one`,label:`ONE`},{value:`two`,label:`TWO`},{value:`three`,label:`THREE`}],o=({values:e})=>{t.val=e};return r({...e,onChange:o},a.map(({label:n,value:r})=>i({...e,value:r,selected:()=>t.val.includes(r),"aria-label":n},n)))}}},pa={title:`Toggle Group`,package:`toggleGroup`,description:`The toggleGroup component displays a set of toogle button`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/toggleGroup/toggleGroup.js`,importStatement:`import toggleGroup from "@grucloud/bau-ui/toggleGroup";`,examples:[{title:`Exclusive ToggleGroup`,description:`A simple exclusive toggleGroup.`,code:`import { Context } from "@grucloud/bau-ui/context";
import toggleGroup from "@grucloud/bau-ui/toggleGroup";
import toggle from "@grucloud/bau-ui/toggle";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau } = context;
  const { form, footer, article } = bau.tags;

  const groups = [
    { value: "one", label: "ONE" },
    { value: "two", label: "TWO" },
    { value: "three", label: "THREE" },
  ];

  const color = "primary";
  const variant = "solid";

  const { Toggle } = toggle(context, { color, variant });
  const { ToggleGroup } = toggleGroup(context, { color, variant });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const selectedState = bau.state([""]);

    const onChange = ({ values }: any) => {
      selectedState.val = values;
    };

    const onsubmit = (event: any) => {
      event.preventDefault();
      const formEl = event.currentTarget;
      const buttonName = formEl.querySelector("button[selected=true]")?.name;
      alert(buttonName);
    };

    return form(
      { onsubmit },
      article(
        ToggleGroup(
          { exclusive: true, onChange },
          groups.map(({ label, value }) =>
            Toggle(
              {
                value,
                name: label,
                selected: () => selectedState.val.includes(value),
              },
              label
            )
          )
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,footer:r,article:i}=t.tags,a=[{value:`one`,label:`ONE`},{value:`two`,label:`TWO`},{value:`three`,label:`THREE`}],o=`primary`,s=`solid`,{Toggle:c}=sa(e,{color:o,variant:s}),{ToggleGroup:l}=da(e,{color:o,variant:s}),{Button:u}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=t.state([``]);return n({onsubmit:e=>{e.preventDefault();let t=e.currentTarget.querySelector(`button[selected=true]`)?.name;alert(t)}},i(l({exclusive:!0,onChange:({values:t})=>{e.val=t}},a.map(({label:t,value:n})=>c({value:n,name:t,selected:()=>e.val.includes(n)},t)))),r(u({type:`submit`},`Submit`)))}}}},{title:`Inclusive ToggleGroup`,description:`A simple inclusive toggleGroup.`,code:`import { Context } from "@grucloud/bau-ui/context";
import toggleGroup from "@grucloud/bau-ui/toggleGroup";
import toggle from "@grucloud/bau-ui/toggle";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau } = context;
  const { form, article, footer } = bau.tags;

  const groups = [
    { value: "one", label: "ONE" },
    { value: "two", label: "TWO" },
    { value: "three", label: "THREE" },
  ];

  const color = "primary";
  const variant = "solid";

  const { Toggle } = toggle(context, { variant, color });
  const { ToggleGroup } = toggleGroup(context, { variant, color });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const selectedState = bau.state([""]);

    const onChange = ({ values }: any) => {
      selectedState.val = values;
    };

    const onsubmit = (event: any) => {
      event.preventDefault();
      const formEl = event.currentTarget;
      const buttonNames = [
        ...formEl.querySelectorAll("button[selected=true]"),
      ].map(({ name }: any) => name);
      alert(JSON.stringify(buttonNames));
    };

    return form(
      { onsubmit },
      article(
        ToggleGroup(
          { onChange },
          groups.map(({ label, value }) =>
            Toggle(
              {
                value,
                name: label,
                selected: () => selectedState.val.includes(value),
              },
              label
            )
          )
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{form:n,article:r,footer:i}=t.tags,a=[{value:`one`,label:`ONE`},{value:`two`,label:`TWO`},{value:`three`,label:`THREE`}],o=`primary`,s=`solid`,{Toggle:c}=sa(e,{variant:s,color:o}),{ToggleGroup:l}=da(e,{variant:s,color:o}),{Button:u}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=t.state([``]);return n({onsubmit:e=>{e.preventDefault();let t=[...e.currentTarget.querySelectorAll(`button[selected=true]`)].map(({name:e})=>e);alert(JSON.stringify(t))}},r(l({onChange:({values:t})=>{e.val=t}},a.map(({label:t,value:n})=>c({value:n,name:t,selected:()=>e.val.includes(n)},t)))),i(u({type:`submit`},`Submit`)))}}}},{title:`State in URL`,description:`A toggleGroup with state in the URL.`,code:`import { Context } from "@grucloud/bau-ui/context";
import toggleGroup from "@grucloud/bau-ui/toggleGroup";
import toggle from "@grucloud/bau-ui/toggle";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, window } = context;
  const { form, footer, article } = bau.tags;

  const toggleGroupName = "my-toggle-group";
  const groups = [
    { value: "one", label: "ONE" },
    { value: "two", label: "TWO" },
    { value: "three", label: "THREE" },
  ];

  const color = "primary";
  const variant = "solid";

  const { Toggle } = toggle(context, { color, variant });
  const { ToggleGroup } = toggleGroup(context, { color, variant });
  const { Button } = button(context, {
    variant: "outline",
    color: "primary",
  });

  const Example = () => {
    const search = new URLSearchParams(window.location.search);

    const selectedState = bau.state([...search.getAll(toggleGroupName)]);

    const onChange = ({ values }: any) => {
      selectedState.val = values;
      const search = new URLSearchParams(window.location.search);
      search.delete(toggleGroupName);
      values.forEach((value: string) => search.append(toggleGroupName, value));
      window.history.replaceState(
        "",
        "",
        \`?\${search.toString()}\${window.location.hash}\`
      );
    };

    const onsubmit = (event: any) => {
      event.preventDefault();
      const search = new URLSearchParams(window.location.search);
      alert(search.getAll(toggleGroupName));
    };

    return form(
      { onsubmit },
      article(
        ToggleGroup(
          { name: toggleGroupName, exclusive: true, onChange },
          groups.map(({ label, value }) =>
            Toggle(
              {
                value,
                name: label,
                selected: () => selectedState.val.includes(value),
              },
              label
            )
          )
        )
      ),
      footer(Button({ type: "submit" }, "Submit"))
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t,window:n}=e,{form:r,footer:i,article:a}=t.tags,o=`my-toggle-group`,s=[{value:`one`,label:`ONE`},{value:`two`,label:`TWO`},{value:`three`,label:`THREE`}],c=`primary`,l=`solid`,{Toggle:u}=sa(e,{color:c,variant:l}),{ToggleGroup:d}=da(e,{color:c,variant:l}),{Button:f}=q(e,{variant:`outline`,color:`primary`});return{Example:()=>{let e=new URLSearchParams(n.location.search),c=t.state([...e.getAll(o)]);return r({onsubmit:e=>{e.preventDefault();let t=new URLSearchParams(n.location.search);alert(t.getAll(o))}},a(d({name:o,exclusive:!0,onChange:({values:e})=>{c.val=e;let t=new URLSearchParams(n.location.search);t.delete(o),e.forEach(e=>t.append(o,e)),n.history.replaceState(``,``,`?${t.toString()}${n.location.hash}`)}},s.map(({label:e,value:t})=>u({value:t,name:e,selected:()=>c.val.includes(t)},e)))),i(f({type:`submit`},`Submit`)))}}}}],gridItem:fa},ma=e=>{let{PageExample:t}=$(e);return{ToggleGroupExamples:()=>t(pa)}},ha=0;function ga(e,t={}){let{bau:n,css:r,window:i}=e,{div:a}=n.tags,o=r`
    position: relative;
    display: inline-block;
    & .container {
      & .content {
        box-shadow: var(--shadow-m);
        border-radius: var(--global-radius);
        padding: 0.3rem;
      }
      white-space: nowrap;
      position: absolute;
      z-index: 10;
      opacity: 0;
      visibility: hidden;
      transition: opacity 0.3s ease-in-out;
    }
    & .visible.container {
      visibility: visible;
      opacity: 1;
    }
    & .top.container {
      bottom: 100%;
      padding-bottom: 0.3rem;
    }
    & .bottom.container {
      top: 100%;
      padding-top: 0.3rem;
    }
    & .right.container {
      left: 100%;
      padding-left: 0.3rem;
    }
    & .left.container {
      right: 100%;
      padding-right: 0.3rem;
    }
    /* Along the side: at its start, centered or at its end */
    & .top.container,
    & .bottom.container {
      &.start {
        left: 0%;
      }
      &.centered {
        left: 50%;
        transform: translateX(-50%);
      }
      &.end {
        left: 100%;
        transform: translateX(-100%);
      }
    }
    & .left.container,
    & .right.container {
      &.start {
        top: 0%;
      }
      &.centered {
        top: 50%;
        transform: translateY(-50%);
      }
      &.end {
        top: 100%;
        transform: translateY(-100%);
      }
    }
  `;function s(...e){let[{titleEl:n,side:r=`bottom-start`,size:s=t.size??`md`,variant:c=t.variant??`outline`,color:l=t.color??`neutral`,...u},d]=V(e),f=`tooltip-${++ha}`,p=a({class:[`container`,...r.split(`-`)]},a({id:f,class:[`content`,l,c,s],role:`tooltip`},n)),m=[`container`,...r.split(`-`)],h=()=>{let e=p.getBoundingClientRect(),t=[e.x<0&&[`right`,`left`],e.right>i.innerWidth&&[`left`,`right`],e.y<0&&[`bottom`,`top`],e.bottom>i.innerHeight&&[`top`,`bottom`]].filter(Boolean);p.className=[...m.filter(e=>!t.some(([,t])=>t==e)),...t.map(([e])=>e),`visible`].join(` `)},g=()=>{p.className=m.join(` `)},_=a({...u,class:[`tooltip`,o,t.class,u.class],onmouseover:h,onmouseout:g,bauCreated:e=>{e.element.addEventListener(`focusin`,h),e.element.addEventListener(`focusout`,g),u.bauCreated?.(e)},onkeydown:e=>{e.key==`Escape`&&g()}},d,p),v=_.querySelector(Be);return v&&!p.contains(v)?v.setAttribute(`aria-describedby`,f):(_.setAttribute(`tabindex`,`0`),_.setAttribute(`aria-describedby`,f)),_}return{Tooltip:s}}var _a=(e,t)=>{let{bau:n}=e,{div:r,p:i,em:a}=n.tags,{Button:o}=q(e),{Tooltip:s}=ga(e,t),c=()=>r(i(`A `,a(`tooltip`),` can be any component`));return{GridItem:e=>s({titleEl:c(),...e},o(e,`${e.color} ${e.variant}`))}},va={title:`Tooltip`,package:`tooltip`,description:`The tooltip display information next to a component.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/tooltip/tooltip.js`,importStatement:`import tooltip from "@grucloud/bau-ui/tooltip";`,examples:[{title:`Default`,description:`A simple tooltip.`,code:`import tooltip from "@grucloud/bau-ui/tooltip";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { div, p, em } = bau.tags;
  const { Button } = button(context);

  const { Tooltip } = tooltip(context);

  const TooltipContent = () =>
    div(p("A ", em("tooltip"), " can be any component"));

  const Example = () => {
    return Tooltip(
      { side: "bottom-start", titleEl: TooltipContent() },
      Button("tooltip")
    );
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{div:n,p:r,em:i}=t.tags,{Button:a}=q(e),{Tooltip:o}=ga(e),s=()=>n(r(`A `,i(`tooltip`),` can be any component`));return{Example:()=>o({side:`bottom-start`,titleEl:s()},a(`tooltip`))}}},{title:`Grid`,description:`Various tooltip position`,code:`import tooltip from "@grucloud/bau-ui/tooltip";
import chip from "@grucloud/bau-ui/chip";

import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { div, p, em, section } = bau.tags;

  const { Chip } = chip(context, { variant: "outline", color: "primary" });

  const { Tooltip } = tooltip(context);

  const TooltipContent = () =>
    div(p("A ", em("tooltip"), " can be any component"));

  const TooltipGrid = () =>
    section(
      {
        class: css\`
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin: 1rem;
        \`,
      },
      div(
        {
          class: css\`
            display: flex;
            justify-content: space-around;
            gap: 1rem;
          \`,
        },
        Tooltip(
          { side: "top-start", titleEl: TooltipContent() },
          Chip("top-start")
        ),
        Tooltip(
          { side: "top-centered", titleEl: TooltipContent() },
          Chip("top-centered")
        ),
        Tooltip({ side: "top-end", titleEl: TooltipContent() }, Chip("top-end"))
      ),
      div(
        {
          class: css\`
            display: flex;
            justify-content: space-between;
          \`,
        },
        Tooltip(
          { side: "left-start", titleEl: TooltipContent() },
          Chip("left-start")
        ),
        Tooltip(
          { side: "right-start", titleEl: TooltipContent() },
          Chip("right-start")
        )
      ),
      div(
        {
          class: css\`
            display: flex;
            justify-content: space-between;
          \`,
        },
        Tooltip(
          { side: "left-centered", titleEl: TooltipContent() },
          Chip("left-centered")
        ),
        Tooltip(
          { side: "right-centered", titleEl: TooltipContent() },
          Chip("right-centered")
        )
      ),
      div(
        {
          class: css\`
            display: flex;
            justify-content: space-between;
          \`,
        },
        Tooltip(
          { side: "left-end", titleEl: TooltipContent() },
          Chip("left end")
        ),
        Tooltip(
          { side: "right-end", titleEl: TooltipContent() },
          Chip("right end")
        )
      ),
      div(
        {
          class: css\`
            display: flex;
            justify-content: space-around;
          \`,
        },
        Tooltip(
          { side: "bottom-start", titleEl: TooltipContent() },
          Chip("bottom start")
        ),
        Tooltip(
          { side: "bottom-centered", titleEl: TooltipContent() },
          Chip("bottom centered")
        ),
        Tooltip(
          { side: "bottom-end", titleEl: TooltipContent() },
          Chip("bottom end")
        )
      )
    );
  const Example = () => TooltipGrid();

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{div:r,p:i,em:a,section:o}=t.tags,{Chip:s}=Gt(e,{variant:`outline`,color:`primary`}),{Tooltip:c}=ga(e),l=()=>r(i(`A `,a(`tooltip`),` can be any component`)),u=()=>o({class:n`
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin: 1rem;
        `},r({class:n`
            display: flex;
            justify-content: space-around;
            gap: 1rem;
          `},c({side:`top-start`,titleEl:l()},s(`top-start`)),c({side:`top-centered`,titleEl:l()},s(`top-centered`)),c({side:`top-end`,titleEl:l()},s(`top-end`))),r({class:n`
            display: flex;
            justify-content: space-between;
          `},c({side:`left-start`,titleEl:l()},s(`left-start`)),c({side:`right-start`,titleEl:l()},s(`right-start`))),r({class:n`
            display: flex;
            justify-content: space-between;
          `},c({side:`left-centered`,titleEl:l()},s(`left-centered`)),c({side:`right-centered`,titleEl:l()},s(`right-centered`))),r({class:n`
            display: flex;
            justify-content: space-between;
          `},c({side:`left-end`,titleEl:l()},s(`left end`)),c({side:`right-end`,titleEl:l()},s(`right end`))),r({class:n`
            display: flex;
            justify-content: space-around;
          `},c({side:`bottom-start`,titleEl:l()},s(`bottom start`)),c({side:`bottom-centered`,titleEl:l()},s(`bottom centered`)),c({side:`bottom-end`,titleEl:l()},s(`bottom end`))));return{Example:()=>u()}}}],gridItem:_a},ya=e=>{let{PageExample:t}=$(e);return{TooltipExamples:()=>t(va)}},ba=(e,t)=>{let{ThemeSwitch:n}=J(e,t);return{GridItem:e=>n(e)}},xa={title:`Theme Switch`,package:`themeSwitch`,description:`The themeSwitch component allows a user to switch between light and dark theme.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/themeSwitch/themeSwitch.js`,importStatement:`import createSwitch from "@grucloud/bau-ui/themeSwitch";`,examples:[{title:`Default`,description:`A simple themeSwitch.`,code:`import createThemeSwitch from "@grucloud/bau-ui/themeSwitch";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { ThemeSwitch } = createThemeSwitch(context);

  const Example = () => {
    return section(ThemeSwitch({}));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{ThemeSwitch:r}=J(e);return{Example:()=>n(r({}))}}},{title:`Custom storageKey`,description:`A themeSwitch persisting the theme under a custom localStorage key.`,code:`import createThemeSwitch from "@grucloud/bau-ui/themeSwitch";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { ThemeSwitch } = createThemeSwitch(context, {
    storageKey: "bau:theme",
  });

  const Example = () => {
    return section(ThemeSwitch({}));
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{ThemeSwitch:r}=J(e,{storageKey:`bau:theme`});return{Example:()=>n(r({}))}}}],gridItem:ba},Sa=e=>{let{PageExample:t}=$(e);return{ThemeSwitchExamples:()=>t(xa)}},Ca=({parent:e,grandParent:t})=>n=>{let{children:r=[],...i}=n,a={...i};return a.children=r?.map(Ca({parent:n,grandParent:e})),e&&(e.parent=t),a.parent=e,a},wa=({css:e,createGlobalStyles:t})=>(t`
:root {
  --treeview-link-padding-horizontal: 2rem;
  --treeview-link-padding-vertical: 0.375rem;
}
`,{nav:e`
    font-weight: var(--font-weight-semibold);
    overflow-x: hidden;
    display: inline-flex;
    &.solid div:hover {
      filter: brightness(var(--brightness-hover-always));
    }
    & ul {
      display: block;
      list-style: none;
      margin: 0;
      padding-left: 0;
      overflow: hidden;
      background: inherit;
      & > li {
        padding-left: var(--treeview-link-padding-horizontal);
        border-radius: 0.25rem;
        background: inherit;
        & .header {
          width: 100%;
          /* The chevron is the button */
          &::before {
            display: none;
          }
          & .toggle {
            border: none;
            background: none;
            color: inherit;
            font: inherit;
            line-height: 1rem;
            padding: 0.5rem;
            /* WCAG 2.5.8, the size of a target */
            min-width: 24px;
            cursor: pointer;
            &::before {
              content: "\u203A";
              display: inline-block;
              transition: transform var(--transition-fast) linear;
            }
            &[aria-expanded="true"]::before {
              transform: rotate(90deg);
            }
            &:focus-visible {
              outline: 2px solid var(--color-primary);
              outline-offset: -2px;
            }
          }
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: inherit;
          &:hover {
            filter: brightness(var(--brightness-hover));
          }
        }
        /* The item, with its children or not: in the color of the tree */
        & .item {
          & a,
          & span {
            display: flex;
            flex-grow: 1;
            text-decoration: none;
            text-align: left;
            color: inherit;
          }
        }
      }
    }
    & > ul > li {
      padding-left: 0rem;
    }
  `});function Ta(e,t){let{bau:n,css:r,createGlobalStyles:i}=e,{renderMenuItem:a}=t,{ul:o,li:s,nav:c,div:l,button:u}=n.tags,d=wa({css:r,createGlobalStyles:i}),{Collapsible:f}=We(e),p=({depth:e=1,maxDepth:t,parent:n,color:i,variant:c,size:d})=>c=>{let{children:m,expanded:h}=c,g=m.length>0&&e<t,_=()=>{let t=a({item:c,parent:n,depth:e});return l({class:[`item`,r`
                cursor: ${g?`pointer`:`auto`};
                display: inline-flex;
                justify-content: flex-start;
                align-items: center;
                width: 100%;
              `]},g&&u({type:`button`,class:`toggle`,"aria-label":t.textContent.trim()||`Toggle`}),t)};return s(g?f({expanded:h,Header:_,Content:()=>o({class:[i,d]},m.map(p({depth:e+1,maxDepth:t,parent:c})))}):_())};function m({tree:e,maxDepth:n=1/0,size:r=t.size??`md`,variant:i=t.variant??`outline`,color:a=t.color??`neutral`,...s}){return c({class:[d.nav,r,i,a,t?.class,s.class]},o(p({maxDepth:n,color:a,variant:i,size:r})(Ca({})({...e}))))}return{TreeView:m}}var Ea=(e,t)=>{let{bau:n}=e,{a:r,span:i}=n.tags,a={data:{name:`Root Menu`},children:[{data:{name:`Menu 1`,href:`#menu`},expanded:!0,children:[{data:{name:`Sub Menu 1`,href:`#menusub2`}},{data:{name:`Sub Menu 2`,href:`#menusub1`}}]},{data:{name:`Menu 2`,href:`#menu2`},children:[{data:{name:`Sub Menu 21`,href:`#menusub21`}}]}]},{TreeView:o}=Ta(e,{renderMenuItem:({item:{data:{name:e,href:t}}})=>t?r({href:t},e):i(e),...t});return{GridItem:e=>o({...e,tree:a})}},Da={title:`Tree View`,package:`treeview`,description:`A tree view displays a hierarchical list`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/treeview/treeview.js`,importStatement:`import treeview from "@grucloud/bau-ui/treeview";`,examples:[{title:`Simple`,description:`A simple treeview.`,code:`import treeView, { type Tree } from "@grucloud/bau-ui/treeView";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { a, span } = bau.tags;

  const menu: Tree = {
    data: { name: "Root Menu" },
    children: [
      {
        data: { name: "Menu 1", href: "#menu" },
        expanded: true,
        children: [
          { data: { name: "Sub Menu 1", href: "#menusub2" } },
          { data: { name: "Sub Menu 2", href: "#menusub1" } },
        ],
      },
      {
        data: { name: "Menu 2", href: "#menu2" },
        children: [{ data: { name: "Sub Menu 21", href: "#menusub21" } }],
      },
    ],
  };

  const renderMenuItem = ({
    item: {
      data: { name, href },
    },
  }: any) => (href ? a({ href }, name) : span(name));

  const { TreeView } = treeView(context, { renderMenuItem });

  const Example = () => {
    return TreeView({ tree: menu });
  };

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{a:n,span:r}=t.tags,i={data:{name:`Root Menu`},children:[{data:{name:`Menu 1`,href:`#menu`},expanded:!0,children:[{data:{name:`Sub Menu 1`,href:`#menusub2`}},{data:{name:`Sub Menu 2`,href:`#menusub1`}}]},{data:{name:`Menu 2`,href:`#menu2`},children:[{data:{name:`Sub Menu 21`,href:`#menusub21`}}]}]},{TreeView:a}=Ta(e,{renderMenuItem:({item:{data:{name:e,href:t}}})=>t?n({href:t},e):r(e)});return{Example:()=>a({tree:i})}}},{title:`Checkable`,description:`A treeview with checkboxes.`,code:`import { Context } from "@grucloud/bau-ui/context";
import treeView, { type Tree } from "@grucloud/bau-ui/treeView";
import checkbox from "@grucloud/bau-ui/checkbox";
import button from "@grucloud/bau-ui/button";

export default (context: Context) => {
  const { bau, css, window } = context;
  const { form, label, article, footer } = bau.tags;

  const { Checkbox } = checkbox(context, { color: "neutral", variant: "outline" });
  const { Button } = button(context, {
    variant: "solid",
    color: "danger",
  });

  const selectedCount = bau.state(0);

  const onsubmit = (event: any) => {
    event.preventDefault();
    const payload = Object.fromEntries(new FormData(event.currentTarget));
    alert(JSON.stringify(payload));
  };

  const tree: Tree = {
    data: { name: "Resources" },
    expanded: true,
    children: [
      {
        data: { name: "EC2" },
        expanded: true,
        children: [
          { data: { name: "Vpc", id: "EC2::Vpc" } },
          { data: { name: "Subnet", id: "EC2::Subnet" } },
        ],
      },
      {
        data: { name: "IAM" },
        children: [{ data: { name: "Role", id: "IAM:Role" } }],
      },
    ],
  };

  const getCheckboxId = ({ id, name }: any) => id ?? name;
  const getCheckboxEl = (data: any): HTMLInputElement =>
    window.document.getElementById(getCheckboxId(data)) as HTMLInputElement;

  const walkTree =
    ({ onNode }: any) =>
    (item: any) => {
      onNode(item);
      const { children = [] } = item;
      children.map(walkTree({ onNode }));
    };

  const isParentIndeterminate = ({ parent }: any) => {
    if (parent) {
      const { children } = parent;
      const parentCheckboxEl = getCheckboxEl(parent.data);
      if (parentCheckboxEl) {
        const allUnchecked = children.every((child: any) => {
          const { checked, indeterminate } = getCheckboxEl(child.data);
          return !checked && !indeterminate;
        });
        parentCheckboxEl.indeterminate =
          !allUnchecked &&
          children.some((child: any) => !getCheckboxEl(child.data).checked);
        parentCheckboxEl.checked = children.every(
          (child: any) => getCheckboxEl(child.data).checked
        );
      }
      isParentIndeterminate({ parent: parent.parent });
    }
  };

  const onclickCheckbox =
    ({ item, parent }: any) =>
    (event: any) => {
      isParentIndeterminate({ parent });
      walkTree({
        onNode: (node: any) => {
          const checkboxEl = getCheckboxEl(node.data);
          if (checkboxEl) {
            checkboxEl.checked = event.target.checked;
            checkboxEl.indeterminate = false;
          }
        },
      })(item);

      const formEl = event.currentTarget.closest("form");
      const checkboxesChecked = formEl.querySelectorAll(
        'input[type="checkbox"][data-type="resources"]:checked'
      );
      selectedCount.val = checkboxesChecked.length;
      event.stopPropagation();
    };

  const renderMenuItem = ({ item, parent }: any) => {
    const { name, id } = item.data;
    const checkboxId = getCheckboxId(item.data);
    return label(
      {
        class: css\`
          display: flex;
          align-items: center;
          padding-right: 1rem;
        \`,
        onclick: (event: any) => event.stopPropagation(),
      },
      Checkbox({
        onclick: onclickCheckbox({ item, parent }),
        name: checkboxId,
        id: checkboxId,
        "data-type": id ? "resources" : "group",
      }),
      name
    );
  };

  const { TreeView } = treeView(context, { renderMenuItem });

  const Example = () =>
    form(
      { onsubmit },
      article(TreeView({ tree })),
      footer(
        Button(
          { type: "submit" },
          () => \`Delete \${selectedCount.val} Resource(s)\`
        )
      )
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n,window:r}=e,{form:i,label:a,article:o,footer:s}=t.tags,{Checkbox:c}=Yt(e,{color:`neutral`,variant:`outline`}),{Button:l}=q(e,{variant:`solid`,color:`danger`}),u=t.state(0),d=e=>{e.preventDefault();let t=Object.fromEntries(new FormData(e.currentTarget));alert(JSON.stringify(t))},f={data:{name:`Resources`},expanded:!0,children:[{data:{name:`EC2`},expanded:!0,children:[{data:{name:`Vpc`,id:`EC2::Vpc`}},{data:{name:`Subnet`,id:`EC2::Subnet`}}]},{data:{name:`IAM`},children:[{data:{name:`Role`,id:`IAM:Role`}}]}]},p=({id:e,name:t})=>e??t,m=e=>r.document.getElementById(p(e)),h=({onNode:e})=>t=>{e(t);let{children:n=[]}=t;n.map(h({onNode:e}))},g=({parent:e})=>{if(e){let{children:t}=e,n=m(e.data);n&&(n.indeterminate=!t.every(e=>{let{checked:t,indeterminate:n}=m(e.data);return!t&&!n})&&t.some(e=>!m(e.data).checked),n.checked=t.every(e=>m(e.data).checked)),g({parent:e.parent})}},_=({item:e,parent:t})=>n=>{g({parent:t}),h({onNode:e=>{let t=m(e.data);t&&(t.checked=n.target.checked,t.indeterminate=!1)}})(e);let r=n.currentTarget.closest(`form`).querySelectorAll(`input[type="checkbox"][data-type="resources"]:checked`);u.val=r.length,n.stopPropagation()},{TreeView:v}=Ta(e,{renderMenuItem:({item:e,parent:t})=>{let{name:r,id:i}=e.data,o=p(e.data);return a({class:n`
          display: flex;
          align-items: center;
          padding-right: 1rem;
        `,onclick:e=>e.stopPropagation()},c({onclick:_({item:e,parent:t}),name:o,id:o,"data-type":i?`resources`:`group`}),r)}});return{Example:()=>i({onsubmit:d},o(v({tree:f})),s(l({type:`submit`},()=>`Delete ${u.val} Resource(s)`)))}}}],gridItem:Ea},Oa=e=>{let{PageExample:t}=$(e);return{TreeViewExamples:()=>t(Da)}},ka={title:`Virtual List`,package:`virtualList`,description:`The virtual list component displays a long list: only the rows in view, and a few around, are in the page. The rows have the same height, or are measured once shown.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/virtualList/virtualList.js`,importStatement:`import virtualList from "@grucloud/bau-ui/virtualList";`,examples:[{title:`Default`,description:`A list of 10,000 items, scrolled with the mouse or the keyboard.`,code:`import virtualList from "@grucloud/bau-ui/virtualList";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, span } = bau.tags;

  // The rows have the same height: the fastest
  const { VirtualList } = virtualList(context, { itemHeight: 40 });

  // 10,000 rows: only those in view are in the page
  const items = bau.state(
    Array.from({ length: 10000 }, (_, index) => ({
      id: index + 1,
      label: \`Item \${index + 1}\`,
    }))
  );

  const Item = ({ id, label }: { id: number; label: string }) =>
    span(
      {
        class: css\`
          display: flex;
          justify-content: space-between;
          width: 100%;
          padding: 0 1rem;
        \`,
      },
      span(label),
      span(\`#\${id}\`)
    );

  const Example = () =>
    section(VirtualList({ items, Item, "aria-label": "10,000 items" }));

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,span:i}=t.tags,{VirtualList:a}=on(e,{itemHeight:40}),o=t.state(Array.from({length:1e4},(e,t)=>({id:t+1,label:`Item ${t+1}`}))),s=({id:e,label:t})=>i({class:n`
          display: flex;
          justify-content: space-between;
          width: 100%;
          padding: 0 1rem;
        `},i(t),i(`#${e}`));return{Example:()=>r(a({items:o,Item:s,"aria-label":`10,000 items`}))}}},{title:`Scroll to an item`,description:`The factory returns the component and its control: scrollToIndex scrolls to an item, the isAtEnd and scrollOffset states show where the list is scrolled.`,code:`import virtualList from "@grucloud/bau-ui/virtualList";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div, span, p } = bau.tags;

  // The component and its control: scrollToIndex and the scroll states
  const { VirtualList, scrollToIndex, isAtEnd, scrollOffset } = virtualList(
    context,
    {
      // Rows kept by id while they stay in view
      key: (item: { id: number }) => item.id,
      itemHeight: 40,
    }
  );
  const { Button } = button(context, { variant: "outline" });

  const items = bau.state(
    Array.from({ length: 10000 }, (_, index) => ({
      id: index + 1,
      label: \`Item \${index + 1}\`,
    }))
  );

  const Example = () =>
    section(
      div(
        {
          class: css\`
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
            margin-bottom: 0.5rem;
          \`,
        },
        Button({ onclick: () => scrollToIndex({ index: 0 }) }, "Top"),
        Button(
          {
            onclick: () =>
              scrollToIndex({ index: 4999, smooth: true, align: 0.5 }),
          },
          "Item 5,000, smoothly"
        ),
        Button(
          { onclick: () => scrollToIndex({ index: 9999, align: 1 }) },
          "Bottom"
        )
      ),
      VirtualList({
        items,
        Item: ({ label }: { label: string }) =>
          span({ style: "padding: 0 1rem" }, label),
        "aria-label": "10,000 items",
      }),
      // The scroll, from the states of the list
      p(() =>
        isAtEnd.val
          ? "At the end"
          : \`Scrolled \${Math.round(scrollOffset.val)}px\`
      )
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i,span:a,p:o}=t.tags,{VirtualList:s,scrollToIndex:c,isAtEnd:l,scrollOffset:u}=on(e,{key:e=>e.id,itemHeight:40}),{Button:d}=q(e,{variant:`outline`}),f=t.state(Array.from({length:1e4},(e,t)=>({id:t+1,label:`Item ${t+1}`})));return{Example:()=>r(i({class:n`
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
            margin-bottom: 0.5rem;
          `},d({onclick:()=>c({index:0})},`Top`),d({onclick:()=>c({index:4999,smooth:!0,align:.5})},`Item 5,000, smoothly`),d({onclick:()=>c({index:9999,align:1})},`Bottom`)),s({items:f,Item:({label:e})=>a({style:`padding: 0 1rem`},e),"aria-label":`10,000 items`}),o(()=>l.val?`At the end`:`Scrolled ${Math.round(u.val)}px`))}}},{title:`Rows of different heights`,description:`Without itemHeight, the rows are measured once shown. With anchor.data, the messages in view stay still when older ones are added above.`,code:`import virtualList from "@grucloud/bau-ui/virtualList";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

type Message = { id: number; text: string };

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div, p } = bau.tags;

  // No itemHeight: the rows are measured once shown
  const { VirtualList, scrollToIndex } = virtualList(context, {
    key: (message: Message) => message.id,
    estimatedItemHeight: 60,
    // The messages in view stay still when older ones are added above
    anchor: { size: true, data: true },
  });
  const { Button } = button(context, { variant: "outline" });

  const words = "lorem ipsum dolor sit amet consectetur adipiscing elit".split(
    " "
  );
  const createMessage = (id: number): Message => ({
    id,
    text: \`#\${id} \${Array.from(
      { length: 3 + ((id * 7) % 40) },
      (_, index) => words[(id + index) % words.length]
    ).join(" ")}\`,
  });

  let oldest = 9001;
  const messages = bau.state(
    Array.from({ length: 1000 }, (_, index) => createMessage(oldest + index))
  );

  const loadOlder = () => {
    const older = Array.from({ length: 100 }, (_, index) =>
      createMessage(oldest - 100 + index)
    );
    oldest -= 100;
    messages.val.unshift(...older);
  };

  const Item = ({ text }: Message) =>
    p(
      {
        class: css\`
          margin: 0;
          padding: 0.5rem 1rem;
        \`,
      },
      text
    );

  const Example = () =>
    section(
      div(
        {
          class: css\`
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
            margin-bottom: 0.5rem;
          \`,
        },
        Button({ onclick: loadOlder }, "Load older messages"),
        Button(
          {
            onclick: () =>
              scrollToIndex({ index: messages.val.length - 1, align: 1 }),
          },
          "Latest"
        )
      ),
      VirtualList({
        items: messages,
        Item,
        "aria-label": "Messages",
      })
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i,p:a}=t.tags,{VirtualList:o,scrollToIndex:s}=on(e,{key:e=>e.id,estimatedItemHeight:60,anchor:{size:!0,data:!0}}),{Button:c}=q(e,{variant:`outline`}),l=`lorem ipsum dolor sit amet consectetur adipiscing elit`.split(` `),u=e=>({id:e,text:`#${e} ${Array.from({length:3+e*7%40},(t,n)=>l[(e+n)%l.length]).join(` `)}`}),d=9001,f=t.state(Array.from({length:1e3},(e,t)=>u(d+t))),p=()=>{let e=Array.from({length:100},(e,t)=>u(d-100+t));d-=100,f.val.unshift(...e)},m=({text:e})=>a({class:n`
          margin: 0;
          padding: 0.5rem 1rem;
        `},e);return{Example:()=>r(i({class:n`
            display: flex;
            gap: 0.5rem;
            flex-wrap: wrap;
            margin-bottom: 0.5rem;
          `},c({onclick:p},`Load older messages`),c({onclick:()=>s({index:f.val.length-1,align:1})},`Latest`)),o({items:f,Item:m,"aria-label":`Messages`}))}}},{title:`Chat thread`,description:`A thread of 10,000 messages, with code and tool calls. With anchor.end, it opens at the end and follows the reply streamed; older messages load when scrolled near the top, without moving the view. The time of each update is shown.`,code:`import virtualList from "@grucloud/bau-ui/virtualList";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";
import { State } from "@grucloud/bau";

type Message = {
  id: number;
  role: "user" | "assistant";
  // A state while the reply is streamed
  text: string | State<string>;
  code?: string;
  tools?: string[];
};

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div, p, pre, code, details, summary, form, textarea } =
    bau.tags;

  // A thread: opens at the end, stays there while the reply is streamed,
  // and keeps the messages in view still when older ones are loaded
  const { VirtualList, scrollToIndex, isAtEnd } = virtualList(context, {
    key: (message: Message) => message.id,
    estimatedItemHeight: 120,
    // follows the reply smoothly
    anchor: { size: true, data: true, end: "smooth" },
  });
  const { Button } = button(context, { variant: "outline" });

  const className = css\`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    & .thread {
      height: 28rem;
    }
    & .message {
      width: 100%;
      padding: 0.5rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    & .message p {
      margin: 0;
      line-height: 1.5;
    }
    & .user {
      align-items: flex-end;
    }
    & .user p {
      max-width: 80%;
      padding: 0.5rem 0.75rem;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-100);
    }
    & pre {
      margin: 0;
      padding: 0.5rem 0.75rem;
      overflow-x: auto;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-200);
      font-size: 0.85rem;
    }
    & details {
      font-size: 0.85rem;
      color: var(--color-content-secondary);
    }
    & summary {
      cursor: pointer;
    }
    & .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }
    & .stats {
      font-size: 0.85rem;
      color: var(--color-content-secondary);
    }
    & form {
      display: flex;
      flex-direction: row;
      gap: 0.5rem;
      align-items: flex-end;
    }
    & textarea {
      flex-grow: 1;
      resize: vertical;
      font: inherit;
      padding: 0.5rem;
    }
  \`;

  const words =
    "the list renders only the rows in view so the thread stays fast with thousands of messages each row is measured once shown and the scroll follows".split(
      " "
    );
  const sentence = (seed: number, length: number) =>
    Array.from(
      { length },
      (_, index) => words[(seed * 7 + index * 3) % words.length]
    ).join(" ");
  const files = ["src/thread.ts", "src/list.ts", "src/store.ts", "README.md"];

  const createMessage = (id: number): Message =>
    id % 2
      ? {
          id,
          role: "assistant",
          text: \`\${sentence(id, 12 + (id % 50))}.\`,
          code:
            id % 5 == 1
              ? \`const rows = \${
                  id % 30
                };\\nfor (const row of list.slice(0, rows)) {\\n  render(row);\\n}\`
              : undefined,
          tools:
            id % 3 == 1
              ? files.slice(0, 1 + (id % files.length)).map((f) => \`Read \${f}\`)
              : undefined,
        }
      : { id, role: "user", text: \`\${sentence(id, 4 + (id % 20))}?\` };

  let oldest = 100_000;
  let newest = oldest + 10_000;
  const messages = bau.state(
    Array.from({ length: newest - oldest }, (_, index) =>
      createMessage(oldest + index)
    )
  );

  // The time spent in the frame of an update: bau, the layout of the list
  // and its render
  const lastUpdate = bau.state("");
  const measure = (label: string) =>
    requestAnimationFrame((start) => {
      lastUpdate.val = \`\${label} in \${(performance.now() - start).toFixed(
        1
      )}ms\`;
    });

  const loadOlder = () => {
    const older = Array.from({ length: 100 }, (_, index) =>
      createMessage(oldest - 100 + index)
    );
    oldest -= 100;
    // In place: faster than a spread of the whole array
    messages.val.unshift(...older);
    measure("100 older messages loaded");
  };

  // The reply, streamed word by word: its row grows, the thread follows
  const send = (event: SubmitEvent) => {
    event.preventDefault();
    const form = event.currentTarget as HTMLFormElement;
    const prompt = form.elements.namedItem("prompt") as HTMLTextAreaElement;
    if (!prompt.value.trim()) return;
    const reply = bau.state("");
    messages.val.push(
      { id: newest++, role: "user", text: prompt.value },
      { id: newest++, role: "assistant", text: reply }
    );
    measure("Message sent");
    form.reset();
    let count = 0;
    const timer = setInterval(() => {
      reply.val += \`\${count ? " " : ""}\${
        words[(newest + count) % words.length]
      }\`;
      if (++count == 80) clearInterval(timer);
    }, 40);
  };

  const Item = ({ role, text, code: source, tools }: Message) =>
    div(
      { class: ["message", role] },
      tools &&
        details(
          summary(\`\${tools.length} tool call\${tools.length > 1 ? "s" : ""}\`),
          tools.map((tool) => div(tool))
        ),
      p(text),
      source && pre(code(source))
    );

  const Example = () =>
    section(
      { class: className },
      div(
        { class: "toolbar" },
        Button(
          {
            onclick: () =>
              scrollToIndex({
                index: messages.val.length - 1,
                align: 1,
                smooth: true,
              }),
            disabled: () => isAtEnd.val,
          },
          "Latest"
        ),
        div(
          { class: "stats" },
          () =>
            \`\${messages.val.length.toLocaleString()} messages\${
              lastUpdate.val ? \`, \${lastUpdate.val}\` : ""
            }\`
        )
      ),
      VirtualList({
        class: "thread",
        items: messages,
        Item,
        // Scrolled near the top: the older messages
        onStartReached: loadOlder,
        "aria-label": "Thread",
      }),
      form(
        { onsubmit: send },
        textarea({
          name: "prompt",
          rows: 2,
          placeholder: "Ask something",
          "aria-label": "Message",
        }),
        Button({ type: "submit" }, "Send")
      )
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i,p:a,pre:o,code:s,details:c,summary:l,form:u,textarea:d}=t.tags,{VirtualList:f,scrollToIndex:p,isAtEnd:m}=on(e,{key:e=>e.id,estimatedItemHeight:120,anchor:{size:!0,data:!0,end:`smooth`}}),{Button:h}=q(e,{variant:`outline`}),g=n`
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
    & .thread {
      height: 28rem;
    }
    & .message {
      width: 100%;
      padding: 0.5rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    & .message p {
      margin: 0;
      line-height: 1.5;
    }
    & .user {
      align-items: flex-end;
    }
    & .user p {
      max-width: 80%;
      padding: 0.5rem 0.75rem;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-100);
    }
    & pre {
      margin: 0;
      padding: 0.5rem 0.75rem;
      overflow-x: auto;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-200);
      font-size: 0.85rem;
    }
    & details {
      font-size: 0.85rem;
      color: var(--color-content-secondary);
    }
    & summary {
      cursor: pointer;
    }
    & .toolbar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem;
    }
    & .stats {
      font-size: 0.85rem;
      color: var(--color-content-secondary);
    }
    & form {
      display: flex;
      flex-direction: row;
      gap: 0.5rem;
      align-items: flex-end;
    }
    & textarea {
      flex-grow: 1;
      resize: vertical;
      font: inherit;
      padding: 0.5rem;
    }
  `,_=`the list renders only the rows in view so the thread stays fast with thousands of messages each row is measured once shown and the scroll follows`.split(` `),v=(e,t)=>Array.from({length:t},(t,n)=>_[(e*7+n*3)%_.length]).join(` `),y=[`src/thread.ts`,`src/list.ts`,`src/store.ts`,`README.md`],b=e=>e%2?{id:e,role:`assistant`,text:`${v(e,12+e%50)}.`,code:e%5==1?`const rows = ${e%30};\nfor (const row of list.slice(0, rows)) {\n  render(row);\n}`:void 0,tools:e%3==1?y.slice(0,1+e%y.length).map(e=>`Read ${e}`):void 0}:{id:e,role:`user`,text:`${v(e,4+e%20)}?`},x=1e5,S=x+1e4,C=t.state(Array.from({length:S-x},(e,t)=>b(x+t))),w=t.state(``),T=e=>requestAnimationFrame(t=>{w.val=`${e} in ${(performance.now()-t).toFixed(1)}ms`}),E=()=>{let e=Array.from({length:100},(e,t)=>b(x-100+t));x-=100,C.val.unshift(...e),T(`100 older messages loaded`)},D=e=>{e.preventDefault();let n=e.currentTarget,r=n.elements.namedItem(`prompt`);if(!r.value.trim())return;let i=t.state(``);C.val.push({id:S++,role:`user`,text:r.value},{id:S++,role:`assistant`,text:i}),T(`Message sent`),n.reset();let a=0,o=setInterval(()=>{i.val+=`${a?` `:``}${_[(S+a)%_.length]}`,++a==80&&clearInterval(o)},40)},O=({role:e,text:t,code:n,tools:r})=>i({class:[`message`,e]},r&&c(l(`${r.length} tool call${r.length>1?`s`:``}`),r.map(e=>i(e))),a(t),n&&o(s(n)));return{Example:()=>r({class:g},i({class:`toolbar`},h({onclick:()=>p({index:C.val.length-1,align:1,smooth:!0}),disabled:()=>m.val},`Latest`),i({class:`stats`},()=>`${C.val.length.toLocaleString()} messages${w.val?`, ${w.val}`:``}`)),f({class:`thread`,items:C,Item:O,onStartReached:E,"aria-label":`Thread`}),u({onsubmit:D},d({name:`prompt`,rows:2,placeholder:`Ask something`,"aria-label":`Message`}),h({type:`submit`},`Send`)))}}}]},Aa=e=>{let{PageExample:t}=$(e);return{VirtualListExamples:()=>t(ka)}},ja=8,Ma=4,Na=0;function Pa(e,t={}){let{bau:n,css:r,window:i}=e,{div:a,img:o,span:s}=n.tags,c=r`
    /* The image in the middle, while smaller than the frame */
    display: flex;
    position: relative;
    overflow: auto;
    overscroll-behavior: contain;
    height: 20rem;
    box-sizing: border-box;
    border-radius: var(--global-radius);
    cursor: zoom-in;
    &.outline {
      border: 1px solid var(--color-border-subtle);
    }
    &.solid {
      background-color: var(--accent-lightest);
    }
    &.zoomed {
      cursor: grab;
    }
    &.dragging {
      cursor: grabbing;
    }
    &:focus-visible {
      outline: 2px solid var(--color-primary);
      outline-offset: -2px;
    }
    & img {
      display: block;
      flex-shrink: 0;
      margin: auto;
      max-width: none;
      user-select: none;
    }
    /* Read by the screen readers only */
    & :is(.status, .hint) {
      position: absolute;
      width: 1px;
      height: 1px;
      overflow: hidden;
      clip-path: inset(50%);
      white-space: nowrap;
    }
  `;function l({size:e=t.size??`md`,variant:r=t.variant??`outline`,color:l=t.color??`neutral`,src:u,alt:d,...f}){let p=1,m=1,h,g,_=!1,v=n.state(!1),y=n.state(!1),b=n.state(100),x,S=`zoomable-image-hint-${++Na}`,C=()=>{k.style.width=`${h.width*m*p}px`,k.style.height=`${h.height*m*p}px`,v.val=p>1,b.val=Math.round(p*100)},w=()=>{if(!h)return;let{clientWidth:e,clientHeight:t}=A;m=Math.min(1,e/h.width,t/h.height),p=1,C()},T=({value:e,x:t,y:n})=>{let r=Math.min(ja,Math.max(1,e));if(!h||r==p)return;let i=A.getBoundingClientRect(),a=t===void 0?A.clientWidth/2:t-i.left-A.clientLeft,o=n===void 0?A.clientHeight/2:n-i.top-A.clientTop,s=(A.scrollLeft+a-k.offsetLeft)/p,c=(A.scrollTop+o-k.offsetTop)/p;p=r,C(),A.scrollLeft=k.offsetLeft+s*p-a,A.scrollTop=k.offsetTop+c*p-o},E=()=>T({value:p>1?1:2}),D={Enter:E," ":E,"+":()=>T({value:p*1.5}),"=":()=>T({value:p*1.5}),"-":()=>T({value:p/1.5}),0:()=>T({value:1})},O=e=>{g?.pointerId===e.pointerId&&(g=void 0,y.val=!1)},k=o({src:u,alt:d,draggable:!1,onload:()=>{h={width:k.naturalWidth,height:k.naturalHeight},w()}}),A=a({role:`region`,"aria-label":`${d}, zoomable image`,tabindex:0,"aria-describedby":S,...f,class:()=>[`zoomableImage`,c,l,r,e,v.val&&`zoomed`,y.val&&`dragging`,t.class,f.class],onclick:e=>{_?_=!1:e.detail>1||T({value:p>1?1:2,x:e.clientX,y:e.clientY})},onwheel:e=>{e.ctrlKey&&e.deltaY&&(e.preventDefault(),T({value:p*Math.exp(-e.deltaY*.01),x:e.clientX,y:e.clientY}))},onkeydown:e=>{if(e.ctrlKey||e.metaKey||e.altKey)return;let t=D[e.key];t&&(e.preventDefault(),e.repeat||t())},onpointerdown:e=>{_=!1,e.pointerType==`mouse`&&e.button==0&&p!=1&&(g={pointerId:e.pointerId,x:e.clientX,y:e.clientY,left:A.scrollLeft,top:A.scrollTop},A.setPointerCapture(e.pointerId),y.val=!0)},onpointermove:e=>{if(g?.pointerId!==e.pointerId)return;let t=e.clientX-g.x,n=e.clientY-g.y;Math.hypot(t,n)>Ma&&(_=!0),A.scrollLeft=g.left-t,A.scrollTop=g.top-n},onpointerup:O,onlostpointercapture:O,bauMounted:e=>{x=new i.ResizeObserver(w),x.observe(A),f.bauMounted?.(e)},bauUnmounted:e=>{x.disconnect(),f.bauUnmounted?.(e)}},k,s({id:S,class:`hint`},`Enter or click to zoom in or fit, + and - to zoom, 0 to fit. Ctrl and scroll, or pinch, to zoom; drag to pan.`),s({class:`status`,"aria-live":`polite`},()=>`${b.val}% zoom`));return A}return{ZoomableImage:l}}var Fa=()=>{let e=document.createElement(`canvas`);e.width=1600,e.height=1e3;let t=e.getContext(`2d`);t.fillStyle=`#fff`,t.fillRect(0,0,1600,1e3),t.strokeStyle=`#e4e4e7`;for(let e=0;e<=1600;e+=40)t.beginPath(),t.moveTo(e,0),t.lineTo(e,1e3),t.stroke();for(let e=0;e<=1e3;e+=40)t.beginPath(),t.moveTo(0,e),t.lineTo(1600,e),t.stroke();t.strokeStyle=`#2563eb`,t.lineWidth=3,t.beginPath();for(let e=0;e<=1600;e+=8){let n=500-300*Math.sin(e/160)*Math.exp(-e/2e3);e?t.lineTo(e,n):t.moveTo(e,n)}t.stroke(),t.fillStyle=`#18181b`,t.font=`11px sans-serif`;for(let e=80;e<1600;e+=160){let n=500-300*Math.sin(e/160)*Math.exp(-e/2e3);t.fillText(`t=${e} y=${Math.round(n)}`,e+6,n-6)}return e.toDataURL()},Ia={title:`Zoomable Image`,package:`zoomableImage`,description:`The zoomable image fits an image in its frame. A click zooms in at its point, or back to fit; ctrl and the wheel or a pinch of the trackpad zoom, the mouse drags it. With the keyboard: Enter, + and -, 0 to fit, the arrows scroll.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/zoomableImage/zoomableImage.js`,importStatement:`import zoomableImage from "@grucloud/bau-ui/zoomableImage";`,examples:[{title:`Chart`,description:`A chart of 1600 x 1000 px: its labels read once zoomed.`,code:`import zoomableImage from "@grucloud/bau-ui/zoomableImage";
import { Context } from "@grucloud/bau-ui/context";

// A chart of 1600 x 1000 px, its labels too small to read at fit
const drawChart = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1600;
  canvas.height = 1000;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 1600, 1000);
  ctx.strokeStyle = "#e4e4e7";
  for (let x = 0; x <= 1600; x += 40) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 1000);
    ctx.stroke();
  }
  for (let y = 0; y <= 1000; y += 40) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(1600, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#2563eb";
  ctx.lineWidth = 3;
  ctx.beginPath();
  for (let x = 0; x <= 1600; x += 8) {
    const y = 500 - 300 * Math.sin(x / 160) * Math.exp(-x / 2000);
    x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = "#18181b";
  ctx.font = "11px sans-serif";
  for (let x = 80; x < 1600; x += 160) {
    const y = 500 - 300 * Math.sin(x / 160) * Math.exp(-x / 2000);
    ctx.fillText(\`t=\${x} y=\${Math.round(y)}\`, x + 6, y - 6);
  }
  return canvas.toDataURL();
};

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { ZoomableImage } = zoomableImage(context);
  const src = drawChart();

  const Example = () =>
    section(
      ZoomableImage({
        src,
        alt: "Damped wave chart",
        style: "height: 24rem; max-width: 40rem",
      })
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{ZoomableImage:r}=Pa(e),i=Fa();return{Example:()=>n(r({src:i,alt:`Damped wave chart`,style:`height: 24rem; max-width: 40rem`}))}}}]},La=e=>{let{PageExample:t}=$(e);return{ZoomableImageExamples:()=>t(Ia)}},Ra={added:[`A`,`Added`],modified:[`M`,`Modified`],deleted:[`D`,`Deleted`],renamed:[`R`,`Renamed`],untracked:[`U`,`Untracked`]},za=e=>{let t={path:``,folders:new Map,files:[]};for(let n of e){let e=n.path.split(`/`),r=t;for(let t of e.slice(0,-1)){let e=r.folders.get(t);e||(e={name:t,path:`${r.path}${t}/`,folders:new Map,files:[]},r.folders.set(t,e)),r=e}r.files.push({...n,name:e.at(-1)})}return t},Ba=(e,t)=>e.name.localeCompare(t.name,void 0,{numeric:!0}),Va=({root:e,collapsed:t})=>{let n=[],r=(e,i,a)=>{for(let o of[...e.folders.values()].sort(Ba)){let e=o.name;for(;o.files.length==0&&o.folders.size==1;)o=o.folders.values().next().value,e=`${e}/${o.name}`;n.push({path:o.path,name:e,depth:i,folder:!0,parent:a}),t.has(o.path)||r(o,i+1,o.path)}for(let t of[...e.files].sort(Ba))n.push({...t,depth:i,parent:a})};return r(e,0,void 0),n};function Ha(e,t={}){let{bau:n,css:r,window:i}=e,{div:a,span:o,ul:s,li:c,button:l}=n.tags,u=r`
    display: flex;
    flex-direction: column;
    min-height: 0;
    border-radius: var(--global-radius);
    &.outline {
      border: 1px solid var(--color-border-subtle);
    }
    &.solid {
      background-color: var(--accent-lightest);
    }
    & > header {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.25rem 0.5rem;
      border-bottom: 1px solid var(--color-border-subtle);
      font-size: 0.85rem;
      & .count {
        margin-left: auto;
        color: var(--color-content-secondary);
        font-variant-numeric: tabular-nums;
      }
      & button {
        border: none;
        background: none;
        color: inherit;
        cursor: pointer;
        padding: 0.25rem;
        border-radius: var(--global-radius);
        &:hover {
          background-color: var(--color-emphasis-100);
        }
      }
    }
    & > ul {
      list-style: none;
      margin: 0;
      padding: 0.25rem 0;
      overflow: auto;
      flex-grow: 1;
      /* Shrinks to the height of the tree: scrolls */
      min-height: 0;
      font-size: 0.85rem;
    }
    & li {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      padding: 0.125rem 0.5rem 0.125rem calc(0.5rem + var(--depth) * 0.75rem);
      cursor: pointer;
      white-space: nowrap;
      &:hover {
        background-color: var(--color-emphasis-100);
      }
      &[aria-selected="true"] {
        background-color: var(--color-emphasis-200);
      }
      &:focus-visible {
        outline: 2px solid var(--color-primary);
        outline-offset: -2px;
      }
      & .chevron {
        display: inline-block;
        width: 1rem;
        text-align: center;
        transition: transform var(--transition-fast) linear;
      }
      &[aria-expanded="true"] .chevron {
        transform: rotate(90deg);
      }
      & .name {
        overflow: hidden;
        text-overflow: ellipsis;
        flex-grow: 1;
      }
      & .status {
        font-weight: var(--font-weight-semibold);
        font-size: 0.75rem;
      }
      &.added .status,
      &.untracked .status {
        color: var(--color-success);
      }
      &.modified .status {
        color: var(--color-warning);
      }
      &.deleted .status {
        color: var(--color-danger);
      }
      &.deleted .name {
        text-decoration: line-through;
      }
      &.renamed .status {
        color: var(--color-primary);
      }
    }
  `,d=new Set,f=n.state(0),p=n.state(null),m=n.state(null),h,g=e=>e.slice(0,e.lastIndexOf(`/`,e.length-2)+1),_=()=>{let e=Va({root:h.root,collapsed:d});h.rows.val=e,f.val++;let t=new Set(e.map(e=>e.path)),n=m.val;for(;n&&!t.has(n);)n=g(n);m.val=n||null},v=()=>{let e=[],t=n=>{for(let r of n.folders.values())e.push(r.path),t(r)};return t(h.root),e},y=()=>{d.clear(),_()},b=()=>{for(let e of v())d.add(e);_()},x=e=>[...h.element.querySelectorAll(`li`)].find(t=>t.dataset.path===e),S=e=>{let t=!1;for(let n=e.indexOf(`/`);n>=0;n=e.indexOf(`/`,n+1))t=d.delete(e.slice(0,n+1))||t;t&&_(),p.val=e,m.val=e,i.requestAnimationFrame(()=>x(e)?.scrollIntoView({block:`nearest`}))};function C({size:e=t.size??`md`,variant:r=t.variant??`outline`,color:i=t.color??`neutral`,entries:g,onSelect:v,title:C=`Files`,"aria-label":w=C,...T}){let E=za(g),D=n.state(Va({root:E,collapsed:d}));h={root:E,rows:D},D.val.some(e=>e.path===m.val)||(m.val=null);let O=()=>(f.val,d.size==0),k=e=>{d.has(e)?d.delete(e):d.add(e),_()},A=e=>{m.val=e,x(e)?.focus()},j=e=>{let t=D.val,n=t.findIndex(t=>t.path===e.target.dataset.path),r=t[n],i=r.folder&&!d.has(r.path),a={ArrowDown:()=>t[n+1]&&A(t[n+1].path),ArrowUp:()=>t[n-1]&&A(t[n-1].path),Home:()=>A(t[0].path),End:()=>A(t.at(-1).path),ArrowRight:()=>r.folder&&(i?A(t[n+1].path):k(r.path)),ArrowLeft:()=>i?k(r.path):r.parent!==void 0&&A(r.parent),Enter:()=>M(r)," ":()=>M(r)}[e.key];a&&(e.preventDefault(),a())},M=e=>{if(e.folder)return k(e.path);S(e.path),v?.(e.path)},N=e=>{let{path:t,name:n,depth:r,folder:i,status:a}=e,[s,l]=Ra[a]??[];return c({role:`treeitem`,"data-path":t,class:a,style:`--depth: ${r}`,title:t,"aria-level":r+1,"aria-expanded":i?()=>(f.val,!d.has(t)):void 0,"aria-selected":i?void 0:()=>p.val===t,tabindex:()=>(m.val??D.val[0]?.path)===t?0:-1,onclick:()=>{m.val=t,M(e)}},o({class:`chevron`,"aria-hidden":`true`},i?`›`:``),o({class:`name`},n),s&&o({class:`status`,title:l},s))};return h.element=a({...T,class:[`fileTree`,u,i,r,e,t.class,T.class]},n.tags.header(o(C),o({class:`count`},g.length),E.folders.size>0&&l({type:`button`,onclick:()=>O()?b():y(),"aria-label":()=>O()?`Collapse all folders`:`Expand all folders`,title:()=>O()?`Collapse all folders`:`Expand all folders`},()=>O()?`⊟`:`⊞`)),n.loop(D,s({role:`tree`,"aria-label":w,onkeydown:j}),N,{key:e=>e.path})),h.element}return{FileTree:C,select:S,selectedPath:p,expandAll:y,collapseAll:b}}var Ua={title:`File Tree`,package:`fileTree`,description:`The file tree shows files by folder, the changed files of a diff with their status for instance. It is a tree for the keyboard and the screen readers.`,sourceCodeUrl:`https://github.com/grucloud/bau/blob/main/bau-ui/fileTree/fileTree.js`,importStatement:`import fileTree from "@grucloud/bau-ui/fileTree";`,examples:[{title:`Diff file tree`,description:`The files of a diff, with their status. The factory returns the tree and its control: select picks a file from the page, opening its folders.`,code:`import fileTree, { FileTreeEntry } from "@grucloud/bau-ui/fileTree";
import button from "@grucloud/bau-ui/button";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau, css } = context;
  const { section, div, p, pre } = bau.tags;

  // The tree and its control: select drives it from the page
  const { FileTree, select, selectedPath } = fileTree(context);
  const { Button } = button(context, { variant: "outline" });

  // The files of a diff
  const entries: FileTreeEntry[] = [
    { path: "bau-ui/fileTree/fileTree.js", status: "added" },
    { path: "bau-ui/fileTree/index.d.ts", status: "added" },
    { path: "bau-ui/virtualList/virtualList.js", status: "modified" },
    { path: "bau-ui/test/fileTree.test.js", status: "added" },
    { path: "bau-ui/treeView/old.js", status: "deleted" },
    { path: "bau/bau.js", status: "modified" },
    { path: "docs/components/file-tree.md", status: "renamed" },
    { path: "README.md", status: "modified" },
  ];
  const statusOf = (path: string) =>
    entries.find((entry) => entry.path === path)?.status;

  // The next or previous file, in the order of the diff
  const move = (step: number) => {
    const index = entries.findIndex(({ path }) => path === selectedPath.val);
    const next = entries[(index + step + entries.length) % entries.length];
    select(next.path);
  };

  const className = css\`
    display: grid;
    grid-template-columns: 16rem 1fr;
    gap: 1rem;
    height: 20rem;
    & .diff {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      min-width: 0;
    }
    & .toolbar {
      display: flex;
      gap: 0.5rem;
    }
    & pre {
      margin: 0;
      padding: 0.5rem;
      flex-grow: 1;
      overflow: auto;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-100);
    }
  \`;

  const Example = () =>
    section(
      { class: className },
      // The file selected, by the user or with select: shown on the right,
      // from selectedPath
      FileTree({ entries, title: "Changed files" }),
      div(
        { class: "diff" },
        div(
          { class: "toolbar" },
          Button({ onclick: () => move(-1) }, "Previous file"),
          Button({ onclick: () => move(1) }, "Next file")
        ),
        p(() =>
          selectedPath.val
            ? \`\${selectedPath.val}: \${statusOf(selectedPath.val)}\`
            : "Select a file"
        ),
        pre(() => (selectedPath.val ? \`@@ -1,3 +1,4 @@\\n  …\\n+ …\\n  …\` : ""))
      )
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t,css:n}=e,{section:r,div:i,p:a,pre:o}=t.tags,{FileTree:s,select:c,selectedPath:l}=Ha(e),{Button:u}=q(e,{variant:`outline`}),d=[{path:`bau-ui/fileTree/fileTree.js`,status:`added`},{path:`bau-ui/fileTree/index.d.ts`,status:`added`},{path:`bau-ui/virtualList/virtualList.js`,status:`modified`},{path:`bau-ui/test/fileTree.test.js`,status:`added`},{path:`bau-ui/treeView/old.js`,status:`deleted`},{path:`bau/bau.js`,status:`modified`},{path:`docs/components/file-tree.md`,status:`renamed`},{path:`README.md`,status:`modified`}],f=e=>d.find(t=>t.path===e)?.status,p=e=>{let t=d.findIndex(({path:e})=>e===l.val),n=d[(t+e+d.length)%d.length];c(n.path)},m=n`
    display: grid;
    grid-template-columns: 16rem 1fr;
    gap: 1rem;
    height: 20rem;
    & .diff {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      min-width: 0;
    }
    & .toolbar {
      display: flex;
      gap: 0.5rem;
    }
    & pre {
      margin: 0;
      padding: 0.5rem;
      flex-grow: 1;
      overflow: auto;
      border-radius: var(--global-radius);
      background-color: var(--color-emphasis-100);
    }
  `;return{Example:()=>r({class:m},s({entries:d,title:`Changed files`}),i({class:`diff`},i({class:`toolbar`},u({onclick:()=>p(-1)},`Previous file`),u({onclick:()=>p(1)},`Next file`)),a(()=>l.val?`${l.val}: ${f(l.val)}`:`Select a file`),o(()=>l.val?`@@ -1,3 +1,4 @@
  …
+ …
  …`:``)))}}},{title:`Project files`,description:`Files without status. A folder holding a single folder is shown with it.`,code:`import fileTree from "@grucloud/bau-ui/fileTree";
import { Context } from "@grucloud/bau-ui/context";

export default (context: Context) => {
  const { bau } = context;
  const { section } = bau.tags;

  const { FileTree } = fileTree(context);

  // No status: the files of a project
  const entries = [
    "index.html",
    "package.json",
    "src/main.ts",
    "src/routes.ts",
    "src/stores/dataStore.ts",
    "src/stores/routerStore.ts",
    "src/ui/layoutApp.ts",
    "src/ui/pageHome.ts",
    "src/ui/pageFeed.ts",
    "src/ui/components/icon.ts",
    "public/assets/images/logo.svg",
  ].map((path) => ({ path }));

  const Example = () =>
    section(
      FileTree({
        entries,
        title: "Project",
        style: "height: 20rem; width: 18rem",
      })
    );

  return { Example };
};
`,createComponent:e=>{let{bau:t}=e,{section:n}=t.tags,{FileTree:r}=Ha(e),i=[`index.html`,`package.json`,`src/main.ts`,`src/routes.ts`,`src/stores/dataStore.ts`,`src/stores/routerStore.ts`,`src/ui/layoutApp.ts`,`src/ui/pageHome.ts`,`src/ui/pageFeed.ts`,`src/ui/components/icon.ts`,`public/assets/images/logo.svg`].map(e=>({path:e}));return{Example:()=>n(r({entries:i,title:`Project`,style:`height: 20rem; width: 18rem`}))}}}]},Wa=e=>{let{PageExample:t}=$(e);return{FileTreeExamples:()=>t(Ua)}},Ga=(e,t)=>{let{bau:n}=e,{div:r,p:i}=n.tags,{Tabs:a}=Di(e,{tabDefs:[{name:`Tab1`,Header:()=>`TAB 1`,Content:()=>r(i(`My Tab 1 Content`))},{name:`Tab2`,Header:()=>`TAB 2`,Content:()=>r(i(`My tab 2 Content`))}],...t});return{TabsGridItem:e=>a(e)}},Ka=e=>{let{bau:t}=e,{div:n,img:r}=t.tags,{Carousel:i}=Vt(e),a=[{src:`https://picsum.photos/seed/bau/200/200`}],o=({src:e})=>r({src:e,alt:`A photo`,width:200}),s=()=>n(`Previous`),c=()=>n(`Next`);return{GridItem:e=>i({...e,slides:a,Slide:o,Next:c,Previous:s})}},qa=e=>{let{bau:t}=e,{div:n}=t.tags,{Collapsible:r}=We(e),{Button:i}=q(e);return{GridItem:({color:e,variant:t,...a})=>r({...a,Header:()=>i({color:e,variant:t},`Header`),Content:()=>n(`Content`)})}},Ja=(e,t)=>{let{bau:n,css:r}=e,{div:i,span:a}=n.tags,{MultiSelect:o}=Dr(e,t),s=[{group:`EC2`},{group:`ECS`},{group:`RDS`},{group:`AccessAnalyzer`},{group:`ACM`},{group:`Account`}],c=e=>i({class:r`
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 0.5rem;
        `},a(e.group));return{GridItem:e=>o({...e,options:s,Option:c,getOptionValue:({group:e})=>e,getOptionLabel:({group:e})=>e,label:`Select services`})}},Ya=e=>{let{PaginationNavigation:t}=Mr(e),n={next:{name:`next page`,label:`My Next Page`,href:`#next`},previous:{name:`previous page`,label:`My Previous Page`,href:`#previous`}};return{GridItem:e=>t({...e,data:n})}},Xa=e=>{let{bau:t}=e,{section:n,p:r}=t.tags,{Stepper:i}=hi(e),a=[`1`,`2`,`3`].map(e=>({name:`step${e}`,Header:()=>`Step ${e}`,Content:()=>r(`The content of step ${e}`)}));return{GridItem:(e,{index:t})=>n(i({...e,stepperDefs:a,stepperName:`gallery-${t}`}))}},Za=e=>{let{bau:t}=e,{section:n,article:r,h2:i,h3:a}=t.tags,{TableOfContent:o}=Le(e);return{GridItem:(e,{index:t})=>{let s=e=>`toc-${t}-${e}`,c=r(i({id:s(`intro`)},`Intro`),a({id:s(`setup`)},`Setup`),i({id:s(`usage`)},`Usage`));return n(o({...e,contentEl:c}))}}},Qa=(e,t)=>{let{TextareaAutosize:n}=Qi(e,t);return{GridItem:e=>n({...e})}},$a=e=>{let{bau:t,css:n,config:r}=e,{section:i,div:a,h1:o,h2:s,p:c,ul:l,li:u,a:d}=t.tags,{ComponentGrid:f}=Re(e),{Button:p}=q(e),m=[{name:`Accordion`,Item:Ke(e).GridItem},{name:`Alert`,Item:et(e).GridItem},{name:`Autocomplete`,Item:vt(e).GridItem},{name:`Avatar`,Item:ut(e).GridItem},{name:`Badge`,Item:Ct(e).GridItem},{name:`Breadcrumbs`,Item:Dt(e).GridItem},{name:`Button`,Item:At(e).GridItem},{name:`Button Group`,Item:Pt(e).GridItem},{name:`Calendar`,Item:Rt(e).GridItem},{name:`Carousel`,Item:Ka(e).GridItem},{name:`Checkbox`,Item:Xt(e).GridItem},{name:`Chip`,Item:Kt(e).GridItem},{name:`Collapsible`,Item:qa(e).GridItem},{name:`DrillDown Menu`,Item:Fn(e,{base:`/components`,hashBased:!0}).GridItem},{name:`Dropdown Menu`,Item:Mn(e).GridItem},{name:`File Input`,Item:zn(e).GridItem},{name:`Input`,Item:Kn(e).GridItem},{name:`Input Search`,Item:Yn(e).GridItem},{name:`Linear Progress`,Item:fr(e).GridItem},{name:`List`,Item:yr(e).GridItem},{name:`Loading Button`,Item:hr(e).GridItem},{name:`Modal`,Item:wr(e).GridItem},{name:`Multi Select`,Item:Ja(e).GridItem},{name:`Pagination Navigation`,Item:Ya(e).GridItem},{name:`Radio Button`,Item:Rr(e).GridItem},{name:`Select`,Item:Jr(e).GridItem},{name:`Select Native`,Item:Qr(e).GridItem},{name:`Slider`,Item:ii(e).GridItem},{name:`Spinner`,Item:si(e).GridItem},{name:`Stepper`,Item:Xa(e).GridItem},{name:`Switch`,Item:Ci(e).GridItem},{name:`Table Of Content`,Item:Za(e).GridItem},{name:`Tabs`,Item:Ga(e).TabsGridItem},{name:`Textarea Autosize`,Item:Qa(e).GridItem},{name:`Theme Switch`,Item:ba(e).GridItem},{name:`Toggle`,Item:ca(e).GridItem},{name:`Toggle Group`,Item:fa(e).GridItem},{name:`Tooltip`,Item:_a(e).GridItem},{name:`Tree View`,Item:Ea(e).GridItem}],h=[it,ot,rn,xn,wn,Dn,Ua,Wn,$n,lr,Fr,Ar,Hr,Gr,ti,Wi,Xi,aa,ka,Ia].map(t=>({name:t.title,href:`${r.base}/components/${t.package}`,Example:t.examples[0].createComponent(e).Example})),g=[...m,...h].sort((e,t)=>e.name.localeCompare(t.name)),_=n`
    border: 1px dotted var(--color-emphasis-400);
    padding: 1rem;
    margin: 1rem;
  `,v=e=>l({class:n`
          display: inline-flex;
          flex-wrap: wrap;
          gap: 1rem;
          list-style: none;
          padding: 1rem;
        `},e.map(({name:e})=>u(p({color:`primary`,variant:`solid`,href:`#${e}`,size:`sm`},e))));return{Gallery:()=>i({class:n`
          overflow-y: scroll;
        `},o(`Bau Component Gallery`),c(`This page displays the components, in their colors and variants when they have some.`),v(g),g.map(({name:e,Item:t,href:n,Example:r})=>a({id:e,class:_},t?f({name:e,Item:t}):[s(d({href:n},e)),r({})])))}},eo=e=>{let{bau:t,tr:n}=e,{div:r}=t.tags;return{path:`.*`,action:()=>({title:()=>n(`Page Not Found`),component:()=>r(`Not Found`)})}},to=({context:e,LayoutDefault:t})=>{let{Gallery:n}=$a(e);return[{path:``,layout:t,children:[{path:``,action:()=>({title:()=>`Bau UI`,component:xe(e).Main})},{path:`GettingStarted`,action:()=>({title:()=>`Getting Started`,component:Fe(e).GettingStarted})},{path:`components`,action:()=>({title:()=>`Component`,component:n}),children:[{path:`accordion`,action:()=>({title:()=>`Accordion`,component:Ze(e).AccordionExamples})},{path:`alert`,action:()=>({title:()=>`Alert`,component:nt(e).AlertExamples})},{path:`alertStack`,action:()=>({title:()=>`Alert Stack`,component:at(e).AlertStackExamples})},{path:`animate`,action:()=>({title:()=>`Animate`,component:st(e).AnimateExamples})},{path:`autocomplete`,action:()=>({title:()=>`Autocomplete`,component:xt(e).AutocompleteExamples})},{path:`avatar`,action:()=>({title:()=>`Avatar`,component:ft(e).AvatarExamples})},{path:`badge`,action:()=>({title:()=>`Badge`,component:Tt(e).BadgeExamples})},{path:`breadcrumb`,action:()=>({title:()=>`Breadcrumb`,component:kt(e).BreadcrumbExamples})},{path:`button`,action:()=>({title:()=>`Button`,component:Mt(e).ButtonExamples})},{path:`buttonGroup`,action:()=>({title:()=>`Button Group`,component:It(e).ButtonGroupExamples})},{path:`calendar`,action:()=>({title:()=>`Calendar`,component:Bt(e).CalendarExamples})},{path:`carousel`,action:()=>({title:()=>`Carousel`,component:Wt(e).CarouselExamples})},{path:`chip`,action:()=>({title:()=>`Chip`,component:Jt(e).ChipExamples})},{path:`checkbox`,action:()=>({title:()=>`Checkbox`,component:Qt(e).CheckboxExamples})},{path:`collapsible`,action:()=>({title:()=>`Collapsible`,component:en(e).CollapsibleExamples})},{path:`copyButton`,action:()=>({title:()=>`Copy Button`,component:an(e).CopyButtonExamples})},{path:`dataTable`,action:()=>({title:()=>`Data Table`,component:Sn(e).DataTableExamples})},{path:`divider`,action:()=>({title:()=>`Divider`,component:Tn(e).DividerExamples})},{path:`drawer`,action:()=>({title:()=>`Drawer`,component:On(e).DrawerExamples})},{path:`dropdownMenu`,action:()=>({title:()=>`Dropdown Menu `,component:Pn(e).DropdownMenuExamples})},{path:`drillDownMenu`,action:()=>({title:()=>`DrillDown Menu`,component:Ln(e).DrillDownMenuExamples})},{path:`fileInput`,action:()=>({title:()=>`File Input`,component:Vn(e).FileInputExamples})},{path:`form`,action:()=>({title:()=>`Form`,component:Gn(e).FormExamples})},{path:`input`,action:()=>({title:()=>`Input`,component:Jn(e).InputExamples})},{path:`inputSearch`,action:()=>({title:()=>`Input Search`,component:Zn(e).InputSearchExamples})},{path:`keyValueList`,action:()=>({title:()=>`Key Value List`,component:er(e).KeyValueListExamples})},{path:`lazy`,action:()=>({title:()=>`Lazy`,component:ur(e).LazyExamples})},{path:`linearProgress`,action:()=>({title:()=>`Linear Progress`,component:mr(e).LinearProgressExamples})},{path:`list`,action:()=>({title:()=>`List`,component:Sr(e).ListExamples})},{path:`loadingButton`,action:()=>({title:()=>`Loading Button`,component:_r(e).LoadingButtonExamples})},{path:`modal`,action:()=>({title:()=>`Modal`,component:Er(e).ModalExamples})},{path:`multiSelect`,action:()=>({title:()=>`Multi Select`,component:kr(e).MultiSelectExamples})},{path:`paginationNavigation`,action:()=>({title:()=>`Pagination Navigation`,component:Pr(e).PaginationNavigationExamples})},{path:`paper`,action:()=>({title:()=>`Paper`,component:Ir(e).PaperExamples})},{path:`popover`,action:()=>({title:()=>`Popover`,component:jr(e).PopoverExamples})},{path:`radioButton`,action:()=>({title:()=>`Radio Button`,component:Br(e).RadioButtonExamples})},{path:`radioButtonGroup`,action:()=>({title:()=>`Radio Button Group`,component:Ur(e).RadioButtonGroupExamples})},{path:`select`,action:()=>({title:()=>`Select`,component:Xr(e).SelectExamples})},{path:`resizable`,action:()=>({title:()=>`Resizable`,component:Kr(e).ResizableExamples})},{path:`selectNative`,action:()=>({title:()=>`Select Native`,component:ei(e).SelectNativeExamples})},{path:`skeleton`,action:()=>({title:()=>`Skeleton`,component:ni(e).SkeletonExamples})},{path:`slider`,action:()=>({title:()=>`Slider`,component:oi(e).SliderExamples})},{path:`spinner`,action:()=>({title:()=>`Spinner`,component:li(e).SpinnerExamples})},{path:`stepper`,action:()=>({title:()=>`Stepper`,component:xi(e).StepperExamples})},{path:`switch`,action:()=>({title:()=>`Switch`,component:Ti(e).SwitchExamples})},{path:`table`,action:()=>({title:()=>`Table`,component:Gi(e).TableExamples})},{path:`tableOfContent`,action:()=>({title:()=>`Table`,component:qi(e).TableOfContentExamples})},{path:`tablePagination`,action:()=>({title:()=>`Table Pagination`,component:Zi(e).TablePaginationExamples})},{path:`tabs`,action:()=>({title:()=>`Tabs`,component:Pi(e).TabsExamples})},{path:`textareaAutosize`,action:()=>({title:()=>`Textarea Autosize`,component:ea(e).TextareaAutosizeExamples})},{path:`textViewer`,action:()=>({title:()=>`Text Viewer`,component:oa(e).TextViewerExamples})},{path:`toggle`,action:()=>({title:()=>`Toggle`,component:ua(e).ToggleExamples})},{path:`toggleGroup`,action:()=>({title:()=>`Toggle Group`,component:ma(e).ToggleGroupExamples})},{path:`tooltip`,action:()=>({title:()=>`Tooltip`,component:ya(e).TooltipExamples})},{path:`themeSwitch`,action:()=>({title:()=>`Theme Switch`,component:Sa(e).ThemeSwitchExamples})},{path:`fileTree`,action:()=>({title:()=>`File Tree`,component:Wa(e).FileTreeExamples})},{path:`treeView`,action:()=>({title:()=>`Tree View`,component:Oa(e).TreeViewExamples})},{path:`virtualList`,action:()=>({title:()=>`Virtual List`,component:Aa(e).VirtualListExamples})},{path:`zoomableImage`,action:()=>({title:()=>`Zoomable Image`,component:La(e).ZoomableImageExamples})}]},{path:`pages`,action:()=>({title:()=>`Pages`,component:Ce(e).PagesList})},eo(e)]}]},no=e=>{let{createGlobalStyles:t}=e;t`
    :root {
      --header-height: 3rem;
    }
    html {
      scroll-behavior: smooth;
      scroll-padding-top: calc(var(--header-height) + 1rem);
    }

    pre code.hljs {
      display: block;
      overflow-x: auto;
      padding: 1em;
    }
    code.hljs {
      padding: 3px 5px;
    }
    .hljs {
      background: #2f1e2e;
      color: #a39e9b;
    }
    .hljs-comment,
    .hljs-quote {
      color: #8d8687;
    }
    .hljs-link,
    .hljs-meta,
    .hljs-name,
    .hljs-regexp,
    .hljs-selector-class,
    .hljs-selector-id,
    .hljs-tag,
    .hljs-template-variable,
    .hljs-variable {
      color: #ef6155;
    }
    .hljs-built_in,
    .hljs-deletion,
    .hljs-literal,
    .hljs-number,
    .hljs-params,
    .hljs-type {
      color: #f99b15;
    }
    .hljs-attribute,
    .hljs-section,
    .hljs-title {
      color: #fec418;
    }
    .hljs-addition,
    .hljs-bullet,
    .hljs-string,
    .hljs-symbol {
      color: #48b685;
    }
    .hljs-keyword,
    .hljs-selector-tag {
      color: #815ba4;
    }
    .hljs-emphasis {
      font-style: italic;
    }
    .hljs-strong {
      font-weight: 700;
    }

    pre code.hljs {
      border-radius: var(--global-radius);
    }

    form {
      display: inline-flex;
      flex-direction: column;
      gap: 1rem;
    }
  `};E();var ro={title:`Bau`,base:`/bau/bau-ui`},io=W({config:ro}),{bau:ao}=io;io.states={drawerOpen:ao.state(!0)},no(io),p({context:io,base:ro.base,container:document.getElementById(`app`),routes:()=>to({context:io,LayoutDefault:_e(io).LayoutDefault})});