import { expect, test } from "@playwright/test";

test.describe("portfolio", () => {
  test("defaults to Obsidian dark mode and toggles to Daylight mode", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("html")).toHaveClass(/reveal-ready/, { timeout: 15_000 });

    const toggle = page.getByRole("button", { name: /switch to daylight mode/i });
    await expect(toggle).toBeVisible();
    await toggle.click();

    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await expect(page.getByRole("button", { name: /switch to obsidian mode/i })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test("renders profile, editorial systems chapters, filter transitions, blueprint drawer, and career jump links", async ({ page }) => {
    test.setTimeout(60_000);
    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/reveal-ready/, { timeout: 15_000 });

    await expect(page).toHaveTitle(/Muhammad Khalili Kamal.*Full Stack, Cloud & AI Automation Engineer/);
    await expect(page.getByRole("heading", { level: 1, name: "Muhammad Khalili Kamal" })).toBeVisible();
    await expect(page.getByText("7+ yrs", { exact: true })).toBeVisible();

    const systems = page.locator("#systems");
    await expect(systems.locator("article")).toHaveCount(4);

    await systems.getByRole("button", { name: /payments & gov/i }).click();
    await expect(systems.locator("article")).toHaveCount(3);

    await systems.getByRole("button", { name: /all \(4\)/i }).click();
    await expect(systems.locator("article")).toHaveCount(4);

    // Open the architecture blueprint drawer and step to next system
    await systems.locator("article").first().getByRole("button", { name: /inspect architecture/i }).click();
    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();
    await expect(dialog.getByText("Key Design Decisions")).toBeVisible();
    await dialog.getByRole("button", { name: /next system/i }).click();
    await expect(dialog.getByRole("heading", { name: /ICS & Parking\/Visitor PWA/i })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    // Expand all career roles and jump straight into a linked system drawer
    const career = page.locator("#career");
    await career.scrollIntoViewIfNeeded();
    await career.getByRole("button", { name: /expand all roles/i }).click();
    await expect(career.getByRole("button", { name: /collapse all/i })).toBeVisible();
    await page.waitForTimeout(450);
    const myegJump = career.getByRole("button", { name: /inspect myeg gateway/i });
    await myegJump.scrollIntoViewIfNeeded();
    await myegJump.click();
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("heading", { name: /MYEG Payment Gateway/i })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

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

  test("mounts 3D artifact stage and supports drag rotation and scroll choreography", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (err) => errors.push(err.message));

    await page.goto("/");
    await expect(page.locator("html")).toHaveClass(/reveal-ready/, { timeout: 15_000 });
    await expect(page.locator(".artifact-stage")).toBeAttached();
    const orbitZone = page.locator(".hero-orbit-zone");
    await expect(orbitZone).toBeVisible();

    const box = await orbitZone.boundingBox();
    if (box) {
      await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5);
      await page.mouse.down();
      await page.mouse.move(box.x + box.width * 0.72, box.y + box.height * 0.35, { steps: 6 });
      await page.mouse.up();
    }

    await expect(orbitZone).toHaveAttribute("data-interacted", "true");
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    expect(errors).toEqual([]);
  });
});
