import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** 2028 dalam langit sapuan berpusar: sapuan mengalir keliling digit. */
type Pt = [number, number];
/** Rangka digit dalam kotak w x h (asal kiri atas). n = kepetakan, top = bahagian atas angka 8. */
const dig = (d: string, w: number, h: number, n = 2, top = 0.46): Pt[][] => {
  const se = (cx: number, cy: number, a: number, b: number, k: number, a0: number, a1: number): Pt[] => Array.from({length: k + 1}, (_, i) => {
    const q = a0 + ((a1 - a0) * i) / k, c = Math.cos(q), s = Math.sin(q);
    return [cx + a * Math.sign(c) * Math.abs(c) ** (2 / n), cy + b * Math.sign(s) * Math.abs(s) ** (2 / n)] as Pt;
  });
  const P = Math.PI;
  const sb = (l: Pt[]): Pt[] => [...l, l[1], l[2]];
  if (d === '0') return [sb(se(w / 2, h / 2, w / 2, h / 2, 64, -P / 2, 1.5 * P))];
  if (d === '8') { const a = (h * top) / 2, b = (h - 2 * a) / 2; return [sb(se(w / 2, a, w * 0.43, a, 44, P / 2, 2.5 * P)), sb(se(w / 2, 2 * a + b, w / 2, b, 52, -P / 2, 1.5 * P))]; }
  const b = Math.min(w / 2, h * 0.3), arc = se(w / 2, b, w / 2, b, 34, -P * 0.97, P * (n > 3 ? 0.1 : 0.17)), e = arc[arc.length - 1];
  const di: Pt[] = Array.from({length: 14}, (_, i) => { const q = (i + 1) / 14, m = 1 - q; return [m * m * e[0] + 2 * m * q * (e[0] - w * 0.1) + q * q * 0, m * m * e[1] + 2 * m * q * (e[1] + h * 0.16) + q * q * h] as Pt; });
  return [[...arc, ...di, ...Array.from({length: 8}, (_, i) => [((i + 1) / 8) * w, h] as Pt)]];
};
/** 2028 berpusat di x, atas di y: satu senarai garis setiap digit. */
const yr = (x: number, y: number, w: number, h: number, gap: number, n = 2, top = 0.46): Pt[][][] =>
  ['2', '0', '2', '8'].map((d, i) => dig(d, w, h, n, top).map((l) => l.map((p) => [p[0] + x - (4 * w + 3 * gap) / 2 + i * (w + gap), p[1] + y] as Pt)));
/** Titik sama jarak sepanjang garis: [x, y, sudut]. */
const along = (l: Pt[], step: number, off = 0): [number, number, number][] => {
  const o: [number, number, number][] = []; let need = off;
  for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], [bx, by] = l[i], L = Math.hypot(bx - ax, by - ay), a = Math.atan2(by - ay, bx - ax);
    while (need <= L) { o.push([ax + ((bx - ax) * need) / (L || 1), ay + ((by - ay) * need) / (L || 1), a]); need += step; }
    need -= L;
  }
  return o;
};
const len = (l: Pt[]) => l.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - l[i - 1][0], p[1] - l[i - 1][1]) : 0), 0);
/** Jarak ke garis terdekat. */
const near = (ls: Pt[][], x: number, y: number) => {
  let m = 1e9;
  for (const l of ls) for (let i = 1; i < l.length; i++) {
    const [ax, ay] = l[i - 1], dx = l[i][0] - ax, dy = l[i][1] - ay, k = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1)));
    const q = (x - ax - k * dx) ** 2 + (y - ay - k * dy) ** 2; if (q < m) m = q;
  }
  return Math.sqrt(m);
};
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const tr = (c: CanvasRenderingContext2D, ls: Pt[][], w: number, k: string | CanvasGradient, cap: CanvasLineCap = 'round', dx = 0, dy = 0) => {
  c.lineWidth = w; c.strokeStyle = k; c.lineCap = cap; c.lineJoin = cap === 'round' ? 'round' : 'miter'; c.beginPath();
  for (const l of ls) l.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)));
  c.stroke();
};
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const L = yr(960, 330, 230, 380, 110, 2.1, 0.45).flat();
const SW = [[380, 210, 150], [1180, 190, 120], [1620, 330, 170], [760, 120, 90], [1480, 110, 70], [180, 430, 100]];
const S = rnd(29, 1500, 6).map((s) => { const x = s[0] * 2000 - 40, y = s[1] * 830 - 20; let a = 0.25 * Math.sin(x / 260) + 0.12, bst = 1e9, hit = -1; SW.forEach((w, i) => { const d = Math.hypot(x - w[0], y - w[1]); if (d < w[2] * 1.5 && d < bst) { bst = d; hit = i; } }); const n = near(L, x, y); if (n < 130 && n > 3) { const gx = near(L, x + 6, y) - near(L, x - 6, y), gy = near(L, x, y + 6) - near(L, x, y - 6); return {x, y, a: Math.atan2(gx, -gy), n, hit: -2, d: n, s}; } if (hit >= 0) a = Math.atan2(y - SW[hit][1], x - SW[hit][0]); return {x, y, a, n, hit, d: bst, s}; });
const B = ['#1d4a9a', '#2f6cc0', '#143478', '#5b97d6', '#0e2557', '#86b8e4', '#3f7fcb'];

