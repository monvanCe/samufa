export type FightSceneEvent =
  | { type: "clash" }
  | { type: "hit"; victim: Fight.Side }
  | { type: "whiff"; side: Fight.Side }
  | { type: "death"; victim: Fight.Side };

/** Simülasyon adımı öncesi/sonrası durumdan sahne olayları çıkarır. */
export function detectFightEvents(before: Fight.State, after: Fight.State): FightSceneEvent[] {
  const events: FightSceneEvent[] = [];
  if (before.player.phase !== "clash" && after.player.phase === "clash") {
    events.push({ type: "clash" });
  }
  if (!before.player.whiffed && after.player.whiffed) {
    events.push({ type: "whiff", side: "player" });
  }
  if (!before.bot.whiffed && after.bot.whiffed) {
    events.push({ type: "whiff", side: "bot" });
  }
  if (after.player.hp < before.player.hp) {
    events.push({ type: "hit", victim: "player" });
  }
  if (after.bot.hp < before.bot.hp) {
    events.push({ type: "hit", victim: "bot" });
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

export function worldToLayerX(worldX: number, centerX: number, unit: number): number {
  return (worldX - centerX) * unit;
}
