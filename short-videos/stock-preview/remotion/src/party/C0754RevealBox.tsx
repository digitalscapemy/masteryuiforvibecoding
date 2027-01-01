import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Kotak kejutan mengeluarkan belon merah jambu dan biru bergilir. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const rgb = (h: string) => { if (h[0] === 'r') return h.match(/[\d.]+/g)!.slice(0, 3).map(Number); const s = h.length < 6 ? h.replace(/[^#]/g, '$&$&') : h; const n = parseInt(s.slice(1, 7), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, k: number, o = 1) => { const p = rgb(a), q = rgb(b); k = cl(k); return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * k)).join(',')},${o})`; };
const al = (a: string, o: number) => `rgba(${rgb(a).join(',')},${cl(o).toFixed(3)})`;
const lg = (c: C, x0: number, y0: number, x1: number, y1: number, ...s: string[]) => { const g = c.createLinearGradient(x0, y0, x1, y1); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
const rg = (c: C, x: number, y: number, r: number, ...s: string[]) => { const g = c.createRadialGradient(x, y, 0, x, y, r); s.forEach((v, i) => g.addColorStop(i / (s.length - 1), v)); return g; };
type Ink = string | CanvasGradient | CanvasPattern | null;
const P = (c: C, d: string, f: Ink, s?: Ink, w = 3) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const el = (c: C, x: number, y: number, rx: number, ry: number, f: Ink, s?: Ink, w = 3, a = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), a, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const rr = (c: C, x: number, y: number, w: number, h: number, r: number, f: Ink, s?: Ink, lw = 3) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C, x: number, y: number, a: number, s: number | number[], f: () => void) => { c.save(); c.translate(x, y); if (a) c.rotate(a); if (typeof s === 'number') { if (s !== 1) c.scale(s, s); } else c.scale(s[0], s[1]); f(); c.restore(); };
const mk = (w: number, h: number) => { const e = document.createElement('canvas'); e.width = w; e.height = h; return [e, e.getContext('2d', {willReadFrequently: true})!] as const; };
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

const bg = (c: C) => { c.fillStyle = lg(c, 0, 0, 0, 800, '#fbeedd', '#fff7ea', '#fffdf6'); c.fillRect(0, 0, W, H); bl(c, 20, (c) => { const r = mulberry32(3); for (let i = 0; i < 16; i++) el(c, i * 130 + r() * 40, 800, 110 + r() * 50, 90 + r() * 70, mix('#c8e0a8', '#a4cc8c', r())); }); P(c, 'M0 810Q960 740 1920 810V1080H0Z', lg(c, 0, 770, 0, H, '#a8d880', '#7cbc5c', '#5ea048')); const r = mulberry32(8); for (let i = 0; i < 900; i++) { const x = r() * W, y = 800 + r() * 280, s = 0.5 + (y - 780) / 300; ln(c, x, y, x + r() * 10 - 5, y - 13 * s, al(r() > 0.5 ? '#c4e89a' : '#5a9a44', 0.5), 3 * s); } for (let i = 0; i < 24; i++) { const x = r() * W, y = 850 + r() * 200; if (x > 560 && x < 1360) continue; for (let k = 0; k < 5; k++) el(c, x + Math.cos(k * 1.26) * 8, y + Math.sin(k * 1.26) * 6, 6, 5, i % 2 ? '#ffc4d8' : '#c4e0fc'); el(c, x, y, 4, 3.4, '#ffd86a'); } bl(c, 16, (c) => el(c, 980, 1000, 400, 34, '#2a5a2a88')); };
const BL = (c: C, x: number, y: number, s: number, a: number, q: string) => at(c, x, y, a, s, () => { P(c, 'M0 96C-16 160 20 210 -4 280', null, '#a8a8b4', 2.6); P(c, 'M0 88l-12 17h24Z', mix(q, '#4a2a5a', 0.2)); P(c, 'M0 94C-44 92 -82 40 -82 -10C-82 -64 -46 -96 0 -96C46 -96 82 -64 82 -10C82 40 44 92 0 94Z', rg(c, -26, -40, 145, mix(q, '#ffffff', 0.72), mix(q, '#ffffff', 0.16), q, mix(q, '#4a2a6a', 0.26))); at(c, -32, -50, 0.5, 1, () => el(c, 0, 0, 10, 24, '#ffffffcc')); P(c, 'M26 76Q66 46 68 -4', null, '#ffffff66', 7); });
const draw = (c: C, t: number) => {
  const X = 960, Y = 620, hw = 260, op = 1; c.fillStyle = '#e8dcc8'; pl(c, [[X - hw, Y], [X - hw + 50, Y - 56], [X + hw - 50, Y - 56], [X + hw, Y]], '#d8c8ae'); at(c, X - hw + 50, Y - 56, 0, 1, () => pl(c, [[0, 0], [420, 0], [470, -120 + 5 * wave(t, 2)], [-50, -120 + 5 * wave(t, 2)]], lg(c, 0, -120, 0, 0, '#fff6e8', '#eadcc4')));
  const N = 20; for (let i = 0; i < N; i++) { const u = fr(t + i / N), pk = (Math.floor(i / 5) % 2) === 0, r = mulberry32(i + 4), sx = (r() - 0.5) * 300, x = X + sx * 0.8 + sx * 2.6 * ss(0.12, 1, u) + 30 * Math.sin(u * 9 + i), y = Y + 170 - u * 1180 - 120 * ss(0, 0.2, u), s = (0.72 + r() * 0.3) * (0.6 + 0.4 * ss(0, 0.15, u)); c.save(); c.beginPath(); c.rect(0, -400, W, 400 + (u < 0.35 ? 1000 : 2000)); c.clip(); BL(c, x, y, s, 0.12 * Math.sin(u * 11 + i), pk ? ['#ff7aa8', '#ffa4c4', '#f85a92'][i % 3] : ['#5aa8f0', '#8ac8fa', '#3f90e4'][i % 3]); c.restore(); } void op;
  at(c, X, Y, 0, 1, () => { P(c, `M${-hw} 0H${hw}L${hw - 14} 350H${-hw + 14}Z`, lg(c, -hw, 0, hw, 0, '#f0e2ca', '#fffaf0', '#f4e8d4', '#dccbb0')); for (let i = 0; i < 24; i++) el(c, -210 + (i % 6) * 84 + (Math.floor(i / 6) % 2) * 20, 50 + Math.floor(i / 6) * 82, 14, 14, i % 2 ? '#ffc0d6' : '#bcdcfa'); rr(c, -44, 0, 44, 350, 0, lg(c, -44, 0, 0, 0, '#f0689a', '#ff9ac0')); rr(c, 0, 0, 44, 350, 0, lg(c, 0, 0, 44, 0, '#84c4fa', '#4a98e8')); [-1, 1].forEach((d) => { const a = 0.05 * wave(t, 2, 0.2); pl(c, [[d * hw, 0], [d * (hw + 150), 70 + 900 * a * 0.1], [d * (hw + 140), 86 + 900 * a * 0.1], [d * (hw - 2), 18]], d < 0 ? '#eadcc4' : '#d8c8ae'); }); pl(c, [[-hw, 0], [hw, 0], [hw + 30, 90 + 4 * wave(t, 2)], [-hw - 30, 90 + 4 * wave(t, 2)]], lg(c, 0, 0, 0, 90, '#fffdf6', '#f0e2ca')); pl(c, [[-44, 0], [0, 0], [0, 90], [-50, 90]], '#ff8ab4'); pl(c, [[0, 0], [44, 0], [50, 90], [0, 90]], '#6ab4f4'); at(c, 0, 112, 0.03 * wave(t, 3), 1, () => { [-1, 1].forEach((d) => { const q = d < 0 ? '#ff7aa8' : '#5aa8f0'; P(c, `M0 0C${d * 30} -76 ${d * 128} -84 ${d * 124} -14C${d * 118} 44 ${d * 40} 38 0 0Z`, lg(c, 0, -70, 0, 40, mix(q, '#ffffff', 0.5), q)); P(c, `M0 0Q${d * 50} 50 ${d * 66} 130L${d * 34} 112L${d * 20} 140Q${d * 14} 60 0 0Z`, q); P(c, `M${d * 20} -10Q${d * 66} -40 ${d * 92} -16`, null, '#ffffff77', 6); }); el(c, 0, 2, 25, 23, lg(c, -22, 0, 22, 0, '#ff9ac0', '#8ac8fa')); }); }); for (let i = 0; i < 40; i++) { const u = fr(t * 2 + i * 0.618), a = -PI / 2 + (fr(i * 0.377) - 0.5) * 1.7, x = X + Math.cos(a) * 760 * u, y = Y - 40 + Math.sin(a) * 760 * u + 900 * u * u * 0.9, k = Math.min(1, Math.sin(PI * u) * 2); at(c, x, y, i + u * 11, [k, k * Math.cos(u * 20 + i)], () => rr(c, -11, -7, 22, 14, 3, ['#ff8ab4', '#8ac8fa', '#ffe08a', '#ffffff'][i % 4])); }
};
export const C0754RevealBox: React.FC = stage(bg, draw);
