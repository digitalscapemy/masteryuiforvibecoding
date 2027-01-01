import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Belon hitam meletup menjadi serbuk merah jambu dan biru. */
type C = CanvasRenderingContext2D;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const bg = (c: C) => { c.fillStyle = rg(c, 960, 480, 1200, '#ffffff', '#f4f4f8', '#dcdce6'); c.fillRect(0, 0, W, H); };
const PF = Array.from({length: 130}, (_, i) => { const r = mulberry32(i + 1), a = r() * TAU, d = Math.pow(r(), 0.6); return [a, d, r(), r(), r()]; });
const draw = (c: C, t: number) => {
  const X = 960, Y = 440, b = 0.16, u = cl((t - b) / (0.9 - b)), on = t >= b && t < 0.93; if (on) { const R = 1 - Math.exp(-5.2 * u), fd = (1 - ss(0.45, 1, u)); [0, 1].forEach((pass) => PF.forEach(([a, d, p, q, s], i) => { const pk = Math.cos(a + 0.5 * Math.sin(a * 2)) < 0, D = R * d * 560, x = X + Math.cos(a) * D * 1.12 + (pk ? -40 : 40) * R, y = Y + Math.sin(a) * D * 0.82 + 190 * u * u * (0.4 + p) - 20 * Math.sin(u * 3 + i), rad = (34 + 130 * s) * (0.35 + R * 1.05) * (pass ? 0.62 : 1), col = pk ? (pass ? ['#ff6a9e', '#ff94bc', '#ffc0d6'][i % 3] : '#ff8ab4') : (pass ? ['#3fa0f0', '#74bdf8', '#b4dcfc'][i % 3] : '#62b0f4'); c.fillStyle = rg(c, x - rad * 0.2, y - rad * 0.25, rad, al(col, (pass ? 0.62 : 0.42) * fd), al(col, (pass ? 0.34 : 0.2) * fd), al(col, 0)); c.beginPath(); c.arc(x, y, rad * 1.2, 0, TAU); c.fill(); })); for (let i = 0; i < 420; i++) { const r = mulberry32(i + 900), a = r() * TAU, D = (1 - Math.exp(-(4 + r() * 3) * u)) * (200 + r() * 620), pk = Math.cos(a) < 0, x = X + Math.cos(a) * D, y = Y + Math.sin(a) * D * 0.84 + 420 * u * u * (0.5 + r()), s = (1.6 + r() * 5) * (1 - 0.5 * u); el(c, x, y, s, s, al(pk ? ['#ff5a92', '#ff9ac0'][i % 2] : ['#2f94ec', '#8accfa'][i % 2], Math.min(1, fd * 1.3))); } for (let i = 0; i < 13; i++) { const r = mulberry32(i + 70), a = i * TAU / 13 + r() * 0.3, D = (1 - Math.exp(-6 * u)) * (260 + r() * 240), y = Y + Math.sin(a) * D + 900 * u * u, s = 0.7 + r() * 0.8; c.globalAlpha = 1 - ss(0.6, 0.85, u); at(c, X + Math.cos(a) * D, y, a + u * 9 * (i % 2 ? 1 : -1), [s, s * (0.5 + 0.5 * Math.abs(Math.cos(u * 12 + i)))], () => { P(c, 'M-34 -12C-10 -34 24 -26 36 -6C20 2 26 18 6 26C-6 10 -24 18 -34 -12Z', lg(c, -30, -30, 30, 30, '#4a4a56', '#14141a')); P(c, 'M-20 -12Q0 -24 20 -12', null, '#8a8a9a', 3); }); c.globalAlpha = 1; } }
  const ap = t < b ? 1 : ss(0.9, 1, t), str = (sx: number, sy: number, o: number) => P(c, `M${sx} ${sy}C${sx - 30} ${sy + 120} ${sx + 40 * wave(t, 2)} ${sy + 220} ${sx - 6} ${sy + 380}`, null, al('#6a6a78', o), 4); if (t < b || t > 0.9) { const k = t < b ? 1 + 0.05 * ss(0.05, b, t) + 0.012 * wave(t, 25) * ss(0.1, b, t) : 0.15 + 0.85 * ap, y = Y + 8 * wave(t, 1) * 1 + (t > 0.9 ? 0 : 0), rx = 205 * k, ry = 240 * k; c.globalAlpha = t < b ? 1 : ss(0.9, 0.94, t); str(X, y + ry + 24 * k, 1); bl2(c, X, 1010, 190 * k); P(c, `M${X} ${y + ry - 6}l-22 30h44Z`, '#1a1a22'); P(c, `M${X} ${y + ry}C${X - rx * 0.5} ${y + ry} ${X - rx} ${y + ry * 0.45} ${X - rx} ${y - ry * 0.1}C${X - rx} ${y - ry * 0.72} ${X - rx * 0.55} ${y - ry} ${X} ${y - ry}C${X + rx * 0.55} ${y - ry} ${X + rx} ${y - ry * 0.72} ${X + rx} ${y - ry * 0.1}C${X + rx} ${y + ry * 0.45} ${X + rx * 0.5} ${y + ry} ${X} ${y + ry}Z`, rg(c, X - rx * 0.35, y - ry * 0.42, ry * 1.55, '#6a6a7c', '#2c2c38', '#101016', '#1c1c28')); at(c, X - rx * 0.42, y - ry * 0.5, -0.6, k, () => { el(c, 0, 0, 22, 62, '#ffffffaa'); el(c, 4, 88, 10, 15, '#ffffff66'); }); P(c, `M${X + rx * 0.3} ${y + ry * 0.72}Q${X + rx * 0.82} ${y + ry * 0.36} ${X + rx * 0.84} ${y - ry * 0.16}`, null, '#ffffff2c', 15 * k); [[-0.5, '#ff6a9e'], [0.5, '#3fa0f0']].forEach(([d, q]) => el(c, X + (d as number) * rx, y + ry * 0.55, rx * 0.3, ry * 0.16, al(q as string, 0.16), null, 0, (d as number) < 0 ? 0.7 : -0.7)); c.globalAlpha = 1; } else { const g = ss(b, 0.55, t); if (g < 1) { c.save(); c.translate(0, 800 * g * g); str(X, Y + 264, 1 - g); c.restore(); } bl2(c, X, 1010, 190 + 200 * u, 1 - ss(0.5, 1, u)); }
};
const bl2 = (c: C, x: number, y: number, r: number, o = 1) => { c.save(); c.translate(x, y); c.scale(1, 0.16); c.fillStyle = rg(c, 0, 0, r, al('#3a3a52', 0.3 * o), al('#3a3a52', 0)); c.beginPath(); c.arc(0, 0, r, 0, TAU); c.fill(); c.restore(); };
export const C0753RevealPop: React.FC = stage(bg, draw);
