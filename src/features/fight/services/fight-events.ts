export type FightSceneEvent =
  | { type: "clash"; worldX: number }
  | { type: "hit"; victim: Fight.Side; worldX: number }
  | { type: "whiff"; side: Fight.Side }
  | { type: "death"; victim: Fight.Side };

function midpointX(playerX: number, botX: number): number {
  return (playerX + botX) / 2;
}

/** Simülasyon adımı öncesi/sonrası durumdan sahne olayları çıkarır. */
export function detectFightEvents(before: Fight.State, after: Fight.State): FightSceneEvent[] {
  const events: FightSceneEvent[] = [];
  const mx = midpointX(after.player.x, after.bot.x);

  if (before.player.phase !== "clash" && after.player.phase === "clash") {
    events.push({ type: "clash", worldX: mx });
  }
  if (!before.player.whiffed && after.player.whiffed) {
    events.push({ type: "whiff", side: "player" });
  }
  if (!before.bot.whiffed && after.bot.whiffed) {
    events.push({ type: "whiff", side: "bot" });
  }
  if (after.player.hp < before.player.hp) {
    events.push({ type: "hit", victim: "player", worldX: mx });
  }
  if (after.bot.hp < before.bot.hp) {
    events.push({ type: "hit", victim: "bot", worldX: mx });
  }
  if (before.status !== "over" && after.status === "over") {
    const victim: Fight.Side = after.player.phase === "dead" ? "player" : "bot";
    events.push({ type: "death", victim });
  }

  return events;
}

export function victimSide(state: Fight.State): Fight.Side | null {
  if (state.player.phase === "dead") return "player";
  if (state.bot.phase === "dead") return "bot";
  return null;
}

/** Dünya X → kılıç ucu hizası için yerel Y (katman pikseli). */
export function contactLayerY(baseY: number, pixelScale: number): number {
  return baseY - 58 * pixelScale;
}

export function worldToLayerX(worldX: number, centerX: number, unit: number): number {
  return (worldX - centerX) * unit;
}
