import React from 'react';
import {AbsoluteFill} from 'remotion';
import {TAU, useT} from '../lib';
import {lerp, hold, Shuttle, Svg} from './bm';

export const P0489DeceptionTwoPaths: React.FC = () => {
  const t = useT(), m = hold(t, 0.3, 0.42, 0.8, 0.92), A = 'M330 860C620 560 980 340 1560 250', B = 'M330 860C520 700 720 620 880 560C960 530 1010 560 1030 640', L = 1500, off = -t * 44 * 12;
  return (
    <AbsoluteFill><Svg bg="#f4f2ee">
      <rect x={120} y={120} width={1680} height={840} fill="#e3312b" /><path d="M160 160H1760V920H160ZM160 240H1760M160 840H1760M960 160V920M700 160V920M1220 160V920M160 540H700M1220 540H1760" fill="none" stroke="#fff" strokeWidth={9} /><path d="M960 120V960" stroke="#141416" strokeWidth={18} strokeDasharray="14 8" />
      <path d={A} fill="none" stroke="#141416" strokeWidth={16} strokeDasharray="4 40" strokeLinecap="round" strokeDashoffset={off} opacity={0.35 + 0.65 * m} /><path d={B} fill="none" stroke="#141416" strokeWidth={16} strokeDasharray="4 40" strokeLinecap="round" strokeDashoffset={off} opacity={1 - 0.65 * m} />
      <path d={A} fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" pathLength={L} strokeDasharray={L} strokeDashoffset={L * (1 - m)} /><path d={B} fill="none" stroke="#fff" strokeWidth={18} strokeLinecap="round" pathLength={L} strokeDasharray={L} strokeDashoffset={L * m} />
      <g transform="translate(1560 250)"><circle r={66 * (0.55 + 0.45 * m)} fill="#141416" opacity={0.3 + 0.7 * m} /><circle r={30 * m} fill="#fff" /></g><g transform="translate(1030 660)"><circle r={66 * (1 - 0.45 * m)} fill="#141416" opacity={1 - 0.7 * m} /><circle r={30 * (1 - m)} fill="#fff" /></g>
      <g transform={`translate(330 860) rotate(${lerp(-10, -36, m)})`}><circle r={120} fill="#141416" /><Shuttle x={0} y={0} s={2} rot={lerp(-22, 0, m)} tilt={0.3} spin={TAU * t} pal={{band: '#e3312b', v2: '#d9d6cf', ln: '#8f8b84'}} /></g>
      <rect x={120} y={0} width={420} height={26} fill="#141416" /><rect x={120} y={1054} width={lerp(300, 900, m)} height={26} fill="#141416" /><circle cx={1772} cy={60} r={28} fill="#e3312b" /><rect x={1660} y={32} width={56} height={56} fill="#141416" transform={`rotate(${t * 90} 1688 60)`} />
    </Svg></AbsoluteFill>
  );
};
