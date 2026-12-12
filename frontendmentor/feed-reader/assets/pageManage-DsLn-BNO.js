import{a as e,f as t,h as n,l as r,m as i,n as a,o,p as s,r as c,u as l}from"./index-DkBiI6vS.js";var u=(e,t)=>{for(let n of e.attributes)if(n.name.toLowerCase()==t.toLowerCase())return n.value.trim();return``},d=e=>{let t=new DOMParser().parseFromString(e,`application/xml`);if(t.getElementsByTagName(`parsererror`).length)throw Error(`This file is not valid OPML`);let n=[...t.documentElement.children].find(e=>e.localName.toLowerCase()==`body`);if(t.documentElement.localName.toLowerCase()!=`opml`||!n)throw Error(`This file is not an OPML file`);let r=[],i=(e,t)=>{for(let n of e.children){if(n.localName.toLowerCase()!=`outline`)continue;let e=u(n,`xmlUrl`),a=u(n,`title`)||u(n,`text`);e?r.push({url:e,title:a||void 0,siteUrl:u(n,`htmlUrl`)||void 0,category:t.join(` / `)}):i(n,a?[...t,a]:t)}};return i(n,[]),r},f=e=>e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`),p=(e,t)=>{let n=(e,t)=>`${t}<outline type="rss" text="${f(e.title)}" title="${f(e.title)}" xmlUrl="${f(e.url)}"${e.siteUrl?` htmlUrl="${f(e.siteUrl)}"`:``}/>`,r=t.map(t=>({category:t,feeds:e.filter(e=>e.category==t)})).filter(({feeds:e})=>e.length).map(({category:e,feeds:t})=>`    <outline text="${f(e)}" title="${f(e)}">\n${t.map(e=>n(e,`      `)).join(`
`)}\n    </outline>`),i=e.filter(e=>!e.category||!t.includes(e.category)).map(e=>n(e,`    `));return`<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>Frontpage subscriptions</title>
    <dateCreated>${new Date().toUTCString()}</dateCreated>
  </head>
  <body>
${[...r,...i].join(`
`)}
  </body>
