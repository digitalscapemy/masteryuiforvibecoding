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
const pf = (c: C, d: string, f: string | CanvasGradient) => { c.fillStyle = f; c.fill(new Path2D(d)); };
const ps = (c: C, d: string, s: string | CanvasGradient, w: number) => { c.strokeStyle = s; c.lineWidth = w; c.stroke(new Path2D(d)); };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const pg = (c: C, p: number[][], f: string | CanvasGradient, s?: string, w = 1) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.closePath(); c.fillStyle = f; c.fill(); if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const grain = (c: C, a: number, seed = 5, n = 26000, dark = '#000000', light = '#ffffff') => { const r = mulberry32(seed); for (let i = 0; i < n; i++) { c.fillStyle = ca(r() > 0.5 ? light : dark, a * r()); c.fillRect(r() * W, r() * H, 1 + r() * 1.6, 1 + r() * 1.6); } };
const fr = (x: number) => ((x % 1) + 1) % 1;
const arr = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const leaf = (c: C, x: number, y: number, rot: number, l: number, w: number, f: string | CanvasGradient, v?: string) => at(c, x, y, rot, 1, () => { c.fillStyle = f; c.beginPath(); c.moveTo(0, 0); c.bezierCurveTo(l * 0.25, -w, l * 0.7, -w * 0.8, l, 0); c.bezierCurveTo(l * 0.7, w * 0.8, l * 0.25, w, 0, 0); c.fill(); if (v) { c.strokeStyle = v; c.lineWidth = Math.max(1, w * 0.07); c.beginPath(); c.moveTo(0, 0); c.lineTo(l * 0.92, 0); c.stroke(); } });

/** Seni garisan emas: tiga tingkat balkoni rumah opera, lampu balkoni menyala bergilir. */
const G = '#e6b85a'; const bg = (c: C) => { full(c, rg(c, 960, 420, 1250, '#6a1222', '#420a16', '#1c0409')); grain(c, 0.05, 3); };
const draw = (c: C, t: number) => {
  const arcY = (y: number, x: number, k: number) => y + k * ((x - 960) / 960) ** 2 * -1; for (let L = 0; L < 3; L++) { const y = 210 + L * 236, k = [120, 70, 20][L], n = 9, w = 216; for (let i = 0; i < n; i++) { const x = 96 + i * w - 0, u = (i - 4) / 4, q = arcY(y, x, k), on = Math.max(0, Math.sin(TAU * (t * 2 - (i + L * 3) / 9))) ** 2; if (on > 0.01) { glow(c, x, q - 26, 180, '#ffb95a', 0.5 * on); } const sx = 1 - 0.14 * Math.abs(u); at(c, x, q, -u * 0.05 * (3 - L) * 0.5, [sx, 1], () => { const A = 'M-84 20L-84 -84C-84 -140 84 -140 84 -84L84 20'; pf(c, A + 'Z', mx('#260509', '#a8482a', on * 0.75)); ps(c, A, G, 3.4); ps(c, 'M-74 20L-74 -82C-74 -128 74 -128 74 -82L74 20', G, 1.5); for (const s of [-1, 1]) { ps(c, `M${s * 74} -84C${s * 20} -100 ${s * 26 + 5 * wave(t, 1, i * 0.1)} -20 ${s * 72} 16`, G, 2.2); ps(c, `M${s * 74} -60C${s * 40} -60 ${s * 44} -20 ${s * 73} -4`, G, 1.5); ps(c, `M${s * 74} -34C${s * 56} -34 ${s * 58} -14 ${s * 73} -10`, G, 1.3); } ps(c, 'M-26 20L-26 -14C-26 -30 26 -30 26 -14L26 20', G, 2.2); ps(c, 'M0 -152c-22 -6 -26 -26 -8 -30c-6 -14 22 -14 16 0c18 4 14 24 -8 30', G, 2.4); for (const s of [-1, 1]) ps(c, `M${s * 14} -148c${s * 20} 4 ${s * 30} -12 ${s * 18} -20c${s * -10} -4 ${s * -14} 8 ${s * -4} 10`, G, 2); }); }
    const P = arr(61, (i) => [i * 32, arcY(y + 26, i * 32, k)]), Q = P.map((p) => [p[0], p[1] + 66]); pg(c, [...P, ...[...Q].reverse()], '#5a0e1c'); ln(c, P, G, 5); ln(c, P.map((p) => [p[0], p[1] + 9]), G, 1.6); ln(c, Q, G, 4); ln(c, Q.map((p) => [p[0], p[1] - 8]), G, 1.5); for (let i = 0; i < 27; i++) { const x = 36 + i * 72, yy = arcY(y + 62, x, k); if (i % 3 === 1) { es(c, x, yy, 19, 19, G, 2.4); for (let m = 0; m < 6; m++) at(c, x, yy, m * 1.047, 1, () => ps(c, 'M0 0C-7 -6 -6 -14 0 -16C6 -14 7 -6 0 0', G, 1.6)); } else { const s = i % 3 ? 1 : -1; ps(c, `M${x - s * 30} ${yy + 9}C${x - s * 10} ${yy + 20} ${x + s * 20} ${yy + 10} ${x + s * 15} ${yy - 7}C${x + s * 8} ${yy - 19} ${x - s * 10} ${yy - 10} ${x - s * 2} ${yy}`, G, 2.3); leaf(c, x - s * 16, yy + 9, s > 0 ? -1.9 : -1.2, 19, 5, G); } } for (let i = 0; i < 8; i++) { const x = 204 + i * w, yy = arcY(y + 36, x, k), on = Math.max(0, Math.sin(TAU * (t * 2 - (i + 0.5 + L * 3) / 9))) ** 2, b = 0.25 + 0.75 * on; glow(c, x, yy - 40, 90, '#ffd98a', 0.9 * b); ps(c, `M${x} ${yy}L${x} ${yy - 20}M${x - 15} ${yy - 20}C${x - 15} ${yy - 8} ${x + 15} ${yy - 8} ${x + 15} ${yy - 20}`, G, 2.6); el(c, x, yy - 38, 11, 14, mx('#8a5a2a', '#fff6d6', b)); es(c, x, yy - 38, 11, 14, G, 2); } }
  ps(c, 'M-20 896C480 930 1440 930 1940 896', G, 4); for (let i = 0; i < 7; i++) { const u = fr(t + i * 0.618); glow(c, 120 + ((i * 397) % 1700), 1000 - 900 * u, 15, '#ffdf9a', 0.6 * Math.sin(Math.PI * u)); } c.fillStyle = lg(c, 0, 830, 0, H, 'rgba(20,3,7,0)', 'rgba(20,3,7,.92)'); c.fillRect(0, 830, W, 250);
};
export const C0528OperaBalconies: React.FC = () => <Cv draw={draw} bg={bg} />;
