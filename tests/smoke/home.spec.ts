import { expect, test } from "@playwright/test";

test("dövüş sahnesi açılır, girdi çalışır, yeniden başlatır", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });

  await page.goto("/");
  await expect(page.locator("canvas")).toBeVisible();
  await page.waitForTimeout(400);
  await page.screenshot({ path: "test-results/shots/home-start.png" });

  await page.evaluate(() => {
    window.centralState.setState({
      fight: { input: { movePointer: 1, moveKeyboard: 0, attack: true } },
    });
  });
  await page.waitForTimeout(300);
  const afterInput = await page.evaluate(() => {
    const slice = window.centralState.getState().fight;
    return { movePointer: slice?.input.movePointer };
  });
  expect(afterInput.movePointer).toBe(1);
  await page.screenshot({ path: "test-results/shots/home-fighting.png" });

  await page.evaluate(() => {
    const id = window.setInterval(() => {
      const slice = window.centralState.getState().fight;
      if (!slice || slice.status === "over") {
        return;
      }
      window.centralState.setState({
        fight: { input: { moveKeyboard: 1, attack: true } },
      });
    }, 120);
    window.setTimeout(() => window.clearInterval(id), 28_000);
  });

  await page.waitForFunction(() => window.centralState.getState().fight?.status === "over", {
    timeout: 28_000,
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: "test-results/shots/home-result.png" });

  await page.evaluate(() => {
    window.centralState.setState({ fight: { reload: true } });
  });
  await page.waitForTimeout(400);

  const reloaded = await page.evaluate(() => window.centralState.getState().fight);
  expect(reloaded?.playerHp).toBe(100);
  expect(reloaded?.botHp).toBe(100);
  expect(reloaded?.status).toBe("fighting");
  expect(errors).toEqual([]);
});
