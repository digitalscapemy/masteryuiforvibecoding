import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const R3 = (p: any, ry: number, rx = 0) => { const a = Math.cos(ry), b = Math.sin(ry), x = p[0] * a + p[2] * b, z = -p[0] * b + p[2] * a, e = Math.cos(rx), g = Math.sin(rx); return [x, p[1] * e - z * g, p[1] * g + z * e]; };
const V3 = (p: any, d: number, f: number, cx: number, cy: number) => { const k = f / Math.max(0.05, d + p[2]); return [cx + p[0] * k, cy - p[1] * k, k, p[2]]; };
const ball = (c: any, x: number, y: number, r: number, h: string, hi = 0.6) => circ(c, x, y, r, (() => { const g = c.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.05, x, y, r); g.addColorStop(0, mix(h, '#ffffff', hi)); g.addColorStop(0.45, h); g.addColorStop(1, mix(h, '#08061a', 0.5)); return g; })());
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bola menuruni landskap kehilangan; bola bergolek, permukaan berputar perlahan. Teknik: wireframe 3D canvas. */
const hf = (x: number, z: number) => 0.13 * (x * x + z * z) * 0.9 - 1.25 * Math.exp(-((x - 0.9) ** 2 + (z + 0.5) ** 2) / 0.7) - 0.75 * Math.exp(-((x + 1.3) ** 2 + (z - 1.0) ** 2) / 0.5) + 0.62 * Math.exp(-((x + 0.3) ** 2 + (z + 0.1) ** 2) / 0.3) + 0.5 * Math.exp(-((x - 1.3) ** 2 + (z - 1.5) ** 2) / 0.35) + 0.14 * Math.sin(x * 3) * Math.cos(z * 2.6);
const gd = (x0: number, z0: number) => { const p = [[x0, z0]]; let x = x0, z = z0, vx = 0, vz = 0; for (let i = 0; i < 170; i++) { const e = 0.01, gx = (hf(x + e, z) - hf(x - e, z)) / (2 * e), gz = (hf(x, z + e) - hf(x, z - e)) / (2 * e); vx = vx * 0.86 - gx * 0.014; vz = vz * 0.86 - gz * 0.014; x += vx; z += vz; p.push([x, z]); } return p; };
const TR = [gd(-2.3, -2.1), gd(2.4, 2.3), gd(-0.5, 2.5), gd(-2.5, 0.2)];
const BG = (c: any) => { fill(c, rad(c, 960, 620, 1250, '#12203a', [0.55, '#0a1122'], '#04060d')); };
const DR = (c: any, t: number) => {
  const ry = 0.7 + 0.32 * wave(t, 1), rx = -0.66, P = (x: number, y: number, z: number) => V3(R3([x, y - 0.1, z], ry, rx), 8.2, 1560, 960, 560), N = 44, S = 5.6, col = (h: number) => mix(mix('#ff4fa0', '#7a5aff', ss(-1.1, -0.2, h)), '#2fe0c8', ss(-0.1, 1.3, h)); const Q: any[] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = (i / N - 0.5) * S, b = (j / N - 0.5) * S, d = S / N, pt: any[] = [[a, b], [a + d, b], [a + d, b + d], [a, b + d]].map(([x, z]) => [x, hf(x, z), z]), s = pt.map(([x, y, z]) => P(x, y, z)), h = hf(a + d / 2, b + d / 2); Q.push([s[0][3] + s[2][3], s, h]); }
  Q.sort((a, b) => b[0] - a[0]).forEach(([, s, h]) => { const k = col(h), g = pulse(t * 2, fr(h * 0.5), 0.05); poly(c, s, mix('#070b18', k, 0.2 + g * 0.22), mix(k, '#ffffff', g * 0.6), 1.5); });
  TR.forEach((tr, k) => { const u = fr(t + k / 4), n = Math.floor(ss(0, 0.8, u) * 0 + Math.min(1, u / 0.78) * 170), a = ss(0, 0.03, u) * ss(1, 0.92, u), pts = tr.slice(0, n + 1).map(([x, z]) => P(x, hf(x, z) + 0.05, z)); for (let i = Math.max(1, pts.length - 120); i < pts.length; i++) line(c, [pts[i - 1], pts[i]], al('#fff2b8', a * (0.25 + 0.75 * (i / pts.length))), 5); const e = pts[pts.length - 1], R = e[2] * 0.085; glow(c, e[0], e[1] - R, R * 5, '#ffe28a', 0.75 * a); c.globalAlpha = a; ball(c, e[0], e[1] - R * 0.9, R, '#ffc83a', 0.9); c.globalAlpha = 1; if (u > 0.76) { const q = (u - 0.76) / 0.2; ell(c, e[0], e[1], R + q * 90, (R + q * 90) * 0.45, 0, null, al('#fff2b8', Math.max(0, 1 - q)), 4); } });
};
export const Z0502LossValley: React.FC = () => <Scene bg={BG} draw={DR} />;
