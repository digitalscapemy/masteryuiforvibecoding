import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, pulse, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** seratus ejen kecil membentuk mandala; ejen bergerak antara corak. Teknik: generatif geometri. */
const MP: number[][][] = (() => { const N = 100, f = (g: (i: number) => number[]) => Array.from({length: N}, (_, i) => g(i)); const ringOf = (i: number): [number, number, number] => (i < 10 ? [0, i, 10] : i < 30 ? [1, i - 10, 20] : i < 60 ? [2, i - 30, 30] : [3, i - 60, 40]); return [f((i) => { const [r, m, n] = ringOf(i); return [[110, 220, 335, 450][r], (m / n) * TAU]; }), f((i) => { const [r, m, n] = ringOf(i), a = (m / n) * TAU; return [[90, 215, 330, 430][r] * (1 + 0.2 * Math.cos(a * 10)), a + 0.0]; }), f((i) => { const [r, m, n] = ringOf(i), a = (m / n) * TAU; return [[130, 230, 320, 440][r] + (m % 2 ? 1 : -1) * [20, 36, 30, 40][r], a + [0.1, -0.1, 0.1, -0.1][r]]; }), f((i) => { const [r, m, n] = ringOf(i), a = (m / n) * TAU, q = ((a * 5) / TAU) % 1; return [[100, 200, 320, 440][r] * (0.82 + 0.26 * Math.abs(q - 0.5) * 2), a + [0, 0.15, 0, 0.1][r]]; })]; })();
const BG = (c: any) => { fill(c, rad(c, 960, 540, 1150, '#a81f34', [0.5, '#7a1226'], '#3f0614')); for (let i = 0; i < 40; i++) { const a = (i / 40) * TAU; line(c, [[960 + Math.cos(a) * 560, 540 + Math.sin(a) * 560], [960 + Math.cos(a) * 1200, 540 + Math.sin(a) * 1200]], al('#e8b84a', 0.14), 3); for (let m = 0; m < 6; m++) circ(c, 960 + Math.cos(a + (m % 2) * 0.0785) * (600 + m * 105), 540 + Math.sin(a + (m % 2) * 0.0785) * (600 + m * 105), 5 + m * 1.6, al('#f4d890', 0.22)); } circ(c, 960, 540, 524, null, al('#e8b84a', 0.5), 4); circ(c, 960, 540, 538, null, al('#e8b84a', 0.3), 2); };
const DR = (c: any, t: number) => {
  const q = fr(t) * 4, k = Math.floor(q), e = q - k, A = MP[k], B = MP[(k + 1) % 4], ro = (r: number) => (r % 2 ? -1 : 1) * (TAU / [10, 10, 10, 10][r]) * t, rg = (i: number) => (i < 10 ? 0 : i < 30 ? 1 : i < 60 ? 2 : 3), P = A.map((a, i) => { const r = rg(i), m = ss(0.3 + r * 0.06, 0.74 + r * 0.06, e), R = lerp(a[0], B[i][0], m), an = lerp(a[1], B[i][1], m) + ro(r) + (Math.sin(m * Math.PI) * 0.16) * (r % 2 ? 1 : -1); return [960 + Math.cos(an) * R, 540 + Math.sin(an) * R, an, r, i]; }); const nb = [[0, 10], [10, 20], [30, 30], [60, 40]]; nb.forEach(([s, n], r) => { const pts = P.slice(s, s + n); poly(c, pts.map((p) => [p[0], p[1]]), null, al('#f0c860', 0.55), 3); for (let i = 0; i < n; i += 1) { const j = (i + [3, 4, 5, 6][r]) % n; path(c, `M${pts[i][0]} ${pts[i][1]} Q${lerp(960, (pts[i][0] + pts[j][0]) / 2, 0.72)} ${lerp(540, (pts[i][1] + pts[j][1]) / 2, 0.72)} ${pts[j][0]} ${pts[j][1]}`, null, al('#f4d890', 0.26), 2.2); } }); P.forEach(([x, y, a, r, i]) => { const pl = pulse(t * 4, fr(r * 0.22), 0.14), s = [20, 21, 20, 22][r] * (1 + 0.3 * pl), K = ['#fff4dc', '#f0b83a', '#fff4dc', '#f0b83a'][r]; at(c, x, y, a, 1, () => { path(c, `M${s * 1.45} 0 Q${s * 0.3} ${-s * 0.95} ${-s} 0 Q${s * 0.3} ${s * 0.95} ${s * 1.45} 0Z`, K, '#5a0c1c', 2.5); circ(c, s * 0.1, 0, s * 0.3, r % 2 ? '#8a1428' : '#d83a4a'); circ(c, -s * 1.35, 0, s * 0.22, al(K, 0.8)); }); void i; }); for (let i = 0; i < 10; i++) { const a = (i / 10) * TAU - TAU * t / 10 * 2; at(c, 960, 540, a, 1, () => path(c, 'M14 0 Q42 -24 70 0 Q42 24 14 0Z', i % 2 ? '#f0b83a' : '#fff4dc', '#5a0c1c', 2.5)); } circ(c, 960, 540, 20, '#d83a4a', '#fff4dc', 5); glow(c, 960, 540, 170, '#ffd88a', 0.4 + 0.2 * wave(t, 4)); for (let i = 0; i < 2; i++) { const u = fr(t * 4 + i / 2); circ(c, 960, 540, 60 + u * 460, null, al('#ffe8b0', 0.35 * (1 - u)), 4); }
};
export const Z0600AgentMandala: React.FC = () => <Scene bg={BG} draw={DR} />;
