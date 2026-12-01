// The feed endpoint (server/feedProxy.ts) served by the vite dev server,
// against a local test server: charsets, redirects, errors, ETag.

import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { test, expect } from "@playwright/test";

let server: Server;
let origin = "";
let etagRequests: (string | undefined)[] = [];

const latin1 = (text: string) => Buffer.from(text, "latin1");

const rss = (title: string) =>
  `<?xml version="1.0"?><rss version="2.0"><channel><title>${title}</title></channel></rss>`;

test.beforeAll(async () => {
  server = createServer((req, res) => {
    switch (req.url) {
      case "/latin1.xml":
        res.setHeader("Content-Type", "application/rss+xml; charset=ISO-8859-1");
        res.end(latin1(rss("Café crème")));
        return;
      case "/windows-1252.xml":
        // Charset only in the XML declaration; 0x93 0x94 are “ ” in Windows-1252
        res.setHeader("Content-Type", "text/xml");
        res.end(
          Buffer.concat([
            latin1('<?xml version="1.0" encoding="windows-1252"?><rss version="2.0"><channel><title>'),
            Buffer.from([0x93, 0x51, 0x94]),
            latin1("</title></channel></rss>"),
          ]),
        );
        return;
      case "/moved.xml":
        res.writeHead(301, { Location: "/latin1.xml" });
        res.end();
        return;
      case "/temporary.xml":
        res.writeHead(302, { Location: "/latin1.xml" });
        res.end();
        return;
      case "/loop.xml":
        res.writeHead(302, { Location: "/loop.xml" });
        res.end();
        return;
      case "/error.xml":
        res.writeHead(503);
        res.end("Down");
        return;
      case "/etag.xml":
        etagRequests.push(req.headers["if-none-match"]);
        if (req.headers["if-none-match"] == '"v1"') {
          res.writeHead(304);
          res.end();
          return;
        }
        res.setHeader("ETag", '"v1"');
        res.setHeader("Content-Type", "application/rss+xml");
        res.end(rss("Tagged"));
        return;
      default:
        res.writeHead(404);
        res.end("Not found");
    }
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  origin = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
});

test.afterAll(() => {
  server.close();
});

const proxy = async (request: any, url: string, params: Record<string, string> = {}) => {
  const response = await request.get("api/feed", { params: { url, ...params } });
  expect(response.status()).toBe(200);
  return response.json();
};

test("decodes the charset of the Content-Type header", async ({ request }) => {
  const envelope = await proxy(request, `${origin}/latin1.xml`);
  expect(envelope.ok).toBe(true);
  expect(envelope.body).toContain("<title>Café crème</title>");
});

test("decodes the charset of the XML declaration", async ({ request }) => {
  const envelope = await proxy(request, `${origin}/windows-1252.xml`);
  expect(envelope.body).toContain("<title>“Q”</title>");
});

test("follows redirects and reports the permanent ones", async ({ request }) => {
  const moved = await proxy(request, `${origin}/moved.xml`);
  expect(moved).toMatchObject({ ok: true, url: `${origin}/latin1.xml`, permanentRedirect: true });
  const temporary = await proxy(request, `${origin}/temporary.xml`);
  expect(temporary).toMatchObject({ ok: true, url: `${origin}/latin1.xml`, permanentRedirect: false });
  const loop = await proxy(request, `${origin}/loop.xml`);
  expect(loop).toMatchObject({ ok: false, error: { kind: "http", message: "Too many redirects" } });
});

test("reports errors as data", async ({ request }) => {
  expect(await proxy(request, `${origin}/missing.xml`)).toEqual({
    ok: false,
    error: { kind: "http", status: 404, message: "The server answered 404 Not Found" },
  });
  expect(await proxy(request, `${origin}/error.xml`)).toMatchObject({
    ok: false,
    error: { kind: "http", status: 503 },
  });
  expect(await proxy(request, "not a url")).toMatchObject({ ok: false, error: { kind: "invalid" } });
  expect(await proxy(request, "file:///etc/passwd")).toMatchObject({
    ok: false,
    error: { kind: "invalid", message: "Only http and https URLs are supported" },
  });
  // Nothing listens on port 9 (discard)
  expect(await proxy(request, "http://127.0.0.1:9/feed.xml")).toMatchObject({
    ok: false,
    error: { kind: "network" },
  });
});

test("an unchanged feed answers without its body", async ({ request }) => {
  etagRequests = [];
  const first = await proxy(request, `${origin}/etag.xml`);
  expect(first).toMatchObject({ ok: true, notModified: false, etag: '"v1"' });
  expect(first.body).toContain("Tagged");
  const second = await proxy(request, `${origin}/etag.xml`, { etag: '"v1"' });
  expect(second).toMatchObject({ ok: true, notModified: true, body: "" });
  // The second answer came from the cache: one request upstream
  expect(etagRequests).toEqual([undefined]);
});
