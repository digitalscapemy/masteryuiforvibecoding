import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W} from '../lib';

type C = CanvasRenderingContext2D;
const mk = (f: (c: C) => void, w = W, h = H, s = 2) => { const k = document.createElement('canvas'); k.width = w * s; k.height = h * s; const c = k.getContext('2d', {willReadFrequently: true})!; c.scale(s, s); f(c); return k; };
const Cv: React.FC<{draw: (c: C, t: number) => void; bg?: (c: C) => void}> = ({draw, bg}) => {
  const t = useT(), ref = useRef<HTMLCanvasElement>(null), base = useMemo(() => (bg ? mk(bg) : null), [bg]);
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true, alpha: false})! as C;
    c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over';
    if (base) c.drawImage(base, 0, 0);
    c.setTransform(2, 0, 0, 2, 0, 0); c.lineCap = 'round'; c.lineJoin = 'round'; c.save(); draw(c, t); c.restore();
  });
  return <canvas ref={ref} width={W * 2} height={H * 2} style={{position: 'absolute', width: W, height: H}} />;
};
const full = (c: C, f: string | CanvasGradient) => { c.fillStyle = f; c.fillRect(0, 0, W, H); };
const sm = (a: number, b: number, x: number) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Lukisan piksel: f(p) melukis segi empat pada grid gw×gh. */
const px = (c: C, s: number) => (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * s, Math.round(y) * s, Math.round(w) * s, Math.round(h) * s); };

