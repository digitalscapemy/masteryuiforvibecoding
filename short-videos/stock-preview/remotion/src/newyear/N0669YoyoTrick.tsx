import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';


/** Yoyo berkilat bergerak turun naik pada talinya sambil berpusing. */
export const N0669YoyoTrick: React.FC = () => {
  const t = useT();
  const u = 0.5 - 0.5 * Math.cos(TAU * t * 3), y = 170 + u * 640, a = t * 360 * 12 * 1, sx = 1180 + wave(t, 3, 0.1) * 14, sw = wave(t, 3) * 2;
  const Y = ({x, yy, s, o, c1, c2}: any) => <g transform={`translate(${x} ${yy}) scale(${s})`} opacity={o}><circle r={170} fill={`url(#${c1})`} /><circle r={170} fill="none" stroke="#fff" strokeWidth={5} opacity={0.35} /><circle r={128} fill={`url(#${c2})`} /><g transform={`rotate(${a})`}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -40Q40 -76 0 -116Q-40 -76 0 -40Z" fill="#fff4dc" transform={`rotate(${i * 72})`} opacity={0.92} />)}</g><circle r={42} fill="#ffcf5c" /><circle r={24} fill="#f29b34" /><path d="M-132 -62Q-96 -132 -20 -146" stroke="#fff" strokeWidth={20} strokeLinecap="round" fill="none" opacity={0.7} /></g>;
  return (
    <AbsoluteFill style={{background: '#f3d9c4'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
<defs><radialGradient id="g" cx="0.35" cy="0.3" r="0.95"><stop offset="0" stopColor="#ffeede" /><stop offset="1" stopColor="#e3a98c" /></radialGradient><radialGradient id="a" cx="0.35" cy="0.28" r="0.85"><stop offset="0" stopColor="#4fd0c0" /><stop offset="0.6" stopColor="#1f9488" /><stop offset="1" stopColor="#0c5a56" /></radialGradient><radialGradient id="b" cx="0.5" cy="0.6" r="0.7"><stop offset="0" stopColor="#ec6a4a" /><stop offset="1" stopColor="#b8402a" /></radialGradient><radialGradient id="sh"><stop offset="0" stopColor="#8a4a34" stopOpacity="0.55" /><stop offset="1" stopColor="#8a4a34" stopOpacity="0" /></radialGradient></defs>
<rect width={W} height={H} fill="url(#g)" /><path d="M0 880Q960 850 1920 880V1080H0Z" fill="#d68f70" opacity={0.55} />
{[[300, 300, 190, '#ef8f6c'], [520, 620, 120, '#2aa398'], [240, 760, 90, '#ffcf5c'], [1680, 260, 130, '#ffcf5c'], [1700, 720, 170, '#ef8f6c']].map(([x, yy, R, c]: any, i) => <g key={i} transform={`translate(${x} ${yy + wave(t, 1, i * 0.23) * 18})`}><circle r={R} fill={c} opacity={0.2} /><circle r={R * 0.68} fill={c} opacity={0.2} /><circle r={R * 0.34} fill={c} opacity={0.3} /></g>)}
<ellipse cx={1180} cy={1000} rx={110 + u * 150} ry={16 + u * 18} fill="url(#sh)" />
<rect x={1080} y={-20} width={200} height={66} rx={26} fill="#8a4a34" /><circle cx={1180} cy={56} r={30} fill="none" stroke="#fff4dc" strokeWidth={11} />
<path d={`M1180 86Q${1180 + sw * 6} ${(86 + y) / 2} ${sx} ${y + 20}`} stroke="#8a4a34" strokeWidth={9} fill="none" opacity={0.25} transform="translate(14 8)" /><path d={`M1180 86Q${1180 + sw * 6} ${(86 + y) / 2} ${sx} ${y + 20}`} stroke="#fff8ec" strokeWidth={9} fill="none" strokeLinecap="round" /><path d={`M1180 86Q${1180 + sw * 6} ${(86 + y) / 2} ${sx} ${y + 20}`} stroke="#d9b79c" strokeWidth={9} strokeDasharray="5 10" fill="none" strokeDashoffset={-u * 300} />
{[3, 2, 1].map((i) => { const q = 0.5 - 0.5 * Math.cos(TAU * (t * 3 - i * 0.022)); return <circle key={i} cx={sx} cy={170 + q * 640 + 20} r={168 - i * 6} fill="#1f9488" opacity={0.1} />; })}<Y x={sx} yy={y + 20} s={1} o={1} c1="a" c2="b" />
{Array.from({length: 8}, (_, i) => { const k = i * 45 + a * 0.25; return <path key={i} d={`M${sx + Math.cos((k * Math.PI) / 180) * 200} ${y + 20 + Math.sin((k * Math.PI) / 180) * 200}A200 200 0 0 1 ${sx + Math.cos(((k + 20) * Math.PI) / 180) * 200} ${y + 20 + Math.sin(((k + 20) * Math.PI) / 180) * 200}`} stroke="#fff" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.6} />; })}
      </svg>
    </AbsoluteFill>
  );
};
