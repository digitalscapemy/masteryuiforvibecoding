import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, pulse, TAU, useT, W, wave} from '../lib';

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
/** Smoothstep dari a ke b. */
const sm = (a: number, b: number, x: number) => { const u = clamp((x - a) / (b - a)); return u * u * (3 - 2 * u); };
const rgb = (h: string) => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; };
const al = (h: string, a: number) => { const p = rgb(h); return `rgba(${p[0]},${p[1]},${p[2]},${clamp(a).toFixed(3)})`; };
const stops = (g: CanvasGradient, s: string) => { s.split(',').forEach((q) => { const [o, k, a] = q.trim().split(' '); g.addColorStop(+o, a ? al(k, +a) : k); }); return g; };
const lg = (c: C2, x0: number, y0: number, x1: number, y1: number, s: string) => stops(c.createLinearGradient(x0, y0, x1, y1), s);
/** Lukis laluan SVG. */
const P = (c: C2, d: string, f?: string | CanvasGradient | CanvasPattern | null, s?: string | CanvasGradient, w = 2) => { const p = new Path2D(d); if (f) { c.fillStyle = f; c.fill(p); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(p); } };
const E = (c: C2, x: number, y: number, rx: number, ry: number, f?: string | CanvasGradient | null, s?: string | CanvasGradient, w = 2, rot = 0) => { c.beginPath(); c.ellipse(x, y, Math.abs(rx), Math.abs(ry), rot, 0, TAU); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = w; c.stroke(); } };
const B = (c: C2, x: number, y: number, w: number, h: number, r: number, f?: string | CanvasGradient | CanvasPattern | null, s?: string, lw = 2) => { c.beginPath(); c.roundRect(x, y, w, h, r); if (f) { c.fillStyle = f; c.fill(); } if (s) { c.strokeStyle = s; c.lineWidth = lw; c.stroke(); } };
const at = (c: C2, x: number, y: number, rot: number, sx: number, sy: number, f: () => void) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); f(); c.restore(); };
const full = (c: C2, f: string | CanvasGradient | CanvasPattern) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
/** Tekstur bintik halus yang pegun. */
const grain = (() => { let o: HTMLCanvasElement | null = null; return (c: C2, a: number, s = 1) => { if (!o) { o = document.createElement('canvas'); o.width = o.height = 256; const g = o.getContext('2d')!, d = g.createImageData(256, 256), r = mulberry32(99); for (let i = 0; i < d.data.length; i += 4) { const v = r() > 0.5 ? 255 : 0; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = r() * 255; } g.putImageData(d, 0, 0); } c.save(); c.globalAlpha = a; const p = c.createPattern(o, 'repeat')!; c.scale(s, s); c.fillStyle = p; c.fillRect(0, 0, W / s, H / s); c.restore(); }; })();
const rx = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0], p[1] * k - p[2] * s, p[1] * s + p[2] * k]; };
const ry = (a: number) => (p: V3): V3 => { const s = Math.sin(a), k = Math.cos(a); return [p[0] * k + p[2] * s, p[1], -p[0] * s + p[2] * k]; };

/** dua roller cat berwajah melukis jalur pelangi; bergolek naik turun meninggalkan jalur */

