import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const S = ({bg = '#000', children}: A) => <AbsoluteFill style={{background: bg}}><svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>{children}</svg></AbsoluteFill>;
const speckD = (seed: number, n: number, r0 = 0.6, r1 = 2, b = [0, 0, W, H]) => { const r = mulberry32(seed); return arr(n, () => { const x = b[0] + r() * b[2], y = b[1] + r() * b[3], s = r0 + r() * (r1 - r0); return `M${x.toFixed(1)} ${y.toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`; }).join(''); };
const ell = (x: number, y: number, a: number, b: number, r = 0) => { const c = Math.cos(r) * a, s = Math.sin(r) * a, d = (r * 180) / Math.PI; return `M${(x - c).toFixed(1)} ${(y - s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x + c).toFixed(1)} ${(y + s).toFixed(1)}A${a.toFixed(1)} ${b.toFixed(1)} ${d.toFixed(0)} 1 1 ${(x - c).toFixed(1)} ${(y - s).toFixed(1)}Z`; };
/** Lubang bola pickleball (n = 40 luar, 26 dalam dewan) pada sfera yang diputar a (menegak) dan b (mendatar). */
const holesD = (x: number, y: number, r: number, a = 0, b = 0, n = 40, hr = 0.115) => arr(n, (i: number) => {
  const v = 1 - (2 * (i + 0.5)) / n, q = Math.sqrt(1 - v * v), th = i * 2.399963 + a, X = q * Math.cos(th), Z0 = q * Math.sin(th), Y = v * Math.cos(b) - Z0 * Math.sin(b), Z = v * Math.sin(b) + Z0 * Math.cos(b);
  return Z < 0.08 ? '' : ell(x + X * r * 0.985, y + Y * r * 0.985, Math.max(0.1, r * hr * Z), r * hr, Math.atan2(Y, X));
}).join('');
/** Senarai titik 2D → path. */
const pl = (p: A, z = false) => 'M' + p.map((q: A) => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join('L') + (z ? 'Z' : '');

const wob = (p: A, sd: number, j = 2.4) => { const r = mulberry32(sd), o: A = []; for (let i = 0; i < p.length - 1; i++) { const n = Math.max(1, Math.round(Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) / 40)); for (let k = 0; k < n; k++) o.push([lerp(p[i][0], p[i + 1][0], k / n) + (r() - 0.5) * j, lerp(p[i][1], p[i + 1][1], k / n) + (r() - 0.5) * j]); } o.push(p[p.length - 1]); return pl(o); };
const GR = arr(49, (i: number) => `M${i * 40} 0V1080`).join('') + arr(28, (i: number) => `M0 ${i * 40}H1920`).join('');
export const P0289ForceVectors = () => {
  const t = useT(), F = (q: number) => [lerp(480, 1740, q), 850 - 620 * 4 * (q * 0.94) * (1 - q * 0.94) * (1 - 0.25 * q)], u0 = fr(t + 0.3), u = lerp(0.03, 0.97, u0), o = Math.min(1, u0 * 12, (1 - u0) * 12), b = F(u), e = F(u + 0.01), vx = e[0] - b[0], vy = e[1] - b[1], m = Math.hypot(vx, vy), dx = vx / m, dy = vy / m, sp = 0.6 + m / 22, I = '#2b4c9a';
  const ar = (ax: number, ay: number, L: number, c: string, k: number) => { const x1 = b[0] + ax * 62, y1 = b[1] + ay * 62, x2 = b[0] + ax * (62 + L), y2 = b[1] + ay * (62 + L), a = Math.atan2(ay, ax); return <g key={k} stroke={c} strokeWidth={8} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={wob([[x1, y1], [x2, y2]], k + Math.floor(t * 24) % 3)} /><path d={`M${x2 - 30 * Math.cos(a - 0.5)} ${y2 - 30 * Math.sin(a - 0.5)}L${x2} ${y2}L${x2 - 30 * Math.cos(a + 0.5)} ${y2 - 30 * Math.sin(a + 0.5)}`} /></g>; };
  return <S bg="#f7f1e1"><path d={GR} stroke="#a9c3dc" strokeWidth={1.6} opacity={0.55} /><path d="M330 0V1080" stroke="#e08a8a" strokeWidth={4} opacity={0.7} />{[150, 540, 930].map((y, i) => <g key={i}><circle cx={110} cy={y} r={30} fill="#d9cfb8" /><circle cx={110} cy={y} r={30} fill="none" stroke="#b8ac90" strokeWidth={3} /></g>)}<path d={speckD(89, 900, 1, 2.5)} fill="#8a7a58" opacity={0.2} />
    <g stroke={I} fill="none" strokeWidth={5} strokeLinecap="round"><path d={wob([[400, 910], [1840, 910]], 1)} /><path d={arr(34, (i: number) => `M${420 + i * 42} 914l-20 24`).join('')} strokeWidth={3} opacity={0.6} /><path d={wob([[1100, 910], [1100, 740]], 2) + wob([[1116, 910], [1116, 740]], 3)} /><path d={wob([[1086, 738], [1130, 738]], 4)} strokeWidth={9} /><path d={arr(6, (i: number) => wob([[1100, 760 + i * 26], [1116, 770 + i * 26]], i + 5)).join('')} strokeWidth={2.5} /><path d={pl(arr(61, (i: number) => F(i / 60)))} strokeDasharray="4 17" opacity={0.7} /></g>
    {[0.12, 0.3, 0.5, 0.7, 0.88].map((q, i) => { const p = F(q); return <g key={i} opacity={0.4}><circle cx={p[0]} cy={p[1]} r={32} fill="#f7f1e1" stroke={I} strokeWidth={3} /><path d={holesD(p[0], p[1], 31, i, 0.4, 22, 0.14)} fill={I} opacity={0.5} /></g>; })}
    <g opacity={o}>{ar(0, 1, 120, '#d2453a', 11)}{ar(-dx, -dy, 60 * sp, '#3a8f5a', 21)}{ar(dx, dy, 90 * sp, '#e0922a', 31)}{ar(-dy * -1 * -1 * -1, dx, 60 + 30 * sp, '#7a4fc0', 41)}<circle cx={b[0]} cy={b[1]} r={54} fill="#fff6b0" stroke={I} strokeWidth={7} /><path d={holesD(b[0], b[1], 52, t * TAU * 4, 0.4, 34, 0.12)} fill={I} /><path d={arr(7, (i: number) => `M${b[0] + 14 + i * 5} ${b[1] + 44 - i * 4}L${b[0] + 46 - i * 1} ${b[1] + 14 - i * 5}`).join('')} stroke={I} strokeWidth={2} opacity={0.4} /><g transform={`rotate(${t * 360 * 4} ${b[0]} ${b[1]})`} stroke={I} strokeWidth={5} fill="none" strokeLinecap="round"><path d={`M${b[0] - 76} ${b[1]}A76 76 0 0 1 ${b[0]} ${b[1] - 76}`} /><path d={`M${b[0] - 16} ${b[1] - 92}L${b[0]} ${b[1] - 76}L${b[0] - 18} ${b[1] - 62}`} /></g></g>
    <g transform={`translate(1640 210) rotate(${34 + 3 * wave(t, 2)})`}><path d="M-170 -17H110V17H-170Z" fill="#f2b53a" /><path d="M-170 -6H110V6H-170Z" fill="#d9952a" /><path d="M110 -17L172 0L110 17Z" fill="#f4dcb4" /><path d="M152 -5L172 0L152 5Z" fill="#2b2b2b" /><path d="M-204 -17H-170V17H-204Q-214 0 -204 -17Z" fill="#e88a8a" /></g></S>;
};
