// A mock of the GruCloud API, to run the app without the backend:
// `npm run dev:mock`, and for the e2e tests.
//
// - REST under /api/v1/: auth, organisations, projects, workspaces, cloud
//   authentications, runs. The data lives in memory, one copy per session:
//   each test gets its own data.
// - A session is a cookie set by a social login (/api/v1/auth/github...), or
//   the token answered by /api/v1/auth/login, sent as a Bearer token.
//   Without a session, the API answers 401, and the app shows the login page.
// - The logs of a run, on a WebSocket at /ws, like the backend.

import { createHash, randomUUID } from "node:crypto";
import { createData } from "./data.js";

const API = "/api/v1/";
const COOKIE = "mock_session";

const json = (res, status, body) => {
  res.statusCode = status;
  if (body === undefined) return res.end();
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify(body));
};

// An error, as text: the app shows it in an alert
const error = (res, status, message) => {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/plain");
  res.end(message);
};

const readBody = (req) =>
  new Promise((resolve) => {
    let body = "";
    req.on("data", (chunk) => (body += chunk));
    req.on("end", () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch {
        resolve({});
      }
    });
  });

const cookieOf = (req) =>
  /(?:^|;\s*)mock_session=([^;]+)/.exec(req.headers.cookie ?? "")?.[1];

const bearerOf = (req) =>
  /^Bearer (.+)$/.exec(req.headers.authorization ?? "")?.[1];

const now = () => new Date().toISOString();

// Does the item belong to the parent: same org_id, project_id...
const matches = (params) => (item) =>
  Object.entries(params).every(([key, value]) => item[key] == value);

