import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Pari manta dan anak meluncur dalam laut bercahaya. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#fbe4d0', '#c4e4ec', '#8ac4dc', '#5a9ec4', '#3f7eaa'); c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 520; i++) { const x = r() * W, y = r() * H, L = 70 + r() * 180; P(c, `M${x} ${y}q${L / 2} ${r() * 20 - 10} ${L} 0`, null, al(r() > 0.5 ? '#ffffff' : '#3f8ab4', 0.035 + r() * 0.05), 10 + r() * 18); } P(c, 'M-20 1100V980C160 900 320 1000 460 960S760 1040 900 1010V1100Z', '#35709a'); P(c, 'M1940 1100V920C1800 860 1660 980 1500 980S1240 1040 1100 1040V1100Z', '#35709a'); nz(c, 0.12, 6, 4); };
const draw = (c: C, t: number) => {
  c.save(); c.globalCompositeOperation = 'lighter'; for (let i = 0; i < 9; i++) { const x = 120 + i * 220 + 46 * wave(t, 1, i * 0.23), o = 0.1 + 0.06 * wave(t, 2, i * 0.37); pl(c, [[x - 20, -20], [x + 50, -20], [x + 250 + (i % 3) * 40, H], [x - 10, H]], lg(c, 0, 0, 0, H, al('#fff4dc', o * 0.9), al('#fff4dc', 0))); } c.restore();
  const manta = (x: number, y: number, s: number, rot: number, n: number, p: number, top: string, rim: string, spot: string) => at(c, x, y, rot, s, () => { const f = wave(t, n, p), g = wave(t, n, p - 0.14), W1 = 380, wing = (d: number, off: number) => { const tipY = -40 - 150 * f * 1 + off, mY = -20 - 60 * g + off; return {tip: [d * (W1 - 40 * Math.abs(f)), tipY], m: [d * 190, mY]}; }; c.save(); c.globalAlpha = 0.16; c.restore(); const sw = 24 * wave(t, n, p - 0.25); P(c, `M0 130C${sw * 0.3} 240 ${sw} 330 ${sw * 1.6 - 20} 480`, null, mix(top, '#1a3a5a', 0.3), 8); [-1, 1].forEach((d) => { const a = wing(d, 0); P(c, `M${d * 30} -130C${d * 110} -130 ${a.m[0]} ${a.m[1] - 70} ${a.tip[0]} ${a.tip[1]}C${d * 300} ${a.tip[1] * 0.5 + 40} ${d * 200} ${a.m[1] + 90} ${d * 90} 100C${d * 50} 130 ${d * 20} 140 0 140V-130Z`, lg(c, 0, 0, d * W1, 0, top, mix(top, rim, 0.35), rim)); P(c, `M${d * 50} -112C${d * 120} -112 ${a.m[0]} ${a.m[1] - 56} ${a.tip[0] * 0.95} ${a.tip[1] + 3}`, null, al('#ffffff', 0.4), 8); for (let k = 0; k < 3; k++) P(c, `M${d * (70 + k * 40)} ${-60 + k * 20}Q${d * (150 + k * 26)} ${a.m[1] + 10 + k * 20} ${d * (220 + k * 20)} ${a.m[1] * 0.9 + a.tip[1] * 0.2 + 20 + k * 14}`, null, al(k % 2 ? '#ffffff' : '#1a3a5a', 0.14), 10); P(c, `M${d * 56} -118C${d * 76} -160 ${d * (64 + 5 * g)} -200 ${d * (36 + 6 * g)} -206C${d * 34} -180 ${d * 30} -150 ${d * 22} -126Z`, mix(top, rim, 0.25)); }); P(c, 'M-70 -122Q0 -152 70 -122C96 -40 80 70 0 146C-80 70 -96 -40 -70 -122Z', lg(c, 0, -140, 0, 140, mix(top, '#ffffff', 0.12), top, mix(top, '#1a3a5a', 0.22))); P(c, 'M-44 -84C-76 -50 -80 -10 -50 10C-40 -20 -40 -50 -44 -84ZM44 -84C76 -50 80 -10 50 10C40 -20 40 -50 44 -84Z', spot); for (let i = 0; i < 11; i++) { const r = mulberry32(i + 3); el(c, (r() - 0.5) * 80, 20 + r() * 80, 3 + r() * 5, 3 + r() * 4, al(spot, 0.8)); } [-1, 1].forEach((d) => { el(c, d * 64, -110, 8, 9, '#1f2f4a'); el(c, d * 64 - 2, -113, 3, 3, '#ffffff'); }); P(c, 'M-10 90Q0 74 10 90L0 128Z', mix(top, '#1a3a5a', 0.3)); });
  const sc = (y: number, n: number, sp: number, sd: number, q: string, s: number) => { for (let i = 0; i < n; i++) { const r = mulberry32(i + sd), u = fr(t * sp + r() * 0.3 + Math.floor(i / 9) * 0.5), x = W + 120 - u * (W + 420) + r() * 160, yy = y + (r() - 0.5) * 130 + 15 * Math.sin(u * 20 + i); at(c, x, yy, 0.08 * Math.cos(u * 20 + i), s * (0.7 + r() * 0.5), () => { P(c, `M-24 0C-10 -13 14 -11 26 0C14 11 -10 13 -24 0ZM20 0L${42} ${-13 + 5 * wave(t, 12, r())}L${40} ${13 + 5 * wave(t, 12, r())}Z`, q); }); } }; sc(300, 18, 1, 3, '#f4a888', 0.8); const gx = 30 * wave(t, 1), gy = 24 * wave(t, 1, 0.25); manta(850 + gx, 640 + gy, 1.25, 0.5 + 0.05 * wave(t, 1, 0.1), 2, 0, '#3f6a94', '#27486e', '#f8dcc4'); manta(1520 + gx * 0.6, 760 + 30 * wave(t, 1, 0.5), 0.62, 0.42 + 0.07 * wave(t, 1, 0.4), 3, 0.3, '#6a9ac0', '#4a78a4', '#fdeadb'); sc(960, 9, 1, 60, '#fbd0b4', 1.1); for (let i = 0; i < 46; i++) { const r = mulberry32(i + 200), u = fr(t * (1 + i % 2) + r()), R = 3 + r() * 11, x = r() * W + 24 * Math.sin(u * 8 + i), y = H + 30 - u * (H + 60); el(c, x, y, R, R, al('#ffffff', 0.18), al('#ffffff', 0.7), 2.4); el(c, x - R * 0.3, y - R * 0.3, R * 0.24, R * 0.24, '#ffffff'); } for (let i = 0; i < 9; i++) { const x = [80, 190, 300, 420, 1540, 1640, 1740, 1830, 1890][i], h = 130 + (i * 53) % 120; for (let k = -1; k < 2; k++) P(c, `M${x + k * 20} 1090C${x + k * 26} ${1090 - h * 0.4} ${x + k * 40 + 16 * wave(t, 2, i * 0.1)} ${1090 - h * 0.7} ${x + k * 34 + 30 * wave(t, 2, i * 0.1 + 0.1)} ${1090 - h + Math.abs(k) * 34}`, null, i % 2 ? '#f4a888' : '#f8c4a4', 13); }
};
export const C0783MantaLullaby: React.FC = stage(bg, draw);
