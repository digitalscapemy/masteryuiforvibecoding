import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, W, useT, wave} from '../lib';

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
const ell = (c: any, x: number, y: number, rx: number, ry: number, a = 0, f?: any, s?: any, w?: number) => { c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), a, 0, TAU); paint(c, f, s, w); };
const arc = (c: any, x: number, y: number, r: number, a: number, b: number, s: any, w = 2) => { c.beginPath(); c.arc(x, y, Math.max(0, r), a, b); paint(c, null, s, w); };
const path = (c: any, d: string, f?: any, s?: any, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const at = (c: any, x: number, y: number, r: number, s: any, fn: () => void) => { c.save(); c.translate(x, y); if (r) c.rotate(r); if (Array.isArray(s)) c.scale(s[0], s[1]); else if (s !== 1) c.scale(s, s); fn(); c.restore(); };
const glow = (c: any, x: number, y: number, r: number, h: string, a = 1) => { c.fillStyle = rad(c, x, y, r, al(h, a), [0.25, al(h, a * 0.5)], [0.55, al(h, a * 0.14)], al(h, 0)); c.fillRect(x - r, y - r, r * 2, r * 2); };
const iso = (s: number, ox: number, oy: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
const Scene: React.FC<{bg: (c: any) => void; draw: (c: any, t: number) => void}> = ({bg, draw}) => {
  const t = useT(), a = useRef<HTMLCanvasElement>(null), b = useRef<HTMLCanvasElement>(null);
  const begin = (r: any) => { const c = r.current.getContext('2d', {willReadFrequently: true}); c.setTransform(2, 0, 0, 2, 0, 0); c.clearRect(0, 0, W, H); c.lineJoin = 'round'; c.lineCap = 'round'; return c; };
  useLayoutEffect(() => bg(begin(a)), [bg]);
  useLayoutEffect(() => draw(begin(b), t), [draw, t]);
  return <AbsoluteFill>{[a, b].map((r, i) => <canvas key={i} ref={r} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />)}</AbsoluteFill>;
};

/** lampu meja bermesyuarat mengelilingi meja; lampu menunduk dan menyala bergilir. Teknik: isometrik. */
const KK = ['#ffc83a', '#ffffff', '#ff8ac0', '#6ae0d0', '#ff9a5a', '#b8a0ff'];
const BG = (c: any) => { fill(c, lin(c, 0, 0, W, H, '#5a3fa8', '#2c1a66')); };
const DR = (c: any, t0: number) => {
  const t = fr(t0 + .08);
  const I = iso(70, 900, 470), R = 4.3, flo = Array.from({length: 48}, (_, i) => I(Math.cos((i / 48) * TAU) * 7.4, Math.sin((i / 48) * TAU) * 7.4, -2.6)); poly(c, flo.map((p) => [p[0], p[1] + 34]), '#22124f'); poly(c, flo, '#6a4fc0'); const fl2 = Array.from({length: 48}, (_, i) => I(Math.cos((i / 48) * TAU) * 6.2, Math.sin((i / 48) * TAU) * 6.2, -2.6)); poly(c, fl2, null, '#8a70e0', 7); const sp = Array.from({length: 7}, (_, i) => { const d = [0, 3, 1, 5, 2, 4, 0][i]; return d; }), q = fr(t) * 6, k = Math.floor(q), sk = sp[k], e = ss(0.0, 0.2, q - k) * ss(1, 0.84, q - k);
  const lamp = (i: number) => { const a = (i / 6) * TAU + 0.5, x = Math.cos(a) * R, y = Math.sin(a) * R, on = i === sk ? e : 0, nod = on * 0.16 * Math.sin(TAU * t * 12) + 0.03 * wave(t, 2, i / 6), b = I(x, y, 0), c0 = I(0, 0, 0), dx = (c0[0] - b[0]) / Math.hypot(c0[0] - b[0], c0[1] - b[1]), dy = (c0[1] - b[1]) / Math.hypot(c0[0] - b[0], c0[1] - b[1]), lean = 0.32 + on * 0.42, el_ = [b[0] - dx * 34, b[1] - dy * 14 - 120], hd = [el_[0] + dx * (70 + 70 * lean), el_[1] + dy * 34 - 78 + lean * 50 + nod * 60], K = KK[i]; ell(c, b[0], b[1] + 6, 54, 26, 0, al('#1a0c40', 0.45)); ell(c, b[0], b[1] - 2, 46, 22, 0, mix(K, '#2a1a5a', 0.45)); ell(c, b[0], b[1] - 12, 46, 22, 0, K); line(c, [[b[0], b[1] - 14], el_], '#d8ccf8', 11); line(c, [el_, hd], '#d8ccf8', 11); circ(c, el_[0], el_[1], 12, mix(K, '#2a1a5a', 0.3)); const aim = Math.atan2(dy * 60 + 90 - lean * 30, dx * 120) + nod * 0.6; at(c, hd[0], hd[1], aim, 1, () => { poly(c, [[30, -34], [30, 34], [380, 190], [380, -190]], lin(c, 30, 0, 360, 0, al('#fff2b8', 0.55 * on + 0.06), al('#fff2b8', 0))); path(c, 'M-34 -19 Q-46 0 -34 19 L26 48 L26 -48Z', K); path(c, 'M-34 0 Q-38 10 -34 19 L26 48 L26 0Z', mix(K, '#2a1a5a', 0.28)); ell(c, 26, 0, 15, 48, 0, mix('#7a6ab0', '#fffbe0', 0.25 + 0.75 * on)); circ(c, 32, 0, 15, mix('#b8a8e0', '#fffef0', on)); }); if (on > 0.05) for (let m = 0; m < 3; m++) { const g = fr(t * 6 + m / 3 + i * 0.1); circ(c, hd[0], hd[1] - 78 - m * 2, 10 + g * 46, null, al(K, (1 - g) * on), 5); } return [hd, aim]; };
  // belakang dahulu
  const od = [0, 1, 2, 3, 4, 5].sort((a, b) => Math.cos((a / 6) * TAU + 0.5) + Math.sin((a / 6) * TAU + 0.5) - Math.cos((b / 6) * TAU + 0.5) - Math.sin((b / 6) * TAU + 0.5)); for (let m = 0; m < 2; m++) { const p = Array.from({length: 48}, (_, i) => I(Math.cos((i / 48) * TAU) * 5.3, Math.sin((i / 48) * TAU) * 5.3, -0.2 - (1 - m) * 0.35)); poly(c, p, m ? '#f0e6ff' : '#a890e0'); } const leg = I(0, 0, -2.6); void leg; const pr = Array.from({length: 48}, (_, i) => I(Math.cos((i / 48) * TAU) * 2.1, Math.sin((i / 48) * TAU) * 2.1, -0.18)); poly(c, pr, mix('#d8c8f8', KK[sk], 0.7 * e)); for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + 0.5, p0 = I(Math.cos(a) * 2.2, Math.sin(a) * 2.2, -0.16), p1 = I(Math.cos(a) * 3.6, Math.sin(a) * 3.6, -0.16); line(c, [p0, p1], al('#8a70e0', 0.5), 5); const u = fr(t * 6 - (i === sk ? 0 : 0.3)), s = i === sk ? 1 - u : u, pp = [lerp(p0[0], p1[0], s), lerp(p0[1], p1[1], s)]; circ(c, pp[0], pp[1], 9 * Math.sin(u * Math.PI), KK[sk]); } od.forEach((i) => lamp(i)); const ct = I(0, 0, 0.3); const gk = mix('#f4ecff', KK[sk], e); glow(c, ct[0], ct[1], 190, gk, 0.5 * e + 0.15); const h = ct[1] - 30 + 9 * wave(t, 2); poly(c, [[ct[0], h - 54], [ct[0] + 38, h], [ct[0], h + 54], [ct[0] - 38, h]], gk); poly(c, [[ct[0], h - 54], [ct[0] + 38, h], [ct[0], h + 54]], mix(gk, '#2a1a5a', 0.3)); poly(c, [[ct[0], h - 54], [ct[0] + 9, h], [ct[0] - 38, h]], mix(gk, '#ffffff', 0.5));
};
export const Z0553LampCouncil: React.FC = () => <Scene bg={BG} draw={DR} />;
