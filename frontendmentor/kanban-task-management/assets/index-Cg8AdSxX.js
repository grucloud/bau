(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=({parents:n=[],routes:r})=>r.flatMap(r=>{let i=[...n,r];return[...r.action||r.redirect&&!r.children?[{chain:i,regex:t(i)}]:[],...r.children?e({parents:i,routes:r.children}):[]]}),t=e=>{let t=e.map(({path:e})=>e instanceof RegExp?e.source:e).filter(Boolean).map(e=>String.raw`\/${e}`).join(``);return RegExp(`^${t||String.raw`\/`}$`)},n=/^[\0-\x20]*[a-z][a-z\d+.-]*:/i,r=(e,t)=>{let{defaultPrevented:r,button:i,metaKey:a,ctrlKey:o,shiftKey:s,altKey:c}=e;if(r||i||a||o||s||c)return!1;let l=t.getAttribute(`href`),{target:u,origin:d,pathname:f,search:p,hash:m}=t,{location:h}=window;return!!l&&!n.test(l)&&(!u||u==`_self`)&&!t.hasAttribute(`download`)&&d==h.origin&&!(m&&f==h.pathname&&p==h.search)};function i({context:t,base:n=``,container:i,routes:a}){let{bau:o,window:s}=t,{document:c,history:l}=s,u,d=e=>{for(let{chain:t,regex:n}of u??[]){let r=e.match(n);if(r)return{chain:t,match:r}}},f=e=>{let t=d(e);if(!t)throw Error(`No route for ${e}`);return t},p=({chain:e,search:t})=>e.reduce((e,t)=>t.search?{...e,...t.search(e)}:e,Object.fromEntries(new URLSearchParams(t))),m=({chain:e,match:t},n)=>e.at(-1).action({match:t,search:n}),h=[],g={leave:new Set,show:new Set,error:new Set},_=(e,t)=>(g[e].add(t),()=>g[e].delete(t)),v=e=>{if(!g.error.size)throw e;for(let t of g.error)t({error:e,to:P.val})},y=e=>{let t=m(e,P.val.search),n=e.chain.filter(e=>e.layout),r=0;for(;h[r]&&h[r].route===n[r];)r++;let i=t.component(),a=[];for(let e=n.length-1;e>=r;e--){let t=o.state(i);i=n[e].layout({outlet:t}),a.unshift({route:n[e],outlet:t})}return{result:t,depth:r,child:i,created:a}},b=o.state();o.derive(()=>{let e=b.val?.();e&&(c.title=e)});let x=o.state(),S=new Map,C=e=>{for(let t of c.head.querySelectorAll(`meta[name]`))if(t.name==e)return t},w=(e,t)=>{let n=C(e);if(t==null)return n?.remove();n||(n=c.createElement(`meta`),n.name=e,c.head.append(n)),n.content=t},T=(e={})=>{for(let t in e)e[t]!=null&&!S.has(t)&&S.set(t,C(t)?.content??null);for(let[t,n]of S)w(t,e[t]??n)};o.derive(()=>T(x.val?.()));let E,D=e=>{let t=O,n=P.val;if(E){for(let e of g.leave)if(e({from:E,to:n}),t!=O)return}let r=[...z];z.clear();let a;try{a=y(e)}catch(e){for(let e of r)z.add(e);return v(e)}let{result:o,depth:s,child:l,created:u}=a;s?h[s-1].outlet.val=l:i.replaceChildren(l),h=[...h.slice(0,s),...u],b.val=o.title;let d=o.title?.();d&&(c.title=d),x.val=o.meta,T(o.meta?.());let f={from:E,to:n,route:o};E=n;for(let e of g.show)if(e(f),t!=O)return},O=0,ee=({found:e,index:t,render:n})=>{for(;t<e.chain.length;t++){let{redirect:r}=e.chain[t],i;try{i=typeof r==`function`?r({match:e.match,search:P.val.search}):r}catch(e){return v(e)}if(i?.then){let r=t+1;return i.then(t=>n==O&&(t?H(t):ee({found:e,index:r,render:n})),e=>n==O&&v(e))}if(i)return H(i)}D(e)},k=()=>{let e=++O,t=d(F);if(!t)return v(Error(`No route for ${F}`));ee({found:t,index:0,render:e})},A=e=>e==n||e.startsWith(`${n}/`),j=e=>(A(e)?e.slice(n.length):e)||`/`,M=e=>e[0]==`/`?n+e:e,N=()=>{let{search:e,hash:t}=s.location,n=j(s.location.pathname),{_bauIndex:r,...i}=l.state??{};return{pathname:n,search:p({chain:d(n)?.chain??[],search:e}),hash:t,state:i}},P=o.state(N()),F=P.val.pathname,I=l.state?._bauIndex??0;l.replaceState({...l.state,_bauIndex:I},``);let L=()=>{P.val=N(),F!=P.val.pathname&&(F=P.val.pathname,k())},R=({url:e,replace:t=!1,state:n={},resetScroll:r=!0})=>{let i=s.location.pathname;t||=new URL(e,s.location.href).href==s.location.href,t||I++,l[t?`replaceState`:`pushState`]({...n,_bauIndex:I},``,e),r&&s.location.pathname!=i&&s.scrollTo({top:0,left:0}),L()},z=new Set,B=()=>{for(let{when:e,confirm:t}of z)if(e())return t();return!0},te=({when:e,confirm:t=()=>s.confirm(`Leave this page? Your changes will be lost.`)})=>{let n={when:e,confirm:t};return z.add(n),()=>z.delete(n)};s.addEventListener(`beforeunload`,e=>{for(let{when:t}of z)if(t())return e.preventDefault()});let V=e=>{let t=new URL(e.url,s.location.href).pathname==s.location.pathname||B();t?.then?t.then(t=>t&&R(e)):t&&R(e)},H=e=>R({url:M(e),replace:!0}),ne=(e,{search:t,...n}={})=>{let r=M(e);if(t){let e=typeof t==`function`?t(P.val.search):t,n=new URLSearchParams;for(let[t,r]of Object.entries(e))r==null||n.set(t,r);let i=String(n);r=`${r||s.location.pathname}${i&&`?`}${i}`}V({...n,url:r})},U;s.addEventListener(`popstate`,()=>{let e=l.state?._bauIndex;e??(e=I+1,l.replaceState({...l.state,_bauIndex:e},``));let t=I-e;if(I=e,U==`skip`)return U=void 0;let n=U==`pass`||j(s.location.pathname)==F||B();if(U=void 0,n===!0)return L();U=`skip`,l.go(t),n?.then?.(e=>{e&&(U=`pass`,l.go(-t))})}),c.addEventListener(`click`,e=>{let t=e.target.closest?.(`a`);t&&r(e,t)&&A(t.pathname)&&(e.preventDefault(),V({url:t.getAttribute(`href`)}))});let re=new WeakSet,W=e=>{let t=e.target.closest?.(`a`);if(t?.origin==s.location.origin&&A(t.pathname))for(let e of d(j(t.pathname))?.chain??[])e.preload&&!re.has(e)&&(re.add(e),e.preload())};c.addEventListener(`pointerover`,W),c.addEventListener(`focusin`,W);let G={resolve:({pathname:e,search:t=``})=>{let n=f(e);return m(n,p({chain:n.chain,search:t}))},navigate:ne,location:P,block:te,refresh:()=>k(),on:_};return t.router=G,u=e({routes:a()}),P.val=N(),k(),G}var a=Array.isArray,o=e=>Object.prototype.toString.call(e).slice(8,-1),s=Object.getPrototypeOf,c=(e,t)=>{if(typeof e!=`object`||!e||a(e))return!1;let n=s(e);return(n===Object.prototype||n===null)&&typeof e[Symbol.toStringTag]!=`string`||!(t&&e instanceof t)&&o(e)==`Object`},l=e=>typeof e==`function`&&(s(e)===Function.prototype||o(e)==`Function`),u=e=>a(e)||c(e),d=e=>p(e)?e.rawVal:e,f=e=>a(e)?e:[e],p=e=>e?.__isState,m=e=>e?._bauRaw??e,h=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},g=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],_=g.slice(0,5),v=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],y=Object.freeze({}),b=(e,t)=>c(e,t)&&!p(e),x=e=>b(e[0])?[e[0],e.slice(1)]:[{},e];function S(e){let t=e?.window??window,n=e?.onError??(({error:e})=>console.error(e)),{document:r,Node:i}=t,o,c=new Set,x=[],S,C=e=>r.createElement(e),w=e=>t.requestAnimationFrame(e),T=e=>a(e)?e:[],E=(e,t,r)=>{let i=S;S=t;try{return e(r)}catch(e){return n({error:e}),r}finally{S=i}},D=0,O=!1,ee=e=>{let{el:t}=e;return(a(t)?t[0]:t)?.isConnected?(e.det=-1,!0):e.det!==-1&&(e.det??=D,e.det==D&&(O=!0))},k=new Set,A=!1,j=()=>{A||(A=!0,w(()=>t.setTimeout(M)))},M=()=>{A=!1,D++,O=!1,c.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];ee(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&c.delete(e)}),O&&(A=!0,t.setTimeout(M,100))},N=0,P=!1,F=(e,t)=>{if(!x.length&&(P?w(I):queueMicrotask(I)),x.push([e,t,++N]),e.listeners)for(let t of e.listeners)t.dirty=!0},I=()=>{for(let e=0,t=x.length;e<t;){let n;for(let r=e;r<t;r++){let e=x[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)Y(e.computed,e);t=x.length}let e=x;x=[];let t=k;k=new Set,P=!0;let r=new Map;for(let[t,n,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(r.has(e)||r.set(e,{state:t,ops:[]}),r.get(e).ops.push(n)):r.set(e,0));let i=(e,t)=>{try{ne(e,t)}catch(e){n({error:e})}};for(let[e,n]of r){if(!n){i(e);continue}let{state:r,ops:a}=n;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?i(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?i(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&T(r.rawVal).length==e.el.children.length?i(e,[`setIndexes`,void 0,a,r.rawVal]):a.length==1&&_.includes(a[0][0])?i(e,a[0]):i(e,[`assign`,T(r.rawVal),t]))}P=!1,j()},L=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),c.add(t),t.bindings.push(e))},R=(e,t)=>{for(let n of t)p(n)&&L(e,n)},z,B={g:{add:e=>L(z,e)}},te=(e,t,r)=>{let i=S,a=z;S=B,z=e;try{return t(r)}catch(e){return n({error:e}),r}finally{S=i,z=a}},V=e=>{let t=S,n=z;S=B,z=e;try{return e.fn({element:e.el})}finally{S=t,z=n}};class H{constructor(e,t,n,r,i,a,o){this.op=N,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let ne=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:o,key:s,prp:c}=e;if(t)return W(r,o,t);if(s!==void 0)return Z(r,s,c,i?V(e):a?a({element:r})(...n.map(d)):n.val,!0);let l=i?V(e):a?a({element:r,renderItem:o})(...n.map(d)):n.rawVal;if(l!==r){if(r.nodeType==3&&l!=null&&l!==!1&&typeof l!=`object`){r.data=l;return}let t=f(e.el=q(l)),n=f(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class U{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(e,t,n){let{s:r,d:i,p:o,t:s}=this;if(S?.g?.add(r),t===`_bauRaw`)return e;if(t===`_bauPath`)return o;let c=e[t],l=c?._bauPath;if(l?!o.length&&l[0]!==t:!p(c)&&u(c)){let n=m(c);e[t]=new Proxy(n,new U(r,i,[...o,t],s??n))}else if(a(e)&&g.includes(t)){let n=e[t];return(...a)=>{let s=n.apply(e,a);return F(r,[t,s,a,i,o]),s}}return Reflect.get(e,t,n)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),l=[...o,t],u=m(a);if(s&&m(u[l[0]])!==s){let e=u.findIndex?.(e=>m(e)===s);if(!(e>=0))return F(i),c;l[0]=``+e}let d=u;for(let e=0;e<l.length-1;e++)k.add(d=m(d[l[e]]));return F(i,[`setItem`,0,0,a,l]),c}}let re=(e,t)=>new Proxy(t,new U(e,t)),W=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let l=[],u=i,d=[],f=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&u.has(m(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(d[r]=-1,t(e,r,i)):(l[s]=!0,d[r]=s,n[s])});if(d.every(e=>e<0)){e.replaceChildren(...f);return}n.forEach((e,t)=>l[t]||e.remove());let p=h(d);for(let e=f.length-1,t=null;e>=0;t=f[e--])p[e]||s(f[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,m(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class G{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&u(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return S?.g?.add(this),this.computed&&this.dirty&&Y(this.computed,this),this.valProxy===void 0?this.valProxy=u(this.rawVal)?re(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;S?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,u(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&F(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&F(this))}}G.prototype.__isState=!0;let K=(e,t)=>new G(e,t),q=e=>{if(e==null||e===!1){let e=C(`span`);return e.style.display=`none`,e}if(typeof e==`object`){if(e.nodeType)return e;if(a(e)){let t=[];return ie(t,e),t}}return r.createTextNode(e)},ie=(e,t)=>{for(let n of t)a(n)?ie(e,n):e.push(q(n))},J=[],Y=(e,t)=>{let n=J.pop()??{g:new Set,s:new Set};t.val=E(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),J.push(n),t.dirty=!1},ae=(e,t)=>{let n=K(void 0,t);return n.computed=e,Y(e,n),n},X=(e,t)=>L(new H(e,void 0,void 0,void 0,t),t),oe=(e,t)=>{let n=t.rawVal,i=typeof n==`string`,o=i?r.createTextNode(n):q(n);X(o,t),i||!a(o)?e.appendChild(o):e.append(...o)},se=(e,t)=>{if(a(t))return ce(e,t,0);if(t==null)return;if(typeof t==`object`&&t.nodeType)return e.appendChild(t);if(p(t))return oe(e,t);if(!l(t))return e.appendChild(q(t));let n=ve(t);a(n)?e.append(...n):e.appendChild(n)},ce=(e,t,n)=>{for(let r=n;r<t.length;r++)se(e,t[r])},le=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??le(s(e),t)),ue=e=>a(e)?e.flat(1/0).filter(e=>e).join(` `):e,Z=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=ue(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},de=(e,t)=>p(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&l(e)?2:0),fe=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new H(e,t,r,void 0,n),L(a,n);else if(i==2)a=new H(e,t,r,n),s=te(a,n,{element:e});else{if(i===o)return o(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(d)),a=new H(e,t,r,void 0,n.deps,n.renderProp),R(a,n.deps)}Z(e,t,r,s,!1)},pe=(e,t,n=1)=>w(()=>e.isConnected?t():n&&pe(e,t,n-1)),Q=new Map,me,he=(e,n)=>{me??=new t.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of Q)e.isConnected||(Q.delete(e),t({element:e}));Q.size||me.disconnect()}),Q.size||me.observe(e.ownerDocument,{childList:!0,subtree:!0}),Q.set(e,n)},ge=(e,n)=>new t.MutationObserver(t=>t.forEach(t=>n({record:t,element:e}))).observe(e,{childList:!0}),_e=(e=``)=>new Proxy({},{get:(t,n)=>n!=`then`&&(t[n]??=(()=>{let t=e?r.createElementNS(e,n):C(n),a=s(t),o=e||n.includes(`-`),c=Object.create(null);return function(){let r=arguments.length,s=arguments[0],l=r>0&&b(s,i),u=o?t.cloneNode(!1):C(n),d=!1,f=!1;if(l){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&v.includes(t)){t==`bauUpdate`?u[t]=n:f=!0;continue}if(n==null)continue;let{isProp:r,autofocus:i,htmlClass:o,event:l}=c[t]??={isProp:!!le(a,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(d||=i,typeof n==`string`){r?u[t]=n:o?u.className=n:u.setAttribute(t,n);continue}if(typeof n==`function`&&r&&l&&!n.isDerived&&!(`renderProp`in n)){u[t]=n;continue}let p=de(n,l);p?fe(u,t,n,r,p):r?u[t]=n:u.setAttribute(t,ue(n))}f&&s.bauChildMutated&&ge(u,s.bauChildMutated)}let p=+!!l;if(r-p==1){let e=arguments[p];typeof e==`string`&&e||typeof e==`number`?u.textContent=e:se(u,e)}else r>p&&ce(u,arguments,p);return d&&u.autofocus&&u.focus&&pe(u,()=>u.focus()),f&&(s.bauCreated?.({element:u}),(s.bauMounted||s.bauUnmounted)&&pe(u,()=>{s.bauUnmounted&&he(u,s.bauUnmounted),s.bauMounted?.({element:u})})),u}})())}),ve=e=>{let t=new H(void 0,void 0,void 0,e);return t.el=q(te(t,e,y))},ye=({deps:e,element:t,render:n,renderItem:r})=>{let i=q(n({element:t,renderItem:r})(...e.map(d))),a=new H(i,void 0,void 0,void 0,e,n,r);return R(a,e),i},be={tags:_e(),tagsNS:_e,state:K,bind:ye,loop:(e,t,n,{key:r=m}={})=>{let i=(e,t,i)=>{let a=q(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ye({deps:[e],render:({renderItem:e})=>n=>{let r=T(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:ae,stateSet:c};if(e?.templateFactory){let t=e.templateFactory({document:r,isState:p,subscribeChild:X,getPropKind:de,bindProp:fe,writeProp:Z});o=t.prepareProp,be.template=t.template}return be}var C=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},w=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},T=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function E(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=T(i,a),s=C(o);return!n.getElementById(s)&&w(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}var D=[[`neutral`,{h:`240`,s:`6%`,l:`10%`}],[`primary`,{h:`221`,s:`83%`,l:`53%`}],[`secondary`,{h:`262`,s:`83%`,l:`58%`}],[`success`,{h:`142`,s:`72%`,l:`29%`}],[`info`,{h:`201`,s:`96%`,l:`32%`}],[`warning`,{h:`26`,s:`90%`,l:`37%`}],[`danger`,{h:`0`,s:`72%`,l:`51%`}]],O=[[`light`,`1.15`],[`lighter`,`1.3`],[`lightest`,`1.7`]],ee=[[`dark`,`0.9`],[`darker`,`0.7`],[`darkest`,`0.5`]],k=e=>`var(--color-${e})`,A=()=>D.map(([e])=>`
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
  `}function R(e){let t=S(),n=E({target:window.document.getElementById(`bau-css`)});return L(n),{bau:t,...n,tr:e=>e,window,...e}}var z=`:is(${[`neutral`,`primary`,`success`,`danger`,`warning`].map(e=>`.${e}`).join(`, `)})`,B={sm:12,md:16,lg:24};function te(e,t={}){let{bau:n,css:r,keyframes:i}=e,{svg:a,circle:o}=n.tagsNS(`http://www.w3.org/2000/svg`),s=r`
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
    &${z} {
      background-color: transparent;
    }
    &:is(.plain, .outline)${z} .path {
      stroke: var(--accent-text);
    }
    &.outline${z} {
      border: none;
    }
    &.solid${z} {
      background-color: transparent;
      & .path {
        stroke: var(--font-color-inverse);
      }
    }
  `;function c({size:e=t.size??`md`,color:n=t.color??`primary`,variant:r=t.variant??`outline`,visibility:i=!0,...c}={}){return a({"aria-label":`Loading`,...c,class:{deps:[i],renderProp:()=>e=>[`spinner`,s,n,r,e==0?``:`visibility`,t.class,c.class]},role:`progressbar`,width:B[e],height:B[e],viewBox:`0 0 50 50`},o({class:`path`,cx:`25`,cy:`25`,r:`20`,fill:`none`,"stroke-width":`5`}))}return{Spinner:c}}function V(e,t={}){let{bau:n,css:r}=e,i=r`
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
    &.outline${z} {
      border: 1px solid var(--color-border-subtle);
      box-shadow: var(--shadow-s);
      color: var(--accent-text);
    }
    &.plain${z} {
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
  `;function a(...e){let[{size:r=t.size??`md`,variant:a=t.variant??`none`,color:o=t.color??`none`,href:s,...c},l]=x(e);return(s?n.tags.a:n.tags.button)({...!s&&{type:`button`},...c,class:[`button`,a,r,o,i,t.class,c.class],href:s},l)}return{Button:a}}var H={danger:`⚠`,warning:`⚠`,success:`✔`,primary:`ⓘ`,neutral:`ⓘ`};function ne(e,t={}){let{bau:n,css:r}=e,{div:i,span:a}=n.tags,o=r`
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
      &:is(.plain, .outline)${z} .icon {
        color: var(--accent-text);
      }
      &.outline${z} {
        border: 1px solid var(--accent-border);
      }
    }
  `,{Button:s}=V(e),c=({onclick:e})=>s({"aria-label":`Close`,onclick:e,class:`button-close`},`✖`);function l(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`outline`,color:s=t.color??`neutral`,onRemove:l,...u},d]=x(e);return i({...u,class:[`alert`,`alert-${r}`,t.class,r,s,n,o,u.class],role:`alert`},a({class:`icon`,"aria-hidden":`true`},H[s]),i({class:`content`},d),l&&c({onclick:l}))}return{Alert:l}}function U(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,{Spinner:a}=te(e,{size:`lg`}),{Alert:o}=ne(e,{color:`danger`}),s=()=>i({class:r`
          height: 100%;
          display: flex;
          justify-content: center;
          align-items: center;
        `},a({visibility:!0})),c=e=>o(e.message);function l({getModule:r,name:a,loading:o=t.loading??s,error:l=t.error??c,props:u={}}){let d=n.state(void 0),f=n.state(!1);return r().then(t=>{d.val=t.default(e)[a](u)}).catch(e=>{f.val=e.message}),i({"aria-busy":()=>!d.val&&!f.val},()=>f.val?l({message:f.val}):d.val??o())}return{Lazy:l}}var re=`modulepreload`,W=function(e){return`/bau/frontendmentor/kanban-task-management/`+e},G={},K={},q=function(e){return e.pathname.endsWith(`.css`)},ie=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},J=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=W(t,n);let r=s(t),i=q(r);return ie(G,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?K[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:re,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete K[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(K[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Y=({context:e,LayoutApp:t})=>{let{board:n}=e.stores,{Lazy:r}=U(e);return[{path:``,layout:t,children:[{path:``,action:()=>({title:()=>`${n.boards.val[0]?.name??`Kanban`} · Kanban`,component:()=>r({getModule:()=>J(()=>import(`./pageBoard-BMxuke8P.js`),[]),name:`PageBoard`})})},{path:`board`,children:[{path:`(?<boardId>[^/]+)`,action:({match:e})=>{let t=decodeURIComponent(e.groups.boardId);return{title:()=>`${n.getBoard(t)?.name??`Board not found`} · Kanban`,component:()=>r({getModule:()=>J(()=>import(`./pageBoard-BMxuke8P.js`),[]),name:`PageBoard`,props:{boardId:t}})}}}]},{path:`.*`,action:()=>({title:()=>`Page not found · Kanban`,component:()=>r({getModule:()=>J(()=>import(`./pageNotFound-DuSmB7Pv.js`),[]),name:`PageNotFound`})})}]}]},ae={boards:[{id:`product-launch`,name:`Product Launch`,columns:[{id:`todo`,name:`Todo`,tasks:[{id:`t-pricing-page`,title:`Design the pricing page`,description:`Three plans, a monthly / yearly switch and a comparison table. Check the copy with marketing before the hand-off.`,subtasks:[{id:`s1`,title:`Wireframe`,isCompleted:!0},{id:`s2`,title:`High fidelity mockup`,isCompleted:!1},{id:`s3`,title:`Review with marketing`,isCompleted:!1}]},{id:`t-onboarding-email`,title:`Write the onboarding emails`,description:`A welcome email, a tips email on day 3 and a check-in on day 7.`,subtasks:[{id:`s1`,title:`Welcome email`,isCompleted:!1},{id:`s2`,title:`Day 3 tips`,isCompleted:!1},{id:`s3`,title:`Day 7 check-in`,isCompleted:!1}]},{id:`t-analytics`,title:`Set up product analytics`,description:``,subtasks:[{id:`s1`,title:`Pick the events to track`,isCompleted:!1},{id:`s2`,title:`Add the tracking calls`,isCompleted:!1}]}]},{id:`doing`,name:`Doing`,tasks:[{id:`t-signup-flow`,title:`Build the sign up flow`,description:`Email and password, with a confirmation link. Social sign in comes later.`,subtasks:[{id:`s1`,title:`Sign up form`,isCompleted:!0},{id:`s2`,title:`Confirmation email`,isCompleted:!0},{id:`s3`,title:`Error states`,isCompleted:!1}]},{id:`t-landing-copy`,title:`Finish the landing page copy`,description:``,subtasks:[{id:`s1`,title:`Hero`,isCompleted:!0},{id:`s2`,title:`Features`,isCompleted:!1}]}]},{id:`done`,name:`Done`,tasks:[{id:`t-brand`,title:`Choose the brand colors`,description:``,subtasks:[{id:`s1`,title:`Moodboard`,isCompleted:!0},{id:`s2`,title:`Contrast check`,isCompleted:!0}]},{id:`t-domain`,title:`Buy the domain name`,description:``,subtasks:[]}]}]},{id:`marketing-plan`,name:`Marketing Plan`,columns:[{id:`ideas`,name:`Ideas`,tasks:[{id:`t-podcast`,title:`Pitch three podcasts`,description:`Shows our customers listen to: ask in the next survey.`,subtasks:[{id:`s1`,title:`Shortlist the shows`,isCompleted:!1},{id:`s2`,title:`Write the pitch`,isCompleted:!1}]},{id:`t-case-study`,title:`Write a customer case study`,description:``,subtasks:[]}]},{id:`planned`,name:`Planned`,tasks:[{id:`t-launch-post`,title:`Launch blog post`,description:`The story of the product, with screenshots and a short video.`,subtasks:[{id:`s1`,title:`Outline`,isCompleted:!0},{id:`s2`,title:`Draft`,isCompleted:!1},{id:`s3`,title:`Screenshots`,isCompleted:!1}]}]},{id:`published`,name:`Published`,tasks:[]}]},{id:`roadmap`,name:`Roadmap`,columns:[{id:`now`,name:`Now`,tasks:[{id:`t-teams`,title:`Teams and invitations`,description:``,subtasks:[{id:`s1`,title:`Invite by email`,isCompleted:!1},{id:`s2`,title:`Roles`,isCompleted:!1}]}]},{id:`next`,name:`Next`,tasks:[{id:`t-mobile`,title:`Mobile app`,description:``,subtasks:[]}]},{id:`later`,name:`Later`,tasks:[]}]}]},X=`kanban:v1`,oe=()=>Math.random().toString(36).slice(2,10),se=e=>e.toLowerCase().normalize(`NFKD`).replace(/[̀-ͯ]/g,``).replace(/[^a-z0-9]+/g,`-`).replace(/^-|-$/g,``)||`board`,ce=(e,t)=>e.trim().toLowerCase()==t.trim().toLowerCase();function le(e){let{bau:t,window:n}=e,r=t.state((()=>{try{let e=n.localStorage.getItem(X);if(e)return JSON.parse(e).boards}catch{}return structuredClone(ae.boards)})()),i=()=>{try{n.localStorage.setItem(X,JSON.stringify({boards:r.val}))}catch{}},a=e=>{r.val=e,i()},o=(e,t)=>a(r.val.map(n=>n.id==e?t(n):n)),s=(e,t,n)=>({...e,columns:e.columns.map(e=>({...e,tasks:e.tasks.map(e=>e.id==t?n(e):e)}))}),c=e=>r.val.find(t=>t.id==e),l=(e,t)=>r.val.some(n=>n.id!=t&&ce(n.name,e)),u=(e,t=[])=>e.map(({id:e,name:n})=>{let r=t.find(t=>t.id==e);return r?{...r,name:n.trim()}:{id:oe(),name:n.trim(),tasks:[]}}),d=({name:e,columns:t})=>{let n=se(e),i=n;for(let e=2;c(i);e++)i=`${n}-${e}`;return a([...r.val,{id:i,name:e.trim(),columns:u(t)}]),i},f=(e,{name:t,columns:n})=>o(e,e=>({...e,name:t.trim(),columns:u(n,e.columns)})),p=e=>a(r.val.filter(t=>t.id!=e)),m=(e,t)=>{for(let n of e.columns){let e=n.tasks.find(({id:e})=>e==t);if(e)return{task:e,column:n}}},h=(e,t=[])=>e.map(({id:e,title:n})=>{let r=t.find(t=>t.id==e);return{id:r?.id??oe(),title:n.trim(),isCompleted:r?.isCompleted??!1}}),g=(e,{title:t,description:n,subtasks:r,columnId:i})=>{let a={id:oe(),title:t.trim(),description:n.trim(),subtasks:h(r)};return o(e,e=>({...e,columns:e.columns.map(e=>e.id==i?{...e,tasks:[...e.tasks,a]}:e)})),a.id},_=(e,t,{title:n,description:r,subtasks:i,columnId:a})=>{o(e,e=>{let o=s(e,t,e=>({...e,title:n.trim(),description:r.trim(),subtasks:h(i,e.subtasks)}));return b(o,t,a)})},v=(e,t)=>o(e,e=>({...e,columns:e.columns.map(e=>({...e,tasks:e.tasks.filter(({id:e})=>e!=t)}))})),y=(e,t,n,r)=>o(e,e=>s(e,t,e=>({...e,subtasks:e.subtasks.map(e=>e.id==n?{...e,isCompleted:r}:e)}))),b=(e,t,n,r)=>{let i=m(e,t);if(!i||i.column.id==n&&r==null)return e;let a=e.columns.map(e=>({...e,tasks:e.tasks.filter(({id:e})=>e!=t)}));return{...e,columns:a.map(e=>{if(e.id!=n)return e;let t=[...e.tasks];return t.splice(r??t.length,0,i.task),{...e,tasks:t}})}};return{boards:r,getBoard:c,nameUsed:l,addBoard:d,updateBoard:f,deleteBoard:p,findTask:m,addTask:g,updateTask:_,deleteTask:v,setSubtask:y,moveTask:(e,t,n,r)=>o(e,e=>b(e,t,n,r))}}function ue(e,t={}){let{bau:n,css:r,window:i}=e,{dialog:a,div:o}=n.tags,s,c=r`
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
    &.modal:is(.plain, .outline, .soft)${z} {
      color: inherit;
    }
  `;function l(...e){let[{size:n=t.size??`md`,variant:r=t.variant??`plain`,color:o=t.color??`neutral`,...l},u]=x(e),d=()=>m.id||`modal`,f=()=>new URLSearchParams(i.location.search).get(`modal`)==d(),p=()=>{f()&&!m.open?m.showModal():!f()&&m.open&&m.close()},m=a({...l,bauMounted:e=>{p(),i.addEventListener(`popstate`,p),l.bauMounted?.(e)},bauUnmounted:e=>{i.removeEventListener(`popstate`,p),l.bauUnmounted?.(e)},class:[`modal`,c,o,r,n,t?.class,l?.class]},u);return new MutationObserver(e=>{if(!e.some(({attributeName:e})=>e==`open`)||m.open==f())return;let t=new URLSearchParams(i.location.search);m.open?t.set(`modal`,d()):t.delete(`modal`);let n=t.toString();i.history.pushState(``,``,n?`?${n}`:i.location.pathname+i.location.hash)}).observe(m,{attributes:!0}),s=m,m}return{Modal:l,open:()=>queueMicrotask(()=>s.showModal()),close:()=>s.close()}}function Z(e,t={}){let{bau:n,css:r}=e,{div:i}=n.tags,{Modal:a,open:o,close:s}=ue(e,{class:[r`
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
  `,t.class]});function c(...e){let[t,n]=x(e);return a({id:`dialog`,...t,onclick:e=>{e.target==e.currentTarget&&s()}},i({class:`dialog-body`},n))}return{Dialog:c,open:o,close:s}}var de=(e,t)=>{for(let[e,n]of t)e.setCustomValidity(n(e.value));let n=e.checkValidity();return t.find(([e])=>!e.validity.valid)?.[0].focus(),n};function fe(e){let{bau:t}=e,{div:n,span:r}=t.tags;function i({id:e,control:i}){let a=t.state(``);return n({class:`input-wrap`},i({id:e,"aria-invalid":()=>String(!!a.val),"aria-describedby":`${e}-error`,oninvalid:e=>{e.preventDefault(),a.val=e.target.validationMessage},oninput:e=>{e.target.setCustomValidity(``),a.val=``}}),r({class:`input-error`,id:`${e}-error`},a))}return{InputWithError:i}}var pe={board:`<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M9 4v16M15 4v9"/>`,plus:`<path d="M12 5v14M5 12h14"/>`,more:`<circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/>`,chevronDown:`<path d="m6 9 6 6 6-6"/>`,cross:`<path d="M6 6l12 12M18 6 6 18"/>`,eyeOff:`<path d="M3 3l18 18M10.6 5.1A9.8 9.8 0 0 1 12 5c5 0 8.5 4.5 9.5 7a13 13 0 0 1-3 4.2M6.6 6.6C4.4 8 3 10.2 2.5 12c1 2.5 4.5 7 9.5 7 1.8 0 3.4-.6 4.7-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2"/>`,eye:`<path d="M2.5 12C3.5 9.5 7 5 12 5s8.5 4.5 9.5 7c-1 2.5-4.5 7-9.5 7s-8.5-4.5-9.5-7Z"/><circle cx="12" cy="12" r="3"/>`,sun:`<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,moon:`<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5Z"/>`};function Q(e,t=16){let n=document.createElement(`template`);return n.innerHTML=`<svg class="icon" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${pe[e]}</svg>`,n.content.firstElementChild}var me=0,he=(e,t)=>{let n=e.elements.namedItem(t);return n?n instanceof RadioNodeList?[...n]:[n]:[]};function ge(e){let{bau:t,css:n}=e,{div:r,input:i,button:a,ul:o,li:s,p:c}=t.tags,{InputWithError:l}=fe(e),u=n`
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
  `;function d({label:e,name:n,addLabel:d,itemLabel:f,items:p,placeholders:m}){let h=`list-field-${++me}`,g=t.state(p),_=0,v=!1,y=e=>he(e.currentTarget.form,n).map(e=>({id:e.dataset.id||void 0,value:e.value})),b=e=>{v=!1,g.val=[...y(e),{value:``,focus:!0}]},x=e=>t=>{let n=y(t).filter((t,n)=>n!=e),r=n[Math.min(e,n.length-1)];r&&(r.focus=!0),v=!r,g.val=n},S=({id:e,value:t,autofocus:r=!1,focus:o=!1},c)=>s(l({id:`${h}-${++_}`,control:a=>i({...a,name:n,"data-id":e??``,"aria-label":`${f} ${c+1}`,class:`input`,type:`text`,value:t,placeholder:m[c%m.length],autofocus:r,bauMounted:o?({element:e})=>e.focus():void 0})}),a({type:`button`,class:`icon-button`,"aria-label":`Remove ${f.toLowerCase()} ${c+1}`,onclick:x(c)},Q(`cross`,16)));return r({class:`field`},c({class:`field-label`,id:h},e),()=>r({style:`display: contents`},o({class:u,role:`list`,"aria-labelledby":h},g.val.map(S)),a({type:`button`,class:`btn btn-secondary btn-block`,onclick:b,bauMounted:({element:e})=>v&&e.focus()},Q(`plus`,12),d)))}return{ListField:d}}var _e=0;function ve(e){let{bau:t}=e,{div:n,label:r,input:i,textarea:a}=t.tags,{InputWithError:o}=fe(e);function s({label:e,multiline:t=!1,...s}){let c=`text-field-${++_e}`;return n({class:`field`},r({for:c},e),o({id:c,control:e=>t?a({...e,class:`input`,...s}):i({...e,class:`input`,type:`text`,...s})}))}return{TextField:s}}function ye(e){let{bau:t,stores:n,router:r}=e,{form:i,h2:a,button:o,div:s,header:c,footer:l}=t.tags,{board:u}=n,{Dialog:d,open:f,close:p}=Z(e),m=t.state(void 0),{TextField:h}=ve(e),{ListField:g}=ge(e),_=({board:e,addColumn:t=!1})=>i({method:`dialog`,novalidate:!0,onsubmit:t=>{let n=t.currentTarget,{boardName:i}=n.elements,a=he(n,`column`);if(!de(n,[[i,t=>t.trim()?u.nameUsed(t,e?.id)?`Already used`:``:`Can't be empty`],...a.map((e,t)=>[e,e=>e.trim()?a.slice(0,t).some(t=>ce(t.value,e))?`Already used`:``:`Can't be empty`])]))return t.preventDefault();let o={name:i.value,columns:a.map(e=>({id:e.dataset.id||void 0,name:e.value}))};e?u.updateBoard(e.id,o):r.navigate(`/board/${u.addBoard(o)}`)},style:`display: contents`},c(a(e?`Edit Board`:`Add New Board`)),h({label:`Board Name`,name:`boardName`,value:e?.name,placeholder:`e.g. Web Design`,autofocus:!t}),g({label:`Board Columns`,name:`column`,addLabel:`Add New Column`,itemLabel:`Column`,items:e?[...e.columns.map(({id:e,name:t})=>({id:e,value:t})),...t?[{value:``,autofocus:!0}]:[]]:[{value:`Todo`},{value:`Doing`}],placeholders:[`e.g. Todo`,`e.g. Doing`,`e.g. Done`]}),l(o({type:`submit`,class:`btn btn-primary btn-block`},e?`Save Changes`:`Create New Board`)));function v(){return d({id:`board-form`,"aria-label":()=>m.val?.board?`Edit Board`:`Add New Board`},t.bind({deps:[m],render:()=>e=>e?_(e):s()}))}return{BoardFormDialog:v,open:e=>{m.val=e,f()},close:p}}function be(e){let{bau:t,css:n,window:r}=e,{div:i,button:a}=t.tags,o=t.state(r.document.documentElement.dataset.theme),s=n`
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
  `,c=()=>{o.val=o.val==`dark`?`light`:`dark`,r.document.documentElement.dataset.theme=o.val;try{r.localStorage.setItem(`kanban:theme`,o.val)}catch{}};function l(){return i({class:s},Q(`sun`,18),a({type:`button`,role:`switch`,"aria-label":`Dark theme`,"aria-checked":()=>String(o.val==`dark`),onclick:c}),Q(`moon`,16))}return{ThemeToggle:l}}function xe(e){let{bau:t,css:n,config:r,stores:i,router:a}=e,{nav:o,h2:s,ul:c,li:l,a:u,button:d,div:f}=t.tags,{board:p}=i,{ThemeToggle:m}=be(e),h=n`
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
  `,g=()=>{let e=a.location.val.pathname.match(/^\/board\/([^/]+)/);return e?decodeURIComponent(e[1]):p.boards.val[0]?.id};function _({onCreateBoard:e,onClose:t}){return f({class:h},o({"aria-labelledby":`boards-title`},s({id:`boards-title`},()=>`All boards (${p.boards.val.length})`),()=>c({role:`list`,"aria-label":`Boards`},p.boards.val.map(e=>l(u({href:`${r.base}/board/${encodeURIComponent(e.id)}`,"aria-current":()=>g()==e.id?`page`:`false`,onclick:()=>t?.()},Q(`board`,16),e.name)))),d({type:`button`,class:`new-board`,onclick:()=>{t?.(),e()}},Q(`board`,16),`+ Create New Board`)),f({class:`theme`},m()))}return{BoardNav:_}}function Se(e){let{bau:t,css:n,config:r}=e,{a:i,span:a}=t.tags,o=n`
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
  `,s=()=>a({class:`mark`,"aria-hidden":`true`},t.tags.i(),t.tags.i(),t.tags.i());function c({markOnly:e=!1}={}){return i({class:o,href:`${r.base}/`,"aria-label":e?`Kanban, home`:void 0},s(),e?``:`kanban`)}return{Logo:c}}function Ce(e){let{bau:t,css:n}=e,{div:r,aside:i,main:a,button:o}=t.tags,{BoardNav:s}=xe(e),c=Z(e,{class:`flush`}),l=ye(e),{Logo:u}=Se(e),d=t.state(!1),f=n`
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
  `,p=l.BoardFormDialog(),m=()=>l.open({}),h=c.Dialog({id:`boards-menu`,"aria-label":`Boards`},s({onCreateBoard:m,onClose:c.close}));e.openBoardsMenu=c.open;let g=!1,_=({element:e})=>g&&e.focus(),v=e=>()=>{g=!0,d.val=e};function y({outlet:e}){return r({class:()=>[f,d.val?`sidebar-hidden`:``]},i({"aria-label":`Sidebar`},r({class:`logo`},u()),r({class:`sidebar-nav`},s({onCreateBoard:m})),()=>d.val?r():o({type:`button`,class:`hide-sidebar`,bauMounted:_,onclick:v(!0)},Q(`eyeOff`,18),`Hide Sidebar`)),a({id:`main`},()=>e.val),()=>d.val?o({type:`button`,class:`show-sidebar`,"aria-label":`Show Sidebar`,bauMounted:_,onclick:v(!1)},Q(`eye`,18)):r(),h,p)}return{LayoutApp:y}}var we={base:`/bau/frontendmentor/kanban-task-management/`.replace(/\/$/,``)},$=R({config:we});$.stores={board:le($)},i({context:$,base:we.base,container:document.getElementById(`app`),routes:()=>Y({context:$,LayoutApp:Ce($).LayoutApp})});export{he as a,Z as c,ge as i,ye as n,Q as o,ve as r,de as s,Se as t};