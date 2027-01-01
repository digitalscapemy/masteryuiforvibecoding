import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = clamp((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (a: string, b: string, k: number) => { const p = RGB(a), q = RGB(b), j = clamp(k); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * j).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** lengkung perhatian menghubung bar perkataan; lengkung menyala ikut fokus. Teknik: infografik minimal. */
const WD = [90, 150, 60, 210, 110, 70, 180, 130, 84, 160], K = '#1f3fd6', R_ = '#ff6a55';
const BG = (c: any) => { fill(c, '#fbfbfd'); for (let i = 0; i < 49; i++) for (let j = 0; j < 27; j++) circ(c, 24 + i * 39, 30 + j * 40, 1.6, '#dfe2ec'); };
const DR = (c: any, t: number) => {
  const gap = 26, tot = WD.reduce((a, b) => a + b, 0) + gap * 9; let x = (W - tot * 1.12) / 2; const C = WD.map((w) => { const q = [x, w * 1.12]; x += (w + gap) * 1.12; return q; }), y = 800, n = WD.length, f = fr(t) * n, act = WD.map((_, i) => { const d = Math.min(Math.abs(f - i), n - Math.abs(f - i)); return ss(0.72, 0.25, d); });
  for (let a = 0; a < n; a++) if (act[a] > 0.01) for (let b = 0; b < n; b++) if (b !== a) { const r = mulberry32(a * 17 + b * 5 + 3), wt = 0.08 + r() ** 2.2, A = C[a][0] + C[a][1] / 2, B = C[b][0] + C[b][1] / 2, h = 60 + Math.abs(A - B) * 0.38, k = act[a], p = bez([A, y - 44], [A, y - 44 - h * 1.25], [B, y - 44 - h * 1.25], [B, y - 44], 46).slice(0, Math.max(2, Math.ceil(47 * k))); line(c, p, al(wt > 0.5 ? R_ : K, 0.18 + 0.7 * wt * k), 3 + wt * 22 * k); if (k > 0.95 || k > 0.4) { const e = p[p.length - 1]; circ(c, e[0], e[1], 6 + 10 * wt, wt > 0.5 ? R_ : K); } }
  for (let b = 0; b < n; b++) { let s = 0; for (let a = 0; a < n; a++) if (a !== b) { const r = mulberry32(a * 17 + b * 5 + 3); s += act[a] * (0.08 + r() ** 2.2); } const [q, w] = C[b], k = act[b], h = mix(mix('#c9cfe2', K, clamp(s * 0.9)), R_, k); rr(c, q, y - 34 - 8 * k, w, 68, 34, h); rr(c, q + 18, y - 5 - 8 * k, w - 36, 10, 5, al('#ffffff', 0.9)); const hh = 12 + 120 * clamp(s + k * 0.3); rr(c, q + w / 2 - 15, y + 66, 30, 130, 15, '#eceef6'); rr(c, q + w / 2 - 15, y + 66 + 130 - hh, 30, hh, 15, h); }
};
export const Z0417AttentionArcs: React.FC = () => <Scene bg={BG} draw={DR} />;
