import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kek lampin bertingkat berputar. */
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
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
/** Bayang sentuh lembut. */
const sd = (c: C, x: number, y: number, rx: number, ry: number, o = 0.4, col = '#000000') => { c.save(); c.translate(x, y); c.scale(rx, ry); c.fillStyle = rg(c, 0, 0, 1, al(col, o), al(col, o * 0.62), al(col, o * 0.2), al(col, 0)); c.fillRect(-1, -1, 2, 2); c.restore(); };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, W, 0, '#fff6d8', '#ffefb8', '#ffe79c'); c.fillRect(0, 0, W, H); for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) el(c, i * 130 + (j % 2) * 65, j * 104 + 30, 11, 11, '#ffffff99'); bl(c, 24, (c) => el(c, 1250, 400, 480, 480, '#ffffff66')); P(c, 'M0 860H1920V1080H0Z', lg(c, 0, 860, 0, H, '#ffffff', '#f4ecd8')); bl(c, 8, (c) => { for (let i = 0; i < 12; i++) P(c, `M${i * 170} 870Q${i * 170 + 24} 980 ${i * 170 - 8} 1090`, null, '#d8c89a66', 22); }); bl(c, 18, (c) => el(c, 1260, 950, 340, 30, '#8a6a2a66')); };
const draw = (c: C, t: number) => {
  const X = 1250; P(c, `M${X - 70} 940C${X - 40} 920 ${X - 30} 880 ${X - 34} 850H${X + 34}C${X + 30} 880 ${X + 40} 920 ${X + 70} 940Z`, lg(c, X - 70, 0, X + 70, 0, '#e0d8c8', '#ffffff', '#d0c6b4')); el(c, X, 940, 150, 20, lg(c, X - 150, 0, X + 150, 0, '#e0d8c8', '#ffffff', '#d0c6b4')); el(c, X, 850, 350, 56, '#c8bca4'); el(c, X, 838, 350, 56, lg(c, X - 350, 0, X + 350, 0, '#ece4d4', '#ffffff', '#d8cebc')); for (let i = 0; i < 40; i++) { const a = i * TAU / 40 + TAU * t / 40 * 4, z = Math.sin(a); if (z > -0.1) el(c, X + Math.cos(a) * 346, 850 + z * 54, 8, 8, '#ffe08a'); } const tier = (y: number, R: number, h: number, n: number, dir: number, q: string, sd: number) => { const ry = R * 0.155, roll: number[][] = []; for (let i = 0; i < n; i++) { const a = i * TAU / n + dir * TAU * t * 2 / n * (n / 8 | 0) ; roll.push([Math.cos(a) * (R - 30), Math.sin(a), i]); } el(c, X, y, R, ry + 8, '#8a6a2a33'); const RR2 = TAU * R / n * 0.56; roll.sort((a, b) => a[1] - b[1]).forEach(([cx, z, i]) => { const x = X + cx * 1.02, yy = y + z * ry * 0.82, sh = 0.5 + 0.5 * z, w = RR2 * (0.5 + 0.5 * Math.abs(z) * 1 + 0.12), lt = mix('#dccfae', '#ffffff', sh * 0.9 + 0.05); void i; P(c, `M${x - w} ${yy - h}V${yy - 6}Q${x} ${yy + 16} ${x + w} ${yy - 6}V${yy - h}Z`, lg(c, x - w, 0, x + w, 0, mix(lt, '#a8905a', 0.28), lt, lt, mix(lt, '#a8905a', 0.34))); el(c, x, yy - h, w, w * 0.36, mix(lt, '#ffffff', 0.4)); el(c, x, yy - h, w * 0.66, w * 0.22, null, mix(lt, '#b89a5a', 0.4), 3.5); el(c, x, yy - h, w * 0.3, w * 0.1, null, mix(lt, '#b89a5a', 0.4), 3); ln(c, x + w * 0.3, yy - h + 8, x + w * 0.3, yy - 4, mix(lt, '#b89a5a', 0.3), 3); }); const by = y - h * 0.52, bh = 50; P(c, `M${X - R} ${by - bh / 2}A${R} ${ry} 0 0 0 ${X + R} ${by - bh / 2}V${by + bh / 2}A${R} ${ry} 0 0 1 ${X - R} ${by + bh / 2}Z`, lg(c, X - R, 0, X + R, 0, mix(q, '#8a6a1a', 0.26), q, mix(q, '#ffffff', 0.5), q, mix(q, '#8a6a1a', 0.3))); for (const e of [-1, 1]) P(c, `M${X - R} ${by + e * (bh / 2 - 7)}A${R} ${ry} 0 0 0 ${X + R} ${by + e * (bh / 2 - 7)}`, null, '#ffffffaa', 3); for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + dir * TAU * t * 1 + sd, z = Math.sin(a); if (z < 0.02) continue; const x = X + Math.cos(a) * R, yy = by + z * ry, s = 0.5 + 0.5 * z; at(c, x, yy, 0, [s * 0.9 * (R / 330 + 0.5), 0.9 * (R / 330 + 0.5)], () => { if (i % 2) { [-1, 1].forEach((d) => P(c, `M0 0C${d * 14} -34 ${d * 56} -34 ${d * 52} 0C${d * 46} 26 ${d * 14} 20 0 0Z`, mix(q, '#ffffff', 0.4), mix(q, '#8a6a1a', 0.2), 2)); el(c, 0, 0, 11, 11, q); } else { for (let k = 0; k < 6; k++) el(c, Math.cos(k * TAU / 6) * 15, Math.sin(k * TAU / 6) * 15, 11, 11, '#ffffff', '#e8d8a8', 2); el(c, 0, 0, 10, 10, '#ffb83a'); } }); } };
  tier(824, 320, 210, 24, 1, '#ffd65a', 0); tier(606, 226, 180, 16, 1, '#ffe48a', 0.3); tier(420, 136, 150, 8, 1, '#ffd65a', 0.6); const b = 5 * wave(t, 2); at(c, X, 268, 0.04 * wave(t, 2), 1, () => { const F = '#d8a468', fs = (x: number, y: number, rx: number, ry: number, q = F) => el(c, x, y, rx, ry, rg(c, x - rx * 0.3, y - ry * 0.4, Math.max(rx, ry) * 1.7, mix(q, '#ffffff', 0.5), q, mix(q, '#5a3010', 0.35))); [-1, 1].forEach((d) => { fs(d * 52, 12, 32, 25); el(c, d * 62, 12, 15, 15, '#fbe4c4'); }); fs(0, -34, 54, 60); el(c, 0, -26, 31, 37, '#fbe4c4'); [-1, 1].forEach((d) => at(c, d * 46, -56, d * (-0.5 + 0.1 * wave(t, 2, 0.2)), 1, () => fs(0, 24, 17, 34))); [-1, 1].forEach((d) => { fs(d * 42, -154 + b * 0.2, 22, 22); el(c, d * 42, -152 + b * 0.2, 11, 11, '#fbe4c4'); }); fs(0, -114 + b * 0.2, 56, 50); el(c, 0, -98, 24, 18, '#fbe4c4'); el(c, 0, -106, 8, 6, '#4a2a1a'); [-1, 1].forEach((d) => el(c, d * 24, -118, 6, 7, '#3a2010')); P(c, 'M-8 -94Q0 -86 8 -94', null, '#4a2a1a', 3); [-1, 1].forEach((d) => P(c, `M0 -68C${d * 10} -88 ${d * 44} -88 ${d * 40} -64C${d * 34} -48 ${d * 10} -52 0 -68Z`, '#ffd65a', '#c89a2a', 2)); el(c, 0, -67, 8, 8, '#ffb83a'); });
  for (let i = 0; i < 26; i++) { const r = mulberry32(i + 9), u = fr(t * 2 + r()), x = r() * W, y = -30 + u * 1130, k = Math.min(1, Math.sin(PI * u) * 3); at(c, x + 30 * Math.sin(u * 6 + i), y, i + u * 8, [k, k * Math.cos(u * 15 + i)], () => i % 2 ? el(c, 0, 0, 10, 10, '#ffffff') : rr(c, -11, -7, 22, 14, 3, '#ffcc4a')); }
};
export const C0768DiaperCake: React.FC = stage(bg, draw);
