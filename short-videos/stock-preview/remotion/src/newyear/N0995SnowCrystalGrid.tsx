import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** hablur salji bertukar bentuk dalam grid: hablur kembang dan berputar. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const md = (a: number, b = 1) => ((a % b) + b) % b;
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
/** n set nombor rawak tetap. */
const rnd = (seed: number, n: number, k = 6) => { const r = mulberry32(seed); return rep(n, () => rep(k, () => r())); };

export const N0995SnowCrystalGrid: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#dff1fb'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#eaf7ff #b9dcf2 #dff1fb" a={50} /></defs><rect {...R(W, H)} fill="url(#b)" />
{rep(8 * 5, (i) => { const gx = i % 8, gy = Math.floor(i / 8), x = gx * 260 + (gy % 2) * 130 - 20, y = gy * 226 + 86, v = i % 4, k = 0.5 + 0.5 * wave(t, 1, gx * 0.12 + gy * 0.17), a = 40 + 44 * k, b = 30 + 34 * (1 - k), m = v % 2 ? '#2f7fb8' : '#ffffff';
  const arm = [`M0 0V${-100}`, `M0 ${-a}L${-b * 0.8} ${-a - b * 0.5}M0 ${-a}L${b * 0.8} ${-a - b * 0.5}`, `M0 ${-a * 0.55}L${-b * 0.5} ${-a * 0.55 - b * 0.32}M0 ${-a * 0.55}L${b * 0.5} ${-a * 0.55 - b * 0.32}`, v > 1 ? `M-9 -100H9` : ''].join('');
  return <g key={i} transform={`translate(${x} ${y}) rotate(${60 * (v % 2 ? -t : t) + v * 12}) scale(${0.86 + 0.12 * k})`} stroke={m} strokeWidth={6} strokeLinecap="round" fill="none">{rep(6, (q) => <g key={q} transform={`rotate(${q * 60})`}><path d={arm} />{v !== 1 && <circle cy={-100} r={5} fill={m} stroke="none" />}<path d={v === 2 ? `M0 -26L${26 * 0.866} -13` : `M0 ${-18 - 12 * k}L${(18 + 12 * k) * 0.866} ${-(18 + 12 * k) / 2}`} strokeWidth={4} /></g>)}</g>; })}
{rnd(3, 70).map((s, i) => { const y = md(s[1] + t * (1 + (i % 2)), 1); return <circle key={i} cx={s[0] * W + wave(t, 1, s[2]) * 24} cy={-20 + y * 1120} r={2 + s[3] * 4} fill="#fff" opacity={0.85} />; })}
      </svg>
    </AbsoluteFill>
  );
};
