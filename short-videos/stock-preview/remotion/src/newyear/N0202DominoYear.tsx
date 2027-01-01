import {C, N, P3, S3, TAU, W, H, Y4, cl, closed, comp, grain, lazy, lg, line, mk, poly, rX, rY, rg, res, ss, tr, vig, R, fill} from './kit58';
/** Domino berdiri ikut laluan 2028, gelombang rebah dan bangun. */
const cam = {yaw: 0.0, pitch: 0.98, d: 1900, f: 1700, cx: W / 2, cy: 560};
const D = lazy(() => Y4(0, 0, 590, 0.27, 0.53).flatMap((p, k) => { const n = [26, 26, 26, 30][k]; return res(p, n, closed(k)).map((q, i) => ({q, u: (k + i / n) / 4, k})); }));
const col = ['#e23b3b', '#f6e7cf', '#e23b3b', '#f6e7cf'];
export const N0202DominoYear = mk((c: C, t) => {
  const s = new S3(cam, [-0.5, 0.8, 0.35], 0.5), sh2 = new S3(cam);
  for (const {q, u, k} of D()) {
    const a = 1.12 * (ss(0.06 + u * 0.4, 0.06 + u * 0.4 + 0.045, t) - ss(0.54 + u * 0.38, 0.54 + u * 0.38 + 0.07, t)), b = -q[2];
    const m = comp(tr(q[0], 0, q[1]), rY(b), rX(0), (x, y, z): P3 => [x * Math.cos(a) + y * Math.sin(a), y * Math.cos(a) - x * Math.sin(a), z]);
    const L = 84; const f = [m(-6, 0, -25), m(-6, 0, 25), m(6, L, 25), m(6, L, -25)].map(([x, y, z]) => sh2.pr([x + y * 0.5, 0, z - y * 0.1 + 4])); poly(c, f, '#1b0d0555');
    s.box(m, -7, 0, -24, 14, L, 48, [col[k], col[k], k % 2 ? '#fff6e6' : '#f2574f']);
    const o = m(7.5, L * 0.5, 0), v = s.pr(o); if (a < 0.5) s.q.push([v[2] + 3, () => {}]);
  }
  s.flush(c); void cl;
}, (c) => { fill(c, '#a8693a'); const r = R(8); const s = new S3(cam); N(15, (i) => { const x = -1700 + i * 240; const p = [[x, 0, -1500], [x + 236, 0, -1500], [x + 236, 0, 900], [x, 0, 900]].map((q) => s.pr(q as P3)); const b = ['#b87543', '#a9673a', '#c2814c', '#b06d3d'][Math.floor(r() * 4)]; poly(c, p, b); c.save(); c.beginPath(); p.forEach((q, j) => (j ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.clip(); for (let j = 0; j < 26; j++) { const u = r() * 236; line(c, [s.pr([x + u, 0, -1500]), s.pr([x + u + r() * 20 - 10, 0, 900])], r() > 0.5 ? '#7d482455' : '#e0a06a33', 1 + r() * 2); } c.restore(); line(c, [p[0], p[3]], '#5e351c', 3); });
  fill(c, lg(c, 0, 0, W, H, ['#ffe2b055', '#ffe2b000', '#20080066'])); fill(c, rg(c, 500, 60, 1300, ['#fff0cc66', '#fff0cc00'])); grain(c, 0.05); vig(c, 0.5, '#2a0f04'); void TAU; });
