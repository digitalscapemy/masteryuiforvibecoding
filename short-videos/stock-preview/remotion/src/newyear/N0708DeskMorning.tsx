import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, useT, W, wave} from '../lib';

const md = (v: number, m = 1) => ((v % m) + m) % m;

/** Meja kemas dengan kopi berwap, buku nota dan pen ketika cahaya matahari bergerak. */
export const N0708DeskMorning: React.FC = () => {
  const t = useT();
  const sh = wave(t, 1) * 70, tk = t * 360;
  return (
    <AbsoluteFill style={{background: '#b98658'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d3a06d" /><stop offset="1" stopColor="#b07c4c" /></linearGradient><radialGradient id="c"><stop offset="0" stopColor="#a86a38" /><stop offset="0.75" stopColor="#6b3a1a" /><stop offset="1" stopColor="#4a2610" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#w)" />{Array.from({length: 6}, (_, i) => <g key={i}><path d={`M0 ${i * 190 + 180}H1920`} stroke="#8a5a32" strokeWidth={4} opacity={0.7} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M0 ${i * 190 + 30 + k * 40}Q${500 + i * 120} ${i * 190 + 10 + k * 44} 960 ${i * 190 + 34 + k * 38}T1920 ${i * 190 + 24 + k * 40}`} stroke="#a06c3c" strokeWidth={3} fill="none" opacity={0.45} />)}</g>)}
{[0, 1, 2, 3].map((i) => <path key={i} d={`M${-300 + i * 420 + sh} -20H${-60 + i * 420 + sh}L${560 + i * 420 + sh * 1.5} 1100H${320 + i * 420 + sh * 1.5}Z`} fill="#fff0c8" opacity={0.2} />)}
<g transform="translate(560 560) rotate(-7)"><rect x={-250} y={-340} width={520} height={690} rx={18} fill="#3c2410" opacity={0.35} transform="translate(16 22)" /><rect x={-250} y={-340} width={520} height={690} rx={18} fill="#2f6b58" /><path d="M-226 -322H262V332H-226Z" fill="#fffaf0" /><path d="M10 -322V332" stroke="#e6dcc6" strokeWidth={10} />{Array.from({length: 13}, (_, i) => <path key={i} d={`M-196 ${-270 + i * 46}H-18M44 ${-270 + i * 46}H236`} stroke="#dccfb4" strokeWidth={4} />)}{[0, 1, 2, 3, 4].map((i) => <g key={i}><rect x={-196} y={-256 + i * 92} width={30} height={30} rx={7} fill="none" stroke="#2f6b58" strokeWidth={5} />{i < 3 && <path d={`M-190 ${-242 + i * 92}l9 10l18 -22`} stroke="#e8703c" strokeWidth={7} fill="none" strokeLinecap="round" />}</g>)}<path d="M150 -322V372l-17 -18l-17 18V-322Z" fill="#e8703c" /></g>
<g transform={`translate(880 640) rotate(${62 + wave(t, 1, 0.2) * 1.4})`}><path d="M-210 -15H170L226 0L170 15H-210Q-226 0 -210 -15Z" fill="#3c2410" opacity={0.35} transform="translate(4 20)" /><path d="M-210 -15H170L226 0L170 15H-210Q-226 0 -210 -15Z" fill="#22303a" /><path d="M150 -15H170L226 0L170 15H150Z" fill="#d9b45c" /><rect x={-60} y={-15} width={12} height={30} fill="#d9b45c" /><path d="M-190 -8H140" stroke="#fff" strokeWidth={4} opacity={0.35} /></g>
<g transform="translate(1350 400)"><circle r={210} fill="#3c2410" opacity={0.35} cx={18} cy={26} /><circle r={206} fill="#fffaf0" /><circle r={160} fill="none" stroke="#e6dcc6" strokeWidth={7} /><g transform="rotate(35)"><path d="M120 -26H190Q232 -26 232 0Q232 26 190 26H120" fill="none" stroke="#e6dcc6" strokeWidth={24} /></g><circle r={138} fill="#fff" /><circle r={120} fill="url(#c)" /><path d={`M0 ${52}C-74 0 -58 -58 -22 -54C-6 -52 0 -38 0 -30C0 -38 6 -52 22 -54C58 -58 74 0 0 52Z`} fill="#f4dcb8" transform={`rotate(${wave(t, 1) * 6})`} />{[1, 2].map((k) => <circle key={k} r={60 + k * 22} fill="none" stroke="#f4dcb8" strokeWidth={4} strokeDasharray="120 60" opacity={0.4} transform={`rotate(${tk * (k === 1 ? 1 : -1)})`} />)}{[0, 1, 2, 3].map((i) => { const u = md(t * 2 + i / 4); return <path key={i} d={`M${-50 + i * 34} ${40 - u * 260}q${-34 + 14 * wave(t, 2, i * 0.2)} -44 0 -88t0 -84`} stroke="#fff" strokeWidth={20 - u * 6} fill="none" strokeLinecap="round" opacity={0.3 * Math.sin(Math.PI * u)} />; })}</g>
<g transform="translate(1700 860)">{Array.from({length: 11}, (_, i) => <g key={i} transform={`rotate(${i * 33 + wave(t, 2, i * 0.13) * 3})`}><path d="M0 0C40 -60 46 -150 0 -230C-46 -150 -40 -60 0 0Z" fill="#3c2410" opacity={0.25} transform="translate(14 20)" /><path d="M0 0C40 -60 46 -150 0 -230C-46 -150 -40 -60 0 0Z" fill={i % 2 ? '#4f9a62' : '#3b7f50'} /><path d="M0 -20V-210" stroke="#a8d8a0" strokeWidth={4} /></g>)}</g>
<g transform="translate(1180 860) rotate(12)"><rect x={-130} y={-80} width={260} height={160} rx={14} fill="#3c2410" opacity={0.3} transform="translate(8 14)" /><rect x={-130} y={-80} width={260} height={160} rx={14} fill="#e8703c" /><path d="M-130 -80L0 20L130 -80" stroke="#fff" strokeWidth={6} fill="none" opacity={0.7} /><circle cy={16} r={24} fill="#fffaf0" /></g>
      </svg>
    </AbsoluteFill>
  );
};
