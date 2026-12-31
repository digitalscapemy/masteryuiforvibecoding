import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, W, wave} from '../lib';
import {Ctx, Cv, Grain, mod1, P2, seg} from '../ramadan/M201CompassConstruct';

/* ---- Alat lukis kanvas (primitif sahaja) dikongsi oleh scene K201–K300 ---- */
export type Fill = string | CanvasGradient | CanvasPattern;
const PC = new Map<string, Path2D>();
/** Path SVG; `st` true = simpan dalam cache (path statik). */
export const P = (g: Ctx, d: string, f?: Fill | null, s?: Fill | null, lw = 2, st = true) => {
  let p = st ? PC.get(d) : undefined; if (!p) { p = new Path2D(d); if (st) PC.set(d, p); }
  if (f) { g.fillStyle = f; g.fill(p); } if (s) { g.strokeStyle = s; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.stroke(p); }
};
export const Pg = (g: Ctx, p: P2[], f?: Fill | null, s?: Fill | null, lw = 2, close = true) => {
  g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); if (close) g.closePath();
  if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw; g.lineCap = g.lineJoin = 'round'; g.stroke(); }
};
export const E = (g: Ctx, x: number, y: number, rx: number, ry: number, f?: Fill | null, s?: Fill | null, lw = 2, rot = 0, a0 = 0, a1 = TAU) => {
  g.beginPath(); g.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw; g.lineCap = 'round'; g.stroke(); }
};
export const R = (g: Ctx, x: number, y: number, w: number, h: number, r: number, f?: Fill | null, s?: Fill | null, lw = 2) => {
  g.beginPath(); g.roundRect(x, y, Math.max(0, w), Math.max(0, h), r); if (f) { g.fillStyle = f; g.fill(); } if (s) { g.strokeStyle = s; g.lineWidth = lw; g.stroke(); }
};
const stops = (l: CanvasGradient, c: (string | [number, string])[]) => { c.forEach((q, i) => (typeof q === 'string' ? l.addColorStop(i / (c.length - 1), q) : l.addColorStop(...q))); return l; };
export const lin = (g: Ctx, x0: number, y0: number, x1: number, y1: number, ...c: (string | [number, string])[]) => stops(g.createLinearGradient(x0, y0, x1, y1), c);
export const rad = (g: Ctx, x: number, y: number, r: number, ...c: (string | [number, string])[]) => stops(g.createRadialGradient(x, y, 0, x, y, Math.max(0.1, r)), c);
export const at = (g: Ctx, x: number, y: number, fn: () => void, rot = 0, sx = 1, sy = sx) => { g.save(); g.translate(x, y); if (rot) g.rotate(rot); if (sx !== 1 || sy !== 1) g.scale(sx, sy); fn(); g.restore(); };
/** Cahaya lembut: c = 'r,g,b'. */
export const glow = (g: Ctx, x: number, y: number, r: number, c: string, o = 0.6) => { g.fillStyle = rad(g, x, y, r, `rgba(${c},${o})`, [0.35, `rgba(${c},${o * 0.45})`], `rgba(${c},0)`); g.fillRect(x - r, y - r, 2 * r, 2 * r); };
export const shadow = (g: Ctx, x: number, y: number, rx: number, ry: number, o = 0.4, c = '0,0,0') => at(g, x, y, () => { g.fillStyle = rad(g, 0, 0, 1, `rgba(${c},${o})`, [0.55, `rgba(${c},${o * 0.6})`], `rgba(${c},0)`); g.beginPath(); g.arc(0, 0, 1, 0, TAU); g.fill(); }, 0, rx, ry);
/** Wap naik berkala. */
export const steam = (g: Ctx, x: number, y: number, w: number, h: number, t: number, n = 14, c = '255,255,255', o = 0.16, seed = 3, k = 1) => {
  const r = mulberry32(seed);
  for (let i = 0; i < n; i++) { const p = mod1(t * k * (1 + Math.floor(r() * 2)) + r()), q = r(), s = Math.sin(p * Math.PI); glow(g, x + (q - 0.5) * w * (0.5 + p) + Math.sin(TAU * (p + q)) * w * 0.16, y - p * h, w * (0.16 + 0.34 * p), c, o * s); }
};
export const clip = (g: Ctx, path: () => void, fn: () => void) => { g.save(); g.beginPath(); path(); g.clip(); fn(); g.restore(); };
/** Lapisan statik: dilukis sekali sahaja. */
export const Cs: React.FC<{draw: (g: Ctx) => void; res?: number}> = ({draw, res = 2}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => { const g = ref.current!.getContext('2d', {willReadFrequently: true})!; g.setTransform(res, 0, 0, res, 0, 0); g.clearRect(0, 0, W, H); draw(g); }, []);
  return <canvas ref={ref} width={W * res} height={H * res} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};