</opml>
`},m=async(e,t=4)=>{let n=[],r=0;return await Promise.all(Array.from({length:Math.min(t,e.length)},async()=>{for(;r<e.length;){let t=r++;n[t]=await e[t]()}})),n};function h(u){let{bau:f,css:h,config:g,refresher:_,announce:v,stores:y}=u,{data:b}=y,{Icon:x}=c(u),{section:S,header:C,div:w,h1:T,h2:E,h3:D,p:O,form:k,label:A,input:j,select:M,option:N,button:P,ul:F,li:I,a:L,span:R,table:z,thead:B,tbody:V,tr:H,th:U,td:W,strong:G}=f.tags,{Monogram:K}=a(u),{structure:q}=b,J=h`
    max-width: var(--feed-max-width);
    padding: var(--space-5) var(--space-6) var(--space-16);
    > header {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-3);
      h1 {
        font-size: var(--text-xl);
        font-weight: var(--font-semibold);
        &:focus {
          outline: none;
        }
      }
      .toolbar {
        display: flex;
        flex-wrap: wrap;
        gap: var(--space-2);
      }
    }
    .health-summary {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-4);
      margin-top: var(--space-3);
      font-size: var(--text-sm);
      color: var(--color-text-secondary);
      span {
        display: inline-flex;
        align-items: center;
        gap: var(--space-1);
      }
    }
    > section {
      margin-top: var(--space-10);
      > h2 {
        font-size: var(--text-lg);
        font-weight: var(--font-semibold);
      }
      > p {
        margin-top: var(--space-1);
        font-size: var(--text-sm);
        color: var(--color-text-secondary);
      }
    }
    .panel {
      margin-top: var(--space-4);
      padding: var(--space-5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background-color: var(--color-bg-secondary);
    }
    .add-form {
      display: grid;
      grid-template-columns: 1fr 12rem auto;
      align-items: end;
      gap: var(--space-3);
      .field:first-child .error-text,
      .field:first-child .hint {
        margin-top: var(--space-1);
      }
      @media (max-width: 40rem) {
        grid-template-columns: 1fr;
      }
    }
    .added {
      display: flex;
      align-items: flex-start;
      gap: var(--space-3);
      margin-top: var(--space-4);
      padding: var(--space-3) var(--space-4);
      border-radius: var(--radius-md);
      background-color: var(--color-surface);
      border: 1px solid var(--color-border);
      font-size: var(--text-sm);
      p {
        color: var(--color-text-secondary);
      }
    }
    .packs {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(15rem, 1fr));
      gap: var(--space-4);
      margin-top: var(--space-4);
      list-style: none;
      padding: 0;
    }
    .pack {
      display: grid;
      gap: var(--space-2);
      align-content: space-between;
      padding: var(--space-4);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      h3 {
        font-size: var(--text-base);
        font-weight: var(--font-semibold);
      }
      p {
        font-size: var(--text-sm);
        color: var(--color-text-secondary);
      }
    }
    .monogram {
      display: inline-grid;
      place-items: center;
      flex-shrink: 0;
      width: 1.25rem;
      height: 1.25rem;
      border-radius: var(--radius-sm);
      color: #fff;
      font-size: 0.6875rem;
      font-weight: var(--font-bold);
    }
    table {
      width: 100%;
      margin-top: var(--space-3);
      border-collapse: collapse;
      font-size: var(--text-sm);
    }
    th {
      text-align: left;
      font-weight: var(--font-medium);
      color: var(--color-text-tertiary);
    }
    th,
    td {
      padding: var(--space-2) var(--space-2);
      border-bottom: 1px solid var(--color-border-subtle);
      vertical-align: top;
    }
    .feeds-group {
      margin-top: var(--space-6);
      h3 {
        font-size: var(--text-sm);
        font-weight: var(--font-semibold);
        text-transform: uppercase;
        letter-spacing: 0.06em;
        color: var(--color-text-tertiary);
      }
    }
    .feed-row {
      display: grid;
      grid-template-columns: auto 1fr auto;
      gap: var(--space-3);
      align-items: start;
      padding: var(--space-3) 0;
      border-bottom: 1px solid var(--color-border-subtle);
      .name {
        font-weight: var(--font-medium);
        color: var(--color-text-primary);
        text-decoration: none;
        &:hover {
          color: var(--color-accent);
        }
      }
      .url {
        font-size: var(--text-xs);
        color: var(--color-text-tertiary);
        word-break: break-all;
      }
      .actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: flex-end;
        gap: var(--space-1);
      }
      .edit-form,
      .confirm {
        grid-column: 2 / -1;
        display: flex;
        flex-wrap: wrap;
        align-items: end;
        gap: var(--space-2);
      }
      .confirm p {
        flex-basis: 100%;
        font-size: var(--text-sm);
      }
      @media (max-width: 40rem) {
        grid-template-columns: auto 1fr;
        .actions {
          grid-column: 2;
          justify-content: flex-start;
        }
      }
    }
    .status {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-1) var(--space-2);
      margin-top: var(--space-1);
      font-size: var(--text-xs);
      color: var(--color-text-tertiary);
      .badge {
        display: inline-flex;
        align-items: center;
        gap: var(--space-1);
        font-weight: var(--font-medium);
      }
      &.active .badge {
        color: var(--color-success);
      }
      &.stale .badge {
        color: var(--color-warning);
      }
      &.error .badge {
        color: var(--color-error);
      }
    }
    .categories {
      list-style: none;
      margin: var(--space-3) 0 0;
      padding: 0;
      li {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--space-2);
        padding: var(--space-2) 0;
        border-bottom: 1px solid var(--color-border-subtle);
      }
      .name {
        flex: 1;
        font-weight: var(--font-medium);
      }
      .count {
        font-size: var(--text-xs);
        color: var(--color-text-tertiary);
      }
    }
    .inline-form {
      display: flex;
      flex-wrap: wrap;
      align-items: end;
      gap: var(--space-2);
      margin-top: var(--space-3);
    }
    .import-summary {
      margin-top: var(--space-3);
      font-size: var(--text-sm);
    }
    .status-new {
      color: var(--color-success);
    }
    .status-subscribed,
    .status-duplicate {
      color: var(--color-text-tertiary);
    }
    .status-invalid {
      color: var(--color-error);
    }
    .result-list {
      margin-top: var(--space-2);
      font-size: var(--text-sm);
    }
    @media (max-width: 40rem) {
      padding-inline: var(--space-4);
    }
  `,Y=e=>x(e==`error`?`alert`:e==`active`?`ok`:`clock`,{size:14}),X={active:`Active`,stale:`Stale`,error:`Error`,pending:`Not fetched yet`},Z=(e,t,n)=>M({id:e,name:`category`,class:`input`,onchange:e=>n?.(e.target.value)},N({value:``,selected:t==``},`Uncategorized`),b.categories.map(e=>N({value:e,selected:t==e},e))),Q=()=>{let t=f.state({name:`idle`});return w({class:`panel`},k({class:`add-form`,onsubmit:async r=>{r.preventDefault();let i=r.currentTarget,a=i.elements.namedItem(`url`),o=i.elements.namedItem(`category`).value,s=a.value.trim();s&&!/^[a-z]+:\/\//i.test(s)&&(s=`https://${s}`);let c;try{c=new URL(s)}catch{c=void 0}if(!c||!/^https?:$/.test(c.protocol)||!c.hostname.includes(`.`)&&c.hostname!=`localhost`){t.val={name:`error`,message:`Enter the address of a feed, like https://example.com/feed.xml`},a.focus();return}if(b.hasFeed(c.href)){t.val={name:`error`,message:`You already follow this feed`},a.focus();return}t.val={name:`checking`},v(`Checking the feed…`);let u=await n(c.href,void 0,{discover:!0});if(!u.ok||!u.feed){let e=u.ok?`This is not an RSS or Atom feed`:u.error.message;t.val={name:`error`,message:`${e}. Check the address: it should point to an RSS or Atom feed.`},v(`Could not add the feed: ${e}`),a.focus();return}let d=u.envelope.url;if(b.hasFeed(d)){t.val={name:`error`,message:`You already follow this feed`};return}let f=Date.now(),p={...b.newFeed({url:d,title:u.feed.title,siteUrl:u.feed.siteUrl,description:u.feed.description,category:o}),format:u.feed.format,lastFetched:f,lastAttempt:f,etag:u.envelope.etag,lastModified:u.envelope.lastModified};b.addFeed(p),b.mergeItems(p.id,u.feed.items),b.invalidateList(),i.reset(),t.val={name:`added`,feedId:p.id},v(`Added ${l(p)}, ${e(u.feed.items.length,`item`)}`)},novalidate:!0},w({class:`field`},A({for:`feed-url`},`Feed or site address`),j({id:`feed-url`,name:`url`,class:`input`,type:`url`,inputmode:`url`,autocomplete:`url`,placeholder:`https://example.com/feed.xml`,required:!0,"aria-required":`true`,"aria-invalid":()=>String(t.val.name==`error`),"aria-describedby":`feed-url-message`,oninput:()=>{t.val.name==`error`&&(t.val={name:`idle`})}}),w({id:`feed-url-message`},()=>t.val.name==`error`?O({class:`error-text`},x(`alert`,{size:14}),t.val.message):O({class:`hint`},`A site address works too when the site links to its feed.`))),w({class:`field`},A({for:`feed-category`},`Category`),()=>(q.val,Z(`feed-category`,``))),P({type:`submit`,class:`btn btn-primary`,disabled:()=>t.val.name==`checking`},()=>t.val.name==`checking`?`Checking…`:`Add feed`)),()=>{if(t.val.name!=`added`)return w();let n=b.getFeed(t.val.feedId);return n?w({class:`added`,role:`status`},K(n,`md`),w(G(l(n)),n.description?O(n.description):void 0,L({href:`${g.base}/feed/${encodeURIComponent(n.id)}`},`Read ${e(b.feedItems(n.id).length,`item`)}`))):w()})},ee=()=>w(()=>{q.val;let t=s().map(e=>({category:e,feeds:i().filter(t=>t.category==e)})).map(e=>({...e,missing:e.feeds.filter(e=>!b.hasFeed(e.url))}));return t.every(e=>!e.missing.length)?O({class:`hint`},`You follow every feed of the starter packs.`):F({class:`packs`,role:`list`},t.map(({category:t,feeds:n,missing:i})=>I({class:`pack`},D(t),O(n.map(e=>e.title).join(`, `)),i.length?P({type:`button`,class:`btn`,onclick:async()=>{for(let e of i)b.addFeed(b.newFeed(e));v(`Added ${e(i.length,`feed`)} to ${t}`),await _.refreshAll(i.map(e=>r(e.url))),b.invalidateList()}},x(`plus`,{size:16}),`Add ${e(i.length,`feed`)}`):O({class:`hint`},`Added`))))}),te=()=>{let r=f.state(void 0),i=f.state(``),a=f.state(void 0),o=f.state(``),s=async n=>{let i=n.target.files?.[0];if(a.val=void 0,o.val=``,i){try{let n=d(await i.text()),a=new Set;r.val=n.map(e=>{let n=`new`,r=``;try{r=t(new URL(e.url).href)}catch{n=`invalid`}let i=r.toLowerCase();return n==`new`&&b.hasFeed(r)?n=`subscribed`:n==`new`&&a.has(i)&&(n=`duplicate`),a.add(i),{url:r||e.url,title:e.title,category:e.category,status:n}}),v(`${e(n.length,`feed`)} found in the file`)}catch(e){r.val=void 0,o.val=e.message}n.target.value=``}},c=async()=>{let t=r.val??[],o=t.filter(e=>e.status==`new`),s=t.filter(e=>e.status==`invalid`).map(e=>({title:e.title??e.url,url:e.url,message:`Not a valid URL`})),c=0,l=0;i.val=`Checking 0 of ${o.length} feeds…`,await m(o.map(e=>async()=>{let t=await n(e.url);if(c++,i.val=`Checking ${c} of ${o.length} feeds…`,!t.ok||!t.feed){s.push({title:e.title??e.url,url:e.url,message:t.ok?`Not an RSS or Atom feed`:t.error.message});return}let r=Date.now(),a={...b.newFeed({url:e.url,title:e.title||t.feed.title,siteUrl:t.feed.siteUrl,description:t.feed.description,category:e.category}),title:t.feed.title||e.title||``,customTitle:void 0,format:t.feed.format,lastFetched:r,lastAttempt:r};b.addFeed(a)&&(b.mergeItems(a.id,t.feed.items),l++)})),b.invalidateList(),i.val=``,r.val=void 0;let u=t.filter(e=>e.status==`subscribed`||e.status==`duplicate`).length;a.val={added:l,skipped:u,invalid:s},v(`Import done: ${e(l,`feed`)} added, ${e(u,`duplicate`)} skipped, ${e(s.length,`invalid feed`)}`)},l={new:`New`,subscribed:`Already subscribed`,duplicate:`Duplicate in file`,invalid:`Invalid URL`};return w({class:`panel`},w({class:`inline-form`},w({class:`field`},A({for:`opml-file`},`Import an OPML file`),j({id:`opml-file`,type:`file`,accept:`.opml,.xml,text/xml,text/x-opml`,onchange:s})),P({type:`button`,class:`btn`,onclick:ne},x(`download`,{size:16}),`Export OPML`)),()=>o.val?O({class:`error-text`,role:`alert`},x(`alert`,{size:14}),o.val):w(),()=>{let t=r.val;if(!t)return w();let n=e=>t.filter(t=>t.status==e).length,a=n(`new`);return w({class:`import-preview`},O({class:`import-summary`},`${e(t.length,`feed`)} in the file: ${a} new, ${n(`subscribed`)} already subscribed, ${n(`duplicate`)} duplicated, ${n(`invalid`)} invalid.`),z(B(H(U({scope:`col`},`Feed`),U({scope:`col`},`Category`),U({scope:`col`},`Status`))),V(t.map(e=>H(W(G(e.title??`(no title)`),w({class:`hint`},e.url)),W(e.category||`Uncategorized`),W({class:`status-${e.status}`},l[e.status]))))),w({class:`inline-form`},P({type:`button`,class:`btn btn-primary`,disabled:()=>!!i.val||!a,onclick:c},()=>i.val||`Import ${e(a,`feed`)}`),P({type:`button`,class:`btn`,onclick:()=>r.val=void 0},`Cancel`)))},()=>{let t=a.val;return t?w({class:`import-summary`,role:`status`},O(G(`Import done: `),`${e(t.added,`feed`)} added, ${e(t.skipped,`duplicate`)} skipped, ${e(t.invalid.length,`invalid feed`)}.`),t.invalid.length?F({class:`result-list`},t.invalid.map(e=>I(G(e.title),`: ${e.message}`,w({class:`hint`},e.url)))):void 0):w()})},ne=()=>{let t=p(b.feeds.map(e=>({url:e.url,title:l(e),siteUrl:e.siteUrl,category:e.category})),b.categories),n=document.createElement(`a`);n.href=URL.createObjectURL(new Blob([t],{type:`text/x-opml`})),n.download=`frontpage-subscriptions.opml`,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),1e3),v(`Exported ${e(b.feeds.length,`feed`)}`)},re=t=>w(()=>{b.feedsRev.val;let n=(b.fetching.val,b.isFetching(t)),r=b.getFeed(t);if(!r)return w();let i=b.health(r);return w({class:[`status`,i]},R({class:`badge`},n?x(`refresh`,{size:14}):Y(i),n?`Fetching…`:X[i]),i==`error`&&r.error?R(r.error.message):void 0,R(r.lastFetched?`Last fetched ${o(r.lastFetched)}`:`Never fetched`),i==`error`&&r.error?R(r.error.permanent?`Not retried automatically`:r.nextRetry?`Next retry ${o(r.nextRetry)}`:``):void 0,R(e(b.feedItems(t).length,`item`)))}),ie=e=>{let t=f.state(`view`);return I({class:`feed-row`,"data-feed":e.id},K(e,`md`),w(L({class:`name`,href:`${g.base}/feed/${encodeURIComponent(e.id)}`},()=>{b.feedsRev.val;let t=b.getFeed(e.id);return t?l(t):``}),w({class:`url`},()=>(b.feedsRev.val,b.getFeed(e.id)?.url??``)),re(e.id)),w({class:`actions`},P({type:`button`,class:`btn btn-ghost`,onclick:async()=>{await _.refresh(e.id);let t=b.getFeed(e.id);if(t){let e=b.health(t);v(e==`error`?`${l(t)}: ${t.error?.message}`:`${l(t)} refreshed`)}},disabled:()=>(b.fetching.val,b.isFetching(e.id))},x(`refresh`,{size:16}),R({class:`visually-hidden`},`Refresh ${l(e)}`),R({"aria-hidden":`true`},`Refresh`)),P({type:`button`,class:`btn btn-ghost`,"aria-expanded":()=>String(t.val==`edit`),onclick:()=>t.val=t.val==`edit`?`view`:`edit`},x(`edit`,{size:16}),R({class:`visually-hidden`},`Edit ${l(e)}`),R({"aria-hidden":`true`},`Edit`)),P({type:`button`,class:`btn btn-ghost`,onclick:()=>t.val=`confirm`},x(`trash`,{size:16}),R({class:`visually-hidden`},`Remove ${l(e)}`),R({"aria-hidden":`true`},`Remove`))),()=>{if(t.val==`edit`){let n=b.getFeed(e.id)??e,r=`edit-title-${e.id}`,i=`edit-category-${e.id}`;return k({class:`edit-form`,onsubmit:r=>{r.preventDefault();let i=r.currentTarget,a=i.elements.namedItem(`title`).value.trim(),o=i.elements.namedItem(`category`).value;b.updateFeed(e.id,{customTitle:a&&a!=n.title?a:void 0,category:o}),b.invalidateList(),t.val=`view`,v(`Feed saved`)},bauMounted:({element:e})=>e.querySelector(`input`)?.focus()},w({class:`field`},A({for:r},`Title`),j({id:r,name:`title`,class:`input`,value:l(n)})),w({class:`field`},A({for:i},`Category`),Z(i,n.category)),P({type:`submit`,class:`btn btn-primary`},`Save`),P({type:`button`,class:`btn`,onclick:()=>t.val=`view`},`Cancel`))}return t.val==`confirm`?w({class:`confirm`,role:`group`,"aria-label":`Remove ${l(e)}`},O(`Remove “${l(e)}” and its items?`),P({type:`button`,class:`btn btn-danger`,bauMounted:({element:e})=>e.focus(),onclick:()=>{let t=l(b.getFeed(e.id)??e);_.cancel(e.id),b.removeFeed(e.id),v(`Removed ${t}`)}},`Remove`),P({type:`button`,class:`btn`,onclick:()=>t.val=`view`},`Cancel`)):w()})},ae=()=>w(()=>{if(q.val,!b.feeds.length)return O({class:`hint`},`No feeds yet: add one above, add a starter pack or import an OPML file.`);let e=[...b.categories,``].map(e=>({category:e,feeds:b.feeds.filter(t=>t.category==e)})).filter(({feeds:e})=>e.length);return w(e.map(({category:e,feeds:t})=>w({class:`feeds-group`},D(e||`Uncategorized`),F({role:`list`},t.map(ie)))))}),oe=(t,n,r)=>{let i=f.state(`view`),a=b.feeds.filter(e=>e.category==t).length;return I(()=>{if(i.val==`rename`){let e=`rename-${n}`;return k({class:`inline-form`,onsubmit:e=>{e.preventDefault();let n=e.currentTarget.elements.namedItem(`name`).value;b.renameCategory(t,n)?v(`Renamed to ${n.trim()}`):v(`This name is empty or already used`)},bauMounted:({element:e})=>e.querySelector(`input`)?.select()},w({class:`field`},A({for:e},`New name for ${t}`),j({id:e,name:`name`,class:`input`,value:t,required:!0})),P({type:`submit`,class:`btn btn-primary`},`Rename`),P({type:`button`,class:`btn`,onclick:()=>i.val=`view`},`Cancel`))}return i.val==`confirm`?w({class:`inline-form`,role:`group`,"aria-label":`Delete ${t}`},O(`Delete “${t}”?`,a?` Its ${e(a,`feed`)} will be uncategorized.`:``),P({type:`button`,class:`btn btn-danger`,bauMounted:({element:e})=>e.focus(),onclick:()=>{b.deleteCategory(t),v(`Deleted ${t}`)}},`Delete`),P({type:`button`,class:`btn`,onclick:()=>i.val=`view`},`Cancel`)):w({class:`inline-form`,style:`margin: 0; width: 100%`},R({class:`name`},t,` `,R({class:`count`},e(a,`feed`))),P({type:`button`,class:`btn btn-ghost btn-icon`,"aria-label":`Move ${t} up`,disabled:n==0,onclick:()=>{b.moveCategory(t,-1),v(`${t} moved up`),$(`[aria-label="Move ${CSS.escape(t)} up"]`)}},x(`up`,{size:16})),P({type:`button`,class:`btn btn-ghost btn-icon`,"aria-label":`Move ${t} down`,disabled:n==r-1,onclick:()=>{b.moveCategory(t,1),v(`${t} moved down`),$(`[aria-label="Move ${CSS.escape(t)} down"]`)}},x(`down`,{size:16})),P({type:`button`,class:`btn btn-ghost`,onclick:()=>i.val=`rename`},`Rename`,R({class:`visually-hidden`},` ${t}`)),P({type:`button`,class:`btn btn-ghost`,onclick:()=>i.val=`confirm`},`Delete`,R({class:`visually-hidden`},` ${t}`)))})},$=e=>requestAnimationFrame(()=>requestAnimationFrame(()=>{let t=document.querySelector(e);t&&!t.disabled&&t.focus()})),se=()=>w({class:`panel`},w(()=>(q.val,b.categories.length?F({class:`categories`,role:`list`},b.categories.map((e,t)=>oe(e,t,b.categories.length))):O({class:`hint`},`No categories yet.`))),k({class:`inline-form`,onsubmit:e=>{e.preventDefault();let t=e.currentTarget,n=t.elements.namedItem(`name`);b.addCategory(n.value)?(v(`Category ${n.value.trim()} added`),t.reset()):v(`This name is empty or already used`)}},w({class:`field`},A({for:`new-category`},`New category`),j({id:`new-category`,name:`name`,class:`input`,placeholder:`Newsletters`})),P({type:`submit`,class:`btn`},x(`plus`,{size:16}),`Add category`))),ce=()=>w({class:`panel`},w({class:`field`},A({for:`auto-refresh`},`Refresh the feeds automatically`),M({id:`auto-refresh`,class:`input`,onchange:e=>{b.setPrefs({autoRefresh:Number(e.target.value)}),v(`Saved`)}},[[15,`Every 15 minutes`],[30,`Every 30 minutes`],[60,`Every hour`],[0,`Manually only`]].map(([e,t])=>N({value:e,selected:b.prefs.autoRefresh==e},t))))),le=()=>O({class:`health-summary`},()=>{b.feedsRev.val,b.itemsRev.val;let e=e=>b.feeds.filter(t=>b.health(t)==e).length;return R(R({class:`status active`},R({class:`badge`},x(`ok`,{size:14}),`${e(`active`)} active`)),` `,R({class:`status stale`},R({class:`badge`},x(`clock`,{size:14}),`${e(`stale`)} stale`)),` `,R({class:`status error`},R({class:`badge`},x(`alert`,{size:14}),`${e(`error`)} with errors`)))});function ue(){return S({class:J,"aria-labelledby":`view-title`},C(w(T({id:`view-title`,tabindex:`-1`},`Feeds`),le()),w({class:`toolbar`},P({type:`button`,class:`btn`,disabled:()=>b.fetching.val.length>0,onclick:async()=>{v(`Refreshing all feeds…`);let t=await _.refreshAll(),n=b.feeds.filter(e=>b.health(e)==`error`).length;v(`Refresh complete: ${e(t,`new item`)}, ${e(n,`feed`)} with errors`)}},x(`refresh`,{size:16}),()=>b.fetching.val.length?`Fetching ${b.fetching.val.length}…`:`Refresh all`))),S({"aria-labelledby":`add-title`},E({id:`add-title`},`Add a feed`),Q()),S({"aria-labelledby":`discover-title`},E({id:`discover-title`},`Starter packs`),O(`Curated feeds by topic, to get going in one click.`),ee()),S({"aria-labelledby":`subscriptions-title`},E({id:`subscriptions-title`},`Your feeds`),ae()),S({"aria-labelledby":`categories-title`},E({id:`categories-title`},`Categories`),O(`The order here is the order of the sidebar.`),se()),S({"aria-labelledby":`opml-title`},E({id:`opml-title`},`Import and export`),O(`OPML is the file format feed readers use to exchange subscriptions.`),te()),S({"aria-labelledby":`settings-title`},E({id:`settings-title`},`Settings`),ce()))}return{PageManage:ue}}export{h as default};