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
const arr = <T,>(n: number, f: (i: number) => T): T[] => Array.from({length: n}, (_, i) => f(i));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const shadow = (c: C2, x: number, y: number, rx: number, ry: number, a = 0.35, k = '#000000') => at(c, x, y, 0, 1, ry / rx, () => { c.fillStyle = rg(c, 0, 0, rx, `0 ${k} ${a},0.45 ${k} ${a * 0.62},1 ${k} 0`); c.fillRect(-rx, -rx, rx * 2, rx * 2); });
/** Lapisan pegun: dilukis sekali, diguna semula setiap frame. */
const bake = (f: (c: C2) => void) => { let o: HTMLCanvasElement | null = null; return (c: C2, x = 0, y = 0) => { if (!o) { const q = Math.min(2, window.devicePixelRatio); o = document.createElement('canvas'); o.width = W * q; o.height = H * q; const g = o.getContext('2d', {willReadFrequently: true})!; g.scale(q, q); g.lineCap = g.lineJoin = 'round'; f(g); } c.drawImage(o, x, y, W, H); }; };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** topeng separuh masquerade berbulu atas dirian; bulu beralun, kilat menyapu */
const M = 'M0 -70C60 -128 210 -168 352 -132C400 -118 420 -70 396 -10C368 64 280 128 178 122C110 118 60 70 24 46C10 36 -10 36 -24 46C-60 70 -110 118 -178 122C-280 128 -368 64 -396 -10C-420 -70 -400 -118 -352 -132C-210 -168 -60 -128 0 -70Z';
const EYE = 'M70 -6C110 -64 220 -76 292 -34C270 30 190 62 128 46C96 36 74 18 70 -6Z';
const feather = (c: C2, l: number, w: number, k: string, k2: string, b: number) => { const n = 46; for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const u = i / (n - 1), y = -l * u, x = b * u * u, q = w * Math.pow(Math.sin(Math.PI * Math.min(1, 0.12 + u * 0.88)), 0.7); c.strokeStyle = mix(k, k2, u * 0.7 + (i % 3) * 0.12); c.lineWidth = 9; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + s * q * 0.6, y - 24, x + s * q, y + 18 - u * 60); c.stroke(); } P(c, `M0 0Q${b * 0.25} ${-l * 0.5} ${b} ${-l}`, null, '#f6dfa4', 5); };
const BG = bake((c) => { full(c, '#3a0716'); for (let i = 0; i < 15; i++) { const x = i * 145 - 60; c.fillStyle = lg(c, x, 0, x + 145, 0, '0 #1d020a 0.9,0.35 #7a1530 0.75,0.55 #93203e 0.6,1 #1d020a 0.9'); c.fillRect(x, 0, 146, H); } full(c, rg(c, 1300, 430, 900, '0 #c4405e 0.35,1 #14010a 0.72')); full(c, lg(c, 0, 760, 0, H, '0 #14010a 0,1 #14010a 0.9')); });
export const C0804FeatherMask: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    BG(c); const X = 1290, Y = 590, tilt = wave(t, 1) * 0.035;
    shadow(c, X, 1010, 330, 46, 0.6); P(c, `M${X - 9} 690L${X - 12} 980L${X + 12} 980L${X + 9} 690Z`, lg(c, X - 12, 0, X + 12, 0, '0 #7a4f12,0.4 #ffe6a0,1 #6b430c')); E(c, X, 992, 150, 26, lg(c, X - 150, 0, X + 150, 0, '0 #6b430c,0.35 #ffe6a0,0.6 #c7902f,1 #5a3608')); E(c, X, 984, 118, 17, '#d9a441');
    at(c, X, Y, tilt, 1, 1, () => {
      [[-0.95, 330], [-0.68, 410], [-0.42, 470], [-0.2, 520], [0.95, 330], [0.68, 410], [0.42, 470], [0.2, 520], [0, 545]].forEach(([a, l], i) => at(c, a * 120, -96, a * 0.95 + wave(t, 2, i * 0.11) * 0.05, 1, 1, () => feather(c, l, 56, i % 2 ? '#0e3d4f' : '#5c0d2c', i % 2 ? '#35b5b8' : '#ff5a7d', (a || 0.1) * 130 + wave(t, 2, i * 0.11 + 0.1) * 30)));
      c.save(); const hole = new Path2D(M); hole.addPath(new Path2D(EYE)); const mir = new DOMMatrix([-1, 0, 0, 1, 0, 0]); hole.addPath(new Path2D(EYE), mir);
      at(c, 10, 20, 0, 1, 1, () => { c.fillStyle = '#0a000566'; c.fill(hole, 'evenodd'); }); c.fillStyle = lg(c, -400, -160, 400, 130, '0 #8a5a14,0.22 #f7d57e,0.45 #c48a2a,0.62 #ffe9ad,0.8 #b57a20,1 #7a4c10'); c.fill(hole, 'evenodd');
      c.clip(hole, 'evenodd'); const g = -700 + mod(t * 2) * 1700; c.fillStyle = lg(c, g, 0, g + 260, 90, '0 #ffffff 0,0.5 #fffbe6 0.75,1 #ffffff 0'); c.fillRect(-420, -180, 840, 320); c.restore();
      for (const s of [-1, 1]) at(c, 0, 0, 0, s, 1, () => { P(c, EYE, null, '#fff0bf', 7); P(c, EYE, null, '#7a4c10', 2); ['M30 -50C70 -100 150 -130 210 -112C250 -98 236 -70 214 -78C198 -86 210 -100 220 -96', 'M306 -40C350 -60 372 -96 340 -112C318 -118 308 -94 326 -90', 'M300 20C340 10 376 -20 366 -50', 'M90 70C140 100 220 96 268 60C292 42 282 24 264 32', 'M230 -98C270 -116 310 -116 332 -106'].forEach((d) => { P(c, d, null, '#6b430c', 7); P(c, d, null, '#fff3c9', 3.5); }); arr(9, (i) => E(c, 56 + i * 33, -104 - Math.sin(i / 2.6) * 30 - 8, 5, 5, '#fff3c9', '#8a5a14', 1.5)); E(c, 352, -62, 15, 15, rg(c, 347, -67, 18, '0 #ffd0dc,0.4 #e0254f,1 #5c0418'), '#fff0bf', 3); });
      P(c, 'M0 -132L34 -84L0 -34L-34 -84Z', lg(c, -34, -130, 34, -30, '0 #ff9db3,0.4 #d81e48,1 #5c0418'), '#fff0bf', 5); P(c, 'M0 -132L12 -84L0 -34L-12 -84Z', '#ffffff44'); });
    const r = mulberry32(4); for (let i = 0; i < 40; i++) { const x = 700 + r() * 1200, y = mod(r() - t) * H, a = Math.sin(mod(r() + t * 2) * Math.PI) * Math.sin((y / H) * Math.PI); E(c, x + 20 * wave(t, 1, r()), y, 3, 3, al('#ffd98a', a * 0.8)); }
    grain(c, 0.05);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
