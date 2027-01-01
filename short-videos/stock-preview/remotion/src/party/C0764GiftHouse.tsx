import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Rumah dibalut reben gaya isometrik. */
type C = CanvasRenderingContext2D;
const PI = Math.PI;
const fr = (x: number) => x - Math.floor(x);
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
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
const pl = (c: C, pts: number[][], f: Ink, s?: Ink, w = 3, close = true) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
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
/** Lapisan kabur: dilukis pada 1/4 saiz, dikaburkan sekali, dibesarkan semula. Untuk lapisan pegun sahaja. */
const bl = (c: C, px: number, f: (c: C) => void) => { const [e, g] = mk(W / 2, H / 2), [e2, g2] = mk(W / 2, H / 2), m = c.getTransform(); g.setTransform(m.a / 4, m.b / 4, m.c / 4, m.d / 4, m.e / 4, m.f / 4); g.lineCap = g.lineJoin = 'round'; f(g); g2.filter = `blur(${px / 2}px)`; g2.drawImage(e, 0, 0); c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.imageSmoothingQuality = 'high'; c.drawImage(e2, 0, 0, W * 2, H * 2); c.restore(); };
const iso = (ox: number, oy: number, s: number) => (x: number, y: number, z = 0) => [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s];
/** Kotak isometrik: x,y tapak, z bawah, saiz, warna atas/kiri/kanan. */
const box = (c: C, I: (x: number, y: number, z?: number) => number[], x: number, y: number, z: number, w: number, d: number, h: number, t: string, l: string, r: string) => { pl(c, [I(x, y + d, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x, y + d, z + h)], l, l, 0.8); pl(c, [I(x + w, y, z), I(x + w, y + d, z), I(x + w, y + d, z + h), I(x + w, y, z + h)], r, r, 0.8); pl(c, [I(x, y, z + h), I(x + w, y, z + h), I(x + w, y + d, z + h), I(x, y + d, z + h)], t, t, 0.8); };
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

