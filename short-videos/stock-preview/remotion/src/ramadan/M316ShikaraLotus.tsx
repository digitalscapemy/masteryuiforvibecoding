import React from 'react';
import {AbsoluteFill} from 'remotion';
import {H, TAU, useT, W, wave} from '../lib';

/** Shikara hanyut di tasik Kashmir, teratai mengembang, gunung salji. Sapuan gouache. */
const dab = (x: number, y: number, w: number, h: number) => `M${x - w} ${y}Q${x - w * 0.4} ${y - h} ${x} ${y - h * 0.7}T${x + w} ${y - h * 0.1}Q${x + w * 0.5} ${y + h} ${x - w * 0.1} ${y + h * 0.7}T${x - w} ${y}Z`;
const Lotus: React.FC<{x: number; y: number; s: number; t: number; ph: number}> = ({x, y, s, t, ph}) => {
  const o = 0.5 - 0.5 * Math.cos(TAU * (t + ph)), b = wave(t, 2, ph) * 4;
  return (
    <g transform={`translate(${x} ${y + b}) scale(${s})`}>
      <ellipse cx={0} cy={26} rx={110} ry={20} fill="#17555e" opacity={0.4} />
      {[-1, 1].map((q) => [0, 1, 2].map((k) => <path key={`${q}${k}`} transform={`rotate(${q * (16 + k * 15 + o * (10 + k * 12))})`} d="M0 20C-34 -20 -30 -78 0 -116C30 -78 34 -20 0 20Z" fill={['#f7a8bd', '#ee7f9f', '#d95f86'][k]} />))}
      {[-1, 1].map((q) => <path key={q} transform={`rotate(${q * (6 + o * 14)})`} d="M0 20C-28 -14 -26 -64 0 -96C26 -64 28 -14 0 20Z" fill="#ffd0da" />)}
      <path d="M0 22C-26 -6 -24 -48 0 -76C24 -48 26 -6 0 22Z" fill="#fff0ef" /><path d="M0 14C-10 -10 -10 -34 0 -54" stroke="#f3a3b8" strokeWidth={4} fill="none" />
      
    </g>
  );
};
const Pad: React.FC<{x: number; y: number; s: number; t: number; ph: number}> = ({x, y, s, t, ph}) => (
  <g transform={`translate(${x + wave(t, 1, ph) * 7} ${y + wave(t, 2, ph) * 3}) scale(${s})`}><ellipse cx={6} cy={10} rx={100} ry={30} fill="#144a55" opacity={0.5} /><path d="M0 0L88 -14A100 30 0 1 1 60 -24Z" fill="#4f9a6b" /><path d="M-10 -2L-90 -8M-6 -4L-50 -24M0 -4L10 -28M-6 4L-60 20M4 5L20 28M8 2L80 14" stroke="#86c98a" strokeWidth={4} opacity={0.7} /></g>
);
export const M316ShikaraLotus: React.FC = () => {
  const t = useT(), bx = 1180 + wave(t, 1) * 46, by = 705 + wave(t, 2, 0.1) * 6, rot = wave(t, 2) * 1.3;
  const boat = (
    <g>
      <path d="M-560 -60C-440 10 -260 34 0 36C260 34 420 10 600 -96C480 66 300 92 0 94C-300 92 -470 60 -560 -60Z" fill="#7b3d2c" /><path d="M-560 -60C-440 10 -260 34 0 36C260 34 420 10 600 -96C470 0 280 56 0 58C-270 56 -450 30 -560 -60Z" fill="#c1753f" />
      <path d="M-430 26C-300 66 280 68 430 4" stroke="#f6cf72" strokeWidth={7} strokeDasharray="22 12" fill="none" />
      <path d="M-250 22L-240 -40H250L262 20Z" fill="#a52f3a" />{Array.from({length: 7}, (_, i) => <path key={i} d={`M${-206 + i * 70} -12l20 -18l20 18l-20 18Z`} fill="#f6cf72" />)}
      {[-180, -60, 70, 190].map((x, i) => <path key={x} d={`M${x - 44} -38Q${x - 50} -92 ${x} -92Q${x + 50} -92 ${x + 44} -38Z`} fill={i % 2 ? '#f0a33e' : '#2e8a86'} />)}
      {[-262, -90, 90, 262].map((x) => <path key={x} d={`M${x - 6} 20V-226H${x + 6}V20Z`} fill="#f0c98a" />)}
      <path d="M-330 -214Q-300 -300 0 -304Q300 -300 334 -214Z" fill="#d5443f" /><path d="M-300 -246Q-200 -294 0 -296Q160 -294 240 -272" stroke="#ff8d6b" strokeWidth={13} fill="none" opacity={0.7} strokeLinecap="round" />
      <path d={`M-334 -216H338L${Array.from({length: 12}, (_, i) => `${338 - i * 56 - 28} ${-160 + wave(t, 3, i * 0.09) * 8}L${338 - (i + 1) * 56} -214`).join('L')}Z`} fill="#f6cf72" />{Array.from({length: 12}, (_, i) => <circle key={i} cx={310 - i * 56} cy={-156 + wave(t, 3, i * 0.09) * 8} r={8} fill="#d5443f" />)}
      {[-262, 262].map((x, i) => <path key={x} d={`M${x} -206C${x + (i ? -70 : 70)} -170 ${x + (i ? -60 : 60) + wave(t, 2, i * 0.3) * 14} -80 ${x + (i ? -8 : 8)} -46Z`} fill="#fff0dc" opacity={0.92} />)}
      <g transform={`translate(0 -204) rotate(${wave(t, 2, 0.2) * 7})`}><path d="M0 0V30" stroke="#7b3d2c" strokeWidth={4} /><path d="M-15 30H15L24 52L14 84H-14L-24 52Z" fill="#7b3d2c" /><path d="M-11 38H11L17 53L9 78H-9L-17 53Z" fill="#ffe69a" /></g>
      <path d="M470 -26Q500 -90 460 -120Q520 -120 520 -56Z" fill="#ee7f9f" /><path d="M500 -40Q540 -90 520 -128Q570 -110 552 -62Z" fill="#ffd0da" /><path d="M440 -14Q430 -70 480 -88Q490 -46 470 -18Z" fill="#4f9a6b" />
    </g>
  );
  return (
    <AbsoluteFill style={{background: '#a7cdd6'}}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
        <defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6fa5c0" /><stop offset="0.6" stopColor="#d7e3dc" /><stop offset="1" stopColor="#fbe0c4" /></linearGradient><linearGradient id="w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#bcd6d3" /><stop offset="0.35" stopColor="#5f9fae" /><stop offset="1" stopColor="#1f5f70" /></linearGradient></defs>
        <rect width={W} height={600} fill="url(#s)" />
        {Array.from({length: 40}, (_, i) => <path key={i} d={dab((i * 283) % W, 30 + ((i * 97) % 330), 130 + ((i * 41) % 120), 12 + (i % 4) * 5)} fill={i % 3 ? '#fff6e8' : '#8fb9cb'} opacity={0.2} transform={`translate(${wave(t, 1, i * 0.07) * 12} 0)`} />)}
        {/* gunung */}
        <path d="M-20 600L190 330L280 400L430 250L600 440L700 380L880 210L1050 380L1140 330L1330 180L1510 370L1620 310L1780 430L1940 340V640H-20Z" fill="#6d8fae" />
        <path d="M190 330L280 400L300 380L330 420L430 250L380 420L350 390L310 470L270 430L210 480L220 400L130 408ZM880 210L1050 380L1000 370L980 430L930 350L880 440L850 350L790 400L800 330L740 350ZM430 250L600 440L540 410L520 470L470 390ZM1330 180L1510 370L1450 350L1430 420L1370 320L1330 430L1290 320L1230 390L1240 300L1180 320ZM1620 310L1780 430L1700 410L1680 460L1620 380L1570 420L1560 370ZM1940 340L1840 400L1860 430L1940 420Z" fill="#fbf7f0" />
        <path d="M-20 560Q200 480 420 540T860 520T1300 545T1940 500V640H-20Z" fill="#5d8f86" /><path d="M-20 590Q300 540 620 580T1200 570T1940 560V650H-20Z" fill="#3f7568" />
        {Array.from({length: 34}, (_, i) => { const x = i * 59 - 10, h = 50 + ((i * 47) % 60); return <path key={i} d={`M${x} 612Q${x - 17} ${612 - h * 0.6} ${x + wave(t, 1, i * 0.1) * 2} ${612 - h}Q${x + 17} ${612 - h * 0.6} ${x} 612Z`} fill={i % 3 ? '#356455' : '#7f9f56'} />; })}
        {[[330, 1], [420, 0.7], [1640, 0.9]].map(([x, s], i) => <g key={i} transform={`translate(${x} 610) scale(${s})`}><rect x={-60} y={-46} width={120} height={46} fill="#b9713f" /><path d="M-74 -44L0 -92L74 -44Z" fill="#7b3d2c" />{[-40, -8, 24].map((q, k) => <rect key={q} x={q} y={-34} width={18} height={22} fill="#ffe69a" opacity={0.75 + 0.25 * wave(t, 2, k * 0.3 + i * 0.2)} />)}</g>)}
        <rect y={606} width={W} height={474} fill="url(#w)" />
        <g opacity={0.3} transform="translate(0 1212) scale(1 -1)"><path d="M-20 606L190 430L430 370L600 480L880 340L1050 450L1330 320L1510 440L1780 480L1940 420V606H-20Z" fill="#eef3ee" /></g>
        {Array.from({length: 70}, (_, i) => { const y = 624 + ((i * 53) % 440), k = (y - 600) / 440; return <path key={i} d={dab(((i * 311) % 2000) - 40 + wave(t, 1, i * 0.13) * (14 + 30 * k), y, 50 + 110 * k + (i % 5) * 12, 3 + 8 * k)} fill={i % 3 ? '#cfe6e0' : '#174f60'} opacity={0.3 + 0.12 * wave(t, 2, i * 0.23)} />; })}
        {/* perahu + pantulan */}
        <g transform={`translate(${bx} ${by + 190}) scale(1 -0.55)`} opacity={0.24}>{boat}</g>
        {[0, 1, 2].map((i) => { const u = (2 * t + i / 3) % 1; return <path key={i} d={`M${bx - 520 - u * 60} ${by + 84 + u * 34}Q${bx} ${by + 120 + u * 60} ${bx + 500 + u * 60} ${by + 70 + u * 34}`} stroke="#e9f5ef" strokeWidth={6} fill="none" opacity={0.6 * Math.sin(u * Math.PI)} strokeLinecap="round" />; })}
        <g transform={`translate(${bx} ${by}) rotate(${rot})`}>{boat}</g>
        {[[120, 880, 0.9], [330, 960, 1.3], [620, 1030, 1.2], [860, 960, 0.8], [1380, 1010, 1.25], [1660, 930, 1.05], [1860, 1010, 1.3], [60, 1040, 1.2]].map(([x, y, s], i) => <Pad key={i} x={x} y={y} s={s} t={t} ph={i * 0.19} />)}
        <Lotus x={250} y={905} s={1.15} t={t} ph={0} /><Lotus x={520} y={990} s={1.5} t={t} ph={0.3} /><Lotus x={1760} y={950} s={1.25} t={t} ph={0.55} /><Lotus x={1500} y={1030} s={0.9} t={t} ph={0.8} />
      </svg>
    </AbsoluteFill>
  );
};
