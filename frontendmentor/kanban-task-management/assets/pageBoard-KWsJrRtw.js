import{a as e,c as t,i as n,l as r,n as i,o as a,r as o,s,t as c,u as l}from"./index-CH6RtqPc.js";function u(e){let{bau:t}=e,{h2:n,p:i,div:a,button:o,form:s,header:c,footer:l}=t.tags,u=r(e),d=({title:e,message:t,onConfirm:r})=>s({method:`dialog`,style:`display: contents`},c(n({style:`color: var(--danger)`},e)),i({style:`color: var(--muted); line-height: 1.8`},t),l(o({type:`submit`,class:`btn btn-danger`,onclick:r},`Delete`),o({type:`submit`,class:`btn btn-secondary`,autofocus:!0},`Cancel`)));return function({content:e}){return u({id:`confirm-delete`,"aria-label":()=>e.val?.title??``},t.bind({deps:[e],render:()=>e=>e?d(e):a()}))}}var d=0;function f(e){let{bau:t,css:n}=e,{div:r,button:i,ul:o,li:s}=t.tags,c=n`
    & > [popover] {
      /* Under the button, aligned on its right side */
      position-area: bottom span-left;
      margin: 0.75rem 0 0;
      min-width: 12rem;
      padding: 0.5rem;
      list-style: none;
      border-radius: var(--radius);
      background-color: var(--surface-raised);
      color: var(--text);
      box-shadow: 0 10px 20px #3641531a;
      border: 1px solid var(--line);
    }
    & [role="menuitem"] {
      display: block;
      width: 100%;
      padding: 0.5rem;
      border: none;
      border-radius: 0.25rem;
      background: none;
      color: var(--muted);
      text-align: left;
      cursor: pointer;
      &:hover,
      &:focus-visible {
        background-color: var(--accent-subtle);
        color: var(--text);
        outline: none;
      }
      &.danger {
        color: var(--danger);
      }
    }
  `,l=e=>{let t=e.target.closest(`li`),n=e.currentTarget,r=e.key==`ArrowDown`?t?.nextElementSibling??n.firstElementChild:e.key==`ArrowUp`?t?.previousElementSibling??n.lastElementChild:void 0;r&&(e.preventDefault(),r.firstElementChild?.focus())};return function({label:e,items:t}){let n=`menu-${++d}`;return r({class:c},i({type:`button`,class:`icon-button`,"aria-label":e,"aria-haspopup":`menu`,popovertarget:n,style:`anchor-name: --${n}`},a(`more`,20)),o({id:n,popover:`auto`,role:`menu`,"aria-label":e,style:`position-anchor: --${n}`,onkeydown:l},t.map((e,t)=>s({role:`none`},i({type:`button`,role:`menuitem`,class:e.danger?`danger`:``,autofocus:t==0,popovertarget:n,popovertargetaction:`hide`,onclick:e.onclick},e.label)))))}}function p(t){let{bau:i,stores:a}=t,{form:c,h2:l,button:u,div:d,label:f,select:p,option:m,header:h,footer:g}=i.tags,{board:_}=a,v=r(t),y=o(t),b=n(t),x=({board:t,task:n})=>{let r=n?`Edit Task`:`Add New Task`,i=n?_.findTask(t,n.id)?.column:t.columns[0];return c({method:`dialog`,novalidate:!0,onsubmit:r=>{let i=r.currentTarget,{title:a,description:o,status:c}=i.elements;if(!s(i,[[a,e=>e.trim()?``:`Can't be empty`]]))return r.preventDefault();let l=e(i,`subtask`).filter(e=>e.value.trim()),u={title:a.value,description:o.value,subtasks:l.map(e=>({id:e.dataset.id||void 0,title:e.value})),columnId:c.value};n?_.updateTask(t.id,n.id,u):_.addTask(t.id,u)},style:`display: contents`},h(l(r)),y({label:`Title`,name:`title`,value:n?.title,placeholder:`e.g. Take coffee break`,autofocus:!0}),y({label:`Description`,name:`description`,value:n?.description,placeholder:`e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little.`,multiline:!0}),b({label:`Subtasks`,name:`subtask`,addLabel:`Add New Subtask`,itemLabel:`Subtask`,items:n?n.subtasks.map(({id:e,title:t})=>({id:e,value:t})):[{value:``},{value:``}],placeholders:[`e.g. Make coffee`,`e.g. Drink coffee & smile`]}),d({class:`field`},f({for:`task-status`},`Status`),p({id:`task-status`,name:`status`,class:`select`},t.columns.map(e=>m({value:e.id,selected:e.id==i?.id},e.name)))),g(u({type:`submit`,class:`btn btn-primary btn-block`},n?`Save Changes`:`Create Task`)))};return function({content:e}){return v({id:`task-form`,"aria-label":()=>e.val?.task?`Edit Task`:`Add New Task`},i.bind({deps:[e],render:()=>e=>e?x(e):d()}))}}function m(e){let{bau:n,css:i,stores:a}=e,{div:o,header:s,h2:c,p:l,h3:u,ul:d,li:p,label:m,input:h,span:g,select:_,option:v}=n.tags,{board:y}=a,b=r(e),x=f(e),S=i`
    display: contents;
    /* The menu button aligned on the edge of the dialog */
    & > header {
      margin-right: -0.75rem;
    }
    & .description {
      color: var(--muted);
      line-height: 1.8;
    }
    & h3 {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--muted);
      margin-bottom: 1rem;
    }
    & .subtasks {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    & .subtask {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 0.75rem;
      border-radius: 0.25rem;
      background-color: var(--bg);
      font-weight: 700;
      font-size: 0.75rem;
      cursor: pointer;
      &:hover {
        background-color: var(--accent-subtle);
      }
      & input {
        width: 1rem;
        height: 1rem;
        margin: 0;
        accent-color: var(--accent);
        flex-shrink: 0;
        cursor: pointer;
      }
      &:has(input:checked) span {
        text-decoration: line-through;
        color: var(--muted);
      }
    }
  `,C=({board:e,task:r},{onEdit:i,onDelete:a})=>{let f=y.findTask(e,r.id)?.column,b=n.state(r.subtasks.filter(({isCompleted:e})=>e).length);return o({class:S},s(c(r.title),x({label:`Task actions`,items:[{label:`Edit Task`,onclick:n=>{t(n);let a=y.getBoard(e.id),o=a&&y.findTask(a,r.id);a&&o&&i({board:a,task:o.task})}},{label:`Delete Task`,danger:!0,onclick:n=>{t(n),a({board:e,task:r})}}]})),r.description?l({class:`description`},r.description):l({class:`description`},`No description.`),r.subtasks.length?o(u(()=>`Subtasks (${b.val} of ${r.subtasks.length})`),d({class:`subtasks`,role:`list`},r.subtasks.map(t=>p(m({class:`subtask`},h({type:`checkbox`,checked:t.isCompleted,onchange:n=>{let i=n.target.checked;b.val+=i?1:-1,y.setSubtask(e.id,r.id,t.id,i)}}),g(t.title)))))):o(),o({class:`field`},m({for:`task-dialog-status`},`Current Status`),_({id:`task-dialog-status`,class:`select`,onchange:t=>y.moveTask(e.id,r.id,t.target.value)},e.columns.map(({id:e,name:t})=>v({value:e,selected:e==f?.id},t)))))};return function({content:e,onEdit:t,onDelete:r}){return b({id:`task-dialog`,"aria-label":()=>e.val?.task.title??``},n.bind({deps:[e],render:()=>e=>e?C(e,{onEdit:t,onDelete:r}):o()}))}}var h=[`#38bdf8`,`#a78bfa`,`#34d399`,`#fbbf24`,`#f472b6`,`#60a5fa`];function g(e){let{bau:t,css:n,config:r,stores:o,router:s}=e,{section:d,header:g,div:_,h1:v,h2:y,h3:b,p:x,ul:S,li:C,button:w,a:T,span:E}=t.tags,{board:D}=o,O=i(e),k=p(e),A=m(e),j=u(e),M=t.state(void 0),N=O({content:M}),P=(e={})=>l(N,M,e),F=t.state(void 0),I=k({content:F}),L=e=>l(I,F,e),R=t.state(void 0),z=j({content:R}),B=e=>l(z,R,e),V=t.state(void 0),H=A({content:V,onEdit:L,onDelete:({board:e,task:t})=>B({title:`Delete this task?`,message:`Are you sure you want to delete the ‘${t.title}’ task and its subtasks? This action cannot be reversed.`,onConfirm:()=>D.deleteTask(e.id,t.id)})}),U=e=>l(H,V,e),W=c(e),G=f(e),K=n`
    display: flex;
    flex-direction: column;
    height: 100%;
    & > header {
      display: flex;
      align-items: center;
      gap: 1rem;
      flex-shrink: 0;
      height: 4rem;
      padding: 0 0.5rem 0 1rem;
      border-bottom: 1px solid var(--line);
      background-color: var(--surface);
      @media (min-width: 40rem) {
        height: var(--header-height);
        padding: 0 1rem 0 1.5rem;
      }
      & .title {
        flex: 1;
        min-width: 0;
        display: flex;
        align-items: center;
        gap: 1rem;
      }
      & h1 {
        min-width: 0;
        font-size: 1.125rem;
        font-weight: 700;
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
        @media (min-width: 40rem) {
          font-size: 1.25rem;
        }
        @media (min-width: 64rem) {
          font-size: 1.5rem;
        }
      }
      & .boards-button {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        max-width: 100%;
        padding: 0;
        border: none;
        background: none;
        font-weight: inherit;
        cursor: pointer;
        & span {
          overflow: hidden;
          text-overflow: ellipsis;
        }
        & svg {
          color: var(--accent);
        }
      }
      & .mobile {
        @media (min-width: 40rem) {
          display: none;
        }
      }
      & .tablet {
        display: none;
        @media (min-width: 40rem) {
          display: block;
        }
      }
      & .add-task .label {
        display: none;
        @media (min-width: 40rem) {
          display: inline;
        }
      }
      & .add-task {
        padding: 0 1.125rem;
        @media (min-width: 40rem) {
          min-height: 3rem;
          padding: 0 1.5rem;
          font-size: 0.9375rem;
        }
      }
    }
    & > .board {
      flex: 1;
      min-height: 0;
      overflow: auto;
    }
    & .columns {
      display: flex;
      gap: 1.5rem;
      width: max-content;
      min-height: 100%;
      padding: 1.5rem 1rem;
      @media (min-width: 40rem) {
        padding: 1.5rem;
      }
    }
    & .column {
      display: flex;
      flex-direction: column;
      gap: 1.5rem;
      width: 17.5rem;
      & h2 {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.2em;
        text-transform: uppercase;
        color: var(--muted);
      }
      & .dot {
        width: 15px;
        height: 15px;
        border-radius: 50%;
      }
    }
    & .tasks {
      flex: 1;
      display: flex;
      flex-direction: column;
      gap: 1.25rem;
      min-height: 6rem;
      padding-bottom: 1.5rem;
      border-radius: var(--radius);
      &.empty {
        border: 2px dashed var(--line);
      }
    }
    & .card {
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
      width: 100%;
      padding: 1.5rem 1rem;
      border: none;
      border-radius: var(--radius);
      background-color: var(--surface);
      box-shadow: var(--shadow);
      text-align: left;
      cursor: grab;
      &:hover h3 {
        color: var(--accent);
      }
      & h3 {
        font-size: 0.9375rem;
        font-weight: 700;
        line-height: 1.3;
      }
      & p {
        font-size: 0.75rem;
        font-weight: 700;
        color: var(--muted);
      }
    }
    & .dragging {
      opacity: 0.4;
    }
    /* Where the task dragged would go: before a card, or at the end */
    & li[data-task] {
      position: relative;
    }
    & .drop-before::before,
    & .drop-end::after {
      content: "";
      height: 4px;
      border-radius: 2px;
      background-color: var(--accent);
    }
    & .drop-before::before {
      position: absolute;
      inset: -0.75rem 0 auto;
    }
    & .drop-end::after {
      margin-top: -0.75rem;
    }
    & .new-column {
      width: 17.5rem;
      margin-top: 2.5rem;
      border: none;
      border-radius: var(--radius);
      background: var(--column-new);
      color: var(--muted);
      font-size: 1.5rem;
      font-weight: 700;
      cursor: pointer;
      &:hover {
        color: var(--accent);
      }
    }
    & .empty-board {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2rem;
      min-height: 100%;
      padding: 2rem 1rem;
      text-align: center;
      & p {
        font-size: 1.125rem;
        font-weight: 700;
        color: var(--muted);
      }
    }
  `,q=t.state(void 0),J=t.state(void 0),Y=e=>e.subtasks.length?`${e.subtasks.filter(({isCompleted:e})=>e).length} of ${e.subtasks.length} subtasks`:`No subtasks`,X=(e,t)=>C({draggable:`true`,"data-task":t.id,class:()=>[q.val==t.id?`dragging`:``,J.val?.beforeId==t.id?`drop-before`:``],ondragstart:e=>{q.val=t.id,e.dataTransfer?.setData(`text/plain`,t.id),e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`)},ondragend:()=>{q.val=void 0,J.val=void 0}},w({type:`button`,class:`card`,onclick:()=>U({board:e,task:t})},b(t.title),x(Y(t)))),Z=e=>[...e.currentTarget.children].filter(e=>e.dataset.task!=q.val).find(t=>{let{top:n,height:r}=t.getBoundingClientRect();return e.clientY<n+r/2})?.dataset.task,Q=(e,t,n)=>{let r=`column-${t.id}`;return d({class:`column`},y({id:r},E({class:`dot`,style:`background-color: ${h[n%h.length]}`}),`${t.name} (${t.tasks.length})`),S({class:()=>[`tasks`,t.tasks.length?``:`empty`,J.val?.columnId==t.id&&!J.val.beforeId?`drop-end`:``],role:`list`,"aria-labelledby":r,ondragover:e=>{if(!q.val)return;e.preventDefault();let n=Z(e);(J.val?.columnId!=t.id||J.val.beforeId!=n)&&(J.val={columnId:t.id,beforeId:n})},ondrop:n=>{let r=q.val;if(!r)return;n.preventDefault();let i=t.tasks.filter(({id:e})=>e!=r),a=Z(n),o=a?i.findIndex(({id:e})=>e==a):i.length;q.val=void 0,J.val=void 0,D.moveTask(e.id,r,t.id,o)}},t.tasks.map(t=>X(e,t))))},$=e=>_({class:`empty-board`},x(`This board is empty. Create a new column to get started.`),w({type:`button`,class:`btn btn-primary btn-lg`,onclick:()=>P({board:e,addColumn:!0})},`+ Add New Column`)),ee=e=>_({class:`empty-board`},e?[x(`This board doesn't exist.`),T({class:`btn btn-primary btn-lg`,href:`${r.base}/`},`Go to the first board`)]:[x(`There is no board yet. Create one to get started.`),w({type:`button`,class:`btn btn-primary btn-lg`,onclick:()=>P()},`+ Create New Board`)]),te=t=>g(_({class:`title`},_({class:`mobile`},W({markOnly:!0})),v({class:`mobile`},w({type:`button`,class:`boards-button`,"aria-haspopup":`dialog`,onclick:()=>e.openBoardsMenu()},E(t?.name??`Kanban`),a(`chevronDown`,16))),v({class:`tablet`,id:`board-title`},t?.name??`Kanban`)),t?[w({type:`button`,class:`btn btn-primary add-task`,"aria-label":`Add New Task`,disabled:!t.columns.length,onclick:()=>L({board:t})},a(`plus`,12),E({class:`label`},`Add New Task`)),G({label:`Board actions`,items:[{label:`Edit Board`,onclick:()=>P({board:t})},{label:`Delete Board`,danger:!0,onclick:()=>B({title:`Delete this board?`,message:`Are you sure you want to delete the ‘${t.name}’ board? This action will remove all columns and tasks and cannot be reversed.`,onConfirm:()=>{D.deleteBoard(t.id),s.navigate(`/`)}})}]})]:[]);return function({boardId:e}={}){let t=()=>e?D.getBoard(e):D.boards.val[0];return d({class:K,"aria-labelledby":`board-title`},()=>te(t()),_({class:`board`},()=>{let n=t();return n?n.columns.length?_({class:`columns`},n.columns.map((e,t)=>Q(n,e,t)),w({type:`button`,class:`new-column`,onclick:()=>P({board:n,addColumn:!0})},`+ New Column`)):$(n):ee(e)}),N,I,H,z)}}export{g as default};