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
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const rg = (c: C2, x: number, y: number, r: number, s: string, fx = x, fy = y) => stops(c.createRadialGradient(fx, fy, 0, x, y, r), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const L = (c: C2, p: number[][], s: string | CanvasGradient, w: number, close = false, f?: string | CanvasGradient) => { c.beginPath(); p.forEach((q, i) => (i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1]))); if (close) c.closePath(); if (f) { c.fillStyle = f; c.fill(); } if (w) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const star = (x: number, y: number, R: number, r: number, n = 5, rot = -Math.PI / 2) => 'M' + Array.from({length: n * 2}, (_, i) => { const a = rot + (i * Math.PI) / n, q = i % 2 ? r : R; return `${(x + q * Math.cos(a)).toFixed(1)} ${(y + q * Math.sin(a)).toFixed(1)}`; }).join('L') + 'Z';
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const vig = (c: C2, a: number, k = '#000000', x = W / 2, y = H / 2) => full(c, rg(c, x, y, 1250, `0.4 ${k} 0,1 ${k} ${a}`));
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** bola naik landasan ke gelang sasaran; bola bergolek, lompat, masuk lubang */

export const C0887SkeeRamp: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    full(c, '#3a0f22'); const X = 960; for (let i = 0; i < 20; i++) { c.fillStyle = i % 2 ? '#471430' : '#3a0f22'; c.fillRect(i * 96, 0, 96, H); } for (let s = -1; s < 2; s += 2) for (let i = 0; i < 9; i++) { const x = X + s * (560 + (i % 3) * 140), y = 130 + Math.floor(i / 3) * 190 + (i % 2) * 50, g = 0.7 + 0.3 * wave(t, 2, i / 9); P(c, star(x, y, 40 * g, 17 * g), i % 2 ? '#7a2440' : '#8f2f4c'); }
    const LT: [number, number][] = [[X - 190, 560], [X + 190, 560]], LB: [number, number][] = [[X - 520, 1100], [X + 520, 1100]]; P(c, `M${X - 300} 60H${X + 300}L${X + 250} 600H${X - 250}Z`, '#e8c48a', '#1f0814', 10); P(c, `M${X - 276} 84H${X + 276}L${X + 232} 560H${X - 232}Z`, '#f6e6c6'); for (let i = 0; i < 26; i++) { const u = i / 25, on = mod(Math.floor(t * 30 + 1e-9) + i, 5) < 2; for (const s of [-1, 1]) { const x = X + s * lerp(288, 242, u), y = 74 + u * 510; E(c, x, y, 7, 7, on ? '#fff6c8' : '#b8602a'); if (on) E(c, x, y, 19, 19, '#ffe08a44'); } }
    const RG = [[X, 400, 196, 128], [X, 372, 132, 84], [X, 336, 76, 50], [X, 176, 46, 34], [X - 168, 176, 46, 34], [X + 168, 176, 46, 34]], KR = ['#c8343c', '#f2a83a', '#2f8f8a', '#f2a83a', '#f2a83a', '#f2a83a']; RG.forEach(([x, y, a, b], i) => { E(c, x, y + 12, a + 10, b + 10, '#00000033'); E(c, x, y, a + 8, b + 8, '#1f0814'); E(c, x, y, a, b, KR[i]); E(c, x, y - 4, a - 15, b - 13, i < 2 ? '#f6e6c6' : '#1f0814'); if (i < 2) E(c, x, y - 4, a - 15, b - 13, null, '#1f0814', 5); });
    P(c, `M${LT[0]}L${LT[1]}L${LB[1]}L${LB[0]}Z`.replace(/,/g, ' '), '#d99a58', '#1f0814', 10); const pp = (u: number, v: number): [number, number] => { const z = 1 / lerp(1 / 1.0, 1 / 0.34, v), q = (z - 0.34) / (1 - 0.34); return [lerp(lerp(LB[0][0], LB[1][0], u), lerp(LT[0][0], LT[1][0], u), 1 - q), lerp(LT[0][1], LB[0][1], q)]; }; for (let i = 1; i < 9; i++) L(c, [pp(i / 9, 0), pp(i / 9, 1)], '#a8642e', 4); P(c, `M${LT[0]}L${LT[1]}L${X + 205} 586L${X - 205} 586Z`.replace(/,/g, ' '), '#f2c48a', '#1f0814', 7); for (const s of [-1, 1]) P(c, `M${X + s * 190} 556L${X + s * 520} 1100H${X + s * 640}L${X + s * 236} 540Z`, '#a8283a', '#1f0814', 9); for (const s of [-1, 1]) L(c, [[X + s * 212, 556], [X + s * 580, 1090]], '#e85a5a', 9); for (let i = 0; i < 3; i++) { const a = pp(0.5, 0.25 + i * 0.22), w = lerp(66, 30, i / 2); P(c, `M${a[0] - w} ${a[1] + w * 0.6}L${a[0]} ${a[1] - w * 0.2}L${a[0] + w} ${a[1] + w * 0.6}`, null, '#a8642e', lerp(15, 7, i / 2)); }
    const TG = [1, 3, 2, 5], u = mod(t * 4), n = Math.floor(t * 4 + 1e-9) % 4, [tx, ty, , tb] = RG[TG[n]], rl = clamp(u / 0.5), fy = (u - 0.5) / 0.28; if (u < 0.5) { const v = lerp(0.02, 0.96, 1 - (1 - rl) ** 1.5), lx = 0.5 + [0.1, -0.1, 0.04, 0.16][n] * (1 - v) * 1.0 + [0, 0, 0, 0.14][n] * v, p = pp(lx, v), R = lerp(66, 27, v); E(c, p[0] + R * 0.3, p[1] + R * 0.34, R, R * 0.5, '#1f081455'); E(c, p[0], p[1] - R * 0.6, R, R, '#8a4a24', '#1f0814', 7); c.save(); c.beginPath(); c.arc(p[0], p[1] - R * 0.6, R - 3, 0, TAU); c.clip(); for (let i = 0; i < 4; i++) { const q = mod(i / 4 - v * 3.4) * 2 - 1; P(c, `M${p[0] - R} ${p[1] - R * 0.6 + q * R}Q${p[0]} ${p[1] - R * 0.6 + q * R + R * 0.35} ${p[0] + R} ${p[1] - R * 0.6 + q * R}`, null, '#5a2c12', R * 0.1); } c.restore(); E(c, p[0] - R * 0.35, p[1] - R * 0.98, R * 0.25, R * 0.17, '#ffe0b8'); } else if (fy < 1) { const x = lerp(pp(0.5 + [0, 0, 0, 0.14][n], 0.96)[0], tx, fy), y = lerp(548, ty, fy) - Math.sin(fy * Math.PI) * 130, R = lerp(27, 23, fy); E(c, x, y, R, R, '#8a4a24', '#1f0814', 6); E(c, x - 8, y - 9, 7, 5, '#ffe0b8'); } else { const g = (u - 0.78) / 0.22; for (let i = 0; i < 3; i++) { const q = clamp(g * 1.4 - i * 0.18); if (q > 0 && q < 1) E(c, tx, ty, RG[TG[n]][2] + q * 90, tb + q * 64, null, al('#ffe08a', 1 - q), 9 * (1 - q) + 0.1); } for (let i = 0; i < 12; i++) { const a = (i * TAU) / 12 + 0.2, d = 40 + g * 190; P(c, star(tx + d * Math.cos(a), ty + d * Math.sin(a) + g * g * 60, 20 * (1 - g), 8 * (1 - g), 5, g * 4), ['#ffe08a', '#ff8a5a', '#8fe0d8'][i % 3]); } } grain(c, 0.08); vig(c, 0.35, '#14040c');
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
