import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const box = (c: any, I: any, x: number, y: number, z: number, w: number, d: number, h: number, k: string, e?: string) => { const a = x + w, b = y + d, t = z + h; poly(c, [I(x, b, z), I(a, b, z), I(a, b, t), I(x, b, t)], mix(k, '#0a0820', 0.2), e, 1); poly(c, [I(a, y, z), I(a, b, z), I(a, b, t), I(a, y, t)], mix(k, '#0a0820', 0.42), e, 1); poly(c, [I(x, y, t), I(a, y, t), I(a, b, t), I(x, b, t)], mix(k, '#ffffff', 0.12), e, 1); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kulit sensor memetakan tekanan bola bergolek; bola bergerak, tiang turun. Teknik: isometrik. */
const HM = ['#2a1458', '#5a1f9a', '#a82fa8', '#e8508a', '#ff8a4a', '#ffe05a'], hm = (v: number) => { const q = clamp(v) * 4.999, k = Math.floor(q); return mix(HM[k], HM[k + 1], q - k); };
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#1a0e36', '#0c0620')); sh(c, 1080, 900, 800, 180, 0.6); };
const DR = (c: any, t: number) => {
  const n = 22, I = iso(40, 1060, 170), a = TAU * t, B = [[11 + 6 * Math.sin(a), 11 + 6 * Math.sin(2 * a), 2.3], [11 + 7.2 * Math.cos(a + 1), 11 - 6.5 * Math.sin(a + 1), 1.4]], pr = (x: number, y: number) => B.reduce((s, [bx, by, r]) => s + Math.exp(-((x - bx) ** 2 + (y - by) ** 2) / (r * r * 1.1)) * (0.5 + r * 0.22), 0);
  box(c, I, -0.5, -0.5, -0.9, n + 1, n + 1, 0.9, '#2f2358');
  const D: any[] = []; for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) D.push([x + y, () => { const p = clamp(pr(x + 0.5, y + 0.5)), w = 0.12 * Math.sin(TAU * (Math.hypot(x - B[0][0], y - B[0][1]) / 6 - t * 4)) * Math.exp(-Math.hypot(x - B[0][0], y - B[0][1]) / 7), h = 1.25 - p * 1.1 + w; box(c, I, x + 0.06, y + 0.06, 0, 0.88, 0.88, h, hm(p * 1.02 + 0.06 + w * 0.5)); }]);
  B.forEach(([bx, by, r]) => D.push([bx + by + r * 0.9, () => { const q = I(bx, by, 0.15 + r * 0.98), R = r * 40; sh(c, q[0] + 20, q[1] + R * 0.86, R * 1.1, R * 0.42, 0.55); circ(c, q[0], q[1], R, rad(c, q[0] - R * 0.4, q[1] - R * 0.45, R * 1.7, '#ffffff', [0.25, '#e8e4f6'], [0.6, '#a89cd0'], '#3a2c68')); for (let k = 0; k < 3; k++) { const s = fr(t * (r > 2 ? 3 : 4) + k / 3) * 2 - 1, e = Math.sqrt(1 - s * s); c.beginPath(); c.ellipse(q[0] + s * R * 0.5, q[1] + s * R * 0.72, R * e * 0.9, R * e * 0.34, -0.55, 0, Math.PI); paint(c, null, al('#6a5aa8', 0.35 * e), 4); } ell(c, q[0] - R * 0.36, q[1] - R * 0.44, R * 0.2, R * 0.12, -0.6, al('#ffffff', 0.9)); }]));
  D.sort((p, q) => p[0] - q[0]).forEach((d) => d[1]()); for (let i = 0; i < 6; i++) rr(c, 120 + i * 34, 900, 30, 30, 5, hm(i / 5));
};
export const Z0457PressureSkin: React.FC = () => <Scene bg={BG} draw={DR} />;
