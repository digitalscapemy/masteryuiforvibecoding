import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bunga tumbuh dari corong gramofon sementara piring berputar. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const S = '#4a3324';
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#f6ead2', '#efdfc0', '#e4cfa8'); c.fillRect(0, 0, W, H); const r = mulberry32(7); for (let i = 0; i < 26; i++) el(c, r() * W, r() * H, 60 + r() * 160, 40 + r() * 120, '#b98a5a0a'); nz(c, 0.13, 4, 3); rr(c, 40, 40, W - 80, H - 80, 4, null, '#4a332455', 3); rr(c, 52, 52, W - 104, H - 104, 4, null, '#4a332433', 2); for (let i = 0; i < 30; i++) ln(c, 420 + i * 40, 980 + (i % 3) * 5, 470 + i * 40, 980 + (i % 3) * 5, '#4a332488', 3);
  at(c, 1150, 860, 0, 1, () => { P(c, 'M-250 -20H250L275 110H-275Z', '#a86a3a', S, 5); P(c, 'M-290 110H290V134H-290ZM-270 -44H270V-18H-270Z', '#8a5028', S, 5); for (let i = 0; i < 54; i++) ln(c, -250 + i * 9.5, -14, -262 + i * 9.9, 106, '#4a332455', 1.6); el(c, 0, 46, 92, 36, null, S, 4); P(c, 'M-60 46Q-30 16 0 46T60 46M-60 46Q-30 76 0 46T60 46', null, S, 4); [-230, 230].forEach((x) => rr(c, x - 16, 134, 32, 16, 5, S)); P(c, 'M262 40h46v-36h34', null, S, 9); el(c, 348, 4, 14, 14, '#c98a4a', S, 4); }); };
