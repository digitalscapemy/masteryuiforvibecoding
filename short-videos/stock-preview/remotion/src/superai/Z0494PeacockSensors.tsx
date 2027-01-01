import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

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
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bulu merak bersulam dengan mata sensor; mata bulu berkelip, bulu beralun. Teknik: sulaman. */
const stc = (c: any, x: number, y: number, a: number, L: number, w: number, h: string) => { const dx = Math.cos(a) * L * 0.5, dy = Math.sin(a) * L * 0.5; line(c, [[x - dx + 1, y - dy + 2.5], [x + dx + 1, y + dy + 2.5]], 'rgba(0,10,20,0.4)', w); line(c, [[x - dx, y - dy], [x + dx, y + dy]], h, w); line(c, [[x - dx * 0.6, y - dy * 0.6 - w * 0.2], [x + dx * 0.6, y + dy * 0.6 - w * 0.2]], al('#ffffff', 0.32), w * 0.3); };
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#123a5a', [0.3, '#1f5a80'], [0.5, '#123a5a'], [0.75, '#1a4f74'], '#0c2a44')); for (let y = 0; y < H; y += 4) line(c, [[0, y], [W, y]], al('#ffffff', (y / 4) % 2 ? 0.03 : 0.0), 2); for (let i = 0; i < 64; i++) { stc(c, 40 + i * 29.5, 36, 0.8, 24, 5, '#e0b040'); stc(c, 40 + i * 29.5, 36, -0.8, 24, 5, '#e0b040'); stc(c, 40 + i * 29.5, H - 36, 0.8, 24, 5, '#e0b040'); stc(c, 40 + i * 29.5, H - 36, -0.8, 24, 5, '#e0b040'); } };
const DR = (c: any, t: number) => {
  const FX = 960, FY = 1010; [[6, 560, 0.0, 0.84], [7, 760, 0.5, 1], [8, 930, 0.0, 1.1]].reverse().forEach(([n, R, , s]) => { for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + (i - (n - 1) / 2) * (2.5 / n) + 0.026 * wave(t, 1, i / n + R / 1000), ex = FX + Math.cos(a) * R * 1.02, ey = FY + Math.sin(a) * R * 0.98; for (let d = 130; d < R - 10; d += 21) { const x = FX + Math.cos(a) * d * 1.02, y = FY + Math.sin(a) * d * 0.98; stc(c, x, y, a, 24, 6, '#e0b040'); if (d > 190) for (const q of [-1, 1]) { const L = 24 + (d / R) * 36; stc(c, x + Math.cos(a + q * 0.62) * L * 0.55, y + Math.sin(a + q * 0.62) * L * 0.55, a + q * 0.62, L, 4.5, (d / 21) % 2 < 1 ? '#2fae7a' : '#1f8f9a'); } } const g = Math.max(pulse(t * 2, fr(i / n + R / 1500), 0.12), 0), bl = Math.max(0, 1 - 1.0 * pulse(t, fr(i * 0.37 + R / 777), 0.014)); const rg = [[86, 62, '#2fae7a', 34], [68, 48, '#9ac84a', 28], [52, 37, '#c87a2a', 24], [37, 27, '#1fb0c8', 20], [22, 17, '#1a2f9a', 14]] as any[]; at(c, ex, ey, a, s * 0.86, () => { ell(c, 0, 0, 92, 68, 0, '#16604a'); rg.forEach(([rx, ry, h, m], ri) => { for (let k = 0; k < m; k++) { const u = (k / m) * TAU; stc(c, Math.cos(u) * rx, Math.sin(u) * ry, u + Math.PI / 2 * (ri % 2 ? 1 : 0), ri % 2 ? 17 : 20, 8, mix(h, '#ffffff', 0.12 * (k % 2) + 0.35 * g)); } }); ell(c, 0, 0, 15, 12, 0, '#0a1240'); ell(c, 0, 0, 12 * 1, 10 * bl, 0, mix('#3fd8ff', '#ffffff', g)); if (g > 0.1) glow(c, 0, 0, 90, '#5ae8ff', 0.6 * g); }); } });
  // badan
  for (let j = 0; j < 17; j++) { const y = 1000 - j * 17, w = j < 9 ? 84 - j * 4 : 48 - (j - 9) * 2; for (let i = -6; i <= 6; i++) { const u = i / 6; stc(c, FX + u * w, y + Math.abs(u) * 9, Math.PI / 2 + u * 0.5, 22, 10, mix('#1f6fd0', j % 2 ? '#2fb0e0' : '#1a3fa0', Math.abs(u) * 0.6 + 0.15)); } } at(c, FX + 5 * wave(t, 1), 716, 0.04 * wave(t, 1), 1, () => { for (let r = 46; r > 4; r -= 9) for (let k = 0; k < r / 2.3; k++) { const u = (k / (r / 2.3)) * TAU; stc(c, Math.cos(u) * r, Math.sin(u) * r * 0.9, u + Math.PI / 2, 17, 9, k % 3 ? '#1f6fd0' : '#2fb0e0'); } for (let i = -2; i < 3; i++) { stc(c, i * 11, -66, -Math.PI / 2 + i * 0.25, 44, 4, '#e0b040'); circ(c, i * 20, -92 + Math.abs(i) * 4, 8, '#3fd8ff', '#e0b040', 3); } for (const s of [-1, 1]) { circ(c, s * 19, -6, 9, '#ffffff'); circ(c, s * 19, -6, 5, '#0a1240'); } poly(c, [[-9, 12], [9, 12], [0, 34]], '#e0b040'); });
};
export const Z0494PeacockSensors: React.FC = () => <Scene bg={BG} draw={DR} />;
