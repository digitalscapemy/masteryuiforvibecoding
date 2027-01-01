import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number | number[], f: string | CanvasGradient) => { c.fillStyle = f; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); };
const rs = (c: C, x: number, y: number, w: number, h: number, r: number | number[], s: string | CanvasGradient, lw: number) => { c.strokeStyle = s; c.lineWidth = lw; c.beginPath(); c.roundRect(x, y, w, h, r); c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Naik di a..b, turun di c..d (0..1..0). */
const ud = (t: number, a: number, b: number, c: number, d: number) => sm(a, b, t) * (1 - sm(c, d, t));
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });
/** Medan warna halus: f(x,y) → [r,g,b] atau [r,g,b,a] pada grid kecil, dibesarkan licin. */
const fld = (f: (x: number, y: number) => number[], gw = 480, gh = 270) => { const k = document.createElement('canvas'); k.width = gw; k.height = gh; const q = k.getContext('2d', {willReadFrequently: true})!, im = q.createImageData(gw, gh), d = im.data; for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const v = f(((i + 0.5) / gw) * W, ((j + 0.5) / gh) * H), o = (j * gw + i) * 4; d[o] = v[0]; d[o + 1] = v[1]; d[o + 2] = v[2]; d[o + 3] = v[3] ?? 255; } q.putImageData(im, 0, 0); return k; };