const I = iso(960, 500, 79);
const bg = (c: C) => { c.fillStyle = rg(c, 960, 480, 1200, '#fffdf6', '#fdf0de', '#f8dfc8'); c.fillRect(0, 0, W, H); bl(c, 30, (c) => pl(c, [I(-3.2, -2.6, -0.9), I(5.6, -2.6, -0.9), I(5.6, 5.4, -0.9), I(-3.2, 5.4, -0.9)], '#a8604a44')); box(c, I, -3, -3, -0.6, 8, 8, 0.6, '#a8dc9a', '#8cc47c', '#6fae64'); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i + j) % 2) pl(c, [I(i - 3, j - 3, 0.01), I(i - 2, j - 3, 0.01), I(i - 2, j - 2, 0.01), I(i - 3, j - 2, 0.01)], '#b4e4a4'); for (let i = 0; i < 5; i++) { box(c, I, 1, 3 + i * 0.42, 0, 0.9, 0.3, 0.05, '#fff4e4', '#e8d4bc', '#d8c0a4'); } };
const draw = (c: C, t: number) => {
  const tree = (x: number, y: number, s: number, p: number) => { const b = I(x, y, 0); el(c, b[0] + 12, b[1] + 6, 44 * s, 20 * s, '#4a8a4a44'); rr(c, b[0] - 7 * s, b[1] - 50 * s, 14 * s, 52 * s, 4, '#b8805a'); const w = 3 * wave(t, 2, p); el(c, b[0] + w, b[1] - 92 * s, 50 * s, 58 * s, rg(c, b[0] - 16 * s, b[1] - 114 * s, 90 * s, '#b4e89a', '#6fc070', '#3f9a5a')); }; tree(-2.4, -0.6, 1, 0); tree(4.2, -2.3, 1.2, 0.3); tree(-2.4, 2, 0.8, 0.6); const sq = 1 + 0.012 * wave(t, 2), w = 3.4, h = 2.5 * sq; const F = (u: number, z: number) => I(-0.7 + u * w, -0.7 + w, z), R = (u: number, z: number) => I(-0.7 + w, -0.7 + w - u * w, z); pl(c, [F(0, 0), F(1, 0), F(1, h), F(0, h)], lg(c, ...(F(0, h) as [number, number]), ...(F(1, 0) as [number, number]), '#fff8ec', '#f8e0c8')); pl(c, [R(0, 0), R(1, 0), R(1, h), I(-0.7 + w, -0.7 + w / 2, h + 1.5), R(0, h)], lg(c, ...(R(0, h) as [number, number]), ...(R(1, 0) as [number, number]), '#f4d4b8', '#e4b898')); for (let i = 0; i < 5; i++) for (let j = 0; j < 4; j++) { const u = 0.1 + i * 0.2 + (j % 2) * 0.06, z = 0.35 + j * 0.62; const p = F(u, z), q = R(u, z); el(c, p[0], p[1], 7, 8, '#ffc8b0'); el(c, q[0], q[1], 7, 8, '#f0b49a'); }
  const win = (G: (u: number, z: number) => number[], u: number, z: number, q: string) => { pl(c, [G(u, z), G(u + 0.2, z), G(u + 0.2, z + 0.75), G(u, z + 0.75)], q, '#ffffff', 8); const a = G(u + 0.1, z), b = G(u + 0.1, z + 0.75), d = G(u, z + 0.37), e = G(u + 0.2, z + 0.37); ln(c, a[0], a[1], b[0], b[1], '#ffffff', 5); ln(c, d[0], d[1], e[0], e[1], '#ffffff', 5); }; const wq = mix('#ffd88a', '#fff4c8', 0.5 + 0.5 * wave(t, 1)); win(F, 0.1, 1.15, wq); win(R, 0.1, 1.15, '#a8d8e8'); win(R, 0.7, 1.15, '#a8d8e8'); win(F, 0.72, 1.15, wq); pl(c, [F(0.68, 0), F(0.92, 0), F(0.92, 1), F(0.68, 1)], '#5aa8a8', '#ffffff', 7); const kn = F(0.88, 0.45); el(c, kn[0], kn[1], 5, 5, '#ffe08a'); const o = 0.35, E = -0.7 - o, E2 = -0.7 + w + o, mid = -0.7 + w / 2, rz = h + 1.62, ez = h - 0.22; pl(c, [I(E, mid, rz), I(E2, mid, rz), I(E2, E2, ez), I(E, E2, ez)], lg(c, ...(I(E, mid, rz) as [number, number]), ...(I(E2, E2, ez) as [number, number]), '#ff9a8a', '#f0695e')); for (let k = 1; k < 6; k++) { const a = lp(mid, E2, k / 6), z = lp(rz, ez, k / 6), p = I(E, a, z), q = I(E2, a, z); ln(c, p[0], p[1], q[0], q[1], '#d8505044', 4); } pl(c, [I(E2, mid, rz), I(E2, E2, ez), I(E2, E2, ez - 0.2), I(E2, mid, rz - 0.2)], '#d85a50'); pl(c, [I(E2, mid, rz), I(E2, E, ez), I(E2, E, ez - 0.2), I(E2, mid, rz - 0.2)], '#c84c44'); box(c, I, 1.6, 1.4, h + 0.7, 0.5, 0.5, 1.2, '#fff4e4', '#f0d4bc', '#dcb89c');
  const un = ss(0.12, 0.36, t) * (1 - ss(0.62, 0.88, t)), rb = '#4ab0b0', rbD = '#35908f', rbL = '#7cd4d0', tp = 1 - un * 0.999; const strip = (p: number[][], q: string) => pl(c, p, q); const z1 = h * un; if (tp > 0.01) { strip([F(0.44, z1), F(0.56, z1), F(0.56, h - 0.05), F(0.44, h - 0.05)], rb); strip([R(0.44, z1 * 1.1), R(0.56, z1 * 1.1), R(0.56, h + 1.3), R(0.44, h + 1.3)], rbD); } const rs = (u: number) => lp(mid, E2, u), rzz = (u: number) => lp(rz, ez, u), en = 1 - un * 0.86; strip([I(E + (E2 - E) * 0.44, mid, rz), I(E + (E2 - E) * 0.56, mid, rz), I(E + (E2 - E) * 0.56, rs(en), rzz(en)), I(E + (E2 - E) * 0.44, rs(en), rzz(en))], rbL); const top = I((E + E2) / 2, mid, rz); at(c, top[0], top[1] - 6, 0.05 * wave(t, 2), 1, () => { const g = 1 - un * 0.78; [-1, 1].forEach((d) => { const L = 180 * un; P(c, `M0 0C${d * 50} ${30 + L * 0.3} ${d * (90 + L * 0.4)} ${20 + L * 0.5 + 10 * wave(t, 3, 0.1)} ${d * (130 + L * 0.7)} ${70 + L * 0.35 + 12 * wave(t, 3)}L${d * (104 + L * 0.7)} ${92 + L * 0.35 + 12 * wave(t, 3)}C${d * 70} ${50 + L * 0.5} ${d * 30} ${50 + L * 0.3} 0 12Z`, rbD); P(c, `M0 0C${d * 30 * g} ${-110 * g} ${d * 160 * g} ${-130 * g} ${d * 150 * g} ${-30 * g}C${d * 140 * g} ${30 * g} ${d * 50 * g} ${26 * g} 0 0Z`, lg(c, 0, -110 * g, 0, 20, rbL, rb)); P(c, `M${d * 12} -6C${d * 40 * g} ${-60 * g} ${d * 110 * g} ${-80 * g} ${d * 112 * g} ${-32 * g}C${d * 100 * g} ${6 * g} ${d * 46 * g} ${6 * g} ${d * 12} -6Z`, rbD); }); el(c, 0, 0, 26, 23, rbL); el(c, -6, -6, 9, 7, '#ffffff88'); }); tree(4.3, 2.7, 0.95, 0.8); tree(-1.9, 4.2, 0.7, 0.45); for (let i = 0; i < 4; i++) { const u = fr(t * 2 + i / 4), p = I(1.85, 1.65, h + 2); gl(c, p[0] + 30 * Math.sin(u * 5 + i), p[1] - 150 * u, 26 + 40 * u, '#ffffff', 0.7 * Math.sin(PI * u), false); } for (let i = 0; i < 36; i++) { const r = mulberry32(i), u = fr(t * 2 + r()), x = 200 + r() * 1520, y = 40 + u * 960, k = Math.sin(PI * u); at(c, x, y, i + u * 8, [k, k * Math.cos(u * 17 + i)], () => i % 3 ? rr(c, -11, -7, 22, 14, 3, ['#ff8a7a', '#4ab0b0', '#ffd06a', '#ffffff'][i % 4]) : el(c, 0, 0, 9, 9, '#ffd06a')); }
};
export const C0764GiftHouse: React.FC = stage(bg, draw);
