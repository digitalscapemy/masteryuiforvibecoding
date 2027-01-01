import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Bot angsa berlayar silang di tasik pastel. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
/** Pantulan air: salin jalur atas garis y0 ke bawah dengan riak. */
const refl = (c: C, y0: number, h: number, t: number, amp: number, o: number, st = 6, sq = 1) => { const src = c.canvas as HTMLCanvasElement; for (let y = 0; y < h; y += st) { const k = y / h, dx = Math.sin(y * 0.11 - TAU * 3 * t) * amp * (0.3 + k) + Math.sin(y * 0.041 + TAU * 2 * t) * amp * 0.8 * k, sy = y0 - (y * sq) - st; if (sy < 0) break; c.globalAlpha = o * (1 - k * 0.55); c.drawImage(src, 0, sy * 2, W * 2, st * 2, dx - 10, y0 + y, W + 20, st + 0.6); } c.globalAlpha = 1; };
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

const Y0 = 560;
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, Y0, '#c8e4f8', '#f4e0f0', '#ffe8e0'); c.fillRect(0, 0, W, Y0); const r = mulberry32(6); for (let i = 0; i < 5; i++) { const x = r() * W, y = 70 + r() * 150; rr(c, x, y, 260, 36, 18, '#ffffff99'); el(c, x + 90, y, 50, 40, '#ffffff99'); el(c, x + 160, y + 4, 38, 30, '#ffffff99'); } P(c, `M0 ${Y0}V430Q300 350 620 430T1240 410T1920 430V${Y0}Z`, '#c8d8d0'); for (let i = 0; i < 46; i++) { const x = (i / 45) * W, y = Y0 - 46 + Math.sin(i * 1.7) * 12, s = 46 + r() * 34; rr(c, x - 4, y, 8, 46, 2, '#b89a98'); for (let k = 0; k < 5; k++) el(c, x + (r() - 0.5) * s * 1.3, y - s * 0.5 + (r() - 0.5) * s * 0.7, s * 0.5, s * 0.42, ['#ffc4d8', '#ffd8e6', '#ffb0cc', '#d0e4c0'][Math.floor(r() * 4)]); } c.fillStyle = '#d8ecc8'; c.fillRect(0, Y0 - 12, W, 16); };
const swan = (c: C, x: number, y: number, s: number, f: number, t: number, p: number, q: string) => { const b = 5 * wave(t, 3, p), a = 0.018 * wave(t, 3, p + 0.2); c.save(); c.globalAlpha = 0.26; at(c, x, y + 46 * s, 0, [s * f, -s * 0.5], () => { P(c, 'M-170 0C-180 -70 -90 -80 0 -76C90 -80 150 -60 156 0Z', '#ffffff'); P(c, 'M110 -50C190 -90 120 -190 160 -240C180 -262 214 -250 214 -222', null, '#ffffff', 34); }); c.restore(); at(c, x, y + b, a * f, [s * f, s], () => { P(c, 'M-196 -60C-170 -140 -110 -150 -70 -110L-90 -20Z', '#ffffff'); P(c, 'M-196 -60C-170 -140 -110 -150 -70 -110', null, '#e8dce8', 5); P(c, 'M-170 -30C-180 -90 -90 -100 0 -92C90 -96 160 -70 156 -20C150 30 90 44 0 44S-150 34 -170 -30Z', lg(c, 0, -96, 0, 44, '#ffffff', '#f4eef8', '#d8d0e8')); rr(c, -76, -150, 130, 74, 14, q); rr(c, -66, -214, 110, 12, 6, q); [-60, 38].forEach((d) => ln(c, d, -206, d, -140, '#c8b8d0', 6)); P(c, 'M-86 -206Q-10 -258 66 -206Z', mix(q, '#ffffff', 0.3)); for (let i = 0; i < 7; i++) P(c, `M${-86 + i * 21.7} -206a10.8 12 0 0 0 21.7 0Z`, i % 2 ? '#ffffff' : q); P(c, 'M106 -46C196 -90 112 -190 150 -246C170 -272 212 -262 214 -228', null, '#ffffff', 36); P(c, 'M118 -50C196 -96 124 -190 156 -240', null, '#e8dce8', 5); el(c, 198, -240, 30, 25, '#ffffff'); P(c, 'M216 -246L262 -228L220 -222Z', '#ffa04a'); P(c, 'M206 -250Q222 -250 222 -236L206 -234Z', '#4a3a4a'); el(c, 200, -246, 5, 6, '#4a3a4a'); el(c, 188, -230, 8, 5, '#ffb0c8aa'); P(c, 'M-120 -40C-60 -80 40 -70 70 -30C30 10 -60 10 -120 -40Z', '#ffffff', '#e0d4e4', 5); P(c, 'M-80 -36Q-20 -54 40 -34M-60 -18Q-10 -32 36 -16', null, '#e0d4e4', 5); }); for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4 + p); P(c, `M${x - f * (150 + u * 190) * s} ${y + 40 * s}q${-f * 40 * s} ${7} ${-f * 90 * s} 0`, null, al('#ffffff', (1 - u) * 0.8), 5); } };
const draw = (c: C, t: number) => {
  c.fillStyle = lg(c, 0, Y0, 0, H, '#d8e8f4', '#b0d8ec', '#8ac4e0'); c.fillRect(0, Y0, W, H - Y0); c.save(); c.globalAlpha = 0.4; refl(c, Y0, 190, t, 5, 0.4, 6, 1); c.restore(); for (let i = 0; i < 44; i++) { const y = Y0 + 16 + i * 11.6, x = fr(i * 0.618 + 0.05 * wave(t, 1, i * 0.1)) * W, w = 60 + (i % 5) * 46; P(c, `M${x} ${y}q${w / 2} ${6 * wave(t, 2, i * 0.2)} ${w} 0`, null, i % 3 ? '#ffffff88' : '#f4c8dc99', 4); }
  const L = W + 700, M = (o: number, d: number) => (d > 0 ? fr(t + o) : 1 - fr(t + o)) * L - 350; swan(c, M(0.15, 1), 690, 0.56, 1, t, 0, '#ffb0c8'); swan(c, M(0.62, 1), 690, 0.56, 1, t, 0.4, '#a8d8e8'); swan(c, M(0.3, -1), 800, 0.8, -1, t, 0.2, '#ffd890'); swan(c, M(0.8, -1), 800, 0.8, -1, t, 0.7, '#c8b0e8'); swan(c, M(0.45, 1), 960, 1.12, 1, t, 0.5, '#ff9ab8');
  for (let i = 0; i < 46; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618), x = fr(i * 0.377 + u * 0.16) * (W + 100) - 50 + 30 * wave(t, 2, i * 0.3), y = -30 + u * 1140; at(c, x, y, i + u * 8, [0.8 + (i % 3) * 0.2, 0.5 + 0.4 * Math.sin(u * 20 + i)], () => P(c, 'M0 -12C12 -10 14 8 0 14C-14 8 -12 -10 0 -12Z', i % 3 ? '#ffb8d0' : '#ffffff')); } [[-20, 60, 0.3], [1940, 40, PI - 0.4]].forEach(([x, y, a], k) => at(c, x, y, a + 0.03 * wave(t, 2, k * 0.4), 1, () => { ln(c, 0, 0, 330, 0, '#8a6a70', 15); ln(c, 150, 0, 260, 70 * (k ? -1 : 1), '#8a6a70', 9); for (let i = 0; i < 16; i++) { const X = 90 + (i * 41) % 260, Y = ((i * 67) % 90) - 36; for (let j = 0; j < 5; j++) el(c, X + Math.cos(j * TAU / 5) * 13, Y + Math.sin(j * TAU / 5) * 13, 12, 12, i % 2 ? '#ffc8dc' : '#ffb0cc'); el(c, X, Y, 6, 6, '#ffe8a0'); } }));
};
export const C0715SwanPedalBoats: React.FC = stage(bg, draw);
