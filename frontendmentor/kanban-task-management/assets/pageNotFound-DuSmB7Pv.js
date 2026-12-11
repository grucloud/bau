function e(e){let{bau:t,css:n,config:r}=e,{section:i,h1:a,p:o,a:s}=t.tags,c=n`
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 1.5rem;
    height: 100%;
    padding: 2rem 1rem;
    text-align: center;
    & h1 {
      font-size: 1.5rem;
    }
    & p {
      color: var(--muted);
      font-size: 1rem;
    }
  `;function l(){return i({class:c,"aria-labelledby":`board-title`},a({id:`board-title`},`Page not found`),o(`This page doesn't exist.`),s({class:`btn btn-primary btn-lg`,href:`${r.base}/`},`Go to the boards`))}return{PageNotFound:l}}export{e as default};