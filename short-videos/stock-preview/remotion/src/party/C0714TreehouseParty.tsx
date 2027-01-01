import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah pokok berpesta dengan tangga tali bergoyang. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lp = (a: number, b: number, k: number) => a + (b - a) * k;
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
/** Tekstur bintik pegun (kertas/kanvas/pasir). */
const nz = (c: C, o = 0.06, seed = 3, px = 2, x = 0, y = 0, w = W, h = H) => { const r = mulberry32(seed), [e, g] = mk(256, 256), d = g.createImageData(256, 256); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * r() * 255 * o; } g.putImageData(d, 0, 0); c.save(); c.beginPath(); c.rect(x, y, w, h); c.clip(); c.scale(px / 2, px / 2); c.fillStyle = c.createPattern(e, 'repeat')!; c.fillRect(x * 2 / px, y * 2 / px, w * 2 / px, h * 2 / px); c.restore(); };
const ln = (c: C, x0: number, y0: number, x1: number, y1: number, s: Ink, w = 3) => { c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.strokeStyle = s as string; c.lineWidth = w; c.stroke(); };
const star = (c: C, x: number, y: number, R: number, r: number, n: number, a: number, f: Ink, s?: Ink, w = 3) => pl(c, Array.from({length: n * 2}, (_, i) => { const q = a + (i * Math.PI) / n - Math.PI / 2, k = i % 2 ? r : R; return [x + Math.cos(q) * k, y + Math.sin(q) * k]; }), f, s, w);
/** Gumpalan organik tertutup licin. */
const blob = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3) => { const n = pts.length; c.beginPath(); for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; if (!i) { const o = pts[n - 1]; c.moveTo((o[0] + p[0]) / 2, (o[1] + p[1]) / 2); } c.quadraticCurveTo(p[0], p[1], m[0], m[1]); } c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, H, '#7ac4c0', '#b8dcb0', '#f4e4a8'); c.fillRect(0, 0, W, H); const r = mulberry32(5); for (let L = 0; L < 3; L++) for (let i = 0; i < 16; i++) { const x = i * 130 + r() * 70 - 40, y = 720 + L * 60, h = 180 + r() * 150 - L * 30; el(c, x, y - h * 0.6, h * 0.42, h * 0.56, ['#9accac', '#7ab890', '#5aa070'][L]); rr(c, x - 7, y - h * 0.2, 14, h * 0.3, 3, ['#8ab89a', '#6aa080', '#4a8a60'][L]); } P(c, 'M0 850Q500 800 1000 850T1920 830V1080H0Z', '#4a9450'); P(c, 'M0 940Q600 890 1200 940T1920 930V1080H0Z', '#3a8044'); nz(c, 0.07, 3, 3); for (let i = 0; i < 60; i++) { const x = r() * W, y = 950 + r() * 120; for (let k = 0; k < 5; k++) el(c, x + Math.cos(k * 1.26) * 8, y + Math.sin(k * 1.26) * 7, 6, 6, ['#ffffff', '#ffd0e0', '#ffe27a'][i % 3]); } };
const TR = '#7a4a30';
const draw = (c: C, t: number) => {
  const X = 1270, lf = (x: number, y: number, R: number, q: string, p: number) => { const s = 7 * wave(t, 1, p); blob(c, Array.from({length: 18}, (_, i) => { const a = i * TAU / 18, d = R * (i % 2 ? 1.06 : 0.93); return [x + s + Math.cos(a) * d, y + Math.sin(a) * d * 0.8]; }), q); }; lf(X - 340, 330, 250, '#2f7a44', 0); lf(X + 340, 300, 270, '#2f7a44', 0.2); lf(X, 180, 330, '#2f7a44', 0.1); lf(X - 180, 120, 230, '#3a8c4e', 0.3); lf(X + 220, 130, 240, '#3a8c4e', 0.4);
  P(c, `M${X - 150} 1010C${X - 90} 940 ${X - 90} 780 ${X - 110} 640C${X - 150} 540 ${X - 260} 470 ${X - 380} 420L${X - 360} 390C${X - 250} 430 ${X - 140} 470 ${X - 70} 560L${X - 30} 300H${X + 40}L${X + 60} 560C${X + 130} 460 ${X + 240} 420 ${X + 370} 370L${X + 390} 404C${X + 260} 460 ${X + 150} 540 ${X + 116} 640C${X + 90} 780 ${X + 110} 940 ${X + 180} 1010Z`, TR); for (let i = 0; i < 9; i++) P(c, `M${X - 66 + i * 18} 1000Q${X - 50 + i * 12} 800 ${X - 60 + i * 15} 640`, null, i % 2 ? '#5f3823' : '#94603f', 6); el(c, X + 20, 850, 26, 36, '#4a2a1a', '#94603f', 7);
  const hx = X - 10, hy = 620; rr(c, hx - 330, hy, 660, 30, 6, '#a8703f'); for (let i = 0; i < 17; i++) rr(c, hx - 326 + i * 39, hy - 64, 9, 66, 3, '#c89060'); rr(c, hx - 332, hy - 72, 664, 12, 5, '#a8703f'); [-250, 250].forEach((d) => ln(c, hx + d, hy + 24, hx + d * 0.34, hy + 190, '#8a5a34', 18)); rr(c, hx - 210, hy - 300, 420, 300, 4, '#c88a52'); for (let i = 0; i < 8; i++) { ln(c, hx - 208, hy - 264 + i * 37, hx + 208, hy - 264 + i * 37, '#a8703f', 4); } P(c, `M${hx - 270} ${hy - 280}L${hx} ${hy - 460}L${hx + 270} ${hy - 280}Z`, '#c8453f'); for (let j = 0; j < 4; j++) for (let i = 0; i < 12; i++) { const y = hy - 300 - j * 40, w = 230 - j * 60, x = hx - w + i * (w * 2 / 11); if (i * (w * 2 / 11) <= w * 2 + 1) P(c, `M${x - 16} ${y}a16 18 0 0 0 32 0Z`, j % 2 ? '#b03a38' : '#e05a50'); } const g = 0.8 + 0.2 * wave(t, 3); [[-130, 0], [130, 0.4]].forEach(([d, p]) => { gl(c, hx + d, hy - 170, 150, '#ffc84a', 0.5 * g); rr(c, hx + d - 48, hy - 226, 96, 100, 12, '#fff0a8', '#8a5a34', 9); ln(c, hx + d, hy - 226, hx + d, hy - 126, '#8a5a34', 6); ln(c, hx + d - 48, hy - 176, hx + d + 48, hy - 176, '#8a5a34', 6); void p; }); P(c, `M${hx - 46} ${hy}V${hy - 130}Q${hx} ${hy - 190} ${hx + 46} ${hy - 130}V${hy}Z`, '#8a4a34', '#6a3a22', 7); el(c, hx + 28, hy - 64, 6, 6, '#ffd84a'); el(c, hx, hy - 350, 32, 32, '#fff0a8', '#8a5a34', 9); star(c, hx, hy - 350, 20, 9, 5, 0, '#ff8a4a');
  const ls = 26 * wave(t, 2), LX = (v: number, k: number) => hx - 280 + k * 34 + ls * v * v, LY = (v: number) => hy + 20 + v * 350; [-1, 1].forEach((k) => cv(c, Array.from({length: 11}, (_, i) => [LX(i / 10, k), LY(i / 10)]), '#e8c890', 7)); for (let i = 1; i < 10; i++) { const v = i / 10; ln(c, LX(v, -1) - 7, LY(v), LX(v, 1) + 7, LY(v) + 2, '#a8703f', 11); } const gr = (x0: number, y0: number, x1: number, y1: number, sg: number, n: number, p: number) => { const q = (u: number) => [lp(x0, x1, u), lp(y0, y1, u) + sg * 4 * u * (1 - u) + 5 * wave(t, 2, u + p)]; cv(c, Array.from({length: 21}, (_, i) => q(i / 20)), '#fff6e0', 4); for (let i = 1; i < n; i++) { const [x, y] = q(i / n), a = 0.16 * wave(t, 3, i * 0.13 + p); at(c, x, y, a, 1, () => pl(c, [[-19, 0], [19, 0], [0, 46]], ['#ff6f7a', '#ffd84a', '#5fc8e0', '#ffffff', '#b08af0'][i % 5])); } }; gr(hx - 620, 470, hx - 250, 330, 80, 11, 0); gr(hx + 250, 330, hx + 620, 450, 80, 11, 0.3); gr(hx - 210, hy - 288, hx + 210, hy - 288, 46, 11, 0.6);
  const sw = 0.24 * wave(t, 2, 0.1); at(c, X + 330, 420, sw, 1, () => { [-34, 34].forEach((d) => ln(c, d * 0.9, 0, d, 400, '#e8c890', 6)); rr(c, -52, 396, 104, 18, 6, '#ff8a4a'); }); [[X - 420, 400], [X + 440, 380], [X - 300, 440]].forEach(([x, y], i) => at(c, x, y, 0.1 * wave(t, 2, i * 0.3), 1, () => { ln(c, 0, 0, 0, 54, '#5f3823', 4); gl(c, 0, 90, 90, ['#ffb84a', '#ff8ab0', '#8ae0d0'][i], 0.55); el(c, 0, 88, 32, 36, ['#ffb84a', '#ff8ab0', '#6ad0c0'][i]); [-12, 0, 12].forEach((d) => el(c, 0, 88, Math.abs(d) + 4, 36, null, '#ffffff66', 2.5)); })); lf(X - 470, 220, 150, '#4fa860', 0.5); lf(X + 480, 200, 160, '#4fa860', 0.6); lf(X - 30, 60, 210, '#4fa860', 0.7); lf(X + 560, 330, 110, '#3a8c4e', 0.2);
  for (let i = 0; i < 12; i++) { const u = fr(t + i * 0.618); at(c, 660 + ((i * 131) % 1200) + 60 * wave(t, 1, i * 0.3), 300 + u * 680, i + u * 7, Math.sin(PI * u), () => P(c, 'M0 -13C14 -8 14 10 0 15C-14 10 -14 -8 0 -13Z', i % 2 ? '#8ad06a' : '#ffd84a')); }
};
export const C0714TreehouseParty: React.FC = stage(bg, draw);
