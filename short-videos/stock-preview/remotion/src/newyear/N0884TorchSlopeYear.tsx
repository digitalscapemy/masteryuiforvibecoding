import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** obor ski menulis 2028 di lereng: titik obor turun berkelok. */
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
const Cv: React.FC<{d: (c: CanvasRenderingContext2D) => void}> = ({d}) => {
  const r = React.useRef<HTMLCanvasElement>(null);
  React.useLayoutEffect(() => {
    const c = r.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.save(); d(c); c.restore();
  });
  return <canvas ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const Y = yr(1210, 640, 120, 200, 62, 2.1).map((g) => g.map((l) => l.map(([x, y]) => [x + (y - 640) * -0.2, y + (x - 1210) * 0.1] as Pt)));
const PT = Y.flatMap((g, j) => g.flatMap((l) => along(l, 13).map((p, i) => ({x: p[0], y: p[1], k: j * 0.06 + i * 0.0032}))));
const RUN = rep(5, (r) => rep(61, (i) => { const u = i / 60; return [1225 + r * 14 + Math.sin(u * 15 + r * 0.5) * (30 + u * 90) - u * 30, 210 + u * 350] as Pt; }));
const TR = rnd(71, 190, 4);

export const N0884TorchSlopeYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#060d20'}}>
      <Cv d={(c) => {
bg(c, ['#040918', '#0b1838', '#142a52']); for (const s of TR) { c.fillStyle = `rgba(255,255,255,${0.25 + 0.55 * (0.5 + 0.5 * Math.sin(TAU * (t * 2 + s[2])))})`; c.beginPath(); c.arc(s[0] * W, s[1] * 420, 0.8 + s[3] * 1.5, 0, TAU); c.fill(); }
c.fillStyle = '#0e1c3a'; c.beginPath(); c.moveTo(0, 620); [[140, 460], [260, 540], [420, 330], [540, 440], [660, 380], [820, 560], [1920, 480], [1920, 1080], [0, 1080]].forEach((p) => c.lineTo(p[0], p[1])); c.fill();
const g = c.createLinearGradient(700, 100, 1300, 1080); g.addColorStop(0, '#9fb8dc'); g.addColorStop(0.35, '#4d6a9c'); g.addColorStop(1, '#22365f'); c.fillStyle = g; c.beginPath(); c.moveTo(330, 1080); [[620, 760], [820, 560], [960, 420], [1080, 300], [1180, 150], [1250, 210], [1330, 170], [1450, 330], [1620, 430], [1760, 560], [1920, 620], [1920, 1080]].forEach((p) => c.lineTo(p[0], p[1])); c.fill();
c.fillStyle = '#16264a'; for (const q of [[[1180, 150], [1160, 250], [1220, 330], [1190, 430], [1110, 380], [1080, 300]], [[1330, 170], [1350, 270], [1310, 330], [1400, 420], [1450, 330]], [[1620, 430], [1590, 540], [1680, 600], [1760, 560]]]) { c.beginPath(); q.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.fill(); }
for (let i = 0; i < 120; i++) { const s = TR[i], e = i % 2, x = e ? 1560 + s[0] * 400 : 300 + s[0] * 330, y = e ? 700 + s[1] * 360 : 830 + s[1] * 240 - (x - 300) * 0.35, h = 30 + s[2] * 46; c.fillStyle = '#0a1730'; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + h * 0.3, y); c.lineTo(x - h * 0.3, y); c.fill(); c.fillStyle = 'rgba(210,225,250,.35)'; c.beginPath(); c.moveTo(x, y - h); c.lineTo(x + h * 0.08, y - h * 0.5); c.lineTo(x - h * 0.16, y - h * 0.4); c.fill(); }
c.globalCompositeOperation = 'lighter'; const u = md(t + 0.55), fade = 1 - ss(0.9, 0.99, u);
for (const r of RUN) { c.strokeStyle = `rgba(255,120,40,${0.13 * fade})`; c.lineWidth = 9; c.beginPath(); const n = Math.floor(60 * ss(0, 0.5, u)); r.slice(0, n + 1).forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (n > 1) c.stroke(); }
RUN.forEach((r, j) => { for (let q = 0; q < 16; q++) { const v = md(t * 2 - q * 0.022 + j * 0.13) * 60, i = Math.floor(v), p = r[i], n = r[Math.min(60, i + 1)], f = v - i, x = p[0] + (n[0] - p[0]) * f, y = p[1] + (n[1] - p[1]) * f, s = 0.6 + (y - 210) / 700, e = Math.sin((Math.PI * v) / 60); rg(c, x, y, 30 * s, [[0, `rgba(255,226,150,${0.95 * e})`], [0.2, `rgba(255,140,40,${0.7 * e})`], [1, 'rgba(255,90,10,0)']]); } });
for (const p of PT) { const a = ss(0.06 + p.k * 1.6, 0.1 + p.k * 1.6, u) * fade * (0.78 + 0.22 * Math.sin(TAU * (t * 6 + p.x * 0.07 + p.y * 0.03))); if (a < 0.02) continue; rg(c, p.x, p.y, 30, [[0, `rgba(255,236,170,${a})`], [0.18, `rgba(255,160,50,${0.85 * a})`], [0.5, `rgba(255,90,20,${0.25 * a})`], [1, 'rgba(255,80,10,0)']]); }
for (let i = 0; i < 17; i++) { const x = 90 + ((i * 97) % 560), y = 960 + ((i * 41) % 80); c.globalCompositeOperation = 'source-over'; c.fillStyle = '#0b1428'; c.fillRect(x, y, 54, 34); c.fillStyle = '#b9cbe6'; c.beginPath(); c.moveTo(x - 10, y); c.lineTo(x + 27, y - 30); c.lineTo(x + 64, y); c.fill(); c.fillStyle = '#ffcf6a'; c.fillRect(x + 10, y + 10, 11, 13); c.fillRect(x + 33, y + 10, 11, 13); c.globalCompositeOperation = 'lighter'; rg(c, x + 27, y + 16, 60, [[0, 'rgba(255,190,90,.3)'], [1, 'rgba(255,190,90,0)']]); }
c.globalCompositeOperation = 'source-over';
      }} />
    </AbsoluteFill>
  );
};
