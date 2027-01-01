import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: string | CanvasGradient, rot = 0) => { c.fillStyle = f; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, 0, TAU); c.fill(); };
const es = (c: C, x: number, y: number, rx: number, ry: number, s: string | CanvasGradient, w: number, rot = 0, a0 = 0, a1 = TAU) => { c.strokeStyle = s; c.lineWidth = w; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), rot, a0, a1); c.stroke(); };
const ln = (c: C, p: number[][], s: string | CanvasGradient, w: number) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); c.strokeStyle = s; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, rot: number, s: number | [number, number], f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); if (typeof s === 'number') c.scale(s, s); else c.scale(s[0], s[1]); f(); c.restore(); };
const ca = (h: string, a: number) => { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a)).toFixed(5)})`; };
const mx = (a: string, b: string, k0: number) => { const k = Math.max(0, Math.min(1, k0)), p = parseInt(a.slice(1), 16), q = parseInt(b.slice(1), 16), f = (s: number) => Math.round(((p >> s) & 255) * (1 - k) + ((q >> s) & 255) * k); return '#' + ((1 << 24) | (f(16) << 16) | (f(8) << 8) | f(0)).toString(16).slice(1); };
const glow = (c: C, x: number, y: number, r: number, h: string, a: number, add = true) => { if (a <= 0 || r <= 0) return; const o = c.globalCompositeOperation; if (add) c.globalCompositeOperation = 'lighter'; c.fillStyle = rg(c, x, y, r, ca(h, a), [0.35, ca(h, a * 0.4)], [1, ca(h, 0)]); c.fillRect(x - r, y - r, 2 * r, 2 * r); c.globalCompositeOperation = o; };
const vig = (c: C, a: number, h = '#000000') => { c.fillStyle = st(c.createRadialGradient(W / 2, H / 2, H * 0.45, W / 2, H / 2, W * 0.62), [ca(h, 0), ca(h, a)]); c.fillRect(0, 0, W, H); };
const fr = (x: number) => ((x % 1) + 1) % 1;
const star = (c: C, x: number, y: number, r: number, k: number, n: number, rot: number, f: string | CanvasGradient) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = rot - Math.PI / 2 + (i * Math.PI) / n, q = i % 2 ? r * k : r; c.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } c.closePath(); c.fillStyle = f; c.fill(); };
const spk = (c: C, x: number, y: number, r: number, h: string, a: number) => { if (a <= 0.01) return; glow(c, x, y, r * 0.7, h, a * 0.5); c.fillStyle = ca('#ffffff', a); c.beginPath(); for (let i = 0; i < 8; i++) { const q = i % 2 ? r * 0.07 : i % 4 ? r * 0.62 : r, b = (i * Math.PI) / 4 - Math.PI / 2; c.lineTo(x + Math.cos(b) * q, y + Math.sin(b) * q); } c.fill(); };
/** Jasad putaran tampak depan: prof [jejari, y]; col = gradien melintang; ry = nisbah elips. */
const lathe = (c: C, x: number, prof: number[][], col: Stop[], ry = 0.16) => {
  const R = Math.max(...prof.map((p) => p[0])), a = prof[0], z = prof[prof.length - 1];
  c.beginPath(); c.moveTo(x - a[0], a[1]); prof.forEach((p) => c.lineTo(x - p[0], p[1])); c.ellipse(x, z[1], z[0], z[0] * ry, 0, Math.PI, 0, true); [...prof].reverse().forEach((p) => c.lineTo(x + p[0], p[1])); c.closePath();
  c.fillStyle = lg(c, x - R, 0, x + R, 0, ...col); c.fill();
};
/** Licinkan profil (Catmull-Rom). */
const crv = (p: number[][], n = 10) => { const o: number[][] = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], d = p[i + 1], e = p[Math.min(p.length - 1, i + 2)]; for (let k = 0; k < n; k++) { const u = k / n; o.push(b.map((_, j) => 0.5 * (2 * b[j] + (d[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * d[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * d[j] + e[j]) * u * u * u))); } } o.push(p[p.length - 1]); return o; };
const GOLD: Stop[] = [[0, '#5e3a08'], [0.12, '#b9812a'], [0.26, '#ffe9a6'], [0.36, '#e0a93f'], [0.55, '#8a5614'], [0.72, '#d79b34'], [0.84, '#fff0bd'], [0.93, '#b27823'], [1, '#4c2e06']];
const beam = (c: C, x: number, y: number, ang: number, len: number, w0: number, w1: number, h: string, a: number) => { c.save(); c.globalCompositeOperation = 'lighter'; c.translate(x, y); c.rotate(ang); for (const k of [1, 0.66, 0.36]) { c.fillStyle = lg(c, 0, 0, 0, len, ca(h, a * 0.5), [0.5, ca(h, a * 0.2)], [1, ca(h, 0)]); c.beginPath(); c.moveTo(-w0 * k, 0); c.lineTo(w0 * k, 0); c.lineTo(w1 * k, len); c.lineTo(-w1 * k, len); c.fill(); } c.restore(); };
/** Warna logam dari k 0..1 melalui senarai hentian. */
const ramp = (s: string[], k: number) => { const q = Math.max(0, Math.min(0.9999, k)) * (s.length - 1), i = Math.floor(q); return mx(s[i], s[i + 1], q - i); };
const GR = ['#4c2c06', '#8f5b14', '#d39a34', '#ffe29a', '#fff8dc', '#e8b14a', '#9a6418'];

/** 3D kanvas: piala emas generik berputar di atas pedestal gelap, kilauan mengelilingi badannya. */
const X = 1310; const bg = (c: C) => { full(c, rg(c, X, 430, 1400, '#4a3616', '#1c140a', '#070504')); c.fillStyle = lg(c, 0, 820, 0, H, 'rgba(0,0,0,0)', 'rgba(0,0,0,.8)'); c.fillRect(0, 820, W, 260); el(c, X, 960, 400, 72, '#050403'); el(c, X, 930, 380, 68, lg(c, X - 380, 0, X + 380, 0, '#0c0a08', '#4a4238', '#17130e', '#5a5044', '#0c0a08')); es(c, X, 930, 380, 68, '#8a6a2c', 3); };
const PR = crv([[146, 168], [150, 182], [144, 260], [126, 360], [92, 446], [46, 500], [26, 530], [22, 590], [34, 620], [22, 644], [30, 690], [66, 724], [96, 742], [100, 760]], 8); const draw = (c: C, t: number) => {
  const an = TAU * t; beam(c, X, -30, 0, 1080, 60, 420, '#ffd98a', 0.2); for (let i = 0; i < 24; i++) { const a = (i / 24) * TAU + an; if (Math.sin(a) < 0) continue; const x = X + Math.cos(a) * 372, y = 930 + Math.sin(a) * 66; ln(c, [[x, y + 1], [x, y + 28]], ca('#e0b45a', 0.25 + 0.6 * Math.max(0, Math.cos(a - 1)) ** 3), 4); } el(c, X, 906, 250, 42, 'rgba(0,0,0,.5)');
  const hd = (s: number) => { const a = an + (s > 0 ? 0 : Math.PI), z = Math.sin(a), k = Math.cos(a), P = (u: number) => { const q = -1.35 + 3.0 * u, r = 128 + 104 * Math.cos(q - 0.15), y = 300 + 118 * Math.sin(q) + 20 * u; return [X + k * r, y + z * r * 0.12]; }, n = 30; for (const [w, f] of [[30, 0], [21, 1], [7, 2]]) for (let i = 0; i < n; i++) { const p = P(i / n), q = P((i + 1) / n), g = 0.5 + 0.5 * Math.sin(i * 0.4 + an * 2 + s); ln(c, [p, q], f === 0 ? '#4c2c06' : f === 1 ? ramp(GR, 0.2 + 0.6 * g) : ca('#fff8dc', 0.75 * g), w); } const e = P(1); el(c, e[0], e[1], 19, 19, rg(c, e[0] - 6, e[1] - 6, 24, '#fff8dc', '#d39a34', '#4c2c06')); return z; };
  for (const s of [-1, 1]) if (Math.sin(an + (s > 0 ? 0 : Math.PI)) < 0) hd(s); lathe(c, X, [[150, 826], [158, 838], [158, 896]], [[0, '#050403'], [0.25, '#5a5148'], [0.4, '#1a1612'], [0.75, '#3a332a'], [1, '#050403']], 0.17); el(c, X, 826, 150, 25, '#2a241d'); lathe(c, X, [[104, 758], [122, 772], [122, 824]], GOLD, 0.17); el(c, X, 758, 104, 17, '#c98f33'); lathe(c, X, PR, GOLD, 0.16);
  for (let i = 0; i < 18; i++) { const a = (i / 18) * TAU + an; if (Math.sin(a) < 0.02) continue; const k = Math.cos(a), g = Math.max(0, Math.cos(a - 1.05 )) ** 6 + 0.6 * Math.max(0, Math.cos(a - 2.3)) ** 10; const seg = PR.filter((p) => p[1] > 330 && p[1] < 500); ln(c, seg.map((p) => [X + k * p[0] * 0.99, p[1] + Math.sin(a) * p[0] * 0.15]), ca('#5e3a08', 0.5), 7); ln(c, seg.map((p) => [X + k * p[0] * 0.99 + 4, p[1] + Math.sin(a) * p[0] * 0.15]), ca('#fff6d0', 0.2 + 0.8 * g), 3); } for (let i = 0; i < 3; i++) { const a = (i / 3) * TAU + an + 0.5, z = Math.sin(a); if (z < 0.05) continue; at(c, X + Math.cos(a) * 140, 262 + z * 21, 0, [z, 1], () => { star(c, 2, 3, 47, 0.46, 5, 0, '#5e3a08'); star(c, 0, 0, 46, 0.46, 5, 0, lg(c, -40, -40, 40, 40, '#fff8dc', '#e8b14a', '#b9812a')); }); } el(c, X, 168, 147, 24, '#5e3a08'); el(c, X, 171, 136, 19, lg(c, X - 136, 0, X + 136, 0, '#2a1804', '#a8741e', '#3a2408')); es(c, X, 168, 147, 24, '#ffe9a6', 5); for (const y of [318, 510]) { const r = y < 400 ? 136 : 42; c.strokeStyle = lg(c, X - r, 0, X + r, 0, ...GOLD); c.lineWidth = 11; c.beginPath(); c.ellipse(X, y, r, r * 0.16, 0, 0, Math.PI); c.stroke(); } for (const s of [-1, 1]) if (Math.sin(an + (s > 0 ? 0 : Math.PI)) >= 0) hd(s);
  for (let i = 0; i < 90; i++) { const a = i * 2.399 + an, r = 180 + ((i * 67) % 260), u = fr(t + i * 0.377), x = X + Math.cos(a) * r, y = 920 - 860 * u + Math.sin(a) * 40, f = Math.sin(Math.PI * u) * (0.4 + 0.6 * Math.max(0, wave(t, 5, i * 0.37))); el(c, x, y, 2.3, 2.3, ca('#ffe9a6', f)); if (i % 4 === 0) glow(c, x, y, 20, '#ffcf6a', f * 0.8); } for (let i = 0; i < 5; i++) spk(c, X + [-96, 70, -30, 110, 10][i], [200, 236, 430, 330, 740][i], 60, '#fff0bd', Math.max(0, wave(t, 2, i * 0.23)) ** 6); vig(c, 0.3);
};
export const C0553TrophyTurntable: React.FC = () => <Cv draw={draw} bg={bg} />;
