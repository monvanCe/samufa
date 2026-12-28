import { TRAIL_POINTS } from "../consts/pool";

/** Kılıç dönerken iki örnek arasındaki en büyük açı (radyan). */
export const MAX_SWEEP_STEP = 0.1;
const MAX_SWEEP_SAMPLES = 32;

/** Vuruş sürerken ve bittikten sonra iz örneklerinin sönme süresi (saniye). */
const TRAIL_LIVE_FADE = 0.35;
const TRAIL_END_FADE = 0.15;

export function createTrail(): Effects.Trail {
  return {
    samples: Array.from({ length: TRAIL_POINTS }, () => ({
      base: [0, 0] as Effects.Vec,
      tip: [0, 0] as Effects.Vec,
      life: 0,
      start: false,
    })),
    head: 0,
    prev: null,
    active: false,
  };
}

function angleOf(s: Effects.Segment): number {
  return Math.atan2(s.tip[1] - s.base[1], s.tip[0] - s.base[0]);
}

function lengthOf(s: Effects.Segment): number {
  return Math.hypot(s.tip[0] - s.base[0], s.tip[1] - s.base[1]);
}

/**
 * `prev` → `next` arasında kılıcın süpürdüğü ara konumlar (`next` dahil, `prev` hariç).
 * Düşük kare hızında da yayın boşluksuz çizilmesi için açıyı kısa adımlara böler.
 */
export function sweepSegments(
  prev: Effects.Segment | null,
  next: Effects.Segment,
  maxStep: number = MAX_SWEEP_STEP,
): Effects.Segment[] {
  if (!prev) return [next];
  const a0 = angleOf(prev);
  const delta = Math.atan2(Math.sin(angleOf(next) - a0), Math.cos(angleOf(next) - a0));
  const len0 = lengthOf(prev);
  const len1 = lengthOf(next);
  const reach = Math.max(len0, len1, 1);
  const travel = Math.hypot(next.base[0] - prev.base[0], next.base[1] - prev.base[1]) / reach;
  const steps = Math.min(
    MAX_SWEEP_SAMPLES,
    Math.max(1, Math.ceil(Math.abs(delta) / maxStep), Math.ceil(travel / maxStep)),
  );
  const out: Effects.Segment[] = [];
  for (let i = 1; i <= steps; i++) {
    const u = i / steps;
    if (i === steps) {
      out.push(next);
      continue;
    }
    const base: Effects.Vec = [
      prev.base[0] + (next.base[0] - prev.base[0]) * u,
      prev.base[1] + (next.base[1] - prev.base[1]) * u,
    ];
    const a = a0 + delta * u;
    const len = len0 + (len1 - len0) * u;
    out.push({ base, tip: [base[0] + Math.cos(a) * len, base[1] + Math.sin(a) * len] });
  }
  return out;
}

function pushSample(trail: Effects.Trail, seg: Effects.Segment, start: boolean): void {
  const slot = trail.samples[trail.head];
  if (!slot) return;
  slot.base = seg.base;
  slot.tip = seg.tip;
  slot.life = 1;
  slot.start = start;
  trail.head = (trail.head + 1) % trail.samples.length;
}

/** Vuruş sürerken kılıç konumunu (düşük kare hızını kapatan ara konumlarla) ize ekler; `null` izi bitirir. */
export function updateSwordTrail(
  world: Effects.World,
  side: Effects.Side,
  blade: Effects.Segment | null,
): void {
  const trail = world.trails[side];
  if (!blade) {
    trail.active = false;
    trail.prev = null;
    return;
  }
  const startsNew = trail.prev === null;
  const segs = sweepSegments(trail.prev, blade);
  segs.forEach((seg, i) => pushSample(trail, seg, startsNew && i === 0));
  trail.active = true;
  trail.prev = blade;
}

export function decayTrails(world: Effects.World, dt: number): void {
  for (const side of ["player", "bot"] as const) {
    const trail = world.trails[side];
    const rate = 1 / (trail.active ? TRAIL_LIVE_FADE : TRAIL_END_FADE);
    for (const s of trail.samples) {
      if (s.life > 0) s.life = Math.max(0, s.life - dt * rate);
    }
  }
}

/** Örnekleri eskiden yeniye dizer; yalnızca canlı ve birbirine bağlı ardışık çiftleri döndürür. */
export function trailPairs(trail: Effects.Trail): [Effects.TrailSample, Effects.TrailSample][] {
  const n = trail.samples.length;
  const pairs: [Effects.TrailSample, Effects.TrailSample][] = [];
  let prev: Effects.TrailSample | null = null;
  for (let i = 0; i < n; i++) {
    const s = trail.samples[(trail.head + i) % n];
    if (!s || s.life <= 0) {
      prev = null;
      continue;
    }
    if (prev && !s.start) pairs.push([prev, s]);
    prev = s;
  }
  return pairs;
}
