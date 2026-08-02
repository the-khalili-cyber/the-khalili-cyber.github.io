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

test("server-renders the complete portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Muhammad Khalili Kamal/);
  assert.match(html, /I turn operational complexity into systems people can trust\./);
  assert.match(html, /Ways I can help\./);
  assert.match(html, /Stabilize an operational system that has become hard to trust\./);
  assert.match(html, /Lead secure platform delivery from discovery to production\./);
  assert.match(html, /Make integrations and migrations safe enough to operate\./);
  assert.match(html, /Selected system stories/i);
  assert.match(html, /Internal operations, made legible/);
  assert.match(html, /Sensitive client data, under explicit control/);
  assert.match(html, /Payment integrations that survive the handoffs/);
  assert.match(html, /AI attached to a real commerce workflow/);
  assert.match(html, /mailto:the\.khalili\.kamal@gmail\.com/);
  assert.match(html, /application\/ld\+json/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Starter Project/);
});

test("keeps private-build metadata and deployment assets intentional", async () => {
  const [layout, story, packageJson, workflow, readme] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/SystemStory.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../.github/workflows/pages.yml", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
  ]);

  assert.match(layout, /NEXT_PUBLIC_SITE_URL/);
  assert.match(layout, /\/og\.png/);
  assert.match(story, /SELECTED EXPERIENCE \/ GENERALIZED/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(workflow, /actions\/deploy-pages/);
  assert.match(readme, /Public launch checklist/);
  await assert.rejects(access(new URL("../app/_sites-preview/", import.meta.url)));
});