const FL = (c: C, x: number, y: number, s: number, a: number, k: number, kind: number) => { if (s < 0.03) return; at(c, x, y, a, s, () => { const q = [['#e88a9a', '#f4b8c0'], ['#e9b36a', '#f6d9a0'], ['#b98ac0', '#dcc0e4'], ['#f2efe6', '#fffdf6']][kind % 4]; for (let L = 0; L < 3; L++) { const n = 8 - L, R = 62 - L * 18; for (let i = 0; i < n; i++) at(c, 0, 0, i * TAU / n + L * 0.4 + k * 0.1, [0.5 + 0.5 * cl(k * 1.4 - L * 0.2), 1], () => { P(c, `M0 0C${-R * 0.55} ${-R * 0.5} ${-R * 0.4} ${-R} 0 ${-R}C${R * 0.4} ${-R} ${R * 0.55} ${-R * 0.5} 0 0Z`, L % 2 ? q[1] : q[0], S, 2.4); ln(c, 0, -R * 0.25, 0, -R * 0.75, '#4a332466', 1.6); ln(c, -5, -R * 0.3, -9, -R * 0.66, '#4a332444', 1.4); ln(c, 5, -R * 0.3, 9, -R * 0.66, '#4a332444', 1.4); }); } el(c, 0, 0, 12, 12, '#e9c35a', S, 2.4); }); };
const draw = (c: C, t: number) => {
  at(c, 1120, 800, 0, [1, 0.24], () => { el(c, 0, 14, 236, 236, S); el(c, 0, 0, 236, 236, '#3a2a22', S, 5); for (let i = 1; i < 9; i++) el(c, 0, 0, 236 - i * 17, 236 - i * 17, null, '#8a6a54', 2.5); at(c, 0, 0, TAU * 6 * t, 1, () => { pl(c, [[0, 0], [228, -44], [228, 44]], '#f6ead22e'); pl(c, [[0, 0], [-228, -44], [-228, 44]], '#f6ead22e'); el(c, 0, 0, 76, 76, '#c9645a', S, 5); for (let i = 0; i < 6; i++) { const a = i * TAU / 6; el(c, Math.cos(a) * 46, Math.sin(a) * 46, 11, 11, '#f6ead2'); } }); el(c, 0, 0, 9, 9, '#f6ead2'); });
  const sw = 0.018 * wave(t, 3); c.save(); c.translate(1330, 790); c.rotate(sw); c.translate(-1330, -790);
  const st: [number, number, number, number, number][] = [[560, 150, 1.5, 0, 0], [420, 330, 1.25, 1, 0.35], [700, 90, 1.1, 2, 0.6], [470, 520, 1.15, 3, 0.15], [330, 200, 0.9, 1, 0.75], [860, 170, 0.95, 0, 0.5], [600, 330, 1.35, 2, 0.85], [380, 660, 0.85, 0, 0.7]]; const ox = 900, oy = 500;
  st.forEach(([x, y, s, k, p], i) => { const g = 0.5 - 0.5 * Math.cos(TAU * (t * 1 + p)), G = 0.35 + 0.65 * ss(0.05, 0.75, g), b = 14 * wave(t, 2, p), X = lp(ox, x, G) + b * G, Y = lp(oy, y, G), mx = (ox + X) / 2 + (i % 2 ? 50 : -50), my = (oy + Y) / 2 + 40; P(c, `M${ox} ${oy}Q${mx} ${my} ${X} ${Y}`, null, S, 9); P(c, `M${ox} ${oy}Q${mx} ${my} ${X} ${Y}`, null, '#7a8f5a', 5); [0.45, 0.68].forEach((u, j) => { const v = 1 - u, lx = v * v * ox + 2 * v * u * mx + u * u * X, ly = v * v * oy + 2 * v * u * my + u * u * Y; at(c, lx, ly, Math.atan2(Y - oy, X - ox) + (j ? 0.9 : -0.9), G * 1.1, () => { P(c, 'M0 0C20 -26 60 -26 82 0C60 20 20 20 0 0Z', '#9db078', S, 2.4); ln(c, 6, 0, 72, 0, S, 1.8); }); }); FL(c, X, Y, s * (0.25 + 0.75 * ss(0.2, 0.9, g)) * 1.15, b * 0.01 + i, g, k); });
  const hp = 'M1330 790C1400 760 1420 700 1380 650C1330 590 1180 600 1060 560C1000 520 930 440 850 300C820 420 790 600 720 690C840 660 960 650 1060 640C1180 650 1280 650 1310 690C1330 720 1320 750 1290 770Z'; P(c, hp, lg(c, 760, 300, 1100, 720, '#f6d58a', '#d99a44', '#9a5c22'), S, 5); for (let i = 1; i < 8; i++) { const u = i / 8; P(c, `M${lp(842, 728, u)} ${lp(320, 682, u)}Q${lp(960, 930, u)} ${lp(480, 655, u)} 1075 ${lp(568, 636, u)}`, null, '#4a332477', 2.6); } const an = -0.3; void an;
  P(c, 'M850 300C800 330 740 440 716 560C704 630 706 680 720 690C770 660 826 560 850 440C862 380 862 320 850 300Z', '#6a3f20', S, 6); P(c, 'M846 320C806 350 758 450 736 560C726 620 726 660 730 668C770 630 812 550 836 440C848 384 850 340 846 320Z', '#3a2214'); c.restore();
  st.slice(0, 4).forEach(([x, y, s, k, p], i) => { const g = 0.5 - 0.5 * Math.cos(TAU * (t + p)); FL(c, 770 + (i % 2) * 34 - i * 6, 440 + i * 66, s * 0.5 * (0.7 + 0.3 * g), i + 0.1 * wave(t, 2, p), 0.9, k + 1); void x; void y; });
  rr(c, 1296, 750, 64, 62, 10, '#c98a4a', S, 4); P(c, `M1300 790L${1180 + 3 * wave(t, 10)} 800`, null, S, 12); el(c, 1180 + 3 * wave(t, 10), 796, 24, 20, '#d9a052', S, 4);
  for (let i = 0; i < 14; i++) { const u = fr(t + i * 0.618), x = 240 + ((i * 263) % 900) + 50 * wave(t, 1, i * 0.3), y = 260 + u * 720; c.globalAlpha = Math.sin(PI * u); at(c, x, y, i + 5 * u, 1, () => P(c, 'M0 0C-16 -12 -14 -32 4 -36C20 -28 16 -8 0 0Z', ['#e88a9a', '#e9b36a', '#dcc0e4'][i % 3], S, 2)); } c.globalAlpha = 1;
};
export const C0643GramophoneBloom: React.FC = stage(bg, draw);
