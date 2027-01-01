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
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const clamp = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const mix = (a: string, b: string, u: number) => { const p = rgb(a), q = rgb(b), v = clamp(u); return '#' + p.map((x, i) => Math.round(x + (q[i] - x) * v).toString(16).padStart(2, '0')).join(''); };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** payung berkaki berputar balet; berputar dan melompat */
const G1 = '#d9a640', NV = '#16305a', RD3 = '#b83848';
export const C0927UmbrellaBallet: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, lg(c, 0, 0, 0, H, '0 #1c3f72,0.7 #4f86a8,1 #16305a')); for (let i = 0; i < 9; i++) E(c, 960, 620, 180 + i * 110, 180 + i * 110, null, al('#a8d4dc', 0.16), 5); E(c, 960, 620, 320, 320, '#e9f2e4'); E(c, 960, 620, 320, 320, null, G1, 12); E(c, 960, 620, 346, 346, null, G1, 4); for (const s of [-1, 1]) at(c, 960, 0, 0, s, 1, () => { P(c, 'M960 0H520C620 60 660 150 620 240C590 300 640 380 720 380C800 380 820 300 770 270C740 256 710 280 730 306C690 300 680 240 730 214C800 180 880 240 880 340C880 520 820 640 860 800C880 900 920 960 960 1000Z', NV); P(c, 'M520 0C620 60 660 150 620 240C590 300 640 380 720 380C800 380 820 300 770 270C740 256 710 280 730 306C690 300 680 240 730 214C800 180 880 240 880 340C880 520 820 640 860 800C880 900 920 960 960 1000', null, G1, 9); for (let i = 0; i < 5; i++) { const y = 480 + i * 92, w = 7 * wave(t, 1, i * 0.1); P(c, `M${900} ${y}C${850 + w} ${y - 50} ${800 + w} ${y - 30} ${790 + w} ${y + 20}C${830 + w} ${y + 40} ${880} ${y + 30} ${900} ${y}Z`, i % 2 ? '#3f8a78' : '#2f6f6a', G1, 4); } for (let i = 0; i < 6; i++) at(c, 730 + i * 0, 110, i * 1.047 + 0.1 * wave(t, 1), 1, 1, () => P(c, 'M0 -14C-26 -34 -24 -70 0 -84C24 -70 26 -34 0 -14Z', '#f2e6cc', G1, 4)); E(c, 730, 110, 15, 15, RD3, G1, 4); });
    P(c, 'M0 900Q960 830 1920 900V1080H0Z', NV); P(c, 'M0 900Q960 830 1920 900', null, G1, 8); for (let i = 0; i < 9; i++) { const u = mod(t * 2 + i * 0.37), x = 200 + (i * 211) % 1560, y = 920 + (i * 47) % 120; E(c, x, y, 20 + u * 80, 5 + u * 17, null, al('#a8d4dc', 1 - u), 4); } const r = mulberry32(6); for (let i = 0; i < 90; i++) { const u = mod(r() + t * (4 + (i % 3))), x = r() * 2040 - 60, y = u * 1180 - 60; L(c, [[x, y], [x - 9, y + 44]], al('#d6f0f4', 0.34), 3.5); }
    const um = (x: number, y: number, s: number, p: number, k: string, k2: string) => { const u = mod(t * 3 + p), jm = Math.pow(Math.max(0, Math.sin((u - 0.1) * Math.PI * 1.25)), 1) * (u < 0.9 ? 1 : 0), jy = jm * 110, rot = TAU * (t * 3 + p), tl = 0.06 * wave(t, 3, p), lg2 = Math.sin(rot); E(c, x, y + 6, (110 - jy * 0.4) * s, 13 * s, '#0a1a3666'); at(c, x, y - jy * s, tl, s, s, () => { const pas = jm; P(c, `M-6 -330C-16 -220 -14 -110 -4 -10L8 -8C12 -110 14 -220 12 -330Z`, '#f6e9dc', NV, 4); P(c, 'M-14 -34L14 -34L6 12Q0 22 -5 12Z', RD3, NV, 4); for (let i = 0; i < 2; i++) P(c, `M-11 ${-50 - i * 16}L13 ${-64 - i * 16}M13 ${-50 - i * 16}L-11 ${-64 - i * 16}`, null, RD3, 4); const kx = 92 * lg2 * (1 - pas) + 200 * pas * Math.sign(lg2 || 1), ky = lerp(-200, -214, pas), fx = lerp(4 + 14 * lg2, 330 * Math.sign(lg2 || 1), pas), fy = lerp(-120, -170, pas); c.lineJoin = 'round'; L(c, [[4, -320], [kx, ky], [fx, fy]], NV, 31); L(c, [[4, -320], [kx, ky], [fx, fy]], '#f6e9dc', 23); const fa = Math.atan2(fy - ky, fx - kx) - Math.PI / 2; at(c, fx, fy, fa, 1, 1, () => P(c, 'M-15 -24L15 -24L6 30Q0 40 -6 30Z', RD3, NV, 4)); c.translate(0, -330); for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 + rot, x0 = 104 * Math.cos(a), yy = 20 * Math.sin(a); P(c, `M0 -40L${x0 - 30} ${20 + yy}Q${x0} ${44 + yy} ${x0 + 30} ${20 + yy}Z`, Math.sin(a) > 0 ? '#ffffffcc' : '#d6e8eecc'); } const n = 8, R = 190; for (const back of [true, false]) for (let i = 0; i < n; i++) { const a = (i * TAU) / n + rot, b = a + TAU / n, m = (a + b) / 2; if ((Math.sin(m) < 0) !== back) continue; const X0 = R * Math.cos(a), X1 = R * Math.cos(b), Y0 = 26 * Math.sin(a), Y1 = 26 * Math.sin(b), mx = (X0 + X1) / 2, my = (Y0 + Y1) / 2; P(c, `M0 -190C${X0 * 0.62} -184 ${X0 * 0.98} -110 ${X0} ${-30 + Y0}Q${mx} ${-52 + my * 1.2} ${X1} ${-30 + Y1}C${X1 * 0.98} -110 ${X1 * 0.62} -184 0 -190Z`, back ? mix(i % 2 ? k : k2, '#0a1a36', 0.5) : mix(i % 2 ? k : k2, '#ffffff', clamp(0.2 - Math.cos(m) * 0.2)), G1, 4); if (!back) { const q = (z: number) => [mx * z, lerp(-190, -36 + my, z * z * 0.9 + 0.1 * z)]; const e = q(0.76); E(c, e[0], e[1], 13 * Math.abs(Math.sin(m)) + 2, 15, G1); E(c, X0, -30 + Y0, 6, 6, G1); } } P(c, 'M-5 -188L0 -224L5 -188Z', G1, NV, 3); }); }; um(420, 960, 0.94, 0, '#2f6fb0', '#8fc4dc'); um(1500, 960, 0.94, 0.5, RD3, '#f0d9a8'); um(960, 1010, 1.06, 0.25, '#2f8a80', '#f2e6cc'); grain(c, 0.09); vig(c, 0.3, '#0a1a36');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
