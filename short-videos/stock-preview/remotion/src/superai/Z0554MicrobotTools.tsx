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
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** mikrobot berkumpul jadi gear, kunci dan roda; zarah bertukar bentuk. Teknik: simulasi zarah. */
const SH_ = (() => { const N = 5200, G: ((x: number, y: number) => boolean)[] = [(x, y) => { const d = Math.hypot(x, y), a = Math.atan2(y, x), R = Math.cos(a * 10) > 0.05 ? 0.98 : 0.8; return d < R && d > 0.34 && !(d < 0.66 && d > 0.44 && Math.cos(a * 5) > 0.1); }, (x, y) => { const X = (x + y) * 0.707, Y = (y - x) * 0.707; const h = (a: number, s: number) => { const d = Math.hypot(X - a, Y); return d < 0.34 && !(Math.abs(Y) < 0.15 && (X - a) * s > -0.02); }; return (Math.abs(Y) < 0.135 && Math.abs(X) < 0.66) || h(-0.84, -1) || h(0.84, 1); }, (x, y) => { const d = Math.hypot(x, y); if (d > 0.98) return false; if (d > 0.78 || d < 0.17) return true; const a = ((Math.atan2(y, x) + TAU) % (TAU / 7)) - TAU / 14; return Math.abs(Math.sin(a) * d) < 0.05; }, (x, y) => { const d = Math.hypot(x + 0.5, y); if (d < 0.46) return d > 0.2; return Math.abs(y) < 0.1 && x > -0.2 && x < 0.98 || (x > 0.55 && x < 0.69 && y > 0 && y < 0.36) || (x > 0.8 && x < 0.95 && y > 0 && y < 0.44); }]; return G.map((g, k) => { const r = mulberry32(k + 5), o: number[][] = []; while (o.length < N) { const x = r() * 2.6 - 1.3, y = r() * 2.6 - 1.3; if (g(x, y)) o.push([x, y]); } return o.sort((a, b) => Math.atan2(a[1], a[0]) - Math.atan2(b[1], b[0])); }); })();
const BG = (c: any) => { fill(c, rad(c, 1180, 540, 1200, '#3a1a4a', [0.5, '#1c0d2c'], '#0a0512')); };
const DR = (c: any, t: number) => {
  const q = fr(t + 0.1) * 4, k = Math.floor(q), e = q - k, A = SH_[k], B = SH_[(k + 1) % 4], S = 430, X = 1180, Y = 540; glow(c, X, Y, 620, '#ff8a3a', 0.14); const spn = [1, 0, 1, 0]; for (let i = 0; i < A.length; i++) { const r = mulberry32(i), d = r() * 0.34, m = ss(0.5 + d * 0.5, 0.82 + d * 0.5, e), a = A[i], b = B[i], ra = spn[k] * TAU * (e - 0.5) * 0.35 * (1 - m), rb = spn[(k + 1) % 4] * TAU * -0.5 * 0.35 * m + spn[(k + 1) % 4] * 0, ax = a[0] * Math.cos(ra) - a[1] * Math.sin(ra), ay = a[0] * Math.sin(ra) + a[1] * Math.cos(ra), bx = b[0] * Math.cos(rb / Math.max(m, 0.001) * 1) - b[1] * Math.sin(rb / Math.max(m, 0.001)), by = b[0] * Math.sin(rb / Math.max(m, 0.001)) + b[1] * Math.cos(rb / Math.max(m, 0.001)), sw = Math.sin(m * Math.PI), an = r() * TAU + m * 5, x = X + (lerp(ax, bx, m) + Math.cos(an) * sw * (0.16 + r() * 0.5)) * S, y = Y + (lerp(ay, by, m) + Math.sin(an) * sw * (0.16 + r() * 0.4)) * S + 2 * Math.sin(TAU * (t * 4 + r())); const L = r(), s = 2.6 + L * 3.4 - sw * 0.8; c.fillStyle = mix(mix('#8a2f3a', '#ff9a3a', L), '#fff0c0', clamp(sw * 0.5 + (L > 0.93 ? 0.6 : 0))); c.fillRect(x - s / 2, y - s / 2, s, s); }
  for (let i = 0; i < 90; i++) { const r = mulberry32(i + 900), a = r() * TAU + TAU * t * (r() > 0.5 ? 1 : -1), d = 480 + r() * 260, x = X + Math.cos(a) * d, y = Y + Math.sin(a) * d * 0.8; circ(c, x, y, 1.5 + r() * 2.4, al('#ffb06a', 0.35 + 0.4 * wave(t, 3, r()))); } for (let i = 0; i < 4; i++) { const on = i === (e > 0.72 ? (k + 1) % 4 : k); rr(c, 150 + i * 74, 960, 54, 9, 4, on ? '#ff9a3a' : al('#ff9a3a', 0.22)); }
};
export const Z0554MicrobotTools: React.FC = () => <Scene bg={BG} draw={DR} />;
