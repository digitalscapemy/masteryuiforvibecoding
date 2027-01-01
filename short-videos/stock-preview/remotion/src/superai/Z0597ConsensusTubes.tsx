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
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** bola undi mengisi tiub kaca hingga sepakat; bola jatuh, tiub terisi. Teknik: kaca gradient. */
const TC = ['#ffffff', '#3ad07a', '#8a5af0'], TX_ = [480, 960, 1440];
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#dfe6f4', [0.6, '#c4cfe6'], '#a4b2d2')); c.fillStyle = rad(c, 960, 420, 900, al('#ffffff', 0.75), al('#ffffff', 0)); c.fillRect(0, 0, W, H); c.fillStyle = lin(c, 0, 900, 0, H, '#8a9ac0', '#b4c0dc'); c.fillRect(0, 920, W, 160); c.fillStyle = al('#ffffff', 0.5); c.fillRect(0, 918, W, 4); };
const bl = (c: any, x: number, y: number, k: number, R = 42) => { const K = TC[k]; circ(c, x, y, R, rad(c, x - R * 0.35, y - R * 0.4, R * 1.65, mix(K, '#ffffff', 0.8), [0.35, K === '#ffffff' ? '#eef2fa' : K], mix(K, '#1a1a4a', K === '#ffffff' ? 0.35 : 0.5))); ell(c, x - R * 0.34, y - R * 0.44, R * 0.24, R * 0.14, -0.6, al('#ffffff', 0.9)); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .62);
  // 12 undi: ungu 3, putih 2, hijau 7; kemudian tiub hijau bersinar dan semua dilepas
  const V = [2, 1, 0, 1, 2, 1, 0, 1, 1, 2, 1, 1], cnt = [0, 0, 0], B: any[] = [], win = ss(0.66, 0.72, t) * (1 - ss(0.84, 0.88, t)), out = clamp((t - 0.84) / 0.13), gate = ss(0.82, 0.85, t) * (1 - ss(0.96, 0.99, t)); V.forEach((v, i) => { const col = [0, 1, 2].indexOf(v), slot = cnt[v]++, a = 0.02 + i * 0.05, yT = 838 - slot * 84, x = TX_[col === 1 ? 1 : col === 0 ? 0 : 2], dr = clamp((t - a) / 0.07), fall = dr < 0.72 ? (dr / 0.72) ** 2 : 1 - 0.06 * Math.sin(((dr - 0.72) / 0.28) * Math.PI) * (1 - dr * 0.4); if (t < a) return; const y = lerp(-60, yT, fall) + Math.max(0, out - slot * 0.03) ** 2 * 900; if (y < H + 60) B.push([x, y, v]); }); TX_.forEach((x, i) => { const g = i === 1 ? win : 0; ell(c, x + 16, 934, 130, 20, 0, 'rgba(40,50,100,0.3)'); if (g > 0) { glow(c, x, 560, 430, '#3af08a', g * 0.75); } rr(c, x - 64, 210, 128, 690, 62, lin(c, x - 64, 0, x + 64, 0, al('#ffffff', 0.55), [0.2, al('#c8d8f4', 0.2)], [0.8, al('#a8bce4', 0.25)], al('#ffffff', 0.5))); }); c.save(); c.beginPath(); c.rect(0, 0, W, 921); c.clip(); B.forEach((b) => bl(c, b[0], b[1], b[2])); c.restore(); TX_.forEach((x, i) => { const g = i === 1 ? win : 0; rr(c, x - 64, 200, 128, 700, 30, null, mix('#ffffff', '#3af08a', g), 7); rr(c, x - 64, 200, 128, 700, 30, null, al('#5a6aa0', 0.35), 2.5); ell(c, x, 200, 74, 17, 0, null, mix('#eef4ff', '#3af08a', g), 11); ell(c, x, 200, 74, 17, 0, null, al('#5a6aa0', 0.4), 2.5); rr(c, x - 46, 250, 15, 590, 8, al('#ffffff', 0.6)); rr(c, x + 38, 290, 6, 520, 3, al('#ffffff', 0.45)); for (let m = 1; m < 8; m++) line(c, [[x + 64, 880 - m * 84], [x + 84, 880 - m * 84]], al('#5a6aa0', 0.6), 4); rr(c, x - 92, 886, 184, 44, 12, lin(c, 0, 886, 0, 930, '#ffffff', '#8a98c4')); for (const s of [-1, 1]) rr(c, x + (s < 0 ? -44 - gate * 44 : gate * 44), 890, 44, 12, 4, '#4a5a90'); circ(c, x - 70, 910, 8, TC[i === 0 ? 0 : i === 1 ? 1 : 2], '#4a5a90', 3); circ(c, x + 70, 910, 8, mix('#c8d0e4', '#3af08a', i === 1 ? win : 0), '#4a5a90', 3); }); if (win > 0) for (let i = 0; i < 20; i++) { const r = mulberry32(i), u = fr(t * 6 + r()), a = -Math.PI * r(); circ(c, 960 + Math.cos(a) * (90 + u * 260), 210 + Math.sin(a) * (30 + u * 160) + u * u * 90, 8 * (1 - u) * win, i % 2 ? '#3ad07a' : '#8a5af0'); }
};
export const Z0597ConsensusTubes: React.FC = () => <Scene bg={BG} draw={DR} />;
