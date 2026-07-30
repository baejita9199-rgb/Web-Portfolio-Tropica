import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the TROPICA portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>TROPICA CRISP — Real Fruit\. Loud Crunch\.<\/title>/);
  assert.match(html, /Real fruit\./);
  assert.match(html, /Loud crunch\./);
  assert.match(html, /tropica-mango-v2\.png/);
  assert.match(html, /tropica-pineapple-v2\.png/);
  assert.match(html, /tropica-dragon-v2\.png/);
  assert.match(html, />TH<\/button>/);
  assert.match(html, />EN<\/button>/);
  assert.doesNotMatch(html, /Your site is taking shape|codex-preview/i);
});

test("ships local brand fonts and the production custom domain", async () => {
  const [css, layout, wrangler] = await Promise.all([
    readFile(new URL("../app/globals.css", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../wrangler.production.jsonc", import.meta.url), "utf8"),
    access(new URL("../public/fonts/anuphan-19c47736.woff2", import.meta.url)),
    access(new URL("../public/fonts/mitr-f2a91b7d.woff2", import.meta.url)),
  ]);

  assert.match(css, /font-family:\s*"Anuphan"/);
  assert.match(css, /font-family:\s*"Mitr"/);
  assert.match(css, /\/fonts\/anuphan-19c47736\.woff2/);
  assert.match(css, /\/fonts\/mitr-f2a91b7d\.woff2/);
  assert.doesNotMatch(layout, /next\/font\/google/);
  assert.match(wrangler, /"pattern":\s*"tropica\.jedsada-payakorn\.com"/);
  assert.match(wrangler, /"custom_domain":\s*true/);
  assert.match(wrangler, /"workers_dev":\s*false/);
});
