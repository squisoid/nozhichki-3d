// Геометрия выпуклых участков. Точка — [x, z].
const nxt = (P, i) => P[(i + 1) % P.length];
export const side = (v, p, d) => d[0] * (v[1] - p[1]) - d[1] * (v[0] - p[0]);

export function area(P) {
  let s = 0;
  P.forEach((a, i) => { const b = nxt(P, i); s += a[0] * b[1] - b[0] * a[1]; });
  return Math.abs(s) / 2;
}

export function inside(P, q) {
  let sg = 0;
  for (let i = 0; i < P.length; i++) {
    const a = P[i], b = nxt(P, i);
    const c = side(q, a, [b[0] - a[0], b[1] - a[1]]);
    if (Math.abs(c) < 1e-9) continue;
    if (sg && Math.sign(c) !== sg) return false;
    sg = Math.sign(c);
  }
  return true;
}

export function split(P, p, d) {
  const A = [], B = [];
  P.forEach((a, i) => {
    const b = nxt(P, i), sa = side(a, p, d), sb = side(b, p, d);
    if (sa >= 0) A.push(a);
    if (sa <= 0) B.push(a);
    if (sa * sb < 0) {
      const t = sa / (sa - sb), q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
      A.push(q); B.push(q);
    }
  });
  return [A, B];
}

// Ширина участка: самая узкая «полоса», в которую он помещается.
export function minWidth(P) {
  let m = Infinity;
  P.forEach((a, i) => {
    const b = nxt(P, i), d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d);
    if (L < 1e-6) return;
    let w = 0;
    for (const v of P) w = Math.max(w, Math.abs(side(v, a, d)) / L);
    m = Math.min(m, w);
  });
  return m;
}

export function centroid(P) {
  let a = 0, x = 0, z = 0;
  P.forEach((p, i) => {
    const q = nxt(P, i), c = p[0] * q[1] - q[0] * p[1];
    a += c; x += (p[0] + q[0]) * c; z += (p[1] + q[1]) * c;
  });
  return [x / (3 * a), z / (3 * a)];
}

// Разрез по линии лезвия: хозяин остаётся на большей части, меньшая отрезается.
export function cut(P, p, ang) {
  let [A, B] = split(P, p, [Math.cos(ang), Math.sin(ang)]);
  if (area(A) < area(B)) [A, B] = [B, A];
  if (B.length < 3 || area(B) < 0.02) return null;
  return { keep: A, lost: B };
}
