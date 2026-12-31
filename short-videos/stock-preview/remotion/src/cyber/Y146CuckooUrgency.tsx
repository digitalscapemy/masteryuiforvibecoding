import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Jam burung kukuk tanpa angka: burung kayu menyorong surat "segera" berulang kali. */
const G = '#1f5a45', G2 = '#2f7d5c', O = '#f0793a', C = '#fdf0d2', D = '#4a2616', Y = '#f7c04a', BR = '#9a5a30';
const ss = (a: number, b: number, x: number) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
const Leaf: React.FC<{x: number; y: number; r: number; s?: number; c?: string}> = ({x, y, r, s = 1, c = G2}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M0 0C-40 -30 -52 -90 -20 -130C-10 -150 10 -150 20 -130C52 -90 40 -30 0 0Z" fill={c} stroke={D} strokeWidth={5 / s} /><path d="M0 -8V-120M0 -40L-24 -62M0 -40L24 -62M0 -72L-20 -94M0 -72L20 -94" stroke="#a9d49a" strokeWidth={4 / s} fill="none" /></g>;

export const Y146CuckooUrgency: React.FC = () => {
  const t0 = useT(), t = (t0 * 2 + 0.3) % 1;
  const out = ss(0.12, 0.24, t) - ss(0.72, 0.86, t), pk = out * Math.max(0, Math.sin(TAU * (t - 0.24) * 6.25)) * (t > 0.24 && t < 0.72 ? 1 : 0);
  const pend = Math.sin(TAU * t0 * 8) * 17, X = 640;
  return (
    <AbsoluteFill style={{background: '#f6d9a0'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="wp" width="180" height="180" patternUnits="userSpaceOnUse"><rect width="180" height="180" fill="#2f6f58" /><path d="M90 20C120 50 120 80 90 110C60 80 60 50 90 20ZM0 110C30 140 30 170 0 200C-30 170 -30 140 0 110ZM180 110C210 140 210 170 180 200C150 170 150 140 180 110Z" fill="#3b8468" /><circle cx="90" cy="65" r="9" fill="#f0a05a" /><circle cx="0" cy="155" r="9" fill="#f0a05a" /><circle cx="180" cy="155" r="9" fill="#f0a05a" /><path d="M90 110V180M0 20V110M180 20V110" stroke="#3b8468" strokeWidth="6" /></pattern></defs>
        <rect width={W} height={H} fill="url(#wp)" /><rect y={880} width={W} height={200} fill="#23533f" /><rect y={866} width={W} height={26} fill={C} />{Array.from({length: 13}, (_, i) => <rect key={i} x={i * 160 + 14} y={920} width={132} height={140} fill="none" stroke="#3b8468" strokeWidth={7} />)}
        {/* rantai + pemberat */}
        {[-90, 90].map((dx, i) => { const L = 170 + (i ? 1 : -1) * wave(t0, 1) * 70; return <g key={dx}><path d={`M${X + dx} 700V${740 + L}`} stroke={Y} strokeWidth={9} strokeDasharray="13 7" /><g transform={`translate(${X + dx} ${740 + L})`}><path d="M0 -10C30 10 32 70 20 120C10 136 -10 136 -20 120C-32 70 -30 10 0 -10Z" fill={BR} stroke={D} strokeWidth={7} />{[0, 1, 2, 3].map((k) => <path key={k} d={`M-24 ${26 + k * 24}Q0 ${46 + k * 24} 24 ${26 + k * 24}`} stroke={D} strokeWidth={5} fill="none" />)}</g></g>; })}
        <g transform={`rotate(${pend} ${X} 660)`}><path d={`M${X} 660V900`} stroke={D} strokeWidth={15} /><path d={`M${X} 660V900`} stroke={BR} strokeWidth={6} /><circle cx={X} cy={910} r={54} fill={Y} stroke={D} strokeWidth={8} /><path d={`M${X} 946C${X - 48} 912 ${X - 32} 880 ${X - 14} 882Q${X} 884 ${X} 896Q${X} 884 ${X + 14} 882C${X + 32} 880 ${X + 48} 912 ${X} 946Z`} fill={O} /></g>
        {/* rumah */}
        <path d={`M${X - 220} 330H${X + 220}V730H${X - 220}Z`} fill={BR} stroke={D} strokeWidth={9} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${X - 200 + i * 50} 340V726`} stroke="#7d4522" strokeWidth={5} />)}
        <path d={`M${X - 330} 360L${X} 80L${X + 330} 360L${X + 290} 406L${X} 160L${X - 290} 406Z`} fill={G} stroke={D} strokeWidth={9} strokeLinejoin="round" />{Array.from({length: 7}, (_, i) => [-1, 1].map((s) => <circle key={`${i}${s}`} cx={X + s * (46 + i * 40)} cy={158 + i * 33} r={11} fill={i % 2 ? O : Y} />))}
        {[[-300, 430, 200, 1.1], [300, 430, 160, 1.1], [-250, 560, 230, 0.9], [250, 560, 130, 0.9], [-240, 760, 250, 1], [240, 760, 110, 1], [-120, 770, 200, 0.9], [120, 770, 160, 0.9]].map(([x, y, r, s], i) => <Leaf key={i} x={X + x} y={y} r={r + wave(t0, 2, i * 0.13) * 2} s={s} c={i % 2 ? G2 : '#3f9468'} />)}
        <Leaf x={X - 40} y={120} r={-52} s={0.95} /><Leaf x={X + 40} y={120} r={52} s={0.95} /><circle cx={X} cy={104} r={26} fill={O} stroke={D} strokeWidth={6} />
        {/* muka jam */}
        <circle cx={X} cy={580} r={128} fill={C} stroke={D} strokeWidth={9} /><circle cx={X} cy={580} r={108} fill="none" stroke={O} strokeWidth={5} />{Array.from({length: 12}, (_, i) => <path key={i} transform={`rotate(${i * 30} ${X} 580)`} d={i % 3 ? `M${X} 480L${X + 7} 490L${X} 500L${X - 7} 490Z` : `M${X} 474L${X + 12} 492L${X} 510L${X - 12} 492Z`} fill={i % 3 ? G2 : D} />)}
        <path transform={`rotate(${t0 * 360} ${X} 580)`} d={`M${X - 9} 600L${X} 530L${X + 9} 600Z`} fill={D} /><path transform={`rotate(${t0 * 360 * 6} ${X} 580)`} d={`M${X - 7} 604L${X} 484L${X + 7} 604Z`} fill={O} stroke={D} strokeWidth={3} /><circle cx={X} cy={580} r={13} fill={Y} stroke={D} strokeWidth={5} />
        {/* pintu + burung */}
        <path d={`M${X - 70} 420V310A70 70 0 0 1 ${X + 70} 310V420Z`} fill="#24100a" stroke={D} strokeWidth={9} />
        {[-1, 1].map((s) => <g key={s} transform={`translate(${X + s * 70} 0) scale(${s * (-1 + out * 1.7)} 1)`}><path d={`M0 420V${310}A70 70 0 0 1 70 240V420Z`} fill={G2} stroke={D} strokeWidth={7} strokeLinejoin="round" /><circle cx={54} cy={350} r={7} fill={Y} /></g>)}
        {out > 0.02 && <g>
          <path d={`M${X - 30} 408L${X + out * 210} ${426}`} stroke={D} strokeWidth={24} strokeLinecap="round" /><path d={`M${X - 30} 408L${X + out * 210} ${426}`} stroke={Y} strokeWidth={11} strokeLinecap="round" />
          <g transform={`translate(${X - 20 + out * 210} ${384 + pk * 12}) rotate(${pk * 15}) scale(${0.45 + out * 0.75})`}>
            <path d="M-50 10L-130 -34L-122 10L-136 40Z" fill={O} stroke={D} strokeWidth={6} strokeLinejoin="round" /><path d="M-70 6C-60 -50 -10 -60 20 -70C30 -120 110 -120 110 -60C112 0 60 50 0 46C-40 44 -66 30 -70 6Z" fill={O} stroke={D} strokeWidth={7} /><path d={`M-44 -4C-10 ${-44 - pk * 34} 34 ${-34 - pk * 26} 40 0C20 24 -20 24 -44 -4Z`} fill={Y} stroke={D} strokeWidth={6} /><circle cx={74} cy={-70} r={10} fill={D} /><circle cx={77} cy={-73} r={3} fill="#fff" />
            <path d={`M106 -76L160 ${-66 - pk * 10}L108 -54Z`} fill={Y} stroke={D} strokeWidth={5} strokeLinejoin="round" /><path d={`M108 -54L152 ${-50 + pk * 14}L104 -40Z`} fill="#e09a2a" stroke={D} strokeWidth={5} strokeLinejoin="round" />
            <g transform="translate(206 -44) rotate(-6)"><rect x={-56} y={-40} width={130} height={86} rx={5} fill={C} stroke={D} strokeWidth={6} /><path d="M-56 -40L9 10L74 -40" stroke={D} strokeWidth={6} fill="none" /><circle cx={9} cy={12} r={17} fill="#d9362e" stroke={D} strokeWidth={5} /></g>
          </g>
          {[0, 1, 2].map((i) => { const u = (t * 6.25 + i / 3) % 1; return <path key={i} d={`M${1130 + u * 150} ${300 - u * 40}Q${1170 + u * 170} 370 ${1130 + u * 150} ${440 + u * 40}`} fill="none" stroke={Y} strokeWidth={15} strokeLinecap="round" opacity={out * Math.sin(Math.PI * u)} />; })}</g>}
      </svg>
    </AbsoluteFill>
  );
};
