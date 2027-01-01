// @ts-nocheck
import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, W, mulberry32, pulse, useT, wave} from '../lib';

const fr = (x: number) => ((x % 1) + 1) % 1;
const A = <T,>(n: number, f: (i: number) => T) => Array.from({length: n}, (_, i) => f(i));
const LG: any = ({id, c, h, d}: any) => <linearGradient id={id} x1="0" y1="0" x2={h || d ? 1 : 0} y2={h ? 0 : 1}>{c.split(',').map((s: string, i: number, a: string[]) => <stop key={i} offset={i / (a.length - 1)} stopColor={s} />)}</linearGradient>;

/** fasad dewan data papan neon | tiub neon menyala berperingkat | jalan malam | depan | neon | sian, merah jambu | atas */
export const U0576NeonFacade: React.FC = () => {
  const t = useT();
  const body = (k) => <g key={k}>{A(7, (i) => { const y = 720 - i * 66, w = 1240 - i * 84 + (i % 2) * 40, x = 960 - w / 2, q = pulse(fr(t * 2), i / 7, 0.16), c = i % 2 ? '#ff4fb0' : '#38e6ff'; return <g key={i}><rect x={x} y={y - 54} width={w} height={54} fill={i % 2 ? '#1a1236' : '#150e2c'} />{A(Math.floor(w / 58), (j) => <rect key={j} x={x + 18 + j * 58} y={y - 42} width={36} height={28} fill={c} opacity={0.2 + 0.75 * pulse(fr(t * (i % 2 ? 2 : 3)), fr((i % 2 ? j : -j) / 20 + i * 0.1 + 1), 0.13)} />)}<path d={`M${x} ${y - 58}H${x + w}`} stroke={c} strokeWidth={26} opacity={0.22 + 0.2 * q} strokeLinecap="round" /><path d={`M${x} ${y - 58}H${x + w}`} stroke={c} strokeWidth={9} opacity={0.75 + 0.25 * q} strokeLinecap="round" /><path d={`M${x} ${y - 58}H${x + w}`} stroke="#fff" strokeWidth={3} opacity={0.35 + 0.65 * q} strokeLinecap="round" /></g>; })}<path d="M880 720V640H1040V720" fill="#0a0718" stroke="#ffd0ec" strokeWidth={6} /><path d="M960 644V720" stroke="#ff4fb0" strokeWidth={5} /><path d="M960 266V150" stroke="#8f7fd0" strokeWidth={8} /><circle cx={960} cy={146} r={34} fill="#ff4fb0" opacity={0.3 * wave(t, 3)} /><circle cx={960} cy={146} r={9} fill="#ffc6e6" /></g>;
  return (
    <AbsoluteFill style={{background: '#0a0718'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} style={{position: 'absolute'}}>
        <defs><LG id="sk" c="#08051a,#1b0f3d,#4a1a5f" /><LG id="fd" c="#0a071822,#0a0718bb,#0a0718" /></defs><rect width={W} height={722} fill="url(#sk)" />{A(44, (i) => { const r = mulberry32(i + 3); return <circle key={i} cx={r() * W} cy={r() * 480} r={1.5 + r() * 2.4} fill="#dcd0ff" opacity={0.25 + 0.7 * wave(t, 1 + i % 3, r())} />; })}{A(16, (i) => { const h = [120, 190, 90, 230, 160, 110, 200, 140][i % 8]; return <rect key={i} x={i * 124 - 20} y={720 - h} width={104} height={h} fill="#22124a" />; })}
        <rect y={720} width={W} height={360} fill="#0d0820" />{body('a')}<g transform="translate(0 1446) scale(1 -1)" opacity={0.9}>{body('b')}</g><rect y={722} width={W} height={358} fill="url(#fd)" />{A(16, (i) => { const y = 740 + i * i * 1.25 + i * 3; return <path key={i} d={`M${300 + 60 * wave(t, 2, i * 0.17)} ${y}H${1620 - 60 * wave(t, 2, i * 0.29)}`} stroke="#0a0718" strokeWidth={3 + i * 0.55} opacity={0.65} />; })}<path d="M0 722H1920" stroke="#8f6fff" strokeWidth={5} />{[-1, 1].map((s) => A(5, (i) => <g key={`${s}${i}`}><path d={`M${960 + s * (700 + i * 56)} 722V${640 - i * 8}`} stroke="#38e6ff" strokeWidth={6} opacity={0.35 + 0.65 * pulse(fr(t * 2), i / 5, 0.2)} strokeLinecap="round" /></g>))}
      </svg>
    </AbsoluteFill>
  );
};
