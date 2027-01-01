import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** balak terapung membentuk 2028 di sungai: balak terumbang-ambing, arus mengalir. */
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
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };
const Y = yr(960, 120, 300, 560, 90, 3).flat(), GR = rnd(44, 70, 4);
const LG2 = Y.flatMap((l, n) => { const a = along(l, 74), o: number[][] = []; for (let i = 0; i < a.length; i++) { const p = a[i], q = a[Math.min(i + 1, a.length - 1)], b = a[Math.max(i - 1, 0)]; o.push([p[0], p[1], Math.atan2(q[1] - b[1], q[0] - b[0]), n]); } return o; });

export const N0832RaftLogsYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#2f7f86'}}>
      <Cv d={(c) => {
const g0 = c.createLinearGradient(0, 0, W, H); g0.addColorStop(0, '#3a9a94'); g0.addColorStop(0.5, '#2b7c88'); g0.addColorStop(1, '#1f5f74'); c.fillStyle = g0; c.fillRect(0, 0, W, H);
for (let i = 0; i < 34; i++) { c.beginPath(); for (let q = 0; q <= 48; q++) { const x = q * 40, y = -20 + i * 34 + 15 * Math.sin(TAU * (q / 16 - t * 2 + i * 0.13)) + 9 * Math.sin(TAU * (q / 24 - t + i * 0.31)); q ? c.lineTo(x, y) : c.moveTo(x, y); } c.strokeStyle = i % 3 ? 'rgba(160,230,220,.17)' : 'rgba(14,60,80,.3)'; c.lineWidth = 5 + (i % 4) * 3; c.stroke(); }
for (const s of GR) { const x = md(s[0] + t * (1 + (s[2] > 0.5 ? 1 : 0))) * 2200 - 140, y = s[1] * H; c.fillStyle = `rgba(230,255,248,${0.14 + s[3] * 0.3})`; c.beginPath(); c.ellipse(x, y, 26 + s[2] * 60, 2.5 + s[3] * 2.5, 0, 0, TAU); c.fill(); }
LG2.forEach((l, i) => { const f = 5 * wave(t, 2, l[0] / 900 + l[1] / 1400), x = l[0] + f, y = l[1] + 5 * wave(t, 2, l[0] / 700 + 0.3), a = l[2] + Math.PI / 2 + 0.05 * wave(t, 1, i * 0.17), len2 = 62 + ((i * 29) % 15), r = 30;
c.save(); c.translate(x, y); c.rotate(a); c.fillStyle = 'rgba(8,40,56,.42)'; c.beginPath(); c.roundRect(-len2 + 12, -r + 15, len2 * 2, r * 2, r); c.fill(); c.strokeStyle = `rgba(225,255,248,${0.35 + 0.25 * wave(t, 2, i * 0.11)})`; c.lineWidth = 5; c.beginPath(); c.roundRect(-len2 - 7, -r - 7, len2 * 2 + 14, r * 2 + 14, r); c.stroke();
const g = c.createLinearGradient(0, -r, 0, r); g.addColorStop(0, '#8a5730'); g.addColorStop(0.35, i % 2 ? '#d9a266' : '#c98d52'); g.addColorStop(1, '#6a3f20'); c.fillStyle = g; c.beginPath(); c.roundRect(-len2, -r, len2 * 2, r * 2, 13); c.fill(); c.strokeStyle = 'rgba(74,40,18,.5)'; c.lineWidth = 2.5; for (let q = 0; q < 4; q++) { c.beginPath(); c.moveTo(-len2 + 22, -r + 13 + q * 13); c.bezierCurveTo(-20, -r + 7 + q * 14, 20, -r + 20 + q * 12, len2 - 22, -r + 13 + q * 13); c.stroke(); } for (const e of [-1, 1]) { c.fillStyle = '#f2cf9a'; c.beginPath(); c.ellipse(e * (len2 - 5), 0, 13, r - 2, 0, 0, TAU); c.fill(); c.strokeStyle = '#b57f48'; c.lineWidth = 2.5; for (const k of [0.66, 0.34]) { c.beginPath(); c.ellipse(e * (len2 - 5), 0, 13 * k, r * k, 0, 0, TAU); c.stroke(); } } c.restore(); });
for (const l of Y) for (const sd of [-34, 34]) { const a = along(l, 24).map((p, i, A) => { const q = A[Math.min(i + 1, A.length - 1)], b = A[Math.max(i - 1, 0)], an = Math.atan2(q[1] - b[1], q[0] - b[0]) + Math.PI / 2; return [p[0] + Math.cos(an) * sd + 5 * wave(t, 2, p[0] / 900 + p[1] / 1400), p[1] + Math.sin(an) * sd + 5 * wave(t, 2, p[0] / 700 + 0.3)]; }); for (const [w, k] of [[13, '#7a5a34'], [9, '#f2dfb4']] as const) { c.strokeStyle = k; c.lineWidth = w; c.lineJoin = 'round'; c.setLineDash(k === '#f2dfb4' ? [13, 5] : []); c.beginPath(); a.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke(); } c.setLineDash([]); }
for (let i = 0; i < 26; i++) { const top = i % 2, x = (i * 157) % 1960 - 20, y = top ? -14 : H + 14; for (let q = 0; q < 7; q++) { c.save(); c.translate(x, y); c.rotate((top ? Math.PI : 0) + (-0.9 + q * 0.3) + 0.06 * wave(t, 2, i * 0.13)); c.fillStyle = ['#5f9a4a', '#7fb55a', '#3f7a3c'][(i + q) % 3]; c.beginPath(); c.moveTo(-9, 0); c.quadraticCurveTo(-13, -50, 0, -74 - ((i * 17) % 40)); c.quadraticCurveTo(13, -50, 9, 0); c.fill(); c.restore(); } }
for (let i = 0; i < 9; i++) { const k = md(i / 9 + t), x = k * 2100 - 90, y = [170, 880, 540, 960, 120, 760, 90, 990, 930][i] + 26 * wave(t, 1, i * 0.2); c.save(); c.translate(x, y); c.rotate(TAU * k + i); c.fillStyle = 'rgba(8,40,56,.35)'; c.beginPath(); c.ellipse(7, 9, 24, 11, 0, 0, TAU); c.fill(); c.fillStyle = ['#f2b04a', '#e8703f', '#d9d05a'][i % 3]; c.beginPath(); c.moveTo(-26, 0); c.quadraticCurveTo(0, -20, 26, 0); c.quadraticCurveTo(0, 20, -26, 0); c.fill(); c.restore(); }
      }} />
    </AbsoluteFill>
  );
};
