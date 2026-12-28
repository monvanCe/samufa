import { expect, test, type Page } from "@playwright/test";
import { layoutFightButtons } from "../../src/features/fight/components/button-layout";

type Spot = { cx: number; cy: number };

function trackAttacks(page: Page): Promise<void> {
  return page.evaluate(() => {
    const w = window as unknown as { attackSeen?: number };
    w.attackSeen = 0;
    window.centralState.subscribe((state) => {
      if (state.fight?.input.attack) w.attackSeen = (w.attackSeen ?? 0) + 1;
    });
  });
}

const attacksSeen = (page: Page): Promise<number> =>
  page.evaluate(() => (window as unknown as { attackSeen?: number }).attackSeen ?? 0);

const movePointer = (page: Page): Promise<number | undefined> =>
  page.evaluate(() => window.centralState.getState().fight?.input.movePointer);

const fightSlice = (page: Page): Promise<CentralState.FightSlice | undefined> =>
  page.evaluate(() => window.centralState.getState().fight);

async function openFight(page: Page): Promise<string[]> {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  await page.goto("/");
  await expect(page.locator("canvas")).toBeVisible();
  await page.waitForFunction(() => window.centralState.getState().fight !== undefined);
  await page.waitForTimeout(400);
  return errors;
}

async function pressAt(page: Page, spot: Spot): Promise<void> {
  await page.mouse.move(spot.cx, spot.cy);
  await page.mouse.down();
}

test("isabet veya çarpışma anında ekran görüntüsü alınır", async ({ page }) => {
  const errors = await openFight(page);
  const { width, height } = page.viewportSize() ?? { width: 1280, height: 720 };
  const layout = layoutFightButtons(width, height);
  await page.waitForFunction(() => (window.centralState.getState().fight?.playerHp ?? 100) < 100, {
    timeout: 45_000,
  });
  await page.screenshot({ path: "test-results/shots/home-hit-moment.png" });
  const slice = await fightSlice(page);
  expect(slice?.playerHp).toBeLessThan(100);
  expect(errors).toEqual([]);
  await page.mouse.click(layout.restart.cx, layout.restart.cy);
});

test("dövüş sahnesi açılır ve konsolda hata yok", async ({ page }) => {
  const errors = await openFight(page);
  await page.screenshot({ path: "test-results/shots/home-start.png" });
  expect((await fightSlice(page))?.status).toBe("fighting");
  expect(errors).toEqual([]);
});

