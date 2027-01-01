import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

/** Labirin pagar hijau dengan cahaya bergerak di lorong. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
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
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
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

const GW = 29, GH = 17, S = 52, OX = 960 - GW * S / 2, OY = 540 - GH * S / 2;
const MZ = (() => { const g = Array.from({length: GH}, () => Array(GW).fill(1) as number[]), r = mulberry32(11), st = [[1, 1]]; g[1][1] = 0; const cen = (x: number, y: number) => Math.abs(x - 14) < 3 && Math.abs(y - 8) < 3; while (st.length) { const [x, y] = st[st.length - 1], d = [[2, 0], [-2, 0], [0, 2], [0, -2]].filter(([a, b]) => x + a > 0 && x + a < GW - 1 && y + b > 0 && y + b < GH - 1 && g[y + b][x + a] === 1); if (!d.length) { st.pop(); continue; } const [a, b] = d[Math.floor(r() * d.length)]; g[y + b / 2][x + a / 2] = 0; g[y + b][x + a] = 0; st.push([x + a, y + b]); } for (let y = 0; y < GH; y++) for (let x = 0; x < GW; x++) if (cen(x, y)) g[y][x] = 0; return g; })();
const TR = (() => { const r = mulberry32(3), out: number[][][] = []; for (let k = 0; k < 11; k++) { let x = 1 + 2 * Math.floor(r() * 14), y = 1 + 2 * Math.floor(r() * 8), px = x, py = y; const p = [[x, y]]; for (let i = 0; i < 26; i++) { const n = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => MZ[y + b] && MZ[y + b][x + a] === 0 && !(Math.abs(x + a - 14) < 3 && Math.abs(y + b - 8) < 3)), m = n.filter(([a, b]) => !(x + a === px && y + b === py)); const q = (m.length ? m : n)[Math.floor(r() * (m.length || n.length))]; if (!q) break; px = x; py = y; x += q[0]; y += q[1]; p.push([x, y]); } out.push([...p, ...p.slice(1, -1).reverse()]); } return out; })();
const bg = (c: C) => { c.fillStyle = '#4f9a52'; c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let i = 0; i < 700; i++) { const x = r() * W, y = r() * H; el(c, x, y, 5 + r() * 10, 4 + r() * 6, r() > 0.5 ? '#5fae5a' : '#458a4a'); } for (let i = 0; i < 26; i++) { const e = i % 2, x = e ? r() * 170 : W - r() * 170, y = r() * H; sd(c, x + 12, y + 16, 56, 50, 0.4); el(c, x, y, 42, 42, '#2f7a42'); el(c, x - 8, y - 9, 28, 28, '#4a9a54'); } rr(c, OX - 18, OY - 18, GW * S + 36, GH * S + 36, 16, '#d8c49a'); rr(c, OX, OY, GW * S, GH * S, 4, '#ecdcb4'); for (let i = 0; i < 1600; i++) el(c, OX + r() * GW * S, OY + r() * GH * S, 1.5 + r() * 2, 1.5 + r() * 2, r() > 0.5 ? '#fff6dc' : '#c8b080'); c.save(); c.globalAlpha = 0.28; MZ.forEach((R, y) => R.forEach((v, x) => { if (v) rr(c, OX + x * S + 11, OY + y * S + 15, S, S, 6, '#2a3a1a'); })); c.restore(); MZ.forEach((R, y) => R.forEach((v, x) => { if (v) rr(c, OX + x * S - 1, OY + y * S - 1, S + 2, S + 2, 5, '#2c6f3c'); })); MZ.forEach((R, y) => R.forEach((v, x) => { if (v) for (let k = 0; k < 8; k++) el(c, OX + x * S + r() * S, OY + y * S + r() * S, 9 + r() * 7, 8 + r() * 6, mix('#2f7a42', '#6ab85a', r())); })); MZ.forEach((R, y) => R.forEach((v, x) => { if (v && r() > 0.78) { const X = OX + x * S + 12 + r() * 28, Y = OY + y * S + 12 + r() * 28; for (let k = 0; k < 5; k++) el(c, X + Math.cos(k * 1.26) * 5.5, Y + Math.sin(k * 1.26) * 5.5, 5, 5, ['#ffb0d0', '#ffffff', '#ffe27a'][Math.floor(r() * 3)]); } })); };
const draw = (c: C, t: number) => {
  const Q = ['#ffe23f', '#ff7ac0', '#7ae8ff', '#ffffff', '#ffa83a']; TR.forEach((p, k) => { const n = p.length; if (n < 4) return; for (let j = 0; j < 20; j++) { const f = (fr(t * 2 + k * 0.137) * n - j * 0.16 + n * 2) % n, i = Math.floor(f), A = p[i], B = p[(i + 1) % n], u = f - i, x = OX + (lp(A[0], B[0], u) + 0.5) * S, y = OY + (lp(A[1], B[1], u) + 0.5) * S; gl(c, x, y, j ? 32 - j : 60, Q[k % 5], j ? 0.7 * (1 - j / 20) : 1, false); if (!j) { el(c, x, y, 11, 11, '#ffffff'); el(c, x, y, 7, 7, Q[k % 5]); } } });
  const X = OX + 14.5 * S, Y = OY + 8.5 * S; sd(c, X + 20, Y + 28, 150, 140, 0.45, '#3a2a10'); for (let i = 0; i < 12; i++) { const a0 = i * TAU / 12, a1 = a0 + TAU / 12; pl(c, [[X, Y], [X + Math.cos(a0) * 118, Y + Math.sin(a0) * 118], [X + Math.cos((a0 + a1) / 2) * 126, Y + Math.sin((a0 + a1) / 2) * 126], [X + Math.cos(a1) * 118, Y + Math.sin(a1) * 118]], i % 2 ? '#ffffff' : '#ff6f8a'); pl(c, [[X, Y], [X + Math.cos(a0) * 118, Y + Math.sin(a0) * 118], [X + Math.cos(a1) * 118, Y + Math.sin(a1) * 118]], al('#5a1a3a', 0.09 + 0.09 * Math.cos(a0 - 0.8))); } for (let i = 0; i < 24; i++) { const a = i * TAU / 24, k = 0.5 + 0.5 * Math.cos(TAU * (4 * t - i / 6)); gl(c, X + Math.cos(a) * 124, Y + Math.sin(a) * 124, 30, '#ffe08a', k, false); el(c, X + Math.cos(a) * 124, Y + Math.sin(a) * 124, 6, 6, mix('#d8982a', '#fffbe0', k)); } el(c, X, Y, 15, 15, '#ffd23f'); const fw = Array.from({length: 8}, (_, j) => [X + j * 9, Y - 4 + Math.sin(j * 0.9 - TAU * 4 * t) * j * 0.9]); pl(c, [...fw, ...fw.map(([x, y], j) => [x, y + 24 - j * 2]).reverse()], '#ffd23f'); c.fillStyle = lg(c, 0, 0, W, H, '#fff6c822', '#00000000', '#1a3a2a44'); c.fillRect(0, 0, W, H);
};
export const C0727MazeLights: React.FC = stage(bg, draw);