export type Iso = (x: number, y: number, z?: number) => P2;
export const isoAt = (ox: number, oy: number, s: number): Iso => (x, y, z = 0) => [ox + (x - y) * 0.866 * s, oy + (x + y) * 0.5 * s - z * s];
/** Kotak isometrik: c = [atas, kiri(+y), kanan(+x)]. */
export const ibox = (g: Ctx, I: Iso, x: number, y: number, z: number, w: number, d: number, h: number, c: [Fill, Fill, Fill]) => {
  Pg(g, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], c[1]);
  Pg(g, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], c[2]);
  Pg(g, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], c[0]);
};
export const Scene: React.FC<{bg?: string; st?: (g: Ctx) => void; dr: (g: Ctx, t: number) => void; top?: (g: Ctx) => void; grain?: number; ph?: number}> = ({bg = '#000', st, dr, top, grain = 0.07, ph = 0}) => (
  <AbsoluteFill style={{background: bg}}>{st && <Cs draw={st} />}<Cv draw={ph ? (g, t) => dr(g, (t + ph) % 1) : dr} />{top && <Cs draw={top} />}{grain > 0 && <Grain o={grain} />}</AbsoluteFill>
);

/* ---- Scene: kertas kraf melipat jadi bungkusan bertali ---- */
const X = 690, Y = 540, S = 215;
const bg = (g: Ctx) => {
  g.fillStyle = lin(g, 0, 0, W, H, '#7f8f5a', '#5d6d40', '#3f4d2e'); g.fillRect(0, 0, W, H);
  const r = mulberry32(4); for (let i = 0; i < 2600; i++) { const x = r() * W, y = r() * H, v = r() > 0.5; g.fillStyle = r() > 0.5 ? 'rgba(255,255,220,0.05)' : 'rgba(10,25,0,0.07)'; g.fillRect(x, y, v ? 60 : 2, v ? 2 : 60); }
  g.fillStyle = rad(g, 620, 380, 1300, 'rgba(255,240,190,0.34)', 'rgba(20,30,10,0.42)'); g.fillRect(0, 0, W, H);
};
const olive = (g: Ctx, t: number) => at(g, 1760, 1010, () => {
  P(g, 'M40 40C-60 -20 -190 -60 -390 -30', null, '#4a3b22', 7);
  for (let i = 0; i < 13; i++) { const u = i / 12, x = 30 - u * 400, y = 32 - Math.sin(u * 2.3) * 88 + u * 30, s = i % 2 ? 1 : -1; at(g, x, y, () => { E(g, 46, 7, 48, 13, 'rgba(10,20,0,0.25)'); E(g, 46, 0, 48, 13, lin(g, 0, -13, 0, 13, '#a9ba7c', '#5f7a3d')); P(g, 'M4 0H88', null, '#d5dfae', 1.6); }, Math.PI + s * (0.75 + 0.06 * wave(t, 1, u))); if (i % 4 === 1) { E(g, x + 4, y + 34, 17, 23, rad(g, x - 3, y + 26, 30, '#9a7196', '#3c2140')); } }
}, 0.1);
const ball = (g: Ctx, t: number) => { shadow(g, 1130, 250, 120, 112, 0.5); E(g, 1115, 226, 88, 88, rad(g, 1085, 190, 130, '#f0cf98', '#b98a4d', '#7b5426')); clip(g, () => g.arc(1115, 226, 88, 0, TAU), () => { for (let i = 0; i < 26; i++) at(g, 1115, 226, () => E(g, 0, 0, 92, 8 + (i % 9) * 10, null, i % 2 ? 'rgba(100,64,25,0.55)' : 'rgba(255,232,185,0.5)', 3), i * 0.72 + 0.04 * wave(t, 1, i / 9)); }); };
const flap = (g: Ctx, a: number, k: number) => at(g, 0, 0, () => {
  const c = Math.cos(k * Math.PI), h = S * c, over = c < 0, lift = Math.sin(k * Math.PI);
  if (k > 0.02) { g.fillStyle = `rgba(20,14,4,${0.32 * (over ? 1 : 0.5)})`; Pg(g, [[-S, -S], [S, -S], [lift * 40, -S - h + lift * 46]], g.fillStyle); }
  const f = over ? lin(g, 0, -S, 0, -S - h, '#b8854e', '#dcae74') : lin(g, 0, -S, 0, -S - h, '#c79a60', '#e2b983');
  const y = -S - h * (1 + 0.16 * lift); Pg(g, [[-S, -S], [S, -S], [0, y]], f, over ? '#8b5f31' : '#a97b45', 1.6);
  g.fillStyle = `rgba(255,240,205,${0.32 * lift})`; Pg(g, [[-S, -S], [S, -S], [0, y]], g.fillStyle);
  for (let i = 1; i < 6; i++) Pg(g, [[-S * (1 - i / 6), -S - (y + S) * -i / 6], [S * (1 - i / 6), -S + (y + S) * i / 6]], null, 'rgba(110,70,25,0.13)', 2, false);
}, a);
const dr = (g: Ctx, t: number) => {
  olive(g, t); ball(g, t);
  const back = (i: number) => seg(t, 0.7 + i * 0.05, 0.83 + i * 0.05), k = [0, 1, 2, 3].map((i) => seg(t, 0.03 + i * 0.07, 0.17 + i * 0.07) - back(3 - i));
  const tw = seg(t, 0.38, 0.5) - seg(t, 0.63, 0.71), bow = seg(t, 0.47, 0.55) - seg(t, 0.6, 0.65);
  at(g, X, Y, () => {
    shadow(g, 26, 34, 400, 390, 0.42);
    Pg(g, [[-S, -S], [S, -S], [S, S], [-S, S]], lin(g, -S, -S, S, S, '#e4bc88', '#c2945a'));
    R(g, -128, -128, 270, 270, 26, 'rgba(60,35,10,0.35)'); R(g, -138, -138, 270, 270, 28, lin(g, -130, -130, 130, 130, '#fffaf0', '#e4d5bd')); for (const q of [-70, 0, 70]) P(g, `M${q - 20} -132C${q} -60 ${q - 30} 40 ${q + 14} 126`, null, 'rgba(150,120,85,0.3)', 4);
    E(g, -4, -4, 42, 42, null, '#7f8f5a', 5); P(g, 'M-4 -34C22 -20 22 14 -4 28C-30 14 -30 -20 -4 -34Z', '#7f8f5a');
    [0, 2, 1, 3].forEach((q, i) => flap(g, q * (Math.PI / 2), k[i]));
    const L = S * tw; g.lineCap = 'butt';
    for (const [c, w, o] of [['rgba(40,20,5,0.35)', 12, 5], ['#a8392b', 10, 0], ['#e5745a', 3, -2]] as const) { Pg(g, [[-L, o], [L, o]], null, c, w, false); Pg(g, [[o, -L], [o, L]], null, c, w, false); }
    if (bow > 0) at(g, 0, 0, () => { for (const s of [-1, 1]) { at(g, 0, 0, () => { P(g, 'M0 0C30 -80 130 -70 104 -10C90 26 30 24 0 0Z', 'rgba(168,57,43,0.18)', '#a8392b', 10); P(g, 'M0 0C30 -80 130 -70 104 -10', null, '#e5745a', 3); P(g, 'M0 0C30 40 50 80 92 104', null, '#a8392b', 9); }, 0.05 * wave(t, 2), s, 1); } E(g, 0, 0, 17, 15, '#c24a37'); }, -0.5, bow);
  }, -0.14 + 0.012 * wave(t, 1));
};
export const K201ParcelFold: React.FC = () => <Scene st={bg} dr={dr} />;
