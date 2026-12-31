import React from 'react';
import {H, mulberry32, TAU, useT, W, wave} from '../lib';

/** Keratan rentas reaktor biochar: sekam padi turun dari corong, skru memutar, api membakar di jaket luar, arang keluar ke troli. */
const r0 = mulberry32(377);
const HUSK = Array.from({length: 46}, (_, i) => ({p: i / 46, x: (r0() - 0.5) * 2, r: r0() * 360, k: 1 + (i % 3)}));
const BED = Array.from({length: 150}, () => ({u: r0(), v: r0(), r: r0() * 360, s: 0.7 + r0() * 0.6}));
const flame = (x: number, y: number, h: number, w: number, t: number, p: number) => { const a = wave(t, 5, p) * w * 0.35, b = wave(t, 7, p + 0.3) * w * 0.3, q = h * (0.86 + 0.14 * wave(t, 6, p)); return `M${x - w} ${y}C${x - w * 1.1} ${y - q * 0.45} ${x - w * 0.2 + a} ${y - q * 0.5} ${x + b} ${y - q}C${x + w * 0.35 + a} ${y - q * 0.6} ${x + w * 1.15} ${y - q * 0.42} ${x + w} ${y}Z`; };
const Husk: React.FC<{c: number}> = ({c}) => { const m = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * c)).join(',')})`; return <><path d="M-15 0C-8 -8 8 -8 15 0C8 8 -8 8 -15 0Z" fill={m([232, 184, 92], [44, 40, 46])} /><path d="M-11 0C-4 -3 4 -3 11 0" stroke={m([255, 230, 160], [96, 90, 104])} strokeWidth={2} fill="none" /></>; };
const X0 = 330, X1 = 1130, CY = 560, RI = 92;

export const F377BiocharReactor: React.FC = () => {
  const t = useT();
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H}>
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fdf2dc" /><stop offset="1" stopColor="#f3d8b0" /></linearGradient>
        <linearGradient id="jk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5a1f1c" /><stop offset="0.5" stopColor="#c23a1e" /><stop offset="1" stopColor="#ff8a2a" /></linearGradient>
        <linearGradient id="ch" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#b98a52" /><stop offset="0.55" stopColor="#7a3b22" /><stop offset="1" stopColor="#3a2a30" /></linearGradient>
        <linearGradient id="st" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7f98a3" /><stop offset="0.3" stopColor="#dbe8ec" /><stop offset="1" stopColor="#5c7580" /></linearGradient>
        <radialGradient id="gw"><stop offset="0" stopColor="#ff9a3c" stopOpacity="0.55" /><stop offset="1" stopColor="#ff9a3c" stopOpacity="0" /></radialGradient>
        <clipPath id="cj"><rect x={X0} y={CY - 190} width={X1 - X0} height={380} rx={60} /></clipPath><clipPath id="ci"><rect x={X0 - 70} y={CY - RI} width={X1 - X0 + 150} height={RI * 2} rx={20} /></clipPath>
      </defs>
      <rect width={W} height={H} fill="url(#bg)" /><path d="M0 930H1920V1080H0Z" fill="#a8683f" /><path d="M0 930H1920V946H0Z" fill="#7a4528" />
      {Array.from({length: 24}, (_, i) => <path key={i} d={`M${i * 84 - 10} 962h52M${i * 84 + 30} 1010h70M${i * 84 - 20} 1052h44`} stroke="#c98a58" strokeWidth={7} strokeLinecap="round" opacity={0.6} />)}
      <g opacity={0.5}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${100 + i * 400} 930V${700 - (i % 2) * 70}l120 -90l120 90V930Z`} fill="#ecc794" />)}</g>
      <circle cx={730} cy={CY} r={620} fill="url(#gw)" opacity={0.75 + 0.15 * wave(t, 3)} />
      {/* serombong */}
      <path d="M980 372V150H1056V372Z" fill="url(#st)" stroke="#3b2b2f" strokeWidth={8} /><path d="M960 120H1076V156H960Z" fill="#c8543a" stroke="#3b2b2f" strokeWidth={8} strokeLinejoin="round" />
      {Array.from({length: 9}, (_, i) => { const u = (t * 2 + i / 9) % 1; return <circle key={i} cx={1018 + u * 200 + wave(t, 2, i * 0.2 + u) * 18} cy={104 - u * 190} r={(16 + u * 54) * Math.min(1, u * 8)} fill="#fff" opacity={0.75 * (1 - u)} />; })}
      {/* kaki */}
      {[430, 1010].map((x) => <path key={x} d={`M${x - 40} 740L${x - 66} 930H${x + 66}L${x + 40} 740Z`} fill="#5c7580" stroke="#3b2b2f" strokeWidth={8} strokeLinejoin="round" />)}
      {/* jaket api */}
      <rect x={X0 - 22} y={CY - 212} width={X1 - X0 + 44} height={424} rx={78} fill="#d9b48c" stroke="#3b2b2f" strokeWidth={9} />
      {Array.from({length: 27}, (_, i) => <path key={i} d={`M${X0 + 24 + i * 29} ${CY - 208}v18M${X0 + 24 + i * 29} ${CY + 190}v18`} stroke="#a5744c" strokeWidth={5} />)}
      <rect x={X0} y={CY - 190} width={X1 - X0} height={380} rx={60} fill="url(#jk)" />
      <g clipPath="url(#cj)">
        {Array.from({length: 13}, (_, i) => <path key={i} d={flame(X0 + 34 + i * 62, CY + 196, 210 + (i % 3) * 40, 50, t, i * 0.31)} fill="#ff6a1f" opacity={0.9} />)}
        {Array.from({length: 13}, (_, i) => <path key={i} d={flame(X0 + 50 + i * 60, CY + 200, 130 + (i % 4) * 22, 35, t, i * 0.23 + 0.4)} fill="#ffb52e" />)}
        {Array.from({length: 13}, (_, i) => <path key={i} d={flame(X0 + 44 + i * 61, CY + 204, 74 + (i % 3) * 12, 22, t, i * 0.41)} fill="#fff0b0" />)}
        {/* haba berpusar di atas */}
        {[0, 1, 2].map((k) => <path key={k} d={`M${X0 - 200 + ((t * 2 + k / 3) % 1) * 1000} ${CY - 142 + k * 12}q50 -22 100 0t100 0t100 0`} stroke="#ffb06a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75} />)}
      </g>
      {/* tiub dalam */}
      <rect x={X0 - 80} y={CY - RI - 12} width={X1 - X0 + 170} height={RI * 2 + 24} rx={26} fill="#3b2b2f" /><rect x={X0 - 70} y={CY - RI} width={X1 - X0 + 150} height={RI * 2} rx={18} fill="url(#ch)" />
      <g clipPath="url(#ci)">
        {BED.map((b, i) => { const u = (b.u + t * 1) % 1, x = X0 - 80 + u * (X1 - X0 + 170), y = CY + 4 + b.v * (RI - 14) + wave(t, 4, b.u * 3) * 3; return <g key={i} transform={`translate(${x} ${y}) rotate(${b.r + t * 360}) scale(${b.s * 1.15})`}><Husk c={Math.max(0, Math.min(1, (u - 0.18) / 0.55))} /></g>; })}
        {/* skru: bilah sinus bergerak */}
        {Array.from({length: 13}, (_, i) => { const x = X0 - 160 + ((i + t * 8) % 13) * 82; return <g key={i}><path d={`M${x} ${CY - RI + 6}C${x + 60} ${CY - 40} ${x + 60} ${CY + 40} ${x + 20} ${CY + RI - 6}L${x + 36} ${CY + RI - 6}C${x + 80} ${CY + 40} ${x + 78} ${CY - 40} ${x + 16} ${CY - RI + 6}Z`} fill="#c7d6db" stroke="#3b2b2f" strokeWidth={4} /></g>; })}
        <rect x={X0 - 90} y={CY - 13} width={1000} height={26} fill="url(#st)" stroke="#3b2b2f" strokeWidth={4} />
      </g>
      {/* motor kiri */}
      <rect x={120} y={CY - 66} width={140} height={132} rx={18} fill="#c8543a" stroke="#3b2b2f" strokeWidth={8} />{[0, 1, 2, 3, 4].map((k) => <path key={k} d={`M${144 + k * 22} ${CY - 44}V${CY + 44}`} stroke="#8a3322" strokeWidth={8} strokeLinecap="round" />)}<path d={`M150 ${CY + 66}V930M230 ${CY + 66}V930`} stroke="#3b2b2f" strokeWidth={14} />
      {/* corong */}
      <path d={`M270 170H560L476 ${CY - RI - 40}V${CY - RI - 6}H354V${CY - RI - 40}Z`} fill="#dbe8ec" opacity={0.55} stroke="#3b2b2f" strokeWidth={9} strokeLinejoin="round" />
      {Array.from({length: 66}, (_, i) => { const r = Math.floor(i / 11), y = 212 + r * 26, w = 116 - r * 13, x = 415 + ((i % 11) / 10 - 0.5) * 2 * w; return <g key={i} transform={`translate(${x} ${y + wave(t, 3, i * 0.17) * 4}) rotate(${i * 67}) scale(1.15)`}><Husk c={0} /></g>; })}
      {HUSK.map((h, i) => { const u = (h.p + t * 3) % 1; return <g key={i} transform={`translate(${415 + h.x * 48} ${340 + u * 160}) rotate(${h.r + u * 360 * h.k}) scale(${Math.min(1, u * 6, (1 - u) * 6) * 1.1})`}><Husk c={0} /></g>; })}
      <path d="M252 162H578" stroke="#3b2b2f" strokeWidth={16} strokeLinecap="round" />
      {/* keluar arang */}
      <path d={`M1130 ${CY + RI - 6}H1220V${CY + RI + 64}H1130Z`} fill="#5c7580" stroke="#3b2b2f" strokeWidth={8} strokeLinejoin="round" />
      {Array.from({length: 26}, (_, i) => { const u = (t * 4 + i / 26) % 1; return <g key={i} transform={`translate(${1176 + ((i * 37) % 50) - 25 + u * u * 18} ${720 + u * u * 120}) rotate(${i * 50 + u * 360}) scale(${Math.min(1, u * 8, (1 - u) * 8) * 1.1})`}><Husk c={1} /></g>; })}
      <path d="M1056 838H1330L1300 926H1086Z" fill="#e0a13a" stroke="#3b2b2f" strokeWidth={9} strokeLinejoin="round" /><path d="M1072 838Q1130 780 1194 776Q1262 784 1316 838Z" fill="#2c282e" />
      {Array.from({length: 40}, (_, i) => { const a = (i / 39) * 2 - 1, y = 836 - (1 - a * a) * 56 * (0.35 + ((i * 7) % 10) / 15); return <g key={i} transform={`translate(${1194 + a * 112} ${y}) rotate(${i * 71}) scale(1.05)`}><Husk c={1} /></g>; })}
      {[1130, 1258].map((x) => <g key={x} transform={`translate(${x} 928)`}><circle r={26} fill="#3b2b2f" /><circle r={11} fill="#e0a13a" /></g>)}
      <path d="M1330 850L1420 790" stroke="#3b2b2f" strokeWidth={12} strokeLinecap="round" />
      {/* pokok subur atas biochar */}
      <g transform="translate(1640 930)"><path d="M-130 0Q-90 -54 0 -58Q90 -54 130 0Z" fill="#2c282e" />{Array.from({length: 16}, (_, i) => <g key={i} transform={`translate(${-96 + i * 13} ${-12 - ((i * 11) % 26)}) rotate(${i * 49})`}><Husk c={0.9} /></g>)}<g transform={`translate(0 -52) rotate(${wave(t, 1) * 2})`}><path d="M-5 4C-8 -60 -2 -110 0 -170L6 -170C6 -110 6 -60 7 4Z" fill="#5c8f35" />{[[-64, -50, 1], [62, -66, 1], [-52, -108, 0.9], [50, -124, 0.86], [-16, -158, 0.76], [22, -160, 0.7]].map(([a, y, s], i) => <g key={i} transform={`translate(0 ${y}) rotate(${a + wave(t, 2, i * 0.2) * 3}) scale(${s})`}><path d="M0 0C-32 -26 -30 -84 0 -112C30 -84 32 -26 0 0Z" fill={i % 2 ? '#7cb342' : '#558b2f'} /><path d="M0 0V-96" stroke="#dcedc8" strokeWidth={4} /></g>)}</g></g>
    </svg>
  );
};
void TAU;
