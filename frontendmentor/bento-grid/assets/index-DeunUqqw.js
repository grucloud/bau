(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=Array.isArray,t=e=>Object.prototype.toString.call(e).slice(8,-1),n=Object.getPrototypeOf,r=r=>{if(typeof r!=`object`||!r||e(r))return!1;let i=n(r);return(i===Object.prototype||i===null)&&typeof r[Symbol.toStringTag]!=`string`||t(r)==`Object`},i=e=>typeof e==`function`&&(n(e)===Function.prototype||t(e)==`Function`),a=t=>e(t)||r(t),o=e=>c(e)?e.rawVal:e,s=t=>e(t)?t:[t],c=e=>e?.__isState,l=e=>e?._bauRaw??e,u=e=>{let t=[],n=[];e.forEach((r,i)=>{if(r<0)return;let a=0,o=t.length;for(;a<o;){let n=a+o>>1;e[t[n]]<r?a=n+1:o=n}n[i]=t[a-1],t[a]=i});let r=[];for(let e=t[t.length-1];e!=null;e=n[e])r[e]=!0;return r},d=[`push`,`pop`,`shift`,`unshift`,`splice`,`sort`,`reverse`],f=d.slice(0,5),p=[`bauUpdate`,`bauCreated`,`bauMounted`,`bauUnmounted`,`bauChildMutated`],m=Object.freeze({});function h(t){let h=t?.window??window,g=t?.onError??(({error:e})=>console.error(e)),{document:_}=h,v=new Set,y=[],b,x=e=>_.createElement(e),S=e=>h.requestAnimationFrame(e),C=t=>e(t)?t:[],w=(e,t,n)=>{let r=b;b=t;try{return e(n)}catch(e){return g({error:e}),n}finally{b=r}},T=0,E=!1,D=t=>{let{element:n}=t;return(e(n)?n[0]:n)?.isConnected?(t.detachedAt=-1,!0):t.detachedAt!==-1&&(t.detachedAt??=T,t.detachedAt==T&&(E=!0))},O=new Set,k=!1,ee=()=>{k||(k=!0,S(()=>h.setTimeout(A)))},A=()=>{k=!1,T++,E=!1,v.forEach(e=>{let{bindings:t}=e,n=0;for(let e of t)D(e)&&(t[n++]=e);t.length=n,!n&&!e.computed&&v.delete(e)}),E&&(k=!0,h.setTimeout(A,100))},j=0,M=!1,N=(e,t)=>{!y.length&&(M?S(P):queueMicrotask(P)),y.push([e,t,++j]);for(let t of e.listeners)t.state.dirty=!0},P=()=>{let e=0,t=y.length;do{for(let n of new Set(y.slice(e,t).flatMap(([e])=>e.listeners)))W(n.computed,n.state);e=t,t=y.length}while(e<t);let n=y;y=[];let r=O;O=new Set,M=!0;let i=new Map;for(let[e,t,r]of n)for(let n of e.bindings)r<=n.since||(n.renderItem?(i.has(n)||i.set(n,{state:e,ops:[]}),i.get(n).ops.push(t)):i.set(n,t));let a=(e,t)=>{e.op=t;try{L(e)}catch(e){g({error:e})}};for(let[e,t]of i){if(!e.renderItem){a(e,t);continue}let{state:n,ops:i}=t;i=i.map(e=>e??[`assign`,[]]).filter(e=>!(e[0]!=`setItem`&&e[4]?.length)),i.every(e=>e[0]==`setItem`&&e[4].length>1)?a(e,[`setItems`,void 0,i]):!r.size&&i.every(e=>e[0]==`setItem`&&e[4].length==1)&&C(n.rawVal).length==e.element.children.length?a(e,[`setIndexes`,void 0,i,n.rawVal]):i.length==1&&f.includes(i[0][0])?a(e,i[0]):a(e,[`assign`,C(n.rawVal),r])}M=!1,ee()},F=(e,t)=>{c(t)&&e.dep!==t&&!e.depSet?.has(t)&&(e.dep===void 0?e.dep=t:(e.depSet??=new Set).add(t),v.add(t),t.bindings.push(e))},I=e=>{let t=b;b=e.tracker??={g:{add:t=>F(e,t)}};try{return e.renderInferred({element:e.element})}finally{b=t}},L=e=>{let{deps:t,element:n,renderInferred:r,render:i,renderItem:a,isAttribute:c,op:l=[]}=e,[u,d,f,p]=l;if(u&&a)te(n,f,(...e)=>H(a(...e)),d,p,a.key)[u]?.call();else{let l=r?I(e):i({element:n,renderItem:a})(...t.map(o));if(l!==n&&!c){let t=s(e.element=H(l)),r=s(n);if(r.length==1)r[0].replaceWith(...t);else{let e=new Set(t);r[0].before(...t);for(let t of r)e.has(t)||t.remove()}}}},R=(e,t,n=[],r)=>({get(i,o,s){if(b?.g?.add(e),o===`_bauRaw`)return i;if(o===`_bauPath`)return n;let u=i[o],f=u?._bauPath;if(f?!n.length&&f[0]!==o:!c(u)&&a(u)){let a=l(u);i[o]=new Proxy(a,R(e,t,[...n,o],r??a))}else if(d.includes(o)&&Array.isArray(i)){let r=i[o];return(...a)=>{let s=r.apply(i,a);return N(e,[o,s,a,t,n]),s}}return Reflect.get(i,o,s)},set(i,a,o,s){let c=Reflect.set(i,a,o,s),u=[...n,a],d=l(t);if(r&&l(d[u[0]])!==r){let t=d.findIndex?.(e=>l(e)===r);if(!(t>=0))return N(e),c;u[0]=``+t}let f=d;for(let e of u.slice(0,-1))O.add(f=l(f[e]));return N(e,[`setItem`,c,{prop:a,value:o},t,u]),c}}),z=(e,t)=>new Proxy(t,R(e,t)),te=(e,t,n,r,i,a)=>{let o=(e,t,r)=>e.bauUpdate?e.bauUpdate(e,t):e.replaceWith(n(t,r)),s=(t,n)=>e.moveBefore&&t.parentNode==e?e.moveBefore(t,n):e.insertBefore(t,n);return{assign:()=>{if(!r.length)return e.textContent=``;let i=[...e.children],o=new Map;i.forEach((e,t)=>{let n=e._bauKey;o.has(n)?o.get(n).push(t):o.set(n,[t])});let c=[],d=t,f=[],p=Array.from(r,(e,t)=>{let r=a(e),s=o.get(r)?.shift();return s!=null&&d.has(l(e))&&(i[s].bauUpdate?i[s].bauUpdate(i[s],e):s=void 0),s==null?(f[t]=-1,n(e,t)):(c[s]=!0,f[t]=s,i[s])});if(f.every(e=>e<0))return e.textContent=``,e.append(...p);i.forEach((e,t)=>c[t]||e.remove());let m=u(f);for(let e=p.length-1,t=null;e>=0;t=p[e--])m[e]||s(p[e],t)},setIndexes:()=>{let r=[...new Set(t.map(e=>+e[4][0]))].sort((e,t)=>e-t),o=r.map(t=>e.children[t]),c=new Map(o.map(e=>[e._bauKey,e])),l=new Set(o),u=o.map(e=>{for(;(e=e.nextSibling)&&l.has(e););return e});r.forEach((e,t)=>{let r=a(i[e]),o=c.get(r);c.delete(r),l.delete(o),s(o??n(i[e],e),u[t])});for(let e of l)e.remove()},setItems:()=>{let n=new Map;for(let[,,,e,[r]]of t)n.set(+r,e[r]);let r=[...n.keys()].sort((e,t)=>e-t),i=e.firstElementChild,a=0;for(let e of r){for(;i&&a<e;a++)i=i.nextElementSibling;if(!i)break;let t=i.nextElementSibling;o(i,n.get(e),e),i=t,a++}},push:()=>{for(let r=0;r<t.length;r++)e.appendChild(n(t[r],i.length-t.length+r))},unshift:()=>e.prepend(...t.map((e,t)=>n(e,t))),pop:()=>e.lastChild?.remove(),shift:()=>e.firstChild?.remove(),splice:()=>{let{length:i}=e.children,[a,,...o]=t;a=a<0?Math.max(i+a,0):Math.min(a,i);let s=r.length,c=e.children[a];for(let e;s--;c=e)e=c.nextElementSibling,c.remove();if(o.length){let t=o.map((e,t)=>n(e,a+t));c?c.before(...t):e.append(...t)}}}};class B{constructor(e,t){this.name=t?.name,this.onUpdate=t?.onUpdate,this.rawVal=e,this.valProxy=void 0,this.bindings=[],this.listeners=[],this.dirty=!1,this.computed=void 0}get val(){return b?.g?.add(this),this.computed&&this.dirty&&W(this.computed,this),this.valProxy===void 0?this.valProxy=a(this.rawVal)?z(this,this.rawVal):this.rawVal:this.valProxy}set val(e){let t=this.rawVal;b?.s?.add(this),this.onUpdate?.(t,e),this.rawVal=e,a(e)?(this.valProxy=z(this,e),N(this,[`assign`,e])):e!==t&&(this.valProxy=e,this.bindings.length+this.listeners.length&&N(this))}}B.prototype.__isState=!0;let V=(e,t)=>new B(e,t),H=t=>{if(t==null||t===!1){let e=x(`span`);return e.style.display=`none`,e}if(t.nodeType)return t;if(e(t)){let e=[];return U(e,t),e}return _.createTextNode(t)},U=(t,n)=>{for(let r of n)e(r)?U(t,r):t.push(H(r))},W=(e,t)=>{let n={g:new Set,s:new Set};t.val=w(e,n,t.rawVal);let r={computed:e,state:t};for(let e of n.g)e===t||n.s.has(e)||e.listeners.some(e=>e.state===t)||e.listeners.push(r);t.dirty=!1},ne=(e,t)=>{let n=V(void 0,t);return n.computed=e,W(e,n),n},re=()=>e=>e,G=(t,n,r=0)=>{for(let a=r;a<n.length;a++){let r=n[a];if(e(r))G(t,r);else if(r!=null){let n=c(r)?$({deps:[r],render:re}):i(r)?Q(r):H(r);e(n)?t.append(...n):t.appendChild(n)}}},ie={},K=(e,t)=>e&&(Object.getOwnPropertyDescriptor(e,t)??K(n(e),t)),ae=(e,t,r)=>{let i=ie[e]??={};return i[t]??=K(n(r),t)?.set??0},q=t=>e(t)?t.flat(1/0).filter(e=>e).join(` `):t,oe=(e,t,n,r,i)=>{let a=!1,o=r?n=>n!==void 0&&(e[t]=n):n=>{n=q(n),n==null?a&&e.removeAttribute(t):a&&e.getAttribute(t)===``+n||e.setAttribute(t,n),a=!0};i==1?$({deps:[n],render:()=>()=>(o(n.val),e)},!0):i==2?Q(()=>(o(n({element:e})),e),!0):$({deps:n.deps,render:()=>(...t)=>(o(n.renderProp({element:e})(...t)),e)},!0)},J=(e,t,n=1)=>S(()=>e.isConnected?t():n&&J(e,t,n-1)),se=(e,t)=>new h.MutationObserver((n,r)=>{n.some(t=>[...t.removedNodes].some(t=>t.contains(e)))&&(r.disconnect(),t?.({element:e}))}).observe(e.ownerDocument,{childList:!0,subtree:!0}),ce=(e,t)=>new h.MutationObserver((n,r)=>n.forEach(n=>t({record:n,element:e}))).observe(e,{childList:!0}),Y=e=>new Proxy(function(t,...n){let a=!c(n[0])&&r(n[0]),o=a?n[0]:m,s=e?_.createElementNS(e,t):x(t),l=!1;for(let e in o){if(!Object.hasOwn(o,e))continue;let n=o[e];if(e==`bauUpdate`&&(s[e]=n),n==null||p.includes(e))continue;l||=e.length==9&&e.toLowerCase()==`autofocus`;let r=ae(t,e,s),a=c(n)?1:i(n)&&(!e.startsWith(`on`)||n.isDerived)?2:n.renderProp?3:0;a?oe(s,e,n,r,a):r?s[e]=n:s.setAttribute(e,q(n))}return o.bauChildMutated&&ce(s,o.bauChildMutated),G(s,n,+!!a),l&&s.autofocus&&s.focus&&J(s,()=>s.focus()),o.bauCreated?.({element:s}),(o.bauMounted||o.bauUnmounted)&&J(s,()=>{se(s,o.bauUnmounted),o.bauMounted?.({element:s})}),s},{get:(e,t)=>e.bind(void 0,t)}),X=(e,t,n,r)=>{e.since=j,e.element=H(n),e.isAttribute=r;for(let n of t)F(e,n);return e.element},Z=[],Q=(e,t)=>{let n=Z.pop()??{g:new Set},r=w(e,n,{}),i=X({renderInferred:e},n.g,r,t);return n.g.clear(),Z.push(n),i},$=({deps:e,element:t,render:n,renderItem:r},i)=>X({deps:e,render:n,renderItem:r},e,n({element:t,renderItem:r})(...e.map(o)),i);return{tags:Y(),tagsNS:Y,state:V,bind:$,loop:(e,t,n,{key:r=l}={})=>{let i=(e,t)=>{let i=H(n(e,t));return i._bauKey=r(e),i};return i.key=r,$({deps:[e],render:({renderItem:e})=>n=>{for(let[r,i]of C(n).entries())t.appendChild(e(i,r));return t},renderItem:i})},derive:ne,stateSet:v}}var g=e=>{let t=0,n=11;for(;t<e.length;)n=101*n+e.charCodeAt(t++)>>>0;return`bau`+n},_=(e,t,n,r)=>{let i=e.createElement(`style`);i.id=n,i.append(r),(t??e.head).append(i)},v=(e,t)=>e.reduce((e,n,r)=>e+n+(t[r]??``),``);function y(e){let{document:t}=e?.window??window,n=e?.target?.getElementById?e.target:t,r=r=>(i,...a)=>{let o=v(i,a),s=g(o);return!n.getElementById(s)&&_(t,e?.target,s,r(s,o)),s};return{css:r((e,t)=>`.${e} { ${t} }`),keyframes:r((e,t)=>`@keyframes ${e} { ${t} }`),createGlobalStyles:r((e,t)=>t)}}function b(e){let{bau:t,css:n}=e,{h1:r,picture:i,em:a,img:o,p:s,i:c,strong:l,article:u,section:d}=t.tags,f=n`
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
  `;return function(){return u({class:f},d({class:`section1`},r(`Social Media `,l(`10x`),c(` Faster`),` with AI`),o({src:`./assets/images/illustration-five-stars.webp`,alt:``}),s(`Over 4,000 5-star reviews`)),d({class:`section2`},o({src:`./assets/images/illustration-multiple-platforms.webp`,alt:``}),r(`Manage multiple accounts and platforms.`)),d({class:`section3`},r(`Maintain a consistent posting schedule.`),i(o({src:`./assets/images/illustration-consistent-schedule.webp`,alt:``}))),d({class:`section4`},r(`Schedule to social media.`),o({src:`./assets/images/illustration-schedule-posts.webp`,alt:``}),s(`Optimize post timings to publish content at the perfect time for your audience.`)),d({class:`section5`},o({src:`./assets/images/illustration-grow-followers.webp`,alt:``}),r(`Grow followers with non-stop content.`)),d({class:`section6`},r(`> 56%`),s(`faster audience growth`),o({src:`./assets/images/illustration-audience-growth.webp`,alt:``})),d({class:`section7`},r(`Create and schedule content `,a(`quicker`),`.`),o({src:`./assets/images/illustration-create-post.webp`,alt:``})),d({class:`section8`},r(`Write your content using AI.`),o({src:`./assets/images/illustration-ai-content.webp`,alt:``})))}}var x=(e=>{let{bau:t,css:n}=e,{main:r}=t.tags,i=b(e);return function(){return r(i())}})({bau:h(),...y()});document.getElementById(`app`).replaceChildren(x());