export const N0947SwirlNightYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#15306b'}}>
      <Cv d={(c) => {
bg(c, ['#122a60', '#1f4f9c', '#3f78b8', '#1a3a70']); c.lineCap = 'round';
for (const e of S) {
  let x = e.x, y = e.y, a = e.a; const ph = md(t * 2 + e.s[2]), fade = Math.sin(Math.PI * ph), l = 26 + e.s[3] * 26; if (e.n < 34) continue;
  if (e.hit >= 0) { const w = SW[e.hit], q = a + ph * 0.9; x = w[0] + Math.cos(q) * e.d; y = w[1] + Math.sin(q) * e.d; a = q + Math.PI / 2; } else { x += Math.cos(a) * (ph - 0.5) * 80; y += Math.sin(a) * (ph - 0.5) * 80; }
  const k = e.hit >= 0 && e.d < SW[e.hit][2] * 0.75 ? ['#ffd84a', '#fff2a8', '#f2a92c'][Math.floor(e.s[4] * 3)] : e.hit === -2 && e.s[4] > 0.55 ? '#a9d0ee' : B[Math.floor(e.s[4] * 7)];
  c.globalAlpha = fade * 0.95; c.strokeStyle = k; c.lineWidth = 7 + e.s[5] * 6; c.beginPath(); c.moveTo(x - Math.cos(a) * l, y - Math.sin(a) * l); c.quadraticCurveTo(x, y - 4, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
}
c.globalAlpha = 1; for (const w of SW) for (let i = 4; i > 0; i--) { c.fillStyle = ['#fffbe0', '#ffe680', '#ffc93c', '#f2a02c'][i - 1]; c.globalAlpha = 0.9; c.beginPath(); c.arc(w[0], w[1], w[2] * 0.11 * i * (1 + 0.05 * wave(t, 2, i * 0.2)), 0, TAU); c.fill(); } c.globalAlpha = 1;
L.forEach((l, j) => { tr(c, [l], 72, '#0e2048'); const n = Math.round(len(l) / 15), of = md(t * 4, 2), P = along(l, len(l) / n, (len(l) / n) * md(of)); for (const [o, k0, k1] of [[-20, '#ffe27a', '#ffc93c'], [2, '#ffb52e', '#f28c28'], [21, '#fff3b8', '#ffd24a']] as const) P.forEach((p, i) => { c.strokeStyle = (i - Math.floor(of) + j + o + 40) % 2 ? k0 : k1; c.lineWidth = 15; const x = p[0] - Math.sin(p[2]) * o, y = p[1] + Math.cos(p[2]) * o; c.beginPath(); c.moveTo(x - Math.cos(p[2]) * 13, y - Math.sin(p[2]) * 13); c.lineTo(x + Math.cos(p[2]) * 13, y + Math.sin(p[2]) * 13); c.stroke(); }); });
const hl = (y: number, h: number, k: string[], s: number) => { for (let i = 0; i < 150; i++) { const x = i * 13 - 20, yy = y + h * Math.sin(x / 260 + s) + (i % 5) * 4; c.strokeStyle = k[i % k.length]; c.lineWidth = 17; c.beginPath(); c.moveTo(x, yy); c.quadraticCurveTo(x + 14, yy + 70, x - 8, yy + 190); c.stroke(); } }; hl(880, 34, ['#1c4f6b', '#2a6b7c', '#163f5c'], 0.4); hl(950, 24, ['#1f5a44', '#2f7a50', '#16462f', '#3f8f5a'], 2);
for (let i = 0; i < 13; i++) { const x = 900 + i * 76, y = 930 + (i % 3) * 22, w = 54; c.fillStyle = ['#2b3f70', '#3a5288', '#24345e'][i % 3]; c.fillRect(x, y - 40, w, 56); c.fillStyle = ['#8a3f34', '#6b3a5a', '#4a4f8a'][i % 3]; c.beginPath(); c.moveTo(x - 8, y - 38); c.lineTo(x + w / 2, y - 76); c.lineTo(x + w + 8, y - 38); c.fill(); c.fillStyle = `rgba(255,214,90,${0.75 + 0.25 * wave(t, 2, i * 0.17)})`; c.fillRect(x + 12, y - 22, 12, 15); c.fillRect(x + 32, y - 22, 12, 15); }
c.fillStyle = '#2b3f70'; c.fillRect(1290, 820, 40, 110); c.beginPath(); c.moveTo(1284, 822); c.lineTo(1310, 700); c.lineTo(1336, 822); c.fill();
for (let i = 0; i < 46; i++) { const u = i / 46, s = Math.sin(TAU * (t + u * 0.6)) * 9 * u, x = 140 + Math.sin(i * 2.4) * 64 * (1 - u) * (0.5 + 0.5 * Math.sin(i)) + s, y = 1080 - u * 560; c.strokeStyle = ['#0c1f2b', '#14342f', '#1c4a3a'][i % 3]; c.lineWidth = 22 * (1 - u * 0.5); c.beginPath(); c.moveTo(x - 10, y + 90); c.quadraticCurveTo(x + 20 + s, y + 40, x + s * 1.4, y - 30); c.stroke(); }
      }} />
    </AbsoluteFill>
  );
};
