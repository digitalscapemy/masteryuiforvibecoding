import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** rangoli serbuk warna mengelilingi 2028: serbuk mengisi kelopak bergilir, pelita berkelip. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const bg = (c: CanvasRenderingContext2D, s: string[], a = 90) => {
  const q = (a * Math.PI) / 180, g = c.createLinearGradient(W / 2 - Math.cos(q) * W / 2, H / 2 - Math.sin(q) * H / 2, W / 2 + Math.cos(q) * W / 2, H / 2 + Math.sin(q) * H / 2);
  s.forEach((k, i) => g.addColorStop(i / (s.length - 1), k)); c.fillStyle = g; c.fillRect(0, 0, W, H);
};
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const Y = yr(0, -76, 92, 152, 40, 2.1, 0.46), L = Y.flat();
const C = ['#e0248a', '#ffb81f', '#12a3a8', '#ff6a2a', '#7a3fc0', '#ffffff'];
const RG1 = [[250, 16, 0, 46], [322, 16, 1, 60], [396, 24, 2, 62], [470, 24, 3, 70]] as const;
const PW = (() => { const r = mulberry32(13), o: {x: number; y: number; c: string; a: number; z: number}[] = []; RG1.forEach(([R1, n, ci, l]) => { for (let i = 0; i < n; i++) for (let q = 0; q < 96; q++) { const u = Math.sqrt(r()), v = r() * TAU, px = Math.cos(v) * u * l * 0.56, py = Math.sin(v) * u * l * 0.66, a = (i / n) * TAU + (ci % 2) * 0.13, X = Math.cos(a) * (R1 - py) - Math.sin(a) * px, Y1 = Math.sin(a) * (R1 - py) + Math.cos(a) * px; o.push({x: X, y: Y1, c: lit(u > 0.86 ? '#ffffff' : u < 0.35 ? C[(ci + 1) % 5] : C[ci], (r() - 0.5) * 0.24), a: a / TAU, z: 2.4 + r() * 2.8}); } }); return o; })();
const DG = (() => { const r = mulberry32(3); return L.flatMap((l) => along(l, 3.2).flatMap((p) => [-1, 0, 1].map((k) => { const o = k * 9 + (r() - 0.5) * 9; return [p[0] - Math.sin(p[2]) * o + (r() - 0.5) * 4, p[1] + Math.cos(p[2]) * o, 2.6 + r() * 2.4, r()]; }))); })();

export const N0868RangoliPowderYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#8c5138'}}>
      <Cv d={(c) => {
bg(c, ['#9a5c40', '#7a4430', '#8a5038'], 40); const g0 = mulberry32(2); for (let i = 0; i < 500; i++) { c.fillStyle = `rgba(${g0() > 0.5 ? '60,24,12' : '220,160,120'},.12)`; c.beginPath(); c.ellipse(g0() * W, g0() * H, 3 + g0() * 14, 2 + g0() * 5, g0() * 6, 0, TAU); c.fill(); }
c.translate(960, 540); const E = (a: number, d: number) => env(t + 0.5, 0.04 + d + 0.16 * a, 0.05, 0.86 + 0.06 * a, 0.06);
c.fillStyle = 'rgba(40,12,6,.25)'; c.beginPath(); c.arc(0, 0, 530, 0, TAU); c.fill(); for (const r of [212, 536]) for (let i = 0; i < 300; i++) { const a = (i / 300) * TAU; c.fillStyle = i % 2 ? '#fff' : '#f4e6da'; c.beginPath(); c.arc(Math.cos(a) * (r + Math.sin(i * 3.3) * 4) * (r < 300 ? 1.52 : 1), Math.sin(a) * (r + Math.cos(i * 2.1) * 4) * (r < 300 ? 0.94 : 1), 3.6, 0, TAU); if (r > 300) c.fill(); }
for (const p of PW) { const d = Math.hypot(p.x, p.y), k = E(md(p.a + 0.25), (d / 520) * 0.18); if (k < 0.02) continue; const sx = Math.abs(p.y) < 120 && Math.abs(p.x) < 290; if (sx) continue; c.fillStyle = p.c; c.globalAlpha = Math.min(1, k * 1.4); c.beginPath(); c.arc(p.x, p.y - (1 - k) * 46, p.z, 0, TAU); c.fill(); } c.globalAlpha = 1;
for (const p of DG) { c.fillStyle = p[3] > 0.5 ? '#ffffff' : '#ffe9c9'; c.beginPath(); c.arc(p[0], p[1], p[2], 0, TAU); c.fill(); }
for (let i = 0; i < 8; i++) { const x = (i < 4 ? -1 : 1) * (i % 2 ? 790 : 680), y = -360 + (i % 4) * 240, f = 1 + 0.1 * wave(t, 5, i * 0.21) + 0.06 * wave(t, 8, i * 0.4); c.save(); c.translate(x, y); rg(c, 0, -20, 190, [[0, `rgba(255,190,80,${0.5 * f})`], [1, 'rgba(255,190,80,0)']]); c.fillStyle = 'rgba(40,12,6,.4)'; c.beginPath(); c.ellipse(6, 24, 66, 24, 0, 0, TAU); c.fill(); c.fillStyle = '#b5532f'; c.beginPath(); c.moveTo(-62, 0); c.quadraticCurveTo(0, 62, 62, 0); c.quadraticCurveTo(0, 18, -62, 0); c.fill(); c.fillStyle = '#7a2f18'; c.beginPath(); c.ellipse(0, 0, 62, 17, 0, 0, TAU); c.fill(); c.fillStyle = '#e8a53a'; c.beginPath(); c.ellipse(0, 1, 50, 11, 0, 0, TAU); c.fill(); for (let q = 0; q < 7; q++) { c.fillStyle = C[q % 5]; c.beginPath(); c.arc(-42 + q * 14, 17 + Math.sin((q / 6) * Math.PI) * 12, 4, 0, TAU); c.fill(); } c.scale(1, f); c.fillStyle = '#ff9a1f'; c.beginPath(); c.moveTo(0, 4); c.bezierCurveTo(-26, -14, -12, -44, 0, -74); c.bezierCurveTo(12, -44, 26, -14, 0, 4); c.fill(); c.fillStyle = '#fff3c0'; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(-12, -10, -6, -26, 0, -42); c.bezierCurveTo(6, -26, 12, -10, 0, 0); c.fill(); c.restore(); }
      }} />
    </AbsoluteFill>
  );
};
