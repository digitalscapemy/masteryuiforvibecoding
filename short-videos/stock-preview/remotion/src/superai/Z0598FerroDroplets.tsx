import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** titisan ferrofluid bekerjasama bercantum; duri naik, titisan bergabung. Teknik: organik makro. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#fbf7ee', [0.5, '#efe6d2'], '#dccca8')); ell(c, 960, 690, 850, 330, 0, al('#8a6a30', 0.22)); ell(c, 960, 672, 830, 318, 0, lin(c, 120, 400, 1800, 960, '#fff0c0', [0.3, '#d8a440'], [0.6, '#f8e0a0'], '#a87420')); ell(c, 960, 664, 790, 296, 0, lin(c, 200, 400, 1700, 940, '#e8dcc0', [0.5, '#ffffff'], '#d8c8a0')); ell(c, 960, 664, 790, 296, 0, null, al('#8a6020', 0.5), 3); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .45);
  const a = 0.5 - 0.5 * Math.cos(TAU * t), J = ss(0.15, 0.8, a), N = 7, D = Array.from({length: N}, (_, i) => { const q = i === 0 ? 0 : 1, an = ((i - 1) / 6) * TAU + 0.4 + TAU * t * 0 + 0.25 * wave(t, 1, i / 6), r = q * lerp(1, 0.16, J); return {x: 960 + Math.cos(an) * r * 560, y: 690 + Math.sin(an) * r * 200, R: i === 0 ? 92 + 128 * J : Math.max(0.5, lerp([0, 84, 64, 92, 70, 88, 66][i], 44, J) * (1 - ss(0.72, 0.97, J))), i}; }); D.sort((m, n) => m.y - n.y); const K0 = '#0c0b10';
  for (let i = 0; i < 3; i++) { const u = fr(t * 2 + i / 3); ell(c, 960, 690, 300 + u * 460, 110 + u * 172, 0, null, al('#a87828', 0.3 * (1 - u)), 4); } D.forEach((d) => ell(c, d.x + 12, d.y + d.R * 0.3, d.R * 1.3, d.R * 0.52, 0, 'rgba(60,40,10,0.28)')); D.forEach((d) => { if (!d.i) return; const g = Math.hypot(d.x - 960, (d.y - 690) * 2) - d.R - 92 - 128 * J, k = clamp(1 - g / 190); if (k > 0) { const w = 26 * k; poly(c, [[d.x - 0, d.y - w], [960, 690 - w * 1.4], [960, 690 + w * 1.4], [d.x, d.y + w]], K0); } }); const sp = 0.45 + 0.55 * Math.abs(wave(t, 2)) * 1; D.forEach((d) => { if (d.R < 3) return; const R = d.R, H_ = R * (0.5 + 0.3 * J), rows = d.i === 0 ? 5 : 3; ell(c, d.x, d.y, R * 1.12, R * 0.5, 0, K0); ell(c, d.x, d.y + 3, R * 1.12, R * 0.5, 0, null, al('#e8b850', 0.5), 2.5); path(c, `M${d.x - R * 1.06} ${d.y} C${d.x - R * 0.95} ${d.y - H_ * 1.15} ${d.x + R * 0.95} ${d.y - H_ * 1.15} ${d.x + R * 1.06} ${d.y}Z`, K0); const S: any[] = []; for (let r = rows; r >= 0; r--) { const rr_ = (r / rows) * R * 0.98, n = r === 0 ? 1 : Math.round(r * 6.2); for (let m = 0; m < n; m++) { const an = (m / n) * TAU + r * 0.5 + TAU * t * (d.i % 2 ? 1 : -1) * 0 + 0.06 * wave(t, 2, m / n), x = Math.cos(an) * rr_, y = Math.sin(an) * rr_ * 0.44; S.push([x, y, r / rows, m]); } } S.sort((m, n) => m[1] - n[1]).forEach(([x, y, q, m]) => { const dm = H_ * Math.sqrt(Math.max(0, 1 - q * q * 0.85)), pl = 0.75 + 0.25 * Math.sin(TAU * (t * 4 - q * 0.6 + d.i * 0.13 + (m % 2) * 0.1)), h = (R * 0.44 * (1 - q * 0.35)) * sp * pl, w = (R / rows) * 0.62, bx = d.x + x, by = d.y + y - dm, tx = bx + x * 0.3 * sp, ty = by - h * (1 - q * 0.45); path(c, `M${bx - w} ${by + w * 0.9} Q${bx - w * 0.3} ${by - h * 0.15} ${tx} ${ty} Q${bx + w * 0.3} ${by - h * 0.15} ${bx + w} ${by + w * 0.9} Q${bx} ${by + w * 1.7} ${bx - w} ${by + w * 0.9}Z`, lin(c, bx - w, 0, bx + w, 0, '#3a3844', [0.3, '#16141c'], '#050408')); path(c, `M${bx - w * 0.6} ${by + w * 0.4} Q${bx - w * 0.25} ${by - h * 0.15} ${tx - 1} ${ty + 3}`, null, al('#ffffff', 0.6), 2.2); path(c, `M${bx + w * 0.62} ${by + w * 0.5} Q${bx + w * 0.3} ${by - h * 0.1} ${tx + 1} ${ty + 6}`, null, al('#f0b84a', 0.7), 2.2); }); });  for (let i = 0; i < 14; i++) { const r = mulberry32(i + 5), b = TAU * (r() + t), x = 960 + Math.cos(b) * (640 + r() * 90), y = 668 + Math.sin(b) * (238 + r() * 36), s = 8 + r() * 10; ell(c, x + 3, y + s * 0.5, s * 1.1, s * 0.5, 0, 'rgba(60,40,10,0.3)'); ell(c, x, y, s, s * 0.7, 0, K0); ell(c, x - s * 0.3, y - s * 0.3, s * 0.28, s * 0.15, -0.5, '#ffffff'); }
};
export const Z0598FerroDroplets: React.FC = () => <Scene bg={BG} draw={DR} />;
