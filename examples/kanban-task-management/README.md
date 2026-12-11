# Kanban task management

The [Frontend Mentor](https://www.frontendmentor.io) Guru challenge "Kanban task management web app", built with [Bau.js](https://github.com/grucloud/bau) from the challenge brief. The design and the sample data are our own.

See the [live version](https://grucloud.github.io/bau/frontendmentor/kanban-task-management/)

Users can:

- see the layout that fits their screen, from a phone to a desktop;
- create, read, update and delete boards and tasks, with form validation;
- check subtasks, and move a task to another column;
- drag and drop a task to another column, or to another place in its column;
- hide and show the sidebar;
- switch between the light and dark themes;
- find their boards as they left them after a reload: they are kept in `localStorage`.

## Workflow

Install the dependencies from the root of the repository:

```sh
pnpm install
```

Start a development server:

```sh
npm run dev
```

Build a production version, and preview it:

```sh
npm run build
npm run preview
```

Run the end to end tests, with [Playwright](https://playwright.dev):

```sh
npm run test:e2e
```

## Code

### The context

[src/main.ts](./src/main.ts) creates the context with `createContext({ config })`, then adds:

- `context.stores`, the states shared by several components:
  - `board`, in [src/stores/boardStore.ts](./src/stores/boardStore.ts): the boards, their columns and tasks, and the functions that change them. The data is small: one state holds all the boards, and each change assigns a new array, which re-renders the views that read it. It is saved to `localStorage`; the first visit shows [src/data/data.json](./src/data/data.json).
- `context.router`, set by the router: `router.location`, a state, gives the current board of the sidebar, and `router.navigate(path)` goes to a board after creating or deleting one.
- `context.openBoardsMenu()`, set by the layout: the boards menu of the mobile header. The layout creates the list of the boards once, for the sidebar and for this menu, so their theme switches share one state, local to [themeToggle](./src/ui/themeToggle.ts).

A component is created by a factory that takes the context:

```js
export default function pageBoard(context) {
  const { bau, css, stores } = context;
  const { board: boardStore } = stores;
  const { TaskDialog } = taskDialog(context);

  function PageBoard({ boardId }) {
    // ...
  }

  return { PageBoard };
}
```

A state used by a single component stays in it: whether the sidebar is hidden is in [layoutApp](./src/ui/layoutApp.ts). The browser keeps what it can: the [menu](./src/ui/menu.ts) is a native popover, opened by its button, closed by Escape or a click outside.

A component returns its element; it doesn't keep it in a variable to use it in its handlers. A handler gets what it needs from its event: `event.currentTarget`, the `form` of a button, the `elements` of a form.

### Routing

[bau-router](../../bau-router), like in the feed-reader example:

- [src/routes.ts](./src/routes.ts): the first board at the root, a board at `/board/<id>`. The id comes from the name of the board, and stays when it is renamed.
- The pages, [pageBoard](./src/ui/pageBoard.ts) and [pageNotFound](./src/ui/pageNotFound.ts), are loaded on demand with `@grucloud/bau-ui/lazy`.
- The routes are children of a route with the layout of the app, [layoutApp](./src/ui/layoutApp.ts): the router renders the layout once, and the page in its `outlet`. A `show` listener of the router, added in [src/main.ts](./src/main.ts), sets the title.

### Dialogs and forms

- [dialog](./src/ui/dialog.ts) wraps the `modal` of [bau-ui](../../bau-ui/modal) with the style of the app, and is used like it: `dialog(context)` returns `{ Dialog, open, close }`, one dialog. `Dialog({ id, "aria-label" }, ...children)` returns a native `<dialog>`, which the component puts in its tree; `open()` and `close()` open and close it. The focus stays in it, Escape and a click on the backdrop close it, and the focus goes back to the button that opened it.
- No state for open or closed. The forms in a dialog have `method="dialog"`: a valid form is submitted, which closes the dialog. Each dialog factory, `boardFormDialog`, `taskFormDialog`, `taskDialog` and `confirmDeleteDialog`, keeps a state of its content and returns its component with its control: `open(value)` sets that state, the task to show for instance, then opens the dialog once bau has rendered the content, so that the field with the `autofocus` attribute gets the focus. The dialogs are in the page, not in the header or the columns, which are rendered again when the board changes. The layout has the boards menu of the mobile header, closed by its links through the `onClose` of [boardNav](./src/ui/boardNav.ts), and the form of a new board.
- The content of a dialog is rendered with `bau.bind({ deps: [content], render })`: again when the state changes, but not when a state read while rendering changes, like the boards behind the task shown.
- [boardFormDialog](./src/ui/boardFormDialog.ts) and [taskFormDialog](./src/ui/taskFormDialog.ts) use [TextField](./src/ui/textField.ts), a text field with its label, and [ListField](./src/ui/listField.ts), a list of fields with remove buttons for the columns and the subtasks. Both return their element; the form reads the values by the names of the inputs when it is submitted. The inputs keep their values themselves; the rows of a list are in a state, rendered again when one is added or removed. An empty field, or a name already used, shows its error in the field and gets the focus. [fieldError](./src/ui/fieldError.ts) uses the constraint validation of the browser: the form sets the errors with `setCustomValidity()`, and each field shows the one of its `invalid` event in a state. No code adds or removes elements by hand. The subtasks are optional: an empty one is left out, so a task can have none.
- [taskDialog](./src/ui/taskDialog.ts), the dialog of a task, is rendered once each time it opens: checking a subtask updates the count, and the board behind, without rendering the dialog again, which would lose the focus.

### Drag and drop

[pageBoard](./src/ui/pageBoard.ts) uses the HTML drag and drop events. Two states, the task dragged and where it would go, drive the classes of the cards and of the columns: the task dragged is faded, and a line shows where it will go. The place is found from the middle of the cards. The store moves the task with `moveTask(boardId, taskId, columnId, index)`.

The keyboard alternative is the status of the task, in the task dialog and in the task form, which moves it to another column.

| File | Role |
| --- | --- |
| [src/main.ts](./src/main.ts), [src/context.ts](./src/context.ts) | The context and the stores |
| [src/stores](./src/stores) | `board` |
| [src/routes.ts](./src/routes.ts) | Routes, with bau-router |
| [src/ui/layoutApp.ts](./src/ui/layoutApp.ts), [src/ui/boardNav.ts](./src/ui/boardNav.ts) | The layout, the sidebar and the list of the boards |
| [src/ui/pageBoard.ts](./src/ui/pageBoard.ts) | A board: its header, columns, cards, drag and drop |
| [src/ui/taskDialog.ts](./src/ui/taskDialog.ts), [src/ui/taskFormDialog.ts](./src/ui/taskFormDialog.ts), [src/ui/boardFormDialog.ts](./src/ui/boardFormDialog.ts), [src/ui/confirmDeleteDialog.ts](./src/ui/confirmDeleteDialog.ts) | The dialogs: a task, the task and board forms, the delete confirmation |
| [src/ui/dialog.ts](./src/ui/dialog.ts), [src/ui/menu.ts](./src/ui/menu.ts), [src/ui/textField.ts](./src/ui/textField.ts), [src/ui/listField.ts](./src/ui/listField.ts), [src/ui/fieldError.ts](./src/ui/fieldError.ts) | Dialog, menu and form fields |
| [src/style.css](./src/style.css) | The design tokens, light and dark, buttons and fields |
| [e2e/kanban.spec.ts](./e2e/kanban.spec.ts) | The end to end tests |
