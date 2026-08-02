import { expect, test } from "@playwright/test";

test.describe("portfolio", () => {
  test("presents the offer and connects it to contact", async ({ page }) => {
    await page.goto("/");

    await expect(page).toHaveTitle(/Muhammad Khalili Kamal/);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /operational complexity into systems people can trust/i,
      }),
    ).toBeVisible();

    const help = page.locator("#help");
    await expect(help.getByRole("heading", { name: "Ways I can help." })).toBeVisible();
    await expect(help.locator(".help-engagement")).toHaveCount(3);
    await expect(
      help.getByRole("heading", {
        name: "Stabilize an operational system that has become hard to trust.",
      }),
    ).toBeVisible();

    const discussLink = help.getByRole("link", { name: /discuss the problem/i });
    await expect(discussLink).toHaveAttribute(
      "href",
      "mailto:the.khalili.kamal@gmail.com?subject=System%20delivery%20conversation",
    );
  });

  test("navigates to the offer and remains within the viewport", async ({ page }) => {
    await page.goto("/");

    const helpLink = page.getByRole("link", { name: "How I help" });
    if (await helpLink.isVisible()) {
      await helpLink.click();
      await expect(page).toHaveURL(/#help$/);
    }

    const firstEngagement = page.locator("#help .help-engagement").first();
    await firstEngagement.scrollIntoViewIfNeeded();
    await expect(firstEngagement).toHaveAttribute("data-revealed", "true");

    const horizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(horizontalOverflow).toBeLessThanOrEqual(1);
  });

  test("keeps content visible when reduced motion is requested", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await page.locator("#help").scrollIntoViewIfNeeded();

    await expect(page.locator("#help .help-engagement").first()).toHaveCSS("opacity", "1");
  });
});
