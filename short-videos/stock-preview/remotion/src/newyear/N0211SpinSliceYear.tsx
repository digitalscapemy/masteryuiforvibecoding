import {C, GL2, LX, S3, TAU, W, H, YS, comp, cv, ell, fill, gp, grain, lazy, lg, mk, rY, rg, ss, tr, vig, sin} from './kit58';
/** Digit dipotong hirisan mendatar yang berputar lalu sejajar semula. */
const h = 480, n = 14, w = 0.66;
const SP = lazy(() => YS.map((d) => { let c!: C; cv(10, 10, (q) => (c = q)); const p = gp(GL2(d, 0.225, w, true), 0, 0, 1000); return Array.from({length: n}, (_, j) => { const y = ((j + 0.5) / n) * 1000, o: [number, number][] = []; let s = -1; for (let x = 0; x <= w * 1000 + 6; x += 3) { c.setTransform(1, 0, 0, 1, 0, 0); const k = c.isPointInPath(p, x, y, 'evenodd'); if (k && s < 0) s = x; if (!k && s >= 0) { o.push([s / 1000, x / 1000]); s = -1; } } return o; }); }));
export const N0211SpinSliceYear = mk((c: C, t) => {
  const s = new S3({yaw: 0, pitch: 0.16, d: 2300, f: 2300, cy: 580}, [-0.5, 0.75, 0.6], 0.55), L = LX(h, w, 0.17);
  YS.forEach((_, k) => { const cx = L[k] + (w * h) / 2; for (let j = 0; j < n; j++) { const dl = (n - j) * 0.012 + k * 0.03, a = TAU * (ss(0.14 + dl, 0.5 + dl, t)) * (k % 2 ? -1 : 1), m = comp(tr(cx, h / 2 - ((j + 1) * h) / n, 0), rY(a)), q = j / (n - 1), cl = ['#ff6f5e', '#ff9a6b', '#ffb784', '#f5647d'][k], top = ['#ffd9b8', '#ffe6c9', '#ffeed9', '#ffc9c4'][k];
    SP()[k][j].forEach(([a0, a1]) => s.box(m, (a0 - w / 2) * h, 2, -62, (a1 - a0) * h, h / n - 4, 124, [top, cl, cl], q * -2)); } });
  LX(h, w, 0.17).forEach((x) => { const p = s.pr([x + (w * h) / 2, -h / 2 - 6, 0]); ell(c, p[0], p[1] + 16, 230, 40, rg(c, p[0], p[1] + 16, 230, ['#a8403c66', '#a8403c00'])); }); s.flush(c); void sin;
}, (c) => { fill(c, lg(c, 0, 0, 0, H, ['#ffd3b5', '#ffc2a3', '#f9a88c'])); fill(c, rg(c, 620, 260, 900, ['#fff3e4cc', '#fff3e400'])); ell(c, W / 2, 900, 1150, 210, lg(c, 0, 700, 0, 1080, ['#ffd9c0', '#f7a98d'])); ell(c, W / 2, 890, 900, 140, '#ffe1cb'); grain(c, 0.05); vig(c, 0.25, '#8c2b2b'); });
