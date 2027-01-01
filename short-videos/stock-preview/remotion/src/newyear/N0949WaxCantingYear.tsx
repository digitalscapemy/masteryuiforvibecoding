import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** canting melukis 2028 batik: lilin mengalir, warna meresap. */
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
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const rg = (c: CanvasRenderingContext2D, x: number, y: number, r: number, s: [number, string][]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((e) => g.addColorStop(e[0], e[1])); c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2); };
const Y = yr(960, 330, 230, 400, 130, 2, 0.45), Q = Y.map((g) => g.flat()), TT = Q.map(len), SUM = TT.reduce((a, b) => a + b, 0);
const KW = rep(12 * 7, (i) => [(i % 12) * 170 + (Math.floor(i / 12) % 2) * 85, Math.floor(i / 12) * 170 + 30]);

export const N0949WaxCantingYear: React.FC = () => {
  const t = useT();
const u = md(t + 0.76), p = ss(0.02, 0.46, u), dye = ss(0.5, 0.64, u) * (1 - ss(0.9, 0.99, u)), al = 1 - ss(0.92, 0.995, u);
  return (
    <AbsoluteFill style={{background: '#e9d3a6'}}>
      <Cv d={(c) => {
c.fillStyle = mix('#ecd9b0', '#1f3a6b', dye * 0.96); c.fillRect(0, 0, W, H);
for (let i = 0; i < 180; i++) { c.fillStyle = 'rgba(90,60,20,.05)'; c.fillRect(i * 11, 0, 3, H); if (i < 99) c.fillRect(0, i * 11, W, 3); }
if (dye > 0) for (let i = 0; i < 16; i++) rg(c, (i * 487) % W, (i * 331) % H, 300, [[0, `rgba(12,28,70,${0.3 * dye})`], [1, 'rgba(12,28,70,0)']]);
const wx = mix('#c98a2e', '#f3e3bf', dye); c.strokeStyle = wx; c.fillStyle = wx; c.lineCap = 'round'; c.globalAlpha = 0.9;
for (const [x, y] of KW) { if (near(Y.flat(), x, y) < 130) continue; c.save(); c.translate(x, y); c.rotate(Math.PI / 4); for (let q = 0; q < 4; q++) { c.rotate(Math.PI / 2); c.lineWidth = 4; c.beginPath(); c.ellipse(0, -38, 17, 32, 0, 0, TAU); c.stroke(); c.beginPath(); c.arc(0, -42, 4.5, 0, TAU); c.fill(); c.beginPath(); c.arc(0, -26, 3, 0, TAU); c.fill(); } c.beginPath(); c.arc(0, 0, 5, 0, TAU); c.fill(); c.restore(); }
let rem = p * SUM, tip: number[] | null = null; c.globalAlpha = al;
Q.forEach((l, j) => { const n = Math.max(0, Math.min(rem, TT[j])); rem -= TT[j]; if (n <= 0) return; const P = along(l, 5), m = Math.floor((n / TT[j]) * P.length); if (rem < 0) tip = P[Math.min(m, P.length - 1)];
  const path = (o: number, w: number, k: string) => { c.strokeStyle = k; c.lineWidth = w; c.lineJoin = 'round'; c.beginPath(); for (let i = 0; i < m; i++) { const q = P[i], x = q[0] - Math.sin(q[2]) * o, y = q[1] + Math.cos(q[2]) * o; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); };
  path(0, 84, mix('#ecd9b0', '#8a3f1c', dye)); path(-38, 9, wx); path(38, 9, wx); c.fillStyle = wx; for (let i = 6; i < m; i += 9) { const q = P[i]; c.beginPath(); c.arc(q[0], q[1], 8, 0, TAU); c.fill(); for (const o of [-19, 19]) { c.beginPath(); c.arc(q[0] - Math.sin(q[2]) * o, q[1] + Math.cos(q[2]) * o, 3.6, 0, TAU); c.fill(); } } });
c.globalAlpha = 1;
if (tip && p < 1) { const [x, y] = tip as number[], a = ss(0.02, 0.05, u) * (1 - ss(0.44, 0.47, u)); c.globalAlpha = a; rg(c, x, y, 60, [[0, 'rgba(255,190,80,.8)'], [1, 'rgba(255,190,80,0)']]); c.translate(x, y); c.rotate(-0.72 + 0.05 * wave(t, 10)); c.fillStyle = 'rgba(40,20,5,.25)'; c.beginPath(); c.roundRect(40, 10, 460, 34, 16); c.fill(); c.fillStyle = '#c9803a'; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(26, -34, 58, -24); c.lineTo(66, -10); c.quadraticCurveTo(34, -14, 6, 4); c.fill(); const g = c.createLinearGradient(0, -36, 0, 26); g.addColorStop(0, '#f2c27a'); g.addColorStop(0.5, '#b96a2c'); g.addColorStop(1, '#6e3714'); c.fillStyle = g; c.beginPath(); c.ellipse(92, -8, 46, 34, 0, 0, TAU); c.fill(); const w = c.createLinearGradient(0, -20, 0, 16); w.addColorStop(0, '#d9a766'); w.addColorStop(1, '#8a5527'); c.fillStyle = w; c.beginPath(); c.roundRect(126, -22, 360, 30, 14); c.fill(); c.globalAlpha = 1; }
      }} />
    </AbsoluteFill>
  );
};
