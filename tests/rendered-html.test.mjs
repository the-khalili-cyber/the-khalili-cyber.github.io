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

test("server-renders the clearer professional portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Muhammad Khalili Kamal/);
  assert.match(html, /Senior Full-Stack Engineer/);
  assert.match(html, /cloud platforms, secure APIs, payment integrations, and practical automation/i);
  assert.match(html, /CryoCord Sdn Bhd/);
  assert.match(html, /MY E\.G\. Services Berhad/);
  assert.match(html, /IQI Global/);
  assert.match(html, /more than 50%/);
  assert.match(html, /payment gateway services offered to businesses in Malaysia/);
  assert.match(html, /RHB, Maybank, Atome, and Ksher WeChat Pay/);
  assert.doesNotMatch(html, /CardBiz|CCS|Stripe|Razorpay Curlec|Malaysian payment gateway/);
  assert.match(html, /Secure internal platforms/);
  assert.match(html, /Payments and integrations/);
  assert.match(html, /Cloud delivery and automation/);
  assert.match(html, /href="\/muhammad-khalili-kamal-resume\.pdf"/);
  assert.match(html, /download="muhammad-khalili-kamal-resume\.pdf"/);
  assert.match(html, /mailto:the\.khalili\.kamal@gmail\.com/);
  assert.doesNotMatch(html, /khaliliasyraf@gmail\.com|0196776100/);
  assert.match(html, /application\/ld\+json/);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Starter Project/);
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
  assert.match(content, /export const services/);
  assert.ok(resume.size > 5_000);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.match(workflow, /actions\/deploy-pages/);
  assert.match(readme, /Public launch checklist/);
  await assert.rejects(access(new URL("../app/_sites-preview/", import.meta.url)));
});
