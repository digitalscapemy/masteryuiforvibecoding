import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: Stop[]) => st(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C, x: number, y: number, r: number, ...s: Stop[]) => st(c.createRadialGradient(x, y, 0, x, y, r), s);
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const sh = (c: C, x: number, y: number, rx: number, ry: number, a: number, h = '#000000') => { c.save(); c.translate(x, y); c.scale(1, ry / rx); c.fillStyle = rg(c, 0, 0, rx, ca(h, a), [0.5, ca(h, a * 0.55)], [1, ca(h, 0)]); c.fillRect(-rx, -rx, 2 * rx, 2 * rx); c.restore(); };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };

/** Seramik kintsugi: piala putih tulang retak dibaiki emas, cahaya emas mengalir di sepanjang retakan. */
const X = 1320, CR = ['M1196 250L1232 312L1214 372L1262 430L1248 486L1300 540', 'M1232 312L1302 336L1352 306L1400 352L1450 330', 'M1262 430L1340 448L1384 412L1430 446', 'M1340 448L1352 520L1330 580', 'M1302 336L1290 262', 'M1400 352L1416 268', 'M1318 640L1334 690L1310 742L1340 800', 'M1334 690L1368 716', 'M1310 742L1262 784', 'M1214 372L1180 356']; const PR = crv([[158, 232], [160, 250], [152, 340], [128, 440], [86, 530], [40, 580], [22, 606], [20, 650], [30, 684], [24, 716], [52, 760], [104, 792], [112, 820]], 8); const CE: Stop[] = [[0, '#6f695f'], [0.14, '#c9c2b4'], [0.32, '#fffdf6'], [0.5, '#f0eade'], [0.74, '#c4bcac'], [0.9, '#8f887a'], [1, '#5f5a50']];
const bg = (c: C) => { full(c, rg(c, X, 440, 1400, '#4a4a50', '#2b2b30', '#17171a')); c.fillStyle = lg(c, 0, 880, 0, H, '#232327', '#111113'); c.fillRect(0, 880, W, 200); sh(c, X + 40, 908, 330, 44, 0.75); grain(c, 0.05, 6, 26000); for (const s of [-1, 1]) { const d = `M${X + s * 146} 290C${X + s * 262} 270 ${X + s * 268} 440 ${X + s * 104} 492`; ps(c, d, lg(c, X + s * 100, 0, X + s * 260, 0, ...(s < 0 ? ['#e8e2d4', '#fffdf6', '#8f887a'] : ['#8f887a', '#d8d1c2', '#6f695f']) as Stop[]), 31); ps(c, d.replace('290', '284'), 'rgba(255,255,255,.3)', 7); } lathe(c, X, [[150, 846], [156, 856], [156, 898]], CE, 0.15); el(c, X, 846, 150, 22, '#dcd5c6'); lathe(c, X, PR, CE, 0.15); el(c, X, 232, 158, 25, '#8a8376'); el(c, X, 236, 147, 20, lg(c, X - 147, 0, X + 147, 0, '#3a3630', '#7a7468', '#2f2c27')); es(c, X, 232, 158, 25, '#fffdf6', 6); };
const draw = (c: C, t: number) => {
  glow(c, X, 430, 420, '#e8a83a', 0.16 + 0.05 * wave(t, 1)); for (const [i, d] of CR.entries()) { const p = new Path2D(d); c.strokeStyle = '#5a3a0c'; c.lineWidth = 15; c.stroke(p); c.strokeStyle = '#c98f2c'; c.lineWidth = 11; c.stroke(p); c.strokeStyle = '#ffe08a'; c.lineWidth = 4; c.stroke(p); c.save(); c.globalCompositeOperation = 'lighter'; c.setLineDash([90, 310]); c.lineDashOffset = -400 * (t * 2) + i * 70; for (const [w, a] of [[34, 0.12], [20, 0.2], [9, 0.75]]) { c.strokeStyle = `rgba(255,206,110,${a})`; c.lineWidth = w; c.stroke(p); } c.restore(); } for (const s of [-1, 1]) { const d = s < 0 ? 'M1128 300L1146 352L1112 398' : 'M1520 330L1492 372L1508 420'; ps(c, d, '#5a3a0c', 13); ps(c, d, '#d9a23a', 9); ps(c, d, ca('#fff3c0', 0.5 + 0.5 * wave(t, 2, s * 0.2)), 4); } for (const [x, y] of [[1232, 312], [1302, 336], [1400, 352], [1262, 430], [1340, 448], [1334, 690]]) { el(c, x, y, 11, 10, '#c98f2c'); el(c, x - 2, y - 2, 6, 5, '#ffe9a6'); }
  for (let i = 0; i < 7; i++) { const [x, y] = [[1232, 312], [1400, 352], [1262, 430], [1340, 448], [1334, 690], [1290, 262], [1450, 330]][i]; spk(c, x, y, 62, '#ffd98a', Math.max(0, wave(t, 2, i * 0.17)) ** 5); } for (let i = 0; i < 64; i++) { const u = fr(t + i * i * 0.137), x = X - 330 + ((i * 197) % 660) + 26 * Math.sin(u * 7 + i), y = 880 - 840 * u; glow(c, x, y, 15, '#ffcf6a', 0.8 * Math.sin(Math.PI * u)); el(c, x, y, 2.3, 2.3, ca('#fff0c4', Math.sin(Math.PI * u))); } vig(c, 0.35);
};
export const C0583KintsugiCup: React.FC = () => <Cv draw={draw} bg={bg} />;
