import {C, TAU, W, H, Y4, abs, cos, exp, fbm, field, fill, grain, lazy, max, min, mk, pix, sin, vig} from './kit58';
/** 2028 daripada asap putih berpintal naik. */
const F = lazy(() => field(Y4(W / 2, 610, 440, 0.33, 0.6), 8));
export const N0303SmokeWispYear = mk((c: C, t) => {
  const A = TAU * t, f = F(), ca = cos(A), sa = sin(A); const rid = (v: number) => 1 - abs(2 * v - 1); pix(c, 800, (x, y, o) => { const g = (x0: number, y0: number, s: number, k: number) => fbm(x0 * s + k + 0.45 * ca, y0 * s * 0.8 + k * 2 + 0.45 * sa, 4); let v = 0; for (let m = 0; m < 4; m++) { const rise = m * 74, yy = y + rise, sp = 12 + m * 34, qx = (g(x, yy, 0.005, m * 7) - 0.5) * (40 + m * 130), qy = (g(x, yy, 0.005, 40 + m * 5) - 0.5) * (30 + m * 60), d = f(x + qx, yy + qy); v += exp(-((d / (16 + sp * 0.62)) ** 2)) * [1, 0.44, 0.27, 0.16][m]; } const w = rid(fbm((x + 60 * ca) * 0.012, y * 0.008 + 3 + 0.3 * sa, 4)), q = min(1, v * (0.42 + 0.9 * w * w)); const b = 9 + 10 * (y / H); o[0] = b + q * 226; o[1] = b + 1 + q * 231; o[2] = b + 6 + q * 240; void max; });
}, (c) => fill(c, '#0a0b0f'), (c) => { grain(c, 0.05); vig(c, 0.45); });
