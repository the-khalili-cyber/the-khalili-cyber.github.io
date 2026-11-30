import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Obsidian Luminous portfolio with updated resume details", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /data-theme="light"/);
  assert.match(html, /Muhammad Khalili Kamal/);
  assert.match(html, /Full Stack, Cloud &amp; AI Automation Engineer/);
  assert.match(html, /CAMS — Client Account Management/);
  assert.match(html, /ICS &amp; Parking\/Visitor PWA/);
  assert.match(html, /Razorpay Curlec/);
  assert.match(html, /more than 50%/);
  assert.match(html, /MYEG Payment Gateway &amp; MoH Systems/);
  assert.match(html, /MAP2U Sdn Bhd/);
  assert.match(html, /href="https:\/\/github\.com\/the-khalili-cyber"/);
  assert.match(html, /href="\/muhammad-khalili-kamal-resume\.pdf"/);
  assert.match(html, /download="muhammad-khalili-kamal-resume\.pdf"/);
  assert.match(html, /mailto:khaliliasyraf@gmail\.com/);
  assert.doesNotMatch(html, /0196776100|the\.khalili\.kamal@gmail\.com/);
  assert.match(html, /application\/ld\+json/);
});

test("keeps deployment and resume assets intentional", async () => {
  const [layout, content, packageJson, workflow, readme, resume] = await Promise.all([
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../content/portfolio.ts", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readFile(new URL("../.github/workflows/pages.yml", import.meta.url), "utf8"),
    readFile(new URL("../README.md", import.meta.url), "utf8"),
    stat(new URL("../public/muhammad-khalili-kamal-resume.pdf", import.meta.url)),
  ]);

  assert.match(layout, /NEXT_PUBLIC_SITE_URL/);
  assert.match(layout, /\/og\.png/);
  assert.match(content, /resumeUrl: "\/muhammad-khalili-kamal-resume\.pdf"/);
  assert.match(content, /export const experience/);
  assert.match(content, /export const selectedProjects/);
  assert.match(content, /export const capabilities/);
  assert.ok(resume.size > 10_000);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(workflow, /actions\/deploy-pages/);
  assert.match(readme, /Public launch checklist/);
  await assert.rejects(access(new URL("../app/_sites-preview/", import.meta.url)));
});
