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
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const clip = (c: any, shape: () => void, fn: () => void) => { c.save(); shape(); c.clip(); fn(); c.restore(); };
const sh = (c: any, x: number, y: number, rx: number, ry: number, a = 0.35, h = '#000000') => at(c, x, y, 0, [1, ry / rx], () => { c.fillStyle = rad(c, 0, 0, rx, al(h, a), [0.5, al(h, a * 0.6)], al(h, 0)); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
const smooth = (c: any, p: any[], f?: any, s?: any, w?: number, closed = true) => { const n = p.length, m = (i: number) => { const a = p[i % n], b = p[(i + 1) % n]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }; c.beginPath(); if (closed) { c.moveTo(...m(0)); for (let i = 1; i <= n; i++) { const e = m(i); c.quadraticCurveTo(p[i % n][0], p[i % n][1], e[0], e[1]); } c.closePath(); } else { c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < n - 1; i++) { const e = i === n - 2 ? p[n - 1] : m(i); c.quadraticCurveTo(p[i][0], p[i][1], e[0], e[1]); } } paint(c, f, s, w); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** buah kuda melengkapkan lawatan papan; kuda melompat, jejak garis. Teknik: garis geometri. */
const T8 = (() => { const D = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], v = Array.from({length: 8}, () => Array(8).fill(0)), p = [[0, 0]]; v[0][0] = 1; const ok = (x: number, y: number) => x >= 0 && y >= 0 && x < 8 && y < 8 && !v[x][y]; while (p.length < 64) { const [x, y] = p[p.length - 1]; const o = D.map(([a, b]) => [x + a, y + b]).filter(([a, b]) => ok(a, b)).map(([a, b]) => [a, b, D.filter(([m, n]) => ok(a + m, b + n)).length, -Math.hypot(a - 3.5, b - 3.5)]).sort((m, n) => m[2] - n[2] || m[3] - n[3]); if (!o.length) break; v[o[0][0]][o[0][1]] = 1; p.push([o[0][0], o[0][1]]); } return p; })();
const S = 120, OX = 160, OY = 60, C_ = (q: number[]) => [OX + q[0] * S + S / 2, OY + q[1] * S + S / 2];
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#0f3a30', '#07211b')); const vein = (n: number, k: string, a: number) => { for (let i = 0; i < n; i++) { const r = mulberry32(i + n); let x = r() * W, y = r() * H; const p = [[x, y]]; for (let m = 0; m < 14; m++) { x += (r() - 0.3) * 120; y += (r() - 0.5) * 110; p.push([x, y]); } smooth(c, p, null, al(k, a * r()), 1 + r() * 4, false); } }; vein(46, '#bfe8d4', 0.22); drop(c, 0.6, 34, 10, 18); rr(c, OX - 30, OY - 30, S * 8 + 60, S * 8 + 60, 6, lin(c, 0, 0, W, H, '#d8b25a', '#8a6420')); undrop(c); for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) { const X = OX + x * S, Y = OY + y * S; c.fillStyle = (x + y) % 2 ? lin(c, X, Y, X + S, Y + S, '#1f6a54', '#124a3a') : lin(c, X, Y, X + S, Y + S, '#f4f2ea', '#d8dcd2'); c.fillRect(X, Y, S, S); clip(c, () => { c.beginPath(); c.rect(X, Y, S, S); }, () => { const r = mulberry32(x * 9 + y); for (let m = 0; m < 4; m++) path(c, `M${X + r() * S} ${Y} Q${X + r() * S} ${Y + S * 0.5} ${X + r() * S} ${Y + S}`, null, al((x + y) % 2 ? '#bfe8d4' : '#8aa89a', 0.28), 1 + r() * 2.5); }); } };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .6);
  const n = T8.length, q = ss(0, 1, 0) + clamp(fr(t) / 0.86) * (n - 1), k = Math.min(n - 2, Math.floor(q)), e = ss(0.1, 0.9, q - k), fd = 1 - ss(0.91, 0.985, fr(t)), a = C_(T8[k]), b = C_(T8[k + 1]), x = lerp(a[0], b[0], e), y = lerp(a[1], b[1], e), hp = Math.sin(e * Math.PI) * 46 * (q < n - 1 ? 1 : 0); for (let i = 0; i < k; i++) { const A = C_(T8[i]), B = C_(T8[i + 1]); line(c, [[A[0] + 3, A[1] + 4], [B[0] + 3, B[1] + 4]], `rgba(0,0,0,${0.3 * fd})`, 7); } for (let i = 0; i < k; i++) line(c, [C_(T8[i]), C_(T8[i + 1])], al(mix('#8a6420', '#ffe08a', 0.25 + 0.75 * (i / n)), 0.95 * fd), 6); line(c, [a, [x, y]], al('#ffe08a', fd), 6); for (let i = 0; i <= k; i++) { const p = C_(T8[i]), g = Math.exp(-(q - i) * 0.5); circ(c, p[0], p[1], 13 + 14 * g * (i === k ? 1 - e : 1), al('#ffe08a', (0.85 + 0.15 * g) * fd), al('#6a4810', fd), 3); }
  const fa = Math.min(1, fr(t) / 0.02) * fd; c.globalAlpha = fa; sh(c, x + 16 + hp * 0.5, y + 24 + hp * 0.3, 62, 30, 0.5); at(c, x, y - hp - 12, 0.06 * Math.sin(e * TAU), 1.15 + hp * 0.004, () => { ell(c, 0, 44, 46, 15, 0, '#6a4810'); ell(c, 0, 36, 44, 14, 0, '#e8c05a'); path(c, 'M-34 36 Q-30 10 -14 -4 Q-34 2 -44 -10 Q-46 -24 -20 -40 L-14 -62 L-2 -48 Q34 -44 38 0 Q38 22 32 36Z', lin(c, -44, -60, 38, 36, '#fff0b8', [0.4, '#e8b83a'], '#8a5f14'), '#5a3c0c', 3.5); path(c, 'M-2 -46 Q20 -30 20 10 Q20 26 16 34', null, '#8a5f14', 5); for (let i = 0; i < 4; i++) path(c, `M${6 + i * 4} ${-42 + i * 15} q18 4 ${20 - i * 2} 14`, null, '#8a5f14', 3.5); circ(c, -16, -28, 4, '#3a2608'); }); c.globalAlpha = 1;
  const pr = clamp(fr(t) / 0.86) * fd; for (let i = 0; i < 64; i++) { const X = 1290 + (i % 8) * 62, Y = 330 + Math.floor(i / 8) * 62, on = ss(i / 64, (i + 1) / 64, pr * 1.0); rr(c, X, Y, 46, 46, 8, al('#ffffff', 0.07), al('#d8b25a', 0.4), 2); if (on > 0) rr(c, X + 23 - 19 * on, Y + 23 - 19 * on, 38 * on, 38 * on, 6, '#e8c05a'); }
};
export const Z0516KnightTour: React.FC = () => <Scene bg={BG} draw={DR} />;
