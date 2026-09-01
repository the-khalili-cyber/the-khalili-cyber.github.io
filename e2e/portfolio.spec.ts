import { expect, test } from "@playwright/test";

test.describe("portfolio", () => {
  test("makes role, evidence, and contact clear", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Muhammad Khalili Kamal.*Senior Full-Stack Engineer/);
    await expect(page.getByRole("heading", { level: 1, name: "Senior Full-Stack Engineer" })).toBeVisible();
    await expect(page.getByText("7+ years", { exact: true }).first()).toBeVisible();
    const work = page.locator("#work");
    await expect(work).toContainText("CryoCord Sdn Bhd");
    await expect(work).toContainText("MY E.G. Services Berhad");
    await expect(work).toContainText("IQI Global");
    await expect(work).toContainText("more than 50%");
    await expect(work).toContainText("payment gateway services offered to businesses in Malaysia");
    await expect(work).toContainText("RHB, Maybank, Atome, and Ksher WeChat Pay");
    await expect(page.getByRole("link", { name: /the\.khalili\.kamal@gmail\.com/i })).toHaveAttribute(
      "href",
      "mailto:the.khalili.kamal@gmail.com",
    );
  });

  test("offers the resume with the correct filename", async ({ page }) => {
    await page.goto("/");

    const resumeLinks = page.locator('a[download="muhammad-khalili-kamal-resume.pdf"]');
    await expect(resumeLinks).toHaveCount(3);
    await expect(resumeLinks.first()).toHaveAttribute("href", "/muhammad-khalili-kamal-resume.pdf");

    const downloadPromise = page.waitForEvent("download");
    await page.getByRole("link", { name: /download resume/i }).first().click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toBe("muhammad-khalili-kamal-resume.pdf");
  });

  test("keeps primary hierarchy and navigation within the viewport", async ({ page }) => {
    await page.goto("/");

    const hero = page.locator("#top");
    await expect(hero.getByRole("heading", { level: 1 })).toBeVisible();
    await expect(hero.getByRole("link", { name: /view selected work/i })).toBeVisible();
    await expect(hero.getByRole("link", { name: /download resume/i })).toBeVisible();
    await expect(hero.getByRole("link", { name: /contact me/i })).toBeVisible();

    const workLink = page.getByRole("link", { name: "Work", exact: true });
    if (await workLink.isVisible()) {
      await workLink.click();
      await expect(page).toHaveURL(/#work$/);
    } else {
      await page.locator("#work").scrollIntoViewIfNeeded();
    }
    await expect(page.locator("#work .project").first()).toHaveAttribute("data-revealed", "true");

    const horizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(horizontalOverflow).toBeLessThanOrEqual(1);
  });

  test("keeps revealed content visible with reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    const capability = page.locator("#capabilities article").first();
    await capability.scrollIntoViewIfNeeded();
    await expect(capability).toHaveCSS("opacity", "1");
    await expect(capability).toHaveCSS("transform", "none");
  });
});
