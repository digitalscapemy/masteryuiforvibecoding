import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

/** Penggesek meluncur atas tali biola yang bergetar, gaya cat minyak. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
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
const vg = (c: C, o = 0.35, col = '#000000') => { const g = c.createRadialGradient(W / 2, H * 0.48, H * 0.42, W / 2, H / 2, W * 0.66); g.addColorStop(0, al(col, 0)); g.addColorStop(1, al(col, o)); c.fillStyle = g; c.fillRect(0, 0, W, H); };
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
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

const body = 'M0 -250C76 -256 132 -214 130 -146C128 -96 84 -82 82 -30C82 20 160 40 168 128C176 226 96 282 0 282S-176 226 -168 128C-160 40 -82 20 -82 -30C-84 -82 -128 -96 -130 -146C-132 -214 -76 -256 0 -250Z';
const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, H, '#2b160c', '#4a2814', '#22110a'); c.fillRect(0, 0, W, H); const r = mulberry32(4); for (let i = 0; i < 900; i++) { const x = r() * W, y = r() * H, L = 60 + r() * 220, q = 0.5 + 0.5 * Math.sin(y * 0.03 + Math.sin(x * 0.003) * 3); c.globalAlpha = 0.16; P(c, `M${x} ${y}q${L / 2} ${-8 + r() * 16} ${L} 0`, null, mix('#1a0c06', '#a8622c', q * r() * 1.4), 4 + r() * 12); } c.globalAlpha = 1; bl(c, 60, (c) => el(c, 760, 420, 620, 420, '#d98a3c44'));
  at(c, 720, 590, -0.62, 1.42, () => { bl(c, 20, (c) => at(c, 26, 34, 0, 1, () => P(c, body, '#000000bb'))); P(c, body, lg(c, -170, -200, 170, 260, '#e8913a', '#b9531c', '#7a2c10'), '#3a1206', 7); c.save(); c.clip(new Path2D(body)); for (let i = 0; i < 420; i++) { const x = -170 + r() * 340, y = -260 + r() * 540; c.globalAlpha = 0.17; ln(c, x, y, x + r() * 6 - 3, y + 30 + r() * 60, mix('#5a1c08', '#ffc46a', r() * (1 - Math.abs(x) / 260)), 3 + r() * 6); } c.globalAlpha = 1; c.restore(); P(c, body, null, '#f6b860aa', 2.5); at(c, 0, 14, 0, 0.93, () => P(c, body, null, '#4a180888', 3)); [-1, 1].forEach((s) => P(c, `M${s * 52} -28C${s * 76} -24 ${s * 70} 20 ${s * 66} 50C${s * 62} 84 ${s * 66} 110 ${s * 88} 104`, null, '#1d0904', 9)); [-1, 1].forEach((s) => { el(c, s * 52, -26, 8, 8, '#1d0904'); el(c, s * 86, 104, 9, 9, '#1d0904'); });
    P(c, 'M-22 -250L-17 -560H17L22 -250Z', '#6b2a10'); P(c, 'M-26 -60L-15 -560H15L26 -60Q0 -48 -26 -60Z', lg(c, -26, 0, 26, 0, '#0b0808', '#3b302d', '#0b0808')); P(c, 'M-20 -560H20L26 -690Q30 -740 0 -748Q-30 -740 -26 -690Z', lg(c, -26, 0, 26, 0, '#6b2a10', '#c86f2c', '#5a200c')); el(c, 0, -742, 24, 24, '#a8501c', '#3a1206', 4); el(c, 0, -742, 10, 10, '#5a200c'); [[-1, -600], [1, -625], [-1, -655], [1, -680]].forEach(([s, y]) => { rr(c, s > 0 ? 20 : -62, y - 7, 42, 13, 6, '#1d1210'); el(c, s * 62, y, 13, 10, '#33211c', '#0b0505', 2); }); P(c, 'M-26 120L-34 250Q0 268 34 250L26 120Q0 112 -26 120Z', lg(c, -30, 0, 30, 0, '#0b0808', '#453734', '#0b0808')); P(c, 'M-46 62Q0 40 46 62L42 74H30L24 64H-24L-30 74H-42Z', '#f0c98a', '#7a4a1c', 2); el(c, -78, 232, 50, 32, '#1b1311', '#4a3a34', 2); }); nz(c, 0.1, 6, 3); };
const draw = (c: C, t: number) => {
  const sl = wave(t, 4), ang = 0.1 * wave(t, 2, 0.1) + 0.05;
  at(c, 720, 590, -0.62, 1.42, () => { for (let i = 0; i < 4; i++) { const x0 = -10.5 + i * 7, xb = -24 + i * 16, xt = -15 + i * 10, on = pulse(t * 2, i / 4, 0.16); for (let k = 0; k < 3; k++) { const p: number[][] = []; for (let j = 0; j <= 20; j++) { const u = j / 20, x = lp(x0, xb, u), y = lp(-560, 56, u); p.push([x + Math.sin(PI * u) * 5 * on * Math.sin(TAU * 20 * t + k * 2.1), y]); } cv(c, p, al('#ffe9b8', on > 0.1 ? 0.5 : 0.85), 1.9 - i * 0.2); } ln(c, xb, 56, xt, 122, '#ffe9b8', 1.8); } });
  const bx = 748, by = 540; at(c, bx, by, 0.95 + ang - 0.62, 1, () => { c.translate(sl * 300, 0); c.save(); c.translate(26, 44); ln(c, -620, 0, 620, 0, '#00000066', 20); c.restore(); P(c, 'M-640 -2L640 -2V8L-640 8Z', lg(c, 0, -2, 0, 8, '#fff7e2', '#d9c49a')); for (let i = 0; i < 4; i++) ln(c, -630, 0 + i * 2, 630, 0 + i * 2, '#fffdf2aa', 1); P(c, 'M-650 -34C-300 -14 300 -14 690 -40', null, '#3a1206', 17); P(c, 'M-650 -37C-300 -17 300 -17 690 -43', null, '#c8662a', 7); P(c, 'M-662 -44L-636 -26L-628 10L-656 12Q-676 -20 -662 -44Z', '#4a180a', '#c8662a', 2); rr(c, 560, -38, 76, 50, 7, '#171010', '#5a4640', 2); el(c, 598, -14, 11, 11, '#f4efe2'); rr(c, 690, -50, 44, 20, 6, '#d9dde0'); });
  for (let i = 0; i < 46; i++) { const u = fr(t * 2 + i * 0.618), x = 760 + Math.sin(i * 2.4) * (60 + u * 170) + sl * 20, y = 520 - u * 260 + Math.cos(i) * 60; gl(c, x, y, 5 + (i % 4) * 3, '#ffe0a0', Math.sin(PI * u) * 0.6); } for (let i = 0; i < 5; i++) { const u = fr(t + i / 5), p: number[][] = []; for (let j = 0; j <= 30; j++) { const v = j / 30; p.push([1000 + v * 980, 480 - i * 30 + Math.sin(v * 7 - TAU * 2 * t + i * 0.7) * 70 * v]); } cv(c, p, lg(c, 1000, 0, 1950, 0, al('#ffcf80', 0), al('#ffcf80', 0.3), al('#ffcf80', 0)), 5); void u; } vg(c, 0.55);
};
export const C0625ViolinBowing: React.FC = stage(bg, draw);