test("ekran düğmeleri gerçek fareyle çalışır: yürür, saldırır, dışarıda bırakınca durur", async ({
  page,
}) => {
  const errors = await openFight(page);
  const { width, height } = page.viewportSize() ?? { width: 1280, height: 720 };
  const layout = layoutFightButtons(width, height);
  await trackAttacks(page);

  await pressAt(page, layout.right);
  await expect.poll(() => movePointer(page)).toBe(1);
  await page.screenshot({ path: "test-results/shots/home-fighting.png" });
  await page.mouse.up();
  await expect.poll(() => movePointer(page)).toBe(0);

  await pressAt(page, layout.left);
  await expect.poll(() => movePointer(page)).toBe(-1);
  await page.mouse.up();
  await expect.poll(() => movePointer(page)).toBe(0);

  await pressAt(page, layout.right);
  await expect.poll(() => movePointer(page)).toBe(1);
  await page.mouse.move(width / 2, height / 2);
  await page.mouse.up();
  await expect.poll(() => movePointer(page)).toBe(0);

  expect(await attacksSeen(page)).toBe(0);
  await pressAt(page, layout.attack);
  await page.mouse.up();
  await expect.poll(() => attacksSeen(page)).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test("pencere küçülünce düğmeler yeniden yerleşir ve çalışır", async ({ page }) => {
  await openFight(page);
  await page.setViewportSize({ width: 900, height: 500 });
  await page.waitForTimeout(500);
  const layout = layoutFightButtons(900, 500);
  for (const spot of [layout.left, layout.right, layout.attack, layout.restart]) {
    expect(spot.cx + spot.r).toBeLessThanOrEqual(900);
    expect(spot.cy + spot.r).toBeLessThanOrEqual(500);
  }
  await page.screenshot({ path: "test-results/shots/home-resized.png" });

  await pressAt(page, layout.right);
  await expect.poll(() => movePointer(page)).toBe(1);
  await page.mouse.up();
  await expect.poll(() => movePointer(page)).toBe(0);

  await trackAttacks(page);
  await pressAt(page, layout.attack);
  await page.mouse.up();
  await expect.poll(() => attacksSeen(page)).toBeGreaterThan(0);
});

test("üstteki küçük ve sonuç ekranındaki büyük Yeniden başlat dövüşü sıfırlar", async ({
  page,
}) => {
  test.setTimeout(90_000);
  const errors = await openFight(page);
  const { width, height } = page.viewportSize() ?? { width: 1280, height: 720 };
  const layout = layoutFightButtons(width, height);

  await page.waitForFunction(() => (window.centralState.getState().fight?.playerHp ?? 100) < 100, {
    timeout: 30_000,
  });
  await page.mouse.click(layout.restart.cx, layout.restart.cy);
  await expect.poll(async () => (await fightSlice(page))?.playerHp, { timeout: 2_000 }).toBe(100);
  expect((await fightSlice(page))?.status).toBe("fighting");

  await page.waitForFunction(() => window.centralState.getState().fight?.status === "over", {
    timeout: 60_000,
  });
  await page.waitForTimeout(120);
  await page.screenshot({ path: "test-results/shots/home-death-slowmo.png" });
  await page.waitForTimeout(900);
  await page.screenshot({ path: "test-results/shots/home-result.png" });
  expect((await fightSlice(page))?.winner).not.toBeNull();

  await page.mouse.click(layout.resultRestart.cx, layout.resultRestart.cy);
  await expect
    .poll(async () => (await fightSlice(page))?.status, { timeout: 2_000 })
    .toBe("fighting");
  const reloaded = await fightSlice(page);
  expect(reloaded?.playerHp).toBe(100);
  expect(reloaded?.botHp).toBe(100);
  expect(errors).toEqual([]);
});

test.describe("dokunmatik telefon", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test("basılı tutunca yürür, yürürken saldırılır, bırakınca durur", async ({ page, context }) => {
    await openFight(page);
    const layout = layoutFightButtons(390, 844);
    await trackAttacks(page);
    const cdp = await context.newCDPSession(page);
    const touch = (
      type: "touchStart" | "touchMove" | "touchEnd",
      spots: Spot[],
    ): Promise<unknown> =>
      cdp.send("Input.dispatchTouchEvent", {
        type,
        touchPoints: spots.map((s, id) => ({ x: s.cx, y: s.cy, id })),
      });

    await touch("touchStart", [layout.right]);
    await expect.poll(() => movePointer(page)).toBe(1);
    await touch("touchStart", [layout.right, layout.attack]);
    await expect.poll(() => attacksSeen(page)).toBeGreaterThan(0);
    expect(await movePointer(page)).toBe(1);
    await page.screenshot({ path: "test-results/shots/home-phone.png" });
    await touch("touchEnd", []);
    await expect.poll(() => movePointer(page)).toBe(0);

    await touch("touchStart", [layout.left]);
    await expect.poll(() => movePointer(page)).toBe(-1);
    await cdp.send("Input.dispatchTouchEvent", { type: "touchCancel", touchPoints: [] });
    await expect.poll(() => movePointer(page)).toBe(0);

    await touch("touchStart", [layout.left]);
    await expect.poll(() => movePointer(page)).toBe(-1);
    await touch("touchMove", [{ cx: 195, cy: 300 }]);
    await touch("touchEnd", []);
    await expect.poll(() => movePointer(page)).toBe(0);
  });

  test("yatay ve dikey döndürünce yeniden başlat yalnızca üst ortada kalır", async ({ page }) => {
    await openFight(page);
    let layout = layoutFightButtons(390, 844);
    await page.mouse.click(layout.restart.cx, layout.restart.cy);
    await expect.poll(async () => (await fightSlice(page))?.playerHp, { timeout: 2_000 }).toBe(100);

    await page.setViewportSize({ width: 844, height: 390 });
    await page.waitForTimeout(400);
    layout = layoutFightButtons(844, 390);
    await page.screenshot({ path: "test-results/shots/home-phone-landscape.png" });
    await page.mouse.click(layout.restart.cx, layout.restart.cy);
    await expect.poll(async () => (await fightSlice(page))?.playerHp, { timeout: 2_000 }).toBe(100);

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(400);
    layout = layoutFightButtons(390, 844);
    await page.mouse.click(layout.restart.cx, layout.restart.cy);
    await expect.poll(async () => (await fightSlice(page))?.playerHp, { timeout: 2_000 }).toBe(100);
  });
});
