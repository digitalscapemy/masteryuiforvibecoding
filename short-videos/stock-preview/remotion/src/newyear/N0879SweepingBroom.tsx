import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** penyapu menyapu debu keluar pintu: penyapu mengayun, debu emas keluar. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const p = rgb(a), q = rgb(b), z = Math.max(0, Math.min(1, k)); return '#' + p.map((v, i) => Math.round(v + (q[i] - v) * z).toString(16).padStart(2, '0')).join(''); };
const lit = (c: string, k: number) => (k > 0 ? mix(c, '#ffffff', k) : mix(c, '#000000', -k));
const cl = (x: number, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ss = (a: number, b: number, x: number) => { const k = cl((x - a) / (b - a)); return k * k * (3 - 2 * k); };
const md = (a: number, b = 1) => ((a % b) + b) % b;
const Sh: React.FC<{x: number; y: number; rx: number; ry: number; o?: number; c?: string}> = ({x, y, rx, ry, o = 0.35, c = '#000'}) => {
  const id = 'sh' + Math.round(x * 7 + y * 13 + rx);
  return <><radialGradient id={id}><stop offset="0" stopColor={c} stopOpacity={o} /><stop offset="0.55" stopColor={c} stopOpacity={o * 0.5} /><stop offset="1" stopColor={c} stopOpacity="0" /></radialGradient><ellipse cx={x} cy={y} rx={rx} ry={ry} fill={`url(#${id})`} /></>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0879SweepingBroom: React.FC = () => {
  const t = useT();
const a = 20 * wave(t, 2), sx = 760 + 90 * wave(t, 2, -0.06);
const fl = (x: number, y: number, s: number, c: string, c2: string, p: number) => <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${10 * wave(t, 1, p)}) scale(${s * (1 + 0.04 * wave(t, 2, p))})`}>{rep(9, (i) => <path key={i} d="M0 0C-30 -30 -28 -92 0 -104C28 -92 30 -30 0 0Z" transform={`rotate(${i * 40})`} fill={i % 2 ? c : lit(c, 0.18)} />)}<circle r={34} fill={c2} /><circle r={19} fill={lit(c2, -0.25)} />{rep(10, (i) => <circle key={i} cx={Math.cos(i * 0.628) * 27} cy={Math.sin(i * 0.628) * 27} r={4} fill="#fff" />)}</g>;
const lf = (x: number, y: number, r: number, s: number, c: string) => <path key={`l${x}-${y}-${r}`} d="M0 0C40 -60 130 -70 190 -20C130 30 50 40 0 0Z" transform={`translate(${x} ${y}) rotate(${r + 3 * wave(t, 1, x / 900)}) scale(${s})`} fill={c} />;
  return (
    <AbsoluteFill style={{background: '#1f4fb0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="o" s="#fff6d0 #ffd58a" /><LG id="w" s="#2459c4 #173f8f" /><LG id="st" s="#f6c94a #d98f1f #a8661a" /></defs><rect {...R(W, H)} fill="url(#w)" />
<path d="M0 860H1920V1080H0Z" fill="#c9532a" />{rep(3 * 13, (i) => { const r = Math.floor(i / 13), y = 860 + [0, 62, 136][r], h = [62, 74, 90][r]; return <rect key={i} x={(i % 13) * 160 - (r % 2) * 80} y={y} width={154} height={h - 6} fill={(i + r) % 3 ? '#d9633a' : '#b9471f'} />; })}
<path d="M1290 860V250A230 220 0 0 1 1750 250V860Z" fill="#f29a2e" /><path d="M1330 860V260A190 180 0 0 1 1710 260V860Z" fill="url(#o)" /><path d="M1330 640C1420 600 1480 650 1560 610S1680 600 1710 620V860H1330Z" fill="#7fb04f" /><path d="M1440 860L1500 640H1560L1640 860Z" fill="#f2dca0" /><circle cx={1520} cy={330} r={62} fill="#ff9a3a" opacity={0.8} /><path d="M1330 860V260A190 180 0 0 1 1400 128L1290 170V960Z" fill="#14937f" stroke="#0b5f52" strokeWidth={7} />
<path d="M1330 860L1710 860L1860 1080H1180Z" fill="#ffe9a8" opacity={0.35} />
{lf(200, 230, -30, 1, '#2fa35e')}{lf(200, 230, 130, 1, '#1f7a48')}{lf(430, 380, 10, 0.9, '#2fa35e')}{lf(640, 190, -160, 0.9, '#7fc04a')}{lf(640, 190, 20, 1, '#1f7a48')}{lf(980, 300, 160, 1, '#2fa35e')}{lf(980, 300, -10, 0.9, '#7fc04a')}{lf(120, 560, -60, 0.9, '#7fc04a')}{lf(120, 560, 40, 0.9, '#1f7a48')}
{fl(200, 230, 1.25, '#ff4f8b', '#ffd23f', 0)}{fl(430, 400, 0.8, '#ff8a2e', '#7a2fbf', 0.3)}{fl(640, 190, 1.05, '#ffd23f', '#e8356a', 0.5)}{fl(980, 310, 1.3, '#ff6a3a', '#ffd23f', 0.7)}{fl(120, 560, 0.85, '#b04fe0', '#ffd23f', 0.2)}{fl(1170, 120, 0.7, '#ff4f8b', '#2fc9c4', 0.9)}
{rnd(7, 130, 6).map((s, i) => { const k = md(t * 2 + s[0] * 0.5 + (i % 2) * 0.5), x = 800 + k * (420 + s[1] * 640), y = 1000 - Math.sin(Math.PI * k * 0.9) * (30 + s[2] * 210) - k * 40; return <circle key={i} cx={x} cy={y} r={3 + s[3] * 8} fill={['#ffe27a', '#fff6d0', '#f2b632'][i % 3]} opacity={0.95 * (1 - ss(0.6, 1, k))} />; })}{rep(6, (i) => { const k = md(t * 2 + i / 6); return <circle key={i} cx={830 + k * 520} cy={980 - k * 70} r={26 + k * 60} fill="#ffe9b0" opacity={0.3 * (1 - k)} />; })}
<Sh x={sx + 10} y={1036} rx={190} ry={20} o={0.45} /><g transform={`translate(${sx} 1020) rotate(${a * 0.8 - 14})`}><path d="M-9 -640H9V-190H-9Z" fill="#8a4a22" /><path d="M-9 -640H-3V-190H-9Z" fill="#c9814a" /><circle cy={-646} r={13} fill="#ff4f8b" /><path d="M-44 -210H44L60 -150H-60Z" fill="#e8356a" /><path d="M-56 -184H56M-60 -164H60" stroke="#ffd23f" strokeWidth={7} /><path d={`M-60 -150H60C90 -100 ${110 - a * 2} -40 ${104 - a * 2.6} 0Q${-a * 2.6} 22 ${-110 - a * 2.6} 0C${-110 - a * 2} -40 -90 -100 -60 -150Z`} fill="url(#st)" />{rep(13, (i) => <path key={i} d={`M${-52 + i * 8.6} -148Q${-80 + i * 13 - a} -60 ${-98 + i * 16 - a * 2.6} 4`} stroke="#8f5414" strokeWidth={4} fill="none" opacity={0.7} />)}</g>
      </svg>
    </AbsoluteFill>
  );
};
