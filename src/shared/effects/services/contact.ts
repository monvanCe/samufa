import { clamp } from "@app-shared/utils";

const EPS = 1e-9;

function dot(a: Effects.Vec, b: Effects.Vec): number {
  return a[0] * b[0] + a[1] * b[1];
}

function sub(a: Effects.Vec, b: Effects.Vec): Effects.Vec {
  return [a[0] - b[0], a[1] - b[1]];
}

function at(p: Effects.Vec, d: Effects.Vec, t: number): Effects.Vec {
  return [p[0] + d[0] * t, p[1] + d[1] * t];
}

/** İki doğru parçasının birbirine en yakın noktaları; kesişiyorsa ikisi aynı noktadır. */
export function closestPoints(a: Effects.Segment, b: Effects.Segment): [Effects.Vec, Effects.Vec] {
  const d1 = sub(a.tip, a.base);
  const d2 = sub(b.tip, b.base);
  const r = sub(a.base, b.base);
  const aa = dot(d1, d1);
  const ee = dot(d2, d2);
  const f = dot(d2, r);
  let s = 0;
  let t = 0;
  if (aa <= EPS && ee <= EPS) {
    return [a.base, b.base];
  }
  if (aa <= EPS) {
    t = clamp(f / ee, 0, 1);
  } else {
    const c = dot(d1, r);
    if (ee <= EPS) {
      s = clamp(-c / aa, 0, 1);
    } else {
      const bb = dot(d1, d2);
      const denom = aa * ee - bb * bb;
      s = denom > EPS ? clamp((bb * f - c * ee) / denom, 0, 1) : 0;
      t = (bb * s + f) / ee;
      if (t < 0) {
        t = 0;
        s = clamp(-c / aa, 0, 1);
      } else if (t > 1) {
        t = 1;
        s = clamp((bb - c) / aa, 0, 1);
      }
    }
  }
  return [at(a.base, d1, s), at(b.base, d2, t)];
}

/** Çarpışma teması: iki kılıcın kesişimi; kesişmiyorsa en yakın iki noktanın ortası. */
export function clashContact(a: Effects.Segment, b: Effects.Segment): Effects.Vec {
  const [pa, pb] = closestPoints(a, b);
  return [(pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2];
}

/** İsabet teması: saldıran kılıcın ucu, vurulanın gövde kutusuna çekilmiş hâliyle. */
export function hitContact(blade: Effects.Segment, torso: readonly Effects.Vec[]): Effects.Vec {
  if (torso.length === 0) return blade.tip;
  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const p of torso) {
    minX = Math.min(minX, p[0]);
    maxX = Math.max(maxX, p[0]);
    minY = Math.min(minY, p[1]);
    maxY = Math.max(maxY, p[1]);
  }
  return [clamp(blade.tip[0], minX, maxX), clamp(blade.tip[1], minY, maxY)];
}
