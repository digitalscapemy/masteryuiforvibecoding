import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const stops = (g: any, s: any[]) => { s.forEach((v, i) => (Array.isArray(v) ? g.addColorStop(v[0], v[1]) : g.addColorStop(i / (s.length - 1), v))); return g; };
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** corak pasir getaran pada plat logam; pasir berpindah antara corak. Teknik: simulasi zarah. */
const MD = [[3, 5, 1], [2, 7, -1], [4, 6, 1], [5, 8, -1]], f_ = (x: number, y: number, k: number) => { const [m, n, s] = MD[k]; return Math.cos(m * Math.PI * x) * Math.cos(n * Math.PI * y) + s * Math.cos(n * Math.PI * x) * Math.cos(m * Math.PI * y); };
const NP = 6500, PS: number[][][] = MD.map((_, k) => { const o: number[][] = []; for (let i = 0; i < NP; i++) { const r = mulberry32(i * 3 + 1); let x = r(), y = r(); for (let q = 0; q < 16; q++) { const e = 0.004, v = f_(x, y, k), gx = (f_(x + e, y, k) - f_(x - e, y, k)) / (2 * e), gy = (f_(x, y + e, k) - f_(x, y - e, k)) / (2 * e), g2 = gx * gx + gy * gy + 4; x = clamp(x - (v * gx) / g2 * 0.75, 0.01, 0.99); y = clamp(y - (v * gy) / g2 * 0.75, 0.01, 0.99); } o.push([x + (r() - 0.5) * 0.013, y + (r() - 0.5) * 0.013]); } return o; });
const Q = (x: number, y: number, z = 0) => { const u = x - 0.5, v = y - 0.5, d = 1.55 + v * -0.5, k = 1180 / d; return [1180 + u * k * 0.98, 560 + v * k * 0.7 - z]; };
const BG = (c: any) => { fill(c, rad(c, 1150, 380, 1300, '#3a3038', [0.6, '#1c181e'], '#0a090c')); sh(c, 1190, 960, 700, 90, 0.8); for (let k = 14; k >= 0; k--) poly(c, [[0, 0], [1, 0], [1, 1], [0, 1]].map(([x, y]) => { const p = Q(x, y); return [p[0], p[1] + k * 1.6]; }), k ? '#5a3a22' : lin(c, 800, 200, 1600, 900, '#8a5a3a', [0.35, '#3a241c'], [0.6, '#6a4028'], '#23150f'), k ? undefined : '#d89a5a', 3); rr(c, 1160, 870, 44, 185, 6, lin(c, 1160, 0, 1204, 0, '#4a4650', '#9a96a4', '#3a3640')); rr(c, 1060, 1030, 244, 60, 14, '#2a2830'); };
const DR = (c: any, t: number) => {
  const n = MD.length, q = fr(t) * n, k = Math.floor(q), e = q - k, mv = ss(0.66, 0.98, e), buzz = Math.sin(Math.PI * clamp((e - 0.6) / 0.4)), A = PS[k], B = PS[(k + 1) % n]; for (let i = 0; i < NP; i++) { const r = mulberry32(i + 9), d = r() * 0.3, m = clamp((mv - d) / 0.7), z = Math.abs(Math.sin(t * TAU * (60 + Math.floor(r() * 30)) + i)) * buzz * 26 * r(), j = (1 - buzz) * 0 + buzz * 0.012, p = Q(lerp(A[i][0], B[i][0], m) + Math.sin(i + t * TAU * 40) * j, lerp(A[i][1], B[i][1], m) + Math.cos(i * 2 + t * TAU * 40) * j, z), s = 2.4 + r() * 2.2; c.fillStyle = al(mix('#f6e2b8', '#c9a06a', r()), 0.92); c.fillRect(p[0], p[1], s, s); }
  for (let i = 0; i < 4; i++) { const u = fr(t * 8 + i / 4); ell(c, 1182, 1060, 130 + u * 260, 24 + u * 46, 0, null, al('#e8a05a', (0.25 + 0.5 * buzz) * (1 - u)), 4); }
};
export const Z0488ChladniSand: React.FC = () => <Scene bg={BG} draw={DR} />;
