import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W} from '../lib';

/** 2028 dikikis dari papan hitam: pengikis mendedah pelangi. */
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
const L = yr(960, 330, 240, 400, 120, 2.1, 0.45);
const CC = ['#ff3b5c', '#ff8a1f', '#ffd91f', '#3edc6a', '#25b8ff', '#7a5bff', '#ff4fd0'];
const DEC = (() => { const o: Pt[][] = []; const st = (x: number, y: number, r: number) => rep(11, (i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, q = i % 2 ? r * 0.42 : r; return [x + Math.cos(a) * q, y + Math.sin(a) * q] as Pt; }); [[200, 190, 46], [480, 150, 26], [1720, 200, 50], [1440, 150, 24], [170, 900, 30], [1750, 880, 34]].forEach((s) => o.push(st(s[0], s[1], s[2]))); [0, 1].forEach((k) => o.push(rep(120, (i) => [280 + i * 11.5, 880 + k * 44 + Math.sin(i * 0.42 + k) * 16] as Pt))); [[960, 170], [700, 200], [1220, 200]].forEach(([x, y]) => rep(8, (i) => { const a = i * 0.785; o.push([[x + Math.cos(a) * 18, y + Math.sin(a) * 18], [x + Math.cos(a) * 56, y + Math.sin(a) * 56]]); })); return o; })();
const Q = [...L.map((g) => g.flat()), ...DEC], TT = Q.map(len), SUM = TT.reduce((a, b) => a + b, 0);

export const N0934ScratchRainbow: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#14141a'}}>
      <Cv d={(c) => {
c.fillStyle = '#15151b'; c.fillRect(0, 0, W, H); for (let i = 0; i < 90; i++) { c.fillStyle = 'rgba(255,255,255,.018)'; c.fillRect(0, i * 12, W, 5); }
const g = c.createLinearGradient(160, 200, 1760, 900); CC.forEach((k, i) => g.addColorStop(i / 6, k)); const al = 1 - ss(0.9, 0.99, md(t + 0.5));
let rem = (md(t + 0.5) < 0.9 ? ss(0.02, 0.46, md(t + 0.5)) : 1) * SUM, tip: number[] | null = null; c.globalAlpha = al;
Q.forEach((l, j) => { if (rem <= 0) return; const big = j < 4, n = Math.min(rem, TT[j]), P = along(l, 4), m = Math.floor((n / TT[j]) * P.length); rem -= TT[j]; if (m < 1) return; if (rem < 0) tip = P[Math.min(m, P.length - 1)];
  for (const [o, w] of big ? [[-20, 9], [-8, 11], [5, 10], [18, 9]] : [[0, 7]]) { c.strokeStyle = g; c.lineWidth = w; c.lineJoin = 'round'; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < m; i++) { const p = P[i], e = o + Math.sin(i * 0.9 + o) * 1.2; const x = p[0] - Math.sin(p[2]) * e, y = p[1] + Math.cos(p[2]) * e; if (i) c.lineTo(x, y); else c.moveTo(x, y); } c.stroke(); } });
c.globalAlpha = 1; const r = mulberry32(8); for (let i = 0; i < 70; i++) { const s = [r(), r(), r(), r()]; c.globalAlpha = al * ss(0.05, 0.4, md(t + 0.5)) * 0.8; c.strokeStyle = '#3a3a46'; c.lineWidth = 3; c.beginPath(); c.arc(s[0] * W, 760 + s[1] * 260, 4 + s[2] * 6, s[3] * 6, s[3] * 6 + 3); c.stroke(); } c.globalAlpha = 1;
if (tip) { const [x, y] = tip as number[]; c.translate(x, y); c.rotate(0.62); c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.roundRect(-4, -18, 440, 40, 14); c.fill(); const w = c.createLinearGradient(0, -18, 0, 18); w.addColorStop(0, '#f3cf95'); w.addColorStop(1, '#b98544'); c.fillStyle = w; c.beginPath(); c.moveTo(0, 0); c.lineTo(50, -17); c.lineTo(430, -17); c.quadraticCurveTo(446, 0, 430, 17); c.lineTo(50, 17); c.closePath(); c.fill(); }
      }} />
    </AbsoluteFill>
  );
};
