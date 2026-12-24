(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=(r,i)=>{if(typeof r!=`object`||!r||e(r))return!1;let a=n(r);return(a===Object.prototype||a===null)&&typeof r[Symbol.toStringTag]!=`string`||!(i&&r instanceof i)&&t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({}),h=(e,t)=>r(e,t)&&!c(e);function g(t){let r=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_,Node:ee}=r,v,y=new Set,b=[],x,S=e=>_.createElement(e),C=e=>r.requestAnimationFrame(e),w=t=>e(t)?t:[],te=(e,t,n)=>{let r=x;x=t;try{return e(n)}catch(e){return g({error:e}),n}finally{x=r}},T=0,E=!1,ne=t=>{let{el:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.det=-1,!0):t.det!==-1&&(t.det??=T,t.det==T&&(E=!0))},D=new Set,O=!1,re=()=>{O||(O=!0,C(()=>r.setTimeout(k)))},k=()=>{O=!1,T++,E=!1,y.forEach(e=>{let{bindings:t}=e,n=0;for(let e=0;e<t.length;e++){let r=t[e];ne(r)&&(n!==e&&(t[n]=r),n++)}n<t.length&&(t.length=n),!n&&!e.computed&&y.delete(e)}),E&&(O=!0,r.setTimeout(k,100))},A=0,j=!1,M=(e,t)=>{if(!b.length&&(j?C(ie):queueMicrotask(ie)),b.push([e,t,++A]),e.listeners)for(let t of e.listeners)t.dirty=!0},ie=()=>{for(let e=0,t=b.length;e<t;){let n;for(let r=e;r<t;r++){let e=b[r][0].listeners;if(e)for(let t of e)(n??=new Set).add(t)}if(e=t,n)for(let e of n)G(e.computed,e);t=b.length}let e=b;b=[];let t=D;D=new Set,j=!0;let n=new Map;for(let[t,r,i]of e)for(let e of t.bindings)i<=e.op||(e.itm?(n.has(e)||n.set(e,{state:t,ops:[]}),n.get(e).ops.push(r)):n.set(e,0));let r=(e,t)=>{try{oe(e,t)}catch(e){g({error:e})}};for(let[e,i]of n){if(!i){r(e);continue}let{state:n,ops:a}=i;a.length==1&&a[0]?.[0]==`assign`&&!a[0][1].length?r(e,a[0]):(a=a.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),a.every(e=>e[0]==`setItem`&&e[4].length>1)?r(e,[`setItems`,void 0,a]):!t.size&&a.every(e=>e[0]==`setItem`&&e[4].length==1)&&w(n.rawVal).length==e.el.children.length?r(e,[`setIndexes`,void 0,a,n.rawVal]):a.length==1&&f.includes(a[0][0])?r(e,a[0]):r(e,[`assign`,w(n.rawVal),t]))}j=!1,re()},N=(e,t)=>{e.dep!==t&&!e.all?.has(t)&&(e.dep===void 0?e.dep=t:(e.all??=new Set).add(t),y.add(t),t.bindings.push(e))},ae=(e,t)=>{for(let n of t)c(n)&&N(e,n)},P,F={g:{add:e=>N(P,e)}},I=(e,t,n)=>{let r=x,i=P;x=F,P=e;try{return t(n)}catch(e){return g({error:e}),n}finally{x=r,P=i}},L=e=>{let t=x,n=P;x=F,P=e;try{return e.fn({element:e.el})}finally{x=t,P=n}};class R{constructor(e,t,n,r,i,a,o){this.op=A,this.el=e,this.key=t,this.prp=n,this.fn=r,this.dps=i,this.rnd=a,this.itm=o,this.dep=void 0,this.all=void 0,this.det=void 0}}let oe=(e,t)=>{let{dps:n,el:r,fn:i,rnd:a,itm:c,key:l,prp:u}=e;if(t)return ce(r,c,t);if(l!==void 0)return X(r,l,u,i?L(e):a?a({element:r})(...n.map(o)):n.val,!0);let d=i?L(e):a?a({element:r,renderItem:c})(...n.map(o)):n.rawVal;if(d!==r){if(r.nodeType==3&&d!=null&&d!==!1&&typeof d!=`object`){r.data=d;return}let t=s(e.el=H(d)),n=s(r);if(n.length==1)n[0].replaceWith(...t);else{let e=new Set(t);n[0].before(...t);for(let t of n)e.has(t)||t.remove()}}};class z{constructor(e,t,n=[],r){this.s=e,this.d=t,this.p=n,this.t=r}get(t,n,r){let{s:i,d:o,p:s,t:u}=this;if(x?.g?.add(i),n===`_bauRaw`)return t;if(n===`_bauPath`)return s;let f=t[n],p=f?._bauPath;if(p?!s.length&&p[0]!==n:!c(f)&&a(f)){let e=l(f);t[n]=new Proxy(e,new z(i,o,[...s,n],u??e))}else if(e(t)&&d.includes(n)){let e=t[n];return(...r)=>{let a=e.apply(t,r);return M(i,[n,a,r,o,s]),a}}return Reflect.get(t,n,r)}set(e,t,n,r){let{s:i,d:a,p:o,t:s}=this,c=Reflect.set(e,t,n,r),u=[...o,t],d=l(a);if(s&&l(d[u[0]])!==s){let e=d.findIndex?.(e=>l(e)===s);if(!(e>=0))return M(i),c;u[0]=``+e}let f=d;for(let e=0;e<u.length-1;e++)D.add(f=l(f[u[e]]));return M(i,[`setItem`,0,0,a,u]),c}}let se=(e,t)=>new Proxy(t,new z(e,t)),ce=(e,t,[n,r,i,a])=>{if(n==`assign`&&!r.length)return e.textContent=``;let{key:o}=t,s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n),c=(n,r)=>{let i=Array(n.length);for(let e=0;e<n.length;e++)i[e]=t(n[e],r+e);for(let t of i)e.insertBefore(t,null)};switch(n){case`assign`:{if(!e.children.length)return c(r,0);let n=[...e.children],a=new Map;n.forEach((e,t)=>{let n=e._bauKey;a.has(n)?a.get(n).push(t):a.set(n,[t])});let d=[],f=i,p=[],m=Array.from(r,(e,r)=>{let i=o(e),s=a.get(i)?.shift();return s!=null&&f.has(l(e))&&(n[s].bauUpdate?n[s].bauUpdate(n[s],e):s=void 0),s==null?(p[r]=-1,t(e,r,i)):(d[s]=!0,p[r]=s,n[s])});if(p.every(e=>e<0)){e.replaceChildren(...m);return}n.forEach((e,t)=>d[t]||e.remove());let h=u(p);for(let e=m.length-1,t=null;e>=0;t=m[e--])h[e]||s(m[e],t);return}case`setIndexes`:{let n=[...new Set(i.map(e=>+e[4][0]))].sort((e,t)=>e-t),r=n.map(t=>e.children[t]),c=new Map(r.map(e=>[e._bauKey,e])),l=new Set(r),u=r.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});n.forEach((e,n)=>{let r=o(a[e]),i=c.get(r);c.delete(r),l.delete(i),s(i??t(a[e],e,r),u[n])});for(let e of l)e.remove();return}case`setItems`:{let n=new Map;for(let[,,,e,[t]]of i)n.set(+t,l(e)[t]);for(let[r,i]of n){let n=e.children[r];n&&(n.bauUpdate?n.bauUpdate(n,i):n.replaceWith(t(i,r)))}return}case`push`:return c(i,a.length-i.length);case`unshift`:e.prepend(...i.map((e,n)=>t(e,n)));return;case`pop`:e.lastChild?.remove();return;case`shift`:e.firstChild?.remove();return;default:{let{length:n}=e.children,[a,,...o]=i;a=a<0?Math.max(n+a,0):Math.min(a,n);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let n=o.map((e,n)=>t(e,a+n));c?c.before(...n):e.append(...n)}}}};class B{constructor(e,t){this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=e&&typeof e==`object`&&a(e)?void 0:e,this.bindings=[],this.listeners=void 0,this.dirty=!1,this.computed=void 0}get val(){return x?.g?.add(this),this.computed&&this.dirty&&G(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?se(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;x?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=void 0,(this.bindings.length||this.listeners)&&M(this,[`assign`,e])):e!==t&&(this.valProxy=e,(this.bindings.length||this.listeners)&&M(this))}}B.prototype.__isState=!0;let V=(e,t)=>new B(e,t),H=t=>{if(t==null||t===!1){let e=S(`span`);return e.style.display=`none`,e}if(typeof t==`object`){if(t.nodeType)return t;if(e(t)){let e=[];return U(e,t),e}}return _.createTextNode(t)},U=(t,n)=>{for(let r of n)e(r)?U(t,r):t.push(H(r))},W=[],G=(e,t)=>{let n=W.pop()??{g:new Set,s:new Set};t.val=te(e,n,t.rawVal);for(let e of n.g)e===t||n.s.has(e)||(e.listeners??=new Set).add(t);n.g.clear(),n.s.clear(),W.push(n),t.dirty=!1},le=(e,t)=>{let n=V(void 0,t);return n.computed=e,G(e,n),n},K=(e,t)=>N(new R(e,void 0,void 0,void 0,t),t),ue=(t,n)=>{let r=n.rawVal,i=typeof r==`string`,a=i?_.createTextNode(r):H(r);K(a,n),i||!e(a)?t.appendChild(a):t.append(...a)},q=(t,n)=>{if(e(n))return J(t,n,0);if(n==null)return;if(typeof n==`object`&&n.nodeType)return t.appendChild(n);if(c(n))return ue(t,n);if(!i(n))return t.appendChild(H(n));let r=_e(n);e(r)?t.append(...r):t.appendChild(r)},J=(e,t,n)=>{for(let r=n;r<t.length;r++)q(e,t[r])},Y=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??Y(n(e),t)),de=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,X=(e,t,n,r,i)=>{if(n)r!==void 0&&(e[t]=r);else if(r=de(r),r==null)i&&e.removeAttribute(t);else{if(t==`class`){let t=e.className;if(typeof t==`string`){let n=``+r;t!==n&&(e.className=n);return}}(i?e.getAttribute(t):null)===``+r||e.setAttribute(t,r)}},fe=(e,t)=>c(e)?1:e.renderProp||(typeof e==`function`&&(!t||e.isDerived)&&i(e)?2:0),pe=(e,t,n,r,i)=>{let a,s;if(i==1)s=n.rawVal,a=new R(e,t,r,void 0,n),N(a,n);else if(i==2)a=new R(e,t,r,n),s=I(a,n,{element:e});else{if(i===v)return v(e,t,n,r);s=n.renderProp({element:e})(...n.deps.map(o)),a=new R(e,t,r,void 0,n.deps,n.renderProp),ae(a,n.deps)}X(e,t,r,s,!1)},Z=(e,t,n=1)=>C(()=>e.isConnected?t():n&&Z(e,t,n-1)),Q=new Map,$,me=(e,t)=>{$??=new r.MutationObserver(e=>{if(e.some(e=>e.removedNodes.length))for(let[e,t]of Q)e.isConnected||(Q.delete(e),t({element:e}));Q.size||$.disconnect()}),Q.size||$.observe(e.ownerDocument,{childList:!0,subtree:!0}),Q.set(e,t)},he=(e,t)=>new r.MutationObserver(n=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),ge=(e=``)=>new Proxy({},{get:(t,r)=>r!=`then`&&(t[r]??=(()=>{let t=e?_.createElementNS(e,r):S(r),i=n(t),a=e||r.includes(`-`),o=Object.create(null);return function(){let n=arguments.length,s=arguments[0],c=n>0&&h(s,ee),l=a?t.cloneNode(!1):S(r),u=!1,d=!1;if(c){for(let t in s){if(!Object.hasOwn(s,t))continue;let n=s[t];if(t[0]==`b`&&p.includes(t)){t==`bauUpdate`?l[t]=n:d=!0;continue}if(n==null)continue;let{isProp:r,autofocus:a,htmlClass:c,event:f}=o[t]??={isProp:!!Y(i,t)?.set,autofocus:t.length==9&&t.toLowerCase()==`autofocus`,htmlClass:!e&&t==`class`,event:t.startsWith(`on`)};if(u||=a,typeof n==`string`){r?l[t]=n:c?l.className=n:l.setAttribute(t,n);continue}if(typeof n==`function`&&r&&f&&!n.isDerived&&!(`renderProp`in n)){l[t]=n;continue}let m=fe(n,f);m?pe(l,t,n,r,m):r?l[t]=n:l.setAttribute(t,de(n))}d&&s.bauChildMutated&&he(l,s.bauChildMutated)}let f=+!!c;if(n-f==1){let e=arguments[f];typeof e==`string`&&e||typeof e==`number`?l.textContent=e:q(l,e)}else n>f&&J(l,arguments,f);return u&&l.autofocus&&l.focus&&Z(l,()=>l.focus()),d&&(s.bauCreated?.({element:l}),(s.bauMounted||s.bauUnmounted)&&Z(l,()=>{s.bauUnmounted&&me(l,s.bauUnmounted),s.bauMounted?.({element:l})})),l}})())}),_e=e=>{let t=new R(void 0,void 0,void 0,e);return t.el=H(I(t,e,m))},ve=({deps:e,element:t,render:n,renderItem:r})=>{let i=H(n({element:t,renderItem:r})(...e.map(o))),a=new R(i,void 0,void 0,void 0,e,n,r);return ae(a,e),i},ye={tags:ge(),tagsNS:ge,state:V,bind:ve,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t,i)=>{let a=H(n(e,t));return a._bauKey=i===void 0?r(e):i,a};return i.key=r,ve({deps:[e],render:({renderItem:e})=>n=>{let r=w(n);for(let n=0;n<r.length;n++)t.appendChild(e(r[n],n));return t},renderItem:i})},derive:le,stateSet:y};if(t?.templateFactory){let e=t.templateFactory({document:_,isState:c,subscribeChild:K,getPropKind:fe,bindProp:pe,writeProp:X});v=e.prepareProp,ye.template=e.template}return ye}var _=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},ee=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},v=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function y(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=v(i,a),s=_(o);return!n.getElementById(s)&&ee(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}function b(e){let{bau:t,css:n}=e,{h1:r,picture:i,em:a,img:o,p:s,i:c,strong:l,article:u,section:d}=t.tags,f=n`
    min-height: 95vh;
    max-width: 900px;
    display: grid;
    gap: 1rem;
    margin: 1rem;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    grid-template-areas:
      "section7 section1 section1 section4"
      "section7 section2 section3 section4"
      "section8 section2 section3 section4"
      "section8 section6 section5 section5";

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
      grid-template-rows: auto;
      grid-template-areas: "section1" "section2" "section3" "section4" "section5" "section6" "section7" "section8";
    }

    & section {
      background-color: var(--clr-white);
      min-height: 100px;
      min-width: 100px;
      border-radius: 0.8rem;
      padding: 1rem;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      overflow: hidden;
      &.section1 {
        grid-area: section1;
        text-align: center;
        background-color: var(--clr-primary-500);
        color: var(--clr-white);
        align-items: center;
        & h1 {
          font-size: 2rem;
          strong {
            color: var(--clr-secondary-500);
          }
        }
        & img {
          max-width: 200px;
        }
      }
      &.section2 {
        grid-area: section2;
      }

      &.section3 {
        background-color: var(--clr-secondary-500);
        grid-area: section3;
        padding-bottom: 0;
        justify-content: space-between;
        & picture {
          max-height: 100px;
          overflow: hidden;
        }
        & img {
          max-width: 250px;
        }
      }

      &.section4 {
        grid-area: section4;
        background-color: var(--clr-primary-100);
        display: flex;
        justify-content: center;
        align-items: flex-start;
        @media (max-width: 640px) {
          align-items: center;
        }

        & img {
          max-height: 200px;
        }
        & p {
          font-size: smaller;
        }
      }
      &.section5 {
        grid-area: section5;
        background-color: var(--clr-primary-500);
        color: var(--clr-white);
        display: flex;
        align-items: center;
        flex-direction: row;
        @media (max-width: 640px) {
          flex-direction: column;
        }
        & img {
          max-width: 200px;
          max-height: 200px;
        }
        & h1 {
          text-align: center;
        }
      }

      &.section6 {
        grid-area: section6;
        & h1 {
          font-size: xx-large;
        }
        & img {
          max-width: 300px;
        }
      }

      &.section7 {
        grid-area: section7;
        background-color: var(--clr-secondary-100);
        align-items: center;
        & h1 {
          font-size: 1.7rem;
          font-weight: 400;
        }
        & img {
          max-width: 150px;
        }
        & em {
          color: var(--clr-primary-500);
        }
      }

      &.section8 {
        grid-area: section8;
        background-color: var(--clr-secondary-500);
        & h1 {
          font-size: 1.7rem;
          font-weight: 400;
        }
      }
    }
  `;function p(){return u({class:f},d({class:`section1`},r(`Social Media `,l(`10x`),c(` Faster`),` with AI`),o({src:`./assets/images/illustration-five-stars.webp`,alt:``}),s(`Over 4,000 5-star reviews`)),d({class:`section2`},o({src:`./assets/images/illustration-multiple-platforms.webp`,alt:``}),r(`Manage multiple accounts and platforms.`)),d({class:`section3`},r(`Maintain a consistent posting schedule.`),i(o({src:`./assets/images/illustration-consistent-schedule.webp`,alt:``}))),d({class:`section4`},r(`Schedule to social media.`),o({src:`./assets/images/illustration-schedule-posts.webp`,alt:``}),s(`Optimize post timings to publish content at the perfect time for your audience.`)),d({class:`section5`},o({src:`./assets/images/illustration-grow-followers.webp`,alt:``}),r(`Grow followers with non-stop content.`)),d({class:`section6`},r(`> 56%`),s(`faster audience growth`),o({src:`./assets/images/illustration-audience-growth.webp`,alt:``})),d({class:`section7`},r(`Create and schedule content `,a(`quicker`),`.`),o({src:`./assets/images/illustration-create-post.webp`,alt:``})),d({class:`section8`},r(`Write your content using AI.`),o({src:`./assets/images/illustration-ai-content.webp`,alt:``})))}return{BentoGrid:p}}var{App:x}=(e=>{let{bau:t,css:n}=e,{main:r}=t.tags,{BentoGrid:i}=b(e);function a(){return r(i())}return{App:a}})({bau:g(),...y()});document.getElementById(`app`).replaceChildren(x());