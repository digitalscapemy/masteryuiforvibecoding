import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** But bayi rajut dengan pom-pom bergoyang. */
type C = CanvasRenderingContext2D;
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
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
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

const M1 = '#a4dcc4', M2 = '#7cc0a4', CR = '#fff8ea';
const bg = (c: C) => { c.fillStyle = '#f4efe8'; c.fillRect(0, 0, W, H); const r = mulberry32(2); for (let i = 0; i < 6; i++) { rr(c, 0, i * 180, W, 180, 0, lg(c, 0, i * 180, 0, i * 180 + 180, '#fbf8f3', '#f1ebe2')); for (let k = 0; k < 9; k++) { const y = i * 180 + 14 + k * 19 + r() * 8; P(c, `M0 ${y}C400 ${y + r() * 20 - 10} 900 ${y + r() * 24 - 12} 1920 ${y + r() * 16 - 8}`, null, al('#d8cbb8', 0.25 + r() * 0.2), 2 + r() * 2); } ln(c, 0, i * 180, W, i * 180, '#cfc2b0', 4); } nz(c, 0.07, 4, 3); };
const st = (c: C, x: number, y: number, a: number, s: number, q: string) => at(c, x, y, a, s, () => { P(c, 'M0 12C-4 2 -14 -8 -17 -12C-11 -17 -3 -9 0 -1Z', q); P(c, 'M0 12C4 2 14 -8 17 -12C11 -17 3 -9 0 -1Z', mix(q, '#2a6a54', 0.1)); });
const knit = (c: C, path: string, x0: number, y0: number, x1: number, y1: number, f: (i: number, j: number) => string, base: string) => { c.save(); c.clip(new Path2D(path)); c.fillStyle = base; c.fillRect(x0, y0, x1 - x0, y1 - y0); let j = 0; for (let y = y0; y < y1 + 20; y += 17, j++) { let i = 0; for (let x = x0; x < x1 + 20; x += 27, i++) st(c, x, y, 0, 0.94, f(i, j)); } c.restore(); };
const pom = (c: C, x: number, y: number, R: number, q: string, s: number) => { c.save(); c.translate(x, y); el(c, 6, 10, R, R, '#6a5a4a33'); for (let L = 0; L < 3; L++) for (let i = 0; i < 46; i++) { const r = mulberry32(i + s + L * 90), a = i * TAU / 46 + r() * 0.2, d = R * (1 - L * 0.28) * (0.86 + r() * 0.2); ln(c, Math.cos(a) * d * 0.4, Math.sin(a) * d * 0.4, Math.cos(a) * d, Math.sin(a) * d, mix(q, L ? '#ffffff' : '#8a7a5a', L ? L * 0.22 : 0.16), 6); } c.restore(); };
const BT = 'M-120 -250C-60 -276 60 -276 120 -250C124 -170 118 -110 128 -40C160 60 150 190 90 240C40 276 -40 276 -90 240C-150 190 -160 60 -128 -40C-118 -110 -124 -170 -120 -250Z';
const sole = (c: C, x: number, y: number, a: number, k: number, t: number) => at(c, x, y, a + 0.035 * wave(t, 3, k), 1, () => { c.save(); c.translate(16, 22); P(c, BT, '#6a5a4a30'); c.restore(); knit(c, BT, -165, -280, 165, 280, (i, j) => j > 21 && j < 25 ? '#ffffff' : (i + j) % 6 === 0 && j > 12 ? '#ffffff' : M1, M2); knit(c, 'M-132 -262C-60 -292 60 -292 132 -262L128 -130C60 -156 -60 -156 -128 -130Z', -140, -300, 140, -120, (i) => i % 2 ? '#fffdf4' : '#f0e6d0', '#e0d4bc'); el(c, 0, -262, 106, 22, '#4a8a74'); el(c, 0, -256, 92, 16, '#35705c'); P(c, 'M-90 -60Q0 -30 90 -60', null, '#4a9a80', 5); P(c, BT, null, al('#3a7a64', 0.3), 5); c.fillStyle = lg(c, -150, 0, 150, 0, '#ffffff44', '#ffffff00', '#1a4a3a33'); c.fill(new Path2D(BT)); const w = 0.28 * wave(t, 3, k + 0.15); at(c, 0, -94, 0, 1, () => { P(c, 'M0 0C-50 -50 -96 -20 -66 14C-40 30 -14 18 0 0C14 18 40 30 66 14C96 -20 50 -50 0 0Z', null, '#fffaf0', 11); P(c, 'M0 0C-50 -50 -96 -20 -66 14C-40 30 -14 18 0 0C14 18 40 30 66 14C96 -20 50 -50 0 0Z', null, '#e0d2b4', 3); [-1, 1].forEach((d) => at(c, 0, 4, d * 0.42 + w, 1, () => { ln(c, 0, 0, 0, 88, '#fffaf0', 10); pom(c, 0, 116, 38, '#fff4dc', d + 7); })); }); });
const draw = (c: C, t: number) => {
  sole(c, 420, 560, -0.13, 0, t); sole(c, 790, 580, 0.11, 0.5, t); const a = 0.7 * wave(t, 1), X = 1160 + 60 * wave(t, 1), Y = 830; P(c, `M${X - 90} ${Y + 50}C${X - 250} ${Y + 180} 700 ${940 + 20 * wave(t, 1, 0.2)} 560 1010S200 980 -40 ${1020 + 16 * wave(t, 1, 0.4)}`, null, '#6a5a4a22', 20); P(c, `M${X - 90} ${Y + 40}C${X - 250} ${Y + 170} 700 ${930 + 20 * wave(t, 1, 0.2)} 560 1000S200 970 -40 ${1010 + 16 * wave(t, 1, 0.4)}`, null, M2, 14); P(c, `M${X - 90} ${Y + 37}C${X - 250} ${Y + 167} 700 ${927 + 20 * wave(t, 1, 0.2)} 560 997S200 967 -40 ${1007 + 16 * wave(t, 1, 0.4)}`, null, '#c8f0de', 4); [[-0.9, 0], [-0.55, 1]].forEach(([b, k]) => at(c, X, Y, b + 0.1 * wave(t, 1), 1, () => { ln(c, -70, 12, 330, 12, '#6a5a4a30', 15); ln(c, -70, 0, 330, 0, '#d8a870', 15); ln(c, -70, -4, 320, -4, '#f4d4a4', 4); el(c, 336, 0, 17, 17, k ? '#e88a8a' : '#e8c060'); })); el(c, X + 14, Y + 24, 150, 146, '#6a5a4a30'); el(c, X, Y, 146, 146, rg(c, X - 40, Y - 50, 220, '#c4ecd8', M1, '#5aa488')); c.save(); c.beginPath(); c.arc(X, Y, 146, 0, TAU); c.clip(); at(c, X, Y, a, 1, () => { for (let g = 0; g < 4; g++) at(c, 0, 0, g * 0.8, 1, () => { for (let i = 0; i < 9; i++) P(c, `M-160 ${-70 + i * 15 + g * 8}Q0 ${-120 + i * 24 + g * 8} 160 ${-70 + i * 15 + g * 8}`, null, i % 2 ? al('#d4f4e4', 0.75) : al('#4f9a7e', 0.55), 5); }); }); c.restore(); for (let i = 0; i < 9; i++) { const r = mulberry32(i + 30), x = 1020 + r() * 760, y = 90 + r() * 260; void x; void y; } [[170, 130, '#f4b8b8'], [1060, 140, '#f4d88a'], [1240, 220, '#f4b8b8'], [110, 900, '#f4d88a']].forEach(([x, y, q], i) => at(c, x as number, y as number, i + 0.3 * wave(t, 1, i * 0.2), 1, () => { el(c, 5, 8, 36, 36, '#6a5a4a30'); el(c, 0, 0, 36, 36, rg(c, -10, -12, 54, '#ffffff', q as string)); el(c, 0, 0, 26, 26, null, al('#8a6a4a', 0.22), 4); [-8, 8].forEach((d) => [-8, 8].forEach((e) => el(c, d, e, 4.4, 4.4, '#8a6a5a'))); })); void CR;
};
export const C0755KnitBooties: React.FC = stage(bg, draw);
