import{a as e,c as t,i as n,n as r,o as i,r as a,s as o,t as s}from"./index-B0AxAUJC.js";function c(e){let{bau:n}=e,{h2:r,p:i,div:a,button:o,form:s,header:c,footer:l}=n.tags,{Dialog:u,open:d,close:f}=t(e),p=n.state(void 0),m=({title:e,message:t,onConfirm:n})=>s({method:`dialog`,style:`display: contents`},c(r({style:`color: var(--danger)`},e)),i({style:`color: var(--muted); line-height: 1.8`},t),l(o({type:`submit`,class:`btn btn-danger`,onclick:n},`Delete`),o({type:`submit`,class:`btn btn-secondary`,autofocus:!0},`Cancel`)));function h(){return u({id:`confirm-delete`,"aria-label":()=>p.val?.title??``},n.bind({deps:[p],render:()=>e=>e?m(e):a()}))}return{ConfirmDeleteDialog:h,open:e=>{p.val=e,d()},close:f}}var l=0;function u(e){let{bau:t,css:n}=e,{div:r,button:a,ul:o,li:s}=t.tags,c=n`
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
  `,u=e=>{let t=e.target.closest(`li`),n=e.currentTarget,r=e.key==`ArrowDown`?t?.nextElementSibling??n.firstElementChild:e.key==`ArrowUp`?t?.previousElementSibling??n.lastElementChild:void 0;r&&(e.preventDefault(),r.firstElementChild?.focus())};function d({label:e,items:t}){let n=`menu-${++l}`;return r({class:c},a({type:`button`,class:`icon-button`,"aria-label":e,"aria-haspopup":`menu`,popovertarget:n,style:`anchor-name: --${n}`},i(`more`,20)),o({id:n,popover:`auto`,role:`menu`,"aria-label":e,style:`position-anchor: --${n}`,onkeydown:u},t.map((e,t)=>s({role:`none`},a({type:`button`,role:`menuitem`,class:e.danger?`danger`:``,autofocus:t==0,popovertarget:n,popovertargetaction:`hide`,onclick:e.onclick},e.label)))))}return{Menu:d}}function d(r){let{bau:i,stores:s}=r,{form:c,h2:l,button:u,div:d,label:f,select:p,option:m,header:h,footer:g}=i.tags,{board:_}=s,{Dialog:v,open:y,close:b}=t(r),x=i.state(void 0),{TextField:S}=a(r),{ListField:C}=n(r),w=({board:t,task:n})=>{let r=n?`Edit Task`:`Add New Task`,i=n?_.findTask(t,n.id)?.column:t.columns[0];return c({method:`dialog`,novalidate:!0,onsubmit:r=>{let i=r.currentTarget,{title:a,description:s,status:c}=i.elements;if(!o(i,[[a,e=>e.trim()?``:`Can't be empty`]]))return r.preventDefault();let l=e(i,`subtask`).filter(e=>e.value.trim()),u={title:a.value,description:s.value,subtasks:l.map(e=>({id:e.dataset.id||void 0,title:e.value})),columnId:c.value};n?_.updateTask(t.id,n.id,u):_.addTask(t.id,u)},style:`display: contents`},h(l(r)),S({label:`Title`,name:`title`,value:n?.title,placeholder:`e.g. Take coffee break`,autofocus:!0}),S({label:`Description`,name:`description`,value:n?.description,placeholder:`e.g. It's always good to take a break. This 15 minute break will recharge the batteries a little.`,multiline:!0}),C({label:`Subtasks`,name:`subtask`,addLabel:`Add New Subtask`,itemLabel:`Subtask`,items:n?n.subtasks.map(({id:e,title:t})=>({id:e,value:t})):[{value:``},{value:``}],placeholders:[`e.g. Make coffee`,`e.g. Drink coffee & smile`]}),d({class:`field`},f({for:`task-status`},`Status`),p({id:`task-status`,name:`status`,class:`select`},t.columns.map(e=>m({value:e.id,selected:e.id==i?.id},e.name)))),g(u({type:`submit`,class:`btn btn-primary btn-block`},n?`Save Changes`:`Create Task`)))};function T(){return v({id:`task-form`,"aria-label":()=>x.val?.task?`Edit Task`:`Add New Task`},i.bind({deps:[x],render:()=>e=>e?w(e):d()}))}return{TaskFormDialog:T,open:e=>{x.val=e,y()},close:b}}function f(e){let{bau:n,css:r,stores:i}=e,{div:a,header:o,h2:s,p:c,h3:l,ul:d,li:f,label:p,input:m,span:h,select:g,option:_}=n.tags,{board:v}=i,{Dialog:y,open:b,close:x}=t(e),S=n.state(void 0),{Menu:C}=u(e),w=r`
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
  `,T=({board:e,task:t},{onEdit:r,onDelete:i})=>{let u=v.findTask(e,t.id)?.column,y=n.state(t.subtasks.filter(({isCompleted:e})=>e).length);return a({class:w},o(s(t.title),C({label:`Task actions`,items:[{label:`Edit Task`,onclick:()=>{x();let n=v.getBoard(e.id),i=n&&v.findTask(n,t.id);n&&i&&r({board:n,task:i.task})}},{label:`Delete Task`,danger:!0,onclick:()=>{x(),i({board:e,task:t})}}]})),t.description?c({class:`description`},t.description):c({class:`description`},`No description.`),t.subtasks.length?a(l(()=>`Subtasks (${y.val} of ${t.subtasks.length})`),d({class:`subtasks`,role:`list`},t.subtasks.map(n=>f(p({class:`subtask`},m({type:`checkbox`,checked:n.isCompleted,onchange:r=>{let i=r.target.checked;y.val+=i?1:-1,v.setSubtask(e.id,t.id,n.id,i)}}),h(n.title)))))):a(),a({class:`field`},p({for:`task-dialog-status`},`Current Status`),g({id:`task-dialog-status`,class:`select`,onchange:n=>v.moveTask(e.id,t.id,n.target.value)},e.columns.map(({id:e,name:t})=>_({value:e,selected:e==u?.id},t)))))};function E({onEdit:e,onDelete:t}){return y({id:`task-dialog`,"aria-label":()=>S.val?.task.title??``},n.bind({deps:[S],render:()=>n=>n?T(n,{onEdit:e,onDelete:t}):a()}))}return{TaskDialog:E,open:e=>{S.val=e,b()},close:x}}var p=[`#38bdf8`,`#a78bfa`,`#34d399`,`#fbbf24`,`#f472b6`,`#60a5fa`];function m(e){let{bau:t,css:n,config:a,stores:o,router:l}=e,{section:m,header:h,div:g,h1:_,h2:v,h3:y,p:b,ul:x,li:S,button:C,a:w,span:T}=t.tags,{board:E}=o,D=r(e),O=D.BoardFormDialog(),k=(e={})=>()=>D.open(e),A=d(e),j=A.TaskFormDialog(),M=e=>A.open(e),N=c(e),P=N.ConfirmDeleteDialog(),F=f(e),I=F.TaskDialog({onEdit:M,onDelete:({board:e,task:t})=>N.open({title:`Delete this task?`,message:`Are you sure you want to delete the ‘${t.title}’ task and its subtasks? This action cannot be reversed.`,onConfirm:()=>E.deleteTask(e.id,t.id)})}),L=e=>()=>F.open(e),{Logo:R}=s(e),{Menu:z}=u(e),B=n`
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
  `,V=t.state(void 0),H=t.state(void 0),U=e=>e.subtasks.length?`${e.subtasks.filter(({isCompleted:e})=>e).length} of ${e.subtasks.length} subtasks`:`No subtasks`,W=(e,t)=>S({draggable:`true`,"data-task":t.id,class:()=>[V.val==t.id?`dragging`:``,H.val?.beforeId==t.id?`drop-before`:``],ondragstart:e=>{V.val=t.id,e.dataTransfer?.setData(`text/plain`,t.id),e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`)},ondragend:()=>{V.val=void 0,H.val=void 0}},C({type:`button`,class:`card`,onclick:L({board:e,task:t})},y(t.title),b(U(t)))),G=e=>[...e.currentTarget.children].filter(e=>e.dataset.task!=V.val).find(t=>{let{top:n,height:r}=t.getBoundingClientRect();return e.clientY<n+r/2})?.dataset.task,K=(e,t,n)=>{let r=`column-${t.id}`;return m({class:`column`},v({id:r},T({class:`dot`,style:`background-color: ${p[n%p.length]}`}),`${t.name} (${t.tasks.length})`),x({class:()=>[`tasks`,t.tasks.length?``:`empty`,H.val?.columnId==t.id&&!H.val.beforeId?`drop-end`:``],role:`list`,"aria-labelledby":r,ondragover:e=>{if(!V.val)return;e.preventDefault();let n=G(e);(H.val?.columnId!=t.id||H.val.beforeId!=n)&&(H.val={columnId:t.id,beforeId:n})},ondrop:n=>{let r=V.val;if(!r)return;n.preventDefault();let i=t.tasks.filter(({id:e})=>e!=r),a=G(n),o=a?i.findIndex(({id:e})=>e==a):i.length;V.val=void 0,H.val=void 0,E.moveTask(e.id,r,t.id,o)}},t.tasks.map(t=>W(e,t))))},q=e=>g({class:`empty-board`},b(`This board is empty. Create a new column to get started.`),C({type:`button`,class:`btn btn-primary btn-lg`,onclick:k({board:e,addColumn:!0})},`+ Add New Column`)),J=e=>g({class:`empty-board`},e?[b(`This board doesn't exist.`),w({class:`btn btn-primary btn-lg`,href:`${a.base}/`},`Go to the first board`)]:[b(`There is no board yet. Create one to get started.`),C({type:`button`,class:`btn btn-primary btn-lg`,onclick:k()},`+ Create New Board`)]),Y=t=>h(g({class:`title`},g({class:`mobile`},R({markOnly:!0})),_({class:`mobile`},C({type:`button`,class:`boards-button`,"aria-haspopup":`dialog`,onclick:()=>e.openBoardsMenu()},T(t?.name??`Kanban`),i(`chevronDown`,16))),_({class:`tablet`,id:`board-title`},t?.name??`Kanban`)),t?[C({type:`button`,class:`btn btn-primary add-task`,"aria-label":`Add New Task`,disabled:!t.columns.length,onclick:()=>M({board:t})},i(`plus`,12),T({class:`label`},`Add New Task`)),z({label:`Board actions`,items:[{label:`Edit Board`,onclick:k({board:t})},{label:`Delete Board`,danger:!0,onclick:()=>N.open({title:`Delete this board?`,message:`Are you sure you want to delete the ‘${t.name}’ board? This action will remove all columns and tasks and cannot be reversed.`,onConfirm:()=>{E.deleteBoard(t.id),l.navigate(`/`)}})}]})]:[]);function X({boardId:e}={}){let t=()=>e?E.getBoard(e):E.boards.val[0];return m({class:B,"aria-labelledby":`board-title`},()=>Y(t()),g({class:`board`},()=>{let n=t();return n?n.columns.length?g({class:`columns`},n.columns.map((e,t)=>K(n,e,t)),C({type:`button`,class:`new-column`,onclick:k({board:n,addColumn:!0})},`+ New Column`)):q(n):J(e)}),O,j,I,P)}return{PageBoard:X}}export{m as default};