import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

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
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dua gasing berlatih berlawan dalam mangkuk; gasing mengorbit, percikan. Teknik: fotorealistik gradient. */
const BG = (c: any) => { fill(c, rad(c, 960, 400, 1300, '#4a5462', [0.55, '#232a34'], '#0a0c10')); sh(c, 960, 800, 900, 260, 0.7); ell(c, 960, 640, 820, 360, 0, lin(c, 140, 0, 1780, 0, '#3a424e', '#b8c2d0', '#4a5462', '#8a94a4', '#2a303a')); ell(c, 960, 622, 780, 336, 0, rad(c, 960, 700, 800, '#1c222c', [0.5, '#39424f'], [0.9, '#7c8898'], '#c4cedb')); for (let i = 1; i < 7; i++) ell(c, 960, 622 + i * 8, 780 - i * 112, 336 - i * 50, 0, null, al('#ffffff', 0.09), 3); };
const top_ = (c: any, x: number, y: number, s: number, tilt: number, a: number, spin: number, h: string) => { sh(c, x + 20, y + 6, 120 * s, 42 * s, 0.6); at(c, x, y, tilt, s, () => { path(c, 'M-16 -30 L0 8 L16 -30Z', lin(c, -16, 0, 16, 0, '#e8eef4', '#7a8490')); const R = 128, dk = (yy: number, r: number, th: number, k: string) => { c.beginPath(); c.ellipse(0, yy, r, r * 0.3, 0, 0, Math.PI); c.ellipse(0, yy - th, r, r * 0.3, 0, Math.PI, 0, true); c.closePath(); paint(c, lin(c, -r, 0, r, 0, mix(k, '#000000', 0.5), mix(k, '#ffffff', 0.45), k, mix(k, '#000000', 0.6))); ell(c, 0, yy - th, r, r * 0.3, 0, lin(c, -r, -20, r, 20, mix(k, '#ffffff', 0.35), k)); }; dk(-26, 74, 12, '#8a94a4'); dk(-44, R, 26, h); for (let i = 0; i < 6; i++) { const q = spin + (i * TAU) / 6, p = (d: number, g: number) => [Math.cos(q + g) * R * d, -70 + Math.sin(q + g) * R * 0.3 * d]; poly(c, [p(0.5, -0.2), p(0.94, -0.16), p(0.94, 0.16), p(0.5, 0.2)], al(i % 2 ? '#ffffff' : '#ffd24a', 0.75)); } for (let i = 0; i < 3; i++) { c.beginPath(); c.ellipse(0, -57 - i * 4, R, R * 0.3, 0, spin + i * 2, spin + i * 2 + 1.4); paint(c, null, al('#ffffff', 0.35), 3); } dk(-70, 54, 22, '#c4ccd6'); rr(c, -9, -170, 18, 82, 6, lin(c, -9, 0, 9, 0, '#f4f8fc', '#6a7480')); circ(c, 0, -172, 15, rad(c, -5, -178, 24, '#ffffff', h)); void a; }); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .1);
  // dua gasing mengorbit, berlanggar 4 kali setiap gelung
  const hit = fr(t * 4), d = 90 + 250 * Math.abs(Math.sin(Math.PI * t * 4)) ** 0.8, a = TAU * t + 0.5, P = (s: number) => [960 + Math.cos(a) * d * s * 1.55, 650 + Math.sin(a) * d * s * 0.72 - (d / 340) ** 2 * 26]; for (let g = 7; g > 0; g--) { const t2 = t - g * 0.008, d2 = 90 + 250 * Math.abs(Math.sin(Math.PI * t2 * 4)) ** 0.8, a2 = TAU * t2 + 0.5; for (const s of [-1, 1]) ell(c, 960 + Math.cos(a2) * d2 * s * 1.55, 640 + Math.sin(a2) * d2 * s * 0.72, 92, 26, 0, al(s > 0 ? '#ff5a4a' : '#4a9aff', 0.05)); } const T = [[1, '#e0352a'], [-1, '#2a6fe0']].map(([s, h]: any) => [...P(s), s, h]).sort((m: any, n: any) => m[1] - n[1]); T.forEach(([x, y, s, h]: any) => top_(c, x, y, 0.84 + (y - 400) / 1000, 0.13 * Math.sin(TAU * t * 12 + s) + 0.16 * s * Math.exp(-hit * 6), a, TAU * t * (s > 0 ? 26 : -29), h));
  const im = Math.exp(-hit * 11); glow(c, 960, 590, 260, '#fff0b0', im); for (let i = 0; i < 46; i++) { const r = mulberry32(i + Math.floor(fr(t) * 4) * 50), q = hit * 2.6; if (q > 1) break; const an = r() * TAU, v = 160 + r() * 420, x = 960 + Math.cos(an) * v * q, y = 590 + Math.sin(an) * v * q * 0.5 - 220 * r() * q + 400 * q * q; line(c, [[x, y], [x - Math.cos(an) * 26 * (1 - q), y - Math.sin(an) * 13 * (1 - q) + 8 * q]], al(r() > 0.5 ? '#ffd24a' : '#ffffff', 1 - q), 2 + 3 * (1 - q)); }
};
export const Z0515DuelingTops: React.FC = () => <Scene bg={BG} draw={DR} />;
