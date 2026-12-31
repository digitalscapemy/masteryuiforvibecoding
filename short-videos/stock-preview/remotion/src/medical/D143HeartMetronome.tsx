import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster retro: metronom kayu dengan pemberat bentuk hati berayun, busur warna dan garis gerakan ikut rentak. */
export const D143HeartMetronome: React.FC = () => {
  const t = useT(), K = 5, a = 27 * wave(t, K), v = Math.abs(Math.cos(TAU * K * t)), tick = Math.exp(-(((1 - Math.abs(wave(t, K))) / 0.05) ** 2)), PX = 640, PY = 860, L = 610;
  const pt = (d: number, r: number) => [PX + Math.sin((d * Math.PI) / 180) * r, PY - Math.cos((d * Math.PI) / 180) * r];
  const arc = (r: number, w: number, c: string, s = 40) => { const [x, y] = pt(-s, r), [x2, y2] = pt(s, r); return <path d={`M${x} ${y}A${r} ${r} 0 0 1 ${x2} ${y2}`} stroke={c} strokeWidth={w} fill="none" />; };
  return (
    <AbsoluteFill style={{background: '#e9b13e'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="ht" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx={5} cy={5} r={3.2} fill="#c98f22" /></pattern><clipPath id="bd"><path d="M420 960L520 250Q526 214 562 214H718Q754 214 760 250L860 960Z" /></clipPath></defs>
        <rect width={W} height={H} fill="#e9b13e" /><rect width={W} height={H} fill="url(#ht)" opacity={0.35} />
        {Array.from({length: 18}, (_, i) => <path key={i} d={`M${PX} ${PY}L${PX + Math.cos(((i * 20 + 2) * Math.PI) / 180) * 2200} ${PY + Math.sin(((i * 20 + 2) * Math.PI) / 180) * 2200}L${PX + Math.cos(((i * 20 + 12) * Math.PI) / 180) * 2200} ${PY + Math.sin(((i * 20 + 12) * Math.PI) / 180) * 2200}Z`} fill="#f3c65c" opacity={0.55} />)}
        <circle cx={PX} cy={520} r={430 + 12 * tick} fill="#f8e6bd" /><circle cx={PX} cy={520} r={396} fill="none" stroke="#c4412f" strokeWidth={10} />
        {arc(730, 26, '#c4412f')}{arc(768, 26, '#2c5f5d')}{arc(806, 26, '#4a2a20')}
        {[-1, 1].map((s) => [0, 1, 2].map((i) => { const [x, y] = pt(s * (46 + i * 4.6), 640 + i * 26); return <path key={`${s}${i}`} d={`M${x} ${y}l${s * 44} ${-26 + i * 16}`} stroke="#4a2a20" strokeWidth={13} strokeLinecap="round" opacity={s * wave(t, K) > 0 ? tick : 0} />; }))}
        {/* lantai: kekunci piano */}
        <rect y={956} width={W} height={124} fill="#4a2a20" /><g>{Array.from({length: 24}, (_, i) => { const on = (Math.floor(t * K * 2 + 0.5 + 20) % 8) === i % 8 && tick > 0.25; return <g key={i}><rect x={i * 82 - 10} y={980} width={76} height={120} rx={6} fill={on ? '#f3a27c' : '#f8e6bd'} /></g>; })}{Array.from({length: 24}, (_, i) => [2, 6].includes(i % 7) ? null : <rect key={i} x={i * 82 + 46} y={980} width={46} height={62} rx={4} fill="#2a1712" />)}</g>
        {/* badan metronom */}
        <path d="M420 960L520 250Q526 214 562 214H718Q754 214 760 250L860 960Z" fill="#2a1712" transform="translate(18 0)" opacity={0.3} />
        <path d="M420 960L520 250Q526 214 562 214H718Q754 214 760 250L860 960Z" fill="#8a4a2c" /><g clipPath="url(#bd)">{Array.from({length: 14}, (_, i) => <path key={i} d={`M${430 + i * 32} 980Q${470 + i * 24} 600 ${540 + i * 14} 200`} stroke="#6d3620" strokeWidth={5} fill="none" opacity={0.55} />)}<path d="M740 200L860 980H980V200Z" fill="#5c2c1a" opacity={0.7} /></g>
        <path d="M506 850L572 270H708L774 850Z" fill="#f8e6bd" /><path d="M506 850L572 270H590L540 850Z" fill="#dcc48f" />
        {Array.from({length: 15}, (_, i) => { const y = 310 + i * 32, w = 22 + (i % 3 === 0 ? 26 : 0); return <path key={i} d={`M${640 - w} ${y}H${640 + w}`} stroke={i % 3 === 0 ? '#c4412f' : '#4a2a20'} strokeWidth={i % 3 === 0 ? 7 : 4} />; })}
        <path d="M400 960H880V900Q880 880 860 880H420Q400 880 400 900Z" fill="#6d3620" /><path d="M400 906H880" stroke="#a7623d" strokeWidth={7} /><circle cx={820} cy={922} r={13} fill="#e9b13e" /><rect x={384} y={940} width={512} height={24} rx={8} fill="#4a2a20" />
        {/* bayang hantu ayunan */}
        {[1, 2, 3].map((i) => <g key={i} transform={`translate(${PX} ${PY}) rotate(${27 * wave(t - i * 0.006, K)})`} opacity={0.13 * v}><rect x={-6} y={-L} width={12} height={L} fill="#c4412f" /></g>)}
        <g transform={`translate(${PX} ${PY}) rotate(${a})`}>
          <rect x={5} y={-L + 6} width={12} height={L} fill="#2a1712" opacity={0.25} /><rect x={-7} y={-L} width={14} height={L} rx={7} fill="#3b4a4c" /><rect x={-7} y={-L} width={5} height={L} rx={3} fill="#a9babb" />
          <g transform={`translate(0 -420) scale(${1 + 0.1 * tick})`}><path d="M8 88C-78 28 -104 -14 -92 -56C-80 -96 -26 -96 8 -48C42 -96 96 -96 108 -56C120 -14 94 28 8 88Z" fill="#2a1712" opacity={0.28} /><path d="M0 80C-86 20 -112 -22 -100 -64C-88 -104 -34 -104 0 -56C34 -104 88 -104 100 -64C112 -22 86 20 0 80Z" fill="#c4412f" /><path d="M0 80C86 20 112 -22 100 -64C94 -84 78 -94 60 -94C86 -40 60 20 0 80Z" fill="#9c2c22" /><path d="M-80 -44C-76 -64 -62 -74 -46 -74" stroke="#f3a27c" strokeWidth={12} strokeLinecap="round" fill="none" /></g>
        </g>
        <circle cx={PX} cy={PY} r={24} fill="#e9b13e" stroke="#4a2a20" strokeWidth={8} />
        {/* gelang bunyi di ruang kanan */}
        {[0, 1, 2].map((i) => <circle key={i} cx={1180 + i * 92} cy={300} r={17 + 15 * Math.exp(-((((t * K * 2 - i * 0.16 + 10) % 1) - 0.3) ** 2) / 0.02)} fill={['#c4412f', '#2c5f5d', '#4a2a20'][i]} />)}
      </svg>
    </AbsoluteFill>
  );
};
