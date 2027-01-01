import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kek rahsia: hirisan keluar, isi bertukar merah jambu dan biru. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
/** Kanvas 4K deterministik; lapisan pegun bg dilukis sekali sahaja. */
const stage = (bg: ((c: C) => void) | null, draw: (c: C, t: number) => void): React.FC => {
  let still: HTMLCanvasElement | null = null;
  return () => {
    const t = useT() % 1, ref = React.useRef<HTMLCanvasElement>(null);
    React.useLayoutEffect(() => {
      const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
      if (bg && !still) { const [e, g] = mk(W * 2, H * 2); g.scale(2, 2); g.lineCap = g.lineJoin = 'round'; bg(g); still = e; }
      c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
      if (still) c.drawImage(still, 0, 0); else c.clearRect(0, 0, W * 2, H * 2);
      c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = c.lineJoin = 'round';
      draw(c, t);
    });
    return <AbsoluteFill><canvas ref={ref} width={W * 2} height={H * 2} style={{width: W, height: H}} /></AbsoluteFill>;
  };
};

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, 0, '#fff0c8', '#ffe8b0', '#ffdf9a'); c.fillRect(0, 0, W, H); bl(c, 40, (c) => { el(c, 1230, 420, 520, 420, '#fffaf0aa'); }); P(c, 'M0 830H1920V1080H0Z', lg(c, 0, 830, 0, H, '#ffffff', '#e8e6f2')); bl(c, 18, (c) => el(c, 1250, 990, 330, 26, '#6a5a8a66')); };
const draw = (c: C, t: number) => {
  const X = 1230, Y = 800, R = 370, ry = 118, h = 300, m = 0.5 - 0.5 * Math.cos(TAU * t), pb = ss(0.3, 0.7, 0.5 + 0.5 * wave(t, 2, -0.25)), FQ = (k: number) => mix(mix('#ff9ac0', '#8ac4fa', pb), '#5a3a7a', k), o = ss(0.1, 0.9, m) * 210, A = 0.62, B = 1.42, dm = (A + B) / 2, dx = Math.cos(dm) * o, dy = Math.sin(dm) * o * 0.42, p = (a: number, z: number, r = R) => [X + Math.cos(a) * r, Y + Math.sin(a) * r * ry / R - z]; P(c, `M${X - 60} 980C${X - 30} 950 ${X - 26} 920 ${X - 30} 880H${X + 30}C${X + 26} 920 ${X + 30} 950 ${X + 60} 980Z`, lg(c, X - 60, 0, X + 60, 0, '#d8d4e4', '#ffffff', '#c8c4d8')); el(c, X, 982, 150, 22, lg(c, X - 150, 0, X + 150, 0, '#d8d4e4', '#ffffff', '#c8c4d8')); el(c, X, Y + 30, 530, 172, '#c8c4d8'); el(c, X, Y + 16, 530, 172, lg(c, X - 530, 0, X + 530, 0, '#eceaf4', '#ffffff', '#dcd8e8')); el(c, X, Y + 16, 496, 158, null, '#d8d4e6', 4);
  const arc = (a0: number, a1: number, z: number, n = 30, r = R) => Array.from({length: n + 1}, (_, i) => p(lp(a0, a1, i / n), z, r)); const wall = (a0: number, a1: number) => { pl(c, [...arc(a0, a1, 0), ...arc(a1, a0, h)], lg(c, X - R, 0, X + R, 0, '#dcd6e6', '#ffffff', '#fbf8fd', '#d4cee2')); }; const cut = (a: number) => { const q = (u: number, z: number) => [lp(X, p(a, 0)[0], u), lp(Y, p(a, 0)[1], u) - z]; const F = (z0: number, z1: number, col: string) => pl(c, [q(0, z0), q(0.955, z0), q(0.955, z1), q(0, z1)], col); pl(c, [q(0, 0), q(1, 0), q(1, h), q(0, h)], '#fdfbfe'); const sp = a < 1 ? 0.16 : 0.02; [[10, 84], [108, 182], [206, 276]].forEach(([z0, z1], k) => { F(z0, z1, FQ(sp + k * 0.015)); for (let i = 0; i < 34; i++) { const r = mulberry32(i + k * 50 + (a < 1 ? 0 : 300)), d = q(0.02 + r() * 0.91, z0 + 5 + r() * (z1 - z0 - 10)); el(c, d[0], d[1], 2 + r() * 4, 2 + r() * 3, r() > 0.5 ? al('#ffffff', 0.32) : FQ(sp + 0.16)); } }); }; const top = (a0: number, a1: number, full: boolean) => { pl(c, full ? [...arc(a0, a1, h, 60)] : [[X, Y - h], ...arc(a0, a1, h)], rg(c, X - 90, Y - h - 40, 480, '#ffffff', '#fcf9fe', '#e8e2f0')); }; const dol = (a: number) => { const d = p(a, h, R - 44), s = 1 + 0.1 * Math.sin(a); el(c, d[0] + 4, d[1] + 8, 38 * s, 17 * s, '#b8aed022'); [[38, 0], [29, 15], [19, 28], [9, 39]].forEach(([r, z]) => el(c, d[0], d[1] - z * s, r * s, r * s * 0.52, lg(c, d[0] - r, 0, d[0] + r, 0, '#ffffff', '#fdfafe', '#dcd4e8'))); const k = Math.round(a * 10); el(c, d[0], d[1] - 47 * s, 13 * s, 13 * s, rg(c, d[0] - 4, d[1] - 51 * s, 18, '#ffffff', k % 2 ? '#ff9ac0' : '#8ac4fa')); };
  const piece = (a0: number, a1: number, cutA: number[], n: number) => { const ds = Array.from({length: n}, (_, i) => lp(a0, a1, (i + 0.5) / n)).sort((a, b) => Math.sin(a) - Math.sin(b)); if (cutA.length) { } wall(Math.max(a0, a0), a1); cutA.forEach(cut); top(a0, a1, false); for (let i = 0; i < n * 4; i++) { const a = lp(a0, a1, (i + 0.5) / (n * 4)), d = p(a, 8); if (Math.sin(a) > -0.05) el(c, d[0], d[1], 15, 15, rg(c, d[0] - 4, d[1] - 5, 22, '#ffffff', '#f4eef8', '#cfc6de')); } for (let i = 0; i < 46 * n / 11; i++) { const r = mulberry32(i + 900 + n), a = lp(a0, a1, 0.03 + r() * 0.94), rr2 = Math.sqrt(r()) * (R - 96), d = p(a, h, rr2); at(c, d[0], d[1], r() * 6, 1, () => rr(c, -8, -2.6, 16, 5.2, 2.6, ['#ff9ac0', '#8ac4fa', '#ffe08a', '#d8b8f4'][i % 4])); } ds.forEach(dol); }; void piece; wall(B, PI); wall(0, A); cutIn(c, () => { cut(A); cut(B); }, X, Y, h); pl(c, [[X, Y - h], ...arc(B, TAU + A, h, 60)], rg(c, X - 90, Y - h - 40, 480, '#ffffff', '#fcf9fe', '#e8e2f0')); const sprk = (a0: number, a1: number, n: number, sd: number) => { for (let i = 0; i < n; i++) { const r = mulberry32(i + sd), a = lp(a0, a1, 0.03 + r() * 0.94), d = p(a, h, Math.sqrt(0.04 + r() * 0.96) * (R - 96)); at(c, d[0], d[1], r() * 6, 1, () => rr(c, -8, -2.6, 16, 5.2, 2.6, ['#ff9ac0', '#8ac4fa', '#ffe08a', '#d8b8f4'][i % 4])); } }, bead = (a0: number, a1: number, n: number) => { for (let i = 0; i < n; i++) { const a = lp(a0, a1, (i + 0.5) / n), d = p(a, 8); if (Math.sin(a) > -0.05) el(c, d[0], d[1], 15, 15, rg(c, d[0] - 4, d[1] - 5, 22, '#ffffff', '#f4eef8', '#cfc6de')); } }; sprk(B, TAU + A, 60, 900); bead(B, TAU + A, 54); Array.from({length: 13}, (_, i) => lp(B, TAU + A, (i + 0.5) / 13)).sort((a, b) => Math.sin(a) - Math.sin(b)).forEach(dol);
  c.save(); c.translate(dx, dy); el(c, X + Math.cos(dm) * 200, Y + Math.sin(dm) * 64 + 12, 150, 34, al('#6a5a8a', 0.2 * Math.min(1, o / 40))); cut(B); wall(A, B); top(A, B, false); sprk(A, B, 9, 1300); bead(A, B, 7); [A + 0.2, B - 0.2].forEach(dol); c.restore(); for (let i = 0; i < 34; i++) { const r = mulberry32(i + 40), u = fr(t * 2 + r()), x = r() * W, y = -30 + u * 1130, k = Math.min(1, Math.sin(PI * u) * 3); at(c, x + 26 * Math.sin(u * 6 + i), y, i + u * 9, [k, k * Math.cos(u * 17 + i)], () => i % 2 ? rr(c, -11, -7, 22, 14, 3, i % 4 > 1 ? '#ffb0cc' : '#a4d0fa') : el(c, 0, 0, 9, 9, i % 4 ? '#ffb0cc' : '#a4d0fa')); }
};
const cutIn = (c: C, f: () => void, X: number, Y: number, h: number) => { c.save(); f(); ln(c, X, Y, X, Y - h, '#e0d8ea', 3); c.restore(); };
export const C0777RevealCakeSlice: React.FC = stage(bg, draw);
