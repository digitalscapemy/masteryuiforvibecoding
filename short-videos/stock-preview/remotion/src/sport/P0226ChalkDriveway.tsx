import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

type A = any;
const arr = (n: number, f: A) => Array.from({length: n}, (_, i) => f(i));
const cl = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const fr = (x: number) => ((x % 1) + 1) % 1;
const ease = (k: number) => { const c = cl(k); return c * c * (3 - 2 * c); };
/** Naik licin 0→1 antara fasa a dan b. */
const win = (t: number, a: number, b: number) => ease((t - a) / (b - a));
const mix = (p: string, q: string, k: number) => '#' + [1, 3, 5].map((i) => Math.round(parseInt(p.slice(i, i + 2), 16) * (1 - cl(k)) + parseInt(q.slice(i, i + 2), 16) * cl(k)).toString(16).padStart(2, '0')).join('');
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

const jit = (p: A, seed: number) => { const r = mulberry32(seed), o: A = []; for (let i = 0; i < p.length - 1; i++) { const n = Math.max(2, Math.round(Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1]) / 26)); for (let k = 0; k < n; k++) o.push([lerp(p[i][0], p[i + 1][0], k / n) + (r() - 0.5) * 5, lerp(p[i][1], p[i + 1][1], k / n) + (r() - 0.5) * 5]); } o.push(p[p.length - 1]); return pl(o); };
const circ = (x: number, y: number, r: number, n = 30) => arr(n + 1, (i: number) => [x + Math.cos((i / n) * TAU) * r, y + Math.sin((i / n) * TAU) * r]);
const X0 = 760, X1 = 1740, Y0 = 250, Y1 = 830, NL = 1095, NR = 1405;
const LN: A = [[[[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1], [X0, Y0]], '#ffffff', 11], [[[NL, Y0], [NL, Y1]], '#ffe27a', 11], [[[NR, Y0], [NR, Y1]], '#ffe27a', 11], [[[X0, 540], [NL, 540]], '#8fe0ff', 11], [[[NR, 540], [X1, 540]], '#8fe0ff', 11], [[[1250, 190], [1250, 890]], '#ff9ac1', 13], [circ(900, 400, 46), '#c6ff7a', 9], [[[1560, 610], [1600, 590], [1660, 640], [1650, 700], [1600, 730], [1550, 680], [1560, 610]], '#ffb37a', 9], [[[1560, 690], [1500, 750]], '#ffb37a', 14], [[[470, 300], [500, 230], [530, 300], [600, 310], [548, 356], [566, 424], [500, 386], [436, 424], [452, 356], [400, 310], [470, 300]], '#ffe27a', 9], [[[150, 860], [210, 800], [270, 860], [330, 800], [390, 860], [450, 800], [510, 860]], '#8fe0ff', 9]].map((q: A, i: number) => [jit(q[0], i + 3), jit(q[0], i + 90), q[1], q[2]]);
const TX = [speckD(1, 5200, 1, 3.6), speckD(2, 4200, 1, 3), speckD(3, 3000, 1, 2.6)];
export const P0226ChalkDriveway = () => {
  const t = fr(useT() + 0.62), n = LN.length, out = win(t, 0.84, 0.99);
  const cur = arr(n, (i: number) => win(t, 0.02 + i * 0.05, 0.1 + i * 0.05)), act = cur.findIndex((k: number) => k > 0 && k < 1), hol = holesD(900, 400, 40, 0.4, 0.4, 20, 0.14);
  return <S bg="#5a5d63"><path d={TX[0]} fill="#7b7f86" opacity={0.7} /><path d={TX[1]} fill="#3c3f45" opacity={0.8} /><path d="M0 130L640 90L700 0M300 1080L360 960L640 930L900 1080" stroke="#3f4248" strokeWidth={4} fill="none" /><path d="M0 1010H1920V1080H0Z" fill="#6fa35a" /><path d={arr(160, (i: number) => `M${i * 12} 1016l${(i % 5) * 3 - 6} ${-16 - (i % 4) * 7}`).join('')} stroke="#82ba69" strokeWidth={5} />
    <g opacity={1 - out}><path d={jit([[NL + 10, Y0 + 14], [NR - 12, Y0 + 20], [NL + 12, Y0 + 80], [NR - 12, Y0 + 130], [NL + 12, Y0 + 190], [NR - 12, Y0 + 250], [NL + 12, Y0 + 310], [NR - 12, Y0 + 370], [NL + 12, Y0 + 430], [NR - 12, Y0 + 490], [NL + 12, Y0 + 560]], 7)} stroke="#ff9ac1" strokeWidth={24} fill="none" opacity={0.35} pathLength={1} strokeDasharray={`${win(t, 0.5, 0.66)} 2`} />
      {LN.map((l: A, i: number) => <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round" stroke={l[2]} opacity={cur[i] > 0.01 ? 1 : 0}><path d={l[0]} strokeWidth={l[3]} pathLength={1} strokeDasharray={`${cur[i]} 2`} opacity={0.85} /><path d={l[1]} strokeWidth={l[3] * 0.5} pathLength={1} strokeDasharray={`${cur[i]} 2`} opacity={0.7} /></g>)}<path d={hol} fill="#c6ff7a" opacity={win(t, 0.4, 0.48)} /></g>
    <path d={TX[2]} fill="#4b4e54" opacity={0.95} />
    {arr(46, (i: number) => { const k = fr((t - 0.8 - (i % 9) * 0.012) * 5), on = t > 0.8 + (i % 9) * 0.012 && t < 0.995, x = (i * 211) % 1900, y = 60 + ((i * 137) % 900); return on ? <ellipse key={i} cx={x} cy={y} rx={70 * k} ry={60 * k} fill="none" stroke="#dff4ff" strokeWidth={4} opacity={(1 - k) * 0.6} /> : null; })}
    {[['#ff9ac1', 150, 560, 24], ['#8fe0ff', 250, 620, -40], ['#ffe27a', 170, 680, 70], ['#c6ff7a', 330, 540, 100]].map(([c, x, y, a]: A, i) => <g key={i} transform={`translate(${x} ${y}) rotate(${a + (act % 4 === i ? wave(t, 20) * 5 : 0)})`}><rect x={-40} y={-4} width={92} height={28} rx={9} fill="#2a2c30" opacity={0.5} /><rect x={-46} y={-14} width={92} height={28} rx={9} fill={c} /><rect x={-40} y={-10} width={80} height={7} rx={3} fill="#fff" opacity={0.5} /><ellipse cx={46} rx={7} ry={13} fill={mix(c, '#000000', 0.15)} /></g>)}</S>;
};
