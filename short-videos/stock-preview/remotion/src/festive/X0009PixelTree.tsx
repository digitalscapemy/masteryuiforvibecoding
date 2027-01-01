import React, {useLayoutEffect, useRef} from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W} from '../lib';

const mod = (a: number, b = 1) => ((a % b) + b) % b;
const cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const mix = (a: string, b: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - k) + parseInt(b.slice(i, i + 2), 16) * k).toString(16).padStart(2, '0')).join('');
const rg = <T,>(s: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(s); return Array.from({length: n}, (_, i) => f(r, i)); };
const Cv: React.FC<{t: number; draw: (c: CanvasRenderingContext2D, t: number) => void}> = ({t, draw}) => {
  const ref = useRef<HTMLCanvasElement>(null), d = typeof window === 'undefined' ? 1 : window.devicePixelRatio || 1;
  useLayoutEffect(() => {
    const c = ref.current!.getContext('2d', {willReadFrequently: true})!;
    c.setTransform(d, 0, 0, d, 0, 0); c.clearRect(0, 0, W, H); draw(c, t);
  });
  return <canvas ref={ref} width={W * d} height={H * d} style={{position: 'absolute', left: 0, top: 0, width: W, height: H}} />;
};

const Q = 8, GW = W / Q, GH = H / Q, TX = 78;
const SKY = [['#14123f', '#2a2268', '#4a3a92'], ['#f29a7a', '#f7c08a', '#fbe3a8'], ['#6cc3ee', '#98dbf4', '#cdf1f6'], ['#6a3f8f', '#d3607c', '#f6a56a']];
const sky = (t: number, i: number) => { const p = mod(t) * 4, k = Math.floor(p), f = ss(0.35, 1, p - k); return mix(SKY[k][i], SKY[(k + 1) % 4][i], Math.round(f * 6) / 6); };
const ROWS = (() => { const o: number[] = []; for (let k = 0; k < 4; k++) for (let y = 0; y < 17 - (k ? 0 : 3); y++) o.push(2 + k * 5 + Math.floor(y * (0.85 + k * 0.1))); return o; })();
const draw = (c: CanvasRenderingContext2D, t0: number) => {
  const t = Math.floor(t0 * 120 + 1e-6) / 120, px = (x: number, y: number, w: number, h: number, f: string) => { c.fillStyle = f; c.fillRect(Math.round(x) * Q, Math.round(y) * Q, Math.round(w) * Q, Math.round(h) * Q); };
  const nt = ss(0.16, 0.3, mod(t + 0.25) < 0.5 ? 0.5 - Math.abs(mod(t + 0.25) - 0.25) : 0);
  for (let y = 0; y < GH; y++) { const u = (y / 100) * 2 + ((y % 4) < 2 ? 0 : 0.14), k = Math.min(1, Math.floor(u)); px(0, y, GW, 1, mix(sky(t, k), sky(t, k + 1), cl(Math.round((u - k) * 5) / 5))); }
  rg(3, 60, (r) => { const x = r() * GW, y = r() * 70, a = r(); if (nt > 0.3 && Math.sin(TAU * (3 * t + a)) > -0.5) px(x, y, 1, 1, a > 0.7 ? '#ffe9a8' : '#cfd2ff'); return 0; });
  const sa = TAU * (t + 0.5), sx = 160 + Math.sin(sa) * -95, sy = 84 - Math.cos(sa) * 62, mx = 160 + Math.sin(sa) * 95, my = 84 + Math.cos(sa) * 62;
  const disc = (X: number, Y: number, R: number, f: string) => { for (let y = -R; y <= R; y++) { const w = Math.floor(Math.sqrt(R * R - y * y + R * 0.6)); px(X - w, Y + y, w * 2 + 1, 1, f); } };
  disc(sx, sy, 10, '#ffe27a'); disc(mx, my, 8, '#f3f0ff'); px(mx - 3, my - 2, 3, 2, '#cfcdf0'); px(mx + 2, my + 3, 2, 2, '#cfcdf0');
  for (let i = 0; i < 3; i++) { const x = mod(i * 90 + t * (GW + 50), GW + 50) - 45, y = 18 + i * 13; const cc = mix('#ffffff', '#3b3680', nt * 0.75); px(x, y, 34, 4, cc); px(x + 6, y - 3, 20, 3, cc); px(x + 11, y - 5, 9, 2, cc); }
  const sh = (a: string) => mix(a, '#211a5c', nt * 0.62);
  for (let x = 0; x < GW; x++) { const h = 92 - Math.abs(((x + 20) % 76) - 38) * 0.75; px(x, h, 1, 60, sh('#8fb6d8')); if (h < 78) px(x, h, 1, 4 + (x % 3), sh('#eaf6ff')); }
  for (let x = 0; x < GW; x++) { const h = 112 - 14 * Math.exp(-(((x - TX) / 60) ** 2)) + 3 * Math.sin(x / 19); px(x, h, 1, 50, sh('#f4fbff')); px(x, h + 9 + (x % 2), 1, 2, sh('#cfe4f5')); if (x % 7 < 3) px(x, h + 18, 1, 1, sh('#b4d1ea')); }
  px(TX - 3, 90, 7, 11, sh('#7a4a2c')); px(TX + 2, 90, 2, 11, sh('#552f1c'));
  ROWS.forEach((w, y) => { const Y = 25 + y; px(TX - w, Y, w * 2 + 1, 1, sh('#2c9a58')); px(TX - w, Y, Math.max(1, w * 0.45), 1, sh('#55c46c')); px(TX + w * 0.45, Y, w * 0.55 + 1, 1, sh('#1b6b48')); if ((y + 3) % 17 > 12) px(TX - w, Y, w * 2 + 1, 1, sh((y % 2) ? '#1b6b48' : '#23804f')); if ((y * 7) % 5 < 2) px(TX - w * 0.6 + ((y * 13) % Math.max(2, w)), Y, 3, 1, sh('#1b6b48')); });
  [14, 31, 48, 64].forEach((y, k) => { const w = ROWS[y - 2] ?? 10; for (let i = -w; i <= w; i += 4) px(TX + i, 25 + y - Math.round(4 * (1 - (i / w) ** 2)) * -1 - 4, 2, 1, sh('#ffffff')); void k; });
  const LC = ['#ff5a5a', '#ffe15a', '#5ad1ff', '#ff8ae0'];
  let n = 0; for (let y = 6; y < ROWS.length; y += 5) { const w = ROWS[y]; for (let x = -w + 2; x < w - 1; x += 6) { const on = mod(n - Math.floor(t * 60), 4); const f = LC[n % 4]; px(TX + x + (y % 2) * 2, 25 + y, 2, 2, on === 0 ? '#ffffff' : on < 3 ? f : mix(f, '#123a3a', 0.55)); n++; } }
  const s2 = Math.floor(t * 20) % 2; px(TX - 1, 17, 3, 9, '#ffe15a'); px(TX - 4, 20, 9, 3, '#ffe15a'); px(TX, 15 - s2, 1, 2, '#fff6c0'); px(TX - 6 - s2, 21, 2, 1, '#fff6c0'); px(TX + 5 + s2, 21, 2, 1, '#fff6c0'); px(TX - 3, 25, 2, 2, '#ffb93a'); px(TX + 2, 25, 2, 2, '#ffb93a');
  [[-26, 9, 8, '#e8485a', '#ffe15a'], [-15, 7, 6, '#4a7be0', '#ffffff'], [14, 10, 9, '#f2a33a', '#d4405a'], [27, 7, 6, '#7a4ad0', '#ffe15a']].forEach(([x, w, h, a, b]) => { const X = TX + +x, Y = 103 - +h + Math.abs(+x) * 0.12; px(X, Y, +w, +h, sh(a as string)); px(X + Math.floor(+w / 2) - 1, Y, 2, +h, sh(b as string)); px(X, Y + 2, +w, 1, sh(b as string)); px(X + Math.floor(+w / 2) - 2, Y - 2, 4, 2, sh(b as string)); });
  rg(8, 120, (r, i) => { const k = i % 3 ? 1 : 2; px(mod(r() * GW + Math.sin(TAU * (t + r())) * 4, GW), mod(r() + k * t) * (GH + 4) - 2, i % 5 ? 1 : 2, i % 5 ? 1 : 2, i % 4 ? '#ffffff' : '#dff1ff'); return 0; });
};
export const X0009PixelTree: React.FC = () => {
  const t = useT();

  return <AbsoluteFill style={{background: '#14123f'}}><Cv t={t} draw={draw} /></AbsoluteFill>;
};
