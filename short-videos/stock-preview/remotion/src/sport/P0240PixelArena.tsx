import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, useT, W} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const fr = (x: number) => ((x % 1) + 1) % 1;
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
/** Tinggi bola satu pukulan: u 0..1 dari paddle ke paddle, melantun pada ub. */
const flight = (u: number, h0 = 2.6, hm = 3, ub = 0.74, hb = 1) => { if (u < ub) { const q = u / ub; return h0 * (1 - q) + 4 * hm * q * (1 - q); } const q = (u - ub) / (1 - ub); return h0 * q + 4 * hb * q * (1 - q); };
/** Rali: n pukulan (genap) setiap loop. Pulang [s -1..1, u, arah]. */
const rally = (t: number, n = 4) => { const q = fr(t) * n, i = Math.floor(q) % 2, u = q % 1; return [i ? 1 - 2 * u : -1 + 2 * u, u, i ? -1 : 1]; };

const g8 = 12, px = (x: number, y: number, w: number, h: number) => `M${x * g8} ${y * g8}h${w * g8}v${h * g8}h${-w * g8}z`;
const disc = (x: number, y: number, r: number) => { let d = ''; for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt((r + 0.4) ** 2 - j * j)); d += px(x - w, y + j, 2 * w + 1, 1); } return d; };
export const P0240PixelArena = () => {
  const t = useT(), q = Math.floor(t * 120) / 120, [s, u] = rally(q, 4), bx = Math.round(80 + s * 46), by = Math.round(69 - flight(u, 2.6, 6) * 4.2), fr4 = Math.floor(q * 48);
  return <S bg="#1a1038"><path d={px(0, 0, 160, 90)} fill="#1a1038" />{['#24154c', '#2f1b62', '#3c2379'].map((c, i) => <path key={i} d={px(0, 10 + i * 9, 160, 9) + arr(40, (k: number) => px(k * 4 + (i % 2) * 2, 9 + i * 9, 2, 1)).join('')} fill={c} />)}
    {arr(6, (i: number) => { const x = 10 + i * 27, on = (fr4 + i * 2) % 12 < 9; return <g key={i}><path d={px(x, 2, 8, 3) + px(x + 3, 0, 2, 2)} fill="#564a8f" /><path d={px(x + 1, 5, 6, 1)} fill={on ? '#fff7b0' : '#8d7fd1'} />{on && arr(7, (k: number) => <path key={k} d={px(x + 1 - k, 6 + k * 5, 6 + k * 2, 5)} fill={i % 2 ? '#39e6ff' : '#ff5ad1'} opacity={0.2 - k * 0.025} />)}</g>; })}
    {arr(4, (r: number) => arr(40, (k: number) => { const jump = (fr4 + k * 3 + r * 5) % 16 < 3 ? 1 : 0, c = ['#ff5ad1', '#39e6ff', '#b6ff3c', '#ffc23c', '#8d7fd1'][(k * 7 + r * 3) % 5]; return <path key={`${r}${k}`} d={px(k * 4 + (r % 2) * 2, 36 + r * 5 - jump, 3, 3) + px(k * 4 + (r % 2) * 2 + 1, 35 + r * 5 - jump, 1, 1)} fill={mix(c, '#1a1038', 0.45 - r * 0.1)} />; }))}
    <path d={px(0, 56, 160, 6)} fill="#4b2f9a" /><path d={arr(20, (k: number) => px(((k * 8 + Math.floor(q * 120) * 1) % 160), 58, 4, 2)).join('')} fill="#39e6ff" /><path d={px(0, 56, 160, 1) + px(0, 61, 160, 1)} fill="#8d7fd1" />
    <path d={px(0, 62, 160, 28)} fill="#132e5c" /><path d={px(0, 62, 160, 2)} fill="#0e2246" /><path d={px(20, 68, 120, 1) + px(18, 69, 124, 1) + px(16, 70, 128, 1) + px(14, 71, 132, 1) + px(12, 72, 136, 1) + px(10, 73, 140, 1) + px(8, 74, 144, 1) + px(6, 75, 148, 1) + px(4, 76, 152, 1)} fill="#1f9f8f" /><path d={px(60, 69, 40, 7)} fill="#157a72" /><path d={px(20, 68, 120, 1) + px(4, 77, 152, 1) + px(60, 69, 1, 8) + px(99, 69, 1, 8) + px(12, 72, 48, 1) + px(100, 72, 48, 1)} fill="#ffffff" /><path d={px(0, 78, 160, 12)} fill="#0e2246" /><path d={arr(27, (k: number) => px(k * 6 + 1, 80 + (k % 2) * 4, 3, 1)).join('')} fill="#1b3a70" />
    <path d={px(79, 60, 2, 17)} fill="#0c0820" /><path d={px(78, 59, 4, 2)} fill="#ffffff" />
    {[-1, 1].map((g) => { const near = pulse(s * g, 1, 0.3), x = 80 + g * 55 - Math.round(near * 5) * g, y = 58 - Math.round(near * 2); return <g key={g}><path d={px(x - 3, y - 6, 7, 1) + px(x - 4, y - 5, 9, 7) + px(x - 3, y + 2, 7, 1)} fill={g < 0 ? '#ff5ad1' : '#b6ff3c'} /><path d={px(x - 3, y - 4, 2, 3)} fill="#ffffff" /><path d={px(x - 1, y + 3, 3, 5)} fill="#f6f0ff" /><path d={px(x - 1, y + 4, 3, 1) + px(x - 1, y + 6, 3, 1)} fill="#564a8f" /></g>; })}
    <path d={px(bx - 2, 75, 5, 1)} fill="#0e2246" opacity={0.6} /><path d={disc(bx, by, 3)} fill="#fff04d" /><path d={px(bx - 1, by - 2, 1, 1) + px(bx + 1, by - 1, 1, 1) + px(bx - 2, by, 1, 1) + px(bx, by + 1, 1, 1) + px(bx + 2, by + 1, 1, 1)} fill="#a8860f" /><path d={px(bx - 1, by - 3, 2, 1)} fill="#ffffff" />
    {[1, 2, 3, 4].map((k) => { const [s2, u2] = rally(q - k * 0.008, 4); return <path key={k} d={px(Math.round(80 + s2 * 46), Math.round(69 - flight(u2, 2.6, 6) * 4.2), 1, 1)} fill="#fff7b0" opacity={0.8 - k * 0.17} />; })}</S>;
};
