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
const lin = (c: any, x0: number, y0: number, x1: number, y1: number, ...s: any[]) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rad = (c: any, x: number, y: number, r: number, ...s: any[]) => stops(c.createRadialGradient(x, y, 0, x, y, r), s);
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const star = (x: number, y: number, n: number, R: number, q: number, a = 0) => Array.from({length: n * 2}, (_, i) => { const r = i % 2 ? q : R, u = a + (i * Math.PI) / n; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const ngon = (x: number, y: number, n: number, R: number, a = 0) => Array.from({length: n}, (_, i) => [x + Math.cos(a + (i * TAU) / n) * R, y + Math.sin(a + (i * TAU) / n) * R]);
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** kotak mainan pengisih bentuk; bentuk jatuh ke lubang yang betul. Teknik: mainan kayu. */
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#fdf0dc', '#f4dcc0')); for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) { const x = 110 + i * 220 + (j % 2) * 110, y = 90 + j * 170; path(c, 'M0 0', null); poly(c, star(x, y, 5, 22, 10, -Math.PI / 2), al('#f0b88a', 0.35)); } c.fillStyle = lin(c, 0, 760, 0, H, '#d8a870', '#b07e48'); c.fillRect(0, 780, W, 300); for (let i = 0; i < 22; i++) { const r = mulberry32(i); line(c, [[0, 790 + r() * 280], [W, 790 + r() * 280]], al('#7a4a20', 0.14), 2); } sh(c, 800, 910, 600, 80, 0.3, '#5a2f10'); };
const KS = ['#e0463a', '#3f7fd0', '#f2b430', '#4aa860'];
const shp = (I: (x: number, y: number, z: number) => number[], k: number, cx: number, cy: number, z: number, r: number, a = 0) => Array.from({length: k === 0 ? 32 : k === 1 ? 4 : k === 2 ? 3 : 12}, (_, i) => { const n = k === 0 ? 32 : k === 1 ? 4 : k === 2 ? 3 : 12, q = (i / n) * TAU + (k === 1 ? Math.PI / 4 : k === 2 ? 0.26 : 0) + a, R = k === 1 ? r * 1.25 : k === 2 ? r * 1.3 : k === 3 ? (i % 2 ? r * 0.62 : r * 1.25) : r; return I(cx + Math.cos(q) * R, cy + Math.sin(q) * R, z); });
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .08);
  const s = 100, I = (x: number, y: number, z: number) => [800 + (x - y) * s * 0.9, 560 + (x + y) * s * 0.42 - z * s * 0.95], PO = [[1.05, 1.05], [3.05, 1.05], [1.05, 3.05], [3.05, 3.05]], HO = 2.0; const q = t * 4, k = Math.floor(fr(t) * 4), u = q - Math.floor(q), od = [3, 0, 2, 1], now = od[k]; const face = (p: any[], a: string, b: string) => poly(c, p, lin(c, p[0][0], p[0][1], p[2][0], p[2][1], a, b), '#8a5a2a', 3);
  sh(c, 800, 890, 540, 80, 0.45, '#5a2f10'); face([I(0, 4.1, 0), I(4.1, 4.1, 0), I(4.1, 4.1, HO), I(0, 4.1, HO)].map((m) => [m[0], m[1]]), '#e8c08a', '#c8945a'); face([I(4.1, 0, 0), I(4.1, 4.1, 0), I(4.1, 4.1, HO), I(4.1, 0, HO)], '#c8945a', '#9a6a38'); for (let i = 1; i < 6; i++) { line(c, [I(0, 4.1, i * HO / 6), I(4.1, 4.1, i * HO / 6)], al('#8a5a2a', 0.18), 3); line(c, [I(4.1, 0, i * HO / 6), I(4.1, 4.1, i * HO / 6)], al('#5a3414', 0.2), 3); }
  // tingkap depan: bentuk di dalam
  const wn = [I(0.7, 4.1, 0.35), I(3.4, 4.1, 0.35), I(3.4, 4.1, 1.55), I(0.7, 4.1, 1.55)]; poly(c, wn, '#6a4020', '#8a5a2a', 5); clip(c, () => { c.beginPath(); wn.forEach((m, i) => (i ? c.lineTo(m[0], m[1]) : c.moveTo(m[0], m[1]))); c.closePath(); }, () => { for (let i = 0; i < 9; i++) { const r = mulberry32(i + 3), x = 0.9 + r() * 2.3, p = I(x, 4.1, 0.4 + Math.floor(i / 5) * 0.36), kk = i % 4; at(c, p[0], p[1] - 18, r() * 2, 1, () => { const h = KS[kk]; if (kk === 0) circ(c, 0, 0, 30, h); else if (kk === 1) rr(c, -28, -28, 56, 56, 5, h); else if (kk === 2) poly(c, ngon(0, 0, 3, 38), h); else poly(c, star(0, 0, 6, 36, 20), h); }); } const g = Math.exp(-(((u - 0.72) / 0.05) ** 2)); c.fillStyle = al('#fff0c0', 0.5 * g); c.fillRect(300, 400, 1000, 600); });
  face([I(0, 0, HO), I(4.1, 0, HO), I(4.1, 4.1, HO), I(0, 4.1, HO)], '#f8dcae', '#e4b87c'); PO.forEach(([x, y], i) => { poly(c, shp(I, i, x, y, HO, 0.62), '#4a2c14'); poly(c, shp(I, i, x, y, HO, 0.62), null, mix(KS[i], '#ffffff', i === now ? 0.3 * (1 + wave(t, 12)) : 0), 9); });
  // blok jatuh: cuba lubang salah dahulu, kemudian betul
  const wr = (now + 1) % 4, H1 = PO[wr], H2 = PO[now]; let x, y, z, a = 0; if (u < 0.28) { const e = u / 0.28; x = H1[0]; y = H1[1]; z = lerp(7.4, HO, e * e); a = (1 - e) * 2.4; } else if (u < 0.56) { const e = (u - 0.28) / 0.28; x = lerp(H1[0], H2[0], ss(0.1, 0.9, e)); y = lerp(H1[1], H2[1], ss(0.1, 0.9, e)); z = HO + 1.9 * Math.sin(e * Math.PI * 0.72) ; a = -e * 2.1 * (now === 0 ? 0 : 1); } else { const e = (u - 0.56) / 0.2; x = H2[0]; y = H2[1]; z = HO + 1.9 * Math.sin(Math.PI * 0.72) * Math.max(0, 1 - e * e * 1.4) - Math.max(0, e - 0.84) * 9; a = lerp(-2.1 * (now === 0 ? 0 : 1), [0, -TAU / 4, -TAU / 3, -TAU / 6 * 2][now], Math.min(1, e * 2)); } const h = 0.95; if (z > HO - h - 0.1) { const zb = Math.max(HO, z), zt = z + h; if (zt > HO) { const A = shp(I, now, x, y, zb, 0.56, a), B = shp(I, now, x, y, zt, 0.56, a), K = KS[now], sd = clamp(1 - (z - HO) / 4); const S0 = shp(I, now, x, y, HO + 0.01, 0.56, a); if (z > HO) poly(c, S0, `rgba(60,30,10,${0.4 * sd})`); const n = A.length, F = A.map((m, i) => { const j = (i + 1) % n; return [(m[1] + A[j][1]) / 2, i, j]; }).sort((p, r) => p[0] - r[0]); F.forEach(([, i, j]) => { const dx = A[j][0] - A[i][0]; poly(c, [A[i], A[j], B[j], B[i]], mix(K, '#2a0f10', 0.18 + 0.32 * clamp(0.5 + dx / (n > 20 ? 30 : 240)) * (n > 20 ? 1 : 1)), undefined, 1); }); poly(c, B, mix(K, '#ffffff', 0.25)); poly(c, shp(I, now, x, y, zt, 0.38, a), null, al('#ffffff', 0.35), 5); } }
  if (u > 0.27 && u < 0.4) { const g = (u - 0.27) / 0.13, p = I(H1[0], H1[1], HO + 0.3); for (let i = 0; i < 6; i++) { const q2 = -Math.PI * (0.1 + i * 0.16); line(c, [[p[0] + Math.cos(q2) * (80 + 40 * g), p[1] + Math.sin(q2) * (60 + 40 * g)], [p[0] + Math.cos(q2) * (110 + 60 * g), p[1] + Math.sin(q2) * (84 + 60 * g)]], al('#e0463a', 1 - g), 9); } } if (u > 0.74) { const g = (u - 0.74) / 0.26, p = I(H2[0], H2[1], HO + 0.1); for (let i = 0; i < 14; i++) { const q2 = -Math.PI * (i / 13); poly(c, star(p[0] + Math.cos(q2) * 250 * g, p[1] + Math.sin(q2) * 280 * g + 130 * g * g, 5, 17 * (1 - g), 8 * (1 - g), g * 5), KS[i % 4]); } } for (const [xx, yy, kk] of [[1420, 880, 1], [1580, 930, 0], [1700, 850, 2]] as any[]) { sh(c, xx + 10, yy + 48, 74, 14, 0.35, '#5a2f10'); if (kk === 0) { circ(c, xx, yy, 50, rad(c, xx - 16, yy - 18, 84, '#ff9a8a', KS[0], '#7a1a18')); } else if (kk === 1) { rr(c, xx - 48, yy - 48, 96, 96, 10, lin(c, xx - 48, yy - 48, xx + 48, yy + 48, '#7ab0f0', KS[1])); } else poly(c, [[xx - 56, yy + 48], [xx + 56, yy + 48], [xx, yy - 50]], lin(c, xx, yy - 50, xx, yy + 48, '#ffdc8a', KS[2])); }
};
export const Z0545ShapeSorter: React.FC = () => <Scene bg={BG} draw={DR} />;