/** Seni piksel: katak melompat platform ke atas mengejar bintang, meter tenaga penuh. */
const GW = 384, GH = 216; const bg = (c: C) => full(c, '#2a1a5a');
const draw = (c: C, t0: number) => {
  const t = (Math.floor(t0 * 150 + 1e-6) + 0.5) / 150, p = px(c, 5), sky = ['#2a1a5a', '#3a2474', '#4f2f8f', '#6f3fa4', '#9a54b0', '#c8709f']; sky.forEach((h, i) => { p(0, i * 36, GW, 36, h); if (i) for (let x = i % 2; x < GW; x += 2) p(x, i * 36 - 1, 1, 1, h); }); const n = 8, q = t * n, o = fr(q), k0 = Math.floor(q), sc = sm(0.25, 0.85, o) * 44; const mod = (a: number, b: number) => ((a % b) + b) % b; for (let i = 0; i < 46; i++) { const y = mod((i * 71) % 216 + Math.floor(t * 216), 216), b = (i + Math.floor(t * 20)) % 5; p((i * 97) % GW, y, 1, 1, b ? '#fff0ff' : '#ffd24a'); if (!b) { p(((i * 97) % GW) - 1, y, 3, 1, '#ffe9a0'); p((i * 97) % GW, y - 1, 1, 3, '#ffe9a0'); } } for (let i = 0; i < 4; i++) { const x = mod((i * 113) + Math.floor(t * GW), GW + 80) - 60, y = mod(30 + i * 62 + Math.floor(t * 216), 250) - 20; for (const [a, b, w] of [[8, 0, 20], [2, 3, 34], [-3, 6, 46]]) p(x + a, y + b, w, 4, i % 2 ? '#8a62c4' : '#a87ad4'); }
  const PXX = [150, 220, 270, 200, 120, 190, 250, 180], X = (i: number) => PXX[mod(i, 8)], Y = (i: number) => 150 - i * 44 + sc, pf0 = (i: number) => { const x = Math.round(X(i + k0)) - 24, y = Math.round(Y(i)); if (y > GH || y < -24) return; p(x, y, 48, 3, '#a8f05a'); p(x, y + 3, 48, 2, '#5fc43f'); for (let k = 0; k < 6; k++) p(x + 2 + k * 8, y + 5, 4, 2, '#5fc43f'); p(x + 2, y + 5, 44, 5, '#8a5a3a'); p(x + 5, y + 10, 38, 3, '#6a4030'); p(x + 12, y + 13, 24, 2, '#4a2a2a'); p(x + 8, y + 7, 4, 2, '#b57a50'); p(x + 30, y + 8, 5, 2, '#b57a50'); if (mod(i + k0, 2)) { p(x + 38, y - 5, 1, 5, '#5fc43f'); p(x + 36, y - 8, 5, 3, '#ff7ab0'); p(x + 38, y - 7, 1, 1, '#ffe04a'); } }; for (let i = -2; i < 5; i++) { pf0(i); if (i > 0) { const x = Math.round(X(i + k0)), y = Math.round(Y(i)) - 22 + Math.round(1.5 * Math.sin(TAU * (t * 10 + i * 0.3))), w = [7, 5, 2, 5][mod(Math.floor(t * 40) + i, 4)]; p(x - 1, y - 7, 2, 3, '#ffe04a'); p(x - w, y - 4, w * 2, 4, '#ffe04a'); p(x - Math.round(w * 0.7), y, Math.round(w * 1.4), 3, '#ffc42a'); if (w > 3) { p(x - w + 1, y + 3, 3, 2, '#f09a1a'); p(x + w - 4, y + 3, 3, 2, '#f09a1a'); } p(x - 1, y - 4, 1, 3, '#fffbe0'); } }
  const j = Math.max(0, Math.min(1, (o - 0.2) / 0.6)), fx = Math.round(X(k0) + (X(k0 + 1) - X(k0)) * j), fy = Math.round(150 + sc - 44 * j - 46 * Math.sin(Math.PI * j) * (j > 0 && j < 1 ? 1 : 0)), d = X(k0 + 1) > X(k0) ? 1 : -1, air = j > 0 && j < 1, sq = !air && (o < 0.2 && o > 0.08 || o > 0.8 && o < 0.88) ? 2 : 0, G = '#5fe06a', G2 = '#2f9f4a', B = '#d8ffb0'; const F = (x: number, y: number, w: number, h: number, f: string) => p(d > 0 ? fx + x : fx - x - w, fy + y, w, h, f); if (air) { F(-13, -4, 5, 3, G2); F(-17, -1, 5, 2, G2); F(6, -3, 4, 5, G2); F(8, 1, 4, 2, G2); } else { F(-11, -5, 6, 5, G2); F(-13, -2, 9, 2, G2); F(3, -4, 4, 4, G2); F(3, -2, 8, 2, G2); } F(-9, -13 + sq, 17, 11 - sq, G); F(-7, -15 + sq, 15, 3, G); F(-2, -8 + sq, 10, 6 - sq, B); F(2, -19 + sq, 7, 6, G); F(-4, -18 + sq, 5, 5, G); F(4, -18 + sq, 4, 4, '#ffffff'); F(6, -17 + sq, 2, 2, '#1a1030'); F(-3, -17 + sq, 3, 3, '#ffffff'); F(-1, -16 + sq, 1, 2, '#1a1030'); F(2, -10 + sq, 7, 1, '#1a6a3a'); F(7, -11 + sq, 1, 1, '#ff8aa0'); F(-6, -12 + sq, 2, 2, G2); F(-4, -9 + sq, 2, 2, G2); if (o > 0.8) for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU, r = 6 + (o - 0.8) * 90; p(Math.round(fx + Math.cos(a) * r), Math.round(fy - 20 + Math.sin(a) * r), 2, 2, '#ffe04a'); }
  p(330, 40, 20, 136, '#1a1030'); p(332, 42, 16, 132, '#4a3480'); const lv = Math.min(8, k0 + (o > 0.8 ? 1 : 0)); for (let i = 0; i < 8; i++) { const on = i < lv; p(334, 158 - i * 16, 12, 13, on ? ['#ff6a5a', '#ff8a4a', '#ffb03a', '#ffd83a', '#d8f04a', '#a8f05a', '#6ae88a', '#4ae0e0'][i] : '#2f2158'); if (on) p(335, 159 - i * 16, 10, 3, '#ffffff'); } p(339, 24, 2, 3, '#ffe04a'); p(333, 27, 14, 4, '#ffe04a'); p(335, 31, 10, 3, '#ffc42a'); p(334, 34, 3, 2, '#f09a1a'); p(343, 34, 3, 2, '#f09a1a');
};
export const C0578PixelFrogClimb: React.FC = () => <Cv draw={draw} bg={bg} />;
