import { expect, test } from "@playwright/test";

test("ana sayfa hatasız açılır ve canvas görünür", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  await expect(page.locator("canvas")).toBeVisible();
  await page.waitForTimeout(500);
  await page.screenshot({ path: "test-results/shots/home.png" });
  expect(errors).toEqual([]);
});
