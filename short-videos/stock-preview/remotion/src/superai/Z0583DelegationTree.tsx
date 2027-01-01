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
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const poly = (c: any, p: any[], f?: any, s?: any, w?: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); paint(c, f, s, w); };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const rr = (c: any, x: number, y: number, w: number, h: number, r: number, f?: any, s?: any, lw?: number) => { c.beginPath(); c.roundRect(x, y, w, h, r); paint(c, f, s, lw); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const drop = (c: any, a = 0.35, b = 18, x = 6, y = 10, h = '#000000') => { c.shadowColor = al(h, a); c.shadowBlur = b * 2; c.shadowOffsetX = x * 2; c.shadowOffsetY = y * 2; };
const undrop = (c: any) => { c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0; c.shadowOffsetY = 0; };
const along = (p: any[], k: number) => { let L = 0; const s: number[] = []; for (let i = 1; i < p.length; i++) { L += Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); s.push(L); } const d = clamp(k) * L; let i = s.findIndex((v) => v >= d); if (i < 0) i = s.length - 1; const a = p[i], b = p[i + 1], q = s[i] - (i ? s[i - 1] : 0), u = q ? (d - (i ? s[i - 1] : 0)) / q : 0; return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const bez = (a: any, b: any, e: any, d: any, n = 40) => Array.from({length: n + 1}, (_, i) => { const u = i / n, v = 1 - u; return [0, 1].map((j) => v * v * v * a[j] + 3 * v * v * u * b[j] + 3 * v * u * u * e[j] + u * u * u * d[j]); });
const gear = (x: number, y: number, n: number, R: number, d: number, a = 0) => Array.from({length: n * 4}, (_, i) => { const u = a + ((Math.floor(i / 4) + [0, 0.2, 0.5, 0.7][i % 4]) * TAU) / n, r = i % 4 === 1 || i % 4 === 2 ? R : R - d; return [x + Math.cos(u) * r, y + Math.sin(u) * r]; });
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** satu ejen membahagi tugas kepada subejen; paket turun dan naik. Teknik: infografik minimal. */
const ND = { r: [960, 190], m: [[420, 500], [960, 500], [1500, 500]], l: [[240, 820], [420, 820], [600, 820], [780, 820], [960, 820], [1140, 820], [1320, 820], [1500, 820], [1680, 820]] } as any, VI = '#6a4ae0', GR1 = '#1fb880', GY = '#d8dae8';
const BG = (c: any) => { fill(c, lin(c, 0, 0, 0, H, '#ffffff', '#eef0f8')); for (let y = 0; y < 22; y++) for (let x = 0; x < 39; x++) circ(c, 20 + x * 50, 20 + y * 50, 2, '#dfe2ee'); };
const ed = (a: number[], b: number[]) => bez(a, [a[0], a[1] + 150], [b[0], b[1] - 150], b, 24);
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .5);
  const q = t, ph = (a: number, b: number) => clamp((q - a) / (b - a)), mids = ND.m, lv = ND.l; mids.forEach((m: any) => line(c, ed(ND.r, m), GY, 6)); lv.forEach((l: any, i: number) => line(c, ed(mids[Math.floor(i / 3)], l), GY, 5)); const pkt = (p: any[], u: number, K: string, s: number, kind: number) => { if (u <= 0 || u >= 1) return; const P = along(p, ss(0, 1, u)), g = Math.sin(u * Math.PI) ** 0.4; for (let k = 1; k < 7; k++) { const T_ = along(p, ss(0, 1, Math.max(0, u - k * 0.035))); circ(c, T_[0], T_[1], (8 - k) * g, al(K, 0.4 - k * 0.05)); } at(c, P[0], P[1], 0, s * g, () => { drop(c, 0.22, 14, 0, 6, '#2a2060'); rr(c, -24, -24, 48, 48, 13, K); undrop(c); if (kind) path(c, 'M-11 0 L-3 9 L12 -9', null, '#ffffff', 6); else { for (let m = 0; m < 3; m++) line(c, [[-11, -9 + m * 9], [11 - (m === 2 ? 8 : 0), -9 + m * 9]], '#ffffff', 4.5); } }); };
  const d1 = (i: number) => ph(0.05 + i * 0.03, 0.2 + i * 0.03), d2 = (i: number) => ph(0.24 + Math.floor(i / 3) * 0.03 + (i % 3) * 0.02, 0.38 + Math.floor(i / 3) * 0.03 + (i % 3) * 0.02), wk = (i: number) => { const r = mulberry32(i + 3)(); return ph(0.46, 0.56 + r * 0.06); }, u2 = (i: number) => { const r = mulberry32(i + 3)(); return ph(0.57 + r * 0.06, 0.7 + r * 0.06); }, u1 = (i: number) => ph(0.78 + i * 0.02, 0.9 + i * 0.02), off = 1 - ss(0.95, 0.995, q); mids.forEach((m: any, i: number) => { const e = ed(ND.r, m); pkt(e, d1(i), VI, 1.15, 0); pkt(e.slice().reverse(), u1(i), GR1, 1.25, 1); }); lv.forEach((l: any, i: number) => { const e = ed(mids[Math.floor(i / 3)], l); pkt(e, d2(i), VI, 0.9, 0); pkt(e.slice().reverse(), u2(i), GR1, 0.95, 1); });
  const nd = (x: number, y: number, R: number, K: string, on: number, pr: number, dn: number, ic: number) => { const s = 1 + 0.07 * Math.sin(Math.PI * clamp(on)) * (on < 1 ? 1 : 0); drop(c, 0.18, 26, 0, 10, '#2a2060'); circ(c, x, y, R * s, '#ffffff'); undrop(c); circ(c, x, y, R - 5, null, mix('#e4e6f2', K, 0.25), 8); if (pr > 0) { c.lineCap = 'round'; c.beginPath(); c.arc(x, y, R - 5, -Math.PI / 2, -Math.PI / 2 + TAU * pr); paint(c, null, mix(K, GR1, dn), 8); } const kk = mix(mix('#c4c8dc', K, clamp(on)), GR1, dn); if (ic === 0) { for (let m = 0; m < 6; m++) { const a = (m / 6) * TAU + TAU * t / 6 * 6 / 6; circ(c, x + Math.cos(a) * 42, y + Math.sin(a) * 42, 10, kk); line(c, [[x, y], [x + Math.cos(a) * 32, y + Math.sin(a) * 32]], kk, 6); } circ(c, x, y, 19, kk); } else if (ic === 1) { rr(c, x - 27, y - 24, 54, 42, 11, kk); circ(c, x - 11, y - 3, 6, '#ffffff'); circ(c, x + 11, y - 3, 6, '#ffffff'); line(c, [[x, y - 24], [x, y - 36]], kk, 5); circ(c, x, y - 38, 6, kk); rr(c, x - 15, y + 22, 30, 7, 3, kk); } else if (ic === 2) { poly(c, gear(x, y, 8, 23, 7, TAU * t * 2), kk); circ(c, x, y, 8, '#ffffff'); } else if (ic === 3) { circ(c, x - 4, y - 4, 14, null, kk, 7); line(c, [[x + 7, y + 7], [x + 19, y + 19]], kk, 8); } else { for (let m = 0; m < 3; m++) { const h = 14 + m * 9 + 5 * wave(t, 4, m / 3); rr(c, x - 21 + m * 15, y + 18 - h, 11, h, 3, kk); } } };
  nd(ND.r[0], ND.r[1], 98, VI, 1, Math.max(ph(0.9, 0.94) * off, 0), ss(0.92, 0.94, q) * off, 0); mids.forEach((m: any, i: number) => { let done = 0; for (let k = 0; k < 3; k++) done += ss(0.9, 1, u2(i * 3 + k)); const on = ss(0.9, 1, d1(i)) * off; nd(m[0], m[1], 74, VI, on, (done / 3) * off, ss(2.9, 3, done) * off, 1); }); lv.forEach((l: any, i: number) => { const on = ss(0.85, 1, d2(i)) * off; nd(l[0], l[1], 56, VI, on, wk(i) * off, ss(0.95, 1, wk(i)) * off, 2 + (i % 3)); }); const b = ph(0.93, 0.99); if (b > 0 && b < 1) for (let i = 0; i < 2; i++) circ(c, 960, 190, 98 + (b + i * 0.15) * 120, null, al(GR1, 0.6 * (1 - b)), 7);
};
export const Z0583DelegationTree: React.FC = () => <Scene bg={BG} draw={DR} />;
