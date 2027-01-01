import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const flame = (c: C, x: number, y: number, s: number, t: number, ph: number, k = 6) => { const w = wave(t, k, ph) * 5 + wave(t, k * 2 + 1, ph * 2) * 2.5, h = 78 + wave(t, k + 3, ph) * 7; at(c, x, y, 0, s, () => { glow(c, w * 0.4, -38, 120, '#ff9a2e', 0.5); pf(c, `M0 4C-22 -4 -20 -34 ${-6 + w * 0.5} ${-h * 0.62}C${w * 0.6} ${-h * 0.8} ${w} ${-h} ${w} ${-h}C${4 + w} ${-h * 0.72} 24 -36 18 -12C14 2 6 6 0 4Z`, lg(c, 0, -h, 0, 4, '#ffb52e', '#ffd969', '#fff6cf')); pf(c, `M0 0C-10 -4 -9 -22 ${w * 0.3} ${-h * 0.45}C8 -24 10 -6 0 0Z`, '#fffdf0'); }); };
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Laluan gereja bertabur kelopak: kamera mara antara tiang dan lilin menuju tingkap bercahaya. */
const F = 900, CX = 960, CY = 470, PZ = 600, N = 9;
const P = (x: number, y: number, z: number) => { const s = F / z; return [CX + x * s, CY + y * s, s]; };
const bg = (c: C) => { full(c, rg(c, CX, CY, 1150, '#fffbee', [0.12, '#ffeecb'], [0.35, '#cfae88'], [0.7, '#6f5544'], '#33251f')); };
const PT = (() => { const r = mulberry32(5); return arr(40, () => ({x: (r() - 0.5) * 300, z: r() * PZ, a: r() * 3, c: r()})); })();
const draw = (c: C, t: number) => {
  const off = fr(t) * PZ, zs = arr(N, (i) => (i + 1) * PZ - off + 200), zf = N * PZ + 200, fog = (z: number) => Math.min(1, z / (zf * 0.92)) ** 1.5, FG = '#fff0d2';
  const q = (a: number[], b: number[], d: number[], e: number[], f: string | CanvasGradient) => pg(c, [a, b, d, e], f);
  q(P(-900, 420, zf), P(900, 420, zf), P(900, 420, 260), P(-900, 420, 260), lg(c, 0, CY + 60, 0, H, '#f5dfbc', '#8f6f58', '#4a362e')); q(P(-170, 418, zf), P(170, 418, zf), P(170, 418, 260), P(-170, 418, 260), lg(c, 0, CY + 60, 0, H, '#fffaf0', '#f2e4d4', '#d9c4b4'));
  // tingkap hujung
  for (const [x, w, h] of [[0, 90, 520], [-230, 66, 400], [230, 66, 400]]) { const a = P(x - w, 300, zf), b = P(x + w, 300, zf), k = b[0] - a[0]; pf(c, `M${a[0]} ${a[1]}L${a[0]} ${a[1] - h * a[2] * 0.7}Q${(a[0] + b[0]) / 2} ${a[1] - h * a[2] * 0.7 - k * 1.2} ${b[0]} ${a[1] - h * a[2] * 0.7}L${b[0]} ${b[1]}Z`, '#ffffff'); } glow(c, CX, CY, 430, '#fff2cf', 0.75 + 0.06 * wave(t, 2));
  for (let i = N - 1; i >= 0; i--) { const z = zs[i], g = fog(z), al = Math.min(1, (z - 200) / 260); if (z < 230) continue; c.globalAlpha = al; const st = (k: number) => mx(mx('#8f735e', '#d9bd9a', k), FG, g), wall = mx('#6a5244', FG, g);
    // dinding & gerbang
    for (const s of [-1, 1]) { const a = P(s * 620, -760, z), b = P(s * 620, 420, z), A = P(s * 620, -760, z + PZ), B = P(s * 620, 420, z + PZ); pg(c, [a, b, B, A], lg(c, a[0], 0, A[0], 0, mx(wall, '#3a2a22', 0.3 * (1 - g)), wall)); const wa = P(s * 620, -60, z + PZ * 0.3), wb = P(s * 620, 60, z + PZ * 0.7), wt = P(s * 620, -480, z + PZ * 0.3), wu = P(s * 620, -480, z + PZ * 0.7), wm = P(s * 620, -640, z + PZ * 0.5); pf(c, `M${wa[0]} ${wa[1]}L${wt[0]} ${wt[1]}Q${wm[0]} ${wm[1]} ${wu[0]} ${wu[1]}L${wb[0]} ${P(0, -60, z + PZ * 0.7)[1]}Z`, mx('#ffdf9a', '#fffaf0', g));
      const p0 = P(s * 560, 420, z), p1 = P(s * 470, 420, z), top = P(0, -430, z)[1], cw = p1[0] - p0[0]; rr(c, Math.min(p0[0], p1[0]), top, Math.abs(cw), p0[1] - top, 0, lg(c, p0[0], 0, p1[0], 0, st(0.1), st(0.9), st(0.35))); rr(c, Math.min(p0[0], p1[0]) - 10 * p0[2], top - 24 * p0[2], Math.abs(cw) + 20 * p0[2], 34 * p0[2], 3, st(0.9)); rr(c, Math.min(p0[0], p1[0]) - 12 * p0[2], p0[1] - 40 * p0[2], Math.abs(cw) + 24 * p0[2], 42 * p0[2], 3, st(0.7)); }
    const r0 = P(-515, -440, z), r1 = P(515, -440, z), s0 = r0[2]; c.beginPath(); c.moveTo(r0[0], r0[1]); c.bezierCurveTo(r0[0], r0[1] - 400 * s0, CX - 60 * s0, r0[1] - 520 * s0, CX, r0[1] - 560 * s0); c.bezierCurveTo(CX + 60 * s0, r0[1] - 520 * s0, r1[0], r0[1] - 400 * s0, r1[0], r1[1]); c.strokeStyle = st(0.75); c.lineWidth = 56 * s0; c.lineCap = 'butt'; c.stroke(); c.strokeStyle = st(0.3); c.lineWidth = 12 * s0; c.stroke(); c.lineCap = 'round';
    // bangku, lilin dan bunga
    for (const s of [-1, 1]) for (let k = 1; k >= 0; k--) { const zz = z + PZ * (0.28 + k * 0.45), a = P(s * 205, 420, zz), b = P(s * 460, 420, zz), h = 150 * a[2], w = (b[0] - a[0]); const gg = fog(zz), wd = mx('#5a3826', FG, gg), wl = mx('#96643e', FG, gg); rr(c, Math.min(a[0], b[0]), a[1] - h, Math.abs(w), h, 4, wd); rr(c, Math.min(a[0], b[0]), a[1] - h, Math.abs(w), 14 * a[2], 3, wl); rr(c, a[0] - 12 * a[2], a[1] - h * 1.16, 24 * a[2], h * 1.16, 6 * a[2], wl); const bx = a[0] - s * 20 * a[2], by = a[1] - h * 1.05; for (let m = 0; m < 5; m++) el(c, bx + Math.cos(m * 1.26) * 20 * a[2], by + Math.sin(m * 1.26) * 18 * a[2], 15 * a[2], 15 * a[2], mx(['#ffffff', '#ffd6d6', '#f7b2b6'][m % 3], FG, gg * 0.7)); for (const d of [-0.5, 0.4]) leaf(c, bx, by, 1.57 + d, 62 * a[2], 15 * a[2], mx('#6f9a5a', FG, gg)); ps(c, `M${bx} ${by}q${s * 8 * a[2]} ${50 * a[2]} ${-s * 4 * a[2]} ${110 * a[2]}`, mx('#ffffff', FG, gg), 9 * a[2]);
      const l = P(s * 186, 418, zz + 120), ls = l[2]; rr(c, l[0] - 15 * ls, l[1] - 76 * ls, 30 * ls, 76 * ls, 4 * ls, 'rgba(255,255,255,.55)'); rr(c, l[0] - 9 * ls, l[1] - 44 * ls, 18 * ls, 44 * ls, 3 * ls, '#fff6e0'); if (ls > 0.25) flame(c, l[0], l[1] - 44 * ls, 0.42 * ls, t, k * 0.3 + (s > 0 ? 0.5 : 0), 5); else el(c, l[0], l[1] - 54 * ls, 6 * ls, 10 * ls, '#ffd06a'); }
    c.globalAlpha = 1; }
  for (let m = N; m >= 0; m--) PT.forEach((p) => { const z = p.z + m * PZ - off + 230; if (z < 231) return; const a = P(p.x, 416, z), al = Math.min(1, (z - 230) / 200) * Math.min(1, Math.max(0, (N * PZ + 230 - z) / 900)); at(c, a[0], a[1], p.a, 1, () => el(c, 0, 0, 13 * a[2], 6 * a[2], ca(mx(p.c > 0.6 ? '#e8556a' : p.c > 0.3 ? '#f58a98' : '#ffd0d4', FG, fog(z) * 0.6), al))); });
  for (let i = 0; i < 26; i++) { const u = fr(t + i * 0.618), x = 300 + ((i * 263) % 1320) + 50 * Math.sin(u * 8 + i), y = -40 + 1120 * u; at(c, x, y, u * 9 + i, 1, () => { c.scale(1, 0.3 + 0.7 * Math.abs(Math.sin(u * 11 + i))); el(c, 0, 0, 15, 10, i % 2 ? '#f58a98' : '#ffe0e2'); }); } vig(c, 0.42, '#1a0e08');
};
export const C0456PetalAisle: React.FC = () => <Cv draw={draw} bg={bg} />;
