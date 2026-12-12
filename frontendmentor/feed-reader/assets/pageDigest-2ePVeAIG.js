import{a as e,d as t,i as n,n as r,o as i,t as a}from"./index-DkBiI6vS.js";import{t as o}from"./empty-DMAE8pJc.js";function s(s){let{bau:c,css:l,config:u,stores:d}=s,{data:f}=d,{div:p,p:m,a:h,span:g,section:_,h1:v,h2:y,header:b,ul:x}=c.tags,{Empty:S}=o(s),{listClass:C}=a(s),{ItemRow:w}=r(s);function T(){let r=f.prefs.lastVisit,a=r??Date.now()-864e5,o=r?`since your last visit, ${i(a)} (${n(a)})`:`in the last 24 hours`,s=l`
      .digest-header {
        padding: var(--space-5) var(--space-6) var(--space-4);
        border-bottom: 1px solid var(--color-border-subtle);
        h1 {
          font-size: var(--text-xl);
          font-weight: var(--font-semibold);
          &:focus {
            outline: none;
          }
        }
        p {
          margin-top: var(--space-1);
          color: var(--color-text-secondary);
          font-size: var(--text-sm);
        }
      }
      .digest-category {
        padding-bottom: var(--space-2);
        header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: var(--space-3);
          padding: var(--space-5) var(--space-6) var(--space-1);
        }
        h2 {
          font-size: var(--text-lg);
          font-weight: var(--font-semibold);
          .count {
            font-size: var(--text-sm);
            font-weight: var(--font-regular);
            color: var(--color-text-tertiary);
          }
        }
        .more-link {
          font-size: var(--text-sm);
        }
      }
      .items {
        list-style: none;
        margin: 0;
        padding: 0;
      }
    `;return _({class:[s,C,`list`],"aria-labelledby":`view-title`},()=>{f.itemsRev.val,f.listRev.val;let n=[``,...f.categories].map(e=>{let n=f.feeds.filter(t=>t.category==e).map(e=>e.id);return{category:e,fresh:f.itemsOfFeeds(n).filter(e=>t(e)>a&&!f.isRead(e.id))}}).filter(({fresh:e})=>e.length),r=n.reduce((e,{fresh:t})=>e+t.length,0);return p(b({class:`digest-header`},v({id:`view-title`,tabindex:`-1`},`Digest`),m(r?`${e(r,`unread item`)} published ${o}.`:`Nothing new ${o}.`)),r?n.map(({category:e,fresh:t})=>_({class:`digest-category`,"aria-label":e||`Uncategorized`},b(y(e||`Uncategorized`,` `,g({class:`count`},`· ${t.length} new`)),h({class:`more-link`,href:e?`${u.base}/category/${encodeURIComponent(e)}`:`${u.base}/all`},`See all in ${e||`Uncategorized`}`)),p({class:`list`},x({class:`items`,role:`list`},t.slice(0,3).map(e=>w(e,{layout:`list`,showCategory:!1,terms:[]})))))):S(`ok`,`You're all caught up`,`Come back later, or browse all items.`,h({class:`btn`,href:`${u.base}/all`},`All items`)))})}return{PageDigest:T}}export{s as default};