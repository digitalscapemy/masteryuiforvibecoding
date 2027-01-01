import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

/** Selimut perca bayi beralun lembut, penuh bingkai. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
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

const S = 240, NX = 10, NY = 6, Q0 = ['#f8c4cc', '#c4e0d0', '#fdeec0', '#c8d8f0', '#e0d0f0', '#fbd8bc', '#fdf8ee'];
const TX = (() => { let M: HTMLCanvasElement | null = null; return () => { if (M) return M; const [e, c] = mk(NX * S, NY * S); M = e; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) { const k = i * 3 + j * 5 + (i * j) % 4, q = Q0[k % 7], q2 = Q0[(k + 3) % 7], dk = mix(q, '#8a5a7a', 0.3), x = i * S, y = j * S; c.save(); c.beginPath(); c.rect(x, y, S, S); c.clip(); c.translate(x + S / 2, y + S / 2); c.fillStyle = q; c.fillRect(-S / 2, -S / 2, S, S); const p = (i + j * 3 + (i * j) % 3) % 7; if (p === 0) for (let a = 0; a < 6; a++) for (let b = 0; b < 6; b++) el(c, -100 + a * 40 + (b % 2) * 20, -100 + b * 40, 8, 8, '#ffffff'); else if (p === 1) for (let a = 0; a < 6; a++) { c.fillStyle = al(dk, 0.35); c.fillRect(-S / 2 + a * 40, -S / 2, 20, S); c.fillRect(-S / 2, -S / 2 + a * 40, S, 20); } else if (p === 2) for (let a = 0; a < 9; a++) { const fx = -80 + (a % 3) * 80, fy = -80 + Math.floor(a / 3) * 80; for (let b = 0; b < 5; b++) el(c, fx + Math.cos(b * 1.257) * 13, fy + Math.sin(b * 1.257) * 13, 10, 10, a % 2 ? '#ffffff' : '#f09aac'); el(c, fx, fy, 8, 8, '#f8c84a'); P(c, `M${fx + 20} ${fy + 20}q14 -2 18 14q-16 2 -18 -14Z`, '#7cb88a'); } else if (p === 3) for (let a = 0; a < 8; a++) { c.fillStyle = a % 2 ? '#ffffff' : al(dk, 0.3); c.fillRect(-S / 2 + a * 30, -S / 2, 15, S); } else if (p === 4) { for (let a = 0; a < 4; a++) at(c, 0, 0, a * PI / 2, 1, () => { pl(c, [[-S / 2, -S / 2], [0, 0], [0, -S / 2]], q2); pl(c, [[S / 2, -S / 2], [0, 0], [0, -S / 2]], mix(q2, '#ffffff', 0.5)); }); } else if (p === 5) { P(c, 'M0 70C-96 4 -66 -78 0 -34C66 -78 96 4 0 70Z', q2); c.setLineDash([11, 8]); P(c, 'M0 54C-74 0 -52 -58 0 -18C52 -58 74 0 0 54Z', null, '#ffffff', 4); c.setLineDash([]); } else { for (let a = 0; a < 9; a++) star(c, -80 + (a % 3) * 80, -80 + Math.floor(a / 3) * 80, 24, 11, 5, 0.2, a % 2 ? '#ffffff' : q2); } c.restore(); } for (let i = 0; i < NX * S; i += 4) { c.fillStyle = '#ffffff1c'; c.fillRect(i, 0, 2, NY * S); } for (let j = 0; j < NY * S; j += 4) { c.fillStyle = '#6a4a5a0e'; c.fillRect(0, j, NX * S, 2); } for (let i = 0; i <= NX; i++) { c.fillStyle = lg(c, i * S - 22, 0, i * S + 22, 0, '#5a3a5a00', '#5a3a5a50', '#ffffff66', '#ffffff00'); c.fillRect(i * S - 22, 0, 44, NY * S); } for (let j = 0; j <= NY; j++) { c.fillStyle = lg(c, 0, j * S - 22, 0, j * S + 22, '#5a3a5a00', '#5a3a5a50', '#ffffff66', '#ffffff00'); c.fillRect(0, j * S - 22, NX * S, 44); } c.setLineDash([15, 10]); c.lineCap = 'round'; for (let i = 0; i < NX; i++) for (let j = 0; j < NY; j++) { rr(c, i * S + 16, j * S + 17, S - 32, S - 32, 5, null, '#6a4a5a44', 4); rr(c, i * S + 16, j * S + 14, S - 32, S - 32, 5, null, '#ffffff', 4); } c.setLineDash([]); return M; }; })();
const draw = (c: C, t: number) => {
  const im = TX(), st = 12, hf = (x: number, y: number) => 26 * Math.sin(x * 0.0052 + y * 0.0031 - TAU * t) + 17 * Math.sin(x * 0.0031 - y * 0.0064 - TAU * t + 1.4) + 9 * Math.sin(y * 0.011 + x * 0.004 + TAU * 2 * t); c.save(); c.translate(960, 540); c.rotate(-0.09); c.translate(-NX * S / 2, -NY * S / 2); const [e, d] = BUF(); for (let y = 0; y < NY * S; y += st) { const dx = 9 * Math.sin(y * 0.006 - TAU * t); d.drawImage(im, 0, y, NX * S, st, dx, y, NX * S, st); } for (let x = 0; x < NX * S; x += st) { const dy = 9 * Math.sin(x * 0.0052 - TAU * t + 0.8); c.drawImage(e, x, 0, st, NY * S, x, dy, st + 0.6, NY * S); } c.restore(); const [s2, sc] = SH(), id = sc.createImageData(192, 108); for (let j = 0; j < 108; j++) for (let i = 0; i < 192; i++) { const x = i * 10, y = j * 10, gx = (hf(x + 10, y) - hf(x - 10, y)) / 20, gy = (hf(x, y + 10) - hf(x, y - 10)) / 20, px = ((x + y * 0.09) % S + S) % S / S, py = ((y - x * 0.09 + 200) % S + S) % S / S, pf = 0.05 * (Math.cos(px * TAU) * 0 + Math.cos(py * TAU) * 0), l = -(gx * 0.9 + gy * 1.1) * 1.15 + pf, o = (j * 192 + i) * 4, v = l > 0 ? 255 : 60; id.data[o] = v; id.data[o + 1] = l > 0 ? 250 : 34; id.data[o + 2] = l > 0 ? 238 : 84; id.data[o + 3] = Math.min(80, Math.abs(l) * (l > 0 ? 170 : 150)); } sc.putImageData(id, 0, 0); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high'; c.drawImage(s2, 0, 0, W, H); vg(c, 0.16);
};
const BUF = (() => { let m: readonly [HTMLCanvasElement, C] | null = null; return () => m ?? (m = mk(NX * S, NY * S)); })(), SH = (() => { let m: readonly [HTMLCanvasElement, C] | null = null; return () => m ?? (m = mk(192, 108)); })();
export const C0787BabyQuilt: React.FC = stage(null, draw);
