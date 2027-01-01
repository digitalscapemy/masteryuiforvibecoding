import React from 'react';
import {mulberry32, TAU, useT} from '../lib';
import {along, Cv, fr, mix, row} from './N0401Kit';

/** Mozek lama: jubin disusun ikut lengkung bunga api (kipas) + 2028 emas; gelombang kilau bergerak keluar. ~4000 jubin dalam canvas. */
type T = [number, number, number, number, string, number, number];
const TS: T[] = (() => {
  const r = mulberry32(77), o: T[] = [], occ = new Set<string>(), key = (x: number, y: number) => `${Math.round(x / 15)},${Math.round(y / 15)}`, put = (x: number, y: number, a: number, s: number, c: string, m: number, lock = true) => { if (x < -12 || x > 1932 || y < -12 || y > 1092) return; if (lock) for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) if (Math.hypot(i, j) < 1.2 * (s / 20)) occ.add(key(x + i * 15, y + j * 15)); o.push([x, y, a + (r() - 0.5) * 0.14, s * (0.9 + r() * 0.14), c, r(), m]); };
  row('R', '2028', 1290, 420, 170, 290, 92).forEach((g) => { const n = g.c === '8' || g.c === '0' ? 46 : 42, p = along(g.d, n * 2); for (let i = 0; i < n * 2; i += 2) { const q = p[Math.min(n * 2 - 1, i + 1)], z = p[Math.max(0, i - 1)], a = Math.atan2(q[1] - z[1], q[0] - z[0]); for (const k of [-1, 0, 1]) put(p[i][0] - k * 19 * Math.sin(a), p[i][1] + k * 19 * Math.cos(a), a, 19, ['#f6c33a', '#ffdf7a', '#d99a1e'][k + 1], 2); } });
  for (const [cx, cy, R, cs] of [[410, 500, 345, ['#e0503a', '#f6c33a', '#fff0cc']], [1690, 170, 150, ['#8a4ab0', '#f2a0c0', '#fff0cc']], [960, 960, 130, ['#3a9ad0', '#bfe8f0', '#f6c33a']]] as [number, number, number, string[]][]) { const N = R > 300 ? 28 : 16; put(cx, cy, 0, 26, '#fff0cc', 1); for (let i = 0; i < N; i++) { const a = (i * TAU) / N, L = R * (i % 2 ? 1 : 0.7); for (let d = R > 300 ? 62 : 30; d < L; d += 21) { const X = cx + d * Math.cos(a), Yy = cy + d * Math.sin(a); if (occ.has(key(X, Yy))) continue; put(X, Yy, a, d > L - 24 ? 23 : 17, cs[d > L - 24 ? 2 : i % 2], 1); } } }
  const B0 = [[410, 500], [1690, 170], [960, 960]]; for (let cy = 0; cy < 1100; cy += 20) for (let cx = -6; cx < 1930; cx += 20) { let b = B0[0], m = 1e9; for (const q of B0) { const d = Math.hypot(q[0] - cx, q[1] - cy); if (d < m) { m = d; b = q; } } if (occ.has(key(cx, cy))) continue; const q = Math.atan2(cy - b[1], cx - b[0]); put(cx, cy, Math.round((q * 2) / Math.PI) * (Math.PI / 2) + Math.sin(q * 4) * 0.2, 18, ['#1f8a8a', '#187078', '#2aa09a', '#145a68', '#23808e'][Math.floor(r() * 5)], 0, false); }
  return o;
})();
export const N0520TesseraeBurst: React.FC = () => {
  const t = fr(useT());
  return <Cv draw={(c) => {
    c.fillStyle = '#d8ccb4'; c.fillRect(0, 0, 1920, 1080);
    for (const [x, y, a, s, col, r, m] of TS) { const d = Math.hypot(x - 410, y - 500) / 1500, w = Math.max(0, Math.cos(TAU * (d * 1.5 - 2 * t))) ** 10, tw = Math.max(0, Math.sin(TAU * (3 * t + r * 7))) ** 22, k = Math.min(0.85, w * (m ? 0.6 : 0.3) + tw * (m ? 0.6 : 0.35)), h = s / 2; c.save(); c.translate(x, y); c.rotate(a + 0.03 * Math.sin(TAU * (t + r))); c.fillStyle = 'rgba(70,55,40,.45)'; c.fillRect(-h + 1.8, -h + 2.2, s, s); c.fillStyle = mix(mix(col, r > 0.5 ? '#ffffff' : '#1a1210', Math.abs(r - 0.5) * 0.28), '#ffffff', k); c.beginPath(); c.moveTo(-h + r * 2, -h); c.lineTo(h, -h + (1 - r) * 2.4); c.lineTo(h - r * 1.8, h); c.lineTo(-h, h - r * 2.2); c.fill(); c.fillStyle = `rgba(255,255,255,${0.16 + 0.5 * k})`; c.fillRect(-h + 2, -h + 2, s - 6, 2.6); c.restore(); }
    const v = c.createRadialGradient(960, 540, 500, 960, 540, 1200); v.addColorStop(0, 'rgba(20,10,5,0)'); v.addColorStop(1, 'rgba(20,10,5,.35)'); c.fillStyle = v; c.fillRect(0, 0, 1920, 1080);
  }} />;
};
