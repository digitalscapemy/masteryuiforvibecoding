import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ketam limbo di bawah palang berjalur. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Bayang jatuh kertas. */
const dsh = (c: C, dx: number, dy: number, b: number, col: string, f: () => void) => { c.save(); c.shadowColor = col; c.shadowBlur = b * 2; c.shadowOffsetX = dx * 2; c.shadowOffsetY = dy * 2; f(); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const ball = (c: C, x: number, y: number, r: number, hi: string, mid: string, lo: string) => { const g = c.createRadialGradient(x - r * 0.38, y - r * 0.42, r * 0.05, x, y, r * 1.02); g.addColorStop(0, hi); g.addColorStop(0.45, mid); g.addColorStop(1, lo); el(c, x, y, r, r, g); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 560, '#8ae0e8', '#d8f4e8'); c.fillRect(0, 0, W, 600); dsh(c, 0, 5, 10, '#1a5a6a44', () => { [[340, 190, 1.1], [1500, 150, 0.9]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => { [[-90, 10, 56], [-20, -16, 76], [70, 2, 62], [0, 22, 84]].forEach(([a, b, r]) => el(c, a, b, r, r * 0.72, '#ffffff')); })); }); dsh(c, 0, -6, 12, '#1a5a6a55', () => P(c, 'M-20 500Q200 470 480 500T960 496T1440 504T1940 494V700H-20Z', '#3fb8cc')); dsh(c, 0, -6, 10, '#1a5a6a44', () => P(c, 'M-20 560Q240 530 520 560T1040 556T1560 562T1940 556V700H-20Z', '#5fd0d8')); dsh(c, 0, -8, 14, '#8a5a2455', () => P(c, 'M-20 640Q500 590 1000 630T1940 620V1100H-20Z', lg(c, 0, 600, 0, H, '#ffe2a4', '#f4c87c'))); const r = mulberry32(5); for (let i = 0; i < 60; i++) { const x = r() * W, y = 680 + r() * 390; P(c, `M${x} ${y}q${20 + r() * 20} -9 ${46 + r() * 30} 0`, null, '#d8a45a55', 7); } for (let i = 0; i < 90; i++) { const x = r() * W, y = 670 + r() * 400; el(c, x, y, 4 + r() * 5, 3 + r() * 4, r() > 0.5 ? '#fff4d4' : '#d8a45a'); } nz(c, 0.05, 2, 4); };
const draw = (c: C, t: number) => {
  const BX = 960, by = 690; const post = (x: number, y: number) => { sd(c, x + 20, y + 8, 80, 18, 0.4, '#8a5a24'); rr(c, x - 19, y - 400, 38, 404, 18, lg(c, x - 19, 0, x + 19, 0, '#a86a34', '#e8b070', '#c88a4a')); for (let i = 0; i < 5; i++) { rr(c, x - 21, y - 350 + i * 74, 42, 15, 7, '#8a5428'); } el(c, x, y - 408, 34, 30, rg(c, x - 8, y - 418, 44, '#fff0a0', '#ffc83a', '#e09a1f')); }; post(BX - 250, 800);
  const n = 6, prog = t * n / 6 * 1; const cr: [number, () => void][] = []; for (let k = 0; k < 6; k++) { const u = fr(prog + k / 6), x = -190 + u * 2300, d = Math.exp(-(((x - BX) / 190) ** 2)), ph = t * 30 + k * 0.5, st = Math.sin(TAU * ph), y = 850 + (k % 2) * 76 - Math.abs(st) * 9 * (1 - d), q = ['#f0503f', '#ff7a4a', '#e84a6a'][k % 3], dk = mix(q, '#5a0f1a', 0.35), sq = 1 - 0.42 * d, a = -0.5 * d * 0.5; cr.push([y, () => { sd(c, x, 900 + (k % 2) * 76, 180, 26, 0.45, '#8a5a24'); at(c, x, y + 40, 0, 1, () => { [-1, 1].forEach((s) => [0, 1, 2].forEach((j) => { const sw = Math.sin(TAU * ph + j * 2.1 + (s > 0 ? 1 : 0)) * 15, X0 = s * (60 + j * 17), X1 = s * (126 + j * 26) + sw; cv(c, [[X0, -40 * sq], [s * (110 + j * 24) + sw * 0.5, -64 * sq + j * 7], [X1, 12 + j * 3 - Math.max(0, sw) * 0.5]], dk, 19); cv(c, [[X0, -43 * sq], [s * (110 + j * 24) + sw * 0.5, -67 * sq + j * 7], [X1, 8 + j * 3 - Math.max(0, sw) * 0.5]], q, 11); })); at(c, 0, -60 * sq, a, [1.06, sq], () => { [-1, 1].forEach((s) => { const w = 0.2 * wave(t, 5, k * 0.2 + (s > 0 ? 0.5 : 0)), up = 1 - d; const cx = s * (150 + 30 * d), cy = -76 * up + 10 * d; cv(c, [[s * 88, -10], [s * 140, -14], [cx, cy]], dk, 26); at(c, cx, cy, s * (0.5 + w) * up + s * 1.2 * d, [s, 1], () => { P(c, 'M-34 10C-50 -40 -20 -92 24 -96C10 -70 14 -50 26 -40C34 -58 50 -66 62 -62C72 -20 40 34 0 34C-18 34 -30 24 -34 10Z', rg(c, -6, -40, 92, mix(q, '#ffffff', 0.35), q, dk)); }); }); el(c, 0, 0, 122, 82, rg(c, -30, -34, 160, mix(q, '#ffffff', 0.4), q, dk)); P(c, 'M-90 34Q0 74 90 34Q0 60 -90 34Z', dk); [[-54, -26, 13], [60, -30, 10], [20, -50, 8], [-16, -54, 6]].forEach(([X, Y, R]) => el(c, X, Y, R, R * 0.7, mix(q, '#ffffff', 0.25))); P(c, `M-30 22Q0 ${44 + 8 * Math.abs(st)} 30 22Q0 30 -30 22Z`, '#5a0f1a'); }); [-34, 34].forEach((e) => { const ex = e + 46 * d, ey = -150 * sq - 8 * (1 - d) + 34 * d; ln(c, e, -116 * sq, ex, ey, dk, 13); ball(c, ex, ey - 12, 26, '#ffffff', '#fffdf4', '#d0c8c0'); el(c, ex + 8, ey - 12, 11, 12, '#1a1a24'); el(c, ex + 12, ey - 17, 4, 4, '#ffffff'); }); if (k % 2) { const hy = -150 * sq - 8 * (1 - d) + 34 * d; void hy; } }); }]); }
  cr.filter(([y]) => y < 900).sort((a, b) => a[0] - b[0]).forEach(([, f]) => f()); const wob = 3 * wave(t, 4); at(c, 0, 0, 0, 1, () => { P(c, `M${BX - 290} ${by + 6}Q${BX} ${by + 18 + wob} ${BX + 290} ${by + 46}`, null, '#8a5a2455', 26); for (let i = 0; i < 14; i++) { const u = i / 14, v = (i + 1) / 14, Y = (w: number) => by - 12 + 40 * w + (12 + wob) * 4 * w * (1 - w) * 0.5; P(c, `M${BX - 290 + u * 580} ${Y(u)}L${BX - 290 + v * 580} ${Y(v)}`, null, i % 2 ? '#ffffff' : '#ff5a8a', 26); P(c, `M${BX - 290 + u * 580} ${Y(u) - 7}L${BX - 290 + v * 580} ${Y(v) - 7}`, null, '#ffffff55', 6); } }); cr.filter(([y]) => y >= 900).sort((a, b) => a[0] - b[0]).forEach(([, f]) => f()); post(BX + 250, 1000); for (let i = 0; i < 14; i++) { const u = fr(t * 2 + i * 0.618), x = 160 + ((i * 271) % 1620); at(c, x, 120 + u * 480, i + u * 6, Math.sin(PI * u), () => rr(c, -16, -10, 32, 20, 8, ['#ff5a8a', '#ffc83a', '#3fc8a8', '#8a6af0'][i % 4])); }
};
export const C0729CrabLimbo: React.FC = stage(bg, draw);
