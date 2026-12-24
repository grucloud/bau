const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/pageAllItems-CWzhVLR9.js","assets/empty-Bw7chzn2.js","assets/pageDigest-CSCaex7K.js","assets/pageSaved-2hgSO2Jj.js","assets/pageCategory-CdYvcY4j.js","assets/pageFeedView-D3o4Ar0C.js","assets/pageNotFound-Xv9Xt1nv.js","assets/pageSearch-CqAWLtZ4.js"])))=>i.map(i=>d[i]);
(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=({parents:n=[],routes:r})=>r.flatMap(r=>{let i=[...n,r];return[...r.action||r.redirect&&!r.children?[{chain:i,regex:t(i)}]:[],...r.children?e({parents:i,routes:r.children}):[]]}),t=e=>{let t=e.map(({path:e})=>e instanceof RegExp?e.source:e).filter(Boolean).map(e=>String.raw`\/${e}`).join(``);return RegExp(`^${t||String.raw`\/`}$`)},n=/^[\0-\x20]*[a-z][a-z\d+.-]*:/i,r=(e,t)=>{let{defaultPrevented:r,button:i,metaKey:a,ctrlKey:o,shiftKey:s,altKey:c}=e;if(r||i||a||o||s||c)return!1;let l=t.getAttribute(`href`),{target:u,origin:d,pathname:f,search:p,hash:m}=t,{location:h}=window;return!!l&&!n.test(l)&&(!u||u==`_self`)&&!t.hasAttribute(`download`)&&d==h.origin&&!(m&&f==h.pathname&&p==h.search)};function i({context:t,base:n=``,container:i,routes:a}){let{bau:o,window:s}=t,{document:c,history:l}=s,u,d=e=>{for(let{chain:t,regex:n}of u??[]){let r=e.match(n);if(r)return{chain:t,match:r}}},f=e=>{let t=d(e);if(!t)throw Error(`No route for ${e}`);return t},p=({chain:e,search:t})=>e.reduce((e,t)=>t.search?{...e,...t.search(e)}:e,Object.fromEntries(new URLSearchParams(t))),m=({chain:e,match:t},n)=>e.at(-1).action({match:t,search:n}),h=[],g={leave:new Set,show:new Set,error:new Set},_=(e,t)=>(g[e].add(t),()=>g[e].delete(t)),v=e=>{if(!g.error.size)throw e;for(let t of g.error)t({error:e,to:P.val})},y=e=>{let t=m(e,P.val.search),n=e.chain.filter(e=>e.layout),r=0;for(;h[r]&&h[r].route===n[r];)r++;let i=t.component(),a=[];for(let e=n.length-1;e>=r;e--){let t=o.state(i);i=n[e].layout({outlet:t}),a.unshift({route:n[e],outlet:t})}return{result:t,depth:r,child:i,created:a}},b=o.state();o.derive(()=>{let e=b.val?.();e&&(c.title=e)});let x=o.state(),S=new Map,C=e=>{for(let t of c.head.querySelectorAll(`meta[name]`))if(t.name==e)return t},w=(e,t)=>{let n=C(e);if(t==null)return n?.remove();n||(n=c.createElement(`meta`),n.name=e,c.head.append(n)),n.content=t},T=(e={})=>{for(let t in e)e[t]!=null&&!S.has(t)&&S.set(t,C(t)?.content??null);for(let[t,n]of S)w(t,e[t]??n)};o.derive(()=>T(x.val?.()));let E,D=e=>{let t=O,n=P.val;if(E){for(let e of g.leave)if(e({from:E,to:n}),t!=O)return}let r=[...z];z.clear();let a;try{a=y(e)}catch(e){for(let e of r)z.add(e);return v(e)}let{result:o,depth:s,child:l,created:u}=a;s?h[s-1].outlet.val=l:i.replaceChildren(l),h=[...h.slice(0,s),...u],b.val=o.title;let d=o.title?.();d&&(c.title=d),x.val=o.meta,T(o.meta?.());let f={from:E,to:n,route:o};E=n;for(let e of g.show)if(e(f),t!=O)return},O=0,ee=({found:e,index:t,render:n})=>{for(;t<e.chain.length;t++){let{redirect:r}=e.chain[t],i;try{i=typeof r==`function`?r({match:e.match,search:P.val.search}):r}catch(e){return v(e)}if(i?.then){let r=t+1;return i.then(t=>n==O&&(t?U(t):ee({found:e,index:r,render:n})),e=>n==O&&v(e))}if(i)return U(i)}D(e)},k=()=>{let e=++O,t=d(F);if(!t)return v(Error(`No route for ${F}`));ee({found:t,index:0,render:e})},A=e=>e==n||e.startsWith(`${n}/`),j=e=>(A(e)?e.slice(n.length):e)||`/`,M=e=>e[0]==`/`?n+e:e,N=()=>{let{search:e,hash:t}=s.location,n=j(s.location.pathname),{_bauIndex:r,...i}=l.state??{};return{pathname:n,search:p({chain:d(n)?.chain??[],search:e}),hash:t,state:i}},P=o.state(N()),F=P.val.pathname,I=l.state?._bauIndex??0;l.replaceState({...l.state,_bauIndex:I},``);let L=()=>{P.val=N(),F!=P.val.pathname&&(F=P.val.pathname,k())},R=({url:e,replace:t=!1,state:n={},resetScroll:r=!0})=>{let i=s.location.pathname;t||=new URL(e,s.location.href).href==s.location.href,t||I++,l[t?`replaceState`:`pushState`]({...n,_bauIndex:I},``,e),r&&s.location.pathname!=i&&s.scrollTo({top:0,left:0}),L()},z=new Set,B=()=>{for(let{when:e,confirm:t}of z)if(e())return t();return!0},V=({when:e,confirm:t=()=>s.confirm(`Leave this page? Your changes will be lost.`)})=>{let n={when:e,confirm:t};return z.add(n),()=>z.delete(n)};s.addEventListener(`beforeunload`,e=>{for(let{when:t}of z)if(t())return e.preventDefault()});let H=e=>{let t=new URL(e.url,s.location.href).pathname==s.location.pathname||B();t?.then?t.then(t=>t&&R(e)):t&&R(e)},U=e=>R({url:M(e),replace:!0}),W=(e,{search:t,...n}={})=>{let r=M(e);if(t){let e=typeof t==`function`?t(P.val.search):t,n=new URLSearchParams;for(let[t,r]of Object.entries(e))r==null||n.set(t,r);let i=String(n);r=`${r||s.location.pathname}${i&&`?`}${i}`}H({...n,url:r})},G;s.addEventListener(`popstate`,()=>{let e=l.state?._bauIndex;e??(e=I+1,l.replaceState({...l.state,_bauIndex:e},``));let t=I-e;if(I=e,G==`skip`)return G=void 0;let n=G==`pass`||j(s.location.pathname)==F||B();if(G=void 0,n===!0)return L();G=`skip`,l.go(t),n?.then?.(e=>{e&&(G=`pass`,l.go(-t))})}),c.addEventListener(`click`,e=>{let t=e.target.closest?.(`a`);t&&r(e,t)&&A(t.pathname)&&(e.preventDefault(),H({url:t.getAttribute(`href`)}))});let K=new WeakSet,q=e=>{let t=e.target.closest?.(`a`);if(t?.origin==s.location.origin&&A(t.pathname))for(let e of d(j(t.pathname))?.chain??[])e.preload&&!K.has(e)&&(K.add(e),e.preload())};c.addEventListener(`pointerover`,q),c.addEventListener(`focusin`,q);let J={resolve:({pathname:e,search:t=``})=>{let n=f(e);return m(n,p({chain:n.chain,search:t}))},navigate:W,location:P,block:V,refresh:()=>k(),on:_};return t.router=J,u=e({routes:a()}),P.val=N(),k(),J}var a=Array.isArray,o=e=>Object.prototype.toString.call(e).slice(8,-1),s=Object.getPrototypeOf,c=(e,t)=>{if(typeof e!=`object`||!e||a(e))return!1;let n=s(e);return(n===Object.prototype||n===null)&&typeof e[Symbol.toStringTag]!=`string`||!(t&&e instanceof t)&&o(e)==`Object`},l=e=>typeof e==`function`&&(s(e)===Function.prototype||o(e)==`Function`),u=e=>a(e)||c(e),d=e=>p(e)?e.rawVal:e,f=e=>a(e)?e:[e],p=e=>e?.__isState,m=e=>e?._bauRaw??e,h=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},g=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],_=g.slice(0,5),v=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],y=Object.freeze({}),b=(e,t)=>c(e,t)&&!p(e),x=e=>b(e[0])?[e[0],e.slice(1)]:[{},e];function S(e){let t=e?.window??window,n=e?.onError??(({error:e})=>console.error(e)),{document:r,Node:i}=t,o,c=new Set,x=[],S,C=e=>r.createElement(e),w=e=>t.requestAnimationFrame(e),T=e=>a(e)?e:[],E=(e,t,r)=>{let i=S;S=t;try{return e(r)}catch(e){return n({error:e}),r}finally{S=i}},D=0,O=!1,ee=e=>{let{el:t}=e;return(a(t)?t[0]:t)?.isConnected?(e.det=-1,!0):e.det!==-1&&(e.det??=D,e.det==D&&(O=!0))},k=new Set,A=!1,j=()=>{A||(A=!0,w(()=>t.setTimeout(M)))},M=()=>{A=!1,D++,O=!1,c.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];ee(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&c.delete(e)}),O&&(A=!0,t.setTimeout(M,100))},N=0,P=!1,F=(e,t)=>{if(!x.length&&(P?w(I):queueMicrotask(I)),x.push([e,t,++N]),e.listeners)for(let t of e.listeners)t.dirty=!0},I=()=>{for(let e=0,t=x.length;e<t;){let n;for(let r=e;r<t;r++){let e=x[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)re(e.computed,e);t=x.length}let e=x;x=[];let t=k;k=new Set,P=!0;let r=new Map;for(let[t,n,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(r.has(e)||r.set(e,{state:t,ops:[]}),r.get(e).ops.push(n)):r.set(e,0));let i=(e,t)=>{try{W(e,t)}catch(e){n({error:e})}};for(let[e,n]of r){if(!n){i(e);continue}let{state:r,ops:a}=n;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?i(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?i(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(r.rawVal).length==e.el.children.length?i(e,[`setIndexes`,void 0,a,r.rawVal]):a.length==1&&_.includes(a[0][0])?i(e,a[0]):i(e,[`assign`,T(r.rawVal),t]))}P=!1,j()},L=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),c.add(t),t.bindings.push(e))},R=(e,t)=>{for(let n of t)p(n)&&L(e,n)},z,B={g:{add:e=>L(z,e)}},V=(e,t,r)=>{let i=S,a=z;S=B,z=e;try{return t(r)}catch(e){return n({error:e}),r}finally{S=i,z=a}},H=e=>{let t=S,n=z;S=B,z=e;try{return e.fn({element:e.el})}finally{S=t,z=n}};class U{constructor(e,t,n,r,i,a,o){this.op=N,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let W=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:o,key:s,prp:c}=e;if(t)return q(r,o,t);if(s!==void 0)return de(r,s,c,i?H(e):a?a({element:r})(...n.map(d)):n.val,!0);let l=i?H(e):a?a({element:r,renderItem:o})(...n.map(d)):n.rawVal;if(l!==r){if(r.nodeType==3&&l!=null&&l!==!1&&typeof l!=`object`){r.data=l;return}let t=f(e.el=X(l)),n=f(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class G{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(e,t,n){let{s:r,d:i,p:o,t:s}=this;if(S?.g?.add(r),t===`_bauRaw`)return e;if(t===`_bauPath`)return o;let c=e[t],l=c?._bauPath;if(l?!o.length&&l[0]!==t:!p(c)&&u(c)){let n=m(c);e[t]=new Proxy(n,new G(r,i,[...o,t],s??n))}else if(a(e)&&g.includes(t)){let n=e[t];return(...a)=>{let s=n.apply(e,a);return F(r,[t,s,a,i,o]),s}}return Reflect.get(e,t,n)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),l=[...o,t],u=m(a);if(s&&m(u[l[0]])!==s){let e=u.findIndex?.(e=>m(e)===s);if(!(e>=0))return F(i),c;l[0]=``+e}let d=u;for(let e=0;e<l.length-1;e++)k.add(d=m(d[l[e]]));return F(i,[`setItem`,0,0,a,l]),c}}let K=(e,t)=>new Proxy(t,new G(e,t)),q=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let l=[],u=i,d=[],f=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&u.has(m(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(d[r]=-1,t(e,r,i)):(l[s]=!0,d[r]=s,n[s])});if(d.every(e=>e<0)){e.replaceChildren(...f);return}n.forEach((e,t)=>l[t]||e.remove());let p=h(d);for(let e=f.length-1,t=null;e>=0;t=f[e--])p[e]||s(f[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,m(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class J{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&u(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return S?.g?.add(this),this.computed&&this.dirty&&re(this.computed,this),this.valProxy===void 0?this.valProxy=u(this.rawVal)?K(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;S?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,u(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&F(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&F(this))}}J.prototype.__isState=!0;let Y=(e,t)=>new J(e,t),X=e=>{if(e==null||e===!1){let e=C(`span`);return e.style.display=`none`,e}if(typeof e==`object`){if(e.nodeType)return e;if(a(e)){let t=[];return te(t,e),t}}return r.createTextNode(e)},te=(e,t)=>{for(let n of t)a(n)?te(e,n):e.push(X(n))},ne=[],re=(e,t)=>{let n=ne.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),ne.push(n),t.dirty=!1},ie=(e,t)=>{let n=Y(void 0,t);return n.computed=e,re(e,n),n},ae=(e,t)=>L(new U(e,void 0,void 0,void 0,t),t),oe=(e,t)=>{let n=t.rawVal,i=typeof n==`string`,o=i?r.createTextNode(n):X(n);ae(o,t),i||!a(o)?e.appendChild(o):e.append(...o)},se=(e,t)=>{if(a(t))return ce(e,t,0);if(t==null)return;if(typeof t==`object`&&t.nodeType)return e.appendChild(t);if(p(t))return oe(e,t);if(!l(t))return e.appendChild(X(t));let n=be(t);a(n)?e.append(...n):e.appendChild(n)},ce=(e,t,n)=>{for(let r=n;r<t.length;r++)se(e,t[r])},le=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??le(s(e),t)),ue=e=>a(e)?e.flat(1/0).filter(e=>e).join(` `):e,de=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=ue(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},fe=(e,t)=>p(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&l(e)?2:0),pe=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new U(e,t,r,void 0,n),L(a,n);else if(i==2)a=new U(e,t,r,n),s=V(a,n,{element:e});else{if(i===o)return o(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(d)),a=new U(e,t,r,void 0,n.deps,n.renderProp),R(a,n.deps)}de(e,t,r,s,!1)},me=(e,t,n=1)=>w(()=>e.isConnected?t():n&&me(e,t,n-1)),he=new Map,ge,_e=(e,n)=>{ge??=new t.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of he)e.isConnected||(he.delete(e),t({element:e}));he.size||ge.disconnect()}),he.size||ge.observe(e.ownerDocument,{childList:!0,subtree:!0}),he.set(e,n)},ve=(e,n)=>new t.MutationObserver(t=>t.forEach(t=>n({record:t,element:e}))).observe(e,{childList:!0}),ye=(e=``)=>new Proxy({},{get:(t,n)=>n!=`then`&&(t[n]??=(()=>{let t=e?r.createElementNS(e,n):C(n),a=s(t),o=e||n.includes(`-`),c=Object.create(null);return function(){let r=arguments.length,s=arguments[0],l=r>0&&b(s,i),u=o?t.cloneNode(!1):C(n),d=!1,f=!1;if(l){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&v.includes(t)){t==`bauUpdate`?u[t]=n:f=!0;continue}if(n==null)continue;let{isProp:r,autofocus:i,htmlClass:o,event:l}=c[t]??={isProp:!!le(a,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(d||=i,typeof n==`string`){r?u[t]=n:o?u.className=n:u.setAttribute(t,n);continue}if(typeof n==`function`&&r&&l&&!n.isDerived&&!(`renderProp`in n)){u[t]=n;continue}let p=fe(n,l);p?pe(u,t,n,r,p):r?u[t]=n:u.setAttribute(t,ue(n))}f&&s.bauChildMutated&&ve(u,s.bauChildMutated)}let p=+!!l;if(r-p==1){let e=arguments[p];typeof e==`string`&&e||typeof e==`number`?u.textContent=e:se(u,e)}else r>p&&ce(u,arguments,p);return d&&u.autofocus&&u.focus&&me(u,()=>u.focus()),f&&(s.bauCreated?.({element:u}),(s.bauMounted||s.bauUnmounted)&&me(u,()=>{s.bauUnmounted&&_e(u,s.bauUnmounted),s.bauMounted?.({element:u})})),u}})())}),be=e=>{let t=new U(void 0,void 0,void 0,e);return t.el=X(V(t,e,y))},xe=({deps:e,element:t,render:n,renderItem:r})=>{let i=X(n({element:t,renderItem:r})(...e.map(d))),a=new U(i,void 0,void 0,void 0,e,n,r);return R(a,e),i},Se={tags:ye(),tagsNS:ye,state:Y,bind:xe,loop:(e,t,n,{key:r=m}={})=>{let i=(e,t,i)=>{let a=X(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,xe({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:ie,stateSet:c};if(e?.templateFactory){let t=e.templateFactory({document:r,isState:p,subscribeChild:ae,getPropKind:fe,bindProp:pe,writeProp:de});o=t.prepareProp,Se.template=t.template}return Se}var C=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},w=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},T=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function E(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=T(i,a),s=C(o);return!n.getElementById(s)&&w(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var D=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],O=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],ee=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],k=e=>`var(--color-${e})`,A=()=>D.map(([e])=>`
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
  background-color: ${k(e)};
}
`).join(`
`),j=e=>e.map(([e])=>`
.${e} {
  --accent: var(--color-${e});
  --accent-text: var(--color-${e}-text);
  /* The edge of a field: gray for neutral, else the color */
  --accent-border: ${e==`neutral`?`var(--color-border)`:`var(--color-${e}-text)`};
  --accent-light: var(--color-${e}-light);
  --accent-lightest: var(--color-${e}-lightest);
}
`).join(`
`),M=()=>D.flatMap(([e])=>[`--color-${e}-s: var(--color-${e}-dark-s);`,`--color-${e}-text: hsl(var(--color-${e}-h), var(--color-${e}-s), 70%);`]).join(`
`),N=e=>100-e*10,P=()=>Array(10).fill(``).map((e,t)=>`--color-gray-${t*100}: hsl(240, 5%, ${N(t)}%);`).join(`
`),F=({dark:e})=>Array(10).fill(``).map((t,n)=>`--color-emphasis-${n*100}: var(--color-gray-${e?1e3-n*100:n*100});`).join(`
`),I=([e,{h:t,s:n,l:r}])=>[`--color-${e}-h: ${t};`,`--color-${e}-l: ${r};`,`--color-${e}-base-s: ${n};`,`--color-${e}-text: var(--color-${e});`,`--color-${e}-s: var(--color-${e}-base-s);`,`--color-${e}-dark-s: calc(${n} - 25%);`,`--color-${e}-hsl: var(--color-${e}-h), var(--color-${e}-s), var(--color-${e}-l);`,`--color-${e}: hsl(var(--color-${e}-hsl));`,...O.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),...ee.map(([t,n])=>`--color-${e}-${t}: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * ${n}));`),`--color-${e}-contrast-background: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) / var(--contrast-background-value)));`,`--color-${e}-contrast-foreground: hsl(var(--color-${e}-h), var(--color-${e}-s), calc(var(--color-${e}-l) * var(--contrast-foreground-value)));`].join(`
`);function L({createGlobalStyles:e},{colorPalette:t=D}={}){e`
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
      ${t.map(([e,t])=>I([e,t])).join(`
`)}
      ${P()}
      ${F({})}
      ${A()}
      ${j(t)}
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
      ${M()}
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
  `}function R(e){let t=S(),n=E({target:window.document.getElementById(`bau-css`)});return L(n),{bau:t,...n,tr:e=>e,window,...e}}var z=class extends Error{constructor(e){super(e),this.name=`FeedParseError`}},B=280,V=e=>e.localName.toLowerCase().split(`:`).pop(),H=(e,t)=>e?[...e.children].filter(e=>V(e)==t.toLowerCase()):[],U=(e,...t)=>{for(let n of t){let t=H(e,n)[0];if(t)return t}},W=e=>e?.textContent?.trim()??``,G=new DOMParser,K=e=>(G.parseFromString(e,`text/html`).body.textContent??``).replace(/\s+/g,` `).trim(),q=e=>{let t=e;for(let e=0;e<2&&/[<&]/.test(t);e++)t=K(t);return t.replace(/\s+/g,` `).trim()},J=(e,t)=>e.length<=t?e:`${e.slice(0,t).replace(/\s+\S*$/,``)}…`,Y=(e,t)=>{if(!e)return``;try{return new URL(e.trim(),t||void 0).href}catch{return``}},X={UT:`+0000`,UTC:`+0000`,GMT:`+0000`,Z:`+0000`,EST:`-0500`,EDT:`-0400`,CST:`-0600`,CDT:`-0500`,MST:`-0700`,MDT:`-0600`,PST:`-0800`,PDT:`-0700`,CET:`+0100`,CEST:`+0200`,BST:`+0100`,IST:`+0530`,JST:`+0900`,AEST:`+1000`},te=`jan feb mar apr may jun jul aug sep oct nov dec`.split(` `),ne=e=>{if(!e)return;let t=e.trim().replace(/\s*\([^)]*\)\s*$/,``);if(!t)return;let n=t.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.\d+)?)?\s*(Z|[+-]\d{2}:?\d{2})?)?$/i);if(n){let[,e,t,r,i=`00`,a=`00`,o=`00`,s]=n,c=s?s.toUpperCase()==`Z`?`Z`:s.replace(/^([+-]\d{2})(\d{2})$/,`$1:$2`):`Z`,l=Date.parse(`${e}-${t}-${r}T${i}:${a}:${o}${c}`);return isNaN(l)?void 0:l}let r=t.match(/^(?:[a-z]+,?\s+)?(\d{1,2})\s+([a-z]+)\.?\s+(\d{2,4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?\s*([a-z]+|[+-]\d{4}|[+-]\d{2}:\d{2})?$/i);if(r){let[,e,t,n,i=`0`,a=`0`,o=`0`,s=`GMT`]=r,c=te.indexOf(t.slice(0,3).toLowerCase());if(c<0)return;let l=Number(n);l<100&&(l+=l<50?2e3:1900);let u=X[s.toUpperCase()]??(/^[+-]\d{2}:?\d{2}$/.test(s)?s.replace(`:`,``):`+0000`),d=(u[0]==`-`?-1:1)*(Number(u.slice(1,3))*60+Number(u.slice(3,5)));return Date.UTC(l,c,Number(e),Number(i),Number(a),Number(o))-d*6e4}let i=Date.parse(t);return isNaN(i)?void 0:i},re=e=>G.parseFromString(`<textarea>${e}</textarea>`,`text/html`).querySelector(`textarea`)?.value??e,ie=new Set([`amp`,`lt`,`gt`,`quot`,`apos`]),ae=e=>e.replace(/&(?!(?:#\d+|#x[\da-f]+|[a-z][\w.-]*);)/gi,`&amp;`).replace(/&([a-z][\w.-]*);/gi,(e,t)=>{if(ie.has(t))return e;let n=re(e);return n==e||!n?`&amp;${t};`:`&#${n.codePointAt(0)};`}).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,``),oe=e=>{let t=new DOMParser().parseFromString(e,`application/xml`);return t.getElementsByTagName(`parsererror`).length?void 0:t},se=e=>{switch(V(e)){case`rss`:return`rss2`;case`feed`:return`atom`;case`rdf`:return`rdf`}},ce=e=>q(e?.textContent??``),le=e=>{if(!e)return``;if(e.getAttribute(`type`)==`xhtml`){let t=U(e,`div`)??e,n=new XMLSerializer;return[...t.childNodes].map(e=>n.serializeToString(e)).join(``).replace(/ xmlns(:\w+)?="[^"]*"/g,``)}return e.getAttribute(`type`)==`text`?(e.textContent??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).split(/\n{2,}/).map(e=>`<p>${e}</p>`).join(``):e.textContent?.trim()??``},ue=(e,t)=>{let n=H(e,`link`);return Y((n.find(e=>(e.getAttribute(`rel`)??`alternate`)==`alternate`)??n[0])?.getAttribute(`href`)??``,t)},de=(e,t)=>{let n=e.match(/<img[^>]+src\s*=\s*["']([^"']+)["']/i)?.[1];return n?Y(n.replace(/&amp;/g,`&`),t):void 0},fe=(e,t)=>{let n=U(e,`thumbnail`)?.getAttribute(`url`);if(n)return Y(n,t);for(let n of H(e,`content`)){let e=n.getAttribute(`url`);if(e&&(n.getAttribute(`medium`)==`image`||/^image\//.test(n.getAttribute(`type`)??``)))return Y(e,t)}for(let n of H(e,`enclosure`)){let e=n.getAttribute(`url`);if(e&&/^image\//.test(n.getAttribute(`type`)??``))return Y(e,t)}},pe=e=>q(e.match(/\(([^)]+)\)/)?.[1]??e)||void 0,me=(e,t)=>{let n=K(e),r=t?K(t):``,i=J(n||r,B);return t?{summary:i,content:r.length>i.length+20||/<(img|pre|ul|ol|table|h\d)\b/i.test(t)?t:void 0}:{summary:i,content:n.length>B?e:void 0}},he=(e,t)=>{let n=W(U(e,`link`)),r=U(e,`guid`),i=W(r),a=r&&r.getAttribute(`isPermaLink`)!=`false`&&/^https?:/.test(i),o=Y(n||(a?i:``),t),s=U(e,`description`)?.textContent??``,c=U(e,`encoded`)?.textContent??``,{summary:l,content:u}=me(s,c),d=q(U(e,`title`)?.textContent??``);return{guid:i||o||d,title:d||J(l,80)||`Untitled`,link:o,author:pe(W(U(e,`creator`,`author`))),published:ne(W(U(e,`pubDate`,`date`,`published`,`updated`))),summary:l,content:u,image:fe(e,t)??de(c||s,t)}},ge=(e,t)=>{let n=ue(e,t),r=le(U(e,`summary`)),i=le(U(e,`content`)),{summary:a,content:o}=me(r,i),s=ce(U(e,`title`)),c=W(U(U(e,`author`),`name`));return{guid:W(U(e,`id`))||n||s,title:s||J(a,80)||`Untitled`,link:n,author:c?q(c):void 0,published:ne(W(U(e,`published`,`updated`,`issued`,`modified`))),summary:a,content:o,image:fe(e,t)??de(i||r,t)}},_e=(e,t,n)=>{let r=e.documentElement,i=r&&se(r);if(!i)throw new z(r&&V(r)==`html`?`This is a web page, not a feed`:`This is not an RSS or Atom feed`);if(i==`atom`){let e=ue(r,t),a=e||t;return{format:i,title:ce(U(r,`title`)),description:ce(U(r,`subtitle`,`tagline`)),siteUrl:e,items:H(r,`entry`).map(e=>ge(e,a)),partial:n}}let a=U(r,`channel`),o=Y(W(U(a,`link`)),t),s=o||t,c=H(i==`rss2`?a:r,`item`);return{format:i,title:q(U(a,`title`)?.textContent??``),description:q(U(a,`description`)?.textContent??``),siteUrl:o,items:c.map(e=>he(e,s)),partial:n}},ve=(e,t)=>{let n=e.replace(/^﻿/,``).trimStart().replace(/^<\?xml([^>]*?)\s+encoding\s*=\s*["'][^"']*["']/i,`<?xml$1`),r=oe(n)??oe(ae(n));if(r)return _e(r,t,!1);if(/^\s*<!doctype html|^\s*<html/i.test(n))throw new z(`This is a web page, not a feed`);let i=G.parseFromString(ae(n),`text/html`).body.firstElementChild;if(i&&se(i)){let e=document.implementation.createDocument(null,null);e.appendChild(e.importNode(i,!0));let n=_e(e,t,!0);if(n.items.length)return n}throw new z(`The feed is malformed and could not be read`)},ye=(e,t)=>{let n=G.parseFromString(e,`text/html`).querySelector(`link[rel~="alternate"][type*="rss"], link[rel~="alternate"][type*="atom"], link[rel~="alternate"][type*="rdf"]`)?.getAttribute(`href`);return n&&Y(n,t)||void 0},be=4,xe=6e4,Se=36e5,Ce=(e,t)=>{let n=new URLSearchParams({url:e});return t?.etag&&n.set(`etag`,t.etag),t?.lastModified&&n.set(`lastModified`,t.lastModified),`/bau/frontendmentor/feed-reader/api/feed?${n}`},we=(e,t,n)=>{switch(e){case`timeout`:return{kind:e,permanent:!1,message:`The feed took too long to answer`};case`network`:return{kind:e,permanent:!1,message:n||`The feed's server could not be reached`};case`parse`:return{kind:e,permanent:!0,message:n||`This is not an RSS or Atom feed`};case`invalid`:return{kind:e,permanent:!0,message:n||`This is not a valid feed URL`};case`http`:return t==404||t==410?{kind:e,status:t,permanent:!0,message:`Feed not found (${t}): it may have moved or been removed`}:t==401||t==403?{kind:e,status:t,permanent:!0,message:`Access denied (${t})`}:t==429?{kind:e,status:t,permanent:!1,message:`Too many requests (429): the server asks to slow down`}:{kind:e,status:t,permanent:!1,message:t&&t>=500?`The feed's server had an error (${t})`:n||`Unexpected answer (${t})`}}},Te=async(e,t,{discover:n=!1,signal:r}={})=>{let i;try{let n=await fetch(Ce(e,t),{signal:r});if(!n.ok)throw Error(`${n.status}`);i=await n.json()}catch(e){if(r?.aborted)throw e;return{ok:!1,error:we(`network`,void 0,`The feed service is not available`)}}if(!i.ok){let{kind:e,status:t,message:n}=i.error;return{ok:!1,error:we(e,t,n)}}if(i.notModified)return{ok:!0,envelope:i};try{return{ok:!0,envelope:i,feed:ve(i.body,i.url)}}catch(e){let t=n?ye(i.body,i.url):void 0;return t&&t!=i.url?Te(t,void 0,{signal:r}):{ok:!1,error:we(`parse`,void 0,e instanceof z?e.message:void 0)}}},Ee=e=>{let t=[],n=0,r=new Map,i=new Map,a=async t=>{let n=e.getFeed(t);if(!n)return 0;let r=new AbortController;i.set(t,r),e.setFetching(t,!0);let a;try{a=await Te(n.url,n,{signal:r.signal})}catch(e){if(r.signal.aborted)return 0;throw e}finally{i.delete(t),e.setFetching(t,!1)}let o=e.getFeed(t);if(!o)return 0;let s=Date.now();if(!a.ok){let n=o.failures+1;return e.updateFeed(t,{lastAttempt:s,failures:n,error:{...a.error,time:s},nextRetry:a.error.permanent?void 0:s+Math.min(xe*2**(n-1),Se)}),0}let{envelope:c,feed:l}=a,u=0;return l&&(u=e.mergeItems(t,l.items)),e.updateFeed(t,{lastAttempt:s,lastFetched:s,failures:0,error:void 0,nextRetry:void 0,etag:c.etag,lastModified:c.lastModified,...c.permanentRedirect&&{url:c.url},...l&&{title:l.title||o.title,description:l.description||o.description,siteUrl:l.siteUrl||o.siteUrl,format:l.format}}),u},o=e=>{for(let t of r.get(e)??[])t();r.delete(e)},s=()=>{for(;n<be&&t.length;){let e=t.shift();n++,a(e).catch(()=>0).then(t=>{n--,o(e),c+=t,s()})}},c=0,l=e=>{i.get(e)?.abort();let n=t.indexOf(e);n>=0&&(t.splice(n,1),o(e))},u=n=>new Promise(i=>{r.set(n,[...r.get(n)??[],i]),!t.includes(n)&&!e.isFetching(n)&&t.push(n),s()}),d=async(t=e.feeds.map(e=>e.id))=>(c=0,await Promise.all(t.map(u)),c),f=()=>{let t=Date.now(),n=e.prefs.autoRefresh*6e4,r=e.feeds.filter(e=>e.error&&(!e.lastFetched||e.error.time>=e.lastFetched)?!e.error.permanent&&(e.nextRetry??0)<=t:n>0&&t-(e.lastAttempt??0)>=n);r.length&&d(r.map(e=>e.id))},p;return{refresh:u,refreshAll:d,cancel:l,start:()=>{let t=Date.now(),n=Math.max(e.prefs.autoRefresh,15)*6e4,r=e.feeds.filter(e=>!e.lastFetched||t-(e.lastAttempt??0)>=n);r.length&&d(r.map(e=>e.id)),p=setInterval(f,3e4)},stop:()=>{clearInterval(p);for(let e of[...t])l(e);for(let e of i.values())e.abort()}}},De=e=>{let{window:t}=e,{document:n}=t,r=!0;return({to:e})=>{if(!r&&!e.state.keepFocus){let e=60,t=()=>{let r=n.getElementById(`view-title`);r?r.focus({preventScroll:!0}):--e&&requestAnimationFrame(t)};requestAnimationFrame(t)}r=!1}};function Oe(e){let{bau:t,window:n}=e,{div:r}=t.tags,i=t.state(``);return n.document.body.append(r({class:`visually-hidden`,role:`status`,"aria-live":`polite`},i)),function(e){i.val=``,setTimeout(()=>i.val=e,50)}}var ke=`:is(${[`neutral`,`primary`,`success`,`danger`,`warning`].map(e=>`.${e}`).join(`, `)})`,Ae={sm:12,md:16,lg:24};function je(e,t={}){let{bau:n,css:r,keyframes:i}=e,{svg:a,circle:o}=n.tagsNS(`http://www.w3.org/2000/svg`),s=r`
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
    &${ke} {
      background-color: transparent;
    }
    &:is(.plain, .outline)${ke} .path {
      stroke: var(--accent-text);
    }
    &.outline${ke} {
      border: none;
    }
    &.solid${ke} {
      background-color: transparent;
      & .path {
        stroke: var(--font-color-inverse);
      }
    }
  `;function c({size:e=t.size??`md`,color:n=t.color??`primary`,variant:r=t.variant??`outline`,visibility:i=!0,...c}={}){return a({"aria-label":`Loading`,...c,class:{deps:[i],renderProp:()=>e=>[`spinner`,s,n,r,e==0?``:`visibility`,t.class,c.class]},role:`progressbar`,width:Ae[e],height:Ae[e],viewBox:`0 0 50 50`},o({class:`path`,cx:`25`,cy:`25`,r:`20`,fill:`none`,"stroke-width":`5`}))}return{Spinner:c}}function Me(e,t={}){let{bau:n,css:r}=e,i=r`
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
    &.outline${ke} {
      border: 1px solid var(--color-border-subtle);
      box-shadow: var(--shadow-s);
      color: var(--accent-text);
    }
    &.plain${ke} {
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
  `;function a(...e){let[{size:r=t.size??`md`,variant:a=t.variant??`none`,color:o=t.color??`none`,href:s,...c},l]=x(e);return(s?n.tags.a:n.tags.button)({...!s&&{type:`button`},...c,class:[`button`,a,r,o,i,t.class,c.class],href:s},l)}return{Button:a}}var Ne={danger:`⚠`,warning:`⚠`,success:`✔`,primary:`ⓘ`,neutral:`ⓘ`};function Pe(e,t={}){let{bau:n,css:r}=e,{div:i,span:a}=n.tags,o=r`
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
      &:is(.plain, .outline)${ke} .icon {
        color: var(--accent-text);
      }
      &.outline${ke} {
        border: 1px solid var(--accent-border);
      }
    }
  `,{Button:s}=Me(e),c=({onclick:e})=>s({"aria-label":`Close`,onclick:e,class:`button-close`},`✖`);function l(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:s=t.color??`neutral`,onRemove:l,...u},d]=x(e);return i({...u,class:[`alert`,`alert-${r}`,t.class,r,s,n,o,u.class],role:`alert`},a({class:`icon`,"aria-hidden":`true`},Ne[s]),i({class:`content`},d),l&&c({onclick:l}))}return{Alert:l}}function Fe(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,{Spinner:a}=je(e,{size:`lg`}),{Alert:o}=Pe(e,{color:`danger`}),s=()=>i({class:r`
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        `},a({visibility:!0})),c=e=>o(e.message);function l({getModule:r,name:a,loading:o=t.loading??s,error:l=t.error??c,props:u={}}){let d=n.state(void 0),f=n.state(!1);return r().then(t=>{d.val=t.default(e)[a](u)}).catch(e=>{f.val=e.message}),i({"aria-busy":()=>!d.val&&!f.val},()=>f.val?l({message:f.val}):d.val??o())}return{Lazy:l}}var Ie={title:`Frontpage Sample Feeds`,description:`Curated feeds for the 'Try as Guest' experience and development testing. Includes edge cases documented in data/README.md.`,generated:`2026-02-12`,categories:[{name:`Frontend`,feeds:[{title:`CSS-Tricks`,feedUrl:`https://css-tricks.com/feed/`,siteUrl:`https://css-tricks.com/`,description:`Tips, Tricks, and Techniques on using Cascading Style Sheets.`,format:`rss2`},{title:`Smashing Magazine`,feedUrl:`https://www.smashingmagazine.com/feed/`,siteUrl:`https://www.smashingmagazine.com/`,description:`For web designers and developers.`,format:`rss2`},{title:`Josh W. Comeau`,feedUrl:`https://www.joshwcomeau.com/rss.xml`,siteUrl:`https://www.joshwcomeau.com/`,description:`Friendly tutorials for developers.`,format:`rss2`},{title:`Kent C. Dodds`,feedUrl:`https://kentcdodds.com/blog/rss.xml`,siteUrl:`https://kentcdodds.com/`,description:`Helping people make the world a better place through quality software.`,format:`rss2`},{title:`web.dev`,feedUrl:`https://web.dev/feed.xml`,siteUrl:`https://web.dev/`,description:`Building a better web, together.`,format:`atom`,notes:`Atom format feed`},{title:`MDN Blog`,feedUrl:`https://developer.mozilla.org/en-US/blog/rss.xml`,siteUrl:`https://developer.mozilla.org/en-US/blog/`,description:`The MDN Web Docs blog.`,format:`rss2`}]},{name:`Design`,feeds:[{title:`Sidebar.io`,feedUrl:`https://sidebar.io/feed.xml`,siteUrl:`https://sidebar.io/`,description:`The five best design links, every day.`,format:`atom`,notes:`High frequency — posts daily`},{title:`Nielsen Norman Group`,feedUrl:`https://www.nngroup.com/feed/rss/`,siteUrl:`https://www.nngroup.com/`,description:`Evidence-based user experience research, training, and consulting.`,format:`rss2`},{title:`Figma Blog`,feedUrl:`https://www.figma.com/blog/feed/`,siteUrl:`https://www.figma.com/blog/`,description:`Stories about how products are designed at Figma and beyond.`,format:`rss2`},{title:`A List Apart`,feedUrl:`https://alistapart.com/main/feed/`,siteUrl:`https://alistapart.com/`,description:`For people who make websites.`,format:`rss2`,notes:`Infrequent publishing — may appear stale`},{title:`UX Collective`,feedUrl:`https://uxdesign.cc/feed`,siteUrl:`https://uxdesign.cc/`,description:`Curated stories on user experience, usability, and product design.`,format:`rss2`,notes:`Medium-based feed — may contain Medium-specific markup`}]},{name:`Backend & DevOps`,feeds:[{title:`Cloudflare Blog`,feedUrl:`https://blog.cloudflare.com/rss/`,siteUrl:`https://blog.cloudflare.com/`,description:`The Cloudflare Blog.`,format:`rss2`,notes:`Rich HTML content with images and code blocks`},{title:`Vercel Blog`,feedUrl:`https://vercel.com/atom`,siteUrl:`https://vercel.com/blog`,description:`Updates from Vercel.`,format:`atom`,notes:`Atom format — test Atom parsing alongside RSS`},{title:`The GitHub Blog`,feedUrl:`https://github.blog/feed/`,siteUrl:`https://github.blog/`,description:`Updates, ideas, and inspiration from GitHub.`,format:`rss2`},{title:`Netlify Blog`,feedUrl:`https://www.netlify.com/blog/index.xml`,siteUrl:`https://www.netlify.com/blog/`,description:`News and posts from Netlify.`,format:`rss2`}]},{name:`General Tech`,feeds:[{title:`The Pragmatic Engineer`,feedUrl:`https://blog.pragmaticengineer.com/rss/`,siteUrl:`https://blog.pragmaticengineer.com/`,description:`Observations across the software engineering industry.`,format:`rss2`,notes:`Some items may be paywalled — feed provides excerpt only`},{title:`Hacker News Best`,feedUrl:`https://hnrss.org/best`,siteUrl:`https://news.ycombinator.com/`,description:`Best stories on Hacker News.`,format:`rss2`,notes:`Very high volume — 100+ items. Good for testing pagination/virtualization. Descriptions often contain HTML.`}]},{name:`AI & ML`,feeds:[{title:`Simon Willison's Weblog`,feedUrl:`https://simonwillison.net/atom/everything/`,siteUrl:`https://simonwillison.net/`,description:`Simon Willison's weblog, covering AI, Python, and web development.`,format:`atom`,notes:`Atom format with full HTML content. Very prolific — many items.`},{title:`Hugging Face Blog`,feedUrl:`https://huggingface.co/blog/feed.xml`,siteUrl:`https://huggingface.co/blog`,description:`The latest news from Hugging Face.`,format:`atom`}]}],edgeCases:[{title:`Defunct Tech Blog (dead feed)`,feedUrl:`https://example.com/this-feed-does-not-exist.xml`,siteUrl:`https://example.com/`,description:`Intentionally dead URL for testing error handling.`,format:`unknown`,edgeCase:`dead_url`},{title:`Duplicate — Simon Willison`,feedUrl:`https://simonwillison.net/atom/everything/`,siteUrl:`https://simonwillison.net/`,description:`Duplicate of the Simon Willison feed in the AI category.`,format:`atom`,edgeCase:`duplicate`}]},Le=`frontpage:v1`,Re=200,ze=1e5,Be=e=>{let t=0x811c9dc5;for(let n=0;n<e.length;n++)t^=e.charCodeAt(n),t=Math.imul(t,16777619);return(t>>>0).toString(36)},Ve=e=>{try{let t=new URL(e.trim());return t.hash=``,t.href}catch{return e.trim()}},He=e=>`f${Be(Ve(e).toLowerCase())}`,Ue=e=>e.published??e.fetchedAt,We=(e,t)=>Ue(t)-Ue(e),Ge=e=>e.customTitle||e.title||new URL(e.url).host,Ke=()=>Ie.categories.flatMap(e=>e.feeds.map(t=>({url:t.feedUrl,title:t.title,siteUrl:t.siteUrl,description:t.description,category:e.name}))),qe=()=>Ie.categories.map(({name:e})=>e);function Je(e){let{bau:t}=e,n=t.state(0),r=t.state(0),i=t.state(0),a=t.state(0),o=t.state([]),s=[],c=[],l=new Map,u=new Set,d=new Map,f={layout:`list`,unreadOnly:!1,autoRefresh:30,savedSort:`saved`,recentSearches:[]},p,m=()=>{clearTimeout(p),p=setTimeout(g,300)},h=e=>{let t=new Set,n={};for(let[r,i]of l)n[r]=i.map(n=>(t.add(n.id),e?n:{...n,content:void 0}));let r={feeds:s,categories:c,items:n,read:[...u].filter(e=>t.has(e)),saved:[...d.values()],prefs:f,visit:_};return JSON.stringify(r)},g=()=>{try{localStorage.setItem(Le,h(!0))}catch{try{localStorage.setItem(Le,h(!1))}catch{}}},_=Date.now(),v=()=>{let e;try{let t=localStorage.getItem(Le);e=t?JSON.parse(t):void 0}catch{e=void 0}if(!e)c=qe(),s=Ke().map(e=>y(e));else{s=e.feeds??[],c=e.categories??[];for(let[t,n]of Object.entries(e.items??{}))l.set(t,n);for(let t of e.read??[])u.add(t);for(let t of e.saved??[])d.set(t.item.id,t);Object.assign(f,e.prefs),f.lastVisit=e.visit}},y=({url:e,title:t=``,siteUrl:n=``,description:r=``,category:i=``})=>({id:He(e),url:Ve(e),title:t,siteUrl:n,description:r,category:i,addedAt:Date.now(),failures:0}),b=e=>s.find(t=>t.id==e),x=e=>!!b(He(e)),S=e=>!b(e.id)&&(e.category&&!c.includes(e.category)&&(c=[...c,e.category]),s=[...s,e],H(),!0),C=(e,t)=>{s=s.map(n=>n.id==e?{...n,...t}:n),H()},w=e=>{s=s.filter(t=>t.id!=e);for(let t of l.get(e)??[])u.delete(t.id);l.delete(e),H(),U(),G()},T=e=>{if(e.error&&(!e.lastFetched||e.error.time>=e.lastFetched))return`error`;if(!e.lastFetched)return`pending`;let t=Math.max(0,...(l.get(e.id)??[]).map(Ue));return Date.now()-t>2592e6?`stale`:`active`},E=e=>{let t=e.trim();return!t||c.includes(t)?!1:(c=[...c,t],H(),!0)},D=(e,t)=>{let n=t.trim();return!n||n!=e&&c.includes(n)?!1:(c=c.map(t=>t==e?n:t),s=s.map(t=>t.category==e?{...t,category:n}:t),H(),G(),!0)},O=e=>{c=c.filter(t=>t!=e),s=s.map(t=>t.category==e?{...t,category:``}:t),H(),G()},ee=(e,t)=>{let n=c.indexOf(e),r=n+t;if(n<0||r<0||r>=c.length)return;let i=[...c];i.splice(n,1),i.splice(r,0,e),c=i,H()},k=(e,t)=>{let n=Date.now(),r=new Map((l.get(e)??[]).map(e=>[e.id,e])),i=new Map;for(let a of t){let t=`${e}:${Be(a.guid)}`;if(i.has(t))continue;let o=r.get(t);i.set(t,{...a,content:a.content&&a.content.length>ze?void 0:a.content,id:t,feedId:e,fetchedAt:o?.fetchedAt??n,published:a.published??o?.published})}for(let[e,t]of r)i.has(e)||i.set(e,t);let a=[...i.values()].sort((e,t)=>Ue(t)-Ue(e)).slice(0,Re),o=a.filter(e=>!r.has(e.id)).length;return l.set(e,a),U(),o},A=e=>l.get(e)??[],j=()=>s.flatMap(e=>A(e.id)),M=e=>e.flatMap(e=>A(e)).sort(We),N=e=>A(e.split(`:`)[0]).find(t=>t.id==e)??d.get(e)?.item,P=e=>u.has(e),F=(e,t)=>{for(let n of e)t?u.add(n):u.delete(n);W()},I=e=>d.has(e),L=e=>(d.has(e.id)?d.delete(e.id):d.set(e.id,{item:e,savedAt:Date.now()}),W(),d.has(e.id)),R=()=>[...d.values()],z=e=>{Object.assign(f,e),H(),G()},B=e=>{let t=e.trim();t&&(f.recentSearches=[t,...f.recentSearches.filter(e=>e!=t)].slice(0,5),m())},V={feeds:0,items:0,marks:0,list:0},H=()=>{n.val=++V.feeds,m()},U=()=>{r.val=++V.items,m()},W=()=>{i.val=++V.marks,m()},G=()=>{a.val=++V.list},K=[],q=(e,t)=>{K=K.filter(t=>t!=e),t&&K.push(e),o.val=[...K]},J=e=>K.includes(e),Y=t.derive(()=>(n.val,[c.join(`
`),s.map(e=>`${e.id}:${e.category}`).join(`,`)].join(`|`))),X=t.derive(()=>{n.val,r.val,i.val;let e=new Map,t=new Map,a=0,o=0;for(let n of s){let r=A(n.id),i=r.filter(e=>!u.has(e.id)).length;e.set(n.id,{total:r.length,unread:i});let s=t.get(n.category)??{total:0,unread:0};s.total+=r.length,s.unread+=i,t.set(n.category,s),a+=i,o+=r.length}return{byFeed:e,byCategory:t,unread:a,total:o,saved:d.size}});return v(),n.val=++V.feeds,{feedsRev:n,itemsRev:r,marksRev:i,listRev:a,fetching:o,counts:X,structure:Y,prefs:f,get feeds(){return s},get categories(){return c},newFeed:y,getFeed:b,hasFeed:x,addFeed:S,updateFeed:C,removeFeed:w,health:T,addCategory:E,renameCategory:D,deleteCategory:O,moveCategory:ee,mergeItems:k,feedItems:A,allItems:j,itemsOfFeeds:M,findItem:N,isRead:P,setRead:F,isSaved:I,toggleSaved:L,savedItems:R,setPrefs:z,addRecentSearch:B,invalidateList:G,setFetching:q,isFetching:J,saveNow:g}}var Ye=`modulepreload`,Xe=function(e){return`/bau/frontendmentor/feed-reader/`+e},Ze={},Qe={},$e=function(e){return e.pathname.endsWith(`.css`)},et=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Z=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Xe(t,n);let r=s(t),i=$e(r);return et(Ze,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Qe[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Ye,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Qe[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Qe[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},tt=(e={})=>Object.fromEntries(Object.entries(e).map(([e,t=``])=>{try{return[e,decodeURIComponent(t)]}catch{return[e,t]}})),nt=({context:e,LayoutApp:t})=>{let{data:n}=e.stores,{Lazy:r}=Fe(e);return[{path:``,action:()=>({title:()=>`Your front page for tech content · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageLanding-BH7uyW4A.js`),[]),name:`PageLanding`})})},{path:``,layout:t,children:[{path:`all`,action:()=>({title:()=>`All items · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageAllItems-CWzhVLR9.js`),__vite__mapDeps([0,1])),name:`PageAllItems`})})},{path:`digest`,action:()=>({title:()=>`Digest · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageDigest-CSCaex7K.js`),__vite__mapDeps([2,1])),name:`PageDigest`})})},{path:`saved`,action:()=>({title:()=>`Saved · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageSaved-2hgSO2Jj.js`),__vite__mapDeps([3,1])),name:`PageSaved`})})},{path:`feeds`,action:()=>({title:()=>`Feeds · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageManage-CQHOJ52x.js`),[]),name:`PageManage`})})},{path:`category`,action:()=>({title:()=>`Uncategorized · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageCategory-CdYvcY4j.js`),__vite__mapDeps([4,1])),name:`PageCategory`})}),children:[{path:`(?<category>[^/]+)`,action:({match:e})=>{let t=tt(e.groups);return{title:()=>`${t.category} · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageCategory-CdYvcY4j.js`),__vite__mapDeps([4,1])),name:`PageCategory`,props:t})}}}]},{path:`feed`,children:[{path:`(?<feedId>[^/]+)`,action:({match:e})=>{let t=tt(e.groups),i=n.getFeed(t.feedId);return{title:()=>`${i?Ge(i):`Feed`} · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageFeedView-D3o4Ar0C.js`),__vite__mapDeps([5,1,6])),name:`PageFeedView`,props:t})}}}]},{path:`item`,children:[{path:`(?<itemId>[^/]+)`,action:({match:e})=>{let t=tt(e.groups);return{title:()=>`${n.findItem(t.itemId)?.title??`Article`} · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageReader-BOCsdrsL.js`),[]),name:`PageReader`,props:t})}}}]},{path:`search`,action:()=>({title:()=>`Search · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageSearch-CqAWLtZ4.js`),__vite__mapDeps([7,1])),name:`PageSearch`})}),children:[{path:`(?<query>[^/]+)`,action:({match:e})=>{let t=tt(e.groups);return{title:()=>`Search: ${t.query} · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageSearch-CqAWLtZ4.js`),__vite__mapDeps([7,1])),name:`PageSearch`,props:t})}}}]},{path:`.*`,action:()=>({title:()=>`Not found · Frontpage`,component:()=>r({getModule:()=>Z(()=>import(`./pageNotFound-Xv9Xt1nv.js`),__vite__mapDeps([6,1])),name:`PageNotFound`})})}]}]};function rt(e){let{bau:t,config:n}=e;return{last:t.state({href:`${n.base}/all`,title:`All items`,ids:[]})}}function it(e){let{bau:t,css:n,window:r}=e,{div:i,span:a,button:o}=t.tags,s=t.state(void 0),c,l=e=>{clearTimeout(c),s.val=e,c=setTimeout(()=>s.val=void 0,6e3)},u=()=>{clearTimeout(c),s.val=void 0},d=n`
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
  `;return r.document.body.append(i({class:d},()=>{let e=s.val;return e?i({class:`toast`},a(e.message),e.action?o({type:`button`,onclick:()=>{e.action?.(),u()}},e.actionLabel):void 0):i()})),{showToast:l,hideToast:u}}var at=[[`year`,31536e3],[`month`,2592e3],[`week`,604800],[`day`,86400],[`hour`,3600],[`minute`,60]],ot=new Intl.RelativeTimeFormat(`en`,{numeric:`auto`,style:`short`}),st=(e,t=Date.now())=>{if(!e)return`no date`;let n=Math.round((e-t)/1e3);if(Math.abs(n)>=86400&&Math.abs(n)<604800){let n=e=>{let t=new Date(e);return Date.UTC(t.getFullYear(),t.getMonth(),t.getDate())};return ot.format(Math.round((n(e)-n(t))/864e5),`day`)}for(let[e,t]of at)if(Math.abs(n)>=t)return ot.format(Math.trunc(n/t),e);return`just now`},ct=e=>e?new Date(e).toLocaleString(`en`,{dateStyle:`full`,timeStyle:`short`}):`No publication date`,lt=(e,t=Date.now())=>{let n=new Date(e);n.setHours(0,0,0,0);let r=new Date(t);r.setHours(0,0,0,0);let i=Math.round((r.getTime()-n.getTime())/864e5);return i<=0?`Today`:i==1?`Yesterday`:n.toLocaleDateString(`en`,{weekday:`long`,month:`long`,day:`numeric`,...n.getFullYear()!=r.getFullYear()&&{year:`numeric`}})},ut=e=>e>99?`99+`:String(e),Q=(e,t,n=`${t}s`)=>`${e} ${e==1?t:n}`,dt=(e,t)=>{let n=t.filter(Boolean);if(!n.length)return[{text:e,match:!1}];let r=RegExp(`(${n.map(e=>e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)).join(`|`)})`,`gi`);return e.split(r).filter(Boolean).map(e=>({text:e,match:n.some(t=>t.toLowerCase()==e.toLowerCase())}))},ft=e=>e.toLowerCase().split(/\s+/).map(e=>e.trim()).filter(Boolean),pt=[`#2563eb`,`#dc2626`,`#7c3aed`,`#0891b2`,`#ea580c`,`#16a34a`,`#db2777`,`#4f46e5`,`#0d9488`,`#b45309`],mt=e=>{let t=0;for(let n of e)t=t*31+n.charCodeAt(0)>>>0;return pt[t%pt.length]},ht={rss:`M4 11a9 9 0 0 1 9 9M4 4a16 16 0 0 1 16 16M5 19h.01`,search:`M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM20 20l-4-4`,refresh:`M20 11a8 8 0 0 0-14.7-4.3L4 8M4 4v4h4M4 13a8 8 0 0 0 14.7 4.3L20 16M20 20v-4h-4`,plus:`M12 5v14M5 12h14`,bookmark:`M6 3h12v18l-6-4-6 4z`,check:`M5 12l5 5L20 7`,checkAll:`M2 12l5 5L17 7M12 17l1 0L23 7`,external:`M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5`,left:`M15 18l-6-6 6-6`,right:`M9 18l6-6-6-6`,up:`M18 15l-6-6-6 6`,down:`M6 9l6 6 6-6`,menu:`M4 6h16M4 12h16M4 18h16`,close:`M6 6l12 12M18 6L6 18`,alert:`M12 3L2 20h20zM12 10v4M12 17h.01`,clock:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2`,ok:`M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM8 12l3 3 5-6`,list:`M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01`,compact:`M3 5h18M3 9h18M3 13h18M3 17h18M3 21h18`,cards:`M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z`,inbox:`M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6H3v-6z`,digest:`M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2zM19 15l1 2 2 1-2 1-1 2-1-2-2-1 2-1z`,settings:`M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12M20 18h0M14 4v4M8 10v4M16 16v4`,upload:`M12 15V3M7 8l5-5 5 5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4`,download:`M12 3v12M7 10l5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4`,trash:`M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3`,edit:`M4 20h4L19 9l-4-4L4 16zM13 7l4 4`,keyboard:`M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10`,dot:`M12 13a1 1 0 1 0 0-2 1 1 0 0 0 0 2z`,folder:`M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z`};function gt(e){let{svg:t,path:n}=e.bau.tagsNS(`http://www.w3.org/2000/svg`);function r(e,{size:r=18,filled:i=!1}={}){return t({class:`icon`,width:r,height:r,viewBox:`0 0 24 24`,fill:i?`currentColor`:`none`,stroke:`currentColor`,"stroke-width":1.75,"stroke-linecap":`round`,"stroke-linejoin":`round`,"aria-hidden":`true`,focusable:`false`},n({d:ht[e]}))}return{Icon:r}}var _t=40,vt=e=>{let{bau:t,config:n,announce:r,stores:i}=e,{data:a}=i,{Icon:o}=gt(e),{li:s,article:c,div:l,span:u,h3:d,a:f,p,img:m,time:h,button:g,mark:_}=t.tags,v=(e,t=`sm`)=>{let n=e?Ge(e):`?`;return u({class:[`monogram`,t],style:`background-color: ${mt(e?.id??n)}`,"aria-hidden":`true`},n.replace(/^(the|a)\s+/i,``).charAt(0).toUpperCase())},y=(e,t)=>dt(e,t).map(e=>e.match?_(e.text):e.text),b=e=>(a.marksRev.val,a.isRead(e)),x=e=>(a.marksRev.val,a.isSaved(e)),S=(e,{label:t=!1}={})=>g({type:`button`,class:[`btn`,t?``:`btn-ghost btn-icon`,`save`],"aria-pressed":()=>String(x(e.id)),"aria-label":t?void 0:`Save “${e.title}”`,title:()=>x(e.id)?`Remove from saved`:`Save for later`,onclick:()=>{let t=a.toggleSaved(e);r(t?`Saved`:`Removed from saved`)}},()=>o(`bookmark`,{filled:x(e.id)}),t?u(()=>x(e.id)?`Saved`:`Save`):void 0),C=(e,{label:t=!1}={})=>g({type:`button`,class:[`btn`,t?``:`btn-ghost btn-icon`,`mark-read`],"aria-pressed":()=>String(b(e.id)),"aria-label":t?void 0:`Mark “${e.title}” as read`,title:()=>b(e.id)?`Mark as unread`:`Mark as read`,onclick:()=>a.setRead([e.id],!a.isRead(e.id))},o(`check`),t?u(()=>b(e.id)?`Mark as unread`:`Mark as read`):void 0);return{Monogram:v,Highlighted:y,SaveButton:S,ReadButton:C,ItemRow:(e,{layout:t,showCategory:r,terms:i})=>{let g=a.getFeed(e.feedId),_=g?Ge(g):`Unsubscribed feed`,x=`title-${e.id.replace(/[^\w-]/g,`-`)}`,w=Ue(e);return s({class:()=>[`item`,b(e.id)?`read`:`unread`],"data-id":e.id},c({"aria-labelledby":x},t==`cards`&&e.image?m({class:`thumbnail`,src:e.image,alt:``,loading:`lazy`,decoding:`async`,referrerpolicy:`no-referrer`,onerror:e=>e.target.remove()}):void 0,l({class:`meta`},u({class:`unread-dot`,"aria-hidden":`true`}),v(g),u({class:`source`},_),u({"aria-hidden":`true`},`·`),h({datetime:new Date(w).toISOString(),title:ct(e.published)},st(e.published??e.fetchedAt)),r&&g?.category?u({class:`tag`},g.category):void 0),d({class:`title`},f({id:x,href:`${n.base}/item/${encodeURIComponent(e.id)}`},u({class:`text`},y(e.title,i)),u({class:`visually-hidden`},()=>b(e.id)?``:`, unread`))),t!=`compact`&&e.summary?p({class:`excerpt`},y(e.summary,i)):void 0,l({class:`actions`},S(e),C(e),e.link?f({class:`btn btn-ghost btn-icon`,href:e.link,target:`_blank`,rel:`noopener noreferrer`,title:`Open on ${_}`,"aria-label":`Open “${e.title}” on ${_} (new tab)`,onclick:()=>a.setRead([e.id],!0)},o(`external`)):void 0)))}}};function yt(e){let{bau:t,css:n,window:r,refresher:i,announce:a,showToast:o,stores:s}=e,{data:c,list:l}=s,{Icon:u}=gt(e),{section:d,header:f,div:p,h1:m,h2:h,ul:g,span:_,button:v}=t.tags,{ItemRow:y}=vt(e),b=n`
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
  `,x=[{layout:`list`,label:`List`,icon:`list`},{layout:`compact`,label:`Compact`,icon:`compact`},{layout:`cards`,label:`Cards`,icon:`cards`}],S=()=>p({"aria-hidden":`true`},[1,2,3,4,5].map(()=>p({class:`skeleton`},_(),_(),_())));function C({title:e,getItems:n,intro:s,empty:C,showCategory:w=!0,terms:T=[],feedIds:E,groupByDay:D=!0}){let O=[],ee=new Set,k=new Set,A=0,j=t.state(0),M=t.state(_t),N=r.location.pathname,P=()=>{let e=n();return c.prefs.unreadOnly?e.filter(e=>!c.isRead(e.id)):e},F=()=>{let e=c.fetching.val;if(!E)return e.length>0&&!c.allItems().length;let t=E();return t.some(t=>e.includes(t))&&!c.itemsOfFeeds(t).length},I=()=>{M.val=_t,j.val=++A},L=``,R=()=>{let t=`${c.listRev.val}:${j.val}`;t!=L&&(L=t,O=P(),ee=new Set(O.map(e=>e.id)),k=new Set(c.feeds.filter(e=>c.feedItems(e.id).length).map(e=>e.id)),l.last.val={href:N,title:e,ids:O.map(e=>e.id)})},z=()=>{let e=P().map(e=>e.id).filter(e=>!c.isRead(e));if(!e.length){a(`Nothing to mark: everything is read`);return}c.setRead(e,!0);let t=`Marked ${Q(e.length,`item`)} as read`;a(t),o({message:t,actionLabel:`Undo`,action:()=>{c.setRead(e,!1),a(`Undone`)}})},B=t.state(!1),V=async()=>{if(!E)return;B.val=!0,a(`Refreshing…`);let e=await i.refreshAll(E());B.val=!1,a(e?`Refresh complete: ${Q(e,`new item`)}`:`Refresh complete: no new items`)},H=(e,t)=>{if(!D)return g({class:`items`,role:`list`},e.map(e=>y(e,{layout:t,showCategory:w,terms:T})));let n=[];for(let t of e){let e=lt(Ue(t)),r=n[n.length-1];r?.label==e?r.items.push(t):n.push({label:e,items:[t]})}return n.map(({label:e,items:n})=>d({"aria-label":e},h({class:`day`},e),g({class:`items`,role:`list`},n.map(e=>y(e,{layout:t,showCategory:w,terms:T})))))},U=()=>{R();let e=M.val;if(!O.length)return p(()=>F()?S():C());let t=c.prefs.layout;return p({class:`list`},H(O.slice(0,e),t),O.length>e?p({class:`more`},v({type:`button`,class:`btn`,onclick:()=>{let t=e;M.val=e+_t,requestAnimationFrame(()=>requestAnimationFrame(()=>document.querySelectorAll(`main .item .title a`)[t]?.focus()))}},`Show more (${O.length-e} left)`)):void 0)},W=()=>{c.itemsRev.val,R();let e=P().filter(e=>!ee.has(e.id));if(!e.length)return p();if(!O.length||e.some(e=>!k.has(e.feedId)))return queueMicrotask(I),p();let t=e.length;return p({class:`new-items`},v({type:`button`,onclick:()=>{I(),a(`Showing ${Q(t,`new item`)}`)}},u(`up`,{size:16}),`${Q(t,`new item`)} — show`))},G=()=>(c.marksRev.val,c.itemsRev.val,n().filter(e=>!c.isRead(e.id)).length);return d({class:()=>(c.listRev.val,[b,c.prefs.layout]),"aria-labelledby":`view-title`},f({class:`list-header`},m({id:`view-title`,tabindex:`-1`},e,_({class:`count`},()=>`${ut(G())} unread`)),p({class:`toolbar`},p({class:`segmented`,role:`group`,"aria-label":`Layout`},x.map(({layout:e,label:t,icon:n})=>v({type:`button`,class:`btn btn-icon`,title:`${t} layout`,"aria-label":t,"aria-pressed":()=>(c.listRev.val,String(c.prefs.layout==e)),onclick:()=>{c.setPrefs({layout:e}),a(`${t} layout`)}},u(n)))),v({type:`button`,class:`btn`,"aria-pressed":()=>(c.listRev.val,String(c.prefs.unreadOnly)),onclick:()=>c.setPrefs({unreadOnly:!c.prefs.unreadOnly})},`Unread only`),E?v({type:`button`,class:`btn`,disabled:()=>B.val,onclick:V},()=>u(`refresh`,{size:16}),()=>B.val?`Refreshing…`:`Refresh`):void 0,v({type:`button`,class:`btn`,onclick:z},u(`checkAll`,{size:16}),`Mark all as read`))),s?p({class:`intro`},s):void 0,W,U)}return{ItemList:C,listClass:b}}function bt(e){let{bau:t,css:n,window:r,config:i,refresher:a,announce:o,showToast:s,stores:c,router:l}=e,{data:u}=c,d=t.state(!1),{Icon:f}=gt(e),{div:p,header:m,a:h,nav:g,ul:_,li:v,span:y,button:b,form:x,label:S,input:C,kbd:w,aside:T,main:E,h2:D,p:O,dialog:ee,table:k,tbody:A,tr:j,th:M,td:N}=t.tags,{Monogram:P}=vt(e),F=n`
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
  `,I=(e,{icon:t,label:n,count:r,extra:a,className:o=``})=>h({class:[`nav-link`,o],href:`${i.base}${e}`,"aria-current":()=>l.location.val.pathname==e?`page`:`false`},t,y({class:`label`},n),a?y(a):void 0,r?y({class:`count`},r):void 0),L=()=>u.counts.val,R=()=>T({id:`sidebar`,class:`sidebar`,"aria-label":`Navigation`,onclick:e=>{e.target.closest(`a`)&&(d.val=!1)}},g({"aria-label":`Main`},_({role:`list`},v(I(`/all`,{icon:f(`inbox`),label:`All items`,count:()=>ut(L().unread)})),v(I(`/digest`,{icon:f(`digest`),label:`Digest`})),v(I(`/saved`,{icon:f(`bookmark`),label:`Saved`,count:()=>ut(L().saved)})),v(I(`/feeds`,{icon:f(`settings`),label:`Manage feeds`,extra:()=>{u.feedsRev.val;let e=u.feeds.filter(e=>u.health(e)==`error`).length;return e?y({class:`warn`,title:`${Q(e,`feed`)} with errors`},f(`alert`,{size:14}),y({class:`visually-hidden`},`, ${Q(e,`feed`)} with errors`)):``}})))),g({"aria-labelledby":`categories-heading`},D({id:`categories-heading`},`Categories`),()=>{u.feedsRev.val;let e=[...u.categories,``].map(e=>({category:e,feeds:u.feeds.filter(t=>t.category==e)})).filter(({category:e,feeds:t})=>e||t.length);return _({role:`list`},e.map(({category:e,feeds:t})=>v(I(e?`/category/${encodeURIComponent(e)}`:`/category`,{className:`category`,icon:y({class:`dot`,style:`background-color: ${B(e)}`,"aria-hidden":`true`}),label:e||`Uncategorized`,count:()=>ut(L().byCategory.get(e)?.unread??0)}),t.length?_({class:`feeds`,role:`list`},t.map(e=>v(I(`/feed/${encodeURIComponent(e.id)}`,{icon:P(e),label:Ge(e),extra:()=>{u.feedsRev.val;let t=u.getFeed(e.id);return t&&u.health(t)==`error`?y({class:`warn`,title:t.error?.message},f(`alert`,{size:12}),y({class:`visually-hidden`},`, fetch error`)):``},count:()=>ut(L().byFeed.get(e.id)?.unread??0)})))):void 0)))}),p({class:`sidebar-footer`},()=>{u.feedsRev.val;let e=u.feeds.filter(e=>u.health(e)==`error`).length,t=Math.max(0,...u.feeds.map(e=>e.lastFetched??0));return p(h({href:`${i.base}/feeds`},e?y({class:`error`},f(`alert`,{size:16})):y({class:`ok`},f(`ok`,{size:16})),e?`${Q(e,`feed`)} with errors`:`All feeds healthy`),O(t?`Updated ${st(t)}`:`Not updated yet`))})),z=[`#3b82f6`,`#ec4899`,`#f59e0b`,`#6366f1`,`#a855f7`,`#14b8a6`,`#ef4444`,`#84cc16`],B=e=>{let t=u.categories.indexOf(e);return t<0?`#94a3b8`:z[t%z.length]},V,H=()=>x({class:`search`,role:`search`,onsubmit:e=>{e.preventDefault();let t=e.currentTarget.elements.namedItem(`q`).value.trim();clearTimeout(V),u.addRecentSearch(t);let n=t?`/search/${encodeURIComponent(t)}`:`/search`;l.location.val.pathname!=n&&l.navigate(n)}},S({for:`search-input`,class:`visually-hidden`},`Search articles`),f(`search`,{size:16}),C({id:`search-input`,name:`q`,class:`input`,type:`search`,placeholder:`Search articles…`,autocomplete:`off`,oninput:e=>{let t=e.target.value;clearTimeout(V),V=setTimeout(()=>{let e=t.trim(),n=e?`/search/${encodeURIComponent(e)}`:`/search`,{pathname:r}=l.location.val;r!=n&&l.navigate(n,{replace:r.startsWith(`/search`),state:{keepFocus:!0},resetScroll:!1})},200)}}),w({"aria-hidden":`true`},`/`)),U=async()=>{o(`Refreshing all feeds…`);let e=await a.refreshAll(),t=u.feeds.filter(e=>u.health(e)==`error`).length,n=`Refresh complete: ${Q(e,`new item`)}${t?`, ${Q(t,`feed`)} with errors`:``}`;o(n),s({message:n})},W=()=>m({class:`topbar`},b({type:`button`,class:`btn btn-ghost btn-icon menu-button`,"aria-label":`Menu`,"aria-controls":`sidebar`,"aria-expanded":()=>String(d.val),onclick:()=>d.val=!d.val},f(`menu`)),h({class:`logo`,href:`${i.base}/`},y({class:`mark`},f(`rss`,{size:16})),y({class:`name`},`Frontpage`)),H(),p({class:`topbar-actions`},b({type:`button`,class:`btn`,"aria-label":`Refresh all feeds`,disabled:()=>u.fetching.val.length>0,onclick:U},()=>y({class:u.fetching.val.length?`spin`:``,style:`display: inline-flex`},f(`refresh`,{size:16})),y({class:`label`,"aria-hidden":`true`},`Refresh`)),h({class:`btn btn-icon`,href:`${i.base}/feeds`,title:`Add a feed`,"aria-label":`Add a feed`},f(`plus`,{size:16})),b({type:`button`,class:`btn btn-icon`,title:`Keyboard shortcuts (?)`,"aria-label":`Keyboard shortcuts`,onclick:()=>G.showModal()},f(`keyboard`,{size:16})))),G=ee({"aria-labelledby":`shortcuts-title`},D({id:`shortcuts-title`},`Keyboard shortcuts`),b({type:`button`,class:`btn btn-ghost btn-icon close`,"aria-label":`Close`,onclick:()=>G.close()},f(`close`)),k(A([[[`j`],`Next item`],[[`k`],`Previous item`],[[`o`,`Enter`],`Open the selected item`],[[`s`],`Save or unsave the selected item`],[[`m`],`Mark the selected item read or unread`],[[`g`,`h`],`Go to all items`],[[`g`,`d`],`Go to the digest`],[[`g`,`s`],`Go to saved items`],[[`g`,`f`],`Go to the feeds page`],[[`/`],`Search`],[[`?`],`Show this help`]].map(([e,t])=>j(M({scope:`row`},e.map((t,n)=>[n?e[0]==`g`?` then `:` or `:``,w(t)])),N(t)))))),K=()=>[...document.querySelectorAll(`main .item[data-id]`)],q,J=()=>document.activeElement?.closest(`main [data-id]`)||(q?document.querySelector(`main [data-id="${CSS.escape(q)}"]`):null),Y=e=>{q=e.dataset.id,e.querySelector(`.title a`)?.focus({preventScroll:!0}),e.scrollIntoView({block:`nearest`})},X=e=>{if(document.querySelector(`main .pager`)){document.querySelector(`main a[rel="${e>0?`next`:`prev`}"][href]`)?.click();return}let t=K();if(!t.length)return;let n=J(),r=n?t.indexOf(n):-1,i=t[Math.min(Math.max(r+e,0),t.length-1)]??t[0];Y(r<0?t[0]:i)},te=()=>{let e=J()?.dataset.id;return e?u.findItem(e):void 0},ne=!1,re,ie=e=>{if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||G.open)return;let t=e.target;if(t.closest(`input, textarea, select, [contenteditable]`))e.key==`Escape`&&t.id==`search-input`&&t.blur();else if(e.key==`Escape`&&d.val)d.val=!1,document.querySelector(`.menu-button`)?.focus();else if(ne){ne=!1,clearTimeout(re);let t={h:`/all`,d:`/digest`,s:`/saved`,f:`/feeds`}[e.key];t&&(e.preventDefault(),l.location.val.pathname!=t&&l.navigate(t))}else{switch(e.key){case`j`:X(1);break;case`k`:X(-1);break;case`o`:{let e=J()?.querySelector(`.title a`);if(e)e.click();else return;break}case`s`:{let e=te();if(!e)return;o(u.toggleSaved(e)?`Saved`:`Removed from saved`);break}case`m`:{let e=te();if(!e)return;let t=!u.isRead(e.id);u.setRead([e.id],t),o(t?`Marked as read`:`Marked as unread`);break}case`/`:document.getElementById(`search-input`)?.focus();break;case`?`:G.showModal();break;case`g`:ne=!0,re=setTimeout(()=>ne=!1,1500);break;default:return}e.preventDefault()}};function ae({outlet:e}){return r.document.addEventListener(`keydown`,ie),a.start(),p({class:()=>[F,d.val?`nav-open`:``],bauUnmounted:()=>{r.document.removeEventListener(`keydown`,ie),a.stop()}},h({class:`skip-link`,href:`#main`,onclick:e=>{e.preventDefault(),document.getElementById(`main`)?.focus()}},`Skip to content`),W(),p({class:`layout`},R(),b({type:`button`,class:`backdrop`,"aria-label":`Close the menu`,tabindex:`-1`,onclick:()=>d.val=!1}),E({id:`main`,tabindex:`-1`},()=>(q=void 0,e.val))),G)}return{LayoutApp:ae}}var xt={base:`/bau/frontendmentor/feed-reader/`.replace(/\/$/,``)},$=R({config:xt});$.stores={data:Je($),list:rt($)},$.refresher=Ee($.stores.data),$.announce=Oe($);var{showToast:St,hideToast:Ct}=it($);$.showToast=St,$.hideToast=Ct,i({context:$,base:xt.base,container:document.getElementById(`app`),routes:()=>($.router.on(`show`,De($)),nt({context:$,LayoutApp:bt($).LayoutApp}))}),window.addEventListener(`pagehide`,()=>$.stores.data.saveNow());export{Q as a,We as c,Ue as d,Ve as f,Te as h,ct as i,He as l,Ke as m,vt as n,st as o,qe as p,gt as r,ft as s,yt as t,Ge as u};