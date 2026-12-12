import{d as e,i as t,n,r,u as i}from"./index-DkBiI6vS.js";var a=new Set(`p.br.hr.h2.h3.h4.h5.h6.ul.ol.li.dl.dt.dd.a.img.figure.figcaption.picture.pre.code.kbd.samp.blockquote.q.cite.em.strong.b.i.u.s.del.ins.mark.small.sub.sup.abbr.time.table.thead.tbody.tfoot.tr.th.td.caption.details.summary`.split(`.`)),o=new Set(`script.style.noscript.template.iframe.frame.frameset.object.embed.applet.form.input.button.select.textarea.label.nav.aside.footer.header.menu.dialog.link.meta.base.svg.math.canvas.audio.video.source.track.map.area`.split(`.`)),s=/(^|[\s_-])(ad|ads|advert\w*|sponsor\w*|promo\w*|share|sharing|social|related|newsletter|subscribe|signup|feedflare|comments?|author-bio|breadcrumbs?)($|[\s_-])/i,c={a:[`href`,`title`],img:[`src`,`alt`,`title`,`width`,`height`],abbr:[`title`],time:[`datetime`],th:[`colspan`,`rowspan`,`scope`],td:[`colspan`,`rowspan`],ol:[`start`,`reversed`],q:[`cite`],blockquote:[`cite`],code:[`class`],pre:[`class`]},l={h1:`h2`},u=(e,t,n)=>{try{let r=new URL(e.trim(),t||void 0);return n.includes(r.protocol)?r.href:void 0}catch{return}},d=e=>Number(e.getAttribute(`width`))==1||Number(e.getAttribute(`height`))==1||/(\/_\/stat\?|feedburner|pixel|tracking|\/beacon)/i.test(e.getAttribute(`src`)??``),f=(e,t,n)=>{let r=e.localName;if(o.has(r))return[];let i=`${e.getAttribute(`class`)??``} ${e.id}`;if(s.test(i))return[];let f=()=>[...e.childNodes].flatMap(e=>p(e,t,n)),m=l[r]??r;if(!a.has(m))return f();if(m==`img`&&(d(e)||!u(e.getAttribute(`src`)??e.getAttribute(`data-src`)??``,n,[`https:`,`http:`])))return[];let h=t.createElement(m);for(let t of c[m]??[]){let r=e.getAttribute(t);if(r!=null){if(t==`href`||t==`src`||t==`cite`){let e=u(r,n,[`https:`,`http:`,`mailto:`]);e&&h.setAttribute(t,e)}else if(t==`class`){let e=r.match(/\blang(?:uage)?-[\w-]+/)?.[0];e&&h.setAttribute(`class`,e)}else h.setAttribute(t,r)}}if(m==`img`&&(h.hasAttribute(`src`)||h.setAttribute(`src`,u(e.getAttribute(`data-src`)??``,n,[`https:`,`http:`])??``),h.setAttribute(`alt`,e.getAttribute(`alt`)??``),h.setAttribute(`loading`,`lazy`),h.setAttribute(`decoding`,`async`),h.setAttribute(`referrerpolicy`,`no-referrer`)),m==`a`){if(!h.hasAttribute(`href`))return f();h.setAttribute(`target`,`_blank`),h.setAttribute(`rel`,`noopener noreferrer`)}return h.append(...f()),![`br`,`hr`,`img`].includes(m)&&!h.textContent?.trim()&&!h.querySelector(`img`)?[]:[h]},p=(e,t,n)=>e.nodeType==Node.TEXT_NODE?[t.createTextNode(e.textContent??``)]:e.nodeType==Node.ELEMENT_NODE?f(e,t,n):[],m=(e,t)=>{let n=new DOMParser().parseFromString(e,`text/html`),r=document.implementation.createHTMLDocument(``),i=r.createElement(`div`);return i.append(...[...n.body.childNodes].flatMap(e=>p(e,r,t))),i.innerHTML};function h(a){let{bau:o,css:s,config:c,stores:l}=a,{data:u,list:d}=l,{Icon:f}=r(a),{article:p,nav:h,header:g,div:_,h1:v,p:y,a:b,span:x,time:S,section:C}=o.tags,{Monogram:w,SaveButton:T,ReadButton:E}=n(a),D=s`
    max-width: var(--content-max-width);
    margin: 0 auto;
    padding: var(--space-6) var(--space-6) var(--space-16);
    .reader-nav {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: var(--space-2);
      margin-bottom: var(--space-8);
      font-size: var(--text-sm);
      .back {
        display: inline-flex;
        align-items: center;
        gap: var(--space-1);
        color: var(--color-text-secondary);
        text-decoration: none;
        &:hover {
          color: var(--color-accent);
        }
      }
      .pager {
        display: flex;
        gap: var(--space-2);
      }
      .btn[aria-disabled="true"] {
        opacity: 0.45;
        pointer-events: none;
      }
    }
    .source {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      font-size: var(--text-sm);
      font-weight: var(--font-medium);
      color: var(--color-text-secondary);
      text-decoration: none;
    }
    h1 {
      margin-top: var(--space-3);
      font-size: var(--text-2xl);
      font-weight: var(--font-bold);
      line-height: var(--leading-tight);
      letter-spacing: -0.01em;
      &:focus {
        outline: none;
      }
    }
    .byline {
      margin-top: var(--space-3);
      font-size: var(--text-sm);
      color: var(--color-text-tertiary);
    }
    .reader-actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2);
      margin-top: var(--space-5);
      padding-bottom: var(--space-6);
      border-bottom: 1px solid var(--color-border);
    }
    .prose {
      margin-top: var(--space-8);
      font-family: var(--font-serif);
      font-size: 1.125rem;
      line-height: 1.7;
      color: var(--color-text-primary);
      overflow-wrap: break-word;
      > * + * {
        margin-top: 1.1em;
      }
      h2,
      h3,
      h4,
      h5,
      h6 {
        margin-top: 1.6em;
        font-family: var(--font-sans);
        line-height: var(--leading-snug);
      }
      h2 {
        font-size: var(--text-xl);
      }
      h3 {
        font-size: var(--text-lg);
      }
      img {
        display: block;
        border-radius: var(--radius-md);
      }
      figcaption {
        margin-top: var(--space-2);
        font-family: var(--font-sans);
        font-size: var(--text-sm);
        color: var(--color-text-tertiary);
      }
      blockquote {
        margin-inline: 0;
        padding-left: var(--space-4);
        border-left: 3px solid var(--color-border);
        color: var(--color-text-secondary);
      }
      pre {
        padding: var(--space-4);
        border-radius: var(--radius-md);
        background-color: var(--color-bg-tertiary);
        overflow-x: auto;
        font-size: var(--text-sm);
        line-height: 1.6;
      }
      code {
        font-family: var(--font-mono);
        font-size: 0.875em;
      }
      :not(pre) > code {
        padding: 0.1em 0.3em;
        border-radius: var(--radius-sm);
        background-color: var(--color-bg-tertiary);
      }
      table {
        display: block;
        max-width: 100%;
        overflow-x: auto;
        border-collapse: collapse;
        font-family: var(--font-sans);
        font-size: var(--text-sm);
      }
      th,
      td {
        padding: var(--space-2);
        border: 1px solid var(--color-border);
      }
      ul,
      ol {
        padding-left: 1.4em;
      }
    }
    .excerpt-only {
      margin-top: var(--space-8);
      padding: var(--space-5);
      border: 1px solid var(--color-border);
      border-radius: var(--radius-lg);
      background-color: var(--color-bg-secondary);
      p + p {
        margin-top: var(--space-3);
      }
      .summary {
        font-family: var(--font-serif);
        font-size: 1.125rem;
        line-height: 1.7;
      }
      .note {
        font-size: var(--text-sm);
        color: var(--color-text-secondary);
      }
    }
    .continue {
      margin-top: var(--space-10);
      padding-top: var(--space-6);
      border-top: 1px solid var(--color-border);
    }
    @media (max-width: 40rem) {
      padding-inline: var(--space-4);
      h1 {
        font-size: var(--text-xl);
      }
    }
  `;function O({itemId:n}){let r=u.findItem(n);if(!r)return C({class:D,"aria-labelledby":`view-title`},v({id:`view-title`,tabindex:`-1`},`Article not found`),y(`This item is no longer in your feeds.`),b({href:`${c.base}/all`},`Back to all items`));let a=u.getFeed(r.feedId),o=a?i(a):`Unsubscribed feed`,s=d.last.val,l=s.ids.includes(n)?s.ids:u.allItems().sort((t,n)=>e(n)-e(t)).map(({id:e})=>e),O=l.indexOf(n),k=O>0?l[O-1]:void 0,A=O>=0&&O<l.length-1?l[O+1]:void 0,j=s.ids.includes(n)?s:{href:`${c.base}/all`,title:`All items`},M=(e,t)=>b({class:`btn`,rel:t,...e?{href:`${c.base}/item/${encodeURIComponent(e)}`}:{"aria-disabled":`true`,role:`link`}},t==`prev`?f(`left`,{size:16}):void 0,t==`prev`?`Previous`:`Next`,t==`next`?f(`right`,{size:16}):void 0),N=r.link||a?.siteUrl||a?.url||``;return p({class:D,"aria-labelledby":`view-title`,"data-id":r.id,bauMounted:()=>u.setRead([r.id],!0)},h({class:`reader-nav`,"aria-label":`Article navigation`},b({class:`back`,href:j.href},f(`left`,{size:16}),`Back to ${j.title}`),_({class:`pager`},M(k,`prev`),M(A,`next`))),g(a?b({class:`source`,href:`${c.base}/feed/${encodeURIComponent(a.id)}`},w(a),o):x({class:`source`},o),v({id:`view-title`,tabindex:`-1`},r.title),y({class:`byline`},r.author?`${r.author} · `:``,S({datetime:new Date(e(r)).toISOString()},t(r.published))),_({class:`reader-actions`},r.link?b({class:`btn btn-primary`,href:r.link,target:`_blank`,rel:`noopener noreferrer`},`Open original`,f(`external`,{size:16}),x({class:`visually-hidden`},` (new tab)`)):void 0,T(r,{label:!0}),E(r,{label:!0}))),r.content?_({class:`prose`,innerHTML:m(r.content,N)}):_({class:`excerpt-only`},r.summary?y({class:`summary`},r.summary):void 0,y({class:`note`},`${o} only publishes an excerpt in its feed. Read the full article on its site.`)),r.link?y({class:`continue`},b({href:r.link,target:`_blank`,rel:`noopener noreferrer`},`Read on ${o}`,x({class:`visually-hidden`},` (new tab)`))):void 0)}return{PageReader:O}}export{h as default};