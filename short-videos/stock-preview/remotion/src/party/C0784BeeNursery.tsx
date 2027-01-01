import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Anak lebah bergoyang dalam sel sarang kertas gulung. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
/** Lengkung licin melalui titik. */
const cv = (c: C, p: number[][], s: Ink, w: number) => { c.beginPath(); c.moveTo(p[0][0], p[0][1]); for (let i = 1; i < p.length - 1; i++) c.quadraticCurveTo(p[i][0], p[i][1], (p[i][0] + p[i + 1][0]) / 2, (p[i][1] + p[i + 1][1]) / 2); const e = p[p.length - 1]; c.lineTo(e[0], e[1]); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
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

const ql = (c: C, x: number, y: number, r: number, q: string, n = 4, d = 1) => { c.beginPath(); for (let i = 0; i <= n * 16; i++) { const a = i / 16 * TAU * d, R = r * (1 - i / (n * 16) * 0.92); c.lineTo(x + Math.cos(a) * R, y + Math.sin(a) * R); } c.save(); c.translate(3, 6); c.strokeStyle = '#7a4a0a38'; c.lineWidth = 6; c.stroke(); c.restore(); c.strokeStyle = mix(q, '#5a3000', 0.25); c.lineWidth = 6.5; c.stroke(); c.strokeStyle = q; c.lineWidth = 3.6; c.stroke(); };
const qs = (c: C, d: string, q: string, w = 7) => { c.save(); c.translate(3, 7); P(c, d, null, '#7a4a0a38', w); c.restore(); P(c, d, null, mix(q, '#5a3000', 0.28), w); P(c, d, null, q, w * 0.56); };
const HX = (R: number) => { let d = ''; for (let i = 0; i < 6; i++) { const a = i * PI / 3 + PI / 6; d += (i ? 'L' : 'M') + Math.cos(a) * R + ' ' + Math.sin(a) * R; } return d + 'Z'; };
const CE: number[][] = []; for (let j = 0; j < 5; j++) for (let i = 0; i < 6; i++) { const x = 820 + i * 236 + (j % 2) * 118, y = 110 + j * 204; if (x > 2000) continue; if ((j === 0 && i < 1) || (j === 4 && i < 1) || (j === 2 && i < 0)) continue; CE.push([x, y, CE.length]); } const BB = [1, 5, 8, 12, 16, 19, 21];
const bg = (c: C) => { c.fillStyle = '#fffaf0'; c.fillRect(0, 0, W, H); nz(c, 0.06, 3, 2); CE.forEach(([x, y, k]) => at(c, x, y, 0, 1, () => { P(c, HX(124), ['#ffd86a', '#ffc83a', '#ffe08a'][k % 3]); P(c, HX(112), null, '#e89a1a33', 12); if (!BB.includes(k)) { const q = ['#f0a01a', '#fff4d0', '#f8b82e'][k % 3]; if (k % 3 === 0) { for (let i = 0; i < 6; i++) { const a = i * PI / 3; ql(c, Math.cos(a) * 62, Math.sin(a) * 62, 27, q, 3, i % 2 ? 1 : -1); } ql(c, 0, 0, 30, '#ffffff', 4); } else if (k % 3 === 1) for (let L = 0; L < 5; L++) qs(c, HX(96 - L * 19), L % 2 ? '#ffffff' : q, 6); else { for (let i = 0; i < 6; i++) at(c, 0, 0, i * PI / 3, 1, () => { qs(c, 'M0 -12C-34 -40 -28 -78 0 -92C28 -78 34 -40 0 -12Z', q, 6); qs(c, 'M0 -26C-16 -44 -14 -62 0 -72C14 -62 16 -44 0 -26Z', '#ffffff', 5); }); ql(c, 0, 0, 14, '#f0a01a', 2); } } })); CE.forEach(([x, y]) => at(c, x, y, 0, 1, () => { qs(c, HX(128), '#f8b020', 13); qs(c, HX(118), '#fff8e4', 7); })); };
const bee = (c: C, t: number, s: number, p: number, baby: boolean) => at(c, 0, 0, 0, s, () => { [-1, 1].forEach((d) => at(c, d * 6, -36, d * (0.5 + (baby ? 0.1 * wave(t, 2, p) : 0.3 * wave(t, 30, p))), 1, () => { P(c, `M0 0C${d * 10} -60 ${d * 70} -84 ${d * 84} -46C${d * 88} -10 ${d * 40} 6 0 0Z`, '#ffffffcc'); qs(c, `M0 0C${d * 10} -60 ${d * 70} -84 ${d * 84} -46C${d * 88} -10 ${d * 40} 6 0 0Z`, '#c8e0ec', 6); ql(c, d * 50, -38, 21, '#dcecf4', 3, d); })); const B = 'M-66 6C-66 -44 -34 -56 4 -54C52 -52 76 -26 76 6C76 38 50 58 4 58C-34 60 -66 48 -66 6Z'; P(c, B, '#ffcf3a'); c.save(); c.clip(new Path2D(B)); [14, 46].forEach((x) => { rr(c, x - 9, -70, 18, 140, 0, '#4a3020'); for (let k = 0; k < 2; k++) ln(c, x - 4 + k * 8, -70, x - 4 + k * 8, 70, '#8a6040', 2.4); }); c.restore(); qs(c, B, '#f0a01a', 8); el(c, -38, 0, 37, 37, '#ffdf7a'); ql(c, -38, 0, 38, '#ffd04a', 2); el(c, -38, 0, 31, 31, '#ffe494'); [-52, -28].forEach((x) => baby ? P(c, `M${x - 7} -2q7 8 14 0`, null, '#4a3020', 4) : (el(c, x, -4, 5, 6, '#4a3020'), el(c, x - 1.6, -6, 2, 2, '#fff'))); P(c, 'M-46 11q6 6 12 0', null, '#4a3020', 3); [-62, -18].forEach((x) => el(c, x, 9, 7, 5, '#ff9a7a88')); [-50, -28].forEach((x, i) => { const d = i ? 1 : -1; qs(c, `M${x} -32Q${x + d * 4} -54 ${x + d * 14} -58`, '#4a3020', 5); ql(c, x + d * 18, -60, 8, '#4a3020', 2, d); }); });
const draw = (c: C, t: number) => {
  BB.forEach((k, i) => { const q = CE[k]; if (!q) return; at(c, q[0], q[1], 0, 1, () => at(c, 0, -64, 0.17 * wave(t, 2, i * 0.14), 1, () => { at(c, 0, 72, 0, 1, () => { const C1 = 'M-90 -4C-84 62 84 62 90 -4'; P(c, C1 + 'Z', '#ffffff'); at(c, 4, -18, 0.06 * wave(t, 2, i * 0.2), 1 + 0.018 * wave(t, 3, i * 0.2), () => bee(c, t, 0.78, i * 0.2, true)); P(c, 'M-4 -6Q40 -26 90 -4C84 62 -40 62 -60 28Q-20 30 -4 -6Z', i % 2 ? '#ffe9b0' : '#ffffff'); qs(c, C1, '#f4a82a', 8); qs(c, 'M-4 -6Q40 -26 90 -4', '#ffffff', 7); ql(c, 30, 20, 14, '#ffc83a', 3); ql(c, 62, 14, 9, '#f0a01a', 2); ql(c, 0, 28, 9, '#f0a01a', 2); }); })); }); const fl = (p: number, cx: number, cy: number, rx: number, ry: number, s: number) => { const a = TAU * (t + p), x = cx + Math.cos(a) * rx, y = cy + Math.sin(a * 2) * ry, dir = -Math.sin(a), pts = Array.from({length: 26}, (_, i) => { const b = a - 0.16 - i * 0.045; return [cx + Math.cos(b) * rx, cy + Math.sin(b * 2) * ry + 14 * Math.sin(b * 9)]; }); c.setLineDash([3, 17]); cv(c, pts, '#e8a02a99', 5); c.setLineDash([]); at(c, x, y + 8 * wave(t, 6, p), 0, [dir > 0 ? -1 : 1, 1], () => bee(c, t, s, p, false)); }; fl(0.1, 360, 330, 220, 110, 1); fl(0.55, 420, 760, 230, 100, 0.8); [[130, 980, 1], [300, 1010, 0.7], [520, 1000, 0.8]].forEach(([x, y, s], i) => at(c, x, y, 0.03 * wave(t, 2, i * 0.3), s, () => { qs(c, 'M0 120V10', '#7ab05a', 9); [-1, 1].forEach((d) => qs(c, `M0 70C${d * 20} 30 ${d * 60} 30 ${d * 66} 44C${d * 50} 70 ${d * 20} 76 0 70Z`, '#9acb78', 6)); for (let k = 0; k < 7; k++) at(c, 0, 0, k * TAU / 7, 1, () => { P(c, 'M0 -14C-22 -32 -20 -60 0 -70C20 -60 22 -32 0 -14Z', '#ffffff'); qs(c, 'M0 -14C-22 -32 -20 -60 0 -70C20 -60 22 -32 0 -14Z', '#ffd86a', 6); }); ql(c, 0, 0, 19, '#f0a01a', 4); }));
};
export const C0784BeeNursery: React.FC = stage(bg, draw);
