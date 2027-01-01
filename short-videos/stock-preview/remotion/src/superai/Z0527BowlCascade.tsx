import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** mangkuk besar mencurah cahaya ke mangkuk lebih kecil; aliran menitis berperingkat. Teknik: kilat lakuer. */
const BG = (c: any) => { fill(c, rad(c, 900, 420, 1300, '#3a1216', [0.6, '#1d0a0c'], '#080304')); for (let i = 0; i < 18; i++) { const r = mulberry32(i + 2); path(c, `M${r() * W} ${H} q${r() * 200 - 100} -160 ${r() * 300 - 150} -340`, null, al('#e0a84a', 0.05), 4); } c.fillStyle = lin(c, 0, 930, 0, H, '#2a0c0e', '#0c0405'); c.fillRect(0, 950, W, 130); c.fillStyle = al('#ffd88a', 0.3); c.fillRect(0, 949, W, 2); };
const BW = [[410, 300, 250], [830, 480, 190], [1160, 640, 142], [1420, 776, 104], [1620, 884, 74]] as any[];
const DR = (c: any, t: number) => {
  BW.forEach(([x, y, R], i) => { const h = R * 0.62; // tiang
    if (y + h < 940) { rr(c, x - R * 0.12, y + h * 0.9, R * 0.24, 950 - y - h * 0.9, 4, lin(c, x - R * 0.12, 0, x + R * 0.12, 0, '#1a0708', '#7a1f22', '#1a0708')); rr(c, x - R * 0.5, 936, R, 16, 6, '#7a1f22'); } sh(c, x, 956, R * 1.1, 20, 0.6); });
  BW.forEach(([x, y, R], i) => { const h = R * 0.62, tip = 0.1 * Math.sin(TAU * (t * 2 - i * 0.16)) ** 2, n = BW[i + 1]; glow(c, x, y - 10, R * 1.5, '#ffd06a', 0.5 + 0.12 * wave(t, 2, -i * 0.16));
    if (n) { const sx = x + R * 0.97, sy = y + 2, ex = n[0] - n[2] * 0.15, ey = n[1] + 4, P = bez([sx - 20, sy - 4], [sx + 50, sy - 10], [ex - 6, sy + 40], [ex, ey], 30); for (const [w, k] of [[R * 0.17, al('#ffb84a', 0.35)], [R * 0.1, '#ffd070'], [R * 0.045, '#fff8dc']] as any[]) line(c, P, k, w * (1 + 0.15 * wave(t, 6, i * 0.3))); for (let q = 0; q < 7; q++) { const m = along(P, fr(t * 4 + q / 7)); circ(c, m[0] + 3 * Math.sin(q * 3), m[1], R * 0.035, '#ffffff'); } }
    at(c, x, y, tip * 0.5, 1, () => { ell(c, 0, 0, R, R * 0.24, 0, '#3a0c0e'); ell(c, 0, R * 0.05, R * 0.93, R * 0.19, 0, rad(c, 0, 0, R, '#fffbe0', [0.4, '#ffe08a'], '#f0a030')); for (let q = 0; q < 3; q++) { const u = fr(t * 3 + q / 3 + i * 0.2); ell(c, n || !i ? -R * 0.15 : 0, R * 0.05, R * 0.9 * u, R * 0.18 * u, 0, null, al('#ffffff', 0.7 * (1 - u)), 3); } path(c, `M${-R} 0 A${R} ${R * 0.24} 0 0 0 ${R} 0 Q${R * 0.94} ${h * 0.9} ${R * 0.34} ${h} L${-R * 0.34} ${h} Q${-R * 0.94} ${h * 0.9} ${-R} 0Z`, lin(c, -R, 0, R, 0, '#4a0d10', [0.22, '#c8282a'], [0.34, '#ff7a6a'], [0.42, '#c8282a'], [0.8, '#6a1216'], '#2a0708')); c.beginPath(); c.ellipse(0, 0, R, R * 0.24, 0, 0, Math.PI); paint(c, null, '#f0c060', 6); ell(c, 0, 0, R, R * 0.24, 0, null, al('#f0c060', 0.8), 4); for (let q = 0; q < 5; q++) { const u = (q - 2) / 2.6, px = u * R * 0.86, py = R * 0.24 * Math.sqrt(1 - u * u * 0.74) + h * 0.3; for (let m = 0; m < 5; m++) { const a = (m / 5) * TAU + q; ell(c, px + Math.cos(a) * R * 0.055 * (1 - Math.abs(u) * 0.4), py + Math.sin(a) * R * 0.055, R * 0.04, R * 0.03, a, '#f0c060'); } circ(c, px, py, R * 0.022, '#4a0d10'); } rr(c, -R * 0.36, h - 4, R * 0.72, R * 0.09, 4, '#1a0507', '#f0c060', 2.5); }); });
  for (let i = 0; i < 30; i++) { const r = mulberry32(i + 50), b = BW[i % 5], u = fr(t * (1 + i % 2) + r()); circ(c, b[0] + (r() - 0.5) * b[2] * 1.6, b[1] - u * 200, 2 + r() * 3, al('#ffe08a', Math.sin(u * Math.PI))); }
};
export const Z0527BowlCascade: React.FC = () => <Scene bg={BG} draw={DR} />;