export const createMockApi = ({ delay = 100 } = {}) => {
  // session id -> data
  const sessions = new Map();

  const sessionOf = (req) => {
    const id = bearerOf(req) ?? cookieOf(req);
    if (!id) return;
    // Any session id is valid: a test sets its own cookie
    if (!sessions.has(id)) sessions.set(id, createData());
    return { id, data: sessions.get(id) };
  };

  const newSession = () => {
    const id = randomUUID();
    sessions.set(id, createData());
    return id;
  };

  // The files of a run: the state, the logs, the diagram
  const runFiles = ({ org_id, project_id, workspace_id, run_id }) => {
    const base = `${API}mock/org/${org_id}/project/${project_id}/workspace/${workspace_id}/run/${run_id}`;
    return {
      stateUrl: `${base}/state.json`,
      logsUrl: `${base}/logs.txt`,
      svgUrl: `${base}/diagram.svg`,
    };
  };
  const withFiles = (run) => ({ ...run, ...runFiles(run) });

  const counts = (data) => ({
    org: (org) => ({
      ...org,
      project_count: data.projects.filter(matches({ org_id: org.org_id })).length,
    }),
    project: (project) => ({
      ...project,
      workspace_count: data.workspaces.filter(
        matches({ org_id: project.org_id, project_id: project.project_id })
      ).length,
    }),
  });

  const newest = (a, b) => b.created_at.localeCompare(a.created_at);

  // A collection under a parent: list, create, get, patch, delete
  const collection = ({ name, key, idOf = (body) => body[key], label }) => ({
    list: (data, params, map = (item) => item) =>
      data[name].filter(matches(params)).map(map),
    create: (data, params, body, res) => {
      const id = idOf(body);
      if (!id) return error(res, 400, `${label} id is required`);
      if (data[name].some(matches({ ...params, [key]: id })))
        return error(res, 409, `${label} ${id} already exists`);
      const item = { ...body, ...params, [key]: id, created_at: now(), updated_at: now() };
      data[name].push(item);
      return item;
    },
    find: (data, params) => data[name].find(matches(params)),
    remove: (data, params) => {
      const before = data[name].length;
      data[name] = data[name].filter((item) => !matches(params)(item));
      return before != data[name].length;
    },
  });

  const orgs = collection({ name: "orgs", key: "org_id", label: "Organisation" });
  const projects = collection({ name: "projects", key: "project_id", label: "Project" });
  const workspaces = collection({ name: "workspaces", key: "workspace_id", label: "Workspace" });
  const cloudAuthentications = collection({
    name: "cloudAuthentications",
    key: "cloud_authentication_id",
    label: "Cloud authentication",
    idOf: () => randomUUID().slice(0, 8),
  });
  const runs = collection({
    name: "runs",
    key: "run_id",
    label: "Run",
    idOf: () => `run-${randomUUID().slice(0, 8)}`,
  });

  // Delete an organisation, a project or a workspace, and what it contains
  const removeTree = (data, params) =>
    ["projects", "workspaces", "cloudAuthentications", "runs"].forEach(
      (name) => (data[name] = data[name].filter((item) => !matches(params)(item)))
    );

  const ORG = "org/(?<org_id>[^/]+)";
  const PROJECT = `${ORG}/project/(?<project_id>[^/]+)`;
  const WORKSPACE = `${PROJECT}/workspaces?/(?<workspace_id>[^/]+)`;

  // [method, path regex, handler({ data, params, body, res, req, session })]
  // A handler returns the body of the answer, or answers itself.
  const routes = [
    // Auth
    ["GET", "me", ({ data }) => data.user],
    [
      "DELETE",
      "me",
      ({ session, res }) => {
        sessions.delete(session.id);
        res.setHeader("Set-Cookie", `${COOKIE}=; Path=/; Max-Age=0`);
        return json(res, 204);
      },
    ],
    [
      "POST",
      "auth/logout",
      ({ session, res }) => {
        sessions.delete(session.id);
        res.setHeader("Set-Cookie", `${COOKIE}=; Path=/; Max-Age=0`);
        return json(res, 204);
      },
    ],
    // Organisations
    ["GET", "org", ({ data }) => orgs.list(data, {}, counts(data).org)],
    ["POST", "org", ({ data, body, res }) => orgs.create(data, {}, body, res)],
    ["GET", ORG, ({ data, params }) => orgs.find(data, params)],
    [
      "PATCH",
      ORG,
      ({ data, params, body }) => {
        const org = orgs.find(data, params);
        return org && Object.assign(org, body, params, { updated_at: now() });
      },
    ],
    [
      "DELETE",
      ORG,
      ({ data, params, res }) => {
        if (!orgs.remove(data, params)) return;
        removeTree(data, params);
        return json(res, 204);
      },
    ],
    // Projects
    ["GET", "projects", ({ data }) => data.projects.map(counts(data).project)],
    [
      "GET",
      `${ORG}/project`,
      ({ data, params }) => projects.list(data, params, counts(data).project),
    ],
    [
      "POST",
      `${ORG}/project`,
      ({ data, params, body, res }) =>
        orgs.find(data, params)
          ? projects.create(data, params, body, res)
          : error(res, 404, `Organisation ${params.org_id} not found`),
    ],
    ["GET", PROJECT, ({ data, params }) => projects.find(data, params)],
    [
      "PATCH",
      PROJECT,
      ({ data, params, body }) => {
        const project = projects.find(data, params);
        return project && Object.assign(project, body, params, { updated_at: now() });
      },
    ],
    [
      "DELETE",
      PROJECT,
      ({ data, params, res }) => {
        if (!projects.remove(data, params)) return;
        removeTree(data, params);
        return json(res, 204);
      },
    ],
    // Workspaces
    ["GET", "workspaces", ({ data }) => data.workspaces],
    [`GET`, `${PROJECT}/workspace`, ({ data, params }) => workspaces.list(data, params)],
    [
      "POST",
      `${PROJECT}/workspace`,
      ({ data, params, body, res }) =>
        projects.find(data, params)
          ? workspaces.create(data, params, body, res)
          : error(res, 404, `Project ${params.project_id} not found`),
    ],
    ["GET", WORKSPACE, ({ data, params }) => workspaces.find(data, params)],
    [
      "PATCH",
      // The app patches org/:org_id/project/:project_id/:workspace_id
      `${PROJECT}/(?<workspace_id>[^/]+)`,
      ({ data, params, body }) => {
        const workspace = workspaces.find(data, params);
        return workspace && Object.assign(workspace, body, params, { updated_at: now() });
      },
    ],
    [
      "DELETE",
      WORKSPACE,
      ({ data, params, res }) => {
        if (!workspaces.remove(data, params)) return;
        removeTree(data, params);
        return json(res, 204);
      },
    ],
    // Cloud authentications
    [
      "GET",
      `${WORKSPACE}/cloud_authentication`,
      ({ data, params }) => cloudAuthentications.list(data, params),
    ],
    [
      "POST",
      `${WORKSPACE}/cloud_authentication`,
      ({ data, params, body, res }) =>
        workspaces.find(data, params)
          ? cloudAuthentications.create(data, params, body, res)
          : error(res, 404, `Workspace ${params.workspace_id} not found`),
    ],
    [
      "GET",
      `${WORKSPACE}/cloud_authentication/(?<cloud_authentication_id>[^/]+)`,
      ({ data, params }) => cloudAuthentications.find(data, params),
    ],
    [
      "PATCH",
      `${WORKSPACE}/cloud_authentication/(?<cloud_authentication_id>[^/]+)`,
      ({ data, params, body }) => {
        const item = cloudAuthentications.find(data, params);
        return item && Object.assign(item, body, params, { updated_at: now() });
      },
    ],
    [
      "DELETE",
      `${WORKSPACE}/cloud_authentication/(?<cloud_authentication_id>[^/]+)`,
      ({ data, params, res }) =>
        cloudAuthentications.remove(data, params) ? json(res, 204) : undefined,
    ],
    // Runs
    ["GET", "runs", ({ data }) => data.runs.slice().sort(newest).map(withFiles)],
    [
      "GET",
      `${WORKSPACE}/run`,
      ({ data, params }) => runs.list(data, params).sort(newest).map(withFiles),
    ],
    [
      "POST",
      `${WORKSPACE}/run`,
      ({ data, params, body, res }) => {
        if (!workspaces.find(data, params))
          return error(res, 404, `Workspace ${params.workspace_id} not found`);
        const run = runs.create(data, params, { ...body, status: "running" }, res);
        return run && { ...withFiles(run), container_id: `container-${run.run_id}` };
      },
    ],
    [
      "GET",
      `${WORKSPACE}/run/(?<run_id>[^/]+)`,
      ({ data, params }) => {
        const run = runs.find(data, params);
        return run && withFiles(run);
      },
    ],
    [
      "PATCH",
      `${WORKSPACE}/run/(?<run_id>[^/]+)`,
      ({ data, params, body }) => {
        const run = runs.find(data, params);
        return run && withFiles(Object.assign(run, body, params, { updated_at: now() }));
      },
    ],
    [
      "DELETE",
      `${WORKSPACE}/run/(?<run_id>[^/]+)`,
      ({ data, params, res }) => (runs.remove(data, params) ? json(res, 204) : undefined),
    ],
  ].map(([method, path, handler]) => ({
    method,
    regex: new RegExp(`^${path}/?$`),
    handler,
  }));

  // The files of a run, public like the S3 urls of the backend
  const files = [
    [
      /^mock\/.*\/run\/(?<run_id>[^/]+)\/state\.json$/,
      "application/json",
      () =>
        JSON.stringify({
          result: {
            lives: {
              results: [
                {
                  results: [
                    {
                      groupType: "EC2::Instance",
                      resources: [
                        {
                          name: "web-server",
                          id: "i-0123456789abcdef0",
                          live: { InstanceType: "t3.micro", State: { Name: "running" } },
                          dependencies: [{ groupType: "EC2::Vpc", ids: ["vpc-1234"] }],
                        },
                      ],
                    },
                    {
                      groupType: "EC2::Vpc",
                      resources: [
                        {
                          name: "vpc-main",
                          id: "vpc-1234",
                          live: { CidrBlock: "10.0.0.0/16" },
                          dependencies: [],
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          },
        }),
    ],
    [/^mock\/.*\/logs\.txt$/, "text/plain", () => RUN_LOGS.join("\n")],
    [
      /^mock\/.*\/diagram\.svg$/,
      "image/svg+xml",
      () =>
        `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="80"><rect x="1" y="1" width="238" height="78" rx="8" fill="none" stroke="currentColor"/><text x="120" y="45" text-anchor="middle" font-family="sans-serif">web-server → vpc-main</text></svg>`,
    ],
  ];

  const handle = async (req, res, next) => {
    const url = new URL(req.url, "http://localhost");
    if (!url.pathname.startsWith(API)) return next?.();
    const path = url.pathname.slice(API.length);
    await new Promise((resolve) => setTimeout(resolve, delay));

    for (const [regex, type, content] of files) {
      if (regex.test(path)) {
        res.setHeader("Content-Type", type);
        return res.end(content());
      }
    }

    // Social login: a session, then back to the app
    const social = /^auth\/(github|gitlab|google|facebook)$/.exec(path);
    if (social && req.method == "GET") {
      res.setHeader("Set-Cookie", `${COOKIE}=${newSession()}; Path=/; HttpOnly; SameSite=Lax`);
      res.statusCode = 302;
      res.setHeader("Location", "/");
      return res.end();
    }
    // Login with email and password: the token is sent as a Bearer token
    if (path == "auth/login" && req.method == "POST") {
      const { email, password } = await readBody(req);
      if (email != "demo@grucloud.com" || !password || password.length < 8)
        return error(res, 401, "Invalid email or password");
      const token = newSession();
      return json(res, 200, { user: sessions.get(token).user, token });
    }

    const session = sessionOf(req);
    if (!session) return error(res, 401, "Unauthorized");

    for (const { method, regex, handler } of routes) {
      const match = regex.exec(path);
      if (!match || method != req.method) continue;
      const params = Object.fromEntries(
        Object.entries(match.groups ?? {}).map(([key, value]) => [key, decodeURIComponent(value)])
      );
      const body = ["POST", "PATCH", "PUT"].includes(req.method) ? await readBody(req) : undefined;
      const result = handler({ data: session.data, params, body, req, res, session });
      if (res.writableEnded) return;
      if (result === undefined) return error(res, 404, `Not found: ${req.method} ${path}`);
      return json(res, 200, result);
    }
    return error(res, 404, `Not found: ${req.method} ${path}`);
  };

  // The logs of a run, on a WebSocket: the browser joins the room of the
  // run, then asks to run it
  const upgrade = (req, socket) => {
    if (new URL(req.url, "http://localhost").pathname != "/ws") return false;
    const session = sessionOf(req);
    const ws = acceptWebSocket(req, socket);
    ws.onMessage((message) => {
      if (message.command != "Run") return;
      const run = session && runs.find(session.data, pickRunIds(message.options));
      let line = 0;
      const timer = setInterval(() => {
        if (line < RUN_LOGS.length) {
          ws.send({ command: "logs", data: `${RUN_LOGS[line++]}\n` });
          return;
        }
        clearInterval(timer);
        if (run) Object.assign(run, { status: "completed", updated_at: now() });
        ws.send({ command: "end" });
      }, 50);
      ws.onClose(() => clearInterval(timer));
    });
    return true;
  };

  return { handle, upgrade };
};

const pickRunIds = ({ org_id, project_id, workspace_id, run_id } = {}) => ({
  org_id,
  project_id,
  workspace_id,
  run_id,
});

const RUN_LOGS = [
  "Cloning the repository",
  "Installing the dependencies",
  "Listing the resources",
  "EC2::Vpc vpc-main",
  "EC2::Instance web-server",
  "2 resources",
];

// A minimal WebSocket server side, enough for the logs: text frames
const acceptWebSocket = (req, socket) => {
  const accept = createHash("sha1")
    .update(`${req.headers["sec-websocket-key"]}258EAFA5-E914-47DA-95CA-C5AB0DC85B11`)
    .digest("base64");
  socket.write(
    [
      "HTTP/1.1 101 Switching Protocols",
      "Upgrade: websocket",
      "Connection: Upgrade",
      `Sec-WebSocket-Accept: ${accept}`,
      "",
      "",
    ].join("\r\n")
  );
  const listeners = { message: [], close: [] };
  let buffer = Buffer.alloc(0);
  let closed = false;

  const frame = (opcode, payload = Buffer.alloc(0)) => {
    const length = payload.length;
    const header =
      length < 126
        ? Buffer.from([0x80 | opcode, length])
        : length < 65536
          ? Buffer.from([0x80 | opcode, 126, length >> 8, length & 255])
          : Buffer.concat([Buffer.from([0x80 | opcode, 127]), bigLength(length)]);
    return Buffer.concat([header, payload]);
  };

  const close = () => {
    if (closed) return;
    closed = true;
    listeners.close.forEach((listener) => listener());
    socket.end(frame(0x8));
  };

  // Frames from the browser are masked
  socket.on("data", (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    while (buffer.length >= 2) {
      const opcode = buffer[0] & 0x0f;
      let length = buffer[1] & 0x7f;
      let offset = 2;
      if (length == 126) {
        if (buffer.length < 4) return;
        length = buffer.readUInt16BE(2);
        offset = 4;
      } else if (length == 127) {
        if (buffer.length < 10) return;
        length = Number(buffer.readBigUInt64BE(2));
        offset = 10;
      }
      if (buffer.length < offset + 4 + length) return;
      const mask = buffer.subarray(offset, offset + 4);
      const payload = Buffer.from(buffer.subarray(offset + 4, offset + 4 + length));
      for (let i = 0; i < payload.length; i++) payload[i] ^= mask[i % 4];
      buffer = buffer.subarray(offset + 4 + length);
      if (opcode == 0x8) return close();
      if (opcode == 0x9) socket.write(frame(0xa, payload));
      if (opcode != 0x1) continue;
      try {
        const message = JSON.parse(payload.toString());
        listeners.message.forEach((listener) => listener(message));
      } catch {}
    }
  });
  socket.on("close", () => {
    if (closed) return;
    closed = true;
    listeners.close.forEach((listener) => listener());
  });
  socket.on("error", () => {});

  return {
    send: (message) => {
      if (!closed) socket.write(frame(0x1, Buffer.from(JSON.stringify(message))));
      if (message.command == "end") setTimeout(close, 50);
    },
    onMessage: (listener) => listeners.message.push(listener),
    onClose: (listener) => listeners.close.push(listener),
  };
};

const bigLength = (length) => {
  const buffer = Buffer.alloc(8);
  buffer.writeBigUInt64BE(BigInt(length));
  return buffer;
};

// The vite plugin: `vite --mode mock`
export const mockApi = (options) => ({
  name: "mock-api",
  configureServer(server) {
    const api = createMockApi(options);
    server.middlewares.use((req, res, next) => api.handle(req, res, next));
    server.httpServer?.on("upgrade", (req, socket) => api.upgrade(req, socket));
  },
});
