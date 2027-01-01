import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, pulse, TAU, useT, W, wave} from '../lib';

/** lengkung jam abstrak menyapu: lengkung berputar laju berbeza. */
const stp = (s: string) => s.split(' ').map((q) => { const [c, o] = q.split(':'), [k, a] = c.split('@'); return [k, a ?? '1', o] as const; });
const LG: React.FC<{id: string; s: string; a?: number; u?: [number, number, number, number]}> = ({id, s, a = 90, u}) => {
  const q = (a * Math.PI) / 180, c = Math.cos(q) / 2, n = Math.sin(q) / 2, l = stp(s);
  return <linearGradient id={id} {...(u ? {gradientUnits: 'userSpaceOnUse', x1: u[0], y1: u[1], x2: u[2], y2: u[3]} : {x1: 0.5 - c, y1: 0.5 - n, x2: 0.5 + c, y2: 0.5 + n})}>{l.map((e, i) => <stop key={i} offset={e[2] ?? i / (l.length - 1)} stopColor={e[0]} stopOpacity={e[1]} />)}</linearGradient>;
};
const R = (a: number, b = a) => ({width: a, height: b});
const rep = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const A = [[330, 46, 0.62, 1, '#ff8a66'], [268, 30, 0.38, -1, '#ffe0c2'], [222, 18, 0.75, 2, '#3fb8ac'], [392, 12, 0.5, -2, '#ffd166'], [432, 26, 0.22, 1, '#1f8a86'], [160, 40, 0.3, -1, '#ff6b4a'], [480, 8, 0.66, 1, '#ffe0c2']] as const;

export const N0994ArcSweepDial: React.FC = () => {
  const t = useT();

  return (
    <AbsoluteFill style={{background: '#0f5a5a'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
<defs><LG id="b" s="#0f6261 #083c42" a={35} /></defs><rect {...R(W, H)} fill="url(#b)" />
<g transform="translate(640 540)"><circle r={500} fill="#0b4a4e" opacity={0.55} />
{rep(60, (i) => <path key={i} d={`M0 ${-512}V${i % 5 ? -524 : -542}`} transform={`rotate(${i * 6})`} stroke="#9fe0d6" strokeWidth={i % 5 ? 2.5 : 6} opacity={0.35 + 0.65 * pulse(t, i / 60, 0.04)} strokeLinecap="round" />)}
{A.map(([r, w, f, k, c], i) => { const len0 = TAU * r, v = f + 0.16 * wave(t, 1, i * 0.27); return <g key={i} transform={`rotate(${t * 360 * k + i * 77})`}><circle r={r} fill="none" stroke="#000" strokeOpacity={0.16} strokeWidth={w} strokeDasharray={`${len0 * v} ${len0}`} strokeLinecap="round" transform="translate(6 8)" /><circle r={r} fill="none" stroke={c} strokeWidth={w} strokeDasharray={`${len0 * v} ${len0}`} strokeLinecap="round" /></g>; })}
<circle r={92} fill="#fff3e2" /><circle r={92} fill="none" stroke="#ff8a66" strokeWidth={6} /><path d="M0 -62A62 62 0 0 1 0 62Z" fill="#0f5a5a" transform={`rotate(${t * 360})`} /></g>
      </svg>
    </AbsoluteFill>
  );
};
