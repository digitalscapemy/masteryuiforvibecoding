import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';
import {Cv, ease, gait, gate, hairs, ik, lg, mix, R, rg, rot, sm, Svg, sym, tube} from './G0001TexasLonghorn';

/** Engraving: pengasap lebah tembaga, belos mengepam, asap bergulung keluar mengikut tiupan. */
const K = '#2a1a10';
const PF = R(5, 54, (r) => [r(), r(), r()]);
export const G0080BeeSmoker: React.FC = () => {
  const t = useT(), k = 4, p = 0.5 - 0.5 * Math.cos(t * TAU * k), bw = 20 + (1 - p) * 26;
  const hat = (x0: number, x1: number, y0: number, y1: number, g: number, c: number) => Array.from({length: Math.floor((y1 - y0) / g)}, (_, i) => `M${x0} ${y0 + i * g}Q${(x0 + x1) / 2} ${y0 + i * g + c} ${x1} ${y0 + i * g}`).join('');
  const swirl = (r: number, a0: number, n: number) => { let d = ''; for (let i = 0; i <= n; i++) { const u = i / n, a = a0 + u * 5.2, q = r * (1 - u * 0.75); d += `${i ? 'L' : 'M'}${(Math.cos(a) * q).toFixed(1)} ${(Math.sin(a) * q).toFixed(1)}`; } return d; };
  return (
    <AbsoluteFill style={{background: '#ecdcb9'}}><Svg>
      <defs>{rg('b', [[0, '#f8eed6'], [0.7, '#ecdcb9'], [1, '#c9ae7c']], 0.55, 0.45, 0.75)}{lg('cp', [[0, '#8a4a22'], [0.25, '#f2b27a'], [0.5, '#c9743a'], [0.8, '#e9a064'], [1, '#6b3416']], 1, 0)}{lg('lt', [[0, '#8a5a34'], [1, '#5a351c']])}</defs><rect width={W} height={H} fill="url(#b)" />
      <path d={Array.from({length: 74}, (_, i) => `M0 ${i * 15}Q960 ${i * 15 + 10 + wave(t, 1, i * 0.03) * 6} 1920 ${i * 15}`).join('')} stroke={K} strokeWidth={1.4} opacity={0.13} fill="none" />
      <path d="M180 880H1340V950H180Z" fill="#d9bd86" stroke={K} strokeWidth={6} /><path d="M220 950H1300V1090H220Z" fill="#e6cf9f" stroke={K} strokeWidth={6} /><path d={hat(230, 1290, 962, 1090, 13, 3)} stroke={K} strokeWidth={2.4} opacity={0.5} fill="none" /><path d={hat(190, 1330, 892, 946, 11, 4)} stroke={K} strokeWidth={2.4} opacity={0.5} fill="none" /><path d="M640 1030H880V1054H640Z" fill={K} />
      {PF.map(([a, q, z], i) => { const u = (t * 2 + Math.floor(a * 8) / 8 + q * 0.05) % 1, e = Math.pow(u, 0.75), x = 1000 + e * (560 + q * 300), y = 300 - e * (40 + z * 250) + Math.sin(u * 7 + q * 6) * 34, r = 20 + u * (80 + z * 70), o = Math.min(1, u * 9) * (1 - u); return <g key={i} transform={`translate(${x} ${y})`} opacity={o}><circle r={r * 0.94} fill="#f6ecd4" opacity={0.75} /><path d={swirl(r, q * 6 + u * 2, 30)} stroke={K} strokeWidth={4.4 - u * 2} fill="none" strokeLinecap="round" /><path d={swirl(r * 0.84, q * 6 + u * 2 + 0.3, 24)} stroke={K} strokeWidth={2} fill="none" opacity={0.6} /></g>; })}
      <g transform="translate(700 0)">
        <g transform={`translate(-196 0)`}><path d={`M0 470L${-bw} 450V850L0 830Z`} fill="url(#lt)" stroke={K} strokeWidth={6} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-bw * (i / 7)} ${470 - (20 * i) / 7}V${830 + (20 * i) / 7}`} stroke={i % 2 ? '#b5845a' : K} strokeWidth={4} />)}<path d="M0 440H26V862H0Z" fill="#c9a06a" stroke={K} strokeWidth={6} /><path d={`M${-bw} 430H${-bw - 30}V872H${-bw}Z`} fill="#d9b27a" stroke={K} strokeWidth={6} /><path d={hat(-bw - 28, -bw - 2, 440, 866, 12, 4)} stroke={K} strokeWidth={2.4} opacity={0.6} fill="none" /><path d={`M${-bw - 30} 560q-60 20 -60 90t60 90`} stroke={K} strokeWidth={26} fill="none" /><path d={`M${-bw - 30} 560q-60 20 -60 90t60 90`} stroke="#c9a06a" strokeWidth={14} fill="none" /></g>
        <path d="M-170 780H-120" stroke={K} strokeWidth={34} /><path d="M-170 780H-120" stroke="#b5763a" strokeWidth={20} />
        <path d="M-130 460H150V866Q10 894 -130 866Z" fill="url(#cp)" stroke={K} strokeWidth={7} /><path d={hat(-126, 146, 470, 870, 14, 26)} stroke={K} strokeWidth={2.6} opacity={0.55} fill="none" /><path d={Array.from({length: 11}, (_, i) => `M${60 + i * 9} 470V872`).join('')} stroke={K} strokeWidth={2.4} opacity={0.5} /><path d="M-136 500Q10 530 156 500M-136 840Q10 870 156 840" stroke={K} strokeWidth={17} fill="none" /><path d="M-136 500Q10 530 156 500M-136 840Q10 870 156 840" stroke="#f2c08a" strokeWidth={8} fill="none" />
        {Array.from({length: 7}, (_, j) => Array.from({length: 8}, (_, i) => <circle key={j + '-' + i} cx={-100 + i * 31 + (j % 2) * 14} cy={566 + j * 38 + Math.sin(((i * 31) / 250) * Math.PI) * 12} r={6.5} fill={K} opacity={0.85} />))}
        <g transform={`rotate(${-p * 2} -130 460)`}><path d="M-140 462Q10 490 160 462L120 330Q140 300 220 290L300 306L312 262L200 236Q80 240 20 300Z" fill="url(#cp)" stroke={K} strokeWidth={7} strokeLinejoin="round" /><path d={Array.from({length: 13}, (_, i) => `M${-128 + i * 11} ${456 - i * 11}Q${30 + i * 6} ${480 - i * 12} ${150 - i * 2} ${456 - i * 11}`).join('')} stroke={K} strokeWidth={2.6} opacity={0.55} fill="none" /><path d="M196 244L210 290M232 250L240 292M268 258L272 298" stroke={K} strokeWidth={3} opacity={0.6} /><path d="M-60 400Q-20 340 60 290" stroke="#fff0d4" strokeWidth={13} opacity={0.6} fill="none" strokeLinecap="round" /><path d="M-130 440q-40 -30 -6 -66q30 -20 46 10" stroke={K} strokeWidth={9} fill="none" /></g>
        <path d="M176 520q60 20 60 120t-60 120" stroke={K} strokeWidth={10} fill="none" />
      </g>
      {[0, 1, 2, 3].map((i) => { const q = (t + i / 4) * TAU, x = 1320 + Math.cos(q) * 330, y = 700 + Math.sin(q * 2) * 90 + i * 20; return <g key={i} transform={`translate(${x} ${y}) scale(${-Math.sign(Math.sin(q)) * 1.25} 1.25) rotate(${wave(t, 5, i * 0.2) * 10})`}><path d={`M-4 -10C-24 ${-50 - wave(t, 40, i * 0.3) * 8} 10 -56 10 -10Z`} fill="#fff8e6" stroke={K} strokeWidth={3} /><ellipse rx={27} ry={15} fill="#e2ac4a" stroke={K} strokeWidth={4} /><path d="M-14 -12V12M-4 -14V14M6 -14V14" stroke={K} strokeWidth={5} /><circle cx={28} cy={-2} r={11} fill={K} /><path d="M34 -10l12 -10M36 -6l14 -4M-6 14l-4 14M6 14l4 14" stroke={K} strokeWidth={3} /></g>; })}
      <rect x={28} y={28} width={W - 56} height={H - 56} fill="none" stroke={K} strokeWidth={6} /><rect x={42} y={42} width={W - 84} height={H - 84} fill="none" stroke={K} strokeWidth={2} />
    </Svg></AbsoluteFill>
  );
};
