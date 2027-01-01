import {BITS, C, ID, N, P3, S3, TAU, W, H, cl, fill, glow, grain, lg, mk, mix, poly, rg, sin, ss, vig, abs, max, lazy, R, circ} from './kit58';
/** Medan omboh petak naik membentuk 2028, isometrik. */
const S = 62, cam = {yaw: 0.42, pitch: 0.82, ortho: 1.0, cx: W / 2 + 10, cy: 560}, NC = 31, NR = 17, on = new Set(BITS.map(([x, y]) => (x + 4) + ',' + (y + 5)));
const rnd = lazy(() => { const r = R(2); return N(NC * NR, () => r()); });
export const N0205PistonField = mk((c: C, t) => {
  const s = new S3(cam, [-0.55, 0.85, 0.35], 0.34);
  for (let j = 0; j < NR; j++) for (let i = 0; i < NC; i++) {
    const b = on.has(i + ',' + j), q = rnd()[j * NC + i], d = (i * 0.8 + j * 0.5) / 40, k = ss(0.0, 0.1, t - 0.02 - d * 0.18) * (1 - ss(0, 0.1, t - 0.72 - d * 0.18)), w0 = 16 * (1 + sin(TAU * (2 * t - (i + j) / 24))) + q * 10, h = b ? 14 + 118 * (1 - 0.72 * (1 - cl(k + (t < 0.02 ? 0 : 0)))) : w0;
    const x = (i - NC / 2) * S, z = (j - NR / 2) * S, top = b ? mix('#ffd774', '#ffb02e', j / NR) : mix('#5a3fae', '#3c2a86', q), sd = b ? '#d4831a' : '#2c1d6b';
    s.box(ID, x + 4, -60, z + 4, S - 8, 60 + h, S - 8, [top, sd, sd]);
    if (b) s.add([x + S / 2, h + 1, z + S / 2], (g, p) => { circ(g, p[0], p[1], 9, '#fff3c4'); }, 40);
  }
  s.flush(c); void abs; void max; void poly;
}, (c) => { fill(c, lg(c, 0, 0, 0, H, ['#1d1250', '#120a36'])); fill(c, rg(c, 700, 200, 1100, ['#6b47d655', '#6b47d600'])); }, (c) => { fill(c, lg(c, 0, 0, W, H, ['#ffe7b022', '#ffffff00', '#08031f88'])); glow(c, 260, 90, 500, '#ff9ad5', 0.16); grain(c, 0.04); vig(c, 0.55, '#08031f'); void (0 as unknown as P3); });
