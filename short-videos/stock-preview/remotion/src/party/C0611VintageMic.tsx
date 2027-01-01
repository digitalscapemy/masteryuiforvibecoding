import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** Mikrofon krom antik berputar di hadapan lampu sorot kabaret. */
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
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
const SPR: Record<string, HTMLCanvasElement> = {};
/** Cahaya tambah (sprite gradien dicache). */
const gl = (c: C, x: number, y: number, r: number, col: string, o = 1, add = true) => {
  if (o <= 0.004 || r <= 0) return;
  let s = SPR[col];
  if (!s) { const [e, g] = mk(128, 128); g.fillStyle = rg(g, 64, 64, 64, al(col, 1), al(col, 0.42), al(col, 0.14), al(col, 0.03), al(col, 0)); g.fillRect(0, 0, 128, 128); s = SPR[col] = e; }
  const a = c.globalAlpha, m = c.globalCompositeOperation; c.globalAlpha = a * cl(o); if (add) c.globalCompositeOperation = 'lighter'; c.drawImage(s, x - r, y - r, r * 2, r * 2); c.globalAlpha = a; c.globalCompositeOperation = m;
};
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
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

const bg = (c: C) => { c.fillStyle = '#2a0610'; c.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { const x = i * 76 - 20, w = 76; c.fillStyle = lg(c, x, 0, x + w, 0, '#1b0309', '#6d1226', '#8f1c34', '#4a0a18', '#1b0309'); c.fillRect(x, 0, w + 1, H); } c.fillStyle = lg(c, 0, 0, W, 0, '#12020688', '#12020600', '#12020633'); c.fillRect(0, 0, W, H); };
const draw = (c: C, t: number) => {
  c.globalCompositeOperation = 'lighter'; [[120, 0], [760, 0.3], [1500, 0.55], [1860, 0.8]].forEach(([x, p], i) => { const X = 1330 + 480 * wave(t, 1, p); pl(c, [[x - 14, -30], [x + 14, -30], [X + 210, 1120], [X - 210, 1120]], lg(c, x, 0, X, 1080, al(i % 2 ? '#ffb07a' : '#ff8a9a', 0.42), al('#ff7a6a', 0.1), al('#ff7a6a', 0.02))); }); c.globalCompositeOperation = 'source-over';
  gl(c, 1330, 470, 620, '#ff9a6a', 0.35); const cx = 1330, th = TAU * t, n = 18;
  rr(c, cx - 17, 800, 34, 320, 4, lg(c, cx - 17, 0, cx + 17, 0, '#3b3f48', '#f5f7fb', '#7b818d', '#2a2d34')); rr(c, cx - 46, 776, 92, 40, 14, lg(c, cx - 46, 0, cx + 46, 0, '#2c2f37', '#dfe4ec', '#5a606c', '#c9ced8', '#25282f')); P(c, `M${cx - 40} 780Q${cx - 60} 720 ${cx - 90} 690H${cx + 90}Q${cx + 60} 720 ${cx + 40} 780Z`, lg(c, cx - 90, 0, cx + 90, 0, '#23262d', '#eef1f6', '#686e7b', '#d3d8e1', '#1d2026'));
  const sh = `M${cx - 170} 420C${cx - 170} 200 ${cx - 90} 130 ${cx} 130S${cx + 170} 200 ${cx + 170} 420V560C${cx + 170} 660 ${cx + 100} 712 ${cx} 712S${cx - 170} 660 ${cx - 170} 560Z`;
  P(c, sh, lg(c, cx - 170, 0, cx + 170, 0, '#14161b', '#5c626f', '#1b1d23', '#3c4049', '#0e0f13')); c.save(); c.clip(new Path2D(sh));
  for (let y = 190; y < 650; y += 26) ln(c, cx - 170, y, cx + 170, y, y % 52 ? '#00000066' : '#8d94a255', 6);
  const ribs = Array.from({length: n}, (_, i) => th + (i * TAU) / n).filter((a) => Math.cos(a) > -0.02).sort((a, b) => Math.cos(a) - Math.cos(b));
  ribs.forEach((a) => { const s = Math.sin(a), z = Math.cos(a), w = 7 + 15 * z, k = 0.5 + 0.5 * Math.cos(a * 3 - 1.2), L = mix('#5f6572', '#ffffff', 0.25 + 0.75 * k * z), X = (q: number) => cx + s * 158 * Math.sqrt(Math.max(0, 1 - ((q - 420) / 330) ** 2)); const p: number[][] = []; for (let y = 112; y <= 740; y += 20) p.push([X(y), y]); cv(c, p.map(([x, y]) => [x + 3, y]), '#0c0d11', w + 5); cv(c, p, L, w); cv(c, p.map(([x, y]) => [x - w * 0.22, y]), al('#ffffff', 0.55 * k), w * 0.25); });
  c.fillStyle = lg(c, cx - 170, 0, cx + 170, 0, '#00000099', '#00000000', '#00000000', '#000000aa'); c.fillRect(cx - 180, 100, 360, 640); c.restore();
  P(c, `M${cx - 180} 408Q${cx} 444 ${cx + 180} 408V470Q${cx} 506 ${cx - 180} 470Z`, lg(c, cx - 180, 0, cx + 180, 0, '#2a2d35', '#fdfefe', '#6d7380', '#e6eaf1', '#4b505b', '#f8fafc', '#23262d'), '#15171c', 2); const sx = cx - 180 + 360 * fr(t * 2); c.save(); c.clip(new Path2D(`M${cx - 180} 408Q${cx} 444 ${cx + 180} 408V470Q${cx} 506 ${cx - 180} 470Z`)); gl(c, sx, 440, 80, '#ffe3c0', Math.sin(PI * fr(t * 2)) * 0.9); c.restore();
  P(c, sh, null, lg(c, cx - 170, 0, cx + 170, 0, '#ffb08a', '#ffffff22', '#ffd0b0'), 3);
  const fl = pulse(t, 0.3, 0.03) + pulse(t, 0.8, 0.03); [[cx - 60, 240], [cx + 76, 436]].forEach(([x, y]) => { gl(c, x, y, 150 * fl, '#ffffff', fl); ln(c, x - 110 * fl, y, x + 110 * fl, y, al('#ffffff', fl), 3); ln(c, x, y - 110 * fl, x, y + 110 * fl, al('#ffffff', fl), 3); });
  for (let i = 0; i < 60; i++) { const u = fr(t + i * 0.618); gl(c, 900 + ((i * 251) % 980) + 30 * wave(t, 1, i * 0.3), 1060 - u * 1000, 5 + (i % 5) * 3, '#ffc79a', Math.sin(PI * u) * 0.45); } vg(c, 0.55);
};
export const C0611VintageMic: React.FC = stage(bg, draw);
