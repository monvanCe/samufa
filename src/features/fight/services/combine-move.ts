/** Klavye ve dokunmatik yürüme girdilerini tek yöne indirger. */
export function combineMove(keyboard: -1 | 0 | 1, pointer: -1 | 0 | 1): -1 | 0 | 1 {
  const left = keyboard === -1 || pointer === -1;
  const right = keyboard === 1 || pointer === 1;
  if (left && right) {
    return 0;
  }
  if (left) {
    return -1;
  }
  if (right) {
    return 1;
  }
  return 0;
}
