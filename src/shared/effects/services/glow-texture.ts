/** Kenarı yumuşayan beyaz radyal ışık; premultiplied RGBA (tint ile renklendirilir). */
export function radialGlowPixels(size: number): Uint8Array {
  const data = new Uint8Array(size * size * 4);
  const c = (size - 1) / 2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const d = Math.min(1, Math.hypot(x - c, y - c) / c);
      const falloff = (1 - d) ** 2.2;
      const v = Math.round(255 * falloff);
      const i = (y * size + x) * 4;
      data[i] = v;
      data[i + 1] = v;
      data[i + 2] = v;
      data[i + 3] = v;
    }
  }
  return data;
}
