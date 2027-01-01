import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Alat 2D kecil untuk festive-13..16. */
export type C2 = CanvasRenderingContext2D;
/** Kanvas 1920x1080 (tajam pada 4K) */
export const Cv: React.FC<{draw: (c: C2, t: number) => void; style?: React.CSSProperties}> = ({draw, style}) => {
  const t = useT(), r = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); c.save(); draw(c, t); c.restore(); });
  return <canvas ref={r} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, ...style}} />;
};
/** Kanvas piksel w x h dibesarkan tanpa haluskan */
export const Px: React.FC<{w?: number; h?: number; draw: (c: C2, t: number) => void}> = ({w = 320, h = 180, draw}) => {
  const t = useT(), r = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const c = r.current!.getContext('2d', {willReadFrequently: true})!; c.clearRect(0, 0, w, h); c.save(); draw(c, t); c.restore(); });
  return <canvas ref={r} width={w} height={h} style={{position: 'absolute', left: 0, top: 0, width: W, height: H, imageRendering: 'pixelated'}} />;
};
const tiles = new Map<string, string>();
const tile = (k: string, n: number, f: (d: Uint8ClampedArray, r: () => number) => void) => { if (typeof document === 'undefined') return ''; if (!tiles.has(k)) { const c = document.createElement('canvas'); c.width = c.height = n; const x = c.getContext('2d')!, im = x.createImageData(n, n); f(im.data, mulberry32(9)); x.putImageData(im, 0, 0); tiles.set(k, c.toDataURL()); } return tiles.get(k)!; };
/** Bijian kertas/filem pegun */
export const Grain: React.FC<{o?: number; s?: number; dark?: boolean}> = ({o = 0.12, s = 300, dark}) => <AbsoluteFill style={{opacity: o, backgroundImage: `url(${tile('g' + !!dark, 300, (d, r) => { for (let i = 0; i < d.length; i += 4) { const v = r(); d[i] = d[i + 1] = d[i + 2] = dark ? 0 : v > 0.5 ? 255 : 0; d[i + 3] = r() * 255 * (dark ? v : 1); } })})`, backgroundSize: `${s}px ${s}px`}} />;
/** Serat kertas mendatar */
export const Fibre: React.FC<{o?: number; c?: string}> = ({o = 0.2, c = '#7a5a30'}) => { const r = mulberry32(5); return <svg viewBox={`0 0 ${W} ${H}`} style={{position: 'absolute', opacity: o}}><path d={Array.from({length: 420}, () => { const x = r() * W, y = r() * H, a = (r() - 0.5) * 1.2, l = 8 + r() * 46; return `M${x.toFixed(0)} ${y.toFixed(0)}q${(l / 2).toFixed(0)} ${(a * 16).toFixed(0)} ${l.toFixed(0)} ${(a * l * 0.3).toFixed(0)}`; }).join('')} stroke={c} strokeWidth={1} fill="none" /></svg>; };
export const Vig: React.FC<{o?: number; c?: string; x?: number; y?: number; r?: number}> = ({o = 0.5, c = '0,0,0', x = 50, y = 50, r = 45}) => <AbsoluteFill style={{background: `radial-gradient(ellipse at ${x}% ${y}%, rgba(${c},0) ${r}%, rgba(${c},${o}) 110%)`}} />;
export const Svg: React.FC<{children: React.ReactNode; style?: React.CSSProperties}> = ({children, style}) => <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute', left: 0, top: 0, ...style}}>{children}</svg>;
export const LG: React.FC<{id: string; s: (string | [number, string, number?])[]; a?: number; u?: boolean; v?: [number, number, number, number]}> = ({id, s, a = 90, u, v}) => { const q = (a * Math.PI) / 180, dx = Math.cos(q) / 2, dy = Math.sin(q) / 2, p = v ?? [0.5 - dx, 0.5 - dy, 0.5 + dx, 0.5 + dy]; return <linearGradient id={id} x1={p[0]} y1={p[1]} x2={p[2]} y2={p[3]} gradientUnits={u || v ? 'userSpaceOnUse' : 'objectBoundingBox'}>{s.map((c, i) => (typeof c === 'string' ? <stop key={i} offset={i / (s.length - 1)} stopColor={c} /> : <stop key={i} offset={c[0]} stopColor={c[1]} stopOpacity={c[2] ?? 1} />))}</linearGradient>; };
export const RG: React.FC<{id: string; s: (string | [number, string, number?])[]; x?: number; y?: number; r?: number}> = ({id, s, x = 0.5, y = 0.5, r = 0.5}) => <radialGradient id={id} cx={x} cy={y} r={r}>{s.map((c, i) => (typeof c === 'string' ? <stop key={i} offset={i / (s.length - 1)} stopColor={c} /> : <stop key={i} offset={c[0]} stopColor={c[1]} stopOpacity={c[2] ?? 1} />))}</radialGradient>;
export const rnd = (seed: number) => { const r = mulberry32(seed); return (a = 1, b?: number) => (b === undefined ? r() * a : a + r() * (b - a)); };
export const fr = (x: number) => ((x % 1) + 1) % 1;
export const ss = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
/** 0→1 (a..b), tahan, 1→0 (c..d) */
export const hold = (t: number, a: number, b: number, c: number, d: number) => ss(a, b, t) * (1 - ss(c, d, t));
export const back = (k: number) => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2;
export const f1 = (x: number) => x.toFixed(1);
/** kelopak: pangkal di (0,0), hujung di (0,-l), lebar w, lekuk hujung n */
export const petal = (l: number, w: number, n = 0) => `M0 0C${f1(-w * 0.7)} ${f1(-l * 0.25)} ${f1(-w * 0.75)} ${f1(-l * 0.95)} ${f1(-w * 0.16)} ${f1(-l)}Q0 ${f1(-l + n)} ${f1(w * 0.16)} ${f1(-l)}C${f1(w * 0.75)} ${f1(-l * 0.95)} ${f1(w * 0.7)} ${f1(-l * 0.25)} 0 0Z`;
export const leaf = (l: number, w: number, b = 0) => `M0 0C${f1(-w * 0.6 + b * 0.3)} ${f1(-l * 0.3)} ${f1(-w * 0.45 + b * 0.8)} ${f1(-l * 0.7)} ${f1(b)} ${f1(-l)}C${f1(w * 0.45 + b * 0.8)} ${f1(-l * 0.65)} ${f1(w * 0.6 + b * 0.3)} ${f1(-l * 0.25)} 0 0Z`;
/** garis licin melalui titik */
export const spline = (p: [number, number][], close = false) => { const n = p.length, g = (i: number) => (close ? p[((i % n) + n) % n] : p[Math.min(n - 1, Math.max(0, i))]); let d = `M${f1(p[0][0])} ${f1(p[0][1])}`; for (let i = 0; i < (close ? n : n - 1); i++) { const a = g(i - 1), b = g(i), c = g(i + 1), e = g(i + 2); d += `C${f1(b[0] + (c[0] - a[0]) / 6)} ${f1(b[1] + (c[1] - a[1]) / 6)} ${f1(c[0] - (e[0] - b[0]) / 6)} ${f1(c[1] - (e[1] - b[1]) / 6)} ${f1(c[0])} ${f1(c[1])}`; } return d + (close ? 'Z' : ''); };
/** awan ruyi bergaya: lebar ~200 */
export const CLOUD = 'M-100 20C-128 20 -130 -16 -102 -18C-104 -48 -64 -58 -50 -34C-38 -70 16 -72 24 -34C40 -56 78 -46 74 -16C104 -20 110 20 82 20Z';
export const SWIRL = 'M-50 -34C-66 -22 -58 0 -42 -4C-32 -8 -36 -22 -46 -18M24 -34C4 -30 4 -2 24 -4C36 -8 32 -24 20 -20M74 -16C58 -14 58 6 72 6';
export const pol = (r: number, a: number): [number, number] => [Math.cos(a) * r, Math.sin(a) * r];
export const ring = (n: number) => Array.from({length: n}, (_, i) => i);
export {TAU, W, H};
/** Berus dakwat: teras + bulu berus sepanjang titik, lebar w(s) */
export const ink = (c: C2, p: [number, number][], w: (s: number) => number, seed = 1, col = '20,18,22', dry = 0.5) => {
  const r = mulberry32(seed), n = p.length, nr = p.map((_, i) => { const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / l, (b[0] - a[0]) / l]; });
  c.lineCap = 'round'; c.lineJoin = 'round';
  const k = 15; for (let j = 0; j < k; j++) { const o = (j / (k - 1) - 0.5) * 0.92, al = (0.28 + 0.5 * r()) * (Math.abs(o) > 0.3 ? 1 - dry * r() : 1); c.strokeStyle = `rgba(${col},${al})`; let on = true; for (let i = 0; i < n - 1; i++) { if (r() < 0.05 * dry) on = !on; if (!on && Math.abs(o) > 0.15) { if (r() < 0.4) on = true; continue; } const W1 = w(i / (n - 1)); c.lineWidth = Math.max(0.6, W1 / k * 2.3); c.beginPath(); c.moveTo(p[i][0] + nr[i][0] * o * W1, p[i][1] + nr[i][1] * o * W1); const W2 = w((i + 1) / (n - 1)); c.lineTo(p[i + 1][0] + nr[i + 1][0] * o * W2, p[i + 1][1] + nr[i + 1][1] * o * W2); c.stroke(); } }
};
/** titik sepanjang bezier kubik */
export const bez = (a: [number, number], b: [number, number], d: [number, number], e: [number, number], n = 24): [number, number][] => ring(n + 1).map((i) => { const t = i / n, q = 1 - t; return [0, 1].map((k) => q ** 3 * a[k] + 3 * q * q * t * b[k] + 3 * q * t * t * d[k] + t ** 3 * e[k]) as [number, number]; });
/** Tompokan cat air: poligon bergerigi bertindih, c="r,g,b" */
export const wash = (c: C2, x: number, y: number, rx: number, ry: number, rot: number, col: string, seed: number, o = 0.16, n = 7, edge = 0.25) => {
  const r = mulberry32(seed); c.save(); c.translate(x, y); c.rotate(rot);
  for (let k = 0; k < n; k++) { const q = ring(18).map((i) => { const a = (i / 18) * TAU, m = 1 + (r() - 0.5) * 0.22; return [Math.cos(a) * rx * m * (1 - k * 0.035), Math.sin(a) * ry * m * (1 - k * 0.035)] as [number, number]; }); const P = new Path2D(spline(q, true)); c.fillStyle = `rgba(${col},${o})`; c.fill(P); if (k === 0) { c.strokeStyle = `rgba(${col},${edge})`; c.lineWidth = 2; c.stroke(P); } }
  c.restore();
};
