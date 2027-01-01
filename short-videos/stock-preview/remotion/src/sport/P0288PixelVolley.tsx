import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const G8 = 15, px = (x: number, y: number, w: number, h: number) => `M${x * G8} ${y * G8}h${w * G8}v${h * G8}h${-w * G8}z`;
export const P0288PixelVolley = () => {
  const t = Math.floor(useT() * 120) / 120, f = Math.round(t * 120), [s, u, d] = rally(t, 6), bx = Math.round(64 + s * 37), by = Math.round(50 - flight(u, 2.4, 5) * 3.3), pw = (g: number) => Math.round(18 * (d === -g ? cl(0.15 - u) * 6 : u));
  const pdl = (g: number, c: string, c2: string) => { const ph = d === -g ? u : u - 1, sw = Math.abs(ph) < 0.1 ? 1 : 0, x = 64 + g * 43 - g * sw * 3, y = 36 - (ph < -0.4 && ph > -0.8 ? 1 : 0) + (f % 20 < 10 ? 0 : 1); return <g key={g}><path d={px(x - 3, y - 7, 7, 1) + px(x - 4, y - 6, 9, 9) + px(x - 3, y + 3, 7, 1)} fill="#0a0620" /><path d={px(x - 3, y - 6, 7, 9)} fill={c} /><path d={px(x - 2, y - 5, 2, 2)} fill="#ffffff" /><path d={px(x - 3, y, 7, 1) + px(x - 3, y + 2, 7, 1)} fill={c2} /><path d={px(x - 1, y + 4, 3, 7)} fill="#f2e6ff" /><path d={px(x - 1, y + 5, 3, 1) + px(x - 1, y + 7, 3, 1) + px(x - 1, y + 9, 3, 1)} fill="#6b5a9a" /></g>; };
  return <S bg="#0d0b2b"><path d={px(0, 0, 128, 72)} fill="#0d0b2b" /><path d={px(0, 12, 128, 10)} fill="#14123c" /><path d={px(0, 22, 128, 12)} fill="#1d1a52" /><path d={arr(46, (i: number) => (f + i * 7) % 40 < 32 ? px((i * 37) % 128, (i * 13) % 30, 1, 1) : '').join('')} fill="#cfd0ff" /><path d={px(98, 6, 8, 1) + px(96, 7, 12, 1) + px(95, 8, 14, 7) + px(96, 15, 12, 1) + px(98, 16, 8, 1)} fill="#fff3c0" /><path d={px(98, 9, 3, 2) + px(103, 12, 2, 2)} fill="#e0cf90" />
    <path d={arr(16, (i: number) => { const h = 5 + ((i * 7) % 9); return px(i * 8, 34 - h, 7, h); }).join('')} fill="#2b2570" /><path d={arr(48, (i: number) => { const b = i % 16, h = 5 + ((b * 7) % 9), k = Math.floor(i / 16); return k * 3 + 2 < h && (i * 5 + Math.floor(f / 15)) % 7 > 1 ? px(b * 8 + 1 + (i % 2) * 3, 36 - h + k * 3, 1, 1) : ''; }).join('')} fill="#ffd34d" />
    <path d={px(0, 34, 128, 15)} fill="#16345a" /><path d={arr(32, (i: number) => px(i * 4, 36, 1, 13)).join('') + px(0, 36, 128, 1) + px(0, 42, 128, 1)} fill="#234a7a" /><path d={px(0, 49, 128, 23)} fill="#137a5e" /><path d={px(10, 52, 108, 1) + px(4, 62, 120, 1) + px(8, 55, 1, 1) + px(9, 53, 1, 2) + px(7, 56, 1, 2) + px(6, 58, 1, 2) + px(5, 60, 1, 2) + px(118, 53, 1, 2) + px(119, 55, 1, 1) + px(120, 56, 1, 2) + px(121, 58, 1, 2) + px(122, 60, 1, 2) + px(44, 53, 1, 9) + px(83, 53, 1, 9) + px(7, 57, 37, 1) + px(84, 57, 37, 1)} fill="#ffffff" /><path d={px(45, 53, 38, 9)} fill="#0f6450" /><path d={px(0, 66, 128, 6)} fill="#0e5a46" /><path d={arr(22, (i: number) => px(i * 6 + (i % 2) * 2, 68, 2, 1)).join('')} fill="#1a8f6e" />
    <path d={px(63, 41, 2, 20)} fill="#0a0620" /><path d={px(62, 40, 4, 2)} fill="#ffffff" />{pdl(-1, '#ff4fa0', '#ffb0d4')}{pdl(1, '#b8f53a', '#eaffb0')}
    {[-1, 1].map((g) => { const x = g < 0 ? 6 : 102; return <g key={g}><path d={px(x - 1, 3, 22, 5)} fill="#ffffff" /><path d={px(x, 4, 20, 3)} fill="#0a0620" /><path d={arr(Math.max(0, pw(g)), (i: number) => px(g < 0 ? x + 1 + i : x + 18 - i, 4, 1, 3)).join('')} fill={pw(g) > 13 ? '#ff6a3c' : pw(g) > 7 ? '#ffd34d' : '#5fe07a'} /></g>; })}
    <path d={px(bx - 1, 56, 4, 1)} fill="#0a3a2c" />{[2, 4, 6].map((k) => { const [a, b] = rally(t - k / 240, 6); return <path key={k} d={px(Math.round(64 + a * 37), Math.round(50 - flight(b, 2.4, 5) * 3.3), 2, 2)} fill="#fff6a0" opacity={0.5 - k * 0.06} />; })}<path d={px(bx - 1, by - 2, 3, 1) + px(bx - 2, by - 1, 5, 3) + px(bx - 1, by + 2, 3, 1)} fill="#ffe83a" /><path d={px(bx - 1, by - 1, 1, 1) + px(bx + 1, by, 1, 1) + px(bx - 1, by + 1, 1, 1)} fill="#a88a10" />
    {u < 0.12 && arr(8, (i: number) => { const r = 3 + Math.round(u * 60), a = (i / 8) * TAU; return <path key={i} d={px(Math.round(64 - d * 37 + Math.cos(a) * r), Math.round(42 + Math.sin(a) * r), 1, 1)} fill={i % 2 ? '#ffffff' : '#ffd34d'} />; })}</S>;
};
