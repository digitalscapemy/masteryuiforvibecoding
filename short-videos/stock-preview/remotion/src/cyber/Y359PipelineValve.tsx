import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Poster vintage gurun: roda injap merah berputar sendiri pada saluran paip, jarum tolok naik ke zon merah. */
const INK = '#2a1c1a', SAND = '#e9b872', TEAL = '#2f8f8b', CR = '#fdf0d2', RED = '#c93a2b';
export const Y359PipelineValve: React.FC = () => {
  const t = useT(), k = 0.5 - 0.5 * Math.cos(TAU * t), rot = 360 * 2 * k, nd = -120 + 240 * Math.min(1, Math.max(0, k + 0.03 * wave(t, 9) * k)), hot = k > 0.66, sh = hot ? 3 * wave(t, 26) : 0, VX = 1290, VY = 430;
  return (
    <AbsoluteFill style={{background: SAND}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><pattern id="h" width="13" height="13" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="6.5" cy="6.5" r="3" fill={INK} /></pattern><pattern id="ho" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><circle cx="7" cy="7" r="3" fill="#e58a4a" /></pattern><linearGradient id="fd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity="1" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient><mask id="m"><rect width={W} height={520} fill="url(#fd)" /></mask></defs>
        <rect width={W} height={H} fill="#f6c98b" /><g>{Array.from({length: 20}, (_, i) => <path key={i} d={`M420 480L${420 + Math.cos(-0.1 - i * 0.16) * 2100} ${480 + Math.sin(-0.1 - i * 0.16) * 2100}L${420 + Math.cos(-0.18 - i * 0.16) * 2100} ${480 + Math.sin(-0.18 - i * 0.16) * 2100}Z`} fill="#fadba6" opacity={0.75 + 0.2 * wave(t, 2, i * 0.1)} />)}</g><rect width={W} height={520} fill="url(#ho)" mask="url(#m)" opacity={0.7} />
        <circle cx={420} cy={470} r={170} fill={CR} /><circle cx={420} cy={470} r={132} fill="#f2a65a" />
        {/* mesa dan bukit pasir */}
        <path d="M-20 620V540H120L160 440H380L420 540H560L640 620ZM1500 600L1540 470H1760L1800 560H1940V640H1480Z" fill="#b9603f" /><path d="M280 440H380L420 540H560L640 620H330ZM1660 470H1760L1800 560H1940V640H1690Z" fill="#8c3f2d" /><path d="M160 470H390M140 500H404M1532 500H1772" stroke="#e08a5a" strokeWidth={6} opacity={0.6} />
        <path d="M-20 640C260 560 520 620 800 640S1400 580 1940 650V1100H-20Z" fill="#e2a45c" /><path d="M-20 720C300 640 700 760 1000 720S1600 660 1940 730V1100H-20Z" fill="#d08c48" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-20 + 60 * wave(t, 1, i * 0.1)} ${760 + i * 40}C300 ${730 + i * 42} 700 ${800 + i * 38} 1000 ${770 + i * 42}S1600 ${730 + i * 44} 1960 ${780 + i * 40}`} fill="none" stroke="#b9713a" strokeWidth={4} opacity={0.45} />)}
        {[[210, 760, 1], [760, 690, 0.6], [1790, 730, 0.9]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${s})`} fill={TEAL} stroke={INK} strokeWidth={6}><path d="M-22 0V-190Q-22 -214 0 -214T22 -190V0Z" /><path d="M-22 -70H-52Q-78 -70 -78 -96V-136Q-78 -150 -65 -150T-52 -136V-104H-22ZM22 -96H50V-146Q50 -160 63 -160T76 -146V-90Q76 -62 50 -62H22Z" /><path d="M0 -200V-6M-9 -196V-6" strokeWidth={3} opacity={0.6} /></g>)}
        {/* paip utama */}
        <g transform={`translate(${sh} 0)`}>
          {[190, 780, 1760].map((x) => <g key={x}><path d={`M${x - 60} 1010L${x - 34} 850H${x + 34}L${x + 60} 1010Z`} fill="#8c3f2d" stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>)}
          <path d="M-30 720H1950V900H-30Z" fill={CR} stroke={INK} strokeWidth={9} /><path d="M-30 830H1950V900H-30Z" fill="url(#h)" opacity={0.75} /><path d="M-30 752H1950" stroke="#fff" strokeWidth={16} /><path d="M-30 790H1950" stroke={hot ? RED : TEAL} strokeWidth={26} /><path d="M-30 790H1950" stroke={CR} strokeWidth={9} strokeDasharray="50 70" strokeDashoffset={-t * 120 * 12} strokeLinecap="round" />
          {[420, 1010, 1570].map((x) => <g key={x}><rect x={x - 26} y={694} width={52} height={232} rx={8} fill={TEAL} stroke={INK} strokeWidth={8} /><path d={`M${x + 4} 700h22v220h-22z`} fill="url(#h)" opacity={0.6} />{[716, 770, 850, 904].map((y) => <circle key={y} cx={x} cy={y} r={9} fill={CR} stroke={INK} strokeWidth={5} />)}</g>)}
          {/* badan injap */}
          <path d={`M${VX - 150} 700H${VX + 150}L${VX + 110} 600H${VX - 110}Z`} fill={TEAL} stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d={`M${VX + 30} 604H${VX + 110}L${VX + 148} 696H${VX + 40}Z`} fill="url(#h)" opacity={0.6} /><rect x={VX - 60} y={540} width={120} height={66} fill={CR} stroke={INK} strokeWidth={8} /><rect x={VX - 20} y={VY} width={40} height={120} fill="#b9b2a4" stroke={INK} strokeWidth={8} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${VX - 20} ${VY + 24 + i * 19}l40 -9`} stroke={INK} strokeWidth={5} />)}
          {/* roda */}
          <g transform={`translate(${VX} ${VY})`}><circle r={246} cx={14} cy={16} fill="none" stroke={INK} strokeWidth={48} opacity={0.35} /><g transform={`rotate(${rot})`}>{[0, 60, 120, 180, 240, 300].map((a) => <path key={a} d="M-15 0L-11 -228H11L15 0Z" fill={RED} stroke={INK} strokeWidth={7} transform={`rotate(${a})`} />)}<circle r={240} fill="none" stroke={INK} strokeWidth={62} /><circle r={240} fill="none" stroke={RED} strokeWidth={46} />{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -252V-228" stroke={INK} strokeWidth={9} opacity={0.5} transform={`rotate(${i * 15})`} strokeLinecap="round" />)}</g><path d="M-196 -158A252 252 0 0 1 40 -249" stroke="#f0907c" strokeWidth={13} fill="none" strokeLinecap="round" /><circle r={54} fill={CR} stroke={INK} strokeWidth={9} /><circle r={24} fill={INK} /><path d="M-32 -20A38 38 0 0 1 0 -38" stroke="#fff" strokeWidth={8} fill="none" strokeLinecap="round" /></g>
          {/* tolok */}
          <g transform="translate(720 520)"><path d="M-20 100H20V206H-20Z" fill="#b9b2a4" stroke={INK} strokeWidth={8} /><circle r={150} fill={INK} /><circle r={134} fill={hot ? '#ffe2d2' : CR} /><path d={`M${Math.cos(2.62) * 100} ${Math.sin(2.62) * 100}A100 100 0 0 1 ${Math.cos(-0.52) * 100} ${Math.sin(-0.52) * 100}`} stroke={TEAL} strokeWidth={26} fill="none" /><path d={`M${Math.cos(-0.52) * 100} ${Math.sin(-0.52) * 100}A100 100 0 0 1 ${Math.cos(0.52) * 100} ${Math.sin(0.52) * 100}`} stroke={RED} strokeWidth={26} fill="none" />{Array.from({length: 13}, (_, i) => <path key={i} d="M0 -124V-106" stroke={INK} strokeWidth={i % 3 ? 5 : 9} transform={`rotate(${-120 + i * 20})`} />)}<g transform={`rotate(${nd})`}><path d="M-9 26L0 -104L9 26Z" fill={INK} /></g><circle r={19} fill={RED} stroke={INK} strokeWidth={7} /></g>
          {/* wap bocor */}
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const q = (t * 4 + i / 8) % 1; return <circle key={i} cx={1570 + 46 * Math.sin(i * 2 + q * 3) + q * 130} cy={690 - q * 280} r={(24 + q * 56) * Math.sin(Math.PI * q) * Math.max(0, (k - 0.5) * 2)} fill={CR} stroke={INK} strokeWidth={6} />; })}
        </g>
        <path d="M30 30H1890V1050H30Z" fill="none" stroke={CR} strokeWidth={14} /><path d="M52 52H1868V1028H52Z" fill="none" stroke={CR} strokeWidth={3} />
      </svg>
    </AbsoluteFill>
  );
};
