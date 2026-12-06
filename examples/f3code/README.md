# F3 Code

The routes of [T3 Code](https://github.com/pingdotgg/t3code) with
[bau-router](../../bau-router). For now, each page shows its name.

```sh
pnpm dev
pnpm test:e2e
```

## The routes

- The root route, around all the others, asks whether this browser is signed
  in before each page, like the `beforeLoad` of T3 Code's root route. Its
  answer is in `stores.auth.status`, read by the guards below. The session is a
  stand-in: a flag in `localStorage`, set by the Pair button of `/pair`.
- Signed in only: the layout of the app and `/welcome`; else they go to
  `/pair`. `/pair` goes to `/` once signed in, or for a guest. `/guest` is
  not checked.
- Outside the layout of the app: `/welcome`, `/pair`, `/guest`, `/connect`,
  `/connect-agent`, `/approve-agent`.
- Redirects: `/projects/<key>` to `/settings/projects?project=<key>`,
  `/threads/<environment>/<thread>` to `/<environment>/<thread>`.
- In the layout of the app, with its sidebar: `/` the chat, `/new`,
  `/draft/<id>`, `/pull-requests`, `/issues`, `/workflows`, `/usage`,
  `/linked/<via>/<environment>/<thread>`, `/<environment>/<thread>` a thread.
- `/settings/<page>`, in the layout of the settings: `/settings` goes to
  `/settings/general`; the old `integrations`, `storage` and `beta` go to
  `browser`, `maintenance` and `labs`.

## The files

```
src/
  main.ts           the context, the router, the title of each page
  context.ts        AppContext
  routes.ts         the route tree
  settingsPages.ts  the settings pages: their routes and their links
  stores/authStore.ts  signed in or not: the stand-in session, pair()
  ui/pagePair.ts    the Pair button
  ui/layoutApp.ts   the sidebar and the page
  ui/layoutSettings.ts  the settings links and the page
e2e/f3code.spec.ts  each route, the redirects, the links, signing in
```
