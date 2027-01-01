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
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** baldi cahaya diserah naik ke bukit; baldi bergerak dari tiang ke tiang. Teknik: buku cerita. */
const PO = [[250, 960], [470, 900], [690, 815], [900, 715], [1100, 605], [1290, 490], [1470, 385]] as any[];
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#1a1450', [0.6, '#3a3488'], '#6a5ab0')); const r = mulberry32(7); for (let i = 0; i < 150; i++) { const x = r() * W, y = r() * 760, s = 2 + r() * 5; r() > 0.8 ? poly(c, star(x, y, 4, s * 2.6, s * 0.7), '#ffe8a8') : circ(c, x, y, s * 0.55, al('#fff4d0', 0.8)); } for (let i = 0; i < 6; i++) ell(c, 200 + i * 330, 140 + (i % 3) * 90, 180, 16, 0, al('#8a80d0', 0.22)); path(c, `M0 ${H} L0 880 Q400 760 800 800 T${W} 640 L${W} ${H}Z`, '#2a3a78'); path(c, `M0 ${H} L0 1030 Q300 990 520 930 Q800 850 1080 660 Q1320 480 1560 400 Q1760 370 ${W} 420 L${W} ${H}Z`, '#1f5a4a'); path(c, `M0 ${H} L0 1050 Q300 1020 560 970 Q900 880 1140 720 Q1360 560 1600 480 Q1780 450 ${W} 490 L${W} ${H}Z`, '#2a7058'); for (let i = 0; i < 150; i++) { const x = r() * W, y0 = x < 560 ? 1040 - x * 0.12 : x < 1560 ? lerp(970, 490, (x - 560) / 1000) : 470, y = y0 + 20 + r() * (H - y0); path(c, `M${x - 7} ${y} q3 -16 -5 -26 M${x} ${y} q0 -18 3 -30 M${x + 7} ${y} q-2 -14 7 -22`, null, al(r() > 0.5 ? '#3f9070' : '#184a3e', 0.8), 4); r() > 0.84 && circ(c, x, y - 30, 7, ['#ff9ac0', '#ffe08a', '#a8c8ff'][i % 3]); } };
const DR = (c: any, t: number) => {
  const q = t * 12, k = Math.floor(q), e = q - k, pas = ss(0.25, 0.8, e); // baldi beralih satu tiang setiap langkah
  const Lx = 1690, Ly = 400; glow(c, Lx, Ly - 190, 420, '#ffd86a', 0.75 + 0.15 * wave(t, 4)); rr(c, Lx - 62, Ly - 96, 124, 110, 8, '#4a3a8a'); poly(c, [[Lx - 54, Ly - 96], [Lx + 54, Ly - 96], [Lx + 38, Ly - 150], [Lx - 38, Ly - 150]], '#6a58b0'); circ(c, Lx, Ly - 210, 84, '#ffe48a'); circ(c, Lx, Ly - 210, 64, '#fff6c8'); for (let i = 0; i < 12; i++) { const a = (i / 12) * TAU + TAU * t / 2 * 0 + (TAU / 12) * 2 * t; line(c, [[Lx + Math.cos(a) * 98, Ly - 210 + Math.sin(a) * 98], [Lx + Math.cos(a) * (126 + 10 * wave(t, 4, i / 2)), Ly - 210 + Math.sin(a) * (126 + 10 * wave(t, 4, i / 2))]], '#ffe48a', 9); }
  const am0 = (i: number, b: number) => [PO[i][0] + b * 92, PO[i][1] - 150 - 20 * (1 - Math.abs(b)) + 26], arm = (i: number, b: number) => { const p = am0(i, b), j = b > 0 ? i + 1 : i - 1; if (j < 0 || j > 6) return p; const o = am0(j, b > 0 ? -1 : 1), s = am0(i, b > 0 ? 1 : -1), w = Math.abs(b) ** 2; return [p[0] + ((o[0] - s[0]) / 2) * w, p[1] + ((o[1] - s[1]) / 2) * w]; }; // b -1..1
  const bk = (x: number, y: number, s: number, tilt: number) => at(c, x, y, tilt, s, () => { glow(c, 0, 12, 120, '#ffd86a', 0.9); path(c, 'M-27 6 Q0 -50 27 6', null, '#e8c88a', 5); path(c, 'M-30 4 L30 4 L22 54 L-22 54Z', '#a8683a'); rr(c, -28, 18, 56, 7, 2, '#e8b84a'); rr(c, -25, 38, 50, 7, 2, '#e8b84a'); ell(c, 0, 4, 30, 10, 0, '#fffbd8'); for (let m = 0; m < 3; m++) { const u = fr(t * 12 + m / 3); circ(c, -14 + m * 14, -2 - u * 42, 5 * (1 - u), '#fff0a8'); } });
  const post = (i: number, b: number) => { const [x, y] = PO[i]; rr(c, x - 11, y - 120, 22, 140, 6, '#7a4a30'); rr(c, x - 18, y + 8, 36, 16, 6, '#5a3424'); const h = arm(i, b); path(c, `M${x} ${y - 118} Q${x + b * 30} ${y - 176} ${h[0]} ${h[1]}`, null, '#b87a4a', 13); circ(c, x, y - 120, 25, '#e8b84a'); circ(c, x, y - 124, 17, '#fff0c0'); circ(c, x + 6, y - 124, 7, '#2a1c50'); circ(c, h[0], h[1], 9, '#e8b84a'); };
  const par = (i: number) => (k + i) % 2 === 0; PO.forEach((_, i) => { const has = par(i), b = has ? lerp(-1, 1, pas) : lerp(1, -1, ss(0.1, 0.75, e)); post(i, b); if (has) { const h = arm(i, b); const fade = i === 0 ? ss(0, 0.25, e) : 1; bk(h[0], h[1] + 42, 0.95 * fade + 0.01, 0.25 * Math.sin(pas * TAU)); } }); const last = (k + 6) % 2 === 1 ? e : -1; if (last >= 0) { const a = arm(6, 1), u = ss(0, 0.8, last), x = lerp(a[0], Lx - 10, u), y = lerp(a[1] + 42, Ly - 240, u) - 90 * Math.sin(u * Math.PI); bk(x, y, 0.95 * (1 - ss(0.6, 0.95, last)), u * 1.6); } for (let i = 0; i < 14; i++) { const r = mulberry32(i + 8), u = fr(t * 2 + r()); circ(c, Lx - 90 + r() * 180, Ly - 250 - u * 200, 6 * (1 - u), '#ffe8a8'); }
};
export const Z0578LightBuckets: React.FC = () => <Scene bg={BG} draw={DR} />;
