import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Gerabak jerami berlampu bergolek di ladang senja. */
type C = CanvasRenderingContext2D;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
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

const K = '#24142c', OR = '#f08a2a', YE = '#ffce5a', PU = '#5a2f6a', CR = '#fff0cc', RD = '#c8402f';
const bg = (c: C) => { ['#4a2a6a', '#7a3a70', '#b84f62', '#e8784a', '#ffae52', '#ffd884'].forEach((q, i) => P(c, `M0 ${i * 96 - 6}Q480 ${i * 96 - 30} 960 ${i * 96 - 4}T1920 ${i * 96 - 10}V1080H0Z`, q)); el(c, 1500, 560, 130, 130, CR); for (let i = 0; i < 30; i++) { const a = i * TAU / 30; ln(c, 1500 + Math.cos(a) * 150, 560 + Math.sin(a) * 150, 1500 + Math.cos(a) * (190 + (i % 2) * 40), 560 + Math.sin(a) * (190 + (i % 2) * 40), YE, 7); } const r = mulberry32(6); for (let i = 0; i < 90; i++) { const x = r() * W, y = r() * 540; ln(c, x, y, x + 60 + r() * 120, y - 3, '#ffffff22', 4); } P(c, 'M0 640Q400 570 800 630T1500 610T1920 640V1080H0Z', PU); };
const draw = (c: C, t: number) => {
  const sc = t * 1200; for (let i = -1; i < 10; i++) { const x = ((i * 240 - t * 480) % 2400 + 2400) % 2400 - 240; P(c, `M${x - 10} 660V560Q${x - 70} 540 ${x - 60} 480Q${x - 50} 410 ${x + 10} 410Q${x + 70} 420 ${x + 66} 490Q${x + 60} 545 ${x + 10} 560V660Z`, K); for (let k = 0; k < 5; k++) P(c, `M${x - 40 + k * 18} ${470 + (k % 2) * 26}q12 -14 26 -2`, null, OR, 5); } P(c, 'M0 690Q500 660 1000 690T1920 680V1080H0Z', '#a8622a'); for (let R = 0; R < 2; R++) for (let i = 0; i < 30; i++) { const sp = [600, 1200][R], g = [80, 100][R], n = [30, 24][R], x = ((i * g - t * sp) % (n * g) + n * g) % (n * g) - 160; if (i >= n) continue; const y = [760, 800][R], s = [0.7, 1][R], sw = 7 * wave(t, 3, i * 0.13); P(c, `M${x} ${y}Q${x + sw * 0.3} ${y - 90 * s} ${x + sw} ${y - 150 * s}`, null, R ? K : '#6a3a1c', 9 * s); [-1, 1, -1].forEach((d, k) => P(c, `M${x + sw * 0.4} ${y - (40 + k * 34) * s}Q${x + d * 30 * s} ${y - (80 + k * 34) * s} ${x + d * 52 * s + sw} ${y - (44 + k * 32) * s}Q${x + d * 24 * s} ${y - (60 + k * 34) * s} ${x + sw * 0.4} ${y - (40 + k * 34) * s}Z`, R ? YE : '#d8923a', K, 3)); } P(c, 'M0 800H1920V1080H0Z', '#8a4a24'); for (let i = 0; i < 46; i++) { const sp = 1200, x = ((i * 53 - sc) % 2400 + 2400) % 2400 - 200, y = 830 + (i * 67) % 230; ln(c, x, y, x + 60 + (i % 4) * 30, y + 2, i % 3 ? '#5a2c18' : '#d8923a', 6); void sp; }
  const X = 900, Y = 890, j = 5 * Math.abs(wave(t, 9)) + 2 * wave(t, 5); P(c, `M${X - 560} ${Y + 92}H${X + 620}`, null, '#3a1c1488', 26); c.save(); c.translate(0, -j); ln(c, X + 430, Y - 60, X + 800, Y - 20, K, 20); ln(c, X + 430, Y - 62, X + 796, Y - 23, '#a8683a', 9); P(c, `M${X - 500} ${Y - 110}H${X + 460}L${X + 430} ${Y - 20}H${X - 470}Z`, '#b8703a', K, 9); for (let i = 1; i < 3; i++) ln(c, X - 490 + i * 8, Y - 110 + i * 30, X + 454 - i * 8, Y - 110 + i * 30, K, 5); for (let i = 0; i < 30; i++) ln(c, X - 470 + i * 31, Y - 100 + (i * 37) % 76, X - 440 + i * 31, Y - 99 + (i * 37) % 76, YE, 4); const hb = (x: number, y: number, w: number) => { rr(c, x, y, w, 110, 14, '#f0b840', K, 8); for (let i = 0; i < 16; i++) { ln(c, x + 12 + (i * 47) % (w - 50), y + 14 + (i * 29) % 84, x + 40 + (i * 47) % (w - 50), y + 10 + (i * 29) % 84, i % 2 ? CR : '#c8862a', 5); } ln(c, x + w * 0.28, y, x + w * 0.28, y + 110, K, 7); ln(c, x + w * 0.72, y, x + w * 0.72, y + 110, K, 7); }; hb(X - 470, Y - 222, 210); hb(X - 250, Y - 222, 210); hb(X - 30, Y - 222, 210); hb(X + 190, Y - 222, 210); hb(X - 370, Y - 334, 210); hb(X + 90, Y - 334, 210); const pk = (x: number, y: number, s: number) => at(c, x, y, 0.03 * wave(t, 5, x), s, () => { [-44, 44, -22, 22, 0].forEach((d, i) => el(c, d, 0, 32, 44, i % 2 ? OR : '#d8701f', K, 6)); P(c, 'M-6 -42Q-4 -62 12 -68', null, '#4a6a2a', 13); P(c, 'M-20 -24Q-28 0 -20 20', null, CR, 5); }); pk(X - 90, Y - 264, 1.05); pk(X + 10, Y - 256, 0.8); pk(X - 420, Y - 258, 0.8); pk(X + 350, Y - 262, 0.95); [[-480, 0], [440, 1], [-20, 2]].forEach(([d, k]) => { ln(c, X + d, Y - 110, X + d, Y - 510, K, 14); ln(c, X + d - 3, Y - 120, X + d - 3, Y - 500, '#a8683a', 5); void k; }); const sg = (x0: number, x1: number, u: number, k: number) => [lp(x0, x1, u), Y - 506 + 70 * 4 * u * (1 - u) + 5 * wave(t, 5, k * 0.3)]; [[X - 480, X - 20, 0], [X - 20, X + 440, 1]].forEach(([a, b, k]) => { cv(c, Array.from({length: 15}, (_, i) => sg(a, b, i / 14, k)), K, 6); [0.2, 0.5, 0.8].forEach((u, i) => { const [x, y] = sg(a, b, u, k); at(c, x, y, 0.24 * wave(t, 5, i * 0.2 + k * 0.5), 1, () => { gl(c, 0, 58, 120, '#ffc84a', 0.6 + 0.08 * wave(t, 9, i * 0.3)); ln(c, 0, 0, 0, 24, K, 5); rr(c, -17, 24, 34, 10, 4, K); rr(c, -22, 34, 44, 50, 9, YE, K, 6); P(c, 'M-7 78Q-10 62 0 46Q10 62 7 78Z', RD); rr(c, -24, 82, 48, 10, 4, K); }); }); });
  c.restore(); [[X - 330, 104], [X + 290, 104]].forEach(([x, R]) => { const y = Y - 2; el(c, x, y, R, R, null, K, 30); el(c, x, y, R, R, null, '#c87a3a', 13); at(c, x, y, sc / R * 1.0 * (TAU * Math.round(1200 / R / TAU)) / (1200 / R), 1, () => { for (let i = 0; i < 10; i++) at(c, 0, 0, i * TAU / 10, 1, () => { rr(c, -7, -R + 6, 14, R - 20, 3, '#e0a058', K, 5); }); el(c, 0, 0, 27, 27, RD, K, 8); el(c, 0, 0, 8, 8, K); }); });
  for (let i = 0; i < 16; i++) { const u = fr(t * 2 + i * 0.618); at(c, 2000 - u * 2200, 200 + ((i * 137) % 560) + 46 * Math.sin(u * 12 + i), i + u * 12, 1, () => P(c, 'M0 -20C16 -14 18 10 0 22C-18 10 -16 -14 0 -20Z', [OR, YE, RD][i % 3], K, 4)); }
};
export const C0734HayrideWagon: React.FC = stage(bg, draw);
