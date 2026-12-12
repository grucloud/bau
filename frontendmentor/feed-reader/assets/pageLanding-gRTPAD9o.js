import{r as e}from"./index-DkBiI6vS.js";function t(t){let{bau:n,css:r,config:i}=t,{Icon:a}=e(t),{div:o,header:s,main:c,footer:l,section:u,h1:d,h2:f,h3:p,p:m,a:h,span:g,ul:_,li:v}=n.tags,y=r`
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    background:
      radial-gradient(60rem 30rem at 80% -10%, var(--color-accent-subtle), transparent 70%),
      var(--color-bg-primary);
    .landing-header,
    main,
    footer {
      width: min(100% - 2 * var(--space-6), var(--page-max-width));
      margin-inline: auto;
    }
    .landing-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: var(--space-5) 0;
    }
    .logo {
      display: flex;
      align-items: center;
      gap: var(--space-2);
      color: var(--color-text-primary);
      font-weight: var(--font-bold);
      font-size: 1.125rem;
      text-decoration: none;
    }
    .mark {
      display: grid;
      place-items: center;
      width: 1.75rem;
      height: 1.75rem;
      border-radius: var(--radius-md);
      background-color: var(--color-accent);
      color: #fff;
    }
    .hero {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1.1fr);
      align-items: center;
      gap: var(--space-12);
      padding: var(--space-16) 0 var(--space-20);
    }
    .eyebrow {
      font-size: var(--text-sm);
      font-weight: var(--font-semibold);
      color: var(--color-accent);
    }
    h1 {
      margin-top: var(--space-3);
      font-size: var(--text-3xl);
      font-weight: var(--font-bold);
      line-height: var(--leading-tight);
      letter-spacing: -0.02em;
      @media (min-width: 64rem) {
        font-size: 3rem;
      }
    }
    .lead {
      margin-top: var(--space-5);
      font-size: 1.125rem;
      color: var(--color-text-secondary);
      max-width: 34rem;
    }
    .cta {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--space-3);
      margin-top: var(--space-8);
      .btn {
        min-height: 2.75rem;
        padding: 0 var(--space-5);
        font-size: var(--text-base);
      }
    }
    .note {
      margin-top: var(--space-3);
      font-size: var(--text-sm);
      color: var(--color-text-tertiary);
    }
    /* A preview of the product, in HTML: no screenshot to load */
    .preview {
      border: 1px solid var(--color-border);
      border-radius: var(--radius-xl);
      background-color: var(--color-surface);
      box-shadow: var(--shadow-lg);
      overflow: hidden;
      font-size: var(--text-sm);
    }
    .preview-bar {
      display: flex;
      gap: 0.375rem;
      padding: var(--space-3) var(--space-4);
      border-bottom: 1px solid var(--color-border);
      span {
        width: 0.625rem;
        height: 0.625rem;
        border-radius: var(--radius-full);
        background-color: var(--color-border);
      }
    }
    .preview-body {
      display: grid;
      grid-template-columns: 9rem 1fr;
    }
    .preview-nav {
      padding: var(--space-3);
      border-right: 1px solid var(--color-border);
      background-color: var(--color-bg-secondary);
      color: var(--color-text-secondary);
      font-size: var(--text-xs);
      li {
        display: flex;
        justify-content: space-between;
        padding: var(--space-1) var(--space-2);
        border-radius: var(--radius-sm);
      }
      li:first-child {
        background-color: var(--color-accent-subtle);
        color: var(--color-accent);
        font-weight: var(--font-medium);
      }
    }
    .preview-items li {
      position: relative;
      padding: var(--space-3) var(--space-4) var(--space-3) var(--space-6);
      border-bottom: 1px solid var(--color-border-subtle);
      &::before {
        content: "";
        position: absolute;
        left: var(--space-3);
        top: 1.15rem;
        width: 0.4rem;
        height: 0.4rem;
        border-radius: var(--radius-full);
        background-color: var(--color-unread-indicator);
      }
      &.read::before {
        display: none;
      }
      .source {
        font-size: var(--text-xs);
        color: var(--color-text-tertiary);
      }
      .title {
        font-weight: var(--font-semibold);
        color: var(--color-text-primary);
      }
      &.read .title {
        color: var(--color-text-secondary);
        font-weight: var(--font-medium);
      }
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    .features {
      padding-bottom: var(--space-20);
      h2 {
        font-size: var(--text-2xl);
        font-weight: var(--font-semibold);
        line-height: var(--leading-tight);
        text-align: center;
      }
      ul {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(14rem, 1fr));
        gap: var(--space-6);
        margin-top: var(--space-10);
      }
      li {
        padding: var(--space-6);
        border: 1px solid var(--color-border);
        border-radius: var(--radius-lg);
        background-color: var(--color-surface);
      }
      .feature-icon {
        display: inline-grid;
        place-items: center;
        width: 2.5rem;
        height: 2.5rem;
        border-radius: var(--radius-md);
        background-color: var(--color-accent-subtle);
        color: var(--color-accent);
      }
      h3 {
        margin-top: var(--space-4);
        font-size: var(--text-base);
        font-weight: var(--font-semibold);
      }
      p {
        margin-top: var(--space-2);
        font-size: var(--text-sm);
        color: var(--color-text-secondary);
      }
    }
    footer {
      margin-top: auto;
      padding: var(--space-6) 0;
      border-top: 1px solid var(--color-border);
      font-size: var(--text-sm);
      color: var(--color-text-tertiary);
    }
    @media (max-width: 56rem) {
      .hero {
        grid-template-columns: minmax(0, 1fr);
        padding-top: var(--space-8);
        gap: var(--space-10);
      }
      h1 {
        font-size: var(--text-2xl);
      }
    }
    @media (max-width: 30rem) {
      .preview-body {
        grid-template-columns: 1fr;
      }
      .preview-nav {
        display: none;
      }
    }
  `,b=[{icon:`rss`,title:`Every source in one place`,text:`RSS and Atom feeds from blogs, newsletters and changelogs, in one calm, scannable list.`},{icon:`folder`,title:`Organized your way`,text:`Categories, unread counts and a digest of what's new since your last visit.`},{icon:`bookmark`,title:`Read now, or later`,text:`A clean reader view without ads or trackers, and a saved list for the long reads.`},{icon:`keyboard`,title:`Fast with the keyboard`,text:`J and K to move, S to save, M to mark as read, / to search. Press ? to see them all.`}],x=[{source:`Josh W. Comeau · 2h ago`,title:`The surprising truth about container queries`},{source:`Cloudflare Blog · 3h ago`,title:`How we cut tail latency with edge caching`},{source:`Simon Willison · 5h ago`,title:`Building RAG systems that work in production`,read:!0},{source:`Smashing Magazine · yesterday`,title:`A practical guide to colorblind-friendly design`,read:!0}];function S(){return o({class:y},s({class:`landing-header`},h({class:`logo`,href:`${i.base}/`},g({class:`mark`},a(`rss`,{size:16})),`Frontpage`),h({class:`btn`,href:`${i.base}/all`},`Open the app`)),c(u({class:`hero`,"aria-labelledby":`hero-title`},o(m({class:`eyebrow`},`Feed reader`),d({id:`hero-title`},`Your personalized front page for tech content`),m({class:`lead`},`Follow the blogs, newsletters and publications you care about, and keep up with them in one quiet place. No algorithm, no noise: your sources, your categories, your pace.`),o({class:`cta`},h({class:`btn btn-primary`,href:`${i.base}/all`},`Open your front page`,a(`right`,{size:18})),h({class:`btn`,href:`${i.base}/feeds`},a(`upload`,{size:16}),`Import OPML`)),m({class:`note`},`Starts with 19 curated feeds. No account: everything stays in this browser.`)),o({class:`preview`,"aria-hidden":`true`},o({class:`preview-bar`},g(),g(),g()),o({class:`preview-body`},_({class:`preview-nav`},v(g(`All items`),g(`47`)),v(g(`Frontend`),g(`14`)),v(g(`Design`),g(`11`)),v(g(`Backend`),g(`8`)),v(g(`AI & ML`),g(`8`))),_({class:`preview-items`},x.map(({source:e,title:t,read:n})=>v({class:n?`read`:``},o({class:`source`},e),o({class:`title`},t))))))),u({class:`features`,"aria-labelledby":`features-title`},f({id:`features-title`},`Built for people who read for a living`),_({role:`list`},b.map(({icon:e,title:t,text:n})=>v(g({class:`feature-icon`},a(e,{size:20})),p(t),m(n)))))),l(`A `,h({href:`https://www.frontendmentor.io`,target:`_blank`,rel:`noopener noreferrer`},`Frontend Mentor`),` product challenge, built with `,h({href:`https://github.com/grucloud/bau`,target:`_blank`,rel:`noopener noreferrer`},`bau.js`),`.`))}return{PageLanding:S}}export{t as default};