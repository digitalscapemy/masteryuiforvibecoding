import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Ibu musang dan anak tidur berlingkar dalam sarang daun. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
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

const sh = (c: C, f: () => void, d = 8, o = 0.34) => { c.save(); c.shadowColor = `rgba(4,20,14,${o})`; c.shadowBlur = d * 2.2; c.shadowOffsetX = d; c.shadowOffsetY = d * 1.6; f(); c.restore(); };
const lf = (c: C, x: number, y: number, a: number, s: number, q: string) => at(c, x, y, a, s, () => { sh(c, () => P(c, 'M0 0C14 -40 70 -46 116 0C70 42 14 38 0 0Z', q), 4, 0.3); P(c, 'M4 0H104M34 0L54 -19M34 0L54 17M62 0L80 -15M62 0L80 13', null, '#00000022', 3); });
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#0f3a34', '#1a5044', '#0e342c'); c.fillRect(0, 0, W, H); sh(c, () => el(c, 1430, 200, 96, 96, '#fdeec4')); [['#1f5a4a', 120, 0], ['#17473c', 180, 1]].forEach(([q, h, L]) => { for (let i = 0; i < 12; i++) { const x = i * 190 + (L as number) * 90 - 60, w = 34 + (i * 17) % 30; sh(c, () => { rr(c, x, -20, w, 1000, 0, q as string); P(c, `M${x + w / 2} ${260 + (i * 71) % 260}q${(i % 2 ? 1 : -1) * 70} -30 ${(i % 2 ? 1 : -1) * 110} -${h}`, null, q as string, 15); }, 6, 0.3); } }); sh(c, () => P(c, 'M-60 790C300 680 600 720 960 740S1600 670 1980 760V1120H-60Z', '#0f3a2e'), 12, 0.4); const r = mulberry32(3), Q = ['#d8702a', '#e89a3a', '#b84a24', '#f0b85a', '#8a5a2a']; for (let i = 0; i < 90; i++) { const a = r() * PI, d = 0.86 + r() * 0.3; lf(c, 960 + Math.cos(a) * 640 * d - 50, 800 + Math.sin(a) * 210 * d, r() * 6, 1 + r() * 0.5, Q[i % 5]); } };
const draw = (c: C, t: number) => {
  const b = wave(t, 2), b2 = wave(t, 3), OR = '#e8742a', OD = '#c85a1e', CRM = '#fdf0dc', DK = '#3a1f18'; const X = 940, Y = 760; sh(c, () => P(c, `M${X - 410} ${Y + 60}C${X - 430} ${Y - 140 - 10 * b} ${X - 180} ${Y - 236 - 14 * b} ${X + 40} ${Y - 220 - 14 * b}C${X + 280} ${Y - 204 - 10 * b} ${X + 430} ${Y - 80} ${X + 410} ${Y + 70}C${X + 380} ${Y + 200} ${X + 200} ${Y + 230} ${X} ${Y + 230}C${X - 220} ${Y + 230} ${X - 400} ${Y + 200} ${X - 410} ${Y + 60}Z`, OR), 12, 0.44); for (let i = 0; i < 26; i++) { const r = mulberry32(i), x = X - 250 + r() * 520, y = Y - 150 + r() * 130 - 10 * b; P(c, `M${x} ${y}q12 10 28 8`, null, OD, 6); } sh(c, () => P(c, `M${X + 200} ${Y - 130 - 8 * b}C${X + 330} ${Y - 90} ${X + 350} ${Y + 60} ${X + 230} ${Y + 110}C${X + 150} ${Y + 70} ${X + 140} ${Y - 60} ${X + 200} ${Y - 130 - 8 * b}Z`, OD), 6, 0.3);
  at(c, X - 60, Y + 66, 0.02 * b2, [1, 1 + 0.02 * b2], () => { sh(c, () => P(c, 'M-170 60C-180 -50 -70 -96 30 -90C130 -84 180 -20 170 60C160 120 80 140 0 140C-90 140 -164 120 -170 60Z', '#f48a3c'), 8, 0.4); [[-106, -46], [-10, -70]].forEach(([x, y], i) => at(c, x, y, (i ? 0.3 : -0.3) + 0.3 * Math.max(0, wave(t, 2, 0.3 + i * 0.1)) ** 8, 1, () => { sh(c, () => P(c, 'M-34 20L-4 -62L34 20Z', '#f48a3c'), 4, 0.3); P(c, 'M-17 12L-2 -36L16 12Z', DK); })); sh(c, () => P(c, 'M-152 0C-146 -66 -90 -84 -50 -78C10 -76 50 -40 44 20C30 50 -40 80 -96 84C-130 70 -152 40 -152 0Z', '#f48a3c'), 6, 0.3); P(c, 'M-150 10C-130 -4 -100 4 -88 30C-60 10 -10 10 40 24C24 54 -40 80 -96 84C-130 70 -148 44 -150 10Z', CRM); el(c, -98, 78, 13, 10, DK); [[-122, -6], [-34, -8]].forEach(([x, y]) => P(c, `M${x - 16} ${y}q16 15 32 0`, null, DK, 7)); sh(c, () => P(c, `M160 70C190 ${0 + 9 * wave(t, 1)} 130 -30 70 10C20 50 0 100 40 128C90 150 150 130 160 70Z`, '#f48a3c'), 5, 0.3); P(c, 'M70 10C20 50 0 100 40 128C64 120 60 60 70 10Z', CRM); });
  at(c, X - 260, Y - 40 - 6 * b, 0.02 * b, 1, () => { [[-90, -94], [66, -112]].forEach(([x, y], i) => at(c, x, y, (i ? 0.22 : -0.26) + 0.28 * Math.max(0, wave(t, 2, i * 0.5)) ** 10, 1, () => { sh(c, () => P(c, 'M-56 34L-8 -104L56 34Z', OR), 6, 0.34); P(c, 'M-28 22L-6 -62L28 22Z', DK); P(c, 'M-20 -68L-8 -104L8 -68Z', DK); })); sh(c, () => P(c, 'M-190 10C-180 -96 -80 -130 0 -126C90 -124 160 -70 150 30C130 90 20 140 -90 150C-150 130 -190 80 -190 10Z', OR), 9, 0.4); P(c, 'M-188 20C-150 -10 -100 10 -80 60C-30 20 70 14 148 36C124 92 20 140 -90 150C-146 132 -184 84 -188 20Z', CRM); el(c, -94, 142, 20, 15, DK); el(c, -99, 137, 6, 4, '#ffffff77'); [[-130, 2], [32, -6]].forEach(([x, y]) => { P(c, `M${x - 26} ${y}q26 24 52 0`, null, DK, 10); P(c, `M${x - 26} ${y}l-9 9M${x - 10} ${y + 11}l-5 11M${x + 10} ${y + 11}l3 11`, null, DK, 5); }); [[-50, 96], [-34, 110], [-140, 92]].forEach(([x, y]) => el(c, x, y, 4, 4, '#c8a888')); });
  const tw = 0.05 * wave(t, 1) + 0.05 * Math.max(0, wave(t, 3, 0.2)) ** 6; at(c, X + 390, Y + 90, tw, 1, () => { sh(c, () => P(c, 'M30 -60C60 60 -60 176 -260 186C-460 196 -610 150 -640 100C-560 90 -540 60 -420 64C-260 70 -120 60 -60 -30Z', OD), 11, 0.44); sh(c, () => P(c, 'M-640 100C-560 90 -540 60 -450 62C-480 96 -470 130 -430 176C-540 176 -620 146 -640 100Z', CRM), 4, 0.24); for (let i = 0; i < 8; i++) P(c, `M${-380 + i * 44} ${96 - i * 3}q26 26 58 22`, null, OR, 7); });
  const r = mulberry32(44), Q = ['#e89a3a', '#d8702a', '#b84a24', '#f0b85a', '#6a8a3a']; for (let i = 0; i < 44; i++) { const x = 180 + i * 36 + r() * 40, e = Math.abs(x - 960) / 780; lf(c, x - 50, 1010 - e * e * 130 + r() * 60, r() * 6 + 0.03 * wave(t, 2, r()), 1.1 + r() * 0.5, Q[i % 5]); } [[210, 950, 1.2], [320, 1000, 0.8], [1690, 940, 1.1]].forEach(([x, y, s]) => at(c, x, y, 0, s, () => { sh(c, () => P(c, 'M-20 0Q-14 -50 -12 -80H12Q14 -50 20 0Z', CRM), 5); sh(c, () => P(c, 'M-72 -70C-70 -140 70 -140 72 -70Q0 -50 -72 -70Z', '#c8382a'), 5); [[-34, -92, 11], [6, -106, 13], [40, -84, 9]].forEach(([a, d, e]) => el(c, a, d, e, e * 0.8, CRM)); })); for (let i = 0; i < 16; i++) { const u = fr(t * (1 + i % 2) + i * 0.618), x = fr(i * 0.377) * W + 90 * Math.sin(u * 6 + i), y = -90 + u * 1000; c.globalAlpha = 1 - ss(0.86, 1, u); lf(c, x, y, i + 3 * Math.sin(u * 5 + i), 0.72, Q[i % 4]); c.globalAlpha = 1; } for (let i = 0; i < 18; i++) gl(c, (i * 353) % W + 50 * wave(t, 1, i * 0.2), 120 + (i * 197) % 560, 13, '#fff0a0', Math.max(0, wave(t, 2, i * 0.37)));
};
export const C0775FoxCubSleep: React.FC = stage(bg, draw);
