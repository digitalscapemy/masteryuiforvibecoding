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
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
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

/** suar di puncak bukit menyala berantai; suar menyala bergilir. Teknik: low-poly. */
const PK_ = [[170, 660, 0.5], [480, 560, 0.62], [790, 640, 0.7], [1120, 500, 0.85], [1460, 610, 0.95], [1770, 470, 1.15]] as any[];
const BG = (c: any) => { fill(c, '#1f3670'); const r = mulberry32(6); for (let y = 0; y < 8; y++) for (let x = -1; x < 13; x++) { const j = (a: number, b: number) => { const q = mulberry32(a * 31 + b * 7 + 3); return [a * 160 + (q() - 0.5) * 70, b * 110 + (b ? (q() - 0.5) * 46 : -6)]; }, A = j(x, y), B = j(x + 1, y), C = j(x + 1, y + 1), D = j(x, y + 1), k = y / 8; poly(c, [A, B, D], mix(mix('#1a2f66', '#6a5a9a', k), '#f0946a', Math.max(0, k - 0.45) * 1.5 + r() * 0.05), null); poly(c, [B, C, D], mix(mix('#1f3670', '#70609e', k), '#f0946a', Math.max(0, k - 0.45) * 1.5 + r() * 0.05), null); } const mt_ = (px: number, py: number, w: number, k: string, kd: string) => { const b = 1100, n = 7, L: any[] = [[px, py]], R: any[] = [[px, py]], M: any[] = [[px, py]]; for (let i = 1; i <= n; i++) { const v = i / n; L.push([px - w * v + (r() - 0.5) * 34, lerp(py, b, v)]); R.push([px + w * v + (r() - 0.5) * 34, lerp(py, b, v)]); M.push([px + (r() - 0.5) * w * 0.3 * v + w * 0.1, lerp(py, b, v) + 20]); } for (let i = 0; i < n; i++) { poly(c, [L[i], M[i], M[i + 1]], mix(k, '#ffffff', r() * 0.1)); poly(c, [L[i], M[i + 1], L[i + 1]], mix(k, '#000018', r() * 0.12)); poly(c, [M[i], R[i], R[i + 1]], mix(kd, '#000018', r() * 0.14)); poly(c, [M[i], R[i + 1], M[i + 1]], mix(kd, '#ffffff', r() * 0.06)); } poly(c, [L[1], [px, py], M[1]], '#e8f0ff'); poly(c, [[px, py], R[1], M[1]], '#a8b4dc'); }; PK_.forEach(([x, y, s], i) => mt_(x, y, 330 + s * 140, mix('#5a6ab0', '#2f4484', i / 5), mix('#34407e', '#182654', i / 5))); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .4);
  const q = fr(t) * 8; PK_.forEach(([x, y, s], i) => { const on = ss(i * 0.85, i * 0.85 + 0.35, q) * (1 - ss(6.6 + i * 0.15, 7 + i * 0.15, q)), fl = 1 + 0.12 * wave(t, 20, i * 0.3) + 0.08 * wave(t, 33, i * 0.2), fl2 = on * fl; at(c, x, y + 8, 0, s, () => { poly(c, [[-30, 26], [30, 26], [20, -44], [-20, -44]], '#3a3050'); poly(c, [[0, 26], [30, 26], [20, -44], [0, -44]], '#241c3a'); poly(c, [[-38, -44], [38, -44], [26, -64], [-26, -64]], '#5a4a70'); if (fl2 > 0.02) { glow(c, 0, -110, 330 * fl2, '#ff9a3a', 0.85); glow(c, 0, -100, 130 * fl2, '#ffe08a', 0.9); const f = (w: number, h: number, k: string, k2: string) => { const sw = 9 * wave(t, 10, i * 0.2); poly(c, [[-w, -62], [-w * 0.7 + sw * 0.4, -62 - h * 0.5], [sw, -62 - h], [0, -62]], k); poly(c, [[w, -62], [w * 0.7 + sw * 0.4, -62 - h * 0.55], [sw, -62 - h], [0, -62]], k2); }; f(32 * fl2, 118 * fl2, '#ff8a2a', '#e85a1a'); f(20 * fl2, 76 * fl2, '#ffd05a', '#ffae2a'); f(10 * fl2, 42 * fl2, '#fff6c8', '#ffe89a'); for (let m = 0; m < 6; m++) { const u = fr(t * 8 + m / 6 + i * 0.1); poly(c, [[-20 + m * 8, -130 - u * 130], [-14 + m * 8, -138 - u * 130], [-12 + m * 8, -128 - u * 130]], al('#ffc86a', on * (1 - u))); } } else circ(c, 0, -70, 6, '#7a5a5a'); }); if (i < 5) { const u = (q - i * 0.85 - 0.3) / 0.55; if (u > 0 && u < 1) { const n = PK_[i + 1], ax = x, ay = y - 90 * s, bx = n[0], by = n[1] - 70 * n[2], X = lerp(ax, bx, u), Y = lerp(ay, by, u) - 80 * Math.sin(u * Math.PI); for (let k = 0; k < 8; k++) { const v = Math.max(0, u - k * 0.035); circ(c, lerp(ax, bx, v), lerp(ay, by, v) - 80 * Math.sin(v * Math.PI), (9 - k) * Math.sin(u * Math.PI), al('#ffd88a', 1 - k * 0.11)); } glow(c, X, Y, 70, '#ffb04a', Math.sin(u * Math.PI)); } } });
};
export const Z0582BeaconChain: React.FC = () => <Scene bg={BG} draw={DR} />;