export const C0926PaintRollerPals: React.FC = () => {
  const t = useT();
  const draw = (c: C2) => {
    const IN = '#4a2536', K1 = ['#ff7fa0', '#ffb23e', '#ffe08a', '#3fb8a8'], K2 = ['#3fb8a8', '#ffe08a', '#ffb23e', '#ff7fa0']; full(c, '#fff1d9'); for (let j = 0; j < 19; j++) { c.fillStyle = j % 2 ? '#fce8c8' : '#fff1d9'; c.fillRect(0, j * 60, W, 60); } const roll = (bx: number, KS: string[], p: number, s: number) => { const v = mod(t + p), n = 7, u = v * 1, yA = 1180, yB = 170; const pass = [[0, 0.22, yA, yB], [0.26, 0.48, yB, yA], [0.52, 0.74, yA, yB], [0.78, 1.0, yB, yA]] as [number, number, number, number][]; void n; const cover: number[] = [0, 0, 0, 0]; let X = bx, Y = yA, ks = 0, rot = 0; pass.forEach(([a, b, y0, y1], i) => { const e = sm(a, b, u); if (u >= a) { X = bx + s * 150 * (i < 2 ? 0 : 1); Y = lerp(y0, y1, e); ks = i < 2 ? 0 : 1; rot = e * (y1 < y0 ? -1 : 1) * 14; } cover[i] = e; }); const col = (cx: number, up: number, dn: number, id: number) => { const top = lerp(yA, yB, up), w = 150, kA = KS[id * 2], kB = KS[id * 2 + 1]; if (up > 0) { c.fillStyle = kA; c.fillRect(cx - w / 2, top, w, 1200 - top); for (let i = 0; i < 9; i++) { c.fillStyle = al('#ffffff', 0.12); c.fillRect(cx - w / 2 + i * 17, top, 4, 1200 - top); } } if (dn > 0) { const b = lerp(yB, 1200, dn); c.fillStyle = kB; c.fillRect(cx - w / 2, yB, w, b - yB); for (let i = 0; i < 9; i++) { c.fillStyle = al('#ffffff', 0.12); c.fillRect(cx - w / 2 + i * 17, yB, 4, b - yB); } } }; return {X, Y, ks, rot, cover, col, v}; };
    // jalur lama (kitaran sebelum) sentiasa penuh: warna akhir = warna mula
    const A = roll(330, K1, 0.1, 1), D = roll(1590, K2, 0.36, -1); const base = (bx: number, KS: string[], s: number) => { for (let q = 0; q < 2; q++) { const cx = bx + s * 150 * q; c.fillStyle = KS[q * 2 + 1]; c.fillRect(cx - 75, 170, 150, 1000); for (let i = 0; i < 9; i++) { c.fillStyle = al('#ffffff', 0.12); c.fillRect(cx - 75 + i * 17, 170, 4, 1000); } } }; base(330, K1, 1); base(1590, K2, -1); A.col(330, A.cover[0], A.cover[1], 0); A.col(480, A.cover[2], A.cover[3], 1); D.col(1590, D.cover[0], D.cover[1], 0); D.col(1440, D.cover[2], D.cover[3], 1); for (const bx of [330, 480, 1590, 1440]) { c.fillStyle = '#fff1d9'; for (let i = 0; i < 12; i++) c.fillRect(bx - 76 + i * 13, 166, 8, 5 + 9 * Math.abs(Math.sin(i * 3 + bx))); } [180, 630, 1290, 1740].forEach((x, i) => { c.fillStyle = ['#ffd9b0', '#ffc8d2', '#c8ece4', '#ffe9b8'][i]; c.fillRect(x - 75, 170, 150, 920); });
    c.fillStyle = '#c98a5c'; c.fillRect(0, 1010, W, 70); c.fillStyle = IN; c.fillRect(0, 1004, W, 8); c.fillStyle = '#e0a878'; c.fillRect(0, 1012, W, 10); const pot = (x: number, k: string, p: number) => at(c, x, 1000, 0, 1, 1, () => { B(c, -64, -110, 128, 120, 10, '#e9eef2', IN, 8); c.fillStyle = k; c.fillRect(-60, -80, 120, 54); E(c, 0, -110, 64, 15, k, IN, 8); P(c, 'M-60 -100C-60 -200 60 -200 60 -100', null, IN, 6); P(c, `M30 -104V${-50 + 12 * wave(t, 1, p)}Q38 ${-38 + 12 * wave(t, 1, p)} 46 ${-50 + 12 * wave(t, 1, p)}V-106Z`, k, IN, 5); }); pot(800, '#ff7fa0', 0); pot(960, '#ffb23e', 0.3); pot(1120, '#3fb8a8', 0.6);
    const dr = (R: typeof A, KS: string[], fl: number) => { const kk = R.v < 0.25 ? KS[0] : R.v < 0.5 ? KS[1] : R.v < 0.76 ? KS[2] : KS[3], w = 0.05 * wave(t, 6); at(c, R.X, R.Y, w * 0.5, 1.14, 1.14, () => { at(c, 12, 16, 0, 1, 1, () => { B(c, -78, -52, 156, 104, 26, '#4a253633'); }); P(c, `M${fl * 78} 0H${fl * 112}V84H0V136`, null, IN, 21); P(c, `M${fl * 78} 0H${fl * 112}V84H0V136`, null, '#dfe5ea', 9); B(c, -19, 130, 38, 150, 17, '#ff8a4a', IN, 8); B(c, -11, 146, 9, 104, 4, '#ffc49a'); B(c, -76, -50, 152, 100, 25, kk, IN, 9); c.save(); c.beginPath(); c.roundRect(-72, -46, 144, 92, 22); c.clip(); for (let i = 0; i < 9; i++) { const q = mod(i / 9 + R.rot * 0.18) * 2 - 1, y = Math.sin(q * 1.57) * 50; c.fillStyle = al('#ffffff', 0.3 * Math.cos(q * 1.57)); for (let j = 0; j < 9; j++) c.fillRect(-70 + j * 16 + (i % 2) * 8, y, 7, 5); } c.fillStyle = lg(c, 0, -50, 0, 50, '0 #ffffff 0.35,0.4 #ffffff 0,1 #4a2536 0.25'); c.fillRect(-76, -50, 152, 100); c.restore(); const bl = 1 - pulse(t, mod(0.3 + R.X / 2000), 0.013); for (const q of [-1, 1]) { E(c, q * 27, -6, 15, 18 * bl + 2, '#ffffff', IN, 5); E(c, q * 27 + 2, -4, 7, 9 * bl + 1, IN); E(c, q * 53, 16, 10, 7, '#ff6f8a88'); } P(c, 'M-14 20Q0 36 14 20Z', IN, IN, 4); }); }; dr(A, K1, -1); dr(D, K2, 1); for (let i = 0; i < 3; i++) { const x = 960 + (i - 1) * 190, y = 110 + 9 * wave(t, 2, i / 3); E(c, x, y, 34, 34, null, ['#ff7fa0', '#ffb23e', '#3fb8a8'][i], 13); } grain(c, 0.11);
  };
  return <AbsoluteFill><Cv draw={draw} /></AbsoluteFill>;
};
