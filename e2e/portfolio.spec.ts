import { expect, test } from "@playwright/test";

test.describe("portfolio", () => {
  test("defaults to Daylight light mode and toggles to Obsidian mode", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.locator("html")).toHaveClass(/reveal-ready/, { timeout: 15_000 });

    const toggle = page.getByRole("button", { name: /switch to obsidian mode/i });
    await expect(toggle).toBeVisible();
    await toggle.click();

    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.getByRole("button", { name: /switch to daylight mode/i })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("renders updated profile, shipped systems filter, and links", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/reveal-ready/, { timeout: 15_000 });

    await expect(page).toHaveTitle(/Muhammad Khalili Kamal.*Full Stack, Cloud & AI Automation Engineer/);
    await expect(page.getByRole("heading", { level: 1, name: "Muhammad Khalili Kamal" })).toBeVisible();
    await expect(page.getByText("7+ yrs", { exact: true })).toBeVisible();

    const systems = page.locator("#systems");
    await expect(systems.locator("article")).toHaveCount(4);

    await systems.getByRole("button", { name: "Payments & Gov" }).click();
    await expect(systems.locator("article")).toHaveCount(3);

    await systems.getByRole("button", { name: "All (4)" }).click();
    await expect(systems.locator("article")).toHaveCount(4);
    await expect(systems.locator("article").last()).toHaveCSS("opacity", "1");

    await expect(page.getByRole("link", { name: /github/i }).first()).toHaveAttribute(
      "href",
      "https://github.com/the-khalili-cyber",
    );
    await expect(page.getByRole("link", { name: /khaliliasyraf@gmail\.com/i })).toHaveAttribute(
      "href",
      "mailto:khaliliasyraf@gmail.com",
    );
  });

  test("offers the updated resume with the correct filename", async ({ page }) => {
    await page.goto("/");

    const resumeLinks = page.locator('a[download="muhammad-khalili-kamal-resume.pdf"]');
    await expect(resumeLinks).toHaveCount(3);
    await expect(resumeLinks.first()).toHaveAttribute("href", "/muhammad-khalili-kamal-resume.pdf");

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("link", { name: /download resume/i }).click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("muhammad-khalili-kamal-resume.pdf");
  });

  test("keeps navigation, layout, and reduced-motion clean", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    const stackCard = page.locator("#stack article").first();
    await stackCard.scrollIntoViewIfNeeded();
    await expect(stackCard).toHaveCSS("opacity", "1");
    await expect(stackCard).toHaveCSS("transform", "none");

    const horizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(horizontalOverflow).toBeLessThanOrEqual(1);
  });

  test("mounts cursor pixel canvas and reveals sentinel at bottom scroll", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/reveal-ready/, { timeout: 15_000 });
    await expect(page.locator(".fx-cursor-canvas")).toBeAttached();
    await expect(page.locator(".sentinel-stage")).toBeAttached();

    await page.mouse.move(240, 220);
    await page.mouse.move(320, 280);

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await expect(page.locator(".sentinel-badge")).toHaveClass(/is-visible/);
    expect(errors).toEqual([]);
  });
});
