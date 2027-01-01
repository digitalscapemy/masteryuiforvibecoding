import React, {useLayoutEffect, useRef} from 'react';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Penghala litar automatik melukis jejak: jejak tumbuh antara pad. Teknik: blueprint. */
type Ctx = CanvasRenderingContext2D;
type Paint = string | CanvasGradient | CanvasPattern;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const sm = (x: number) => { const u = Math.min(1, Math.max(0, x)); return u * u * (3 - 2 * u); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const M = (a: string, b: string, u: number) => { const v = Math.min(1, Math.max(0, u)), p = (s: string, i: number) => parseInt(s.slice(i, i + 2), 16); return '#' + [1, 3, 5].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * v).toString(16).padStart(2, '0')).join(''); };
const FS = (c: Ctx, f?: Paint, s?: Paint, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: Ctx, p: number[][], s: Paint, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const C = (c: Ctx, x: number, y: number, r: number, f?: Paint, s?: Paint, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); FS(c, f, s, w); };
const R = (c: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Paint, s?: Paint, l = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); FS(c, f, s, l); };
const RG = (c: Ctx, x: number, y: number, r: number, ...k: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, Math.max(0.01, r)); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const LG = (c: Ctx, x0: number, y0: number, x1: number, y1: number, ...k: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); k.forEach((v, i) => g.addColorStop(i / (k.length - 1), v)); return g; };
const BG = (c: Ctx, ...k: string[]) => { c.fillStyle = k.length > 1 ? LG(c, 0, 0, 0, H, ...k) : k[0]; c.fillRect(0, 0, W, H); };
const G = (c: Ctx, x: number, y: number, r: number, k: string, a = 1) => { const h = (v: number) => Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0'); c.fillStyle = RG(c, x, y, r, k + h(a), k + h(a * 0.38), k + h(a * 0.1), k + '00'); c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); c.fill(); };
const DP = (p: number[][], u: number) => { const d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])); let s = Math.min(1, Math.max(0, u)) * d.reduce((a, b) => a + b, 0); for (let i = 0; i < d.length; i++) { if (s <= d[i] || i === d.length - 1) { const k = d[i] ? Math.min(1, s / d[i]) : 0; return [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k, Math.atan2(p[i + 1][1] - p[i][1], p[i + 1][0] - p[i][0])]; } s -= d[i]; } return [p[0][0], p[0][1], 0]; };
/** Potongan laluan dari pecahan a ke b. */
const PT = (p: number[][], a: number, b: number) => { const o: number[][] = [], d = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), all = d.reduce((x, y) => x + y, 0); let s = 0; for (let i = 0; i < d.length; i++) { const u = (Math.max(0, a) * all - s) / d[i], v = (Math.min(1, b) * all - s) / d[i]; if (v > 0 && u < 1) { const f = (k: number) => [p[i][0] + (p[i + 1][0] - p[i][0]) * k, p[i][1] + (p[i + 1][1] - p[i][1]) * k]; if (!o.length) o.push(f(Math.max(0, u))); o.push(f(Math.min(1, v))); } s += d[i]; } return o; };
const GX1 = 56, GY1 = 26, RTS = (() => { const r = mulberry32(64), occ = new Set<number>(), id = (x: number, y: number) => y * GX1 + x, o: number[][][] = [], pad: number[][] = []; for (let j = 0; j < 9; j++) pad.push([13, 5 + j * 2], [21, 5 + j * 2]); for (let j = 0; j < 7; j++) pad.push([34, 9 + j * 2], [42, 9 + j * 2]); for (let i = 0; i < 9; i++) pad.push([4 + i * 2, 1], [28 + i * 2, 24], [32 + i * 2, 2]); for (let j = 0; j < 6; j++) pad.push([2, 8 + j * 2], [52, 6 + j * 3]); pad.forEach((p) => occ.add(id(p[0], p[1]))); const fr0 = [...pad]; for (let n = 0; n < 60 && fr0.length > 1; n++) { const a = fr0.splice(Math.floor(r() * fr0.length), 1)[0], c0 = fr0.map((b, i) => [Math.abs(b[0] - a[0]) + Math.abs(b[1] - a[1]), i]).filter((q) => q[0] > 6).sort((p, q) => p[0] - q[0])[Math.floor(r() * 7)]; if (!c0) continue; const b = fr0[c0[1]], q: number[] = [id(a[0], a[1])], pv = new Map<number, number>([[q[0], -1]]), g = id(b[0], b[1]); let ok = false; while (q.length) { const k = q.shift()!; if (k === g) { ok = true; break; } const x = k % GX1, y = Math.floor(k / GX1); for (const [dx, dy] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { const X = x + dx, Y = y + dy, m = id(X, Y); if (X < 1 || Y < 0 || X > GX1 - 2 || Y > GY1 - 1 || pv.has(m) || (occ.has(m) && m !== g)) continue; pv.set(m, k); q.push(m); } } if (!ok) continue; fr0.splice(c0[1], 1); const p: number[][] = []; let k = g; while (k !== -1) { p.push([k % GX1, Math.floor(k / GX1)]); occ.add(k); k = pv.get(k)!; } o.push(p); } return {o, pad}; })();

const draw = (c: Ctx, t: number) => {
  const Z = 34, px = (p: number[]) => [20 + p[0] * Z, 110 + p[1] * Z]; BG(c, '#1a5cb0', '#12488f'); for (let i = 0; i < 57; i++) for (let j = 0; j < 32; j++) C(c, 20 + i * Z, 8 + j * Z, 1.7, '#ffffff3a'); R(c, 22, 22, W - 44, H - 44, 0, undefined, '#ffffff99', 4); R(c, 34, 34, W - 68, H - 68, 0, undefined, '#ffffff44', 2); for (const b of [[14, 4, 6, 18], [35, 8, 6, 14]]) { const a = px([b[0], b[1]]); R(c, a[0] - 4, a[1] - 4, b[2] * Z + 8, b[3] * Z + 8, 8, '#0f3f80aa', '#ffffff', 4); c.beginPath(); c.arc(a[0] + (b[2] * Z) / 2, a[1] - 4, 18, 0, Math.PI); c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.stroke(); for (let i = 0; i < 4; i++) R(c, a[0] + 34, a[1] + 70 + i * 34, 60 + ((i * 47) % 70), 8, 3, '#ffffff55'); }
  const n = RTS.o.length, u = fr(t + 0.3), g = u < 0.7 ? (u / 0.7) * (n + 1.5) : n + 1.5, fd = 1 - sm((u - 0.9) / 0.09); RTS.o.forEach((p, i) => { const q = cl((g - i) / 1.6), z = p.map(px); if (q <= 0) return; const c2 = ['#ffffff', '#8fe8ff', '#ffe38a'][i % 3], s = PT(z, 0, q); if (s.length < 2) return; c.globalAlpha = fd; L(c, s, c2 + '33', 17); L(c, s, c2, 6); if (q < 1) { const e = s[s.length - 1]; G(c, e[0], e[1], 70, '#ffffff', 0.9); C(c, e[0], e[1], 9, '#ffffff'); L(c, [[e[0] - 26, e[1]], [e[0] + 26, e[1]]], '#ffffff88', 2); L(c, [[e[0], e[1] - 26], [e[0], e[1] + 26]], '#ffffff88', 2); } else { const m = DP(z, fr(t * 2 + i * 0.19)); C(c, m[0], m[1], 6.5 * sm((g - i - 1.6) * 2), '#ffffff'); } c.globalAlpha = 1; }); for (const p of RTS.pad) { const q = px(p), dn = RTS.o.findIndex((r) => (r[0][0] === p[0] && r[0][1] === p[1]) || (r[r.length - 1][0] === p[0] && r[r.length - 1][1] === p[1])), on = dn >= 0 ? cl((g - dn) * 2) * fd : 0; C(c, q[0], q[1], 12, M('#12488f', '#ffe38a', on), '#ffffff', 4); C(c, q[0], q[1], 4, '#12488f'); }
};

export const Z0134TraceRouting: React.FC = () => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.globalAlpha = 1;
    draw(c, t);
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} />;
};
