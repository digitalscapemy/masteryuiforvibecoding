import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type C2 = CanvasRenderingContext2D;
/** Canvas deterministik, unit lukisan 1920x1080. */
const Cv: React.FC<{draw: (c: C2) => void}> = ({draw}) => {
  const ref = React.useRef<HTMLCanvasElement>(null), q = typeof window === 'undefined' ? 1 : Math.min(2, window.devicePixelRatio);
  React.useLayoutEffect(() => { const c = ref.current!.getContext('2d', {willReadFrequently: true})!; c.setTransform(q, 0, 0, q, 0, 0); c.clearRect(0, 0, W, H); c.save(); c.lineCap = c.lineJoin = 'round'; draw(c); c.restore(); });
  return <canvas ref={ref} width={W * q} height={H * q} style={{position: 'absolute', width: W, height: H}} />;
};
type V3 = [number, number, number];
const mod = (a: number, b = 1) => ((a % b) + b) % b;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
/** Lukis f pada resolusi rendah + kabur, kemudian besarkan: glow / bayang / fokus lembut yang murah. */
const soft = (c: C2, f: (o: C2) => void, blur = 3, q = 4, op: GlobalCompositeOperation = 'source-over', a = 1) => {
  const o = document.createElement('canvas'); o.width = W / q; o.height = H / q; const x = o.getContext('2d', {willReadFrequently: true})!; x.scale(1 / q, 1 / q); x.lineCap = x.lineJoin = 'round'; f(x);
  c.save(); c.globalCompositeOperation = op; c.globalAlpha = a; c.imageSmoothingQuality = 'high';
  if (blur) { const b = document.createElement('canvas'); b.width = o.width; b.height = o.height; const y = b.getContext('2d', {willReadFrequently: true})!; y.filter = `blur(${blur}px)`; y.drawImage(o, 0, 0); c.drawImage(b, 0, 0, W, H); } else c.drawImage(o, 0, 0, W, H);
  c.restore();
};
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** cop getah mencetak corak berbaris; cop turun bergilir meninggalkan cetakan */
const K = ['#ff8fa8', '#58b99a', '#f2b33d'], GP = 430, LY = [(c: C2) => { for (let i = 0; i < 6; i++) at(c, 0, 0, (i * TAU) / 6, 1, 1, () => P(c, 'M0 -22C40 -40 48 -100 0 -128C-48 -100 -40 -40 0 -22Z', K[0])); }, (c: C2) => { for (let i = 0; i < 6; i++) at(c, 0, 0, ((i + 0.5) * TAU) / 6, 1, 1, () => { P(c, 'M0 -70C16 -90 18 -130 0 -156C-18 -130 -16 -90 0 -70Z', K[1]); }); }, (c: C2) => { E(c, 0, 0, 27, 27, K[2]); for (let i = 0; i < 12; i++) E(c, 62 * Math.cos((i * TAU) / 12), 62 * Math.sin((i * TAU) / 12), 6, 6, K[2]); }];
export const C0833RubberStamps: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #eef3fb,0.28 #e3e9f6,0.285 #ffffff,1 #eef1f8')); const s = mod(t * 4), n = Math.floor(t * 4 + 1e-9), dn = sm(0.02, 0.16, s) * (1 - sm(0.24, 0.4, s)), sh = sm(0.45, 0.95, s), Y = 590, sx = [1400, 970, 540];
    soft(c, (o) => { o.fillStyle = '#5a6a9a'; o.fillRect(0, Y - 110, W, 260); }, 5, 6, 'source-over', 0.25); c.fillStyle = lg(c, 0, Y - 130, 0, Y + 130, '0 #fff9ee,1 #fffdf7'); c.fillRect(0, Y - 126, W, 246); c.fillStyle = '#f0c9a433'; c.fillRect(0, Y - 118, W, 5); c.fillRect(0, Y + 106, W, 5);
    for (let i = -2; i < 7; i++) { const x = sx[0] - i * GP + GP * 1 - sh * GP; const lev = i - 1; at(c, x, Y, 0, 0.94, 0.66, () => { for (let l = 0; l < 3; l++) if (lev > l || (lev === l && s > 0.15)) LY[l](c); }); }
    sx.forEach((x, i) => { const y = Y - 10 - (1 - dn) * 250, w = 210; shadow(c, x + 40 * (1 - dn), Y + 20 + 50 * (1 - dn), 190 - 30 * (1 - dn), 60, 0.35 - 0.18 * (1 - dn), '#3a4a7a'); at(c, x, y, wave(t, 4, 0.1 + i * 0.02) * 0.012, 1, 1, () => { P(c, `M${-w / 2} -14Q0 26 ${w / 2} -14L${w / 2} -40Q0 0 ${-w / 2} -40Z`, mix(K[i], '#3a1a3a', 0.12)); P(c, `M${-w / 2 - 4} -40Q0 2 ${w / 2 + 4} -40L${w / 2 + 4} -74Q0 -32 ${-w / 2 - 4} -74Z`, '#5b4a52'); P(c, `M${-w / 2 - 10} -72Q0 -28 ${w / 2 + 10} -72L${w / 2 + 4} -136Q0 -96 ${-w / 2 - 4} -136Z`, lg(c, -w / 2, 0, w / 2, 0, '0 #b57a45,0.3 #f0c58e,0.7 #d99c5f,1 #96602f')); E(c, 0, -134, w / 2 + 4, 24, lg(c, -w / 2, 0, w / 2, 0, '0 #d9a468,0.4 #ffe0b3,1 #c08548'));
      P(c, 'M-34 -136C-26 -176 -24 -190 -46 -232C-64 -290 64 -290 46 -232C24 -190 26 -176 34 -136Q0 -122 -34 -136Z', lg(c, -50, 0, 50, 0, `0 ${mix(K[i], '#3a1a3a', 0.35)},0.35 ${mix(K[i], '#ffffff', 0.5)},0.6 ${K[i]},1 ${mix(K[i], '#3a1a3a', 0.4)}`)); E(c, -16, -252, 13, 20, '#ffffff88', undefined, 0, 0.4); }); });
    K.forEach((k, i) => { const x = 420 + i * 540, y = 900; }); [[230, 200, 0], [1700, 190, 1]].forEach(([x, y, k]) => { shadow(c, x + 10, y + 66, 170, 30, 0.3, '#3a4a7a'); B(c, x - 130, y - 20, 260, 84, 16, '#4a5578'); B(c, x - 130, y - 34, 260, 70, 16, '#66729c'); B(c, x - 110, y - 24, 220, 48, 10, mix(K[k], '#3a1a3a', 0.15)); for (let i = 0; i < 6; i++) B(c, x - 98 + i * 36, y - 16, 18, 4, 2, '#ffffff33'); }); grain(c, 0.045);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
