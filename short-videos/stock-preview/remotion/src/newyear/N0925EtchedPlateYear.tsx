import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** plat kuprum etsa 2028: garis silang muncul, kilau bergerak. */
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
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
/** 0 -> 1 pada a..a+u, tahan, 1 -> 0 pada b..b+v (fasa loop). */
const env = (t: number, a: number, u: number, b: number, v: number) => { const q = ((t % 1) + 1) % 1; return ss(a, a + u, q) * (1 - ss(b, b + v, q)); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const sph = (c: CanvasRenderingContext2D, x: number, y: number, r: number, k: string, lx = -0.35, ly = -0.4) => {
  const g = c.createRadialGradient(x + lx * r, y + ly * r, r * 0.05, x, y, r);
  g.addColorStop(0, lit(k, 0.75)); g.addColorStop(0.35, lit(k, 0.12)); g.addColorStop(0.8, lit(k, -0.25)); g.addColorStop(1, lit(k, -0.45));
  c.fillStyle = g; c.beginPath(); c.arc(x, y, r, 0, TAU); c.fill();
};
const tr = (c: CanvasRenderingContext2D, ls: Pt[][], w: number, k: string | CanvasGradient, cap: CanvasLineCap = 'round', dx = 0, dy = 0) => {
  c.lineWidth = w; c.strokeStyle = k; c.lineCap = cap; c.lineJoin = cap === 'round' ? 'round' : 'miter'; c.beginPath();
  for (const l of ls) l.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy)));
  c.stroke();
};
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const L = yr(960, 340, 240, 400, 110, 2.1, 0.45).flat();
const HT = (() => { const o: number[][] = []; for (let d = -1100; d < 2000; d += 13) { let on = false, x0 = 0; for (let x = 170; x < 1760; x += 5) { const y = d + (x - 170) * 0.62, n = near(L, x, y), hit = n < 37 && y > 200 && y < 880; if (hit && !on) { on = true; x0 = x; } if (!hit && on) { on = false; o.push([x0, d + (x0 - 170) * 0.62, x, y, 1]); } } } return o; })();
const BG = rep(150, (i) => { const y = 190 + i * 4.7; return [y, i]; });

export const N0925EtchedPlateYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#2a1a12'}}>
      <Cv d={(c) => {
c.fillStyle = '#2a1a12'; c.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? '#33211680' : '#22140c'; c.fillRect(0, i * 180, W, 176); }
c.fillStyle = 'rgba(0,0,0,.45)'; c.fillRect(146, 166, 1660, 786); const sx = -500 + md(t) * 2900, g = c.createLinearGradient(130, 140, 1790, 940); g.addColorStop(0, '#c9673f'); g.addColorStop(0.3, '#ffb48a'); g.addColorStop(0.5, '#d9774b'); g.addColorStop(0.72, '#f5a076'); g.addColorStop(1, '#a04a2a'); c.fillStyle = g; c.fillRect(130, 140, 1660, 800);
c.save(); c.beginPath(); c.rect(130, 140, 1660, 800); c.clip(); for (let i = 0; i < 160; i++) { c.fillStyle = `rgba(255,220,180,${0.03 + 0.04 * ((i * 37) % 10) / 10})`; c.fillRect(130, 140 + i * 5, 1660, 1.4); }
const s = c.createLinearGradient(sx, 0, sx + 560, 200); s.addColorStop(0, 'rgba(255,236,208,0)'); s.addColorStop(0.5, 'rgba(255,240,216,.6)'); s.addColorStop(1, 'rgba(255,236,208,0)'); c.fillStyle = s; c.fillRect(130, 140, 1660, 800); c.restore();
c.lineCap = 'round'; c.strokeStyle = 'rgba(70,26,8,.42)'; for (const [y, i] of BG) { c.lineWidth = 1.1; c.setLineDash([60 + (i * 29) % 120, 3 + (i % 5), 20 + (i * 13) % 50, 4]); c.beginPath(); c.moveTo(190, y); for (let x = 190; x <= 1730; x += 70) c.lineTo(x, y); if (i % 2 === 0) c.stroke(); } c.setLineDash([]);
tr(c, L, 92, '#1e0c04'); tr(c, L, 84, '#eda673'); const k = env(t + 0.5, 0.03, 0.4, 0.86, 0.12), n = HT.length * k; c.strokeStyle = '#1e0c04'; HT.forEach((h, i) => { if (i > n) return; c.lineWidth = 3.2; c.beginPath(); c.moveTo(h[0], h[1]); c.lineTo(h[2], h[3]); c.stroke(); if (i % 2) { c.lineWidth = 2; c.beginPath(); c.moveTo(h[0], h[1] + 6); c.lineTo(h[2], h[3] + 6); c.stroke(); } });
c.strokeStyle = '#1e0c04'; c.lineWidth = 5; c.strokeRect(172, 178, 1576, 724); c.lineWidth = 2; c.strokeRect(184, 190, 1552, 700); for (const [x, y] of [[160, 168], [1760, 168], [160, 912], [1760, 912]]) sph(c, x, y, 9, '#6b3a1e');
      }} />
    </AbsoluteFill>
  );
};
