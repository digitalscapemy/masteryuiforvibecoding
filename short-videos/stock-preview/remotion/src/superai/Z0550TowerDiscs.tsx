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
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** cakera berpindah antara tiga tiang; cakera diangkat dan diletak. Teknik: mainan kayu. */
const ND = 5, MV = (() => { const o: number[][] = [], go = (n: number, a: number, b: number, d: number) => { if (!n) return; go(n - 1, a, d, b); o.push([n - 1, a, b]); go(n - 1, d, b, a); }; go(4, 0, 2, 1); return o; })(), DN = 4;
const KD = ['#e86a6a', '#f2b45a', '#6ab88a', '#5a94d0'];
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#f4ece0', [0.7, '#e0cfb8'], '#c9b294')); c.fillStyle = rad(c, 620, 240, 900, al('#ffffff', 0.6), al('#ffffff', 0)); c.fillRect(0, 0, W, H); c.fillStyle = lin(c, 0, 780, 0, H, '#a8774a', '#6f4828'); c.fillRect(0, 800, W, 280); for (let i = 0; i < 34; i++) { const r = mulberry32(i), y = 806 + r() * 270; c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(600, y + 8 * r(), 1300, y - 8 * r(), W, y + 3); paint(c, null, al(r() > 0.5 ? '#3a2010' : '#d8a878', 0.2), 1 + r() * 3); } sh(c, 960, 950, 900, 50, 0.5); rr(c, 90, 850, 1740, 74, 18, lin(c, 0, 850, 0, 924, '#8f5c36', [0.3, '#6e4224'], '#40230f')); rr(c, 90, 850, 1740, 12, 6, al('#ffd8a8', 0.35)); void ND; };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .52);
  const X = [430, 960, 1490], n = MV.length, T = 0.9, q = clamp(t / T) * n, k = Math.min(n - 1, Math.floor(q)), u = q >= n ? 1 : q - k, ret = ss(0.915, 0.99, t), pg: number[][] = [[3, 2, 1, 0], [], []]; for (let i = 0; i < k; i++) { const [d, a, b] = MV[i]; pg[a].pop(); pg[b].push(d); } const [dm, a, b] = MV[k], DH = 78, by = (i: number) => 850 - i * DH; for (const x of X) { rr(c, x - 15, 330, 30, 525, 14, lin(c, x - 15, 0, x + 15, 0, '#5a3418', [0.35, '#c08a58'], '#4a2a12')); } const disc = (d: number, x: number, y: number) => { const w = 118 + d * 46, kk = KD[d]; rr(c, x - w + 8, y - DH + 12, w * 2, DH - 4, 36, 'rgba(50,25,5,0.28)'); rr(c, x - w, y - DH + 3, w * 2, DH - 5, 36, lin(c, 0, y - DH, 0, y, mix(kk, '#ffffff', 0.5), [0.35, kk], mix(kk, '#3a1a10', 0.45))); rr(c, x - w + 30, y - DH + 13, w * 2 - 60, 10, 5, al('#ffffff', 0.45)); for (let i = 0; i < 4; i++) line(c, [[x - w + 40 + i * 20, y - 20 - i * 7], [x + w - 46 - i * 12, y - 20 - i * 7]], al('#3a1a10', 0.09), 2.5); ell(c, x, y - DH + 8, 24, 5, 0, mix(kk, '#2a1008', 0.55)); };
  const fl: any[] = []; pg.forEach((s, p) => s.forEach((d, i) => { if (d === dm && p === a && i === s.length - 1 && u < 1) return; if (ret > 0 && q >= n) return; fl.push([d, X[p], by(i)]); })); if (q >= n) { [3, 2, 1, 0].forEach((d, i) => { const e = ss(i * 0.06, 0.8 + i * 0.06, ret), x = lerp(X[2], X[0], e), y = by(i) - 430 * Math.sin(e * Math.PI) * (0.55 + 0.45 * ((i + 1) / 4)) - (i * 10) * Math.sin(e * Math.PI); disc(d, x, y); }); } else { fl.forEach((f) => disc(f[0], f[1], f[2])); const y0 = by(pg[a].length - 1), y1 = by(pg[b].length), tp = 300, e1 = ss(0, 0.3, u), e2 = ss(0.28, 0.66, u), e3 = clamp((u - 0.64) / 0.3) ** 2, x = lerp(X[a], X[b], e2), y = u < 0.64 ? lerp(y0, tp, e1) - 26 * Math.sin(e2 * Math.PI) : lerp(tp, y1, e3) - (u > 0.94 ? 6 * Math.sin(((u - 0.94) / 0.06) * Math.PI) : 0); disc(dm, x, y); }
  for (const x of X) { const cov = Math.max(0, 1); void cov; circ(c, x, 330, 20, rad(c, x - 6, 324, 30, '#f0c898', '#8a5a30')); } for (let i = 0; i < n; i++) circ(c, 960 + (i - (n - 1) / 2) * 40, 190, 9, i < q ? al('#e86a6a', 1 - ret) : 'rgba(0,0,0,0)', al('#8a5a30', 0.6), 3);
};
export const Z0550TowerDiscs: React.FC = () => <Scene bg={BG} draw={DR} />;
