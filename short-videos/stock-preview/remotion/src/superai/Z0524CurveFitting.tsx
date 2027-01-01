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
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** lengkung kapur menyesuaikan titik; lengkung bergerak ke padanan. Teknik: papan kapur. */
const PT = Array.from({length: 17}, (_, i) => { const r = mulberry32(i * 5 + 2), x = (i + 0.5) / 17; return [x, 0.5 + 0.3 * Math.sin(x * TAU * 1.15 - 0.6) + (r() - 0.5) * 0.15]; });
const X0 = 300, X1 = 1640, Y0 = 880, YH = 640, sx = (x: number) => lerp(X0, X1, x), sy = (y: number) => Y0 - y * YH;
const MD_ = [(x: number) => 0.25 + 0.3 * x, (x: number) => 0.9 - 1.5 * (x - 0.45) ** 2 * 1.9, (x: number) => 0.5 + 0.3 * Math.sin(x * TAU * 1.15 - 0.6), (x: number) => { let s = 0, w = 0; PT.forEach(([a, b]) => { const k = Math.exp(-(((x - a) / 0.021) ** 2)); s += k * b; w += k; }); return w > 1e-6 ? s / w + 0.12 * Math.sin(x * 107) * Math.exp(-w * 3) : 0.5; }];
const chk = (c: any, p: any[], h: string, w: number, sd: number, a = 1) => { line(c, p, al(h, 0.55 * a), w); const r = mulberry32(sd); for (let i = 0; i < p.length - 1; i++) for (let m = 0; m < 2; m++) { const u = r(); c.fillStyle = al(h, a * (0.3 + r() * 0.6)); c.fillRect(lerp(p[i][0], p[i + 1][0], u) + (r() - 0.5) * w * 1.3, lerp(p[i][1], p[i + 1][1], u) + (r() - 0.5) * w * 1.3, 2 + r() * 3, 2 + r() * 3); } };
const BG = (c: any) => { fill(c, '#1d1f22'); const r = mulberry32(6); for (let i = 0; i < 100; i++) ell(c, r() * W, r() * H, 200 + r() * 300, 24 + r() * 60, 0.5 - r() * 0.3, al('#e8ecf0', 0.022)); grain(c, 9000, '#ffffff', 0.12, 2); const s = (a: number[], b: number[]) => Array.from({length: 90}, (_, i) => [lerp(a[0], b[0], i / 89) + r() * 1.5, lerp(a[1], b[1], i / 89) + r() * 1.5]); chk(c, s([X0 - 40, Y0 + 30], [X1 + 60, Y0 + 30]), '#f4f2ea', 7, 1); chk(c, s([X0 - 40, Y0 + 30], [X0 - 40, 150]), '#f4f2ea', 7, 2); chk(c, s([X1 + 60, Y0 + 30], [X1 + 30, Y0 + 12]), '#f4f2ea', 7, 3); chk(c, s([X1 + 60, Y0 + 30], [X1 + 30, Y0 + 48]), '#f4f2ea', 7, 4); chk(c, s([X0 - 40, 150], [X0 - 58, 180]), '#f4f2ea', 7, 5); chk(c, s([X0 - 40, 150], [X0 - 22, 180]), '#f4f2ea', 7, 6); PT.forEach(([x, y], i) => { const X = sx(x), Y = sy(y); chk(c, s([X - 15, Y - 15], [X + 15, Y + 15]).slice(0, 30).map((p, q) => [X - 15 + q, Y - 15 + q]), '#8fd8f0', 7, i + 10); chk(c, Array.from({length: 30}, (_, q) => [X + 15 - q, Y - 15 + q]), '#8fd8f0', 7, i + 40); }); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .64);
  const q = fr(t) * 5, O = [0, 1, 3, 2, 2], k = Math.floor(q), A = MD_[O[k]], B = MD_[O[(k + 1) % 5]], e = ss(0.45, 1, q - k), f = (x: number) => lerp(A(x), B(x), e) + (e > 0 && e < 1 ? 0.03 * Math.sin(e * Math.PI) * Math.sin(x * 22 + q * 9) : 0); const good = O[k] === 2 ? (O[(k + 1) % 5] === 2 ? 1 : 1 - e) : O[(k + 1) % 5] === 2 ? e : 0, col = mix('#ff8aa8', '#9ff0a0', good); let er = 0; PT.forEach(([x, y], i) => { const d = y - f(x); er += Math.abs(d); chk(c, Array.from({length: 10}, (_, m) => [sx(x), sy(lerp(f(x), y, m / 9))]), '#f4d06a', 4, i + 80, 0.8); }); const p = Array.from({length: 261}, (_, i) => { const x = i / 260; return [sx(x), sy(clamp(f(x), -0.02, 1.12))]; }); chk(c, p, col, 11, 7);
  const ev = clamp(er / 17 * 4), lv = lerp(0.1, 1, ev); const bar = Array.from({length: 60}, (_, i) => [1780, Y0 - (i / 59) * 420 * lv]); chk(c, bar, '#f4d06a', 34, 9); const fr_ = [[1752, Y0], [1752, Y0 - 430], [1808, Y0 - 430], [1808, Y0], [1752, Y0]]; for (let i = 0; i < 4; i++) chk(c, Array.from({length: 40}, (_, m) => [lerp(fr_[i][0], fr_[i + 1][0], m / 39), lerp(fr_[i][1], fr_[i + 1][1], m / 39)]), '#f4f2ea', 5, 20 + i); if (good > 0.5) { const g = (good - 0.5) * 2; chk(c, [...Array.from({length: 12}, (_, i) => [1490 + i * 2.6, 230 + i * 3]), ...Array.from({length: 24}, (_, i) => [1521 + i * 3.4, 263 - i * 4.4])], '#9ff0a0', 14, 55, g); }
};
export const Z0524CurveFitting: React.FC = () => <Scene bg={BG} draw={DR} />;
