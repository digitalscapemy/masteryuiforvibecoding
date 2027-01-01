import React, {useLayoutEffect, useMemo, useRef} from 'react';
import {H, TAU, useT, W, wave} from '../lib';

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
type Stop = string | [number, string];
const st = (g: CanvasGradient, s: Stop[]) => { s.forEach((q, i) => (typeof q === 'string' ? g.addColorStop(s.length > 1 ? i / (s.length - 1) : 0, q) : g.addColorStop(q[0], q[1]))); return g; };
const fr = (x: number) => ((x % 1) + 1) % 1;
/** Lukisan piksel: f(p) melukis segi empat pada grid gw×gh. */
const px = (c: C, s: number) => (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * s, Math.round(y) * s, Math.round(w) * s, Math.round(h) * s); };

/** Pixel art: dua robot berveil dan bertali leher menari berputar di dewan kecil dengan hati piksel. */
const draw = (c: C, t: number) => {
  const s = 8, p = px(c, s), f8 = Math.floor(t * 32), b = f8 % 4; p(0, 0, 240, 135, '#2a1f4a'); for (let y = 0; y < 12; y++) for (let x = 0; x < 20; x++) if ((x + y) % 2) p(x * 12, y * 8, 12, 8, '#30245a'); for (let k = 0; k < 5; k++) { const x = 24 + k * 48; p(x - 7, 20, 14, 70, '#3c2f6a'); p(x - 5, 22, 10, 66, '#4a3c80'); p(x - 9, 16, 18, 4, '#6a58a8'); p(x - 9, 88, 18, 4, '#6a58a8'); } for (let x = 0; x < 30; x++) { p(x * 8, 0, 8, 6, x % 2 ? '#ff6fa0' : '#fff0f4'); p(x * 8 + 2, 6, 4, 2, x % 2 ? '#ff6fa0' : '#fff0f4'); } for (let i = 0; i < 40; i++) { const x = i * 6 + 2, y = 11 + Math.round(3 * Math.sin(i * 0.9)); p(x, y, 2, 2, (i + f8) % 4 < 2 ? '#ffe27a' : '#8a6aa8'); }
  // lantai tarian
  for (let y = 0; y < 5; y++) for (let x = -2; x < 14; x++) { const k = (x * 2 + y * 3 + Math.floor(f8 / 4) * 1 + 100) % 4, w = 18 + y * 2, X = 120 + (x - 6) * w - y * 0; p(X, 94 + y * 8 + (y > 2 ? y - 2 : 0), w, 10, [['#8a5ae0', '#6f45c4'], ['#e05a9a', '#c4457f'], ['#4aa8d8', '#3a8cba'], ['#4fc49a', '#3fa682']][k][y % 2]); p(X, 94 + y * 8 + (y > 2 ? y - 2 : 0), w, 1, '#ffffff'); }
  // bola disko
  p(119, 6, 2, 14, '#8a8fa8'); for (let y = 0; y < 14; y++) { const w = [6, 10, 12, 14, 16, 16, 16, 16, 16, 16, 14, 12, 10, 6][y]; for (let x = 0; x < w; x += 2) p(120 - w / 2 + x, 20 + y, 2, 1, (x / 2 + Math.floor(y / 2) + f8) % 3 === 0 ? '#ffffff' : (x / 2 + Math.floor(y / 2)) % 2 ? '#a8b0d0' : '#7a82a8'); } for (let i = 0; i < 14; i++) { const a = (i / 14 + t / 7) * TAU, R = 62 + (i % 3) * 22; p(120 + Math.cos(a) * R * 1.5, 52 + Math.sin(a) * R * 0.5, 4, 3, ['#ffd0e6', '#c9f0ff', '#fff3b0'][i % 3]); }
  // belon
  for (const [x, y, h, h2, k] of [[16, 46, '#ff6fa0', '#ffb3cc', 0], [30, 36, '#ffd84a', '#fff0a8', 1], [212, 44, '#5fc8f0', '#c0ecff', 2], [226, 56, '#ff6fa0', '#ffb3cc', 3]] as [number, number, string, string, number][]) { const d = Math.round(2 * wave(t, 2, k * 0.25)); p(x - 4, y + d, 9, 11, h); p(x - 3, y - 1 + d, 7, 13, h); p(x - 2, y + 2 + d, 2, 3, h2); for (let i = 0; i < 9; i++) p(x + (i % 4 < 2 ? 0 : 1), y + 13 + d + i * 3, 1, 3, '#ffffff'); }
  // robot menari: bertukar sisi
  const st = Math.floor(t * 16) % 2, a = TAU * t * 2, dx = Math.round(20 * Math.cos(a)), fr1 = Math.sin(a) > 0, rob = (X: number, Y: number, g: number, fl: number) => { const j = (st ^ g) ? -2 : 0, m = g ? ['#f4f0fa', '#cfc6e4', '#a89cc8'] : ['#5f9ad8', '#4078b8', '#2f5a94'], q = (x: number, y: number, w: number, h: number, h2: string) => p(X + (fl > 0 ? x : -x - w), Y + y + j, w, h, h2); p(X - 12, Y + 1, 24, 2, '#1a1238'); p(X - 8, Y - 6 + (st ? 0 : -2), 5, 7 + (st ? 0 : 1), m[2]); p(X + 3, Y - 6 + (st ? -2 : 0), 5, 7, m[2]); p(X - 9, Y - 1 + (st ? 0 : -2), 7, 3, m[1]); p(X + 2, Y - 1 + (st ? -2 : 0), 7, 3, m[1]); if (g) { for (let i = 0; i < 9; i++) q(-9 - Math.floor(i / 2), -22 + i * 2, 18 + Math.floor(i / 2) * 2, 2, i % 2 ? '#ffffff' : '#f0e6fa'); q(-13, -5, 26, 2, '#ffc4dc'); } else { q(-10, -24, 20, 18, m[0]); q(-10, -24, 20, 2, '#8fc0f0'); q(-10, -8, 20, 2, m[1]); q(-4, -16, 8, 6, '#26315a'); q(-3, -15, 2, 2, '#7fff9a'); q(1, -15, 2, 2, f8 % 3 ? '#ff6f6f' : '#ffe27a'); } q(-3, -27, 6, 3, '#8a8fa8'); q(-12, -46, 24, 19, m[0]); q(-12, -46, 24, 2, '#ffffff'); q(-12, -29, 24, 2, m[1]); q(-14, -41, 2, 8, m[2]); q(12, -41, 2, 8, m[2]); q(-9, -42, 18, 11, '#1c1838'); const bl = f8 % 16 === 5; q(-5, -39 + (bl ? 2 : 0), 4, bl ? 1 : 5, '#7ff0ff'); q(3, -39 + (bl ? 2 : 0), 4, bl ? 1 : 5, '#7ff0ff'); q(-2, -33, 6, 1, '#ff8fb5'); q(-1, -50, 2, 4, '#8a8fa8'); q(-2, -53, 4, 3, f8 % 4 < 2 ? '#ff4f7a' : '#ffb3c8'); if (g) { q(-13, -49, 26, 3, '#ffffff'); for (let i = 0; i < 13; i++) q(-15 - Math.floor(i / 4) - (st ? 1 : 0), -47 + i * 3, 4 + Math.floor(i / 5), 3, i % 2 ? '#ffffff' : '#eadff6'); for (let i = 0; i < 4; i++) q(-9 + i * 6, -51, 3, 3, i % 2 ? '#ff8fb5' : '#ffd84a'); } else { q(-5, -26, 4, 4, '#ff4f6a'); q(1, -26, 4, 4, '#ff4f6a'); q(-1, -25, 2, 2, '#b82a48'); } q(10, -22 - (st ? 3 : 0), 9, 4, m[1]); q(18, -23 - (st ? 3 : 0), 4, 5, m[2]); };
  const A = () => rob(120 - dx - 3, 117, 0, Math.cos(a) > 0 ? 1 : -1), B = () => rob(120 + dx + 3, 117, 1, Math.cos(a) > 0 ? -1 : 1); if (fr1) { A(); B(); } else { B(); A(); }
  const ht0 = (x: number, y: number, h: string, k: number) => { const M = [[1, 0, 2, 1], [4, 0, 2, 1], [0, 1, 7, 2], [1, 3, 5, 1], [2, 4, 3, 1], [3, 5, 1, 1]]; M.forEach((q) => p(x + q[0] * k, y + q[1] * k, q[2] * k, q[3] * k, h)); p(x + k, y + k, k, k, '#ffffff'); }; for (let i = 0; i < 7; i++) { const u = fr(t * 2 + i / 7); if (u < 0.92) ht0(108 + Math.round(Math.sin(i * 2.4) * 40 + 5 * Math.sin(u * 9 + i)), 62 - Math.round(56 * u), i % 2 ? '#ff4f7a' : '#ff9fc0', 1 + (i % 2)); } for (let i = 0; i < 26; i++) { const u = fr(t * (1 + (i % 2)) + i * 0.618); p(((i * 37) % 236) + 3 * Math.sin(u * 8 + i), 8 + 126 * u, 2, 2, ['#ffe27a', '#7ff0ff', '#ff9fc0', '#ffffff'][i % 4]); }
};
export const C0496RobotNewlyweds: React.FC = () => <Cv draw={draw} />;
