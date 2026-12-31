import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, useT, W, wave} from '../lib';

/** Kunci loyang dengan tag berbentuk rumah tergantung pada cangkuk dinding, berayun perlahan dengan bayang lembut. */
/** n item rawak tetap */
const many = <T,>(seed: number, n: number, f: (r: () => number, i: number) => T): T[] => { const r = mulberry32(seed); return Array.from({length: n}, (_, i) => f(r, i)); };
const stops = (s: string[]) => s.map((q, i) => { const [c, o, a] = q.split(' '); return <stop key={i} offset={o ?? i / Math.max(1, s.length - 1)} stopColor={c} stopOpacity={a ?? 1} />; });
/** gradient linear: v=1 menegak, 0 mendatar, 2 pepenjuru */
const L = (id: string, v: number, ...s: string[]) => <linearGradient id={id} x1="0" y1="0" x2={v === 1 ? 0 : 1} y2={v === 0 ? 0 : 1}>{stops(s)}</linearGradient>;
const G = (id: string, ...s: string[]) => <radialGradient id={id}>{stops(s)}</radialGradient>;
const TX = many(3, 260, (r) => ({x: r() * W, y: r() * H, r: 20 + r() * 90, o: r() * 0.035}));

export const W254HouseKeyTag: React.FC = () => {
  const t = useT();
  const a = wave(t, 2) * 13 + wave(t, 4, 0.1) * 1.4, b = wave(t, 2, -0.09) * 21, hl = 0.5 + 0.5 * wave(t, 2, 0.2);
  const Shape = ({sd}: {sd?: boolean}) => { const c = (v: string) => sd ? '#24384a' : v; return <g transform={`rotate(${a})`}>
    <circle cy={70} r={62} fill="none" stroke={c('url(#st)')} strokeWidth={13} />
    <g transform={`translate(0 126) rotate(${b - a - 14})`}>
      <circle cy={66} r={72} fill={c('url(#br)')} /><circle cy={66} r={72} fill="none" stroke={c('#7a5316')} strokeWidth={4} /><circle cy={36} r={24} fill={c('#7f9fb5')} />{sd ? null : <circle cy={36} r={24} fill="#8fb0c4" />}<circle cy={36} r={24} fill="none" stroke={c('#7a5316')} strokeWidth={4} />{!sd && <path d="M-46 84a50 50 0 0 0 92 0" stroke="#fff0b8" strokeWidth={7} fill="none" opacity={0.7} strokeLinecap="round" />}
      <path d="M-24 128H24V470L0 500L-24 470V430L-60 420V396L-40 384V364L-58 352V326L-24 314Z" fill={c('url(#br)')} stroke={c('#7a5316')} strokeWidth={4} strokeLinejoin="round" />{!sd && <><path d="M4 140V478" stroke="#7a5316" strokeWidth={6} opacity={0.6} /><path d="M14 140V466" stroke="#fff0b8" strokeWidth={5} opacity={0.4 + hl * 0.6} /><rect x={-34} y={126} width={68} height={22} rx={6} fill="url(#br)" stroke="#7a5316" strokeWidth={4} /></>}
    </g>
    <g transform={`translate(34 122) rotate(${b * 1.15 - a + 16})`}>
      <path d="M0 -8V34" stroke={c('url(#st)')} strokeWidth={9} /><path d="M0 24L128 128V292Q128 306 114 306H-114Q-128 306 -128 292V128Z" fill={c('url(#lt)')} stroke={c('#7a2a1c')} strokeWidth={5} strokeLinejoin="round" />{!sd && <><path d="M0 48L108 138V276Q108 286 98 286H-98Q-108 286 -108 276V138Z" fill="none" stroke="#ffd9a8" strokeWidth={4} strokeDasharray="13 9" /><rect x={-28} y={196} width={56} height={90} rx={5} fill="#7a2a1c" /><rect x={-86} y={158} width={42} height={42} rx={4} fill="#ffd9a8" /><rect x={44} y={158} width={42} height={42} rx={4} fill="#ffd9a8" /><path d="M-65 158v42M-86 179h42M65 158v42M44 179h42" stroke="#7a2a1c" strokeWidth={4} /></>}<circle cy={62} r={13} fill={c('#4a1c14')} /><circle cy={62} r={13} fill="none" stroke={c('url(#st)')} strokeWidth={5} />
    </g></g>; };
  return (
    <AbsoluteFill style={{background: '#8fb0c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs>
          {L('wl', 2, '#b9d0dc', '#8fb0c4 .5', '#5f8299')}{L('br', 2, '#fff0b8', '#dca642 .35', '#9a6a1e .65', '#e8c266')}{L('st', 2, '#ffffff', '#9aa6b0 .5', '#e3eaf0')}{L('lt', 2, '#e0684a', '#b0402c')}{G('sh', '#1c3040 0 .4', '#1c3040 1 0')}{G('hk', '#ffffff', '#b8c2ca .4', '#5a666f')}
        </defs>
        <rect width={W} height={H} fill="url(#wl)" />{TX.map((q, i) => <circle key={i} cx={q.x} cy={q.y} r={q.r} fill={i % 2 ? '#fff' : '#24384a'} opacity={q.o} />)}
        <path d={`M-100 -100L700 -100L${1500 + wave(t, 1) * 40} 1180H${600 + wave(t, 1) * 40}Z`} fill="#fff" opacity={0.1} /><path d={`M800 -100L960 -100L${1800 + wave(t, 1) * 40} 1180H${1620 + wave(t, 1) * 40}Z`} fill="#fff" opacity={0.08} />
        <g transform="translate(1396 292)" opacity={0.28}><Shape sd /></g>
        <g transform="translate(1340 230)"><ellipse cx={24} cy={30} rx={90} ry={70} fill="url(#sh)" /><rect x={-60} y={-120} width={120} height={150} rx={26} fill="url(#hk)" stroke="#4a5660" strokeWidth={4} /><circle cx={0} cy={-84} r={12} fill="#5a666f" /><path d="M-8 -84h16" stroke="#dfe6ec" strokeWidth={4} /></g>
        <g transform="translate(1340 226)"><Shape /></g>
        <path d="M1340 180V214Q1340 246 1372 244Q1398 242 1396 206" stroke="#4a5660" strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M1340 180V214Q1340 246 1372 244Q1398 242 1396 206" stroke="#c9d3da" strokeWidth={17} fill="none" strokeLinecap="round" /><path d="M1335 180V210" stroke="#fff" strokeWidth={6} strokeLinecap="round" />
      </svg>
    </AbsoluteFill>
  );
};
