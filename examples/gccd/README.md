# GruCloud Cloud Management Platform

## Workflow

Install the dependencies:

```sh
npm install
```

Start a development server:

```sh
npm run dev
```

Start a development server with a mock of the API, no backend needed:

```sh
npm run dev:mock
```

Log in with any of the social logins: the mock gives a new session, with an organisation, a project, workspaces and runs. The data lives in memory, one copy per session. The mock is in [mock/mockApi.js](./mock/mockApi.js), its data in [mock/data.js](./mock/data.js); it also answers the WebSocket of the run logs.

Run the end to end tests, against the mock:

```sh
npm run test:e2e
```

Build a production version:

```sh
npm run build
```
