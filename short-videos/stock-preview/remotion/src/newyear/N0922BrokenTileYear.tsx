import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W} from '../lib';

/** 2028 trencadis jubin pecah: serpihan jatuh ke tempat. */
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
const L = yr(960, 280, 250, 520, 120, 2.2).flat();
const C = ['#1f77b4', '#f2a65a', '#e4572e', '#2e9e6b', '#f6d155', '#7b4fa3', '#39b6c6', '#d6457a'];
const V = (() => { const r = mulberry32(19), o: {x: number; y: number; p: number[][]; c: string; q: number; on: boolean}[] = []; const SD: number[][] = []; for (let j = -1; j < 27; j++) for (let i = -1; i < 47; i++) SD.push([i * 42 + (r() - 0.3) * 34, j * 42 + (r() - 0.3) * 34]);
  SD.forEach(([x, y], k) => { let P: number[][] = [[x - 60, y - 60], [x + 60, y - 60], [x + 60, y + 60], [x - 60, y + 60]];
    SD.forEach(([a, b], m) => { if (m === k || Math.abs(a - x) > 120 || Math.abs(b - y) > 120) return; const mx = (x + a) / 2, my = (y + b) / 2, nx = a - x, ny = b - y, Q: number[][] = []; P.forEach((p, i) => { const q = P[(i + 1) % P.length], d1 = (p[0] - mx) * nx + (p[1] - my) * ny, d2 = (q[0] - mx) * nx + (q[1] - my) * ny; if (d1 <= 0) Q.push(p); if (d1 * d2 < 0) { const u = d1 / (d1 - d2); Q.push([p[0] + (q[0] - p[0]) * u, p[1] + (q[1] - p[1]) * u]); } }); P = Q; });
    if (P.length < 3) return; const cx = P.reduce((s, p) => s + p[0], 0) / P.length, cy = P.reduce((s, p) => s + p[1], 0) / P.length, on = near(L, cx, cy) < 44, dg = cl(Math.floor((cx - 275) / 365), 0, 3), z = (dg * 2 + Math.floor(r() * 2.99)) % 8; o.push({x: cx, y: cy, p: P.map((p) => [(p[0] - cx) * 0.9, (p[1] - cy) * 0.9]), c: on ? C[z] : r() > 0.5 ? '#fbf8f0' : r() > 0.5 ? '#eef3f2' : '#f3e9da', q: r(), on}); }); return o; })();

export const N0922BrokenTileYear: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#f4efe4'}}>
      <Cv d={(c) => {
c.fillStyle = '#b9ab95'; c.fillRect(0, 0, W, H);
for (const v of V) {
  const a = v.on ? env(t + 0.5, 0.02 + (v.x / W) * 0.16 + v.q * 0.06, 0.09, 0.8 + (v.x / W) * 0.08 + v.q * 0.02, 0.08) : 1, f = 1 - a; if (a <= 0.001) continue; const s = pulse(t, v.x / 2600 + v.y / 3800, 0.06);
  c.save(); c.translate(v.x, v.y - f * (220 + v.q * 240)); c.rotate(f * (v.q - 0.5) * 5); c.scale(0.4 + 0.6 * a, 0.4 + 0.6 * a); c.globalAlpha = cl(a * 3); const P = (dx: number, dy: number) => { c.beginPath(); v.p.forEach((p, i) => (i ? c.lineTo(p[0] + dx, p[1] + dy) : c.moveTo(p[0] + dx, p[1] + dy))); c.closePath(); };
  P(3 + f * 20, 5 + f * 30); c.fillStyle = 'rgba(70,52,34,.3)'; c.fill(); P(0, 0); const g = c.createLinearGradient(-40, -40, 40, 40); g.addColorStop(0, lit(v.c, 0.3 + 0.5 * s)); g.addColorStop(0.5, v.c); g.addColorStop(1, lit(v.c, -0.16)); c.fillStyle = g; c.fill();
  if (v.on && v.q > 0.45) { c.clip(); c.strokeStyle = 'rgba(255,255,255,.45)'; c.lineWidth = 5; c.beginPath(); c.arc(-12, 18, 20, 0, TAU); c.stroke(); } c.restore();
}
      }} />
    </AbsoluteFill>
  );
};
