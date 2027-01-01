import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, mulberry32, useT, wave} from '../lib';

const RGB = (h: string) => { const s = h.slice(1), f = s.length === 3 ? s.replace(/./g, '$&$&') : s; return [0, 2, 4].map((i) => parseInt(f.slice(i, i + 2), 16)); };
const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const al = (h: string, a: number) => `rgba(${RGB(h).join(',')},${clamp(a)})`;
const fill = (c: any, f: any) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const paint = (c: any, f?: any, s?: any, w = 2) => { if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const line = (c: any, p: any[], s: any, w = 2) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); paint(c, null, s, w); };
const circ = (c: any, x: number, y: number, r: number, f?: any, s?: any, w?: number) => { c.beginPath(); c.arc(x, y, Math.max(0, r), 0, TAU); paint(c, f, s, w); };
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const grain = (c: any, n: number, h: string, a: number, z = 1.4, seed = 7) => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = al(h, a * r()); c.fillRect(r() * W, r() * H, z * (0.5 + r()), z * (0.5 + r())); } };
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** tin telefon tali berkongsi getaran; tali bergetar, denyut berpindah. Teknik: risograph. */
const RO = '#ff7a3a', RB = '#2a4fc0', CR2 = '#faf0dc';
const BG = (c: any) => { fill(c, CR2); circ(c, 1500, 330, 300, al(RO, 0.2)); for (let y = 0; y < 60; y++) for (let x = 0; x < 100; x++) { const X = x * 20 + (y % 2) * 10, Y = y * 18, r = 1 + 4.6 * clamp((Y - 430) / 720); r > 1.1 && circ(c, X, Y, r, al(RB, 0.2)); } grain(c, 3600, '#c87a4a', 0.14, 2.2, 5); };
const CN = [[250, 430], [640, 700], [960, 380], [1310, 690], [1670, 430], [300, 830], [1640, 840]] as any[], LK = [[0, 1], [1, 2], [2, 3], [3, 4], [5, 1], [3, 6], [0, 5], [4, 6]] as any[];
const DR = (c: any, t: number) => {
  const q = fr(t) * 8, sq = [0, 1, 2, 3, 7, 5, 5, 7], sd = [1, 1, 1, 1, 1, -1, 1, -1]; void sd; const SEQ = [[0, 0, 1], [1, 1, 2], [2, 2, 3], [3, 3, 4], [7, 4, 6], [5, 6, 3], [3, 3, 4], [7, 4, 6]] as any[]; void sq; void SEQ; const PT_ = [[0, 1], [1, 2], [2, 3], [3, 6], [6, 4], [4, 3], [3, 1], [1, 5]]; const ring = [0, 0, 0, 0, 0, 0, 0]; const WV = [0, 4].map((o) => { const v = fr(q / 8 + o / 8) * 8, k = Math.floor(v); return {a: PT_[k][0], b: PT_[k][1], u: v - k}; }); WV.push({a: 5, b: 0, u: fr(q)}); WV.forEach((w) => { ring[w.a] = Math.max(ring[w.a], 1 - w.u * 3); ring[w.b] = Math.max(ring[w.b], (w.u - 0.8) * 5); }); const hd = (i: number) => [CN[i][0] + 3 * ring[i] * Math.sin(TAU * t * 60), CN[i][1] + 7 * wave(t, 2, i * 0.3)]; for (const ps of [0, 1]) LK.forEach(([a, b]) => { const A = hd(a), B = hd(b), w = WV.filter((v) => (v.a === a && v.b === b) || (v.a === b && v.b === a)), P = Array.from({length: 61}, (_, k) => { const u = k / 60; let d = 26 * Math.sin(u * Math.PI); w.forEach((v) => { const uu = v.a === a ? u : 1 - u; d += 34 * Math.exp(-(((uu - v.u) / 0.1) ** 2)) * Math.sin((uu - v.u) * 90) * Math.sin(u * Math.PI); }); const L = Math.hypot(B[0] - A[0], B[1] - A[1]), nx = -(B[1] - A[1]) / L, ny = (B[0] - A[0]) / L, sg = nx * 0 + ny > 0 ? 1 : -1; return [lerp(A[0], B[0], u) + nx * d * sg + (ps ? 0 : 6), lerp(A[1], B[1], u) + ny * d * sg + (ps ? 0 : 5)]; }); line(c, P, ps ? RB : al(RO, 0.7), 6); if (ps) w.forEach((v) => { const k = Math.round((v.a === a ? v.u : 1 - v.u) * 60), p = P[clamp(k, 0, 60)]; circ(c, p[0] + 5, p[1] + 5, 15, al(RO, 0.75)); circ(c, p[0], p[1], 14, null, RB, 6); }); });
  CN.forEach((_, i) => { const p = hd(i), rg = ring[i], s = i > 4 ? 0.8 : 1; if (rg > 0.02) for (let m = 0; m < 3; m++) circ(c, p[0], p[1], (96 + m * 30 + 22 * (1 - rg)) * s, null, al(m % 2 ? RB : RO, 0.8 * rg), 7); at(c, p[0], p[1], 0.06 * wave(t, 2, i * 0.3) + 0.05 * rg * Math.sin(TAU * t * 40), s, () => { at(c, 8, 7, 0, 1, () => { path(c, 'M-58 -66 L58 -66 L52 66 L-52 66Z', al(RO, 0.95)); ell(c, 0, 66, 52, 15, 0, RO); ell(c, 0, -66, 58, 18, 0, RO); }); path(c, 'M-58 -66 L-52 66 M58 -66 L52 66', null, RB, 6); path(c, 'M-52 66 A52 15 0 0 0 52 66', null, RB, 6); ell(c, 0, -66, 58, 18, 0, CR2, RB, 6); ell(c, 0, -63, 42, 11, 0, al(RB, 0.85)); for (let m = 0; m < 4; m++) path(c, `M${-56 + m} ${-34 + m * 24} Q0 ${-16 + m * 24} ${56 - m} ${-34 + m * 24}`, null, RB, 4); for (let m = 0; m < 6; m++) for (let n = 0; n < 3; n++) circ(c, 20 + n * 11, -24 + m * 13, 3.4, RB); circ(c, 0, 20, 7, RB); }); });
};
export const Z0596TinCanNetwork: React.FC = () => <Scene bg={BG} draw={DR} />;