/** Porselin merah emas: teko menuang teh ke cawan, wap berpusar di atas meja ukir. */
const bg = (c: C) => { c.drawImage(fld((x, y) => { const k = Math.exp(-(((x - 900) / 800) ** 2) - ((y - 380) / 520) ** 2); return [112 + 92 * k, 14 + 22 * k, 22 + 20 * k]; }), 0, 0, W, H); for (let j = 0; j < 8; j++) for (let i = 0; i < 14; i++) { const x = i * 150 + (j % 2) * 75, y = j * 110; for (const r of [52, 36, 20]) { es(c, x, y + 30, r, r, 'rgba(240,180,90,.07)', 3.5, 0, Math.PI, 0); } } rr(c, 0, 850, W, 230, 0, lg(c, 0, 850, 0, H, '#7a3418', '#3f140a')); rr(c, 0, 850, W, 18, 0, '#b5602e'); for (let i = 0; i < 22; i++) { const x = i * 92; rs(c, x, 896, 76, 60, 8, 'rgba(240,180,90,.38)', 4); ps(c, `M${x + 14} 926C${x + 26} 906 ${x + 38} 906 ${x + 38} 926S${x + 52} 946 ${x + 62} 926`, 'rgba(240,180,90,.38)', 4); } vig(c, 0.45, '#200406'); };
const RD: Stop[] = ['#5f0a10', [0.18, '#b8202a'], [0.34, '#f2665c'], [0.48, '#c9242c'], [0.8, '#7f0f18'], '#3f060c'];
const peo = (c: C, x: number, y: number, s: number) => at(c, x, y, 0, s, () => { for (let k = 0; k < 3; k++) for (let i = 0; i < 7; i++) { const a = (i / 7) * TAU + k * 0.45, r = 30 - k * 9; el(c, Math.cos(a) * r, Math.sin(a) * r * 0.9, 17 - k * 3, 14 - k * 2, k % 2 ? '#ffe3a0' : '#e9b44c', a); ps(c, `M${Math.cos(a) * (r - 8)} ${Math.sin(a) * (r - 8) * 0.9}L${Math.cos(a) * (r + 10)} ${Math.sin(a) * (r + 10) * 0.9}`, 'rgba(140,70,16,.4)', 1.6); } el(c, 0, 0, 7, 7, '#a8601c'); for (const a of [2.6, 0.5]) leaf(c, Math.cos(a) * 34, Math.sin(a) * 34, a, 40, 11, '#e9b44c', '#a8601c'); });
const draw = (c: C, t: number) => {
  const p = ud(fr(t + 0.22), 0.04, 0.16, 0.66, 0.8); el(c, 820, 936, 660, 56, 'rgba(20,2,4,.5)'); c.beginPath(); c.ellipse(820, 918, 650, 60, 0, 0, Math.PI); c.lineTo(170, 900); c.ellipse(820, 900, 650, 60, 0, Math.PI, 0, true); c.closePath(); c.fillStyle = lg(c, 170, 0, 1470, 0, ...GOLD); c.fill(); el(c, 820, 900, 650, 60, '#8f1620'); el(c, 820, 898, 622, 52, lg(c, 200, 0, 1440, 0, '#7a0f18', '#c9303a', '#8f1620')); es(c, 820, 898, 560, 42, 'rgba(240,190,100,.6)', 3);
  const cup = (x: number, y: number, s: number, f: number) => at(c, x, y, 0, s, () => { el(c, 4, 6, 104, 17, 'rgba(30,2,4,.5)'); el(c, 0, 0, 100, 17, lg(c, -100, 0, 100, 0, ...RD)); es(c, 0, -2, 98, 16, '#f2c76a', 3); lathe(c, 0, crv([[74, -96], [72, -60], [58, -26], [34, -8], [32, 0]], 8), RD, 0.16); peo(c, -4, -50, 0.62); el(c, 0, -96, 74, 13, '#fff6e6'); if (f > 0.02) { el(c, 0, -94, 66 * Math.min(1, 0.6 + 0.4 * f), 10.5 * Math.min(1, 0.6 + 0.4 * f), lg(c, -66, 0, 66, 0, '#a8541a', '#e8a04a', '#8f3f10')); const u = fr(t * 3); es(c, 0, -94, 60 * u, 9 * u, `rgba(255,230,170,${0.8 * (1 - u) * p})`, 2.5); } es(c, 0, -96, 74, 13, '#f2c76a', 4); });
  for (const [x, f] of [[430, 1], [1180, 1]] as number[][]) { cup(x, 904, 1, f); for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4 + x * 0.001); for (const w of [30, 13]) ps(c, `M${x - 20 + i * 13} ${800 - u * 180}c-34 -38 34 -68 0 -112c-20 -28 6 -46 4 -66`, `rgba(255,240,226,${0.13 * Math.sin(Math.PI * u)})`, w); } }
  // teko
  const TX = 1010, TY = 500 + 210 * (1 - p), tl = -0.5 * p; at(c, TX - 130 * (1 - p), TY, tl, 1, () => { ps(c, 'M168 -60C290 -90 290 110 150 110', '#4a080e', 40); ps(c, 'M168 -60C290 -90 290 110 150 110', '#c9242c', 27); ps(c, 'M176 -62C272 -84 272 90 168 98', '#ff8a7a', 6); pf(c, 'M-150 60C-230 70 -260 -30 -320 -96L-286 -110C-240 -60 -220 -30 -150 -30Z', lg(c, -300, -60, -180, 60, '#f2665c', '#a8181f', '#5f0a10')); ps(c, 'M-322 -98L-284 -112', '#f2c76a', 9); lathe(c, 0, crv([[70, -112], [128, -92], [178, -20], [182, 50], [140, 118], [92, 142], [88, 154]], 8), RD, 0.13); ps(c, 'M-128 -70C-170 -20 -172 50 -140 96', 'rgba(255,255,255,.34)', 13); peo(c, -10, 20, 1.75); for (const [x, y, s] of [[-120, 64, 0.7], [112, -24, 0.75], [106, 84, 0.6]]) peo(c, x, y, s); el(c, 0, -110, 76, 15, '#f2c76a'); c.beginPath(); c.ellipse(0, -112, 72, 46, 0, Math.PI, 0); c.fillStyle = lg(c, -72, 0, 72, 0, ...RD); c.fill(); el(c, 0, -166, 17, 15, lg(c, -17, 0, 17, 0, ...GOLD)); el(c, 0, 154, 90, 12, '#e9b44c'); });
  cup(800, 916, 1.24, 1); if (p > 0.6) { const a = (p - 0.6) / 0.4, X0 = TX - 130 * (1 - p), sx = X0 + (-304) * Math.cos(tl) + 104 * Math.sin(tl), sy = TY + -304 * Math.sin(tl) - 104 * Math.cos(tl), d = `M${sx} ${sy}C${sx - 30} ${sy + 60} ${802} ${sy + 120} 802 800`; ps(c, d, '#8f3f10', 13 * a); ps(c, d, '#e8a04a', 7.5 * a); ps(c, d, 'rgba(255,240,200,.7)', 2.4 * a); } for (let i = 0; i < 5; i++) { const u = fr(t * 2 + i / 5); for (const w of [38, 16]) ps(c, `M${760 + i * 20} ${780 - u * 230}c-40 -44 40 -80 0 -130c-24 -32 8 -54 4 -78`, `rgba(255,240,226,${0.15 * Math.sin(Math.PI * u)})`, w); }
  for (let i = 0; i < 16; i++) { const u = fr(t + i * 0.618); glow(c, 1100 + ((i * 173) % 760), 1000 - 960 * u, 16 + (i % 3) * 8, '#ffcf7a', 0.5 * Math.sin(Math.PI * u)); }
};
export const C0486BridalTeaSet: React.FC = () => <Cv draw={draw} bg={bg} />;
