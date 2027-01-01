import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

const r = mulberry32(689);
const CO = Array.from({length: 3}, (_, k) => `M${Array.from({length: 60}, (_, i) => { const v = i / 59; return `${(v * 700 + k * 620 - 60 + r() * 20).toFixed(0)} ${(160 + k * 330 + Math.sin(v * 7 + k * 2) * 90 + r() * 26).toFixed(0)}`; }).join('L')}`);
/** Mawar kompas antik terukir dengan jarum berayun dan gelang berputar di atas peta lama. */
export const N0689CompassRose: React.FC = () => {
  const t = useT();
  const nd = 24 * Math.sin(TAU * t) + 9 * Math.sin(TAU * t * 3 + 1);
  return (
    <AbsoluteFill style={{background: '#e5cf9f'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.5" cy="0.5" r="0.75"><stop offset="0" stopColor="#f4e4bd" /><stop offset="0.7" stopColor="#e3cb98" /><stop offset="1" stopColor="#a97f45" /></radialGradient><radialGradient id="b" cx="0.4" cy="0.35" r="0.8"><stop offset="0" stopColor="#fbeecb" /><stop offset="1" stopColor="#d9bd84" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" />{Array.from({length: 16}, (_, i) => <path key={i} d={`M1120 540L${1120 + Math.cos((i * TAU) / 16) * 2000} ${540 + Math.sin((i * TAU) / 16) * 2000}`} stroke="#8a5f2e" strokeWidth={2} opacity={0.45} />)}
{CO.map((d, i) => <g key={i} fill="none" stroke="#6b431c"><path d={d} strokeWidth={5} opacity={0.75} /><path d={d} strokeWidth={3} opacity={0.35} transform="translate(0 12)" /><path d={d} strokeWidth={2} opacity={0.25} transform="translate(0 24)" /></g>)}{[[190, 250], [300, 220], [250, 640], [360, 600], [480, 660], [200, 890]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`} stroke="#6b431c" strokeWidth={4} fill="none"><path d="M-44 24L0 -40L44 24M0 -40L10 24M14 -20L20 24M24 -6L28 24" /></g>)}{Array.from({length: 14}, (_, i) => <path key={i} d={`M${60 + (i % 5) * 130 + wave(t, 1, i * 0.13) * 12} ${420 + Math.floor(i / 5) * 190}q16 -16 32 0t32 0`} stroke="#6b431c" strokeWidth={4} fill="none" opacity={0.55} />)}
<g transform={`translate(${250 + wave(t, 1) * 24} ${470 + wave(t, 2) * 8}) rotate(${wave(t, 2, 0.2) * 4})`} stroke="#6b431c" strokeWidth={5} fill="#f4e4bd" strokeLinejoin="round"><path d="M-80 20Q0 40 84 14L60 60H-54Z" /><path d="M-40 20V-90M10 24V-120M54 18V-70" fill="none" /><path d="M-40 -84Q0 -60 -40 -10Q-70 -40 -40 -84ZM10 -114Q66 -74 10 -10Q-26 -60 10 -114ZM54 -66Q90 -40 54 0Q34 -30 54 -66Z" /></g>
<g transform="translate(1120 540)"><circle r={452} fill="#6b431c" opacity={0.3} cx={12} cy={18} /><circle r={446} fill="url(#b)" stroke="#6b431c" strokeWidth={9} /><g transform={`rotate(${-t * 30})`}>{Array.from({length: 144}, (_, i) => <path key={i} d={`M0 -436V${i % 12 === 0 ? -392 : i % 6 === 0 ? -404 : -418}`} stroke="#6b431c" strokeWidth={i % 12 === 0 ? 8 : 3} transform={`rotate(${i * 2.5})`} />)}{Array.from({length: 12}, (_, i) => <circle key={i} cy={-376} r={7} fill="#a8402a" transform={`rotate(${i * 30 + 15})`} />)}</g><circle r={356} fill="none" stroke="#6b431c" strokeWidth={5} /><circle r={342} fill="none" stroke="#6b431c" strokeWidth={2} />
  <g transform={`rotate(${t * 90})`} opacity={0.5}>{Array.from({length: 72}, (_, i) => <path key={i} d="M0 -338Q14 -290 0 -250" stroke="#8a5f2e" strokeWidth={2.5} fill="none" transform={`rotate(${i * 5})`} />)}</g>{[22.5, 45, 0].map((o, k) => [0, 1, 2, 3].concat(k === 0 ? [4, 5, 6, 7] : []).map((i) => { const L = [190, 262, 332][k], w = [20, 34, 46][k]; return <g key={k + '-' + i} transform={`rotate(${o + i * (k === 0 ? 45 : 90)})`}><path d={`M0 ${-L}L${w} ${-w}L0 0Z`} fill="#f4e4bd" stroke="#6b431c" strokeWidth={4} strokeLinejoin="round" /><path d={`M0 ${-L}L${-w} ${-w}L0 0Z`} fill={k === 2 ? '#a8402a' : '#8a5f2e'} stroke="#6b431c" strokeWidth={4} strokeLinejoin="round" />{[0, 1, 2, 3, 4].map((q) => <path key={q} d={`M4 ${-w - 14 - q * (L - w) * 0.16}L${w * (0.78 - q * 0.16)} ${-w - 4 - q * (L - w) * 0.16}`} stroke="#6b431c" strokeWidth={2} />)}</g>; }))}
  <g transform={`rotate(${nd + 32})`}><path d="M0 -318L22 0L0 30L-22 0Z" fill="#2c1a10" opacity={0.3} transform="translate(10 14)" /><path d="M0 -318L22 0H-22Z" fill="#c9442c" stroke="#3a1c0c" strokeWidth={4} /><path d="M0 318L22 0H-22Z" fill="#3c5468" stroke="#3a1c0c" strokeWidth={4} /></g><circle r={34} fill="#d9a84a" stroke="#6b431c" strokeWidth={6} /><circle r={13} fill="#6b431c" /></g>
<rect x={24} y={24} width={1872} height={1032} fill="none" stroke="#6b431c" strokeWidth={7} /><rect x={42} y={42} width={1836} height={996} fill="none" stroke="#6b431c" strokeWidth={22} strokeDasharray="60 60" opacity={0.7} />
      </svg>
    </AbsoluteFill>
  );
};
