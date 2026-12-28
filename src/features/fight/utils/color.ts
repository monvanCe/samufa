import { clamp, lerp } from "@app-shared/utils";

/** İki 0xRRGGBB rengi arasında kanal kanal (r, g, b ayrı ayrı) geçiş yapar. */
export function lerpColor(from: number, to: number, t: number): number {
  const k = clamp(t, 0, 1);
  const channel = (shift: number): number =>
    Math.round(lerp((from >> shift) & 0xff, (to >> shift) & 0xff, k));
  return (channel(16) << 16) | (channel(8) << 8) | channel(0);
}
