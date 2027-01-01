import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** dron memasang jubin membentuk matahari; dron turun naik, jubin dipasang. Teknik: mozek. */
const TS = 40, TL: any[] = (() => { const o: any[] = [], r = mulberry32(8); for (let y = 0; y < 27; y++) for (let x = 0; x < 48; x++) { const X = x * TS + 20, Y = y * TS + 20, d = Math.hypot(X - 700, Y - 540), a = Math.atan2(Y - 540, X - 700), ry = Math.cos(a * 12), j = (r() - 0.5) * 0.14; let k = mix(['#1c5fb0', '#2f7fd0', '#1a4a90', '#4a9ae0'][Math.floor(r() * 4)], '#0c2f6a', 0.1 + j), s = 0; if (d < 170) { k = mix(r() > 0.3 ? '#ffc61a' : '#ffe06a', '#ffffff', 0.05 + Math.abs(j)); s = 1; } else if (d < 205) { k = '#ffffff'; s = 1; } else if (d < 300 + 120 * (ry > 0 ? ry : 0) && ry > -0.1) { k = mix(r() > 0.4 ? '#ffb81a' : '#ff9a1a', '#ffffff', Math.abs(j)); s = 1; } else if (d < 480 && d > 445) { k = r() > 0.3 ? '#f4f8ff' : '#c8e0f8'; } o.push({x: X, y: Y, k, s, o: ((Math.atan2(Y - 540, X - 700) / TAU + 1) % 1) * 0.86 + d / 420 * 0.1, r: (r() - 0.5) * 0.09}); } return o; })();
const tl = (c: any, x: number, y: number, r: number, k: string, s = 1) => at(c, x, y, r, s, () => { rr(c, -17, -17, 35, 35, 5, mix(k, '#0a1a3a', 0.35)); rr(c, -18, -18, 34, 34, 5, k); poly(c, [[-15, -15], [12, -15], [-15, 10]], al('#ffffff', 0.2)); });
const BG = (c: any) => { fill(c, '#d8dfe8'); TL.forEach((q) => { if (!q.s) tl(c, q.x, q.y, q.r, q.k); else rr(c, q.x - 18, q.y - 18, 36, 36, 4, '#b8c4d2'); }); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .5);
  const g = (o: number) => { const a = 0.04 + o * 0.42, b = 0.56 + o * 0.4; return ss(a, a + 0.02, t) * (1 - ss(b, b + 0.02, t)); }; const sun = TL.filter((q) => q.s); sun.forEach((q) => { const u = g(q.o); if (u > 0.01) tl(c, q.x, q.y, q.r + (1 - u) * 0.9, mix(q.k, '#ffffff', 0.5 * Math.sin(u * Math.PI)), 0.3 + 0.7 * u + 0.18 * Math.sin(u * Math.PI)); }); const on = clamp((t - 0.04) / 0.44) - clamp((t - 0.56) / 0.42); void on;
  for (let i = 0; i < 9; i++) { const k = fr(t * 6 + i / 9), front = t < 0.52 ? clamp((t - 0.03) / 0.44) : clamp((t - 0.55) / 0.42), r = mulberry32(i * 13 + 3), a = (front * 0.9 + (i % 3) * 0.02 + 0.5 * 0) * TAU, R = 80 + (i % 3) * 100 + 30, w = ss(0.0, 0.05, t) * (1 - ss(0.95, 1, t)), md = ss(0.48, 0.52, t) * (1 - ss(0.53, 0.58, t)), hx = 260 + (i % 9) * 130 - 90, hy = 110 + 50 * (i % 2), tx = 700 + Math.cos(a) * R, ty = 540 + Math.sin(a) * R, dip = Math.sin(k * Math.PI), ac = w * (1 - md), x = lerp(hx, lerp(tx + 150 * (r() - 0.5), tx, dip), ac) + 8 * wave(t, 5, r()), y = lerp(hy, lerp(ty - 190, ty - 46, dip), ac) + 7 * wave(t, 6, r()); at(c, x + 20, y + 42, 0, 1, () => { ell(c, 0, 0, 62, 20, 0, 'rgba(6,20,50,0.28)'); }); const ts = (t < 0.5 ? 1 - ss(0.46, 0.52, k) : ss(0.48, 0.54, k)) * ss(0.01, 0.05, t) * (1 - ss(0.95, 0.99, t)) * (1 - ss(0.47, 0.5, t) * (1 - ss(0.5, 0.53, t))); if (ts > 0.05) { line(c, [[x - 12, y + 10], [x - 12, y + 28]], '#dfe8f4', 4); line(c, [[x + 12, y + 10], [x + 12, y + 28]], '#dfe8f4', 4); tl(c, x, y + 42, 0, i % 3 ? '#ffc61a' : '#ffffff', ts); } rr(c, x - 60, y - 9, 120, 11, 5, '#2a3a58'); rr(c, x - 27, y - 18, 54, 34, 13, '#ffffff', '#2a3a58', 4); circ(c, x, y - 1, 8, '#2f9ae8'); for (const s of [-1, 1]) { rr(c, x + s * 58 - 5, y - 22, 10, 18, 3, '#2a3a58'); ell(c, x + s * 58, y - 24, 36 * Math.abs(Math.cos(TAU * (t * 70 + i * 0.1))) + 6, 5, 0, al('#eaf2fc', 0.9)); } }
};
export const Z0564DroneMosaic: React.FC = () => <Scene bg={BG} draw={DR} />;
