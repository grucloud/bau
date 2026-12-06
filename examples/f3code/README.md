# F3 Code

The routes of [T3 Code](https://github.com/pingdotgg/t3code) with
[bau-router](../../bau-router). For now, each page shows its name.

```sh
pnpm dev
pnpm test:e2e
```

## The routes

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
  ui/layoutApp.ts   the sidebar and the page
  ui/layoutSettings.ts  the settings links and the page
e2e/f3code.spec.ts  each route, the redirects, the links
```
