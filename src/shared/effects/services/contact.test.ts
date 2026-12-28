import { describe, expect, it } from "vitest";
import { clashContact, closestPoints, hitContact } from "./contact";

const seg = (bx: number, by: number, tx: number, ty: number): Effects.Segment => ({
  base: [bx, by],
  tip: [tx, ty],
});

describe("clashContact", () => {
  it("çapraz iki kılıcın kesişim noktasını verir", () => {
    const p = clashContact(seg(0, 0, 10, 10), seg(0, 10, 10, 0));
    expect(p[0]).toBeCloseTo(5);
    expect(p[1]).toBeCloseTo(5);
  });

  it("kesişen kılıçlarda en yakın noktalar çakışır", () => {
    const [a, b] = closestPoints(seg(0, 0, 10, 10), seg(0, 10, 10, 0));
    expect(Math.hypot(a[0] - b[0], a[1] - b[1])).toBeCloseTo(0);
  });

  it("kesişmeyen kılıçlarda en yakın iki noktanın ortasını verir", () => {
    const p = clashContact(seg(0, 0, 10, 0), seg(12, 4, 20, 4));
    expect(p[0]).toBeCloseTo(11);
    expect(p[1]).toBeCloseTo(2);
  });

  it("paralel kılıçlarda sonlu bir nokta verir", () => {
    const p = clashContact(seg(0, 0, 10, 0), seg(0, 6, 10, 6));
    expect(Number.isFinite(p[0]) && Number.isFinite(p[1])).toBe(true);
    expect(p[1]).toBeCloseTo(3);
  });

  it("dejenere (nokta) kılıçları taşımadan işler", () => {
    expect(clashContact(seg(1, 1, 1, 1), seg(3, 1, 3, 1))).toEqual([2, 1]);
    const p = clashContact(seg(1, 1, 1, 1), seg(0, 0, 4, 0));
    expect(p[1]).toBeCloseTo(0.5);
    const q = clashContact(seg(0, 0, 4, 0), seg(2, 3, 2, 3));
    expect(q[0]).toBeCloseTo(2);
  });
});

describe("hitContact", () => {
  const torso: Effects.Vec[] = [
    [90, -140],
    [130, -140],
    [125, -90],
    [95, -90],
  ];

  it("ucu gövdenin içindeyse temas kılıç ucudur", () => {
    expect(hitContact(seg(0, -110, 110, -115), torso)).toEqual([110, -115]);
  });

  it("uç gövdeye ulaşmıyorsa gövde kutusunun en yakın noktasına çekilir", () => {
    const p = hitContact(seg(0, -110, 70, -60), torso);
    expect(p[0]).toBe(90);
    expect(p[1]).toBe(-90);
  });

  it("gövde yoksa kılıç ucunu verir", () => {
    expect(hitContact(seg(0, 0, 5, 5), [])).toEqual([5, 5]);
  });
});
