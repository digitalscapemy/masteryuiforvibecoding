import React from 'react';
import {H, TAU, W, wave} from '../lib';
import {al, bike3, cam, Ctx, Cv, draw3, lg, mix, P2, P3, poly} from './kit1720';

/** Cahaya minimal: bayang basikal parkir menyapu lantai dan dinding terakota sepanjang hari. */
const draw = (c: Ctx, t: number) => {
  const d = 0.5 - 0.5 * Math.cos(TAU * t), az = -0.95 + 1.9 * d, warm = Math.abs(d - 0.5) * 2, el = 0.66 - 0.16 * warm; // matahari beralun timur-barat
  const cm = cam([30, 30, 110], 1.9, 0.4, 1500, 2250, 860, 620), g = (p: P3[]) => p.map((q) => cm(q).slice(0, 2) as P2), fl = mix('#e2a07a', '#e8b392', 1 - warm), wl = mix('#c9644a', '#d98a6a', 1 - warm), WY = -170;
  c.fillStyle = wl; c.fillRect(0, 0, W, H); const a = cm([2200, WY, 0]), b = cm([-2200, WY, 0]); poly(c, [[a[0], a[1]], [b[0], b[1]], [W + 900, H + 400], [-900, H + 400]], fl);
  c.save(); for (let i = -9; i <= 9; i++) { poly(c, g([[i * 160, WY, 0], [i * 160, 900, 0]]), undefined, '#b9694a44', 3, false); } for (let j = 0; j < 7; j++) poly(c, g([[-1500, WY + j * 160, 0], [1500, WY + j * 160, 0]]), undefined, '#b9694a44', 3, false); c.restore();
  // arah bayang: dari matahari di hadapan (y+) ke dinding
  const L0: P3 = [Math.sin(az), -Math.cos(az) * 0.62, -Math.tan(el) * 0.78], proj = (p: P3): P3 => { const k = p[2] / -L0[2], y = p[1] + L0[1] * k; if (y >= WY) return [p[0] + L0[0] * k, y, 0.5]; const q = (WY - p[1]) / L0[1]; return [p[0] + L0[0] * q, WY + 1, p[2] + L0[2] * q]; };
  const segs = bike3({a: 20, k: 35, n: 20, c: {f: '#5b3f8c', f2: '#5b3f8c', tire: '#2b2233', rim: '#f1dccb', sp: '#f6ece4', seat: '#6b2f22', bar: '#2b2233', metal: '#cbb7c9'}}), sd = mix('#5b2f52', '#6b3a5f', warm); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
  const off = document.createElement('canvas'); off.width = W * 2; off.height = H * 2; const o = off.getContext('2d', {willReadFrequently: true})!; o.scale(2, 2); o.lineCap = "round"; o.lineJoin = 'round'; o.strokeStyle = sd; segs.forEach((s) => { const pts: P3[] = []; s.p.forEach((p, i) => { if (i) for (let k = 1; k <= 6; k++) pts.push([0, 1, 2].map((q) => s.p[i - 1][q] + ((p[q] - s.p[i - 1][q]) * k) / 6) as P3); else pts.push(p); }); const q = pts.map(proj).map(cm); o.lineWidth = Math.max(1.6, s.w * q[0][2] * 0.92); o.beginPath(); q.forEach((v, i) => (i ? o.lineTo(v[0], v[1]) : o.moveTo(v[0], v[1]))); o.stroke(); });
  c.globalAlpha = 0.62; c.drawImage(off, 0, 0, W, H); c.globalAlpha = 1; draw3(c, segs, cm, {hi: 0.5});
  // tompok cahaya tingkap dan sapuan
  c.fillStyle = lg(c, 0, 0, W, 0, [[0, al('#ffe9c9', 0.16 * (1 - d))], [0.5, '#ffe9c900'], [1, al('#ffe9c9', 0.16 * d)]]); c.fillRect(0, 0, W, H); for (let i = 0; i < 24; i++) { c.fillStyle = al('#fff1da', 0.3 + 0.2 * wave(t, 2, i * 0.17)); c.beginPath(); c.arc((i * 331) % W, ((i * 197) % H) + 24 * wave(t, 1, i * 0.13), 1.6 + (i % 3), 0, TAU); c.fill(); }
};
export const P0892SpokeSunShadow: React.FC = () => <Cv draw={draw} />;
