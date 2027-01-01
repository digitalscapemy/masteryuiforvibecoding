import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kereta sorong penuh bunga bergolek di laluan taman. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Bayang jatuh kertas. */
const dsh = (c: C, dx: number, dy: number, b: number, col: string, f: () => void) => { c.save(); c.shadowColor = col; c.shadowBlur = b * 2; c.shadowOffsetX = dx * 2; c.shadowOffsetY = dy * 2; f(); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const LA = (c: C, f: (c: C) => void, d = 8) => dsh(c, d * 0.5, d, d * 1.5, '#5a204044', () => f(c));
const bg = (c: C) => { c.fillStyle = '#ffd8e2'; c.fillRect(0, 0, W, H); nz(c, 0.09, 3, 4); LA(c, (c) => el(c, 1500, 260, 150, 150, '#fff3c8')); [[360, 220, 1], [960, 140, 0.8]].forEach(([x, y, s]) => LA(c, (c) => at(c, x, y, 0, s, () => P(c, 'M-160 44A52 52 0 0 1 -120 -40A84 84 0 0 1 30 -62A66 66 0 0 1 136 -22A36 36 0 0 1 160 44Z', '#ffffff')))); };
const FL = (c: C, x: number, y: number, s: number, a: number, k: number) => at(c, x, y, a, s, () => { const q = ['#ff6f9a', '#ffffff', '#ffb03a', '#e84a7a', '#b88ae8', '#ffd84a'][k % 6], m = ['#ffe08a', '#ffc23a', '#8a4a2a', '#ffe08a', '#fff0b0', '#e8803a'][k % 6], n = [6, 9, 12, 5, 7, 8][k % 6], sh = (d: number, f: string | null) => { for (let i = 0; i < n; i++) at(c, d * 0.5, d, i * TAU / n, 1, () => P(c, n > 8 ? 'M0 0C-13 -24 -11 -56 0 -66C11 -56 13 -24 0 0Z' : 'M0 0C-34 -18 -34 -60 0 -66C34 -60 34 -18 0 0Z', f ?? q)); }; sh(7, '#5a204038'); sh(0, null); for (let i = 0; i < n; i++) at(c, 0, 0, i * TAU / n, 1, () => ln(c, 0, -24, 0, -46, '#00000014', 4)); el(c, 2, 4, 21, 21, '#5a204044'); el(c, 0, 0, 20, 20, m); });
const draw = (c: C, t: number) => {
  const hl = (y: number, a: number, L: number, sp: number, q: string) => { const off = t * L * sp; let d = `M-20 1100V${y}`; for (let x = -20; x <= 1960; x += 40) d += `L${x} ${y + a * Math.sin((x + off) / L * TAU)}`; P(c, d + 'V1100Z', '#5a204022'); P(c, d.replace(/V/g, 'V') + 'V1100Z', q); }; hl(610, 40, 960, 1, '#c8e4b0'); hl(700, 30, 640, 3, '#a0cf8a'); for (let i = 0; i < 9; i++) { const P0 = 2400, x = ((i * 267 - t * P0) % P0 + P0) % P0 - 240, h = 170 + (i % 3) * 60; rr(c, x - 9 + 4, 740 - h * 0.4 + 7, 18, h * 0.5, 4, '#5a204033'); rr(c, x - 9, 740 - h * 0.4, 18, h * 0.5, 4, '#a87a5a'); el(c, x + 5, 740 - h * 0.7 + 9, h * 0.4, h * 0.44, '#5a204033'); el(c, x, 740 - h * 0.7, h * 0.4, h * 0.44, i % 2 ? '#7ab86a' : '#ff9ab8'); el(c, x - h * 0.1, 740 - h * 0.78, h * 0.22, h * 0.24, i % 2 ? '#94cc80' : '#ffb4ca'); } P(c, 'M-20 760H1940V1100H-20Z', '#7abf6e'); P(c, 'M-20 900Q480 870 960 900T1940 894V1100H-20Z', '#5a204022'); P(c, 'M-20 892Q480 862 960 892T1940 886V1100H-20Z', '#f4dcb8'); for (let i = 0; i < 24; i++) { const P0 = 2400, x = ((i * 100 - t * P0) % P0 + P0) % P0 - 200, y = 920 + (i * 53) % 130; el(c, x, y, 20 + (i % 3) * 9, 9, '#e0c094'); } for (let i = 0; i < 16; i++) { const P0 = 2400, x = ((i * 150 + 40 - t * P0) % P0 + P0) % P0 - 200; ln(c, x, 870, x + 6 * wave(t, 3, i * 0.2), 812, '#4a9a50', 8); FL(c, x + 6 * wave(t, 3, i * 0.2), 808, 0.44, 0.1 * wave(t, 3, i * 0.2), i); }
  const X = 900, Y = 970, j = 5 * Math.abs(wave(t, 10)), ti = 0.015 * wave(t, 5); el(c, X - 30, Y + 12, 420, 20, '#5a204033'); at(c, X, Y - j, ti, 1, () => { for (let i = 0; i < 26; i++) { const r = mulberry32(i), a = -PI / 2 + (r() - 0.5) * 2.3, L = 190 + r() * 150, sw = 13 * wave(t, 5, r()) + 9 * wave(t, 2, r()), x0 = (r() - 0.5) * 300, x = x0 + Math.cos(a) * L * 1.15 + sw, y = -260 + Math.sin(a) * L; P(c, `M${x0} -240Q${x0 + 10} ${(y - 240) / 2} ${x} ${y}`, null, '#4a9a50', 9); if (i % 2) at(c, (x0 + x) / 2, (y - 260) / 2, a + 0.8, 1, () => P(c, 'M0 0C24 -26 70 -26 94 0C70 20 24 20 0 0Z', i % 4 === 1 ? '#5fb060' : '#3f8a4a')); } for (let i = 0; i < 34; i++) { const r = mulberry32(i + 40), u = i / 34, a = PI + (r() * 0.96 + 0.02) * PI, R = lp(330, 60, u), sw = 11 * wave(t, 5, r()) + 7 * wave(t, 2, r()); FL(c, Math.cos(a) * R * 1.12 + sw, -270 + Math.sin(a) * R * 0.86, 0.9 + r() * 0.5, 0.2 * wave(t, 2, r()), i); } LA(c, (c) => P(c, 'M-310 -290H290L190 -90H-190Z', '#e84a7a')); P(c, 'M-310 -290H290L278 -262H-298Z', '#ff7aa0'); for (let i = 0; i < 6; i++) star(c, -200 + i * 80, -186 + (i % 2) * 26, 20, 9, 5, 0, '#ffe08a'); LA(c, (c) => P(c, 'M-200 -100L-540 -210L-546 -188L-210 -66Z', '#a8703f'), 5); rr(c, -572, -224, 84, 34, 17, '#ff7aa0'); P(c, 'M170 -96L330 -40L322 -20L150 -66Z', '#a8703f'); P(c, 'M-150 -90L-220 10H-190L-110 -90Z', '#8a5a34'); }); at(c, X + 320, Y - 70 - j * 0.6, TAU * 5 * t, 1, () => { el(c, 0, 0, 92, 92, null, '#5a3a4a', 26); el(c, 0, 0, 92, 92, null, '#8a5a6a', 9); for (let i = 0; i < 6; i++) { ln(c, 0, 0, Math.cos(i * TAU / 6) * 80, Math.sin(i * TAU / 6) * 80, '#ffe08a', 12); } el(c, 0, 0, 20, 20, '#e84a7a'); });
  for (let i = 0; i < 16; i++) { const u = fr(t * 2 + i * 0.618); at(c, X + 60 - u * 1100, 500 + 240 * Math.sin(i * 2.1) * u + u * 210 + 24 * Math.sin(u * 14 + i), i + u * 10, 1 - u * 0.4, () => { c.globalAlpha = Math.sin(PI * u); P(c, 'M0 -18C16 -14 16 10 0 18C-16 10 -16 -14 0 -18Z', ['#ff6f9a', '#ffffff', '#ffd84a'][i % 3]); c.globalAlpha = 1; }); }
};
export const C0737WheelbarrowBlooms: React.FC = stage(bg, draw);
