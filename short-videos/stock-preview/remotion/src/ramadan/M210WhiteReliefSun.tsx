import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, wave} from '../lib';
import {cross, css, Ctx, Cv, dot, Grain, mixc, norm, P2, P3, poly, smooth, starPts, sub} from './M201CompassConstruct';

/** Relief plaster putih bintang-dan-palang; cahaya senget mengelilingi dinding, bayang memanjang. */
const S = 270, RO = S / 2, RI = RO * 0.7654, LITE: P3 = [255, 251, 243], DARK: P3 = [158, 158, 178];
const hf = (x: number) => smooth((x - 620) / 900);
const shade = (n: P3, L: P3) => { const d = Math.max(0, dot(n, L)); return mixc(DARK, LITE, Math.min(1, 0.2 + d * 1.12)); };
const facet = (g: Ctx, a: P3, b: P3, c: P3, L: P3) => { let n = norm(cross(sub(b, a), sub(c, a))); if (n[2] < 0) n = [-n[0], -n[1], -n[2]]; const f = css(shade(n, L)); poly(g, [[a[0], a[1]], [b[0], b[1]], [c[0], c[1]]], f, f, 0.8); };
const draw = (g: Ctx, t: number) => {
  const az = t * TAU - 2.3, L = norm([Math.cos(az) * 0.95, Math.sin(az) * 0.95, 0.72]);
  g.fillStyle = css(shade([0, 0, 1], L)); g.fillRect(0, 0, W, H);
  const cells: P2[] = []; for (let j = -1; j < 6; j++) for (let i = 1; i < 9; i++) cells.push([i * S - 60, j * S - 5]);
  // palang: lekuk empat faset
  for (const [x, y] of cells) { const h = hf(x + S / 2) * 46, c: P3 = [x + S / 2, y + S / 2, -h]; const p = [0, 1, 2, 3].flatMap((q) => { const s = starPts(8, RO, RI, 0, x + (q === 1 || q === 2 ? S : 0), y + (q >= 2 ? S : 0)); const b = [0, 4, 8, 12][q]; return [0, 1, 2, 3, 4].map((z) => s[(b + z) % 16]); });
    const o = [...p]; const uniq = o.sort((A, B) => Math.atan2(A[1] - c[1], A[0] - c[0]) - Math.atan2(B[1] - c[1], B[0] - c[0]));
    uniq.forEach((v, i) => { const w = uniq[(i + 1) % uniq.length]; if (Math.hypot(v[0] - w[0], v[1] - w[1]) > 1) facet(g, [v[0], v[1], 0], [w[0], w[1], 0], c, L); }); }
  // bayang jatuh dari bintang
  g.fillStyle = 'rgba(96,98,124,0.3)';
  for (const q of [0.45, 0.75, 1]) for (const [x, y] of cells) { const h = hf(x) * 58 * q; if (h < 1) continue; poly(g, starPts(8, RO * (1 - q * 0.05), RI * (1 - q * 0.05), 0, x - Math.cos(az) * h, y - Math.sin(az) * h), `rgba(96,98,124,${0.22 * Math.sqrt(hf(x))})`); }
  for (const [x, y] of cells) {
    const h = hf(x), s = starPts(8, RO - 5 * h, RI - 4 * h, 0, x, y), top = starPts(8, RO * 0.52, RI * 0.52, 0, x, y);
    s.forEach((v, i) => { const j = (i + 1) % 16, zi = h * (i % 2 ? 30 : 52), zj = h * (j % 2 ? 30 : 52), z1 = 0; facet(g, [v[0], v[1], z1], [s[j][0], s[j][1], z1], [top[i][0], top[i][1], zi], L); facet(g, [s[j][0], s[j][1], z1], [top[j][0], top[j][1], zj], [top[i][0], top[i][1], zi], L); facet(g, [top[i][0], top[i][1], zi], [top[j][0], top[j][1], zj], [x, y, h * 14], L); });
  }
};
const glow = (g: Ctx, t: number) => { g.save(); g.globalCompositeOperation = 'multiply'; const a = t * TAU - 2.3, x = W / 2 + Math.cos(a) * 900, y = H / 2 + Math.sin(a) * 620, l = g.createRadialGradient(x, y, 0, x, y, 1500); l.addColorStop(0, `rgba(255,226,178,${0.5 + 0.03 * wave(t, 1)})`); l.addColorStop(1, 'rgba(255,226,178,0)'); g.fillStyle = l; g.fillRect(0, 0, W, H); const d = g.createRadialGradient(W - x, H - y, 0, W - x, H - y, 1300); d.addColorStop(0, 'rgba(80,88,130,0.14)'); d.addColorStop(1, 'rgba(80,88,130,0)'); g.fillStyle = d; g.fillRect(0, 0, W, H); g.restore(); };
export const M210WhiteReliefSun: React.FC = () => (
  <AbsoluteFill><Cv draw={(g, t) => { draw(g, t); glow(g, t); }} /><Grain o={0.1} size={1.2} seed={2} /></AbsoluteFill>
);
